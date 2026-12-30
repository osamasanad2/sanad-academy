import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-data-warehouse-oltp-vs-olap",
    titleAr: "ما مستودع البيانات؟ (Data Warehouse) من الصفر: OLTP مقابل OLAP",
    titleEn: "What Is a Data Warehouse? From Zero: OLTP vs OLAP",
    summaryAr:
      "من الصفر المطلق: ما قاعدة البيانات (Database) والجدول (Table) والصف (Row)؟ ثم لماذا لا نُجري تقارير الشركة على نظام البيع نفسه؟ تفرّق بين المعالجة التشغيلية (OLTP) والمعالجة التحليلية (OLAP)، وتبني بيدك أول استعلام نجمي (Star Query) على SQLite.",
    summaryEn:
      "From absolute zero: what are a database, a table, and a row? Then why not run company reports on the sales system itself? Distinguish OLTP from OLAP and build your first star query by hand on SQLite.",
    duration: "75 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "حاسوب لتشغيل SQLite أو DuckDB؛ الأمثلة SQL قياسية تعمل في الاثنين.",
    ],
    prerequisitesEn: [
      "No prior background at all: every term is explained in Arabic and English at first use.",
      "A computer running SQLite or DuckDB; the SQL examples are standard and run in both.",
    ],
    objectivesAr: [
      "تعريف قاعدة البيانات والجدول والصف والعمود والمفتاح بلغة بسيطة.",
      "التمييز بين OLTP وOLAP بسؤال كل منهما ونمط قراءته وكتابته.",
      "شرح لماذا يُبنى مستودع بيانات منفصل بدل الاستعلام على نظام التشغيل.",
      "تشغيل أول استعلام تحليلي يجمع جدول حقائق بجدول بُعد وتفسير مخرجاته حرفيًا.",
    ],
    objectivesEn: [
      "Define database, table, row, column, and key in plain language.",
      "Distinguish OLTP from OLAP by their questions and read/write patterns.",
      "Explain why a separate warehouse is built instead of querying the operational system.",
      "Run a first analytical query joining a fact table to a dimension and read its literal output.",
    ],
    explanationAr: [
      "قاعدة البيانات (Database) مخزن منظّم للبيانات يتيح حفظها واسترجاعها بدقة، والجدول (Table) فيها يشبه ورقة حساب: أعمدة (Columns) تصف نوع المعلومة مثل «اسم العميل» و«السعر»، وصفوف (Rows) كلٌّ منها سجل واحد مثل طلب شراء واحد. المفتاح الأساسي (Primary Key) عمود يميّز كل صف بلا تكرار، مثل رقم الطلب. لغة SQL هي لغة سؤال هذه الجداول وتعديلها: SELECT للقراءة وINSERT للإضافة وUPDATE للتعديل. كل ما في هذا الكورس يقف على هذه اللبنات الأربع، فتأكد منها قبل المتابعة.",
      "حين يبيع متجر إلكتروني، نظامه التشغيلي يعالج آلاف العمليات الصغيرة لحظيًا: إنشاء طلب، خصم مخزون، تأكيد دفع. هذا هو OLTP، اختصار Online Transaction Processing أي المعالجة التشغيلية للمعاملات: كتابات كثيرة صغيرة، قراءات لصفوف قليلة بمفتاحها، وسرعة بالمللي ثانية، وبيانات حالية فقط غالبًا لأن العميل القديم يُحدَّث فوق نفسه. أما سؤال المدير «كيف تطورت مبيعات كل فئة شهرًا بشهر لثلاث سنوات؟» فيحتاج مسح ملايين الصفوف وتجميعها: هذا OLAP، أي Online Analytical Processing، المعالجة التحليلية: قراءات ضخمة مجمّعة، كتابات دفعية، وتاريخ محفوظ لا يُمحى.",
      "تشغيل سؤال OLAP على نظام OLTP وقت الذروة يبطئ البيع نفسه ويزاحم العملاء على الموارد، فضلًا عن أن بيانات التشغيل مبعثرة في أنظمة كثيرة (متجر، محاسبة، شحن) بصيغ متناقضة وبلا تاريخ. لذلك نبني مستودع البيانات (Data Warehouse): نسخة تحليلية منفصلة تُنسخ إليها البيانات دوريًا، تُنظَّف وتُوحَّد وتُرتَّب في جداول مصممة للأسئلة، ويحتفظ بالتاريخ كاملًا. أدوات ذكاء الأعمال (Business Intelligence, BI) كاللوحات والتقارير تقرأ من المستودع لا من نظام البيع. هذا الكورس يعلمك تصميم هذا المستودع وبناءه خطوة بخطوة.",
    ],
    explanationEn: [
      "A database is an organized store that keeps data and retrieves it precisely. A table inside it resembles a spreadsheet: columns describe the kind of information, such as customer name and price, and rows are individual records, such as one purchase order. The primary key is a column that uniquely identifies each row, like the order number. SQL is the language for asking and changing these tables: SELECT reads, INSERT adds, UPDATE modifies. Everything in this course stands on these four bricks, so make sure of them before continuing.",
      "When an online store sells, its operational system processes thousands of small operations instantly: create an order, decrement stock, confirm payment. That is OLTP, Online Transaction Processing: many small writes, reads of a few rows by key, millisecond speed, and usually only current data because an old customer record is overwritten in place. The manager's question 'how did sales of each category evolve month by month for three years?' needs scanning and aggregating millions of rows: that is OLAP, Online Analytical Processing: huge aggregated reads, batch writes, and preserved history that is never erased.",
      "Running an OLAP question on the OLTP system at peak time slows selling itself and competes with customers for resources; operational data is also scattered across many systems (store, accounting, shipping) in conflicting formats with no history. So we build a data warehouse: a separate analytical copy where data is copied periodically, cleaned, unified, arranged in tables designed for questions, and history is kept in full. Business intelligence (BI) tools such as dashboards and reports read from the warehouse, not the sales system. This course teaches you to design and build that warehouse step by step.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: جدول طلبات تشغيلي تسأله بـSQL",
          en: "Easy example first: an operational orders table you query with SQL",
        },
        paragraphs: {
          ar: [
            "(1) ننشئ جدول طلبات صغيرًا لمتجر وهمي اسمه «متجر النور» بثلاثة طلبات. (2) نسأل: كم طلبًا لكل حالة؟ لاحظ أن السؤال يمسح الجدول كله ويجمّع، وهو بذرة سؤال تحليلي. (3) في نظام بيع حقيقي توجد ملايين الصفوف وعملاء ينتظرون إتمام الشراء أثناء مسحك. جرّب تغيير حالة طلب إلى 'paid' وتشغيل الاستعلام مجددًا وملاحظة تغير العددين.",
            "تجهيز الأدوات: SQLite قاعدة بيانات خفيفة في ملف واحد، وDuckDB محرك تحليلي سريع يعمل محليًا أيضًا؛ كلاهما مجاني. ثبّت أحدهما وافتح الطرفية (Terminal) واكتب sqlite3 --version أو duckdb --version؛ ظهور رقم إصدار يعني أنك جاهز. لا خوادم ولا حسابات سحابية في هذا الكورس إلا كمفاهيم.",
          ],
          en: [
            "(1) We create a small orders table for a fictional store, Noor Store, with three orders. (2) We ask: how many orders per status? Notice the question scans the whole table and aggregates — the seed of an analytical question. (3) In a real sales system there are millions of rows and customers waiting to check out while you scan. Try changing one order's status to 'paid', rerun, and watch both counts change.",
            "Tooling: SQLite is a lightweight database in a single file; DuckDB is a fast analytical engine that also runs locally; both are free. Install one, open a terminal, and run sqlite3 --version or duckdb --version; a version number means you are ready. No servers or cloud accounts in this course except as concepts.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- جدول طلبات تشغيلي صغير (OLTP)\nCREATE TABLE orders (\n  order_id INTEGER PRIMARY KEY,  -- المفتاح الأساسي\n  customer TEXT,                 -- اسم العميل\n  status   TEXT,                 -- حالة الطلب\n  amount   REAL                  -- قيمة الطلب\n);\nINSERT INTO orders VALUES\n  (1, 'Sara',  'paid',    120),\n  (2, 'Omar',  'paid',     80),\n  (3, 'Layla', 'pending', 200);\n-- سؤال تجميعي: كم طلبًا وما مجموع كل حالة؟\nSELECT status, COUNT(*) AS orders_count, SUM(amount) AS total\nFROM orders\nGROUP BY status\nORDER BY status;",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) CREATE TABLE ينشئ الجدول وأعمدته وأنواعها. (2) INSERT يضيف ثلاثة صفوف. (3) SELECT مع GROUP BY يجمع الصفوف بحسب الحالة ويعدّها بـCOUNT ويجمع مبالغها بـSUM. النتيجة صفان: paid طلبان مجموعهما 200، وpending طلب واحد 200.",
            en: "Line by line: (1) CREATE TABLE creates the table, its columns, and types. (2) INSERT adds three rows. (3) SELECT with GROUP BY groups rows by status, counts with COUNT, sums amounts with SUM. The result is two rows: paid has two orders totaling 200; pending has one order of 200.",
          },
          expectedOutput: "paid | 2 | 200\npending | 1 | 200",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل «من ينتظر؟» قبل أي استعلام ثقيل",
            en: "Tip: ask 'who is waiting?' before any heavy query",
          },
          body: {
            ar: "إن كان جوابك «عملاء يدفعون الآن» فمكان سؤالك التحليلي مستودع منفصل لا نظام البيع.",
            en: "If the answer is 'customers paying right now', your analytical question belongs in a separate warehouse, not the sales system.",
          },
        },
      },
      {
        title: {
          ar: "أول استعلام نجمي: حقائق تلتقي بُعدًا",
          en: "First star query: facts meet a dimension",
        },
        paragraphs: {
          ar: [
            "في المستودع نرتّب البيانات في جدول حقائق (Fact Table) يحمل الأرقام القابلة للجمع مثل كمية البيع وقيمته، وجداول أبعاد (Dimension Tables) تحمل الوصف مثل اسم المنتج وفئته. الربط بينهما بـJOIN على مفتاح مشترك يسمى استعلامًا نجميًا لأن الحقائق في الوسط والأبعاد حولها كالنجمة؛ سنبني هذا التصميم بعمق في الدروس التالية.",
            "لاحظ الفرق في شكل السؤال: لم نعد نسأل عن طلب بعينه، بل نجمع آلاف القياسات بحسب وصف. هذا هو قلب OLAP: أرقام من الحقائق، وسياق من الأبعاد، وتجميع GROUP BY.",
          ],
          en: [
            "In the warehouse we arrange data into a fact table holding additive numbers such as quantity sold and amount, and dimension tables holding description such as product name and category. Joining them with JOIN on a shared key is called a star query because facts sit in the center and dimensions around them like a star; we build this design in depth in coming lessons.",
            "Notice how the question changed shape: we no longer ask about one specific order; we aggregate thousands of measurements by description. That is the heart of OLAP: numbers from facts, context from dimensions, aggregation with GROUP BY.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- بُعد المنتج: الوصف\nCREATE TABLE dim_product (\n  product_key INTEGER PRIMARY KEY,\n  product_name TEXT, category TEXT\n);\nINSERT INTO dim_product VALUES\n  (1, 'Keyboard', 'Electronics'),\n  (2, 'Notebook', 'Stationery');\n-- جدول الحقائق: الأرقام\nCREATE TABLE fact_sales (\n  product_key INTEGER, quantity INTEGER, amount REAL\n);\nINSERT INTO fact_sales VALUES (1, 2, 160), (1, 1, 80), (2, 5, 50);\n-- استعلام نجمي: المبيعات بحسب الفئة\nSELECT p.category, SUM(f.quantity) AS units, SUM(f.amount) AS revenue\nFROM fact_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nGROUP BY p.category\nORDER BY revenue DESC;",
          explanation: {
            ar: "(1) dim_product يصف المنتجات وفئاتها. (2) fact_sales يسجل كل عملية بيع بكمية وقيمة ومفتاح منتج. (3) JOIN يلصق الوصف بالرقم، وGROUP BY يجمع بحسب الفئة: إلكترونيات 3 وحدات بقيمة 240، وقرطاسية 5 وحدات بقيمة 50.",
            en: "(1) dim_product describes products and categories. (2) fact_sales records each sale with quantity, amount, and product key. (3) JOIN attaches description to number and GROUP BY aggregates by category: Electronics 3 units worth 240, Stationery 5 units worth 50.",
          },
          expectedOutput: "Electronics | 3 | 240\nStationery | 5 | 50",
        },
        table: {
          title: {
            ar: "قرار: أين يذهب سؤالك؟ OLTP أم مستودع؟",
            en: "Decision: where does your question belong, OLTP or warehouse?",
          },
          headers: {
            ar: ["السؤال", "المكان", "لماذا"],
            en: ["Question", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل طلب العميلة سارة رقم 42 مدفوع؟",
                "نظام OLTP",
                "صف واحد بمفتاحه، جواب فوري",
              ],
              cellsEn: [
                "Is Sara's order 42 paid?",
                "OLTP system",
                "One row by key, instant answer",
              ],
            },
            {
              cellsAr: [
                "مبيعات كل فئة شهريًا لثلاث سنوات؟",
                "المستودع (OLAP)",
                "مسح وتجميع وتاريخ محفوظ",
              ],
              cellsEn: [
                "Sales per category monthly for 3 years?",
                "Warehouse (OLAP)",
                "Scan, aggregate, preserved history",
              ],
            },
            {
              cellsAr: [
                "خصم قطعة من المخزون عند البيع؟",
                "نظام OLTP",
                "كتابة صغيرة لحظية متزامنة",
              ],
              cellsEn: [
                "Decrement stock on sale?",
                "OLTP system",
                "Small instant concurrent write",
              ],
            },
            {
              cellsAr: [
                "أفضل 10 عملاء ربحية هذا العام؟",
                "المستودع (OLAP)",
                "تجميع واسع عبر أنظمة متعددة",
              ],
              cellsEn: [
                "Top 10 profitable customers this year?",
                "Warehouse (OLAP)",
                "Wide aggregation across systems",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقارير ثقيلة على قاعدة البيع",
          en: "Mistake: heavy reports on the sales database",
        },
        body: {
          ar: "استعلام تجميعي على ملايين الصفوف وقت الذروة يبطئ إتمام الشراء للعملاء؛ انسخ إلى مستودع واسأل هناك.",
          en: "An aggregating query over millions of rows at peak slows checkout for customers; copy to a warehouse and ask there.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار المستودع نسخة احتياطية",
          en: "Mistake: treating the warehouse as a backup",
        },
        body: {
          ar: "المستودع يعيد تشكيل البيانات للأسئلة ويحتفظ بالتاريخ بصيغ تحليلية؛ النسخ الاحتياطي يعيد النظام كما كان. غرضان مختلفان تمامًا.",
          en: "The warehouse reshapes data for questions and keeps history analytically; a backup restores the system as it was. Entirely different purposes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث التاريخ فوق نفسه",
          en: "Mistake: overwriting history in place",
        },
        body: {
          ar: "إن حدّثت مدينة العميل في المستودع كما في نظام البيع، ضاع سؤال «مبيعاتنا في مدينته القديمة العام الماضي». التاريخ أصل لا يُمحى.",
          en: "If you overwrite a customer's city in the warehouse as in the sales system, 'last year's sales in their old city' becomes unanswerable. History is an asset, never erased.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الأسئلة",
          en: "Exercise: classify the questions",
        },
        prompt: {
          ar: "صنّف كل سؤال OLTP أم OLAP مع تعليل بسطر: (1) عنوان شحن الطلب 991؟ (2) نمو الإيرادات ربعًا بربع؟ (3) تأكيد دفع الآن؟ (4) نسبة مرتجعات كل فرع سنويًا؟",
          en: "Classify each question as OLTP or OLAP with one-line reasoning: (1) shipping address of order 991? (2) revenue growth quarter by quarter? (3) confirm a payment now? (4) return rate per branch yearly?",
        },
        requirements: {
          ar: ["تصنيف وتعليل لكل سؤال.", "سؤال إضافي من عندك لكل نوع."],
          en: [
            "A classification and reason per question.",
            "One extra question of your own per type.",
          ],
        },
        hint: {
          ar: "اسأل: صف واحد الآن أم ملايين الصفوف عبر الزمن؟",
          en: "Ask: one row now, or millions of rows over time?",
        },
        solution: {
          language: "sql",
          code: "-- التصنيف (تعليقات فقط، لا تنفيذ)\n-- 1 OLTP: صف واحد بمفتاحه\n-- 2 OLAP: تجميع عبر الزمن\n-- 3 OLTP: كتابة لحظية\n-- 4 OLAP: نسبة مجمعة سنويًا\nSELECT 'OLTP, OLAP, OLTP, OLAP' AS answers;",
          explanation: {
            ar: "القاعدة العملية: عمليات اليوم الواحدة OLTP، وأسئلة الاتجاه والمقارنة والتاريخ OLAP.",
            en: "The working rule: single today's operations are OLTP; trend, comparison, and history questions are OLAP.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسّع الاستعلام النجمي",
          en: "Exercise: extend the star query",
        },
        prompt: {
          ar: "أضف منتجًا ثالثًا في فئة Electronics وبيعين له، ثم أعد الاستعلام النجمي وفسّر تغير النتيجة قبل تشغيلها.",
          en: "Add a third product in Electronics with two sales, rerun the star query, and predict the change before running it.",
        },
        requirements: {
          ar: ["تنبؤ مكتوب قبل التشغيل.", "مقارنة التنبؤ بالمخرجات الفعلية."],
          en: [
            "A written prediction before running.",
            "Comparison of prediction with actual output.",
          ],
        },
        hint: {
          ar: "اجمع بيدك أولًا: وحدات الإلكترونيات وقيمتها الجديدة.",
          en: "Add by hand first: the new Electronics units and revenue.",
        },
        solution: {
          language: "sql",
          code: "-- إضافة منتج ومبيعاته ثم إعادة التجميع\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, quantity INTEGER, amount REAL);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics'),(2,'Notebook','Stationery'),(3,'Mouse','Electronics');\nINSERT INTO fact_sales VALUES (1,2,160),(1,1,80),(2,5,50),(3,4,120),(3,1,30);\nSELECT p.category, SUM(f.quantity) AS units, SUM(f.amount) AS revenue\nFROM fact_sales f JOIN dim_product p ON p.product_key = f.product_key\nGROUP BY p.category ORDER BY revenue DESC;",
          explanation: {
            ar: "الإلكترونيات تصبح 8 وحدات بقيمة 390؛ التنبؤ قبل التشغيل عادة المهندس الذي يفهم بياناته.",
            en: "Electronics becomes 8 units worth 390; predicting before running is the habit of an engineer who understands their data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة البيانات جداول من صفوف وأعمدة، والمفتاح يميز كل صف.",
      "OLTP عمليات صغيرة لحظية، وOLAP أسئلة مجمعة عبر التاريخ.",
      "المستودع نسخة تحليلية منفصلة تحفظ التاريخ وتخدم BI.",
      "الحقائق أرقام، والأبعاد وصف، والربط بينهما استعلام نجمي.",
      "لا تُثقل نظام البيع بأسئلة المديرين.",
    ],
    takeawaysEn: [
      "A database is tables of rows and columns; a key identifies each row.",
      "OLTP is small instant operations; OLAP is aggregated questions over history.",
      "The warehouse is a separate analytical copy preserving history for BI.",
      "Facts are numbers, dimensions are description, joined in a star query.",
      "Never burden the sales system with managers' questions.",
    ],
    glossary: [
      {
        term: "قاعدة البيانات (Database)",
        definition: {
          ar: "مخزن منظم للبيانات في جداول قابلة للسؤال بـSQL.",
          en: "An organized store of data in tables queryable with SQL.",
        },
      },
      {
        term: "OLTP",
        definition: {
          ar: "معالجة تشغيلية: عمليات صغيرة لحظية كإنشاء طلب.",
          en: "Operational processing: small instant operations like creating an order.",
        },
      },
      {
        term: "OLAP",
        definition: {
          ar: "معالجة تحليلية: تجميع واسع عبر التاريخ للإجابة عن أسئلة الاتجاه.",
          en: "Analytical processing: wide aggregation over history for trend questions.",
        },
      },
      {
        term: "مستودع البيانات (Data Warehouse)",
        definition: {
          ar: "نسخة تحليلية موحدة محفوظة التاريخ مصممة للأسئلة والتقارير.",
          en: "A unified, history-preserving analytical copy designed for questions and reports.",
        },
      },
      {
        term: "ذكاء الأعمال (Business Intelligence, BI)",
        definition: {
          ar: "لوحات وتقارير تقرأ المستودع لتحويل البيانات إلى قرارات.",
          en: "Dashboards and reports reading the warehouse to turn data into decisions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- جدول طلبات تشغيلي صغير (OLTP)\nCREATE TABLE orders (\n  order_id INTEGER PRIMARY KEY,  -- المفتاح الأساسي\n  customer TEXT,                 -- اسم العميل\n  status   TEXT,                 -- حالة الطلب\n  amount   REAL                  -- قيمة الطلب\n);\nINSERT INTO orders VALUES\n  (1, 'Sara',  'paid',    120),\n  (2, 'Omar',  'paid',     80),\n  (3, 'Layla', 'pending', 200);\n-- سؤال تجميعي: كم طلبًا وما مجموع كل حالة؟\nSELECT status, COUNT(*) AS orders_count, SUM(amount) AS total\nFROM orders\nGROUP BY status\nORDER BY status;",
    quiz: [
      {
        questionAr:
          "مدير يريد مبيعات كل فئة شهريًا لثلاث سنوات أثناء ذروة البيع. أين يُشغَّل الاستعلام؟",
        questionEn:
          "A manager wants monthly sales per category for three years during peak selling. Where does the query run?",
        optionsAr: [
          "في المستودع المنفصل",
          "على قاعدة البيع مباشرة لأنه أحدث",
          "على حاسوب المدير الشخصي",
          "داخل تطبيق الهاتف للعميل",
        ],
        optionsEn: [
          "In the separate warehouse",
          "Directly on the sales database because it is freshest",
          "On the manager's personal laptop",
          "Inside the customer's phone app",
        ],
        answer: 0,
        explanationAr:
          "سؤال تجميعي تاريخي مكانه OLAP حتى لا يزاحم عمليات الشراء.",
        explanationEn:
          "An aggregating historical question belongs in OLAP so it never competes with checkout.",
      },
      {
        questionAr: "أي وصف يطابق OLTP؟",
        questionEn: "Which description matches OLTP?",
        optionsAr: [
          "مسح ملايين الصفوف للتجميع الشهري، وهو ما يفعله كثيرون أول مرة",
          "كتابات صغيرة كثيرة وقراءة صفوف قليلة بمفتاحها",
          "تقارير ربع سنوية للمديرين",
          "أرشيف تاريخي لا يُحدَّث أبدًا",
        ],
        optionsEn: [
          "Scanning millions of rows for monthly aggregation",
          "Many small writes, few rows read by key",
          "Quarterly reports for managers",
          "A historical archive never updated",
        ],
        answer: 1,
        explanationAr: "OLTP يخدم العملية الواحدة الآن بسرعة واتساق.",
        explanationEn:
          "OLTP serves the single operation now, fast and consistently.",
      },
      {
        questionAr: "لماذا لا يكفي نسخ قاعدة البيع كما هي وتسميته مستودعًا؟",
        questionEn: "Why is copying the sales database as-is not a warehouse?",
        optionsAr: [
          "لأن النسخ ممنوع قانونًا دائمًا، دون النظر إلى أثر ذلك لاحقًا",
          "لأن SQL لا يعمل على النسخ",
          "لأنه لا يوحد المصادر ولا يحفظ التاريخ ولا يرتب للأسئلة",
          "لأن الجداول تصبح أثقل لونًا",
        ],
        optionsEn: [
          "Copying is always legally forbidden, without considering later effects, with no documentation or checks",
          "SQL does not run on copies",
          "It does not unify sources, preserve history, or arrange for questions",
          "Tables become heavier in color",
        ],
        answer: 2,
        explanationAr: "المستودع إعادة تشكيل تحليلية، لا مجرد نسخة طبق الأصل.",
        explanationEn:
          "A warehouse is an analytical reshaping, not a mere replica.",
      },
      {
        questionAr: "في الاستعلام النجمي، أين تعيش الأرقام القابلة للجمع؟",
        questionEn: "In a star query, where do the additive numbers live?",
        optionsAr: [
          "في جدول البُعد الوصفي",
          "في عنوان التقرير",
          "في ذاكرة المتصفح فقط",
          "في جدول الحقائق",
        ],
        optionsEn: [
          "In the descriptive dimension table",
          "In the report title",
          "Only in browser memory",
          "In the fact table",
        ],
        answer: 3,
        explanationAr: "الحقائق قياسات، والأبعاد سياق يصفها.",
        explanationEn:
          "Facts are measurements; dimensions are their describing context.",
      },
    ],
  },
  {
    slug: "warehouse-architecture-staging-core-marts",
    titleAr:
      "معمارية المستودع (Warehouse Architecture): التجهيز والقلب والأسواق الفرعية",
    titleEn: "Warehouse Architecture: Staging, Core, and Data Marts",
    summaryAr:
      "رحلة البيانات من المصدر إلى اللوحة عبر ثلاث طبقات: منطقة التجهيز (Staging)، والقلب الموحد (Core)، والأسواق الفرعية (Data Marts) لكل قسم. تتعرف منهجي كيمبال (Kimball) وإنمون (Inmon) وبحيرة البيانات (Data Lake) والبحيرة المنزلية (Lakehouse) بلا خلط.",
    summaryEn:
      "The data journey from source to dashboard through three layers: staging, the unified core, and departmental data marts. Meet the Kimball and Inmon approaches, data lakes, and lakehouses without confusion.",
    duration: "80 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/",
    prerequisitesAr: [
      "الدرس السابق: OLTP مقابل OLAP والاستعلام النجمي الأول.",
      "أساسيات SELECT وJOIN وGROUP BY.",
    ],
    prerequisitesEn: [
      "Previous lesson: OLTP vs OLAP and the first star query.",
      "Basics of SELECT, JOIN, and GROUP BY.",
    ],
    objectivesAr: [
      "رسم طبقات المستودع الثلاث ووظيفة كل طبقة ومدخلاتها ومخرجاتها.",
      "التمييز بين منهج كيمبال التصاعدي وإنمون التنازلي ومتى يصلح كل.",
      "شرح الفرق بين المستودع والبحيرة والبحيرة المنزلية (Lakehouse).",
      "بناء خط صغير: تجهيز خام ثم قلب نظيف ثم سوق فرعي للمبيعات.",
    ],
    objectivesEn: [
      "Draw the three warehouse layers with each layer's job, inputs, and outputs.",
      "Distinguish Kimball bottom-up from Inmon top-down and when each fits.",
      "Explain warehouse vs data lake vs lakehouse.",
      "Build a mini pipeline: raw staging, clean core, sales mart.",
    ],
    explanationAr: [
      "تخيل مطبخ مطعم كبير: منطقة التجهيز (Staging Area) هي غرفة استلام المواد الخام كما وصلت من الموردين، بعيوبها وتكرارها، لا يأكل منها زبون. القلب (Core) هو المخزن المنظم والمطبخ المركزي حيث تُنظَّف المواد وتُوحَّد أسماؤها ومقاديرها. الأسواق الفرعية (Data Marts) هي محطات تقديم متخصصة: محطة حلويات لقسم، ومحطة مشويات لآخر، كلٌّ مهيأة لأسئلة قسم بعينه. في المستودع: التجهيز نسخ خام أمينة من المصادر، والقلب نموذج موحد متسق عبر الشركة، والأسواق جداول نجمية جاهزة لأسئلة المبيعات أو المالية أو التسويق.",
      "منهجان تاريخيان لبناء هذا: رالف كيمبال (Ralph Kimball) يقترح البدء تصاعديًا (Bottom-Up) بأسواق فرعية نجمية لقسم واحد سريع القيمة، بشرط أبعاد متوافقة (Conformed Dimensions) مشتركة حتى تتكامل الأسواق لاحقًا في مستودع افتراضي واحد. بيل إنمون (Bill Inmon) يقترح تنازليًا (Top-Down): قلب مؤسسي موحد مُطبَّع (Normalized) أولًا ثم أسواق تُشتق منه. عمليًا تمزج فرق كثيرة: قلب موحد خفيف وأسواق نجمية فوقه، وهو ما يسمى أحيانًا معمارية الطبقات الثلاث التي نمارسها هنا.",
      "أما بحيرة البيانات (Data Lake) فتخزن الملفات الخام بصيغها الأصلية رخيصًا في تخزين كائني (Object Storage) وتؤجل التشكيل لوقت القراءة، وهي ممتازة للبيانات غير المهيكلة والتعلم الآلي لكنها قد تتحول مستنقعًا بلا حوكمة. البحيرة المنزلية (Lakehouse) تضيف فوق البحيرة طبقة جداول معاملاتية مثل Delta Lake وApache Iceberg تمنح موثوقية المستودع مع مرونة البحيرة. القاعدة: لا تختار بالموضة؛ اختر بحسب شكل بياناتك وأسئلتك وكلفة فريقك. في هذا الكورس نبني مستودعًا نجميًا يعمل على SQLite وDuckDB وينتقل مفاهيميًا إلى Snowflake وBigQuery.",
    ],
    explanationEn: [
      "Imagine a large restaurant kitchen: the staging area is the receiving room where raw materials arrive as suppliers sent them, flaws and duplicates included; no customer eats from it. The core is the organized store and central kitchen where materials are cleaned and names and measures unified. Data marts are specialized serving stations: desserts for one department, grills for another, each shaped for that department's questions. In a warehouse: staging holds faithful raw copies of sources, the core holds one consistent company-wide model, and marts hold star tables ready for sales, finance, or marketing questions.",
      "Two historical approaches build this: Ralph Kimball proposes bottom-up — start with star-schema marts for one department for fast value, provided dimensions are conformed and shared so marts later integrate into one virtual warehouse. Bill Inmon proposes top-down: a normalized enterprise core first, then marts derived from it. In practice many teams blend: a light unified core with star marts on top, the three-layer architecture we practice here.",
      "A data lake stores raw files in original formats cheaply in object storage and postpones shaping until read time; excellent for unstructured data and machine learning, but it can become a swamp without governance. A lakehouse adds a transactional table layer such as Delta Lake or Apache Iceberg over the lake, giving warehouse reliability with lake flexibility. The rule: do not choose by fashion; choose by your data's shape, your questions, and your team's cost. In this course we build a star warehouse running on SQLite and DuckDB that transfers conceptually to Snowflake and BigQuery.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: من خام متسخ إلى قلب نظيف",
          en: "Easy example: from dirty raw to clean core",
        },
        paragraphs: {
          ar: [
            "(1) جدول تجهيز يستقبل مبيعات خامًا فيها مدينة مكتوبة بصيغتين وكمية سالبة خاطئة. (2) خطوة تنظيف توحّد الصيغة وتستبعد الصف الفاسد وتوثق الاستبعاد. (3) القلب يحتفظ بالنظيف فقط. لاحظ أننا لم نعدّل الخام نفسه: التجهيز شاهد أمين على ما وصل، والتنظيف قرار موثق في الطبقة التالية.",
            "قاعدة ذهبية: كل طبقة قابلة لإعادة البناء من التي قبلها. إن اكتشفت خطأ تنظيف بعد شهر، أصلح القاعدة وأعد التشغيل من الخام المحفوظ بدل مطاردة التعديلات اليدوية.",
          ],
          en: [
            "(1) A staging table receives raw sales with a city written two ways and one wrong negative quantity. (2) A cleaning step unifies the format, excludes the corrupt row, and documents the exclusion. (3) The core keeps only the clean. Notice we never edited the raw itself: staging is a faithful witness of what arrived; cleaning is a documented decision in the next layer.",
            "Golden rule: every layer is rebuildable from the one before it. If you discover a cleaning bug after a month, fix the rule and rerun from preserved raw instead of chasing manual edits.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- منطقة التجهيز: خام كما وصل من المصدر\nCREATE TABLE stg_sales_raw (sale_id INTEGER, city TEXT, qty INTEGER, amount REAL);\nINSERT INTO stg_sales_raw VALUES\n  (1, 'CAIRO', 2, 160), (2, 'Cairo ', 1, 80), (3, 'Giza', -5, 999);\n-- القلب: توحيد الصيغة واستبعاد الفاسد بقاعدة موثقة\nCREATE TABLE core_sales AS\nSELECT sale_id, TRIM(LOWER(city)) AS city, qty, amount\nFROM stg_sales_raw\nWHERE qty > 0;  -- قاعدة جودة: الكمية موجبة دائمًا\nSELECT * FROM core_sales ORDER BY sale_id;",
          explanation: {
            ar: "(1) الخام فيه CAIRO وCairo بمسافة وكمية سالبة. (2) TRIM وLOWER يوحدان المدينة، وWHERE يستبعد الصف الفاسد. (3) القلب صفان نظيفان بصيغة موحدة، والخام باقٍ شاهدًا.",
            en: "(1) Raw has CAIRO, 'Cairo ' with a space, and a negative quantity. (2) TRIM and LOWER unify the city; WHERE excludes the corrupt row. (3) The core holds two clean rows in unified format, and raw remains as witness.",
          },
          expectedOutput: "1 | cairo | 2 | 160\n2 | cairo | 1 | 80",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنظّف فوق الخام نفسه",
            en: "Warning: never clean over the raw itself",
          },
          body: {
            ar: "تعديل التجهيز يمحو الدليل ويمنع إعادة البناء والتدقيق؛ اكتب النظيف في طبقة جديدة دائمًا.",
            en: "Editing staging erases evidence and prevents rebuild and audit; always write clean output into a new layer.",
          },
        },
      },
      {
        title: {
          ar: "السوق الفرعي: نجمة جاهزة لقسم المبيعات",
          en: "The data mart: a ready star for the sales department",
        },
        paragraphs: {
          ar: [
            "السوق الفرعي (Data Mart) ليس نسخة صغيرة عشوائية، بل نموذج نجمي مصمم لأسئلة قسم: حقائق مبيعات حولها أبعاد منتج وعميل وتاريخ. محلل المبيعات يسأل السوق مباشرة دون فهم قلب الشركة كله، بينما يضمن القلب أن تعريف «الإيراد» واحد في كل الأسواق.",
            "إن بنى كل قسم سوقه من الخام مباشرة بتعريفاته الخاصة، حصلت الشركة على خمسة أرقام إيراد متناقضة. الطبقات ليست بيروقراطية؛ هي ما يجعل الرقم الواحد موثوقًا.",
          ],
          en: [
            "A data mart is not a random mini-copy; it is a star model designed for one department's questions: sales facts surrounded by product, customer, and date dimensions. The sales analyst queries the mart directly without understanding the whole company core, while the core guarantees 'revenue' has one definition across all marts.",
            "If every department builds its mart straight from raw with its own definitions, the company gets five conflicting revenue numbers. Layers are not bureaucracy; they are what makes one number trustworthy.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- سوق مبيعات فرعي: تجميع جاهز لسؤال متكرر\nCREATE TABLE core_sales (city TEXT, qty INTEGER, amount REAL);\nINSERT INTO core_sales VALUES ('cairo',2,160),('cairo',1,80),('giza',3,150);\nCREATE TABLE mart_sales_by_city AS\nSELECT city, SUM(qty) AS units, SUM(amount) AS revenue\nFROM core_sales GROUP BY city;\nSELECT * FROM mart_sales_by_city ORDER BY revenue DESC;",
          explanation: {
            ar: "السوق الفرعي يجمع القلب بحسب المدينة مرة واحدة عند البناء، فتقرأ اللوحة صفين جاهزين بدل مسح كل عملية بيع عند كل فتح.",
            en: "The mart aggregates the core by city once at build time, so the dashboard reads two ready rows instead of scanning every sale on each open.",
          },
          expectedOutput: "cairo | 3 | 240\ngiza | 3 | 150",
        },
        table: {
          title: {
            ar: "قرار: كيمبال أم إنمون أم بحيرة؟",
            en: "Decision: Kimball, Inmon, or lake?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قسم واحد يحتاج تقارير سريعًا",
                "كيمبال: سوق نجمي أولًا",
                "قيمة سريعة بأبعاد متوافقة للتوسع",
              ],
              cellsEn: [
                "One department needs reports fast",
                "Kimball: star mart first",
                "Fast value with conformed dimensions to grow",
              ],
            },
            {
              cellsAr: [
                "شركة ضخمة بتعريفات متنازعة",
                "إنمون: قلب موحد أولًا",
                "اتساق مؤسسي قبل الأسواق",
              ],
              cellsEn: [
                "Huge company, disputed definitions",
                "Inmon: unified core first",
                "Enterprise consistency before marts",
              ],
            },
            {
              cellsAr: [
                "ملفات خام وصور وسجلات ضخمة",
                "بحيرة بيانات",
                "تخزين رخيص وتشكيل عند القراءة",
              ],
              cellsEn: [
                "Raw files, images, huge logs",
                "Data lake",
                "Cheap storage, shape on read",
              ],
            },
            {
              cellsAr: [
                "بحيرة تحتاج معاملات وموثوقية SQL",
                "بحيرة منزلية Lakehouse",
                "Delta أو Iceberg فوق البحيرة",
              ],
              cellsEn: [
                "Lake needing transactions and SQL reliability",
                "Lakehouse",
                "Delta or Iceberg over the lake",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحات تقرأ من التجهيز الخام",
          en: "Mistake: dashboards reading raw staging",
        },
        body: {
          ar: "الخام متسخ ومتغير الصيغ؛ أي لوحة عليه تنشر أرقامًا لا يمكن الدفاع عنها.",
          en: "Raw is dirty and format-unstable; any dashboard on it publishes indefensible numbers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسواق مستقلة بلا قلب ولا أبعاد مشتركة",
          en: "Mistake: independent marts with no core or shared dimensions",
        },
        body: {
          ar: "كل قسم برقمه الخاص، واجتماع الإدارة يتحول جدالًا حول التعريفات لا القرارات.",
          en: "Each department with its own number turns the management meeting into a definitions argument, not decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحيرة بلا حوكمة",
          en: "Mistake: a lake with no governance",
        },
        body: {
          ar: "ملفات بلا مالك ولا وصف ولا جودة تصبح مستنقعًا لا يجرؤ أحد على السؤال فيه.",
          en: "Files with no owner, description, or quality become a swamp nobody dares query.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم طبقات متجر",
          en: "Exercise: draw a store's layers",
        },
        prompt: {
          ar: "للمتجر مصادر: متجر إلكتروني ومحاسبة وشحن. ارسم جداول التجهيز والقلب وسوقين فرعيين، واكتب وظيفة كل جدول بسطر.",
          en: "The store has sources: e-commerce, accounting, shipping. Draw staging, core, and two marts, writing each table's job in one line.",
        },
        requirements: {
          ar: [
            "ثلاث طبقات مميزة بوضوح.",
            "سوقان لقسمين مختلفين بتعريف إيراد واحد.",
          ],
          en: [
            "Three clearly separated layers.",
            "Two marts for different departments sharing one revenue definition.",
          ],
        },
        hint: {
          ar: "ابدأ من أسئلة القسمين وارجع للخلف نحو المصادر.",
          en: "Start from the two departments' questions and work backward to sources.",
        },
        solution: {
          language: "sql",
          code: "-- مخطط الطبقات (تعليقات)\n-- stg_orders, stg_invoices, stg_shipments  : خام أمين\n-- core_customer, core_product, core_sale   : موحد نظيف\n-- mart_sales (نجمة مبيعات), mart_finance (نجمة مالية)\nSELECT 'staging -> core -> marts' AS architecture;",
          explanation: {
            ar: "الطبقات تفصل الاستلام عن التوحيد عن التقديم، وكل طبقة قابلة لإعادة البناء.",
            en: "Layers separate receiving, unifying, and serving; each is rebuildable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاعدة تنظيف موثقة",
          en: "Exercise: a documented cleaning rule",
        },
        prompt: {
          ar: "أضف إلى مثال القلب قاعدة تستبعد المبالغ الصفرية وتوحّد حالة أسماء المدن، واكتب تعليقًا يوثق القاعدة وسببها.",
          en: "Add to the core example a rule excluding zero amounts and unifying city case, with a comment documenting the rule and its reason.",
        },
        requirements: {
          ar: ["قاعدة في WHERE لا تعديل يدوي.", "تعليق يشرح السبب التجاري."],
          en: [
            "A rule in WHERE, not manual edits.",
            "A comment explaining the business reason.",
          ],
        },
        hint: {
          ar: "المبلغ الصفري عملية ملغاة لا بيع.",
          en: "A zero amount is a cancelled operation, not a sale.",
        },
        solution: {
          language: "sql",
          code: "-- قاعدة: البيع الحقيقي كمية ومبلغ موجبان\nCREATE TABLE stg (city TEXT, qty INTEGER, amount REAL);\nINSERT INTO stg VALUES ('CAIRO',2,160),('Giza',1,0),('giza',3,150);\nSELECT TRIM(LOWER(city)) AS city, qty, amount FROM stg\nWHERE qty > 0 AND amount > 0 ORDER BY city;",
          explanation: {
            ar: "القواعد الموثقة في الكود هي عقد الجودة الذي يراجعه الفريق ويعيد تشغيله.",
            en: "Documented rules in code are the quality contract the team reviews and reruns.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجهيز خام أمين، والقلب موحد نظيف، والأسواق جاهزة للأسئلة.",
      "كيمبال يبدأ بسوق سريع، وإنمون بقلب مؤسسي، والمزج شائع.",
      "البحيرة للخام الرخيص، والبحيرة المنزلية تضيف موثوقية المعاملات.",
      "كل طبقة قابلة لإعادة البناء من التي قبلها.",
      "تعريف واحد للمقياس عبر كل الأسواق شرط الثقة.",
    ],
    takeawaysEn: [
      "Staging is faithful raw, core is unified clean, marts are question-ready.",
      "Kimball starts with a fast mart, Inmon with an enterprise core; blending is common.",
      "Lakes suit cheap raw storage; lakehouses add transaction reliability.",
      "Every layer is rebuildable from the previous one.",
      "One metric definition across marts is the trust condition.",
    ],
    glossary: [
      {
        term: "منطقة التجهيز (Staging Area)",
        definition: {
          ar: "طبقة الاستلام الخام الأمين من المصادر قبل أي تنظيف.",
          en: "The faithful raw receiving layer from sources before any cleaning.",
        },
      },
      {
        term: "القلب (Core)",
        definition: {
          ar: "نموذج موحد نظيف متسق التعريفات عبر الشركة.",
          en: "A unified clean model with consistent definitions company-wide.",
        },
      },
      {
        term: "السوق الفرعي (Data Mart)",
        definition: {
          ar: "نموذج نجمي مصمم لأسئلة قسم بعينه فوق القلب.",
          en: "A star model designed for one department's questions over the core.",
        },
      },
      {
        term: "بحيرة البيانات (Data Lake)",
        definition: {
          ar: "تخزين ملفات خام رخيص مع تشكيل عند القراءة.",
          en: "Cheap raw file storage with shaping at read time.",
        },
      },
      {
        term: "البحيرة المنزلية (Lakehouse)",
        definition: {
          ar: "بحيرة بطبقة جداول معاملاتية كـDelta وIceberg.",
          en: "A lake with a transactional table layer such as Delta or Iceberg.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- منطقة التجهيز: خام كما وصل من المصدر\nCREATE TABLE stg_sales_raw (sale_id INTEGER, city TEXT, qty INTEGER, amount REAL);\nINSERT INTO stg_sales_raw VALUES\n  (1, 'CAIRO', 2, 160), (2, 'Cairo ', 1, 80), (3, 'Giza', -5, 999);\n-- القلب: توحيد الصيغة واستبعاد الفاسد بقاعدة موثقة\nCREATE TABLE core_sales AS\nSELECT sale_id, TRIM(LOWER(city)) AS city, qty, amount\nFROM stg_sales_raw\nWHERE qty > 0;  -- قاعدة جودة: الكمية موجبة دائمًا\nSELECT * FROM core_sales ORDER BY sale_id;",
    quiz: [
      {
        questionAr: "أين تضع نسخة خام كما وصلت من نظام الشحن؟",
        questionEn:
          "Where do you put a raw copy exactly as it arrived from shipping?",
        optionsAr: [
          "السوق الفرعي للمبيعات",
          "منطقة التجهيز",
          "لوحة المدير مباشرة",
          "جدول الحقائق النهائي",
        ],
        optionsEn: [
          "The sales data mart",
          "The staging area",
          "Directly on the manager's dashboard",
          "The final fact table",
        ],
        answer: 1,
        explanationAr: "التجهيز يستقبل الخام أمينًا قبل أي قرار تنظيف.",
        explanationEn:
          "Staging receives raw faithfully before any cleaning decision.",
      },
      {
        questionAr:
          "قسم مبيعات يحتاج تقارير خلال أسبوعين وشركة صغيرة. المنهج الأنسب؟",
        questionEn:
          "Sales needs reports in two weeks at a small company. Best approach?",
        optionsAr: [
          "إنمون: قلب مؤسسي كامل أولًا مهما طال",
          "بحيرة بلا أي نموذج",
          "الاستعلام على نظام البيع",
          "كيمبال: سوق نجمي بأبعاد متوافقة",
        ],
        optionsEn: [
          "Inmon: full enterprise core first however long",
          "A lake with no model at all",
          "Querying the sales system",
          "Kimball: star mart with conformed dimensions",
        ],
        answer: 3,
        explanationAr: "قيمة سريعة الآن مع قابلية تكامل لاحقًا.",
        explanationEn: "Fast value now with later integrability.",
      },
      {
        questionAr: "ما الذي يميز البحيرة المنزلية عن البحيرة؟",
        questionEn: "What distinguishes a lakehouse from a lake?",
        optionsAr: [
          "طبقة جداول معاملاتية فوق التخزين الخام",
          "ألوان واجهة أجمل",
          "غياب أي ملفات خام",
          "استحالة استخدام SQL",
        ],
        optionsEn: [
          "A transactional table layer over raw storage",
          "Prettier interface colors",
          "No raw files at all",
          "SQL becomes impossible",
        ],
        answer: 0,
        explanationAr: "Delta وIceberg يمنحان معاملات وموثوقية فوق البحيرة.",
        explanationEn:
          "Delta and Iceberg bring transactions and reliability over the lake.",
      },
      {
        questionAr:
          "خمسة أقسام بخمسة أرقام إيراد مختلفة. السبب المعماري الأرجح؟",
        questionEn:
          "Five departments, five different revenue numbers. Likeliest architectural cause?",
        optionsAr: [
          "كثرة الاجتماعات",
          "بطء الشبكة الداخلية",
          "أسواق مستقلة من الخام بلا قلب ولا تعريفات موحدة",
          "اختلاف ألوان اللوحات",
        ],
        optionsEn: [
          "Too many meetings",
          "Slow internal network",
          "Independent marts from raw with no core or unified definitions",
          "Different dashboard colors",
        ],
        answer: 2,
        explanationAr: "غياب الطبقة الموحدة يضاعف التعريفات والأرقام.",
        explanationEn:
          "Missing the unifying layer multiplies definitions and numbers.",
      },
    ],
  },
  {
    slug: "dimensional-modeling-facts-dimensions",
    titleAr:
      "النمذجة البعدية (Dimensional Modeling): الحقائق والأبعاد والقياسات",
    titleEn: "Dimensional Modeling: Facts, Dimensions, and Measures",
    summaryAr:
      "قلب منهج كيمبال: جدول حقائق (Fact Table) للأرقام وجداول أبعاد (Dimension Tables) للوصف. تتعلم اختيار القياسات (Measures) وأنواع قابليتها للجمع: جمعية كليًا وجزئيًا وغير جمعية، وتصميم بُعد واسع مفهوم بدل جداول مطبعة مبعثرة.",
    summaryEn:
      "The heart of Kimball: a fact table for numbers and dimension tables for description. Learn to choose measures and their additivity — fully, semi, and non-additive — and design a wide understandable dimension instead of scattered normalized tables.",
    duration: "85 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الدرسان السابقان: OLAP وطبقات المستودع.",
      "JOIN وGROUP BY وSUM وAVG.",
    ],
    prerequisitesEn: [
      "Previous lessons: OLAP and warehouse layers.",
      "JOIN, GROUP BY, SUM, and AVG.",
    ],
    objectivesAr: [
      "تصنيف أي عمود: قياس في حقائق أم وصف في بُعد أم مفتاح ربط.",
      "التمييز بين القياس الجمعي كليًا وجزئيًا وغير الجمعي مع أمثلة.",
      "تصميم بُعد منتج واسع بأعمدة وصفية غنية يفهمها المحلل.",
      "كتابة استعلام يجمع قياسين بحسب مستويين وصفيين مختلفين.",
    ],
    objectivesEn: [
      "Classify any column: measure in facts, description in a dimension, or join key.",
      "Distinguish fully, semi, and non-additive measures with examples.",
      "Design a wide product dimension with rich descriptive columns analysts understand.",
      "Write a query aggregating two measures by two different descriptive levels.",
    ],
    explanationAr: [
      "النمذجة البعدية (Dimensional Modeling) طريقة لترتيب بيانات التحليل كما يفكر الإنسان في أسئلته: «كم بعنا؟» رقم، و«بحسب ماذا؟» وصف: منتج وعميل ومدينة وشهر. الأرقام تسمى قياسات (Measures) وتعيش في جدول الحقائق (Fact Table) مع مفاتيح تربطها بالأبعاد. الوصف يعيش في جداول الأبعاد (Dimension Tables): بُعد منتج فيه الاسم والفئة والعلامة والمورد، وبُعد عميل فيه الاسم والمدينة والشريحة. سؤال التحليل النموذجي: اجمع قياسًا من الحقائق مقطعًا بأعمدة من الأبعاد.",
      "ليست كل الأرقام قابلة للجمع بالطريقة نفسها، وهذا أخطر درس هنا. القياس الجمعي كليًا (Fully Additive) يُجمع عبر كل الأبعاد: قيمة المبيعات والكمية. الجمعي جزئيًا (Semi-Additive) يُجمع عبر بعض الأبعاد لا الزمن: رصيد المخزون يُجمع عبر المنتجات لكن جمع رصيد الاثنين والثلاثاء عبث، بل يؤخذ آخر قيمة أو متوسطها. غير الجمعي (Non-Additive) لا يُجمع أصلًا: سعر الوحدة والنسب المئوية والهامش النسبي؛ تُحسب من مكوناتها بعد التجميع لا بجمعها. تخزين المكونات (البسط والمقام) بدل النسبة الجاهزة قاعدة ذهبية.",
      "الأبعاد الجيدة واسعة وغنية بالوصف ومكتوبة بلغة العمل لا رموزه: «إلكترونيات» لا «CAT-07» وحده، مع الاحتفاظ بالرمز عمودًا إضافيًا. عكس تصميم OLTP المطبع (Normalized) الذي يفكك الوصف جداول صغيرة لتوفير التكرار، البُعد التحليلي يكرر الوصف عمدًا ليقرأ المحلل جدولًا واحدًا مفهومًا وينضم بعملية ربط واحدة. التكرار هنا ثمن مقصود للوضوح والسرعة، وسنقارنه بالندفة الثلجية في درس لاحق.",
    ],
    explanationEn: [
      "Dimensional modeling arranges analytical data the way humans think in questions: 'how much did we sell?' is a number; 'by what?' is description: product, customer, city, month. Numbers are measures living in the fact table with keys linking them to dimensions. Description lives in dimension tables: a product dimension with name, category, brand, supplier; a customer dimension with name, city, segment. The typical analytical question: aggregate a measure from facts sliced by dimension columns.",
      "Not all numbers aggregate the same way, and this is the most dangerous lesson here. A fully additive measure sums across all dimensions: sales amount and quantity. A semi-additive measure sums across some dimensions but not time: inventory balance sums across products, but adding Monday's and Tuesday's balances is nonsense — take the latest or average. A non-additive measure never sums: unit price, percentages, margin ratio; compute them from components after aggregation, never by summing. Storing components (numerator and denominator) instead of a ready ratio is a golden rule.",
      "Good dimensions are wide, description-rich, and written in business language, not codes: 'Electronics', not only 'CAT-07', keeping the code as an extra column. Unlike normalized OLTP design that splits description into small tables to avoid repetition, the analytical dimension repeats description deliberately so the analyst reads one understandable table and joins once. Repetition here is an intentional price for clarity and speed, compared with snowflaking in a later lesson.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: نجمة مبيعات كاملة صغيرة",
          en: "Easy example: a complete small sales star",
        },
        paragraphs: {
          ar: [
            "(1) بُعد منتج وبُعد عميل واسعان بالوصف. (2) حقائق مبيعات بمفاتيح وقياسين: كمية وقيمة. (3) سؤالان بسطرين: المبيعات بحسب الفئة، وبحسب مدينة العميل. لاحظ أن الحقائق لم تتغير؛ تغير عمود التقطيع فقط. هذه مرونة النموذج البعدي: سؤال جديد غالبًا GROUP BY جديد لا إعادة تصميم.",
            "جرّب إضافة بيع لعميل من Giza لمنتج Stationery وتنبأ بالسؤالين قبل التشغيل.",
          ],
          en: [
            "(1) Wide product and customer dimensions full of description. (2) Sales facts with keys and two measures: quantity and amount. (3) Two questions in two lines: sales by category, and by customer city. Notice the facts never changed; only the slicing column did. That is dimensional flexibility: a new question is usually a new GROUP BY, not a redesign.",
            "Try adding a sale to a Giza customer for a Stationery product and predict both answers before running.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- بُعدا وصف واسعان\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT, brand TEXT);\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, segment TEXT);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics','KeyCo'),(2,'Notebook','Stationery','PaperCo');\nINSERT INTO dim_customer VALUES (1,'Sara','Cairo','Retail'),(2,'Omar','Giza','Wholesale');\n-- حقائق: مفاتيح وقياسات فقط\nCREATE TABLE fact_sales (product_key INTEGER, customer_key INTEGER, quantity INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,1,2,160),(1,2,10,700),(2,1,5,50);\n-- سؤال 1: بحسب الفئة\nSELECT p.category, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category ORDER BY revenue DESC;",
          explanation: {
            ar: "الإلكترونيات 860 من بيعين، والقرطاسية 50. القياس amount جُمع عبر المنتجات والعملاء بلا مشكلة لأنه جمعي كليًا.",
            en: "Electronics 860 from two sales, Stationery 50. The amount measure summed across products and customers safely because it is fully additive.",
          },
          expectedOutput: "Electronics | 860\nStationery | 50",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر كل قياس بسؤال الجمع",
            en: "Tip: test every measure with the summing question",
          },
          body: {
            ar: "قبل تخزين أي رقم اسأل: هل جمعه عبر الزمن والمنتج والعميل له معنى؟ جوابك يحدد نوعه وطريقة استخدامه.",
            en: "Before storing any number ask: does summing it across time, product, and customer mean anything? Your answer defines its type and use.",
          },
        },
      },
      {
        title: {
          ar: "فخ النسب: لماذا لا نجمع هامش الربح؟",
          en: "The ratio trap: why never sum margin percent?",
        },
        paragraphs: {
          ar: [
            "منتج هامشه 50% على مبيعات 100، وآخر هامشه 10% على مبيعات 10000. جمع النسبتين 60% أو متوسطهما 30% كلاهما كذب؛ الهامش الحقيقي مجموع الربح على مجموع المبيعات: (50+1000) على 10100 أي نحو 10.4%. لذلك نخزن الربح والمبيعات مكونين جمعيين ونحسب النسبة بعد التجميع دائمًا.",
            "القاعدة نفسها للنسب المئوية للمرتجعات ومعدلات التحويل ومتوسط قيمة الطلب: خزّن البسط والمقام، واقسم في آخر لحظة.",
          ],
          en: [
            "One product has 50% margin on sales of 100; another has 10% on sales of 10000. Summing the ratios to 60% or averaging to 30% are both lies; true margin is total profit over total sales: (50+1000) over 10100, about 10.4%. So we store profit and sales as additive components and compute the ratio after aggregation, always.",
            "The same rule covers return rates, conversion rates, and average order value: store numerator and denominator, divide at the last moment.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مكونات جمعية ثم نسبة بعد التجميع\nCREATE TABLE fact_margin (product TEXT, sales REAL, profit REAL);\nINSERT INTO fact_margin VALUES ('A',100,50),('B',10000,1000);\nSELECT SUM(sales) AS total_sales, SUM(profit) AS total_profit,\n       ROUND(100.0*SUM(profit)/SUM(sales),1) AS margin_pct\nFROM fact_margin;",
          explanation: {
            ar: "المبيعات 10100 والربح 1050 والهامش 10.4%؛ رقم صادق لأنه حُسب من مكونات مجمعة لا من نسب جاهزة.",
            en: "Sales 10100, profit 1050, margin 10.4%; an honest number because computed from aggregated components, not ready ratios.",
          },
          expectedOutput: "10100 | 1050 | 10.4",
        },
        table: {
          title: {
            ar: "قرار: نوع قابلية الجمع لكل قياس",
            en: "Decision: additivity type per measure",
          },
          headers: {
            ar: ["القياس", "النوع", "طريقة التجميع"],
            en: ["Measure", "Type", "Aggregation"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة المبيعات والكمية",
                "جمعي كليًا",
                "SUM عبر كل الأبعاد",
              ],
              cellsEn: [
                "Sales amount and quantity",
                "Fully additive",
                "SUM across all dimensions",
              ],
            },
            {
              cellsAr: [
                "رصيد المخزون اليومي",
                "جمعي جزئيًا",
                "SUM عبر المنتج، آخر قيمة عبر الزمن",
              ],
              cellsEn: [
                "Daily inventory balance",
                "Semi-additive",
                "SUM across product, latest across time",
              ],
            },
            {
              cellsAr: [
                "هامش الربح النسبي",
                "غير جمعي",
                "مجموع الربح ÷ مجموع المبيعات",
              ],
              cellsEn: [
                "Margin percent",
                "Non-additive",
                "Total profit ÷ total sales",
              ],
            },
            {
              cellsAr: ["سعر الوحدة", "غير جمعي", "متوسط مرجح بالكمية"],
              cellsEn: [
                "Unit price",
                "Non-additive",
                "Quantity-weighted average",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين النسبة الجاهزة فقط",
          en: "Mistake: storing only the ready ratio",
        },
        body: {
          ar: "بلا بسط ومقام يستحيل تجميع النسبة تجميعًا صحيحًا لاحقًا؛ خزّن المكونات دائمًا.",
          en: "Without numerator and denominator the ratio can never aggregate correctly later; always store components.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع رصيد المخزون عبر الأيام",
          en: "Mistake: summing inventory balance across days",
        },
        body: {
          ar: "رصيد الاثنين زائد الثلاثاء رقم بلا معنى تجاري؛ خذ الأخير أو المتوسط عبر الزمن.",
          en: "Monday's balance plus Tuesday's is a meaningless business number; take latest or average over time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بُعد رموز بلا وصف مفهوم",
          en: "Mistake: a dimension of codes with no readable description",
        },
        body: {
          ar: "المحلل لا يعرف CAT-07؛ اكتب الوصف بلغة العمل واحتفظ بالرمز عمودًا مساعدًا.",
          en: "Analysts do not know CAT-07; write description in business language and keep the code as a helper column.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الأعمدة",
          en: "Exercise: classify the columns",
        },
        prompt: {
          ar: "صنّف: اسم الفرع، كمية البيع، تاريخ البيع، هامش النسبة، رصيد الحساب، مفتاح العميل، مدينة العميل، قيمة الخصم. قياس أم وصف أم مفتاح؟ ونوع الجمع للقياسات؟",
          en: "Classify: branch name, quantity sold, sale date, margin percent, account balance, customer key, customer city, discount amount. Measure, description, or key? Additivity for measures?",
        },
        requirements: {
          ar: ["تصنيف كامل مع نوع الجمع.", "تعليل بسطر لكل قياس."],
          en: [
            "Full classification with additivity.",
            "One-line reasoning per measure.",
          ],
        },
        hint: {
          ar: "اسأل عن كل رقم: هل جمعه عبر الزمن له معنى؟",
          en: "Ask of each number: does summing it over time mean anything?",
        },
        solution: {
          language: "sql",
          code: "-- وصف: اسم الفرع، مدينة العميل | مفتاح: مفتاح العميل، تاريخ البيع (مفتاح بُعد تاريخ)\n-- جمعي كليًا: كمية البيع، قيمة الخصم\n-- جمعي جزئيًا: رصيد الحساب | غير جمعي: هامش النسبة\nSELECT 'classified' AS done;",
          explanation: {
            ar: "التصنيف الصحيح قبل البناء يمنع أرقامًا كاذبة بعد البناء.",
            en: "Correct classification before building prevents lying numbers after building.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سؤال تقطيع ثانٍ",
          en: "Exercise: a second slicing question",
        },
        prompt: {
          ar: "باستخدام نجمة المثال، اكتب استعلام المبيعات بحسب مدينة العميل وشريحته معًا، وتنبأ بالنتيجة.",
          en: "Using the example star, write sales by customer city and segment together, and predict the result.",
        },
        requirements: {
          ar: ["ربط واحد ببُعد العميل فقط.", "تنبؤ قبل التشغيل."],
          en: [
            "One join to the customer dimension only.",
            "Prediction before running.",
          ],
        },
        hint: {
          ar: "سارة Cairo تجزئة، وعمر Giza جملة.",
          en: "Sara is Cairo retail; Omar is Giza wholesale.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, segment TEXT);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO dim_customer VALUES (1,'Sara','Cairo','Retail'),(2,'Omar','Giza','Wholesale');\nINSERT INTO fact_sales VALUES (1,160),(2,700),(1,50);\nSELECT c.city, c.segment, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_customer c ON c.customer_key=f.customer_key\nGROUP BY c.city, c.segment ORDER BY revenue DESC;",
          explanation: {
            ar: "Giza جملة 700، وCairo تجزئة 210؛ تقطيع جديد بلا أي تغيير في الحقائق.",
            en: "Giza wholesale 700, Cairo retail 210; new slicing with zero fact changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحقائق قياسات ومفاتيح، والأبعاد وصف واسع بلغة العمل.",
      "الجمعي كليًا يُجمع دائمًا، والجزئي لا يُجمع عبر الزمن.",
      "النسب غير جمعية: خزّن المكونات واقسم بعد التجميع.",
      "سؤال جديد غالبًا GROUP BY جديد لا إعادة تصميم.",
      "التكرار الوصفي في البُعد مقصود للوضوح والسرعة.",
    ],
    takeawaysEn: [
      "Facts are measures and keys; dimensions are wide business-language description.",
      "Fully additive sums always; semi-additive never sums over time.",
      "Ratios are non-additive: store components, divide after aggregation.",
      "A new question is usually a new GROUP BY, not a redesign.",
      "Descriptive repetition in dimensions is deliberate, for clarity and speed.",
    ],
    glossary: [
      {
        term: "جدول الحقائق (Fact Table)",
        definition: {
          ar: "جدول القياسات الرقمية ومفاتيح الأبعاد المرتبطة بها.",
          en: "The table of numeric measures and their dimension keys.",
        },
      },
      {
        term: "جدول البُعد (Dimension Table)",
        definition: {
          ar: "جدول الوصف السياقي: منتج وعميل ومدينة وتاريخ.",
          en: "The contextual description table: product, customer, city, date.",
        },
      },
      {
        term: "القياس (Measure)",
        definition: {
          ar: "رقم تحليلي في الحقائق كقيمة المبيعات أو الكمية.",
          en: "An analytical number in facts such as sales amount or quantity.",
        },
      },
      {
        term: "جمعي جزئيًا (Semi-Additive)",
        definition: {
          ar: "قياس يُجمع عبر أبعاد ولا يُجمع عبر الزمن كالرصيد.",
          en: "A measure summing across dimensions but not time, like a balance.",
        },
      },
      {
        term: "غير جمعي (Non-Additive)",
        definition: {
          ar: "قياس لا يُجمع أصلًا كالنسبة، يُحسب من مكوناته.",
          en: "A measure never summed, like a ratio, computed from components.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- بُعدا وصف واسعان\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT, brand TEXT);\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, segment TEXT);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics','KeyCo'),(2,'Notebook','Stationery','PaperCo');\nINSERT INTO dim_customer VALUES (1,'Sara','Cairo','Retail'),(2,'Omar','Giza','Wholesale');\n-- حقائق: مفاتيح وقياسات فقط\nCREATE TABLE fact_sales (product_key INTEGER, customer_key INTEGER, quantity INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,1,2,160),(1,2,10,700),(2,1,5,50);\n-- سؤال 1: بحسب الفئة\nSELECT p.category, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category ORDER BY revenue DESC;",
    quiz: [
      {
        questionAr: "أين يعيش اسم فئة المنتج؟",
        questionEn: "Where does the product category name live?",
        optionsAr: [
          "في جدول الحقائق كقياس",
          "في اسم قاعدة البيانات",
          "في بُعد المنتج الوصفي",
          "في تعليق الاستعلام فقط",
        ],
        optionsEn: [
          "In the fact table as a measure",
          "In the database name",
          "In the descriptive product dimension",
          "Only in a query comment",
        ],
        answer: 2,
        explanationAr: "الوصف للأبعاد، والأرقام للحقائق.",
        explanationEn: "Description belongs to dimensions; numbers to facts.",
      },
      {
        questionAr: "رصيد مخزون يومي لمنتجين عبر أسبوع. التجميع الصحيح؟",
        questionEn:
          "Daily inventory balance for two products over a week. Correct aggregation?",
        optionsAr: [
          "جمع عبر المنتجين وأخذ آخر يوم عبر الزمن",
          "جمع كل الأيام والمنتجات معًا، دون حاجة لتوثيق أو فحص",
          "ضرب الرصيد في عدد الأيام",
          "حذف أيام نهاية الأسبوع",
        ],
        optionsEn: [
          "Sum across products, take latest day over time",
          "Sum all days and products together, with no documentation or checks",
          "Multiply balance by number of days",
          "Delete weekend days",
        ],
        answer: 0,
        explanationAr: "الرصيد جمعي جزئيًا: لا يُجمع عبر الزمن.",
        explanationEn: "Balance is semi-additive: never summed over time.",
      },
      {
        questionAr: "هامشا منتجين 50% و10%. هامش الشركة؟",
        questionEn: "Two product margins: 50% and 10%. Company margin?",
        optionsAr: [
          "60% بجمع النسبتين",
          "30% بمتوسط النسبتين، اعتمادًا على ذاكرة الفريق الحالي",
          "50% بأخذ الأكبر",
          "يُحسب من مجموع الربح على مجموع المبيعات",
        ],
        optionsEn: [
          "60% by summing the ratios",
          "30% by averaging the ratios, relying on the current team's memory",
          "50% by taking the larger",
          "Computed from total profit over total sales",
        ],
        answer: 3,
        explanationAr: "النسب لا تُجمع ولا تُتوسط بلا أوزان.",
        explanationEn: "Ratios are never summed or unweighted-averaged.",
      },
      {
        questionAr: "لماذا البُعد واسع مكرر الوصف عمدًا؟",
        questionEn:
          "Why is a dimension wide with deliberate descriptive repetition?",
        optionsAr: [
          "توفير مساحة التخزين القصوى، وهو خيار شائع عند ضغط الوقت",
          "وضوح للمحلل وربط واحد سريع",
          "إخفاء البيانات عن المحلل",
          "مطابقة تصميم OLTP المطبع",
        ],
        optionsEn: [
          "Maximum storage saving",
          "Analyst clarity and one fast join",
          "Hiding data from analysts",
          "Matching normalized OLTP design, a common choice under time pressure",
        ],
        answer: 1,
        explanationAr: "التكرار الوصفي ثمن مقصود للفهم والسرعة التحليلية.",
        explanationEn:
          "Descriptive repetition is the deliberate price of analytical clarity and speed.",
      },
    ],
  },
];
