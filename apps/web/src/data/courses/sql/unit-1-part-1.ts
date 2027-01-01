import type { CourseLesson } from "@/data/course-types";

export const sqlUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "relational-model-and-sqlite-deep-dive",
    titleAr:
      "غوص عميق اختياري: النموذج العلائقي (Relational Model) وSQLite عمليًا: جداول (Tables) ومفاتيح (Keys) وقاعدة متجر",
    titleEn:
      "Optional deep dive: the relational model and hands-on SQLite: tables, keys, and a store database",
    summaryAr:
      "مدخل كورس أساسيات SQL وأول كورسات مجال البيانات والذكاء الاصطناعي. SQL لغة تصريحية: تصف النتيجة التي تريدها لا خطوات الوصول إليها، وقاعدة البيانات العلائقية تنظّم البيانات في جداول مترابطة بمفاتيح. نبني قاعدة متجر حقيقية بـSQLite — عملاء ومنتجات وطلبات وبنود طلب — ونرافقها طوال الكورس، لأن كل درس لاحق يستعلم عنها أو يطوّرها.",
    summaryEn:
      "Entry to SQL Fundamentals, first course in the data and AI domain. SQL is declarative: you describe the result you want, not the steps to reach it, and a relational database organizes data into tables linked by keys. We build a real store database in SQLite—customers, products, orders, and order items—and keep it for the whole course, because every later lesson queries or evolves it.",
    duration: "95 دقيقة",
    source: "https://www.sqlite.org/lang_createtable.html",
    prerequisitesAr: [
      "موضع الكورس: مجال البيانات والذكاء الاصطناعي، يمهّد لأساسيات قواعد البيانات وPostgreSQL وتحليل البيانات.",
      "لا خبرة سابقة بقواعد البيانات؛ يكفي أن تعرف ما الجدول في برنامج جداول.",
      "سنستخدم SQLite لأنه ملف واحد بلا خادم، وSQL القياسية تنتقل منه إلى PostgreSQL وMySQL بفروق صغيرة ننبه إليها.",
    ],
    prerequisitesEn: [
      "Course placement: data and AI domain, paving the way for Database Fundamentals, PostgreSQL, and data analysis.",
      "No prior database experience; knowing what a spreadsheet table is suffices.",
      "We use SQLite because it is a single file with no server, and standard SQL carries over to PostgreSQL and MySQL with small differences we flag.",
    ],
    objectivesAr: [
      "شرح النموذج العلائقي: جدول وصف وعمود ومفتاح أساسي ومفتاح خارجي.",
      "التمييز بين SQL القياسية ولهجات المحركات (SQLite وPostgreSQL وMySQL).",
      "إنشاء قاعدة SQLite وجداولها الأولى وتشغيل أول استعلام.",
      "قراءة مخطط قاعدة المتجر وفهم علاقاته واحد-لكثير وكثير-لكثير.",
      "استخدام أوامر sqlite3 النقطية لفحص المخطط والبيانات.",
    ],
    objectivesEn: [
      "Explain the relational model: table, row, column, primary key, foreign key.",
      "Distinguish standard SQL from engine dialects (SQLite, PostgreSQL, MySQL).",
      "Create an SQLite database and its first tables and run a first query.",
      "Read the store schema and understand its one-to-many and many-to-many relations.",
      "Use sqlite3 dot-commands to inspect schema and data.",
    ],
    explanationAr: [
      "الجدول (Table) مجموعة صفوف (Rows) تصف كيانًا واحدًا: كل صف عميل واحد، وكل عمود (Column) خاصية: الاسم والبريد والمدينة. المفتاح الأساسي (Primary Key) عمود أو مجموعة أعمدة تعرّف كل صف بلا تكرار ولا فراغ، غالبًا رقم id. والمفتاح الخارجي (Foreign Key) عمود في جدول يشير إلى مفتاح أساسي في جدول آخر: orders.customer_id يشير إلى customers.id، فيقول «هذا الطلب لذاك العميل» دون نسخ بيانات العميل في كل طلب.",
      "العلاقات ثلاث: واحد-لكثير (عميل واحد وطلبات كثيرة) وتُمثَّل بمفتاح خارجي في جهة الكثير، وكثير-لكثير (طلبات كثيرة ومنتجات كثيرة) وتحتاج جدول ربط وسيطًا هو order_items يحمل أيضًا كمية كل منتج وسعره وقت الشراء، وواحد-لواحد وهي الأندر. هذا التصميم يمنع التكرار: غيّر بريد العميل مرة واحدة فينعكس في كل مكان، وهو جوهر ما سيعمّقه درس التطبيع.",
      "SQL تصريحية (Declarative): تكتب SELECT name FROM customers WHERE city = 'Cairo' فتصف النتيجة، ومخطط الاستعلام (Query Planner) يختار طريقة التنفيذ: مسح كامل أو فهرس أو ترتيب. هذا الفصل بين «ماذا» و«كيف» قوة اللغة وسبب بقائها منذ السبعينيات في كل نظام بيانات تقريبًا، من تطبيق هاتف إلى مستودع بيانات ضخم.",
      "SQLite محرك مضمّن: القاعدة ملف واحد، بلا خادم ولا حسابات، ويشغّل مليارات الأجهزة. لهجات SQL تختلف في التفاصيل — أنواع البيانات ودوال التاريخ وحدود الصفوف — لكن قلب SELECT وJOIN وGROUP BY واحد. سنتعلم القياسي أولًا ونعلّم خصوصيات SQLite عند ظهورها، لتكون مهارتك قابلة للنقل إلى PostgreSQL في الكورس التالي.",
    ],
    explanationEn: [
      "A table is a set of rows describing one entity: each row is one customer, each column a property—name, email, city. The primary key is a column or set of columns identifying every row uniquely and never empty, usually an id. A foreign key is a column in one table pointing at a primary key in another: orders.customer_id points to customers.id, saying 'this order belongs to that customer' without copying customer data into every order.",
      "Relations come in three shapes: one-to-many (one customer, many orders) modeled by a foreign key on the many side; many-to-many (many orders, many products) needing a junction table—order_items—which also carries each product's quantity and price at purchase time; and one-to-one, the rarest. This design prevents duplication: change a customer's email once and it reflects everywhere, the essence of what the normalization lesson deepens.",
      "SQL is declarative: you write SELECT name FROM customers WHERE city = 'Cairo' describing the result, and the query planner chooses execution—full scan, index, or sort. This what/how separation is the language's power and why it has survived since the 1970s in nearly every data system, from a phone app to a huge data warehouse.",
      "SQLite is an embedded engine: the database is one file, no server or accounts, running on billions of devices. SQL dialects differ in details—data types, date functions, row limits—but the core of SELECT, JOIN, and GROUP BY is one. We learn the standard first and mark SQLite specifics as they appear, so your skill transfers to PostgreSQL in the next course.",
    ],
    sections: [
      {
        "title": {
          "ar": "أول نجاح في 3 دقائق: اسأل جدولًا سؤالًا حقيقيًا",
          "en": "First win in 3 minutes: ask a table a real question"
        },
        "paragraphs": {
          "ar": [
            "قاعدة البيانات (Database) مكان منظّم لحفظ البيانات في جداول (Tables) تشبه جداول الحسابات: صفوف (Rows) لكل سجل، وأعمدة (Columns) لكل صفة. لغة SQL هي لغة سؤال هذه الجداول وتعديلها. تخيّل جدول طلاب في منصة تعليمية فيه الاسم والمدينة والدرجة، والمثال التالي يسأله: من الطلاب من القاهرة الذين درجتهم 80 فأكثر، مرتّبين من الأعلى؟",
            "سطرًا سطرًا: SELECT name, score تعني اختر عمودي الاسم والدرجة فقط. FROM students تعني من جدول الطلاب. WHERE city = 'Cairo' AND score >= 80 شرطٌ يصفّي الصفوف قبل عرضها. ORDER BY score DESC يرتّب تنازليًا من الأعلى درجة. لاحظ أنك تصف النتيجة التي تريدها ولا تكتب خطوات البحث بنفسك؛ محرك قاعدة البيانات يختار الطريق. هذه هي روح SQL كلها، وبقية الدرس تبني عليها. جلسة أولى قصيرة؟ هذا القسم والجدول التالي، ثم أكمل لاحقًا."
          ],
          "en": [
            "A database is an organized place for storing data in tables, like spreadsheets: rows for each record and columns for each attribute. SQL is the language for questioning and modifying those tables. Imagine a students table in a learning platform with name, city, and score; the example asks: which students from Cairo scored 80 or more, ordered from highest?",
            "Line by line: SELECT name, score picks only the name and score columns. FROM students names the table. WHERE city = 'Cairo' AND score >= 80 filters rows before display. ORDER BY score DESC sorts descending from the highest score. Notice you describe the result you want and never write the search steps yourself; the database engine chooses the path. That is the spirit of all SQL, and the rest of the lesson builds on it. Short first sitting? This section and the next table, then continue later."
          ]
        },
        "code": {
          "language": "sql",
          "snippet": "-- اختر الاسم والدرجة فقط\nSELECT name, score\nFROM students            -- من جدول الطلاب\nWHERE city = 'Cairo'     -- صفِّ: من القاهرة\n  AND score >= 80        -- ودرجته 80 فأكثر\nORDER BY score DESC;     -- رتّب من الأعلى درجة",
          "explanation": {
            "ar": "استعلام واحد يصفّي ويرتّب: تصف النتيجة المطلوبة ومحرك قاعدة البيانات ينفّذ البحث.",
            "en": "One query filters and sorts: you describe the wanted result and the database engine performs the search."
          },
          "expectedOutput": "name   | score\n-------+------\nMona   | 95\nOmar   | 88\nLayla  | 80"
        }
      },
      {
        "title": {
          "ar": "لماذا تتعلم هذا؟ أين تسكن SQL في حياتك",
          "en": "Why learn this? Where SQL lives in your life"
        },
        "paragraphs": {
          "ar": [
            "كل مرة تبحث أو تصفّي أو ترتّب داخل تطبيق، فغالبًا استعلام SQL يعمل خلف الستار. الجدول يترجم مواقفك اليومية إلى لغة الجداول."
          ],
          "en": [
            "Every time you search, filter, or sort inside an app, an SQL query is probably working behind the curtain. The table translates your daily situations into table language."
          ]
        },
        "table": {
          "title": {
            "ar": "SQL في مواقف مألوفة",
            "en": "SQL in familiar situations"
          },
          "headers": {
            "ar": [
              "الموقف",
              "الجدول خلف الستار",
              "السؤال بلغة SQL"
            ],
            "en": [
              "Situation",
              "The table behind the curtain",
              "The question in SQL"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "متجر يعرض منتجات تحت 500 جنيه",
                "products فيه السعر والصنف",
                "WHERE price < 500"
              ],
              "cellsEn": [
                "A store showing products under 500 pounds",
                "products with price and category",
                "WHERE price < 500"
              ]
            },
            {
              "cellsAr": [
                "منصة تعرض كورساتك ودرجاتك",
                "enrollments يربط الطالب بالكورس",
                "WHERE student_id = أنت"
              ],
              "cellsEn": [
                "A platform showing your courses and grades",
                "enrollments linking student to course",
                "WHERE student_id = you"
              ]
            },
            {
              "cellsAr": [
                "تطبيق توصيل يرتّب المطاعم بالتقييم",
                "restaurants فيه التقييم",
                "ORDER BY rating DESC"
              ],
              "cellsEn": [
                "A delivery app sorting restaurants by rating",
                "restaurants with a rating column",
                "ORDER BY rating DESC"
              ]
            },
            {
              "cellsAr": [
                "بنك يعرض كشف حسابك الشهري",
                "transactions فيه التاريخ والمبلغ",
                "WHERE month = الشهر الحالي"
              ],
              "cellsEn": [
                "A bank showing your monthly statement",
                "transactions with date and amount",
                "WHERE month = current month"
              ]
            }
          ]
        }
      },

        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما SQL؟",
            "en": "From zero, no background 1: what is SQL?"
          },
          "paragraphs": {
            "ar": [
              "لغة سؤال قواعد البيانات: تخزين البيانات واسترجاعها بأسئلة منظمة.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات SQL خطوة بخطوة",
            "en": "From zero 2: set up SQL tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت للبدء؛ قواعد تدريبية داخل المتصفح تكفي، ولاحقًا SQLite خفيفة.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في SQL",
            "en": "From zero 3: your first practical success in SQL"
          },
          "paragraphs": {
            "ar": [
              "اكتب SELECT * FROM students; في قاعدة تدريبية وسترى كل الصفوف؛ أول سؤال ناجح لك.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: الجداول والصفوف ثم الاستعلام والتصفية ثم الربط والتجميع ومعالجة الأخطاء ثم التصميم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        "title": {
          "ar": "بذرة البيانات: أنشئ الجداول التي يفترضها الكورس",
          "en": "Seed data: create the tables this course assumes"
        },
        "paragraphs": {
          "ar": [
            "كل أمثلة الكورس تستعلم من جداول عملاء ومنتجات وطلبات؛ هذا القسم ينشئها ويملؤها مرة واحدة حتى تعمل كل استعلامات الدروس القادمة كما هي. انسخ الشيفرة أدناه في ملف seed.sql وشغّلها في SQLite بأمر sqlite3 academy.db < seed.sql، أو الصقها في أي محرر SQL تستخدمه.",
            "لاحظ العلاقات: كل طلب يشير إلى عميل بمفتاح خارجي (Foreign Key)، وكل سطر طلب يربط طلبًا بمنتج مع كمية وسعر لحظة الشراء. هذه البنية الصغيرة مقصودة: غنية بما يكفي لتعليم الربط والتجميع، وبسيطة بما يكفي لتحفظها في ذهنك طوال الكورس."
          ],
          "en": [
            "Every example in this course queries customers, products, and orders tables; this section creates and fills them once so all coming lesson queries run as written. Save the code below as seed.sql and run it in SQLite with sqlite3 academy.db < seed.sql, or paste it into any SQL editor you use.",
            "Notice the relationships: each order points to a customer with a foreign key, and each order line links an order to a product with quantity and price at purchase time. The structure is deliberately small: rich enough to teach joins and aggregation, simple enough to hold in your head all course long."
          ]
        },
        "code": {
          "language": "sql",
          "snippet": "-- بذرة كورس SQL: شغّلها مرة واحدة قبل الدرس الثاني\nCREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nCREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL, category TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), ordered_at TEXT, status TEXT);\nCREATE TABLE order_items (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), quantity INTEGER, unit_price REAL);\n\nINSERT INTO customers VALUES (1,'سارة','القاهرة'),(2,'عمر','الرياض'),(3,'ليلى','عمّان');\nINSERT INTO products VALUES (1,'لوحة مفاتيح',50,'إكسسوارات'),(2,'شاشة',200,'شاشات'),(3,'فأرة',25,'إكسسوارات');\nINSERT INTO orders VALUES (1,1,'2026-12-01','paid'),(2,1,'2026-12-05','paid'),(3,2,'2026-12-07','pending');\nINSERT INTO order_items VALUES (1,1,1,50),(1,3,2,25),(2,2,1,200),(3,3,1,25);\n\n-- تحقق سريع: يجب أن ترى 3 ثم 3 ثم 3\nSELECT (SELECT COUNT(*) FROM customers), (SELECT COUNT(*) FROM products), (SELECT COUNT(*) FROM orders);",
          "explanation": {
            "ar": "أربعة جداول وبيانات صغيرة لكنها واقعية؛ وسطر التحقق الأخير يثبت أن البذرة نجحت قبل أن تبدأ الاستعلامات.",
            "en": "Four tables with small but realistic data; the final check line proves the seed worked before you start querying."
          },
          "expectedOutput": "3|3|3"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "إذا أعدت تشغيل البذرة وظهر خطأ أن الجدول موجود، فهذا طبيعي: احذف ملف academy.db وشغّلها من جديد لبداية نظيفة.",
            "en": "If rerunning the seed errors that a table exists, that is normal: delete academy.db and run it again for a clean start."
          }
        }
      },
      {
        title: {
          ar: "بناء قاعدة المتجر الأولى",
          en: "Building the first store database",
        },
        paragraphs: {
          ar: [
            "نبدأ بجدولين ونربطهما: categories وproducts بمفتاح خارجي، ثم ندخل بيانات ونستعلم. لاحظ أن كل عمود له نوع (INTEGER أو TEXT أو REAL) وأن NOT NULL وUNIQUE وCHECK قيود تحمي البيانات منذ لحظة الإدخال، لا بعد وقوع الخطأ.",
            "شغّل sqlite3 store.db ثم الصق الأوامر؛ أمر .tables يعرض الجداول و.schema يعرض تعريفها. كل أمثلة الكورس تعمل على هذه القاعدة المتنامية.",
          ],
          en: [
            "We start with two linked tables: categories and products with a foreign key, then insert data and query. Notice every column has a type (INTEGER, TEXT, REAL) and NOT NULL, UNIQUE, and CHECK are constraints protecting data from insertion time, not after an error.",
            "Run sqlite3 store.db and paste the commands; .tables lists tables and .schema shows definitions. Every course example runs on this growing database.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "PRAGMA foreign_keys = ON;\nCREATE TABLE categories (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE products (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  category_id INTEGER NOT NULL REFERENCES categories(id),\n  price REAL NOT NULL CHECK (price >= 0),\n  stock INTEGER NOT NULL DEFAULT 0\n);\nINSERT INTO categories VALUES (1, 'Books'), (2, 'Electronics');\nINSERT INTO products VALUES (1, 'SQL in Practice', 1, 35.0, 40);\nSELECT name, price FROM products;",
          explanation: {
            ar: "جدولان مرتبطتان بمفتاح خارجي وقيود سلامة منذ البداية.",
            en: "Two tables linked by a foreign key with integrity constraints from the start.",
          },
          expectedOutput: "SQL in Practice|35.0",
        },
        table: {
          title: {
            ar: "قرار: أين تضع كل معلومة؟",
            en: "Decision: where does each fact live?",
          },
          headers: {
            ar: ["المعلومة", "مكانها", "لماذا"],
            en: ["Fact", "Home", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بريد العميل",
                "customers",
                "حقيقة عن العميل وحده، تتغير مرة واحدة",
              ],
              cellsEn: [
                "Customer email",
                "customers",
                "A fact about the customer alone, changed once",
              ],
            },
            {
              cellsAr: [
                "حالة الطلب وتاريخه",
                "orders",
                "حقيقة عن الطلب لا عن العميل أو المنتج",
              ],
              cellsEn: [
                "Order status and date",
                "orders",
                "A fact about the order, not customer or product",
              ],
            },
            {
              cellsAr: [
                "كمية منتج في طلب وسعره وقتها",
                "order_items",
                "حقيقة عن العلاقة بين طلب ومنتج",
              ],
              cellsEn: [
                "Quantity and price of a product in an order",
                "order_items",
                "A fact about the order-product relationship",
              ],
            },
            {
              cellsAr: [
                "اسم فئة المنتج",
                "categories",
                "يُشار إليه بمفتاح بدل تكراره في كل منتج",
              ],
              cellsEn: [
                "Product category name",
                "categories",
                "Referenced by key instead of repeated per product",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: PRAGMA foreign_keys في SQLite",
            en: "Note: PRAGMA foreign_keys in SQLite",
          },
          body: {
            ar: "SQLite لا يفعّل فرض المفاتيح الخارجية افتراضيًا لكل اتصال؛ فعّله دائمًا في بداية جلستك وإلا قُبلت إشارات لصفوف غير موجودة.",
            en: "SQLite does not enforce foreign keys by default per connection; always enable it at session start or references to missing rows slip through.",
          },
        },
      },
      {
        title: {
          ar: "قراءة مخطط المتجر الكامل",
          en: "Reading the full store schema",
        },
        paragraphs: {
          ar: [
            "قاعدة الكورس ستة جداول: categories وcustomers وproducts وorders وorder_items وemployees. العلاقات: فئة لها منتجات كثيرة، عميل له طلبات كثيرة، وطلب ومنتج كثير-لكثير عبر order_items بمفتاح أساسي مركب (order_id, product_id) يمنع تكرار المنتج نفسه في الطلب الواحد.",
            "جدول employees فيه مفتاح خارجي ذاتي: manager_id يشير إلى employees.id، فيمثّل شجرة إدارة داخل جدول واحد — سنستعلم عنه بالربط الذاتي في الوحدة الثانية.",
          ],
          en: [
            "The course database has six tables: categories, customers, products, orders, order_items, and employees. Relations: a category has many products, a customer many orders, and order-product is many-to-many via order_items with a composite primary key (order_id, product_id) preventing the same product twice in one order.",
            "The employees table has a self-referencing foreign key: manager_id points to employees.id, modeling a management tree in one table—we query it with a self-join in unit two.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Inspect the schema from the sqlite3 shell\n.tables\n.schema orders\nSELECT 'customers', COUNT(*) FROM customers\nUNION ALL SELECT 'orders', COUNT(*) FROM orders\nUNION ALL SELECT 'items', COUNT(*) FROM order_items;",
          explanation: {
            ar: "فحص المخطط وعدّ الصفوف أول ما تفتح أي قاعدة جديدة.",
            en: "Inspecting schema and counting rows is the first move with any new database.",
          },
          expectedOutput: "customers|5\norders|6\nitems|9",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم العلاقات قبل كتابة الاستعلام",
            en: "Tip: sketch relations before writing queries",
          },
          body: {
            ar: "مخطط صغير بأسهم المفاتيح الخارجية يمنع أغلب أخطاء JOIN لاحقًا؛ اعرف دائمًا أي جدول يحمل المفتاح.",
            en: "A small diagram with foreign-key arrows prevents most later JOIN mistakes; always know which table carries the key.",
          },
        },
      },
      {
        title: {
          ar: "SQL تصريحية: ماذا لا كيف",
          en: "Declarative SQL: what, not how",
        },
        paragraphs: {
          ar: [
            "حين تكتب استعلامًا لا تحدد حلقات ولا ترتيب قراءة؛ المحرك يبني خطة تنفيذ ويختار الفهارس. لذلك قد يعمل الاستعلام نفسه بسرعة مختلفة تمامًا بعد إضافة فهرس دون تغيير حرف فيه — موضوع درس الأداء في الوحدة الثالثة.",
            "ترتيب كتابة الجمل ثابت: SELECT ثم FROM ثم WHERE ثم GROUP BY ثم HAVING ثم ORDER BY ثم LIMIT، لكن ترتيب التنفيذ المنطقي مختلف: FROM أولًا ثم WHERE ثم التجميع ثم SELECT أخيرًا تقريبًا. فهم هذا الفرق يفسر لماذا لا تستطيع استخدام اسم مستعار من SELECT داخل WHERE.",
          ],
          en: [
            "When you write a query you specify no loops or read order; the engine builds an execution plan and picks indexes. So the same query can run at a completely different speed after adding an index without changing a character—the performance lesson's topic in unit three.",
            "Clause writing order is fixed: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT, but logical execution order differs: FROM first, then WHERE, grouping, and SELECT almost last. Understanding this explains why a SELECT alias cannot be used inside WHERE.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, city\nFROM customers\nWHERE city = 'Cairo'\nORDER BY name;",
          explanation: {
            ar: "أول استعلام كامل: اختيار أعمدة وتصفية وترتيب.",
            en: "A first full query: pick columns, filter, sort.",
          },
          expectedOutput: "Lina Haddad|Cairo\nSara Ahmed|Cairo",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بلا ORDER BY لا ترتيب مضمون",
            en: "Warning: without ORDER BY, no order is guaranteed",
          },
          body: {
            ar: "الصفوف مجموعة غير مرتبة؛ أي ترتيب تراه بلا ORDER BY صدفة تنفيذ قد تتغير مع فهرس أو تحديث.",
            en: "Rows are an unordered set; any order seen without ORDER BY is an execution accident that can change with an index or update.",
          },
        },
      },
      {
        "title": {
          "ar": "الخلاصة السريعة وورقة المراجعة قبل الامتحان",
          "en": "Quick review and cheat sheet before the exam"
        },
        "paragraphs": {
          "ar": [
            "خمس جمل تكفيك اليوم: البيانات تعيش في جداول من صفوف وأعمدة. SQL لغة تصف النتيجة لا خطوات البحث. SELECT تختار الأعمدة وFROM تسمّي الجدول وWHERE تصفّي الصفوف وORDER BY ترتّب العرض. المفتاح الأساسي (Primary Key) رقم يميّز كل صف بلا تكرار. وSQLite قاعدة بيانات كاملة في ملف واحد، مثالية للتعلم والتطبيقات الصغيرة."
          ],
          "en": [
            "Five sentences suffice today: data lives in tables of rows and columns. SQL describes the result, not the search steps. SELECT picks columns, FROM names the table, WHERE filters rows, and ORDER BY sorts the display. A primary key is a number distinguishing each row without repetition. SQLite is a complete database in a single file, ideal for learning and small apps."
          ]
        },
        "table": {
          "title": {
            "ar": "ورقة مراجعة: ترتيب كتابة الاستعلام",
            "en": "Cheat sheet: query writing order"
          },
          "headers": {
            "ar": [
              "الكلمة",
              "وظيفتها",
              "مثال قصير"
            ],
            "en": [
              "Keyword",
              "Its job",
              "Short example"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "SELECT",
                "الأعمدة التي تريد رؤيتها",
                "SELECT name, score"
              ],
              "cellsEn": [
                "SELECT",
                "Columns you want to see",
                "SELECT name, score"
              ]
            },
            {
              "cellsAr": [
                "FROM",
                "الجدول مصدر البيانات",
                "FROM students"
              ],
              "cellsEn": [
                "FROM",
                "The source table",
                "FROM students"
              ]
            },
            {
              "cellsAr": [
                "WHERE",
                "شرط تصفية الصفوف",
                "WHERE score >= 80"
              ],
              "cellsEn": [
                "WHERE",
                "Row filter condition",
                "WHERE score >= 80"
              ]
            },
            {
              "cellsAr": [
                "ORDER BY",
                "ترتيب النتائج صعودًا أو هبوطًا",
                "ORDER BY score DESC"
              ],
              "cellsEn": [
                "ORDER BY",
                "Sort results ascending or descending",
                "ORDER BY score DESC"
              ]
            },
            {
              "cellsAr": [
                "LIMIT",
                "أقصى عدد صفوف تعود",
                "LIMIT 10"
              ],
              "cellsEn": [
                "LIMIT",
                "Maximum rows returned",
                "LIMIT 10"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدول واحد عملاق لكل شيء",
          en: "Mistake: one giant table for everything",
        },
        body: {
          ar: "وضع العميل والطلب والمنتج في جدول واحد يكرر البيانات ويجعل التعديل كابوسًا؛ افصل الكيانات واربطها بمفاتيح.",
          en: "Putting customer, order, and product in one table duplicates data and makes updates a nightmare; separate entities and link them with keys.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح أساسي ذو معنى متغير",
          en: "Mistake: a meaningful, changing primary key",
        },
        body: {
          ar: "البريد أو رقم الهاتف قد يتغير أو يتكرر؛ استخدم id ثابتًا لا معنى له واجعل البريد UNIQUE فقط.",
          en: "Email or phone can change or repeat; use a stable meaningless id and make email merely UNIQUE.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نسيان تفعيل المفاتيح الخارجية",
          en: "Mistake: forgetting to enable foreign keys",
        },
        body: {
          ar: "في SQLite بدون PRAGMA foreign_keys = ON تُقبل طلبات لعملاء غير موجودين بصمت.",
          en: "In SQLite without PRAGMA foreign_keys = ON, orders for nonexistent customers are silently accepted.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أنشئ قاعدة المتجر",
          en: "Exercise: create the store database",
        },
        prompt: {
          ar: "أنشئ ملف store.db وجدولي categories وproducts كما في الدرس، وأدخل ثلاث فئات وأربعة منتجات، ثم اعرض المنتجات مرتبة بالسعر.",
          en: "Create store.db with the categories and products tables from the lesson, insert three categories and four products, then list products ordered by price.",
        },
        requirements: {
          ar: [
            "تفعيل المفاتيح الخارجية أولًا.",
            "محاولة إدخال منتج بفئة غير موجودة وملاحظة الرفض.",
          ],
          en: [
            "Enable foreign keys first.",
            "Try inserting a product with a nonexistent category and observe the rejection.",
          ],
        },
        hint: {
          ar: "PRAGMA foreign_keys = ON; قبل أي إدخال.",
          en: "PRAGMA foreign_keys = ON; before any insert.",
        },
        solution: {
          language: "sql",
          code: "PRAGMA foreign_keys = ON;\nINSERT INTO categories VALUES (3, 'Home');\nINSERT INTO products VALUES\n  (3, 'Mechanical Keyboard', 2, 89.0, 25),\n  (5, 'Desk Lamp', 3, 27.5, 60);\nSELECT name, price FROM products ORDER BY price;",
          explanation: {
            ar: "الإدخال متعدد الصفوف أسرع وأوضح، والترتيب بالسعر يتحقق من البيانات.",
            en: "Multi-row insert is faster and clearer, and price ordering verifies the data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ارسم مخطط مكتبة",
          en: "Exercise: sketch a library schema",
        },
        prompt: {
          ar: "صمم جداول مكتبة: كتب ومؤلفون وأعضاء وإعارات. حدد المفاتيح الأساسية والخارجية ونوع كل علاقة، واكتب CREATE TABLE لجدول الإعارات.",
          en: "Design library tables: books, authors, members, loans. Identify primary and foreign keys and each relation type, and write CREATE TABLE for loans.",
        },
        requirements: {
          ar: [
            "علاقة كثير-لكثير واحدة على الأقل بجدول ربط.",
            "قيد CHECK واحد على الأقل.",
          ],
          en: [
            "At least one many-to-many relation with a junction table.",
            "At least one CHECK constraint.",
          ],
        },
        hint: {
          ar: "الكتاب له مؤلفون كثر والمؤلف له كتب كثيرة: جدول book_authors.",
          en: "A book has many authors and an author many books: a book_authors table.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE loans (\n  id INTEGER PRIMARY KEY,\n  book_id INTEGER NOT NULL REFERENCES books(id),\n  member_id INTEGER NOT NULL REFERENCES members(id),\n  loaned_at TEXT NOT NULL,\n  returned_at TEXT,\n  CHECK (returned_at IS NULL OR returned_at >= loaned_at)\n);",
          explanation: {
            ar: "الإعارة كيان له تاريخان ومفتاحان خارجيان، والقيد يمنع إرجاعًا قبل الإعارة.",
            en: "A loan is an entity with two dates and two foreign keys; the check forbids return before loan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجدول كيان، والصف حالة، والمفتاح الأساسي هوية لا تتكرر.",
      "المفتاح الخارجي يربط الجداول دون نسخ البيانات.",
      "كثير-لكثير تحتاج جدول ربط يحمل حقائق العلاقة.",
      "SQL تصريحية: تصف النتيجة والمحرك يختار التنفيذ.",
      "SQLite ملف واحد وSQL القياسية تنتقل للمحركات الكبيرة.",
    ],
    takeawaysEn: [
      "A table is an entity, a row an instance, the primary key a unique identity.",
      "Foreign keys link tables without copying data.",
      "Many-to-many needs a junction table carrying relationship facts.",
      "SQL is declarative: you describe the result, the engine picks execution.",
      "SQLite is one file and standard SQL transfers to big engines.",
    ],
    glossary: [
      {
        term: "Primary key",
        definition: {
          ar: "مفتاح أساسي يعرّف كل صف بلا تكرار.",
          en: "Key uniquely identifying each row.",
        },
      },
      {
        term: "Foreign key",
        definition: {
          ar: "مفتاح خارجي يشير لصف في جدول آخر.",
          en: "Column referencing a row in another table.",
        },
      },
      {
        term: "Declarative",
        definition: {
          ar: "تصريحي: تصف النتيجة لا الخطوات.",
          en: "Describing the result, not the steps.",
        },
      },
      {
        term: "Schema",
        definition: {
          ar: "مخطط: تعريف الجداول والأعمدة والقيود.",
          en: "Definition of tables, columns, and constraints.",
        },
      },
      {
        term: "Junction table",
        definition: {
          ar: "جدول ربط يمثل علاقة كثير-لكثير.",
          en: "Table modeling a many-to-many relation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: store database seed (summary)\nPRAGMA foreign_keys = ON;\nCREATE TABLE customers (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE,\n  city TEXT\n);\nINSERT INTO customers VALUES\n  (1, 'Sara Ahmed', 'sara@example.com', 'Cairo'),\n  (2, 'Omar Khaled', 'omar@example.com', 'Riyadh');\nSELECT name, city FROM customers ORDER BY name;",
    quiz: [
      {
        questionAr:
          "طلبات كثيرة ومنتجات كثيرة، وكل بند له كمية وسعر. التصميم الصحيح؟",
        questionEn:
          "Many orders and many products, each line with quantity and price. Correct design?",
        optionsAr: [
          "جدول ربط order_items بمفتاحين خارجيين وكمية وسعر",
          "عمود منتجات نصي داخل orders",
          "تكرار الطلب لكل منتج في جدول واحد",
          "حذف المنتجات من الطلبات",
        ],
        optionsEn: [
          "A junction table order_items with two foreign keys, quantity, and price",
          "A text products column inside orders",
          "Repeating the order per product in one table",
          "Dropping products from orders",
        ],
        answer: 0,
        explanationAr:
          "كثير-لكثير تحتاج جدول ربط يحمل حقائق العلاقة كالكمية والسعر وقت الشراء.",
        explanationEn:
          "Many-to-many needs a junction table carrying relationship facts like quantity and purchase-time price.",
      },
      {
        questionAr: "أدخلت طلبًا بعميل غير موجود وقُبل في SQLite. السبب الأرجح؟",
        questionEn:
          "You inserted an order for a nonexistent customer and SQLite accepted it. Most likely cause?",
        optionsAr: [
          "المفتاح الأساسي معطّل",
          "لم تفعّل PRAGMA foreign_keys لهذا الاتصال",
          "الجدول بلا فهرس",
          "السعر من نوع REAL",
        ],
        optionsEn: [
          "The primary key is broken",
          "PRAGMA foreign_keys was not enabled for this connection",
          "The table has no index",
          "Price is REAL",
        ],
        answer: 1,
        explanationAr:
          "SQLite لا يفرض المفاتيح الخارجية إلا بعد تفعيلها لكل اتصال.",
        explanationEn:
          "SQLite enforces foreign keys only after enabling them per connection.",
      },
      {
        questionAr: "لماذا لا يُستخدم بريد العميل مفتاحًا أساسيًا؟",
        questionEn: "Why not use customer email as the primary key?",
        optionsAr: [
          "البريد طويل دائمًا",
          "النص لا يصلح مفتاحًا أبدًا",
          "قد يتغير فينكسر كل ما يشير إليه؛ id ثابت والبريد UNIQUE",
          "لأن SQL تمنع ذلك",
        ],
        optionsEn: [
          "Email is always long",
          "Text can never be a key",
          "It can change, breaking references; use a stable id and UNIQUE email",
          "SQL forbids it",
        ],
        answer: 2,
        explanationAr:
          "المفتاح الأساسي يجب أن يكون ثابتًا؛ البيانات الواقعية تتغير.",
        explanationEn: "A primary key must be stable; real-world data changes.",
      },
      {
        questionAr:
          "استعلام بلا ORDER BY أعاد الصفوف مرتبة بالأ id اليوم. ماذا تستنتج؟",
        questionEn:
          "A query without ORDER BY returned rows sorted by id today. What do you conclude?",
        optionsAr: [
          "الترتيب مضمون دائمًا",
          "الجدول مرتب فيزيائيًا للأبد",
          "يجب حذف الفهارس",
          "لا ضمان؛ الترتيب صدفة تنفيذ وقد يتغير",
        ],
        optionsEn: [
          "Order is always guaranteed",
          "The table is physically sorted forever",
          "Indexes must be dropped",
          "No guarantee; the order is an execution accident and may change",
        ],
        answer: 3,
        explanationAr:
          "الصفوف مجموعة غير مرتبة؛ الترتيب المضمون بـORDER BY فقط.",
        explanationEn:
          "Rows are an unordered set; only ORDER BY guarantees order.",
      },
    ],
  },
  {
    slug: "select-where-filtering",
    titleAr:
      "SELECT وWHERE: اختيار الأعمدة (Columns) وتصفية الصفوف (Filtering) بالمنطق",
    titleEn: "SELECT and WHERE: choosing columns and filtering rows with logic",
    summaryAr:
      "قلب كل استعلام: SELECT تختار الأعمدة والتعابير، وWHERE تصفي الصفوف بشروط مقارنة ومنطق AND وOR وNOT وIN وBETWEEN وLIKE. نتقن أولوية العوامل والأقواس، ونفهم أن WHERE تعمل على الصفوف قبل أي تجميع، وأن اختيار أعمدة محددة بدل * عادة مهنية تحمي الأداء والوضوح.",
    summaryEn:
      "The heart of every query: SELECT chooses columns and expressions, WHERE filters rows with comparisons and AND, OR, NOT, IN, BETWEEN, and LIKE logic. We master operator precedence and parentheses, learn that WHERE acts on rows before any grouping, and that naming columns instead of * is a professional habit protecting performance and clarity.",
    duration: "80 دقيقة",
    source: "https://www.sqlite.org/lang_select.html",
    prerequisitesAr: [
      "الدرس السابق: مخطط قاعدة المتجر والمفاتيح.",
      "قاعدة المتجر جاهزة ببياناتها الخمسة عملاء وستة منتجات وستة طلبات.",
    ],
    prerequisitesEn: [
      "Previous lesson: store schema and keys.",
      "The store database is ready with five customers, six products, and six orders.",
    ],
    objectivesAr: [
      "اختيار أعمدة وتعابير وأسماء مستعارة بـAS.",
      "تصفية الصفوف بالمقارنات وAND وOR وNOT مع الأقواس.",
      "استخدام IN وBETWEEN وLIKE وIS NULL بوعي بحدودها.",
      "شرح أولوية العوامل ولماذا تخدع OR بلا أقواس.",
      "تجنب SELECT * في شيفرة الإنتاج ومعرفة متى تصلح للاستكشاف.",
    ],
    objectivesEn: [
      "Select columns, expressions, and aliases with AS.",
      "Filter rows with comparisons and AND, OR, NOT plus parentheses.",
      "Use IN, BETWEEN, LIKE, and IS NULL aware of their limits.",
      "Explain operator precedence and why bare OR deceives.",
      "Avoid SELECT * in production code and know when it suits exploration.",
    ],
    explanationAr: [
      "SELECT قائمة ما تريده في النتيجة: أعمدة، أو تعابير محسوبة مثل price * quantity، أو ثوابت، مع اسم مستعار (Alias) AS يجعل النتيجة مقروءة. FROM تحدد الجدول، وWHERE شرط منطقي (Predicate) يُقيَّم لكل صف: يُبقى الصف إن كان الشرط صحيحًا فقط، ويُستبعد إن كان خاطئًا أو مجهولًا (NULL) — نقطة ستعود بقوة في درس NULL.",
      "عوامل المقارنة: = و<> و< و> و<= و>=. والمنطق: AND تتطلب الطرفين، OR يكفيها طرف، NOT تنفي. أولوية التنفيذ: NOT ثم AND ثم OR، فشرط مثل city='Cairo' OR city='Dubai' AND stock>0 يُقرأ Cairo أو (Dubai ومتوفر) لا (Cairo أو Dubai) ومتوفر. القاعدة الذهبية: ضع أقواسًا حول كل OR مختلطة بـAND ولو ظننت الأولوية واضحة، فالقارئ التالي هو أنت بعد شهر.",
      "اختصارات معبرة: IN لقائمة قيم (status IN ('paid','shipped')) أنظف من سلسلة OR، وBETWEEN شامل الطرفين (price BETWEEN 30 AND 90 يعني >=30 و<=90)، وLIKE لنمط نصي حيث % أي عدد أحرف و_ حرف واحد. انتبه: LIKE في SQLite غير حساسة لحالة الأحرف اللاتينية افتراضيًا، وفي PostgreSQL حساسة وتوجد ILIKE لغير الحساسة — من فروق اللهجات التي يجب معرفتها.",
      "SELECT * مريحة في الاستكشاف لكنها في الإنتاج تجلب أعمدة لا تحتاجها، وتتكسر عند تغير المخطط، وتخفي نية الاستعلام. سمِّ الأعمدة دائمًا في الشيفرة الدائمة. وتذكّر ترتيب التنفيذ: WHERE تصفي الصفوف الخام قبل التجميع، فلا تستطيع التصفية بنتيجة SUM داخل WHERE — لذلك وُجدت HAVING في درس التجميع.",
    ],
    explanationEn: [
      "SELECT lists what you want in the result: columns, computed expressions like price * quantity, or constants, with an AS alias making output readable. FROM names the table, and WHERE is a logical condition evaluated per row: the row survives only if the condition is true, and is dropped if false or unknown (NULL)—a point returning forcefully in the NULL lesson.",
      "Comparison operators: =, <>, <, >, <=, >=. Logic: AND needs both sides, OR needs one, NOT negates. Precedence: NOT, then AND, then OR, so city='Cairo' OR city='Dubai' AND stock>0 reads as Cairo or (Dubai and in stock), not (Cairo or Dubai) and in stock. Golden rule: parenthesize every OR mixed with AND even if precedence seems clear—the next reader is you in a month.",
      "Expressive shortcuts: IN for a value list (status IN ('paid','shipped')) is cleaner than an OR chain, BETWEEN includes both ends (price BETWEEN 30 AND 90 means >=30 and <=90), and LIKE matches text patterns where % is any run of characters and _ is one character. Note: SQLite LIKE is case-insensitive for Latin letters by default, PostgreSQL's is sensitive with ILIKE for insensitive— a dialect difference worth knowing.",
      "SELECT * is handy for exploration but in production fetches unneeded columns, breaks when the schema changes, and hides query intent. Always name columns in permanent code. And remember execution order: WHERE filters raw rows before grouping, so you cannot filter by a SUM result inside WHERE—that is what HAVING is for in the grouping lesson.",
    ],
    sections: [
      {
        title: {
          ar: "تصفية عملية بأسئلة عمل",
          en: "Practical filtering with business questions",
        },
        paragraphs: {
          ar: [
            "«منتجات متوفرة سعرها بين 30 و90» سؤال عمل يتحول مباشرة إلى شرطين بـAND. لاحظ أن BETWEEN شاملة الطرفين وأن stock > 0 تستبعد النافد. رتّب النتيجة تنازليًا بالسعر لتكون الإجابة قابلة للقراءة فورًا.",
            "جرّب تغيير الحدود ولاحظ دخول منتج سعره 89 وخروج النافد رغم أن سعره 42 داخل النطاق: الشرطان معًا لا أحدهما.",
          ],
          en: [
            "'In-stock products priced between 30 and 90' is a business question turning directly into two AND conditions. BETWEEN includes both ends and stock > 0 excludes the sold-out item. Sort by price descending so the answer reads instantly.",
            "Try changing the bounds and watch the 89 product enter while the sold-out 42 product stays out despite being in range: both conditions together, not either.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, price\nFROM products\nWHERE price BETWEEN 30 AND 90\n  AND stock > 0\nORDER BY price DESC;",
          explanation: {
            ar: "BETWEEN شاملة الطرفين وAND تجمع الشرطين.",
            en: "BETWEEN includes both ends and AND combines the conditions.",
          },
          expectedOutput:
            "Mechanical Keyboard|89.0\nData Modeling Guide|48.5\nSQL in Practice|35.0",
        },
        table: {
          title: {
            ar: "قرار: أي عامل تصفية؟",
            en: "Decision: which filter operator?",
          },
          headers: {
            ar: ["الحالة", "العامل", "مثال"],
            en: ["Case", "Operator", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "قيم محددة قليلة",
                "IN",
                "status IN ('paid','shipped')",
              ],
              cellsEn: [
                "Few exact values",
                "IN",
                "status IN ('paid','shipped')",
              ],
            },
            {
              cellsAr: [
                "نطاق عددي أو تاريخي",
                "BETWEEN",
                "price BETWEEN 30 AND 90",
              ],
              cellsEn: [
                "Numeric or date range",
                "BETWEEN",
                "price BETWEEN 30 AND 90",
              ],
            },
            {
              cellsAr: ["نمط داخل نص", "LIKE", "name LIKE '%SQL%'"],
              cellsEn: ["Pattern inside text", "LIKE", "name LIKE '%SQL%'"],
            },
            {
              cellsAr: ["قيمة مفقودة", "IS NULL", "city IS NULL"],
              cellsEn: ["Missing value", "IS NULL", "city IS NULL"],
            },
            {
              cellsAr: [
                "استبعاد قيم",
                "NOT IN بحذر مع NULL",
                "status NOT IN ('cancelled')",
              ],
              cellsEn: [
                "Excluding values",
                "NOT IN, careful with NULL",
                "status NOT IN ('cancelled')",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: IN أنظف من سلسلة OR",
            en: "Tip: IN beats an OR chain",
          },
          body: {
            ar: "status IN ('paid','shipped') أقصر وأوضح وأسهل تعديلًا من status='paid' OR status='shipped'.",
            en: "status IN ('paid','shipped') is shorter, clearer, and easier to edit than status='paid' OR status='shipped'.",
          },
        },
      },
      {
        title: {
          ar: "أولوية العوامل وفخ OR",
          en: "Operator precedence and the OR trap",
        },
        paragraphs: {
          ar: [
            "«عملاء القاهرة أو دبي ممن طلبوا حديثًا» قد تعني مجموعتين مختلفتين تمامًا حسب موضع الأقواس. بلا أقواس تربط AND أقوى من OR، فيتسرب عملاء قاهرة قدامى إلى النتيجة دون أن تنتبه.",
            "اكتب الشرط بأقواس صريحة واختبره بصفوف حدّية تعرف إجابتها مسبقًا؛ اختبار الاستعلام ببيانات معروفة عادة المحترفين.",
          ],
          en: [
            "'Customers from Cairo or Dubai who ordered recently' can mean two very different sets depending on parentheses. Without them AND binds tighter than OR, so old Cairo customers leak into the result unnoticed.",
            "Write conditions with explicit parentheses and test with boundary rows whose answer you know in advance; testing queries against known data is a professional habit.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Paid or shipped orders only, newest first\nSELECT id, status, ordered_at\nFROM orders\nWHERE status IN ('paid', 'shipped')\nORDER BY ordered_at DESC, id DESC;",
          explanation: {
            ar: "IN تختصر OR، والترتيب بمفتاحين يجعل النتيجة حتمية.",
            en: "IN shortens OR, and two-key ordering makes results deterministic.",
          },
          expectedOutput:
            "106|paid|2026-04-02\n103|paid|2026-03-18\n102|shipped|2026-03-05\n101|paid|2026-03-03",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أقواس حول كل OR مختلطة",
            en: "Warning: parenthesize every mixed OR",
          },
          body: {
            ar: "A OR B AND C تُقرأ A OR (B AND C). إن قصدت غير ذلك فالأقواس واجبة لا تجميلية.",
            en: "A OR B AND C reads as A OR (B AND C). If you meant otherwise, parentheses are mandatory, not cosmetic.",
          },
        },
      },
      {
        title: {
          ar: "LIKE والبحث النصي وحدوده",
          en: "LIKE, text search, and its limits",
        },
        paragraphs: {
          ar: [
            "LIKE '%SQL%' تجد أي اسم يحوي SQL في أي موضع، لكن % في البداية تمنع استخدام فهرس عادي لأن البحث لا يعرف الحرف الأول — درس الأداء سيشرح. للبحث النصي الجاد توجد فهارس نص كامل (FTS) خارج نطاق الأساسيات.",
            "تذكّر أن _ حرف واحد بالضبط، وأن الهروب من % حرفية يحتاج ESCAPE. ولا تستخدم LIKE لمقارنة مساواة بسيطة؛ = أوضح وأسرع.",
          ],
          en: [
            "LIKE '%SQL%' finds any name containing SQL anywhere, but a leading % prevents using a normal index because the search does not know the first character—the performance lesson explains. Serious text search uses full-text indexes (FTS), beyond fundamentals scope.",
            "Remember _ is exactly one character, and escaping a literal % needs ESCAPE. Do not use LIKE for plain equality; = is clearer and faster.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name FROM products WHERE name LIKE '%SQL%';\nSELECT name, email FROM customers\nWHERE email LIKE '%@example.com' ORDER BY name;",
          explanation: {
            ar: "نمط نصي بسيط للبحث داخل الأسماء والبريد.",
            en: "Simple text patterns searching inside names and emails.",
          },
          expectedOutput: "SQL in Practice",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حساسية حالة الأحرف تختلف بالمحرك",
            en: "Note: case sensitivity differs by engine",
          },
          body: {
            ar: "LIKE في SQLite غير حساسة للاتينية افتراضيًا، وفي PostgreSQL حساسة مع ILIKE بديلًا؛ اختبر على محركك.",
            en: "SQLite LIKE is case-insensitive for Latin by default; PostgreSQL's is sensitive with ILIKE as the alternative—test on your engine.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: = NULL بدل IS NULL",
          en: "Mistake: = NULL instead of IS NULL",
        },
        body: {
          ar: "NULL مجهول لا يساوي شيئًا ولا حتى نفسه؛ city = NULL لا يعيد أي صف أبدًا. الصواب IS NULL.",
          en: "NULL is unknown and equals nothing, not even itself; city = NULL never returns rows. Use IS NULL.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: OR بلا أقواس مع AND",
          en: "Mistake: OR without parentheses beside AND",
        },
        body: {
          ar: "الأولوية تجعل AND ترتبط أولًا فتتسرب صفوف غير مقصودة بصمت.",
          en: "Precedence binds AND first, silently leaking unintended rows.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SELECT * في شيفرة دائمة",
          en: "Mistake: SELECT * in permanent code",
        },
        body: {
          ar: "أعمدة زائدة وتكسر عند تغير المخطط ونية مخفية؛ سمِّ الأعمدة.",
          en: "Extra columns, breakage on schema change, hidden intent; name the columns.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجات تحتاج إعادة طلب",
          en: "Exercise: products needing reorder",
        },
        prompt: {
          ar: "اعرض اسم المنتج ومخزونه حيث المخزون أقل من 10 أو السعر فوق 150، مرتبة بالمخزون تصاعديًا، مع أقواس صريحة إن لزم.",
          en: "List product name and stock where stock is under 10 or price above 150, ordered by stock ascending, with explicit parentheses if needed.",
        },
        requirements: {
          ar: ["شرطان بـOR فقط.", "ترتيب حتمي بمفتاح ثانٍ عند التعادل."],
          en: [
            "Two conditions joined by OR only.",
            "Deterministic ordering with a tiebreaker key.",
          ],
        },
        hint: { ar: "ORDER BY stock, name.", en: "ORDER BY stock, name." },
        solution: {
          language: "sql",
          code: "SELECT name, stock, price\nFROM products\nWHERE stock < 10 OR price > 150\nORDER BY stock, name;",
          explanation: {
            ar: "يظهر النافد USB-C Hub أولًا ثم الكرسي قليل المخزون غالي السعر.",
            en: "The sold-out USB-C Hub appears first, then the low-stock expensive chair.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طلبات مارس المدفوعة",
          en: "Exercise: paid March orders",
        },
        prompt: {
          ar: "اعرض طلبات مارس 2026 المدفوعة أو المشحونة فقط، مستخدمًا BETWEEN على التاريخ وIN على الحالة.",
          en: "List March 2026 orders that are paid or shipped only, using BETWEEN on the date and IN on status.",
        },
        requirements: {
          ar: ["نطاق تاريخ شامل الطرفين.", "استبعاد pending وcancelled."],
          en: ["Inclusive date range.", "Exclude pending and cancelled."],
        },
        hint: {
          ar: "ordered_at BETWEEN '2026-03-01' AND '2026-03-31'.",
          en: "ordered_at BETWEEN '2026-03-01' AND '2026-03-31'.",
        },
        solution: {
          language: "sql",
          code: "SELECT id, customer_id, status, ordered_at\nFROM orders\nWHERE ordered_at BETWEEN '2026-03-01' AND '2026-03-31'\n  AND status IN ('paid', 'shipped')\nORDER BY ordered_at;",
          explanation: {
            ar: "ثلاثة طلبات: 101 و102 و103؛ طلب أبريل خارج النطاق والمعلق والملغي مستبعدان.",
            en: "Three orders: 101, 102, 103; the April order is out of range and pending/cancelled are excluded.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SELECT تختار وWHERE تصفي الصفوف قبل التجميع.",
      "AND أقوى من OR؛ الأقواس الصريحة عادة مهنية.",
      "IN وBETWEEN وLIKE اختصارات معبرة بحدود معروفة.",
      "NULL لا يُقارن بـ= بل بـIS NULL.",
      "سمِّ الأعمدة في الإنتاج واترك * للاستكشاف.",
    ],
    takeawaysEn: [
      "SELECT chooses, WHERE filters rows before grouping.",
      "AND binds tighter than OR; explicit parentheses are professional.",
      "IN, BETWEEN, and LIKE are expressive shortcuts with known limits.",
      "NULL is tested with IS NULL, never =.",
      "Name columns in production; leave * for exploration.",
    ],
    glossary: [
      {
        term: "WHERE clause",
        definition: {
          ar: "شرط تصفية الصفوف قبل التجميع.",
          en: "Row filter applied before grouping.",
        },
      },
      {
        term: "Alias (AS)",
        definition: {
          ar: "اسم مستعار لعمود أو تعبير في النتيجة.",
          en: "Temporary name for a column or expression.",
        },
      },
      {
        term: "Precedence",
        definition: {
          ar: "أولوية تنفيذ العوامل عند غياب الأقواس.",
          en: "Order operators bind without parentheses.",
        },
      },
      {
        term: "Predicate",
        definition: {
          ar: "شرط منطقي يعيد صحيحًا أو خاطئًا أو مجهولًا.",
          en: "Logical condition returning true, false, or unknown.",
        },
      },
      {
        term: "Pattern matching",
        definition: {
          ar: "مطابقة نمط نصي بـLIKE و% و_.",
          en: "Text pattern matching with LIKE, %, and _.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: filtering with logic\nSELECT name, price, stock\nFROM products\nWHERE (category_id = 1 OR category_id = 2)\n  AND stock > 0\nORDER BY price DESC;",
    quiz: [
      {
        questionAr:
          "شرط city='Cairo' OR city='Dubai' AND stock>0 بلا أقواس يعني؟",
        questionEn:
          "The condition city='Cairo' OR city='Dubai' AND stock>0 without parentheses means?",
        optionsAr: [
          "Cairo أو (Dubai ومتوفر)",
          "Cairo وDubai ومتوفر",
          "خطأ نحوي",
          "(Cairo أو Dubai) ومتوفر",
        ],
        optionsEn: [
          "Cairo or (Dubai and in stock)",
          "Cairo and Dubai and in stock",
          "Syntax error",
          "(Cairo or Dubai) and in stock",
        ],
        answer: 0,
        explanationAr: "AND ترتبط قبل OR، فالمعنى Cairo أو (Dubai ومتوفر).",
        explanationEn:
          "AND binds before OR, so it means Cairo or (Dubai and in stock).",
      },
      {
        questionAr: "أي استعلام يعيد العملاء بلا مدينة مسجلة؟",
        questionEn: "Which query returns customers with no recorded city?",
        optionsAr: [
          "WHERE city = ''",
          "WHERE city IS NULL",
          "WHERE NOT city",
          "WHERE city = NULL",
        ],
        optionsEn: [
          "WHERE city = ''",
          "WHERE city IS NULL",
          "WHERE NOT city",
          "WHERE city = NULL",
        ],
        answer: 1,
        explanationAr:
          "NULL مجهول يُختبر بـIS NULL فقط؛ المساواة معه لا تعيد شيئًا.",
        explanationEn:
          "NULL is unknown and tested only with IS NULL; equality with it returns nothing.",
      },
      {
        questionAr: "price BETWEEN 30 AND 90 تشمل؟",
        questionEn: "price BETWEEN 30 AND 90 includes?",
        optionsAr: [
          "30 دون 90",
          "90 دون 30",
          "30 و90 معًا",
          "ما بينهما دون الطرفين",
        ],
        optionsEn: [
          "30 but not 90",
          "90 but not 30",
          "Both 30 and 90",
          "Between them excluding ends",
        ],
        answer: 2,
        explanationAr: "BETWEEN شاملة الطرفين: >= الحد الأدنى و<= الحد الأعلى.",
        explanationEn:
          "BETWEEN is inclusive: >= lower bound and <= upper bound.",
      },
      {
        questionAr: "لماذا تتجنب SELECT * في شيفرة الإنتاج؟",
        questionEn: "Why avoid SELECT * in production code?",
        optionsAr: [
          "لأنها أبطأ دائمًا بلا استثناء",
          "لأنها ممنوعة في SQL القياسية",
          "لأنها تعيد صفوفًا مكررة",
          "تجلب أعمدة زائدة وتتكسر مع تغير المخطط وتخفي النية",
        ],
        optionsEn: [
          "It is always slower without exception",
          "Standard SQL forbids it",
          "It returns duplicate rows",
          "It fetches extra columns, breaks on schema change, and hides intent",
        ],
        answer: 3,
        explanationAr:
          "تسمية الأعمدة أوضح وأمتن أمام تطور المخطط وأخف على الشبكة.",
        explanationEn:
          "Naming columns is clearer, sturdier against schema evolution, and lighter on the network.",
      },
    ],
  },
  {
    slug: "sorting-limit-distinct-null",
    titleAr:
      "الفرز (Sorting) والحد (LIMIT) والتكرار (DISTINCT) وNULL: ترتيب حتمي وترقيم صفحات (Pagination) آمن",
    titleEn:
      "Sorting, limits, distinct, and NULL: deterministic order and safe pagination",
    summaryAr:
      "ORDER BY تجعل النتيجة حتمية، وLIMIT مع OFFSET ترقّم الصفحات، وDISTINCT تزيل التكرار، وNULL تعني «مجهول» بمنطق ثلاثي القيم يفاجئ المبتدئين في المقارنات والفرز والتجميع. نتقن الفرز متعدد المفاتيح وموضع NULL، وترقيمًا لا يقفز ولا يكرر، وCOALESCE لعرض بديل آمن.",
    summaryEn:
      "ORDER BY makes results deterministic, LIMIT with OFFSET paginates, DISTINCT removes duplicates, and NULL means 'unknown' with three-valued logic that surprises beginners in comparisons, sorting, and aggregation. We master multi-key sorting and NULL placement, pagination that neither skips nor repeats, and COALESCE for safe fallback display.",
    duration: "80 دقيقة",
    source: "https://www.sqlite.org/lang_select.html",
    prerequisitesAr: [
      "الدرس السابق: SELECT وWHERE وعوامل المنطق.",
      "تعرف أن بلا ORDER BY لا ترتيب مضمونًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: SELECT, WHERE, and logic operators.",
      "You know that without ORDER BY no order is guaranteed.",
    ],
    objectivesAr: [
      "فرز متعدد المفاتيح تصاعديًا وتنازليًا بترتيب حتمي.",
      "ترقيم صفحات بـLIMIT وOFFSET وفهم مخاطره مع البيانات المتغيرة.",
      "إزالة التكرار بـDISTINCT ومعرفة كلفتها وبدائلها.",
      "شرح منطق NULL الثلاثي في المقارنة وNOT IN والتجميع.",
      "استخدام COALESCE وNULLIF لمعالجة المفقود بأمان.",
    ],
    objectivesEn: [
      "Sort by multiple keys ascending and descending deterministically.",
      "Paginate with LIMIT and OFFSET and understand risks with changing data.",
      "Remove duplicates with DISTINCT and know its cost and alternatives.",
      "Explain NULL three-valued logic in comparisons, NOT IN, and aggregation.",
      "Use COALESCE and NULLIF to handle missing values safely.",
    ],
    explanationAr: [
      "ORDER BY ترتب بمفتاح أو أكثر: ORDER BY city, name يعني تجميع المدن أبجديًا وداخل كل مدينة الأسماء أبجديًا، وDESC تعكس مفتاحها فقط. الترتيب الحتمي يتطلب مفتاحًا فريدًا أخيرًا كـid عند احتمال التعادل، وإلا قد تتبدل الصفوف المتعادلة بين تشغيلين فتتكسر الصفحات والاختبارات. الفرز (Sorting) عملية مكلفة نسبيًا؛ الفهرس المناسب قد يغني عنها كما سيأتي.",
      "LIMIT n تأخذ أول n صفًا بعد الفرز، وOFFSET تتخطى. ترقيم الصفحات الكلاسيكي (Offset Pagination) LIMIT 10 OFFSET 20 للصفحة الثالثة بسيط لكنه يبطؤ في الصفحات العميقة لأن المحرك يقرأ ويتجاهل كل ما قبلها، وقد يقفز أو يكرر صفوفًا إن تغيرت البيانات بين الصفحات. البديل المهني ترقيم بالمؤشر (Keyset Pagination): WHERE id > آخر_id_رأيته ORDER BY id LIMIT 10، ثابت وسريع مهما تعمقت.",
      "DISTINCT تزيل الصفوف المكررة كاملة: SELECT DISTINCT city يعيد كل مدينة مرة، وNULL تُعامل قيمة واحدة مميزة فتظهر مرة. كلفتها فرز أو تجزئة ضمنية، فلا تستخدمها لإخفاء JOIN مضاعف الصفوف خطأً؛ عالج سبب التكرار. وCOUNT(DISTINCT city) تعد المدن الفعلية متجاهلة NULL، بينما COUNT(*) تعد كل الصفوف وCOUNT(city) تعد غير المفقود — فروق سنبني عليها في التجميع.",
      "NULL قيمة مجهولة (Unknown): ليست صفرًا ولا نصًا فارغًا بل «لا نعرف». أي مقارنة معها نتيجتها مجهولة، وWHERE تبقي الصحيح فقط فتختفي الصفوف المجهولة بصمت. أخطر فخ: NOT IN مع قائمة تحوي NULL لا يعيد أي صف لأن «ليس ضمن» تصبح مجهولة للجميع. COALESCE(city, 'غير مسجلة') تعرض بديلًا، وNULLIF(a, b) تعيد NULL عند التساوي مفيدة لتجنب القسمة على صفر. وموضع NULL في الفرز: SQLite وPostgreSQL يضعانها أولًا تصاعديًا افتراضيًا مع إمكان NULLS LAST في PostgreSQL.",
    ],
    explanationEn: [
      "ORDER BY sorts by one or more keys: ORDER BY city, name groups cities alphabetically and names within each city, and DESC reverses only its own key. Deterministic order needs a unique final key like id when ties are possible, otherwise tied rows may swap between runs, breaking pagination and tests. Sorting is relatively costly; a suitable index can replace it, as later lessons show.",
      "LIMIT n takes the first n rows after sorting, OFFSET skips. Classic pagination LIMIT 10 OFFSET 20 for page three is simple but slows on deep pages because the engine reads and discards everything before, and can skip or repeat rows if data changes between pages. The professional alternative is keyset pagination: WHERE id > last_seen_id ORDER BY id LIMIT 10—stable and fast at any depth.",
      "DISTINCT removes fully duplicate rows: SELECT DISTINCT city returns each city once, and NULL counts as one distinct value appearing once. Its cost is an implicit sort or hash, so do not use it to hide a row-multiplying JOIN mistake; fix the duplication cause. COUNT(DISTINCT city) counts actual cities ignoring NULL, while COUNT(*) counts all rows and COUNT(city) counts non-missing—a distinction aggregation builds on.",
      "NULL is neither zero nor empty text but 'we do not know'. Any comparison with it is unknown, and WHERE keeps only true, so unknown rows vanish silently. The nastiest trap: NOT IN with a list containing NULL returns no rows because 'not in' becomes unknown for everyone. COALESCE(city, 'not recorded') shows a fallback, and NULLIF(a, b) returns NULL when equal, useful against division by zero. NULL sort position: SQLite and PostgreSQL put NULLs first ascending by default, with NULLS LAST available in PostgreSQL.",
    ],
    sections: [
      {
        title: {
          ar: "فرز حتمي وصفحة أولى",
          en: "Deterministic sort and first page",
        },
        paragraphs: {
          ar: [
            "أغلى ثلاثة منتجات: فرز تنازلي بالسعر ثم LIMIT 3. أضف name أو id مفتاحًا ثانيًا حتى لا يتبدل متعادلان بين تشغيلين. هذه هي «أعلى N» التي تطلبها كل لوحة تحكم.",
            "لاحظ أن LIMIT بلا ORDER BY تعني «أي ثلاثة» لا «أغلى ثلاثة»؛ الحد دون فرز خطأ منطقي صامت.",
          ],
          en: [
            "Three priciest products: sort by price descending then LIMIT 3. Add name or id as a second key so ties never swap between runs. This is the 'top N' every dashboard asks for.",
            "Note LIMIT without ORDER BY means 'any three', not 'the priciest three'; limiting without sorting is a silent logic error.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, price\nFROM products\nORDER BY price DESC, id\nLIMIT 3;",
          explanation: {
            ar: "أعلى N بفرز حتمي ومفتاح تعادل فريد.",
            en: "Top N with deterministic sort and a unique tiebreaker.",
          },
          expectedOutput:
            "Ergonomic Chair|199.0\nMechanical Keyboard|89.0\nData Modeling Guide|48.5",
        },
        table: {
          title: {
            ar: "قرار: أي ترقيم صفحات؟",
            en: "Decision: which pagination?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Approach", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صفحات قليلة وبيانات ثابتة",
                "LIMIT + OFFSET",
                "بسيط ويكفي",
              ],
              cellsEn: [
                "Few pages, stable data",
                "LIMIT + OFFSET",
                "Simple and sufficient",
              ],
            },
            {
              cellsAr: [
                "تغذية لا نهائية أو بيانات حية",
                "Keyset بالمؤشر",
                "لا قفز ولا تكرار وسريع عميقًا",
              ],
              cellsEn: [
                "Infinite feed or live data",
                "Keyset cursor",
                "No skips or repeats, fast deep",
              ],
            },
            {
              cellsAr: [
                "قفز لصفحة رقم 500 مباشرة",
                "OFFSET مع قبول الكلفة",
                "المؤشر لا يقفز عشوائيًا",
              ],
              cellsEn: [
                "Jump straight to page 500",
                "OFFSET accepting cost",
                "Cursor cannot jump randomly",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: LIMIT بلا ORDER BY",
            en: "Warning: LIMIT without ORDER BY",
          },
          body: {
            ar: "تعني أي صفوف يصادفها المحرك أولًا، وتتغير مع الفهارس والتحديثات؛ رتّب دائمًا قبل الحد.",
            en: "It means whichever rows the engine meets first, changing with indexes and updates; always sort before limiting.",
          },
        },
      },
      {
        title: {
          ar: "DISTINCT وعدّ المفقود",
          en: "DISTINCT and counting the missing",
        },
        paragraphs: {
          ar: [
            "مدن عملائنا: DISTINCT تعيد أربع قيم منها NULL مرة واحدة. أما العدّ فيفرّق: COUNT(*) خمسة عملاء، COUNT(city) أربعة بمدينة، COUNT(DISTINCT city) ثلاث مدن فعلية. ثلاثة أسئلة مختلفة بثلاث إجابات صحيحة.",
            "اختر العدّ حسب سؤال العمل لا حسب العادة؛ «كم عميلًا؟» غير «كم مدينة نخدم؟».",
          ],
          en: [
            "Our customers' cities: DISTINCT returns four values including NULL once. Counting differs: COUNT(*) five customers, COUNT(city) four with a city, COUNT(DISTINCT city) three actual cities. Three different questions with three correct answers.",
            "Choose the count by the business question, not habit; 'how many customers?' differs from 'how many cities do we serve?'.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT DISTINCT city FROM customers ORDER BY city;\nSELECT COUNT(*) AS all_customers,\n       COUNT(city) AS with_city,\n       COUNT(DISTINCT city) AS cities\nFROM customers;",
          explanation: {
            ar: "ثلاثة عدّات لثلاثة أسئلة مختلفة عن البيانات نفسها.",
            en: "Three counts for three different questions about the same data.",
          },
          expectedOutput: "all_customers=5, with_city=4, cities=3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: DISTINCT ليست ضمادة لJOIN خاطئ",
            en: "Tip: DISTINCT is not a bandage for a wrong JOIN",
          },
          body: {
            ar: "إن ضاعف الربط صفوفك فأصلح شرط الربط أو التجميع؛ DISTINCT تخفي الخطأ وتكلف فرزًا.",
            en: "If a join multiplies your rows, fix the join condition or grouping; DISTINCT hides the bug and costs a sort.",
          },
        },
      },
      {
        title: {
          ar: "NULL في العرض والمقارنة",
          en: "NULL in display and comparison",
        },
        paragraphs: {
          ar: [
            "عميل بلا مدينة يظهر فراغًا في التقارير؛ COALESCE تعرض «غير مسجلة» دون تغيير البيانات. لكن لا تستخدم COALESCE داخل WHERE للمقارنة إلا بوعي، فقد تمنع استخدام الفهرس.",
            "وفخ NOT IN: إن احتوت القائمة الفرعية NULL واحدًا انهارت النتيجة كلها. البديل الآمن NOT EXISTS كما سنرى في الربط ضدّي.",
          ],
          en: [
            "A customer without a city shows blank in reports; COALESCE displays 'not recorded' without changing data. But do not use COALESCE inside WHERE comparisons unthinkingly—it can block index use.",
            "And the NOT IN trap: one NULL in the subquery list collapses the whole result. The safe alternative is NOT EXISTS, as the anti-join lesson shows.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, COALESCE(city, 'not recorded') AS city\nFROM customers\nORDER BY name;",
          explanation: {
            ar: "عرض بديل آمن للمفقود دون المساس بالبيانات.",
            en: "Safe fallback display for missing values without touching data.",
          },
          expectedOutput: "Yusuf Nasser|not recorded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: NOT IN مع NULL تنهار",
            en: "Warning: NOT IN collapses with NULL",
          },
          body: {
            ar: "x NOT IN (1, NULL) مجهولة لكل x فلا صفوف. استخدم NOT EXISTS أو استبعد NULL صراحة.",
            en: "x NOT IN (1, NULL) is unknown for every x, so no rows. Use NOT EXISTS or exclude NULL explicitly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقيم OFFSET على بيانات حية",
          en: "Mistake: OFFSET pagination on live data",
        },
        body: {
          ar: "إدخال صف بين صفحتين يكرر أو يقفز صفًا؛ استخدم ترقيم المؤشر للتغذيات الحية.",
          en: "Inserting a row between pages repeats or skips one; use keyset pagination for live feeds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة NULL كصفر",
          en: "Mistake: treating NULL as zero",
        },
        body: {
          ar: "متوسط الأسعار يتجاهل NULL لا يعدّه صفرًا؛ الخلط يفسد التقارير بصمت.",
          en: "Average price ignores NULL rather than counting zero; mixing them silently corrupts reports.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز بلا مفتاح تعادل",
          en: "Mistake: sorting without a tiebreaker",
        },
        body: {
          ar: "المتعادلون يتبدلون بين التشغيلات فتتكسر الصفحات والاختبارات؛ أضف id أخيرًا.",
          en: "Ties swap between runs, breaking pages and tests; append id last.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: أحدث طلبين", en: "Exercise: two newest orders" },
        prompt: {
          ar: "اعرض أحدث طلبين بتاريخهما وحالتهما بترتيب حتمي، ثم اكتب نسخة ترقيم مؤشر للطلبات بعد id رقم 103 مرتبة بـid.",
          en: "List the two newest orders with date and status in deterministic order, then write a keyset version for orders after id 103 ordered by id.",
        },
        requirements: {
          ar: ["مفتاح تعادل في الفرز الأول.", "LIMIT في النسختين."],
          en: ["Tiebreaker key in the first sort.", "LIMIT in both versions."],
        },
        hint: {
          ar: "ORDER BY ordered_at DESC, id DESC LIMIT 2.",
          en: "ORDER BY ordered_at DESC, id DESC LIMIT 2.",
        },
        solution: {
          language: "sql",
          code: "SELECT id, status, ordered_at FROM orders\nORDER BY ordered_at DESC, id DESC LIMIT 2;\nSELECT id, status FROM orders\nWHERE id > 103 ORDER BY id LIMIT 10;",
          explanation: {
            ar: "الأحدث 106 ثم 105، ونسخة المؤشر تعيد 104 و105 و106 بثبات مهما أُدخل قبلها.",
            en: "Newest are 106 then 105; the cursor version returns 104, 105, 106 stably regardless of earlier inserts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مدن بلا تكرار مع بديل",
          en: "Exercise: distinct cities with fallback",
        },
        prompt: {
          ar: "اعرض المدن المميزة لعملائنا مع عرض «غير مسجلة» بدل الفراغ، مرتبة أبجديًا بحيث يأتي البديل أخيرًا إن أمكن بترتيب مخصص بسيط.",
          en: "List our customers' distinct cities showing 'not recorded' instead of blank, sorted alphabetically with the fallback last if a simple custom order allows.",
        },
        requirements: {
          ar: ["DISTINCT واحدة.", "COALESCE للعرض فقط."],
          en: ["One DISTINCT.", "COALESCE for display only."],
        },
        hint: {
          ar: "رتّب بـ(city IS NULL) أولًا ثم city.",
          en: "Order by (city IS NULL) first, then city.",
        },
        solution: {
          language: "sql",
          code: "SELECT DISTINCT COALESCE(city, 'not recorded') AS city\nFROM customers\nORDER BY (city IS NULL), city;",
          explanation: {
            ar: "ثلاث مدن فعلية ثم «غير مسجلة» أخيرًا، دون تغيير أي بيانات.",
            en: "Three real cities then 'not recorded' last, without changing any data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ORDER BY بمفتاح تعادل فريد ترتيب حتمي.",
      "LIMIT بلا فرز تعني أي صفوف.",
      "ترقيم المؤشر أثبت وأسرع من OFFSET العميق.",
      "NULL مجهول بمنطق ثلاثي؛ NOT IN معه تنهار.",
      "COALESCE للعرض وCOUNT بأنواعها لأسئلة مختلفة.",
    ],
    takeawaysEn: [
      "ORDER BY with a unique tiebreaker is deterministic.",
      "LIMIT without sorting means arbitrary rows.",
      "Keyset pagination is stabler and faster than deep OFFSET.",
      "NULL is unknown with three-valued logic; NOT IN collapses with it.",
      "COALESCE for display; COUNT variants answer different questions.",
    ],
    glossary: [
      {
        term: "Deterministic order",
        definition: {
          ar: "ترتيب ثابت لا يتبدل بين التشغيلات.",
          en: "Stable order that never swaps between runs.",
        },
      },
      {
        term: "Keyset pagination",
        definition: {
          ar: "ترقيم بمؤشر آخر قيمة مرئية بدل التخطي.",
          en: "Pagination by last-seen value instead of skipping.",
        },
      },
      {
        term: "Three-valued logic",
        definition: {
          ar: "منطق صحيح وخاطئ ومجهول بسبب NULL.",
          en: "True, false, and unknown logic due to NULL.",
        },
      },
      {
        term: "COALESCE",
        definition: {
          ar: "أول قيمة غير مفقودة من قائمة.",
          en: "First non-NULL value from a list.",
        },
      },
      {
        term: "DISTINCT",
        definition: {
          ar: "إزالة الصفوف المكررة كاملة من النتيجة.",
          en: "Removing fully duplicate rows from a result.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: deterministic top-N\nSELECT name, price, stock\nFROM products\nWHERE stock > 0\nORDER BY price DESC, id\nLIMIT 3;",
    quiz: [
      {
        questionAr:
          "صفحة ثالثة بـLIMIT 10 OFFSET 20 على بيانات تُدخل باستمرار. الخطر؟",
        questionEn:
          "Page three via LIMIT 10 OFFSET 20 on continuously inserted data. The risk?",
        optionsAr: [
          "تكرار أو قفز صفوف وبطء متزايد مع العمق",
          "حذف صفوف",
          "تغير المخطط",
          "لا خطر",
        ],
        optionsEn: [
          "Repeated or skipped rows and growing slowness with depth",
          "Rows get deleted",
          "Schema changes",
          "No risk",
        ],
        answer: 0,
        explanationAr:
          "OFFSET يقرأ ويتجاهل، والإدخال بين الصفحات يزيح النافذة؛ المؤشر أثبت.",
        explanationEn:
          "OFFSET reads and discards, and inserts between pages shift the window; a cursor is stabler.",
      },
      {
        questionAr: "SELECT COUNT(city) من خمسة عملاء أحدهم بلا مدينة يعيد؟",
        questionEn:
          "SELECT COUNT(city) over five customers, one without a city, returns?",
        optionsAr: ["3", "4", "NULL", "5"],
        optionsEn: ["3", "4", "NULL", "5"],
        answer: 1,
        explanationAr: "COUNT(عمود) تعد غير المفقود فقط: أربعة.",
        explanationEn: "COUNT(column) counts non-NULL only: four.",
      },
      {
        questionAr:
          "شرط id NOT IN (SELECT customer_id FROM orders) وعمود customer_id يحوي NULL واحدًا. النتيجة؟",
        questionEn:
          "Condition id NOT IN (SELECT customer_id FROM orders) where customer_id contains one NULL. Result?",
        optionsAr: [
          "خطأ نحوي",
          "العملاء بطلبات فقط",
          "لا صفوف أبدًا لأن المقارنة تصبح مجهولة",
          "كل العملاء بلا طلبات",
        ],
        optionsEn: [
          "Syntax error",
          "Only customers with orders",
          "No rows ever because the comparison becomes unknown",
          "All customers without orders",
        ],
        answer: 2,
        explanationAr: "فخ NOT IN الشهير؛ البديل الآمن NOT EXISTS.",
        explanationEn:
          "The famous NOT IN trap; the safe alternative is NOT EXISTS.",
      },
      {
        questionAr: "أي ترتيب حتمي لأغلى المنتجات عند تعادل السعر؟",
        questionEn:
          "Which ordering is deterministic for priciest products when prices tie?",
        optionsAr: [
          "ORDER BY price DESC",
          "بلا ORDER BY مع LIMIT",
          "ORDER BY 2",
          "ORDER BY price DESC, id",
        ],
        optionsEn: [
          "ORDER BY price DESC",
          "No ORDER BY with LIMIT",
          "ORDER BY 2",
          "ORDER BY price DESC, id",
        ],
        answer: 3,
        explanationAr: "مفتاح تعادل فريد أخير يثبّت ترتيب المتعادلين.",
        explanationEn: "A unique final tiebreaker fixes the order of ties.",
      },
    ],
  },
];
