import type { CourseLesson } from "@/data/course-types";

export const dataEngineeringUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-data-engineering-first-pipeline",
    titleAr:
      "ما هندسة البيانات (Data Engineering)؟ أول خط بيانات (Pipeline) لمتجر سند من الصفر",
    titleEn:
      "What is data engineering? Your first Sanad Store data pipeline from zero",
    summaryAr:
      "مدخل كورس هندسة البيانات في مجال تحليل وهندسة البيانات بعد أساسيات SQL وPython. تفهم دور مهندس البيانات مقابل المحلل وعالم البيانات، تجهز Python وDuckDB مجانًا، وتبني أول خط: قراءة مبيعات CSV وتنظيفها وتجميعها وحفظ النتيجة، لمتجر سند الذي يرافقك طوال الكورس.",
    summaryEn:
      "Entry to the Data Engineering course in the data analysis and engineering domain, after SQL and Python fundamentals. You learn the data engineer's role versus analyst and data scientist, set up free Python and DuckDB, and build a first pipeline: read sales CSV, clean, aggregate, and save—for the Sanad Store accompanying you throughout.",
    duration: "75 دقيقة",
    source: "https://duckdb.org/docs/stable/",
    prerequisitesAr: [
      "لا خلفية سابقة لازمة؛ يفيدك كورسا Python وأساسيات SQL في المنصة.",
      "موضع الكورس: مجال تحليل وهندسة البيانات، بعد قواعد البيانات وقبل تعلم الآلة وMLOps.",
    ],
    prerequisitesEn: [
      "No prior background required; the platform's Python and SQL Fundamentals courses help.",
      "Course placement: data analysis and engineering domain, after databases and before machine learning and MLOps.",
    ],
    objectivesAr: [
      "شرح دور مهندس البيانات والفرق عن المحلل وعالم البيانات.",
      "تجهيز Python وDuckDB والتحقق منهما في الطرفية.",
      "بناء خط بيانات كامل: استخراج وتحويل وتحميل (ETL).",
      "قراءة CSV بـSQL وتجميع المبيعات اليومية مع معالجة القيم الفارغة.",
      "التمييز بين المعالجة الدفعية (Batch) والتدفقية (Streaming).",
    ],
    objectivesEn: [
      "Explain the data engineer role versus analyst and data scientist.",
      "Set up Python and DuckDB and verify them in the terminal.",
      "Build a complete extract-transform-load (ETL) pipeline.",
      "Read CSV with SQL and aggregate daily sales handling nulls.",
      "Distinguish batch from streaming processing.",
    ],
    explanationAr: [
      "مهندس البيانات (Data Engineer) يبني الطرق التي تسلكها البيانات: من التطبيق وقاعدة البيانات والملفات وواجهات API إلى مستودع (Warehouse) نظيف يثق به المحلل وعالم البيانات. المحلل يجيب عن أسئلة العمل، وعالم البيانات يبني نماذج، ومهندس البيانات يضمن أن البيانات تصل صحيحة وفي وقتها كل يوم دون تدخل يدوي.",
      "الخط (Pipeline) سلسلة خطوات آلية: استخراج (Extract) من مصدر، تحويل (Transform) تنظيفًا وربطًا وحسابًا، تحميل (Load) إلى وجهة. هذا هو ETL؛ وإن حمّلت الخام أولًا ثم حوّلت داخل المستودع فهو ELT، وسنقارنهما عمليًا في درس dbt.",
      "DuckDB قاعدة تحليلية (OLAP) خفيفة تعمل داخل عملية واحدة وتقرأ CSV وParquet مباشرة بـSQL كامل. مثالية للتعلم والتطوير المحلي: نفس SQL الذي ستكتبه لاحقًا على BigQuery أو Spark تقريبًا، بلا خادم ولا كلفة.",
      "المعالجة الدفعية (Batch) تعالج كمية مجمعة كل ساعة أو يوم، والتدفقية (Streaming) تعالج كل حدث فور وصوله. معظم الشركات تبدأ بالدفعية لأنها أبسط وأرخص، ولا تنتقل للتدفق إلا لحاجة زمن حقيقي حقيقية ككشف الاحتيال الفوري.",
    ],
    explanationEn: [
      "A data engineer builds the roads data travels: from app, database, files, and APIs to a clean warehouse the analyst and data scientist trust. The analyst answers business questions, the data scientist builds models, and the data engineer ensures data arrives correct and on time every day without manual work.",
      "A pipeline is an automated chain: extract from a source, transform (clean, join, compute), load to a destination. That is ETL; loading raw first and transforming inside the warehouse is ELT, compared hands-on in the dbt lesson.",
      "DuckDB is a lightweight analytical (OLAP) database running in one process, reading CSV and Parquet directly with full SQL. Ideal for learning and local development: nearly the same SQL you will later write on BigQuery or Spark, with no server and no cost.",
      "Batch processing handles an accumulated chunk hourly or daily; streaming handles each event as it arrives. Most companies start with batch because it is simpler and cheaper, moving to streaming only for a real real-time need like instant fraud detection.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما هذا الكورس؟",
          en: "From zero, no background 1: what is this course?",
        },
        paragraphs: {
          ar: [
            "هندسة البيانات (Data Engineering) هي بناء خطوط (Pipelines) تنقل البيانات من مصادرها وتنظفها وتجهزها للتحليل والذكاء الاصطناعي بموثوقية. نتعلمها من أول ملف CSV صغير حتى منصة بيانات إنتاجية لمتجر سند. هذا الكورس مصمم لمن يبدأ من الصفر بلا خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا مرّ مصطلح دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "Data engineering builds pipelines that move data from sources, clean it, and prepare it for analytics and AI reliably. We learn it from a first small CSV file to a production data platform for the Sanad Store.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز الأدوات خطوة بخطوة",
          en: "From zero 2: set up the tools step by step",
        },
        paragraphs: {
          ar: [
            "ثبّت Python 3.12+ من python.org وDuckDB من duckdb.org وVS Code من code.visualstudio.com، وتحقق في الطرفية (Terminal: نافذة كتابة الأوامر النصية) بـ python --version وduckdb --version. أنشئ مجلدًا خاصًا بتمارين الكورس وافتحه في المحرر من أول يوم؛ كل الأدوات الأساسية مجانية ومحلية فلا تحتاج بطاقة دفع.",
          ],
          en: [
            "Install Python 3.12+ from python.org, DuckDB from duckdb.org, and VS Code; verify with python --version and duckdb --version in the terminal. Create a course folder and open it in the editor from day one; the core tools are free and local, no payment card needed.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي",
          en: "From zero 3: your first practical success",
        },
        paragraphs: {
          ar: [
            "شغّل مثال الدرس الأول: اقرأ ملف مبيعات صغيرًا بـDuckDB واحسب إجمالي كل يوم. دورة كاملة (قراءة، تجميع، نتيجة) من أول مرة قبل أي نظرية ثقيلة. لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول وقود الاستمرار.",
          ],
          en: [
            "Run the first lesson's example: read a small sales file with DuckDB and total each day—a full cycle (read, aggregate, result) before any heavy theory.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب المنطقي للكورس: ما هندسة البيانات وأول خط، ثم صيغ البيانات وSQL وPython للاستخراج والتحويل والتحميل، ثم النمذجة، وبعدها dbt وSpark وKafka والبحيرة (Lakehouse) وجودة البيانات والتنسيق بـAirflow، وأخيرًا الاختبار والمراقبة والأمن والأداء والتصميم والمشروع الختامي. الأساسي قبل المتقدم دائمًا.",
          ],
          en: [
            "Course order: what data engineering is and a first pipeline, then formats, SQL, and Python ETL, then modeling, then dbt, Spark, Kafka, lakehouse, data quality, and Airflow orchestration, finally testing, observability, security, performance, design, and the capstone. Basics before advanced, always.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول خط في خمسة أسطر",
          en: "Start here: an easy example first—your first pipeline in five lines",
        },
        paragraphs: {
          ar: [
            "أنشئ ملف sales.csv بثلاثة أسطر مبيعات ثم شغّل الاستعلام التالي في DuckDB. لا نظرية قبل أن ترى نتيجة بيدك.",
            "غيّر قيمة مبلغ واحدة وأعد التشغيل ولاحظ تغير المجموع؛ هكذا تتحقق أن الخط حي وليس صورة ثابتة.",
          ],
          en: [
            "Create sales.csv with three sales rows, then run this query in DuckDB. No theory before you see a result yourself.",
            "Change one amount, rerun, and watch the total change; that proves the pipeline is alive, not a static picture.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT sale_date, SUM(amount) AS daily_total\nFROM 'sales.csv'\nGROUP BY sale_date\nORDER BY sale_date;",
          explanation: {
            ar: "(1) SELECT يختار عمودين: التاريخ ومجموع المبالغ باسم daily_total. (2) FROM 'sales.csv' يقرأ الملف مباشرة كأنه جدول، بلا استيراد. (3) GROUP BY يجمع صفوف كل تاريخ في مجموعة واحدة. (4) ORDER BY يرتب النتيجة زمنيًا. جرّب حذف السطر الرابع لترى ترتيبًا غير مضمون.",
            en: "(1) SELECT picks two columns: date and summed amounts named daily_total. (2) FROM 'sales.csv' reads the file directly as a table, no import. (3) GROUP BY groups each date's rows. (4) ORDER BY sorts by time. Delete line four to see unguaranteed order.",
          },
          expectedOutput:
            "sale_date | daily_total\n2026-12-26 | 450.00\n2026-12-27 | 720.50",
        },
        table: {
          title: {
            ar: "قرار: دفعي أم تدفقي أم يدوي؟",
            en: "Decision: batch, streaming, or manual?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقرير مبيعات صباحي",
                "دفعي يومي",
                "أبسط وأرخص ويكفي الموعد",
              ],
              cellsEn: [
                "Morning sales report",
                "Daily batch",
                "Simplest, cheapest, meets deadline",
              ],
            },
            {
              cellsAr: [
                "تنبيه احتيال خلال ثوانٍ",
                "تدفقي Kafka",
                "الزمن الحقيقي هو المنتج",
              ],
              cellsEn: [
                "Fraud alert in seconds",
                "Kafka streaming",
                "Real time is the product",
              ],
            },
            {
              cellsAr: [
                "ملف واحد لمرة واحدة",
                "استعلام DuckDB مباشر",
                "لا تبنِ خطًا لمرة واحدة",
              ],
              cellsEn: [
                "One-off single file",
                "Direct DuckDB query",
                "Don't build a pipeline for once",
              ],
            },
            {
              cellsAr: [
                "لوحة تحدث كل ساعة",
                "دفعي كل ساعة",
                "توازن كلفة وحداثة",
              ],
              cellsEn: [
                "Hourly dashboard",
                "Hourly batch",
                "Balances cost and freshness",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الاستعلام إلى خط موثوق: تنظيف وحفظ وتكرار آمن",
          en: "From query to reliable pipeline: clean, save, safe rerun",
        },
        paragraphs: {
          ar: [
            "البيانات الحقيقية فيها مبالغ سالبة من مرتجعات وقيم فارغة وتكرار. الخط الجيد ينظف بقواعد صريحة ويحفظ النتيجة في ملف Parquet أو جدول، ويكون قابلًا لإعادة التشغيل (Idempotent: نفس النتيجة مهما كررت) حتى لا تتضاعف المبيعات عند إعادة تشغيل يوم فشل.",
            "اكتب الخط سكربت Python قصيرًا يستدعي DuckDB؛ Python للتنسيق والملفات، وSQL للتحويل. هذا التقسيم يرافقك حتى Spark وdbt.",
          ],
          en: [
            "Real data has negative refund amounts, nulls, and duplicates. A good pipeline cleans with explicit rules, saves to Parquet or a table, and is idempotent—the same result however often rerun—so a failed day's rerun never doubles sales.",
            "Write the pipeline as a short Python script calling DuckDB; Python for orchestration and files, SQL for transformation. This split follows you to Spark and dbt.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import duckdb\ncon = duckdb.connect('sanad.duckdb')\ncon.execute(\"\"\"\nCREATE OR REPLACE TABLE daily_sales AS\nSELECT sale_date, SUM(amount) AS daily_total, COUNT(*) AS orders\nFROM 'sales.csv'\nWHERE amount IS NOT NULL\nGROUP BY sale_date\n\"\"\")\nprint(con.execute('SELECT * FROM daily_sales ORDER BY sale_date').fetchall())",
          explanation: {
            ar: "(1) استيراد DuckDB. (2) فتح قاعدة ملف محلية sanad.duckdb تُنشأ إن غابت. (3-9) CREATE OR REPLACE يبني الجدول من الاستعلام ويستبدله عند إعادة التشغيل فلا تكرار. (7) WHERE يستبعد المبالغ الفارغة صراحة. (10) طباعة النتيجة للتحقق الفوري.",
            en: "(1) Import DuckDB. (2) Open local file database sanad.duckdb, created if absent. (3-9) CREATE OR REPLACE builds the table from the query and replaces it on rerun, so no duplication. (7) WHERE explicitly drops null amounts. (10) Print the result for immediate verification.",
          },
          expectedOutput:
            "[(datetime.date(2026, 12, 26), Decimal('450.00'), 2), (datetime.date(2026, 12, 27), Decimal('720.50'), 3)]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: ابدأ بالأبسط الذي يفي بالموعد",
            en: "Rule: start with the simplest that meets the deadline",
          },
          body: {
            ar: "خط دفعي بسيط يعمل كل يوم خير من منصة تدفق معقدة تنكسر أسبوعيًا. التعقيد يُشترى بحاجة مقاسة لا بالحماس.",
            en: "A simple batch pipeline that runs daily beats a complex streaming platform breaking weekly. Complexity is bought with measured need, not enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "خريطة المهنة والأدوات التي ستتقنها",
          en: "The career map and tools you will master",
        },
        paragraphs: {
          ar: [
            "أدوات الكورس بترتيب الحاجة: SQL وPython وDuckDB للأساس، صيغ Parquet وAvro، نمذجة مستودع، dbt للتحويلات المختبرة، Spark للبيانات الضخمة دفعيًا، Kafka للتدفق، صيغ بحيرة Delta وIceberg، جودة بيانات، Airflow للجدولة، ثم اختبار ومراقبة وأمن وكلفة وتصميم. كل أداة تدخل عندما تظهر مشكلتها في متجر سند، لا قائمة حفظ.",
            "معيار نجاح مهندس البيانات ليس تشغيل الخط مرة، بل: بيانات صحيحة، تصل في موعدها (Freshness)، بكلفة معقولة، ويُكتشف كسرها قبل أن يراه المدير في تقريره.",
          ],
          en: [
            "Course tools in order of need: SQL, Python, DuckDB for foundations; Parquet and Avro formats; warehouse modeling; dbt for tested transforms; Spark for big batch; Kafka for streaming; Delta and Iceberg lakehouse formats; data quality; Airflow scheduling; then testing, observability, security, cost, and design. Each tool enters when its problem appears at Sanad Store, not as a memorization list.",
            "A data engineer's success is not running a pipeline once, but: correct data, arriving fresh on schedule, at sane cost, with breakage detected before a manager sees it in a report.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "python --version\nduckdb --version\nls -lh sales.csv sanad.duckdb",
          explanation: {
            ar: "(1) التحقق من إصدار Python. (2) التحقق من DuckDB. (3) ls -lh يعرض حجم ملف المصدر وقاعدة النتيجة؛ عادة فحص سريعة قبل أي تشغيل.",
            en: "(1) Verify Python version. (2) Verify DuckDB. (3) ls -lh shows source and result sizes; a quick pre-run check habit.",
          },
          expectedOutput:
            "Python 3.12.x\nv1.x.x\n-rw-r--r-- 1 user user  128 sales.csv\n-rw-r--r-- 1 user user  268K sanad.duckdb",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ ولصق يدوي كل صباح",
          en: "Mistake: manual copy-paste every morning",
        },
        body: {
          ar: "عمل يدوي متكرر يعني أخطاء صامتة ويومًا ينسى فيه أحدهم؛ أول مهمة لمهندس البيانات أتمتة المتكرر.",
          en: "Repeated manual work means silent errors and a forgotten day; automating the repetitive is job one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط لا يقبل إعادة التشغيل",
          en: "Mistake: pipeline that cannot rerun",
        },
        body: {
          ar: "إن ضاعفت إعادة التشغيل المبيعات فالخط خطر؛ صمم الاستبدال أو الدمج الآمن من اليوم الأول.",
          en: "If rerunning doubles sales the pipeline is dangerous; design safe replace or merge from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف صامت بلا قواعد موثقة",
          en: "Mistake: silent cleaning with no documented rules",
        },
        body: {
          ar: "حذف صفوف بلا تسجيل يجعل الأرقام غير قابلة للدفاع؛ وثّق كل قاعدة وعدّ المستبعد.",
          en: "Dropping rows unrecorded makes numbers indefensible; document every rule and count exclusions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أول خط بيدك",
          en: "Exercise: your first pipeline by hand",
        },
        prompt: {
          ar: "أنشئ sales.csv بعشرة صفوف فيها قيمة فارغة ومرتجع سالب، واحسب الإجمالي اليومي وعدد الطلبات مستبعدًا الفارغ فقط.",
          en: "Create sales.csv with ten rows including a null and a negative refund; compute daily total and order count excluding only nulls.",
        },
        requirements: {
          ar: ["استعلام واحد بـGROUP BY.", "تحقق يدوي من يوم واحد على الأقل."],
          en: ["One GROUP BY query.", "Hand-verify at least one day."],
        },
        hint: {
          ar: "WHERE amount IS NOT NULL قبل التجميع.",
          en: "WHERE amount IS NOT NULL before grouping.",
        },
        solution: {
          language: "sql",
          code: "SELECT sale_date, SUM(amount) AS daily_total, COUNT(*) AS orders\nFROM 'sales.csv'\nWHERE amount IS NOT NULL\nGROUP BY sale_date ORDER BY sale_date;",
          explanation: {
            ar: "المرتجع السالب يبقى لأنه حقيقة عمل، والفارغ يُستبعد لأنه غياب معلومة.",
            en: "The negative refund stays as business truth; the null is excluded as missing information.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إعادة تشغيل آمنة",
          en: "Exercise: safe rerun",
        },
        prompt: {
          ar: "حوّل تمرينك لسكربت Python يحفظ daily_sales وشغّله مرتين وأثبت أن النتيجة لم تتضاعف.",
          en: "Turn your exercise into a Python script saving daily_sales, run it twice, and prove the result did not double.",
        },
        requirements: {
          ar: [
            "CREATE OR REPLACE أو حذف قبل إدخال.",
            "طباعة عدد الصفوف بعد كل تشغيل.",
          ],
          en: [
            "CREATE OR REPLACE or delete-before-insert.",
            "Print row count after each run.",
          ],
        },
        hint: {
          ar: "قارن COUNT(*) وSUM(daily_total) بين التشغيلين.",
          en: "Compare COUNT(*) and SUM(daily_total) across runs.",
        },
        solution: {
          language: "python",
          code: "import duckdb\ncon = duckdb.connect('sanad.duckdb')\nfor run in (1, 2):\n    con.execute(\"CREATE OR REPLACE TABLE daily_sales AS SELECT sale_date, SUM(amount) AS daily_total FROM 'sales.csv' WHERE amount IS NOT NULL GROUP BY sale_date\")\n    print(run, con.execute('SELECT COUNT(*), SUM(daily_total) FROM daily_sales').fetchone())",
          explanation: {
            ar: "نفس العدد والمجموع في التشغيلين يعني خطًا آمن الإعادة.",
            en: "Identical count and sum across runs means a safely rerunnable pipeline.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مهندس البيانات يبني خطوطًا موثوقة لا تقارير لمرة واحدة.",
      "ETL: استخراج وتحويل وتحميل؛ وELT يحمّل الخام أولًا.",
      "DuckDB مختبرك المحلي المجاني بـSQL كامل.",
      "إعادة التشغيل الآمنة شرط تصميم لا إضافة لاحقة.",
      "ابدأ دفعيًا ولا تشترِ التدفق إلا بحاجة زمن حقيقي.",
    ],
    takeawaysEn: [
      "Data engineers build reliable pipelines, not one-off reports.",
      "ETL extracts, transforms, loads; ELT loads raw first.",
      "DuckDB is your free local lab with full SQL.",
      "Safe rerun is a design requirement, not a later add-on.",
      "Start batch; buy streaming only for real-time need.",
    ],
    glossary: [
      {
        term: "Pipeline",
        termAr: "خط بيانات",
        definition: {
          ar: "سلسلة خطوات آلية تنقل البيانات وتحولها.",
          en: "Automated chain moving and transforming data.",
        },
      },
      {
        term: "ETL",
        termAr: "استخراج وتحويل وتحميل",
        definition: {
          ar: "استخراج من مصدر وتحويل ثم تحميل لوجهة.",
          en: "Extract, transform, then load to a destination.",
        },
      },
      {
        term: "Warehouse",
        termAr: "مستودع بيانات",
        definition: {
          ar: "قاعدة تحليلية منظمة للتقارير والأسئلة.",
          en: "Analytical database organized for reporting.",
        },
      },
      {
        term: "Idempotent",
        termAr: "آمن الإعادة",
        definition: {
          ar: "نفس النتيجة مهما تكرر التشغيل.",
          en: "Same result however often rerun.",
        },
      },
      {
        term: "Batch",
        termAr: "معالجة دفعية",
        definition: {
          ar: "معالجة كمية مجمعة على فترات.",
          en: "Processing accumulated chunks periodically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: first pipeline\nSELECT sale_date, SUM(amount) AS daily_total, COUNT(*) AS orders\nFROM 'sales.csv'\nWHERE amount IS NOT NULL\nGROUP BY sale_date\nORDER BY sale_date;",
    quiz: [
      {
        questionAr:
          "مدير يطلب تقرير مبيعات كل صباح من ثلاثة مصادر. أول بناء مهني؟",
        questionEn:
          "A manager wants a morning sales report from three sources. First professional build?",
        optionsAr: [
          "خط دفعي مجدول قابل لإعادة التشغيل",
          "منصة تدفق لحظي معقدة",
          "نسخ يدوي في جدول",
          "لوحة بلا مصدر موثق",
        ],
        optionsEn: [
          "A scheduled, rerunnable batch pipeline",
          "A complex real-time streaming platform",
          "Manual copying into a spreadsheet",
          "A dashboard with no documented source",
        ],
        answer: 0,
        explanationAr:
          "الموعد صباحي فالدفعي يكفي، والأتمتة مع إعادة آمنة هي القيمة.",
        explanationEn:
          "A morning deadline needs only batch; automation with safe rerun is the value.",
      },
      {
        questionAr: "أعدت تشغيل خط يوم أمس فتضاعفت المبيعات. الخلل التصميمي؟",
        questionEn:
          "Rerunning yesterday's pipeline doubled sales. Design flaw?",
        optionsAr: [
          "SQL بطيء",
          "الخط غير آمن الإعادة: إدخال بلا استبدال أو مفتاح",
          "الملف كبير",
          "التاريخ غير مرتب",
        ],
        optionsEn: [
          "SQL is slow",
          "Not idempotent: insert without replace or key",
          "The file is large",
          "Dates are unsorted",
        ],
        answer: 1,
        explanationAr:
          "الإدخال الأعمى يراكم؛ الاستبدال أو الدمج بمفتاح يمنع التكرار.",
        explanationEn:
          "Blind insert accumulates; replace or keyed merge prevents duplication.",
      },
      {
        questionAr: "متى تبرر المعالجة التدفقية كلفتها؟",
        questionEn: "When does streaming justify its cost?",
        optionsAr: [
          "تقرير شهري",
          "ملف صغير واحد",
          "قرار يجب أن يحدث خلال ثوانٍ من الحدث",
          "رغبة في أداة حديثة",
        ],
        optionsEn: [
          "A monthly report",
          "One small file",
          "A decision must happen seconds after the event",
          "Wanting a modern tool",
        ],
        answer: 2,
        explanationAr: "التدفق يُشترى بزمن قرار لا بحداثة الأداة.",
        explanationEn:
          "Streaming is bought by decision latency, not tool novelty.",
      },
      {
        questionAr: "قيمة مبلغ فارغة في صف مبيعات. التعامل المهني؟",
        questionEn: "A null amount in a sales row. Professional handling?",
        optionsAr: [
          "اعتبارها صفرًا بصمت",
          "حذف الملف كله",
          "تخمين مبلغ متوسط",
          "استبعاد موثق مع عدّ المستبعد والتحقيق في مصدره",
        ],
        optionsEn: [
          "Silently treat as zero",
          "Delete the whole file",
          "Guess an average amount",
          "Documented exclusion, count it, investigate its source",
        ],
        answer: 3,
        explanationAr: "الصفر حقيقة والفارغ غياب معلومة؛ الخلط يفسد الرقم.",
        explanationEn:
          "Zero is a fact, null is missing information; mixing corrupts the number.",
      },
    ],
  },
  {
    slug: "data-formats-csv-json-parquet-avro",
    titleAr:
      "صيغ البيانات (Data Formats): CSV وJSON وParquet وAvro ومخطط (Schema) يحميك",
    titleEn:
      "Data formats: CSV, JSON, Parquet, Avro, and a schema that protects you",
    summaryAr:
      "تتعلم لماذا تنهار CSV عند الحجم، ومتى يناسب JSON وParquet وAvro، وكيف يحمي المخطط (Schema) خطك من تغيير مفاجئ في المصدر، بتحويل مبيعات متجر سند بين الصيغ وقياس الحجم والسرعة بنفسك.",
    summaryEn:
      "You learn why CSV breaks at scale, when JSON, Parquet, and Avro fit, and how a schema protects your pipeline from sudden source changes, by converting Sanad Store sales between formats and measuring size and speed yourself.",
    duration: "85 دقيقة",
    source: "https://parquet.apache.org/docs/",
    prerequisitesAr: [
      "الدرس السابق: ما هندسة البيانات (Data Engineering)؟ أول خط بيانات (Pipeline) لمتجر سند من الصفر.",
      "الدرس السابق وأول خط بـDuckDB.",
    ],
    prerequisitesEn: [
      "Previous lesson: What is data engineering? Your first Sanad Store data pipeline from zero.",
      "Previous lesson and first DuckDB pipeline.",
    ],
    objectivesAr: [
      "مقارنة CSV وJSON وParquet وAvro بنية وحجمًا وسرعة.",
      "شرح التخزين العمودي (Columnar) وضغطه وقص الأعمدة.",
      "تحويل CSV إلى Parquet بـDuckDB وقياس الفرق.",
      "تعريف مخطط صريح والتحقق منه عند القراءة.",
      "اختيار صيغة بحسب نمط القراءة والكتابة والتطور.",
    ],
    objectivesEn: [
      "Compare CSV, JSON, Parquet, and Avro on structure, size, and speed.",
      "Explain columnar storage, its compression, and column pruning.",
      "Convert CSV to Parquet with DuckDB and measure the difference.",
      "Define an explicit schema and validate it on read.",
      "Choose a format by read/write pattern and evolution.",
    ],
    explanationAr: [
      "CSV نص بسيط يفتحه الإنسان، لكنه بلا أنواع (كل شيء نص)، بلا ضغط، ويقرأ كل الأعمدة حتى لو احتجت عمودًا واحدًا، وفاصلة داخل اسم منتج قد تكسر الصف. مناسب للتبادل الصغير والفحص البصري، لا لتخزين تحليلي كبير.",
      "Parquet صيغة عمودية (Columnar): تُخزن قيم كل عمود معًا فتُضغط بقوة لأن القيم متشابهة، ويقرأ الاستعلام الأعمدة المطلوبة فقط (Column Pruning) ويتخطى كتلًا بإحصاءات min/max. لذلك ملف Parquet أصغر مرات من CSV وأسرع بمراتب في التحليل.",
      "JSON مرن للبيانات المتداخلة (Nested) من واجهات API والأحداث، وAvro ثنائي مضغوط بمخطط مدمج ممتاز للتدفق عبر Kafka وتطور المخطط. القاعدة: JSON للمرونة عند الاستقبال، Avro للأحداث المتدفقة، Parquet للتحليل والتخزين الطويل.",
      "المخطط (Schema) عقد: أسماء الأعمدة وأنواعها وإلزاميتها. بلا عقد، تغيير اسم عمود في المصدر يكسر خطك صامتًا أو ينتج أصفارًا. التحقق من المخطط عند الباب (Schema Validation) يحوّل الكسر الصامت إلى فشل واضح مبكر.",
    ],
    explanationEn: [
      "CSV is simple human-readable text, but typeless (everything is text), uncompressed, reads all columns even if you need one, and a comma inside a product name can break a row. Fit for small exchange and visual inspection, not large analytical storage.",
      "Parquet is columnar: each column's values stored together compress strongly because they resemble each other; queries read only needed columns (pruning) and skip blocks via min/max statistics. Hence Parquet is several times smaller and orders faster for analytics.",
      "JSON is flexible for nested API and event data; Avro is compact binary with an embedded schema, excellent for Kafka streaming and schema evolution. Rule: JSON for flexible intake, Avro for streaming events, Parquet for analytics and long storage.",
      "A schema is a contract: column names, types, and nullability. Without it, a renamed source column breaks your pipeline silently or yields zeros. Validating schema at the door turns silent breakage into early, clear failure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حوّل ولاحظ الحجم",
          en: "Start here: an easy example first—convert and notice the size",
        },
        paragraphs: {
          ar: [
            "حوّل sales.csv إلى Parquet بسطر واحد وقارن الحجمين. التجربة الصغيرة أولًا، والتفسير بعدها.",
            "كرر على ملف أكبر (مئة ألف صف مولّد) لترى الفرق يكبر مع الحجم والضغط العمودي.",
          ],
          en: [
            "Convert sales.csv to Parquet in one line and compare sizes. Small experiment first, explanation after.",
            "Repeat on a larger generated file (100k rows) to see the gap grow with size and columnar compression.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "COPY (SELECT * FROM 'sales.csv')\nTO 'sales.parquet' (FORMAT PARQUET, COMPRESSION ZSTD);",
          explanation: {
            ar: "(1) COPY يكتب نتيجة الاستعلام إلى ملف. (2) TO يحدد الوجهة والصيغة Parquet وضغط ZSTD القوي السريع. النتيجة ملف ثنائي لا يُفتح بمحرر نصوص لكنه أصغر ويُقرأ بـSQL مباشرة.",
            en: "(1) COPY writes the query result to a file. (2) TO sets destination, Parquet format, and fast strong ZSTD compression. The result is binary, not text-editable, but smaller and directly SQL-readable.",
          },
          expectedOutput:
            "sales.csv 2.4 MB  ->  sales.parquet 310 KB (example sizes)",
        },
        table: {
          title: {
            ar: "قرار: أي صيغة لأي عمل؟",
            en: "Decision: which format for which job?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تبادل صغير مع بشر", "CSV", "يُفتح ويُفحص بالعين"],
              cellsEn: [
                "Small human exchange",
                "CSV",
                "Opens and eyeballs easily",
              ],
            },
            {
              cellsAr: ["تحليل وتخزين طويل", "Parquet", "عمودي مضغوط سريع"],
              cellsEn: [
                "Analytics, long storage",
                "Parquet",
                "Columnar, compressed, fast",
              ],
            },
            {
              cellsAr: [
                "أحداث API متداخلة",
                "JSON خام ثم تسطيح",
                "مرونة عند الاستقبال",
              ],
              cellsEn: [
                "Nested API events",
                "Raw JSON, then flatten",
                "Flexible intake",
              ],
            },
            {
              cellsAr: [
                "تدفق عالي الحجم بعقد",
                "Avro + سجل مخططات",
                "مدمج ويرفض الكاسر",
              ],
              cellsEn: [
                "High-volume contracted stream",
                "Avro + schema registry",
                "Compact, rejects breaking",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قراءة عمودية سريعة ومخطط صريح",
          en: "Fast columnar reads and an explicit schema",
        },
        paragraphs: {
          ar: [
            "استعلام يجمع amount فقط يقرأ عمودين من Parquet ويتجاهل الباقي فيزيائيًا. ومع تعريف أنواع صريح عند قراءة CSV تمنع DuckDB من تخمين نوع يختلف غدًا.",
            "في الإنتاج تُخزن Parquet مقسمة بمجلدات تاريخ (Partitioning) مثل date=2026-12-27/ فيتخطى الاستعلام أيامًا كاملة دون فتحها؛ نعمقها في درس الأداء.",
          ],
          en: [
            "A query summing only amount physically reads two Parquet columns and ignores the rest. Explicit types when reading CSV stop DuckDB guessing a type that changes tomorrow.",
            "In production Parquet is partitioned into date folders like date=2026-12-27/ so queries skip whole days unopened; deepened in the performance lesson.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT sale_date, SUM(amount) AS total\nFROM 'sales.parquet'\nGROUP BY sale_date;\n-- explicit schema on CSV intake:\nSELECT * FROM read_csv('sales.csv',\n  columns={'sale_date':'DATE','amount':'DECIMAL(12,2)','product':'VARCHAR'});",
          explanation: {
            ar: "(1-3) تجميع من Parquet يقرأ عمودي sale_date وamount فقط. (5-6) read_csv بأنواع معلنة: تاريخ ومال عشري دقيق ونص؛ أي صف مخالف يفشل بوضوح بدل تمرير نص في عمود مال.",
            en: "(1-3) Aggregation from Parquet reads only sale_date and amount. (5-6) read_csv with declared types: date, exact decimal money, text; a violating row fails clearly instead of passing text into a money column.",
          },
          expectedOutput:
            "sale_date | total\n2026-12-26 | 450.00\n2026-12-27 | 720.50",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المال ليس float",
            en: "Warning: money is not float",
          },
          body: {
            ar: "المبالغ بـDECIMAL الدقيق لا float التقريبي؛ فروق الكسور الصغيرة تتراكم وتصبح نزاعًا محاسبيًا. النوع الصحيح من أول مخطط.",
            en: "Amounts use exact DECIMAL, not approximate float; tiny fraction errors accumulate into accounting disputes. Right type from the first schema.",
          },
        },
      },
      {
        title: {
          ar: "JSON وAvro عند الاستقبال والتدفق",
          en: "JSON and Avro at intake and streaming",
        },
        paragraphs: {
          ar: [
            "أحداث متجر سند من التطبيق تصل JSON متداخلة: طلب وبنوده وعنوانه. نخزن الخام كما هو في منطقة هبوط (Landing Zone) ثم نسطّحه (Flatten) لجدول. وللتدفق عالي الحجم نعتمد Avro بمخطط مسجل (Schema Registry) يرفض حدثًا كاسرًا قبل دخوله.",
            "تطور المخطط (Schema Evolution) آمن بإضافة عمود اختياري، وخطر بحذف أو إعادة تسمية أو تضييق نوع. العقد يحمي المستهلكين كلهم لا خطك وحدك.",
          ],
          en: [
            "Sanad Store app events arrive as nested JSON: order, items, address. We store raw as-is in a landing zone, then flatten to a table. For high-volume streaming we use Avro with a schema registry rejecting breaking events before entry.",
            "Schema evolution is safe when adding an optional column, dangerous when dropping, renaming, or narrowing a type. The contract protects all consumers, not just your pipeline.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"order_id": 1042, "customer": {"id": 77, "city": "Cairo"},\n "items": [{"sku": "BK-1", "qty": 2, "price": 150.00}],\n "total": 300.00, "ts": "2026-12-27T10:15:00Z"}',
          explanation: {
            ar: "(1) معرف طلب وكائن عميل متداخل. (2) قائمة بنود داخل الحدث الواحد. (3) إجمالي وطابع زمني UTC بصيغة ISO. التسطيح لاحقًا يفك items إلى صف لكل بند.",
            en: "(1) Order id and nested customer object. (2) Item list inside one event. (3) Total and UTC ISO timestamp. Flattening later expands items to one row per item.",
          },
          expectedOutput:
            "1 event stored raw; flattening yields 1 order row + 1 item row",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: CSV مستودع تحليل",
          en: "Mistake: CSV as analytics warehouse",
        },
        body: {
          ar: "بلا أنواع ولا ضغط ولا قص أعمدة؛ ينهار حجمًا وسرعة وثقة.",
          en: "Typeless, uncompressed, no pruning; collapses in size, speed, and trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخمين الأنواع تلقائيًا دائمًا",
          en: "Mistake: always auto-guessing types",
        },
        body: {
          ar: "ملف اليوم يخمّن رقمًا وغدًا نصًا فينكسر الخط؛ أعلن المخطط عند الاستقبال.",
          en: "Today's file guesses a number, tomorrow text, pipeline breaks; declare schema at intake.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تسمية عمود بلا إشعار",
          en: "Mistake: renaming a column unannounced",
        },
        body: {
          ar: "كل مستهلك ينكسر صامتًا؛ التطور الآمن إضافة اختيارية وإصدارات معلنة.",
          en: "Every consumer breaks silently; safe evolution is optional addition and announced versions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قياس الصيغ",
          en: "Exercise: measure the formats",
        },
        prompt: {
          ar: "ولّد مئة ألف صف مبيعات واحفظ CSV وParquet وقارن الحجم وزمن استعلام تجميع.",
          en: "Generate 100k sales rows, save CSV and Parquet, compare size and aggregation time.",
        },
        requirements: {
          ar: ["نفس البيانات للصيغتين.", "تسجيل الحجم والزمن."],
          en: ["Same data for both formats.", "Record size and time."],
        },
        hint: {
          ar: "range وrandom في DuckDB لتوليد سريع.",
          en: "DuckDB range and random for quick generation.",
        },
        solution: {
          language: "sql",
          code: "COPY (SELECT DATE '2026-01-01' + (i % 365) AS sale_date, (random()*500)::DECIMAL(12,2) AS amount FROM range(100000) t(i)) TO 'big.csv' (HEADER);\nCOPY (SELECT * FROM 'big.csv') TO 'big.parquet' (FORMAT PARQUET, COMPRESSION ZSTD);",
          explanation: {
            ar: "Parquet أصغر بكثير بضغط عمودي، واستعلام عمودين أسرع لأنه لا يقرأ الباقي.",
            en: "Parquet is far smaller via columnar compression; a two-column query is faster as it reads nothing else.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عقد مخطط",
          en: "Exercise: schema contract",
        },
        prompt: {
          ar: "اكتب مخططًا صريحًا لملف مبيعات واختبره بصف مخالف النوع ولاحظ الفشل الواضح.",
          en: "Write an explicit schema for a sales file and test with a wrong-type row, observing clear failure.",
        },
        requirements: {
          ar: ["أنواع معلنة لكل عمود.", "صف مخالف واحد على الأقل."],
          en: ["Declared types per column.", "At least one violating row."],
        },
        hint: {
          ar: "read_csv مع columns.",
          en: "read_csv with columns.",
        },
        solution: {
          language: "sql",
          code: "SELECT * FROM read_csv('sales.csv', columns={'sale_date':'DATE','amount':'DECIMAL(12,2)','product':'VARCHAR'});",
          explanation: {
            ar: "الفشل عند الباب خير من رقم خاطئ في تقرير المدير.",
            en: "Failure at the door beats a wrong number in the manager's report.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CSV للتبادل الصغير، Parquet للتحليل، JSON للاستقبال، Avro للتدفق.",
      "العمودي يضغط ويقص الأعمدة فيسرّع ويصغّر.",
      "المخطط عقد يحمي من كسر صامت.",
      "المال DECIMAL دقيق لا float.",
      "التطور الآمن إضافة اختيارية لا حذف أو إعادة تسمية.",
    ],
    takeawaysEn: [
      "CSV small exchange, Parquet analytics, JSON intake, Avro streaming.",
      "Columnar compresses and prunes: faster and smaller.",
      "Schema is a contract against silent breakage.",
      "Money is exact DECIMAL, not float.",
      "Safe evolution adds optionally; never drops or renames.",
    ],
    glossary: [
      {
        term: "Columnar",
        termAr: "عمودي",
        definition: {
          ar: "تخزين قيم كل عمود معًا للضغط والقص.",
          en: "Storing each column's values together for compression and pruning.",
        },
      },
      {
        term: "Schema",
        termAr: "مخطط",
        definition: {
          ar: "عقد أسماء الأعمدة وأنواعها وإلزاميتها.",
          en: "Contract of column names, types, nullability.",
        },
      },
      {
        term: "Parquet",
        termAr: "باركيه",
        definition: {
          ar: "صيغة عمودية مضغوطة للتحليل.",
          en: "Compressed columnar format for analytics.",
        },
      },
      {
        term: "Avro",
        termAr: "أفرو",
        definition: {
          ar: "صيغة ثنائية بمخطط مدمج للتدفق.",
          en: "Binary format with embedded schema for streaming.",
        },
      },
      {
        term: "Flatten",
        termAr: "تسطيح",
        definition: {
          ar: "فك البنية المتداخلة إلى صفوف وأعمدة.",
          en: "Expanding nested structure into rows and columns.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: formats\nCOPY (SELECT * FROM 'sales.csv') TO 'sales.parquet' (FORMAT PARQUET, COMPRESSION ZSTD);\nSELECT sale_date, SUM(amount) AS total FROM 'sales.parquet' GROUP BY sale_date ORDER BY sale_date;",
    quiz: [
      {
        questionAr:
          "استعلام يجمع عمودًا واحدًا من ملف ضخم. لماذا Parquet أسرع من CSV؟",
        questionEn:
          "A query sums one column from a huge file. Why is Parquet faster than CSV?",
        optionsAr: [
          "يقرأ العمود المطلوب فقط مضغوطًا عموديًا",
          "لأنه نصي",
          "لأنه بلا مخطط",
          "لأنه أكبر حجمًا",
        ],
        optionsEn: [
          "It reads only the needed column, columnar-compressed",
          "Because it is text",
          "Because it has no schema",
          "Because it is larger",
        ],
        answer: 0,
        explanationAr: "قص الأعمدة والضغط العمودي جوهر السرعة.",
        explanationEn: "Column pruning and columnar compression are the speed.",
      },
      {
        questionAr: "أحداث تطبيق متداخلة تصل من API. أول خطوة مهنية؟",
        questionEn:
          "Nested app events arrive from an API. First professional step?",
        optionsAr: [
          "حذف الحقول المتداخلة",
          "حفظ الخام JSON في منطقة هبوط ثم تسطيحه",
          "تحويلها CSV فورًا بلا مخطط",
          "تجاهلها حتى تتراكم",
        ],
        optionsEn: [
          "Delete nested fields",
          "Store raw JSON in a landing zone, then flatten",
          "Convert to CSV immediately without schema",
          "Ignore until they pile up",
        ],
        answer: 1,
        explanationAr: "الخام المحفوظ يتيح إعادة المعالجة عند اكتشاف خطأ.",
        explanationEn: "Stored raw enables reprocessing when errors surface.",
      },
      {
        questionAr:
          "مصدر أعاد تسمية عمود amount إلى total بلا إشعار. ما الذي كان سيحميك؟",
        questionEn:
          "A source renamed amount to total unannounced. What would have protected you?",
        optionsAr: [
          "تخمين تلقائي",
          "ملف أكبر",
          "تحقق مخطط صريح عند الاستقبال يفشل بوضوح",
          "استعلام أبطأ",
        ],
        optionsEn: [
          "Auto-guessing",
          "A bigger file",
          "Explicit schema validation at intake failing clearly",
          "A slower query",
        ],
        answer: 2,
        explanationAr: "العقد عند الباب يحوّل الكسر الصامت لفشل مبكر واضح.",
        explanationEn:
          "A contract at the door turns silent breakage into early clear failure.",
      },
      {
        questionAr: "أي تغيير مخطط آمن عادة؟",
        questionEn: "Which schema change is usually safe?",
        optionsAr: [
          "حذف عمود مستخدم",
          "إعادة تسمية عمود",
          "تضييق DECIMAL إلى عدد صحيح",
          "إضافة عمود اختياري جديد",
        ],
        optionsEn: [
          "Dropping a used column",
          "Renaming a column",
          "Narrowing DECIMAL to integer",
          "Adding a new optional column",
        ],
        answer: 3,
        explanationAr: "الإضافة الاختيارية لا تكسر مستهلكًا قائمًا.",
        explanationEn: "Optional addition breaks no existing consumer.",
      },
    ],
  },
  {
    slug: "sql-for-data-engineering",
    titleAr:
      "SQL لهندسة البيانات (SQL for Data Engineering): CTE ونوافذ (Windows) وإزالة تكرار (Dedup)",
    titleEn: "SQL for data engineering: CTEs, windows, and deduplication",
    summaryAr:
      "SQL أداة مهندس البيانات الأولى: تبني تحويلات مقروءة بـCTE، وترتب وتقارن بالنوافذ، وتزيل التكرار بأحدث صف، وتدمج تحديثات بـMERGE، على بيانات متجر سند في DuckDB.",
    summaryEn:
      "SQL is the data engineer's first tool: readable transforms with CTEs, ranking and comparison with windows, deduplication keeping the latest row, and MERGE upserts, on Sanad Store data in DuckDB.",
    duration: "90 دقيقة",
    source: "https://duckdb.org/docs/stable/sql/query_syntax/select",
    prerequisitesAr: [
      "الدرس السابق: صيغ البيانات (Data Formats): CSV وJSON وParquet وAvro ومخطط (Schema) يحميك.",
      "أساسيات SQL: SELECT وJOIN وGROUP BY.",
    ],
    prerequisitesEn: [
      "Previous lesson: Data formats: CSV, JSON, Parquet, Avro, and a schema that protects you.",
      "SQL fundamentals: SELECT, JOIN, GROUP BY.",
    ],
    objectivesAr: [
      "بناء تحويل متعدد الخطوات بـCTE مقروءة ومختبرة.",
      "استخدام ROW_NUMBER وLAG ومجاميع جارية بالنوافذ.",
      "إزالة التكرار بإبقاء أحدث صف لكل مفتاح.",
      "دمج تحديثات واردة بـMERGE أو UPSERT آمن الإعادة.",
      "كتابة استعلامات تحويل بلا SELECT * وبأنواع صريحة.",
    ],
    objectivesEn: [
      "Build multi-step transforms with readable, testable CTEs.",
      "Use ROW_NUMBER, LAG, and running sums with windows.",
      "Deduplicate keeping the latest row per key.",
      "Merge incoming updates with MERGE or idempotent UPSERT.",
      "Write transforms without SELECT * and with explicit types.",
    ],
    explanationAr: [
      "CTE (Common Table Expression) خطوة مسماة داخل الاستعلام: cleaned ثم deduped ثم aggregated. كل خطوة تُقرأ وتُختبر وحدها، بدل استعلام متداخل لا يفهمه أحد بعد شهر. التحويل الجيد قصة مقروءة من الخام إلى النتيجة.",
      "دوال النوافذ (Window Functions) تحسب عبر صفوف مرتبطة دون طيّها: ROW_NUMBER للترتيب داخل مجموعة، LAG لمقارنة اليوم بالأمس، SUM OVER لمجموع جارٍ. هي قلب تحليلات السلاسل الزمنية وإزالة التكرار.",
      "التكرار حقيقة مصادر: إعادة إرسال حدث، تحديث حالة طلب. القاعدة المهنية: مفتاح عمل (order_id) وطابع تحديث، ونبقي الأحدث بـROW_NUMBER=1. بلا قاعدة صريحة تتضخم الإيرادات صامتًا.",
      "MERGE/UPSERT يدمج واردًا في جدول قائم: حدّث الموجود وأدخل الجديد بمفتاح. به يصبح تحميل كل يوم آمن الإعادة: إعادة تشغيل نفس الدفعة لا تضاعف شيئًا.",
    ],
    explanationEn: [
      "A CTE is a named step inside a query: cleaned, then deduped, then aggregated. Each step reads and tests alone, instead of a nested query nobody understands in a month. A good transform is a readable story from raw to result.",
      "Window functions compute across related rows without collapsing them: ROW_NUMBER ranks within a group, LAG compares today to yesterday, SUM OVER gives a running total. They are the heart of time-series analytics and deduplication.",
      "Duplicates are a source reality: resent events, order status updates. The professional rule: a business key (order_id) plus update timestamp, keep latest via ROW_NUMBER=1. Without an explicit rule revenue inflates silently.",
      "MERGE/UPSERT merges incoming into an existing table: update matched, insert new, by key. It makes daily loading idempotent: rerunning the same batch doubles nothing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أحدث حالة لكل طلب",
          en: "Start here: an easy example first—latest status per order",
        },
        paragraphs: {
          ar: [
            "جدول أحداث طلبات فيه صف لكل تغيير حالة. نريد صفًا واحدًا لكل طلب: الأحدث. خمسة أسطر تحلها.",
            "غيّر ترتيب الطابع الزمني ولاحظ أي صف ينجو؛ الترتيب هو القاعدة.",
          ],
          en: [
            "An order-events table has a row per status change. We want one row per order: the latest. Five lines solve it.",
            "Change the timestamp order and watch which row survives; ordering is the rule.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT * FROM (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY updated_at DESC) AS rn\n  FROM order_events\n) WHERE rn = 1;",
          explanation: {
            ar: "(1) استعلام خارجي يرشح الناجين. (2) ROW_NUMBER يرقم صفوف كل طلب. (3) PARTITION BY order_id يقسم بحسب الطلب وORDER BY updated_at DESC يضع الأحدث أولًا فيأخذ rn=1. (5) WHERE rn=1 يبقي الأحدث فقط.",
            en: "(1) Outer query filters survivors. (2) ROW_NUMBER numbers each order's rows. (3) PARTITION BY order_id groups by order; ORDER BY updated_at DESC puts latest first as rn=1. (5) WHERE rn=1 keeps only latest.",
          },
          expectedOutput:
            "order_id | status   | updated_at\n1042     | shipped  | 2026-12-27 14:00\n1043     | paid     | 2026-12-27 11:30",
        },
        table: {
          title: {
            ar: "قرار: أي أداة SQL لأي مشكلة؟",
            en: "Decision: which SQL tool for which problem?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أحدث صف لكل مفتاح",
                "ROW_NUMBER=1",
                "ترتيب صريح قابل للاختبار",
              ],
              cellsEn: [
                "Latest row per key",
                "ROW_NUMBER=1",
                "Explicit, testable ranking",
              ],
            },
            {
              cellsAr: ["مقارنة بفترة سابقة", "LAG/LEAD", "بلا ربط ذاتي"],
              cellsEn: ["Compare to prior period", "LAG/LEAD", "No self-join"],
            },
            {
              cellsAr: [
                "تحويل متعدد الخطوات",
                "CTE مسماة",
                "قراءة واختبار لكل خطوة",
              ],
              cellsEn: [
                "Multi-step transform",
                "Named CTEs",
                "Read and test each step",
              ],
            },
            {
              cellsAr: ["تحميل يومي متكرر", "MERGE بمفتاح", "آمن الإعادة"],
              cellsEn: ["Repeated daily load", "Keyed MERGE", "Idempotent"],
            },
          ],
        },
      },
      {
        title: {
          ar: "تحويل مقروء بـCTE ونوافذ مقارنة",
          en: "Readable CTE transform with comparison windows",
        },
        paragraphs: {
          ar: [
            "نبني تقريرًا يوميًا: تنظيف، إزالة تكرار، تجميع، ثم مقارنة بالأمس ومجموع جارٍ. كل CTE خطوة موثقة باسمها.",
            "LAG فوق التجميع اليومي يعطي نمو اليوم مقابل أمس دون ربط ذاتي معقد.",
          ],
          en: [
            "Build a daily report: clean, dedupe, aggregate, then compare to yesterday with a running total. Each CTE is a named, documented step.",
            "LAG over the daily aggregate gives day-over-day growth without a complex self-join.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH cleaned AS (\n  SELECT order_id, sale_date, amount FROM raw_orders WHERE amount IS NOT NULL\n), daily AS (\n  SELECT sale_date, SUM(amount) AS total FROM cleaned GROUP BY sale_date\n)\nSELECT sale_date, total,\n  total - LAG(total) OVER (ORDER BY sale_date) AS change_vs_yesterday,\n  SUM(total) OVER (ORDER BY sale_date) AS running_total\nFROM daily ORDER BY sale_date;",
          explanation: {
            ar: "(1-3) cleaned ينظف الخام. (4-6) daily يجمع يوميًا. (8) LAG يجلب مجموع أمس لحساب التغير. (9) SUM OVER مجموع جارٍ متراكم. قراءة الاستعلام من أعلى لأسفل هي قراءة قصة التحويل.",
            en: "(1-3) cleaned cleans raw. (4-6) daily aggregates per day. (8) LAG fetches yesterday's total for change. (9) SUM OVER is a running cumulative. Reading top-down reads the transform story.",
          },
          expectedOutput:
            "sale_date  | total  | change_vs_yesterday | running_total\n2026-12-26 | 450.00 | NULL                | 450.00\n2026-12-27 | 720.50 | 270.50              | 1170.50",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "عادة: لا SELECT * في تحويل إنتاجي",
            en: "Habit: no SELECT * in production transforms",
          },
          body: {
            ar: "أعمدة مسماة صراحة تحميك من عمود جديد في المصدر يتسلل لنتيجتك ويغير معناها. الصراحة عقد.",
            en: "Explicitly named columns protect you from a new source column sneaking into your result and changing its meaning. Explicitness is a contract.",
          },
        },
      },
      {
        title: {
          ar: "دمج آمن الإعادة بـMERGE",
          en: "Idempotent merging with MERGE",
        },
        paragraphs: {
          ar: [
            "دفعة اليوم تصل فيها طلبات جديدة وتحديثات قديمة. MERGE بمفتاح order_id يحدّث ويدخل في عملية واحدة ذرية، وإعادة تشغيل الدفعة نفسها لا تغير شيئًا.",
            "شرط الطابع الزمني في التحديث يمنع دفعة قديمة متأخرة من دهس حالة أحدث.",
          ],
          en: [
            "Today's batch holds new orders and updates to old ones. MERGE on order_id updates and inserts atomically; rerunning the same batch changes nothing.",
            "A timestamp condition on update stops a late old batch overwriting a newer status.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "MERGE INTO orders AS t\nUSING staging_orders AS s ON t.order_id = s.order_id\nWHEN MATCHED AND s.updated_at > t.updated_at\n  THEN UPDATE SET status = s.status, amount = s.amount, updated_at = s.updated_at\nWHEN NOT MATCHED THEN INSERT VALUES (s.order_id, s.status, s.amount, s.updated_at);",
          explanation: {
            ar: "(1) الهدف orders. (2) المصدر staging ومفتاح الربط order_id. (3-4) عند التطابق والأحدث زمنيًا حدّث. (5) عند غياب التطابق أدخل جديدًا. إعادة التشغيل: لا أحدث فلا تغيير.",
            en: "(1) Target orders. (2) Source staging, join key order_id. (3-4) On match and newer timestamp, update. (5) On no match, insert. Rerun: nothing newer, nothing changes.",
          },
          expectedOutput:
            "MERGE completed: 120 inserted, 35 updated (example counts)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع قبل إزالة التكرار",
          en: "Mistake: aggregating before dedup",
        },
        body: {
          ar: "تكرار الحدث يضخم المجموع؛ أزل التكرار بمفتاح عمل قبل أي SUM.",
          en: "Event duplicates inflate sums; dedupe by business key before any SUM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DISTINCT علاجًا لكل تكرار",
          en: "Mistake: DISTINCT as cure for all duplication",
        },
        body: {
          ar: "DISTINCT يخفي اختلاف الحالات ويبقي صفين متناقضين؛ القاعدة أحدث صف بمفتاح.",
          en: "DISTINCT hides status differences keeping contradictory rows; the rule is latest row by key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدخال يومي بلا مفتاح",
          en: "Mistake: daily insert with no key",
        },
        body: {
          ar: "إعادة تشغيل تضاعف؛ MERGE بمفتاح وطابع زمني شرط.",
          en: "Reruns double; keyed MERGE with timestamp is required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إزالة تكرار",
          en: "Exercise: deduplicate",
        },
        prompt: {
          ar: "من order_events فيه ثلاث حالات لطلب واحد، استخرج الأحدث لكل طلب وعدّ الطلبات قبل وبعد.",
          en: "From order_events with three statuses for one order, extract latest per order and count orders before and after.",
        },
        requirements: {
          ar: ["ROW_NUMBER بمفتاح وطابع.", "عدّ قبل/بعد موثق."],
          en: [
            "ROW_NUMBER by key and timestamp.",
            "Documented before/after counts.",
          ],
        },
        hint: {
          ar: "PARTITION BY order_id ORDER BY updated_at DESC.",
          en: "PARTITION BY order_id ORDER BY updated_at DESC.",
        },
        solution: {
          language: "sql",
          code: "SELECT COUNT(DISTINCT order_id) AS orders FROM order_events;\nSELECT * FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) rn FROM order_events) WHERE rn=1;",
          explanation: {
            ar: "عدد الطلبات المميزة يساوي صفوف النتيجة؛ لا طلب ضاع ولا تضاعف.",
            en: "Distinct orders equal result rows; none lost, none doubled.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير نمو",
          en: "Exercise: growth report",
        },
        prompt: {
          ar: "ابنِ بـCTE تقريرًا يوميًا فيه المجموع والتغير عن أمس والمجموع الجاري لسبعة أيام.",
          en: "Build with CTEs a daily report: total, change vs yesterday, running total for seven days.",
        },
        requirements: {
          ar: ["خطوتا CTE على الأقل.", "LAG وSUM OVER."],
          en: ["At least two CTE steps.", "LAG and SUM OVER."],
        },
        hint: {
          ar: "جمّع أولًا ثم طبّق النوافذ على اليومي.",
          en: "Aggregate first, then window over daily.",
        },
        solution: {
          language: "sql",
          code: "WITH daily AS (SELECT sale_date, SUM(amount) total FROM orders GROUP BY sale_date)\nSELECT sale_date, total, total-LAG(total) OVER (ORDER BY sale_date) change, SUM(total) OVER (ORDER BY sale_date) running FROM daily ORDER BY sale_date;",
          explanation: {
            ar: "النوافذ فوق التجميع لا فوق الخام؛ ترتيب الخطوات هو المعنى.",
            en: "Windows over the aggregate, not raw; step order is meaning.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CTE تجعل التحويل قصة مقروءة مختبرة الخطوات.",
      "النوافذ ترتب وتقارن دون طي الصفوف.",
      "إزالة التكرار قاعدة مفتاح وطابع لا DISTINCT.",
      "MERGE بمفتاح يجعل التحميل آمن الإعادة.",
      "أعمدة صريحة دائمًا، لا SELECT * إنتاجيًا.",
    ],
    takeawaysEn: [
      "CTEs make transforms a readable, step-tested story.",
      "Windows rank and compare without collapsing rows.",
      "Dedup is a key-and-timestamp rule, not DISTINCT.",
      "Keyed MERGE makes loading idempotent.",
      "Explicit columns always; no production SELECT *.",
    ],
    glossary: [
      {
        term: "CTE",
        termAr: "تعبير جدول مشترك",
        definition: {
          ar: "خطوة استعلام مسماة داخل استعلام أكبر.",
          en: "Named query step inside a larger query.",
        },
      },
      {
        term: "Window function",
        termAr: "دالة نافذة",
        definition: {
          ar: "حساب عبر صفوف مرتبطة دون طيها.",
          en: "Computation across related rows without collapsing.",
        },
      },
      {
        term: "Deduplication",
        termAr: "إزالة تكرار",
        definition: {
          ar: "إبقاء صف واحد صحيح لكل مفتاح عمل.",
          en: "Keeping one correct row per business key.",
        },
      },
      {
        term: "MERGE",
        termAr: "دمج",
        definition: {
          ar: "تحديث الموجود وإدخال الجديد بمفتاح.",
          en: "Updating matched and inserting new by key.",
        },
      },
      {
        term: "Business key",
        termAr: "مفتاح عمل",
        definition: {
          ar: "معرف الكيان في العمل مثل order_id.",
          en: "Entity identifier in the business, e.g. order_id.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: dedup + windows\nWITH latest AS (\n  SELECT * FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) rn FROM order_events) WHERE rn = 1\n)\nSELECT sale_date, SUM(amount) AS total FROM latest GROUP BY sale_date ORDER BY sale_date;",
    quiz: [
      {
        questionAr:
          "حدث طلب وصل ثلاث مرات بحالات متصاعدة. الإيراد الصحيح يحسب؟",
        questionEn:
          "An order event arrived three times with advancing statuses. Correct revenue counts?",
        optionsAr: [
          "أحدث صف واحد لكل order_id",
          "الصفوف الثلاثة",
          "أول صف فقط دائمًا",
          "DISTINCT على كل الأعمدة",
        ],
        optionsEn: [
          "One latest row per order_id",
          "All three rows",
          "Always only the first row",
          "DISTINCT on all columns",
        ],
        answer: 0,
        explanationAr: "مفتاح عمل وطابع أحدث قاعدة إزالة التكرار.",
        explanationEn: "Business key plus latest timestamp is the dedup rule.",
      },
      {
        questionAr: "تريد تغير مبيعات اليوم عن أمس. الأداة الأنظف؟",
        questionEn:
          "You want today's sales change vs yesterday. Cleanest tool?",
        optionsAr: [
          "ربط الجدول بنفسه بلا شرط",
          "LAG فوق التجميع اليومي",
          "حلقة Python صفًا صفًا",
          "تجاهل أمس",
        ],
        optionsEn: [
          "Unconditioned self-join",
          "LAG over the daily aggregate",
          "Row-by-row Python loop",
          "Ignore yesterday",
        ],
        answer: 1,
        explanationAr: "LAG مصممة للمقارنة بالصف السابق مرتبًا.",
        explanationEn: "LAG is built for previous-row comparison in order.",
      },
      {
        questionAr: "دفعة يومية أعيد تشغيلها بعد فشل جزئي. ما يمنع التضاعف؟",
        questionEn:
          "A daily batch reruns after partial failure. What prevents doubling?",
        optionsAr: [
          "إدخال أسرع",
          "حذف الجدول كل مرة بلا نسخة",
          "MERGE بمفتاح عمل وطابع زمني",
          "تجاهل الفشل",
        ],
        optionsEn: [
          "Faster insert",
          "Dropping the table each time with no backup",
          "MERGE by business key and timestamp",
          "Ignoring the failure",
        ],
        answer: 2,
        explanationAr: "الدمج بالمفتاح يجعل الإعادة بلا أثر إضافي.",
        explanationEn: "Keyed merge makes rerun have no extra effect.",
      },
      {
        questionAr: "لماذا CTE بدل استعلام متداخل عميق؟",
        questionEn: "Why CTEs over a deeply nested query?",
        optionsAr: [
          "أسرع دائمًا بلا استثناء",
          "تلغي الحاجة لمفاتيح",
          "تخفي المنطق",
          "خطوات مسماة تُقرأ وتُختبر وحدها",
        ],
        optionsEn: [
          "Always faster without exception",
          "Removes need for keys",
          "Hides logic",
          "Named steps that read and test alone",
        ],
        answer: 3,
        explanationAr: "القيمة قراءة وصيانة واختبار، لا سحر سرعة.",
        explanationEn:
          "The value is readability, maintenance, testing—not speed magic.",
      },
    ],
  },
  {
    slug: "python-etl-extract-transform-load",
    titleAr:
      "ETL بـPython (Python ETL): استخراج وتحويل وتحميل بمعالجة أخطاء (Error Handling) وسجلات",
    titleEn:
      "Python ETL: extract, transform, load with error handling and logging",
    summaryAr:
      "تبني خط ETL حقيقيًا بـPython: قراءة ملفات، تحويل بقواعد صريحة، تحميل إلى DuckDB، مع سجلات (Logging) ومعالجة أخطاء وإعادة محاولة وتهيئة بمتغيرات بيئة، بلا أسرار في الشيفرة.",
    summaryEn:
      "You build a real Python ETL pipeline: read files, transform with explicit rules, load to DuckDB, with logging, error handling, retries, and environment configuration—no secrets in code.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/library/logging.html",
    prerequisitesAr: [
      "الدرس السابق: SQL لهندسة البيانات (SQL for Data Engineering): CTE ونوافذ (Windows) وإزالة تكرار (Dedup).",
      "Python أساسي: دوال وملفات واستثناءات.",
    ],
    prerequisitesEn: [
      "Previous lesson: SQL for data engineering: CTEs, windows, and deduplication.",
      "Basic Python: functions, files, exceptions.",
    ],
    objectivesAr: [
      "هيكلة خط ETL دوال استخراج وتحويل وتحميل منفصلة.",
      "معالجة أخطاء بلا ابتلاع صامت وتسجيل سياق مفيد.",
      "تهيئة بمتغيرات بيئة وأسرار خارج الشيفرة.",
      "إعادة محاولة بتراجع أسي (Exponential Backoff) للمؤقت فقط.",
      "كتابة خط قابل للاختبار بدوال نقية للتحويل.",
    ],
    objectivesEn: [
      "Structure ETL as separate extract, transform, load functions.",
      "Handle errors without silent swallowing, logging useful context.",
      "Configure via environment variables, secrets outside code.",
      "Retry transient failures with exponential backoff only.",
      "Write a testable pipeline with pure transform functions.",
    ],
    explanationAr: [
      "هيكل الخط ثلاث دوال واضحة: extract يقرأ الخام كما هو، transform يطبق قواعد العمل نقيًا (نفس المدخل نفس المخرج بلا آثار جانبية)، load يكتب النتيجة. الفصل يجعل كل جزء قابلًا للاختبار وحده ويحدد مكان الكسر فورًا.",
      "معالجة الأخطاء (Error Handling) ليست try تبتلع كل شيء؛ هي تمييز مؤقت (شبكة مهتزة يعاد) من دائم (مخطط كاسر يفشل بوضوح وينبّه). ابتلاع الخطأ صامتًا ينتج بيانات ناقصة تبدو سليمة، وهو أسوأ من الفشل الصريح.",
      "السجلات (Logging) ذاكرة الخط: بدأ، قرأ كم صفًا، استبعد كم ولماذا، كتب كم، انتهى بكم ثانية. بلا سجلات، تشخيص فشل الثالثة فجرًا تخمين. سجّل أعدادًا وسياقًا، ولا تسجل أسرارًا أو بيانات شخصية.",
      "التهيئة والأسرار من متغيرات البيئة (Environment Variables) لا من الشيفرة: مسارات ومفاتيح تختلف بين تطوير وإنتاج، وما دخل Git تسرب ولو حُذف. الخط نفسه يعمل في البيئتين بتغيير التهيئة فقط.",
    ],
    explanationEn: [
      "Structure the pipeline as three clear functions: extract reads raw as-is, transform applies business rules purely (same input, same output, no side effects), load writes the result. Separation makes each part testable alone and locates breakage instantly.",
      "Error handling is not a try that swallows everything; it distinguishes transient (flaky network, retry) from permanent (broken schema, fail clearly and alert). Silently swallowing produces incomplete data that looks healthy—worse than explicit failure.",
      "Logging is the pipeline's memory: started, rows read, rows excluded and why, rows written, duration. Without logs, debugging a 3 a.m. failure is guessing. Log counts and context; never secrets or personal data.",
      "Configuration and secrets come from environment variables, not code: paths and keys differ between dev and production, and whatever entered Git is leaked even if deleted. The same pipeline runs in both environments by changing config only.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تحويل نقي صغير",
          en: "Start here: an easy example first—a small pure transform",
        },
        paragraphs: {
          ar: [
            "دالة تحويل واحدة تنظف صف مبيعات: مبلغ عشري وتاريخ واسم مقصوص. جرّبها على صف واحد قبل أي ملف.",
            "غيّر المدخل لقيمة فارغة ولاحظ قرار الدالة الصريح بدل الانهيار الغامض.",
          ],
          en: [
            "One transform function cleans a sales row: decimal amount, date, trimmed name. Try it on one row before any file.",
            "Change input to a null and watch the function's explicit decision instead of a vague crash.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from decimal import Decimal\ndef clean_row(row):\n    if row['amount'] is None:\n        return None\n    return {'date': row['sale_date'], 'amount': Decimal(row['amount']),\n            'product': row['product'].strip()}\nprint(clean_row({'sale_date':'2026-12-27','amount':'150.00','product':' Book '}))",
          explanation: {
            ar: "(1) Decimal للمال الدقيق. (2-4) مبلغ فارغ يعيد None قرارًا صريحًا يعدّه المستدعي. (5-6) بناء صف نظيف بأنواع صحيحة واسم مقصوص المسافات. (7) طباعة التحقق الفوري.",
            en: "(1) Decimal for exact money. (2-4) Null amount returns None, an explicit decision the caller counts. (5-6) Build a clean row with right types and trimmed name. (7) Print to verify instantly.",
          },
          expectedOutput:
            "{'date': '2026-12-27', 'amount': Decimal('150.00'), 'product': 'Book'}",
        },
        table: {
          title: {
            ar: "قرار: إعادة محاولة أم فشل فوري؟",
            en: "Decision: retry or fail immediately?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "انقطاع شبكة لحظي",
                "إعادة بتراجع أسي",
                "مؤقت يزول وحده",
              ],
              cellsEn: [
                "Momentary network drop",
                "Retry with backoff",
                "Transient, self-healing",
              ],
            },
            {
              cellsAr: [
                "عمود مفقود في المصدر",
                "فشل فوري وتنبيه",
                "دائم لا يصلحه التكرار",
              ],
              cellsEn: [
                "Missing source column",
                "Fail fast and alert",
                "Permanent; repetition won't fix",
              ],
            },
            {
              cellsAr: [
                "بيانات اعتماد خاطئة",
                "فشل فوري",
                "إعادة تزيد القفل خطرًا",
              ],
              cellsEn: [
                "Wrong credentials",
                "Fail immediately",
                "Retry risks lockout",
              ],
            },
            {
              cellsAr: ["خادم مشغول 503", "إعادة محدودة", "ازدحام مؤقت"],
              cellsEn: [
                "Server busy 503",
                "Bounded retry",
                "Temporary congestion",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خط كامل بسجلات وعدّ مستبعد",
          en: "Complete pipeline with logging and exclusion counts",
        },
        paragraphs: {
          ar: [
            "نجمع الاستخراج والتحويل والتحميل مع عدّادات وسجل لكل مرحلة. الأعداد في السجل هي أول ما تقارنه عند شك في رقم.",
            "التحميل باستبدال جدول اليوم يجعل إعادة التشغيل آمنة كما تعلمت.",
          ],
          en: [
            "Combine extract, transform, load with counters and a log per stage. Logged counts are the first thing you compare when a number is doubted.",
            "Loading by replacing the day's table keeps reruns safe, as you learned.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import csv, logging, duckdb\nlogging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')\nlog = logging.getLogger('etl')\nrows = list(csv.DictReader(open('sales.csv')))\nlog.info('extracted %d rows', len(rows))\nclean = [r for r in (clean_row(x) for x in rows) if r]\nlog.info('kept %d, excluded %d', len(clean), len(rows)-len(clean))\ncon = duckdb.connect('sanad.duckdb')\ncon.execute('CREATE OR REPLACE TABLE clean_sales (sale_date DATE, amount DECIMAL(12,2), product VARCHAR)')\ncon.executemany('INSERT INTO clean_sales VALUES (?,?,?)', [(r['date'], r['amount'], r['product']) for r in clean])\nlog.info('loaded %d rows', len(clean))",
          explanation: {
            ar: "(1-3) إعداد سجل بطابع ومستوى. (4-5) استخراج وعدّ الخام. (6-7) تحويل وعدّ المحفوظ والمستبعد صراحة. (8-10) تحميل باستبدال وإدخال جماعي بمعاملات مربوطة لا نصوص ملصقة. (11) سجل ختامي بعدد المحمّل.",
            en: "(1-3) Logging with timestamp and level. (4-5) Extract and count raw. (6-7) Transform, count kept and excluded explicitly. (8-10) Load by replace with bound-parameter bulk insert, never string pasting. (11) Final loaded count log.",
          },
          expectedOutput:
            "2026-12-27 09:00:01 INFO extracted 1200 rows\n2026-12-27 09:00:01 INFO kept 1197, excluded 3\n2026-12-27 09:00:02 INFO loaded 1197 rows",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الأسرار في البيئة لا الشيفرة",
            en: "Security: secrets in environment, not code",
          },
          body: {
            ar: "مفتاح API في سكربت يدخل Git تسريب دائم حتى بعد الحذف؛ اقرأه من متغير بيئة أو مدير أسرار، ودوّره فورًا إن تسرب.",
            en: "An API key in a script entering Git is a permanent leak even after deletion; read it from an environment variable or secret manager, and rotate immediately if leaked.",
          },
        },
      },
      {
        title: {
          ar: "إعادة محاولة للمؤقت وفشل واضح للدائم",
          en: "Retry transient, fail clearly on permanent",
        },
        paragraphs: {
          ar: [
            "انقطاع شبكة لحظي عند جلب ملف يستحق إعادة بتراجع أسي (انتظار يتضاعف) وحد أقصى. مخطط كاسر أو كلمة مرور خاطئة لا يصلحه التكرار؛ افشل فورًا بتنبيه واضح.",
            "سجّل كل محاولة برقمها وسببها حتى لا تتحول إعادة المحاولة إلى حلقة صامتة لا نهائية.",
          ],
          en: [
            "A momentary network drop fetching a file deserves retry with exponential backoff (doubling wait) and a cap. A broken schema or wrong password is not fixed by repetition; fail immediately with a clear alert.",
            "Log each attempt with number and cause so retry never becomes a silent infinite loop.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nimport logging, sys\nlogging.basicConfig(level=logging.WARNING, format=\"%(levelname)s %(message)s\", stream=sys.stdout)\nlog = logging.getLogger()\nimport time\ndef fetch_with_retry(fetch, attempts=4):\n    for i in range(attempts):\n        try:\n            return fetch()\n        except ConnectionError as e:\n            wait = 2 ** i\n            log.warning('attempt %d failed: %s; retry in %ds', i+1, e, wait)\n            time.sleep(0)\n    raise RuntimeError('fetch failed after retries')\ncalls = {\"n\": 0}\ndef flaky_fetch():\n    calls[\"n\"] += 1\n    if calls[\"n\"] == 1: raise ConnectionError(\"connection reset\")\n    return \"orders\"\nprint(fetch_with_retry(flaky_fetch))",
          explanation: {
            ar: "(2) دالة تستقبل عملية الجلب وحد محاولات. (3-5) محاولة وإعادة عند النجاح. (6-9) عند خطأ اتصال فقط: انتظار 1 ثم 2 ثم 4 ثوانٍ مع سجل. (10) بعد الاستنفاد فشل صريح لا صمت. أخطاء المخطط لا تُمسك هنا فتنفجر بوضوح.",
            en: "(2) Function takes the fetch operation and attempt cap. (3-5) Try and return on success. (6-9) On connection error only: wait 1, 2, 4 seconds with a log. (10) After exhaustion, explicit failure. Schema errors are not caught here, so they surface clearly.",
          },
          expectedOutput:
            "WARNING attempt 1 failed: connection reset; retry in 1s\norders",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: except تبتلع كل شيء",
          en: "Mistake: except that swallows everything",
        },
        body: {
          ar: "بيانات ناقصة تبدو سليمة أخطر من فشل صريح؛ امسك المحدد واترك الباقي ينفجر.",
          en: "Incomplete data looking healthy is worse than explicit failure; catch specific, let the rest surface.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا سجلات أعداد",
          en: "Mistake: no count logging",
        },
        body: {
          ar: "لا تعرف كم دخل وكم استبعد فلا تشخيص؛ عدّ كل مرحلة وسجّل.",
          en: "You don't know in versus excluded, so no diagnosis; count and log every stage.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سر في الشيفرة",
          en: "Mistake: secret in code",
        },
        body: {
          ar: "ما دخل Git مسرب؛ بيئة أو مدير أسرار وتدوير عند التسرب.",
          en: "Whatever entered Git is leaked; environment or secret manager, rotate on leak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط بسجلات",
          en: "Exercise: pipeline with logs",
        },
        prompt: {
          ar: "ابنِ ETL من sales.csv إلى DuckDB بسجلات عدّ لكل مرحلة واختبره بصفين فاسدين.",
          en: "Build ETL from sales.csv to DuckDB with per-stage count logs; test with two bad rows.",
        },
        requirements: {
          ar: ["دوال منفصلة للمراحل الثلاث.", "عدّ مستبعد موثق السبب."],
          en: [
            "Separate functions for three stages.",
            "Excluded count with documented reason.",
          ],
        },
        hint: {
          ar: "ابدأ بدالة clean_row النقية.",
          en: "Start with the pure clean_row function.",
        },
        solution: {
          language: "python",
          code: "rows = list(csv.DictReader(open('sales.csv')))\nclean = [r for r in map(clean_row, rows) if r]\nlog.info('in=%d kept=%d excluded=%d', len(rows), len(clean), len(rows)-len(clean))",
          explanation: {
            ar: "الأعداد الثلاثة في سطر واحد تجعل أي انحراف مرئيًا فورًا.",
            en: "Three counts in one line make any drift instantly visible.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إعادة محاولة",
          en: "Exercise: retry",
        },
        prompt: {
          ar: "اكتب fetch_with_retry واختبرها بدالة تفشل مرتين ثم تنجح، وأخرى تفشل دائمًا.",
          en: "Write fetch_with_retry; test with a function failing twice then succeeding, and one always failing.",
        },
        requirements: {
          ar: ["حد محاولات وتراجع أسي.", "فشل صريح بعد الاستنفاد."],
          en: [
            "Attempt cap and exponential backoff.",
            "Explicit failure after exhaustion.",
          ],
        },
        hint: {
          ar: "عدّاد خارجي داخل دالة الاختبار.",
          en: "External counter inside the test function.",
        },
        solution: {
          language: "python",
          code: "calls = {'n': 0}\ndef flaky():\n    calls['n'] += 1\n    if calls['n'] < 3: raise ConnectionError('reset')\n    return 'ok'\nprint(fetch_with_retry(flaky))",
          explanation: {
            ar: "نجاح في المحاولة الثالثة بعد انتظارين متزايدين مسجلين.",
            en: "Success on attempt three after two growing logged waits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افصل استخراجًا وتحويلًا نقيًا وتحميلًا لاختبار كل جزء.",
      "المؤقت يُعاد بتراجع، والدائم يفشل بوضوح.",
      "سجّل أعداد كل مرحلة، لا أسرار ولا بيانات شخصية.",
      "التهيئة والأسرار من البيئة لا الشيفرة.",
      "ابتلاع الخطأ صامتًا أخطر من الفشل الصريح.",
    ],
    takeawaysEn: [
      "Separate extract, pure transform, load to test each part.",
      "Transient retries with backoff; permanent fails clearly.",
      "Log stage counts; never secrets or personal data.",
      "Config and secrets from environment, not code.",
      "Silently swallowing errors is worse than explicit failure.",
    ],
    glossary: [
      {
        term: "ETL",
        termAr: "استخراج وتحويل وتحميل",
        definition: {
          ar: "خط ينقل البيانات ويحولها ثم يحملها.",
          en: "Pipeline extracting, transforming, loading data.",
        },
      },
      {
        term: "Pure function",
        termAr: "دالة نقية",
        definition: {
          ar: "نفس المدخل نفس المخرج بلا آثار جانبية.",
          en: "Same input, same output, no side effects.",
        },
      },
      {
        term: "Exponential backoff",
        termAr: "تراجع أسي",
        definition: {
          ar: "انتظار يتضاعف بين محاولات الإعادة.",
          en: "Doubling wait between retry attempts.",
        },
      },
      {
        term: "Logging",
        termAr: "تسجيل",
        definition: {
          ar: "ذاكرة الخط: أعداد وسياق وزمن.",
          en: "Pipeline memory: counts, context, time.",
        },
      },
      {
        term: "Environment variable",
        termAr: "متغير بيئة",
        definition: {
          ar: "تهيئة خارج الشيفرة تختلف بالبيئة.",
          en: "Configuration outside code, varying by environment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: Python ETL\nimport csv, logging\nlog = logging.getLogger('etl')\nrows = list(csv.DictReader(open('sales.csv')))\nclean = [r for r in rows if r['amount']]\nlog.info('in=%d kept=%d excluded=%d', len(rows), len(clean), len(rows)-len(clean))",
    quiz: [
      {
        questionAr: "خط ابتلع خطأ مخطط وكتب نصف البيانات بنجاح ظاهري. الحكم؟",
        questionEn:
          "A pipeline swallowed a schema error and wrote half the data as apparent success. Verdict?",
        optionsAr: [
          "أخطر من الفشل الصريح: نقص صامت يبدو سليمًا",
          "سلوك جيد للمرونة",
          "مقبول إن كان سريعًا",
          "يصلحه تقرير لاحق",
        ],
        optionsEn: [
          "Worse than explicit failure: silent incompleteness looking healthy",
          "Good resilience behavior",
          "Acceptable if fast",
          "A later report fixes it",
        ],
        answer: 0,
        explanationAr: "النقص الصامت يفسد قرارات بثقة زائفة.",
        explanationEn:
          "Silent incompleteness corrupts decisions with false confidence.",
      },
      {
        questionAr: "جلب ملف فشل بانقطاع شبكة لحظي. التعامل؟",
        questionEn:
          "Fetching a file failed on a momentary network drop. Handling?",
        optionsAr: [
          "فشل نهائي بلا محاولة",
          "إعادة محدودة بتراجع أسي وسجل",
          "حلقة لا نهائية صامتة",
          "حذف الخط",
        ],
        optionsEn: [
          "Final failure with no attempt",
          "Bounded retry with backoff and logging",
          "Silent infinite loop",
          "Delete the pipeline",
        ],
        answer: 1,
        explanationAr: "المؤقت يُعاد بحد وتراجع وتوثيق.",
        explanationEn: "Transient gets bounded, backed-off, logged retry.",
      },
      {
        questionAr: "أين يعيش مفتاح API للخط؟",
        questionEn: "Where does the pipeline's API key live?",
        optionsAr: [
          "داخل السكربت",
          "في اسم الملف",
          "متغير بيئة أو مدير أسرار",
          "في سجل التشغيل",
        ],
        optionsEn: [
          "Inside the script",
          "In the filename",
          "Environment variable or secret manager",
          "In the run log",
        ],
        answer: 2,
        explanationAr: "الشيفرة تدخل Git والسجلات تُشارك؛ الأسرار خارج الاثنين.",
        explanationEn:
          "Code enters Git and logs get shared; secrets live outside both.",
      },
      {
        questionAr: "لماذا تحويل نقي منفصل عن الاستخراج والتحميل؟",
        questionEn: "Why a pure transform separate from extract and load?",
        optionsAr: [
          "أبطأ عمدًا",
          "يلغي السجلات",
          "يخفي القواعد",
          "يُختبر وحده بمداخل صغيرة بلا ملفات أو شبكة",
        ],
        optionsEn: [
          "Deliberately slower",
          "Removes logging",
          "Hides rules",
          "Testable alone with small inputs, no files or network",
        ],
        answer: 3,
        explanationAr: "النقاء يجعل قواعد العمل قابلة لاختبار سريع موثوق.",
        explanationEn:
          "Purity makes business rules quickly, reliably testable.",
      },
    ],
  },
];
