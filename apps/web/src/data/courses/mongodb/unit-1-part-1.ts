import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "mongodb-nosql-install-first-document",
    titleAr:
      "ما MongoDB وNoSQL؟ التثبيت (Installation) وأول مستند (First Document)",
    titleEn: "What are MongoDB and NoSQL? Installation and your first document",
    summaryAr:
      "من الصفر تمامًا: تفهم قاعدة البيانات والمستند والمجموعة، تثبّت MongoDB أو تشغّله بحاوية أو سحابة، ثم تُدخل أول كتاب وتقرؤه بنفسك.",
    summaryEn:
      "From absolute zero: understand database, document, and collection, install MongoDB or run it in a container or the cloud, then insert and read your first book yourself.",
    duration: "90 دقيقة",
    source: "https://www.mongodb.com/docs/manual/installation/",
    prerequisitesAr: [
      "لا خلفية سابقة مطلوبة؛ يكفي فتح الطرفية (Terminal) ونسخ الأوامر.",
    ],
    prerequisitesEn: [
      "No prior background needed; just open a terminal and copy commands.",
    ],
    objectivesAr: [
      "شرح NoSQL والمستند والمجموعة وقاعدة البيانات بكلمات بسيطة.",
      "التمييز بين الخادم mongod والعميل mongosh وواجهة Compass.",
      "تشغيل MongoDB محليًا أو بحاوية Docker أو على Atlas.",
      "إدخال أول مستند بـinsertOne وقراءته بـfind.",
      "معرفة متى تناسب MongoDB ومتى تناسب قاعدة علائقية.",
    ],
    objectivesEn: [
      "Explain NoSQL, document, collection, and database in plain words.",
      "Distinguish the mongod server, mongosh client, and Compass GUI.",
      "Run MongoDB locally, in Docker, or on Atlas.",
      "Insert a first document with insertOne and read it with find.",
      "Know when MongoDB fits and when a relational database fits.",
    ],
    explanationAr: [
      "قاعدة البيانات (Database) مكان منظّم لحفظ البيانات واسترجاعها بسرعة وأمان. في MongoDB تُحفظ البيانات في مستندات (Documents): كل مستند يشبه بطاقة كاملة عن شيء واحد، مثل كتاب له عنوان وسعر ومؤلف، مكتوبة بصيغة قريبة من JSON تسمى BSON عند التخزين.",
      "المجموعة (Collection) مجموعة مستندات متشابهة الغرض، مثل مجموعة books للكتب، وقاعدة البيانات sanad_store تجمع مجموعات المتجر. لا يوجد جدول بأعمدة ثابتة؛ يمكن لكتاب أن يحمل حقل tags وآخر لا يحمله، لكننا سنلتزم بشكل واضح من البداية حتى تبقى البيانات نظيفة.",
      "NoSQL اسم عائلة قواعد لا تعتمد نموذج الجداول العلائقية وحده، وMongoDB من نوع قواعد المستندات (Document Databases). قوتها أن شكل المستند يشبه شكل البيانات في تطبيقك، وأنها تتوسع أفقيًا بتوزيع البيانات على خوادم كثيرة عند الحاجة.",
      "ثلاثة أسماء ستقابلك دائمًا: mongod هو الخادم الذي يحفظ البيانات، وmongosh هو عميل سطر الأوامر الذي تكتب فيه الأوامر، وCompass واجهة رسومية للتصفح. في هذا الكورس نستخدم mongosh أساسًا لأن كل خطوة فيه قابلة للنسخ والتكرار والتحقق.",
    ],
    explanationEn: [
      "A database is an organised place to store data and retrieve it quickly and safely. In MongoDB data lives in documents: each document is like a complete card about one thing, such as a book with title, price, and author, written in a JSON-like format stored as BSON.",
      "A collection groups documents of similar purpose, such as books, and the sanad_store database groups the store collections. There is no table with fixed columns; one book may carry a tags field and another may not, but we will keep a clear shape from the start so data stays clean.",
      "NoSQL names a family of databases that do not rely only on the relational table model, and MongoDB is a document database. Its strength is that a document resembles the data shape in your application, and it scales horizontally by spreading data across many servers when needed.",
      "Three names will recur: mongod is the server storing data, mongosh is the command-line client where you type commands, and Compass is a graphical browser. This course uses mongosh mainly because every step is copyable, repeatable, and verifiable.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول كتاب",
          en: "Start here: an easy example first — your first book",
        },
        paragraphs: {
          ar: [
            "بعد تشغيل الخادم والاتصال بـmongosh، جرّب هذا المثال الصغير كاملًا قبل أي نظرية إضافية. غيّر السعر مرة ولاحظ الفرق.",
          ],
          en: [
            "After starting the server and connecting with mongosh, try this small complete example before more theory. Change the price once and notice the difference.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'use sanad_store\ndb.books.insertOne({ _id: "book-1", title: "MongoDB Basics", price: 49 })\ndb.books.find()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) use sanad_store يختار قاعدة اسمها sanad_store وينشئها عند أول كتابة. (2) db.books يعني مجموعة books داخل القاعدة الحالية، وinsertOne يُدخل مستندًا واحدًا بين القوسين {}، و_id هو هوية المستند الفريدة، وtitle وprice حقلان بقيمتهما. (3) find() بلا شرط يقرأ كل المستندات ويعرضها.",
            en: "Line by line: (1) use sanad_store selects a database named sanad_store, created on first write. (2) db.books means the books collection in the current database, insertOne inserts one document inside {}, _id is the unique identity, and title and price are fields with values. (3) find() with no filter reads and shows every document.",
          },
          expectedOutput:
            "[ { _id: 'book-1', title: 'MongoDB Basics', price: 49 } ]",
        },
        table: {
          title: {
            ar: "قرار: MongoDB أم قاعدة علائقية أم الاثنتان؟",
            en: "Decision: MongoDB, relational, or both?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج منتجات بخصائص مختلفة لكل نوع",
                "MongoDB",
                "مستند مرن لكل منتج مع فهارس وبحث",
              ],
              cellsEn: [
                "Product catalog with different attributes per type",
                "MongoDB",
                "Flexible document per product with indexes and search",
              ],
            },
            {
              cellsAr: [
                "محاسبة بقيود صارمة وربط معقد دائم",
                "علائقية مثل PostgreSQL",
                "قيود ومعاملات وربط ناضج",
              ],
              cellsEn: [
                "Accounting with strict constraints and constant complex joins",
                "Relational such as PostgreSQL",
                "Mature constraints, transactions, joins",
              ],
            },
            {
              cellsAr: [
                "محتوى وتطبيق سريع التغير مع توسع أفقي",
                "MongoDB",
                "شكل يشبه التطبيق وتجزئة Sharding",
              ],
              cellsEn: [
                "Fast-changing content/app with horizontal scale",
                "MongoDB",
                "App-shaped documents and sharding",
              ],
            },
            {
              cellsAr: [
                "متجر كامل: طلبات ومدفوعات وكتالوج",
                "قد تجمع الاثنتين",
                "كل قاعدة لما تتقنه مع حدود واضحة",
              ],
              cellsEn: [
                "Full store: orders, payments, catalog",
                "Possibly both",
                "Each database for its strength, clear boundaries",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نجاحك الأول هو الأساس",
            en: "Tip: your first success is the foundation",
          },
          body: {
            ar: "إذا رأيت الكتاب في النتيجة فقد عمل الخادم والعميل والإدخال والقراءة معًا؛ كل درس بعد ذلك يبني على هذه الحلقة.",
            en: "If you see the book in the result, server, client, insert, and read all worked together; every later lesson builds on this loop.",
          },
        },
      },
      {
        title: {
          ar: "التثبيت والتشغيل: ثلاث طرق آمنة",
          en: "Installation and running: three safe ways",
        },
        paragraphs: {
          ar: [
            "الطريقة الأولى تثبيت رسمي من موقع MongoDB لنظامك مع mongosh وCompass. الثانية حاوية Docker بصورة رسمية وإصدار مثبت ومنفذ محلي فقط وحجم دائم. الثالثة Atlas السحابية بمجموعة مجانية للتجربة، وتحتاج حسابًا وقائمة سماح للشبكة وكلمة مرور قوية.",
            "في التطوير اربط المنفذ 27017 بجهازك فقط 127.0.0.1، ولا تنشر خادمًا بلا مصادقة على الإنترنت أبدًا. كلمة المرور تأتي من متغير بيئة أو مدير أسرار، لا من الشيفرة ولا من Git.",
          ],
          en: [
            "First, an official install from the MongoDB site for your system, with mongosh and Compass. Second, a Docker container with the official image, a pinned version, localhost-only port, and a persistent volume. Third, cloud Atlas with a free cluster for learning, needing an account, a network allowlist, and a strong password.",
            "In development bind port 27017 to your machine only, 127.0.0.1, and never publish an unauthenticated server on the internet. Passwords come from an environment variable or secret manager, never code or Git.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker run -d --name sanad-mongo -p 127.0.0.1:27017:27017 -v sanad-mongo-data:/data/db mongo:8\ndocker exec -it sanad-mongo mongosh --quiet --eval 'db.runCommand({ ping: 1 })'",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) docker run يشغّل حاوية، -d في الخلفية، --name اسمها، -p يربط منفذ جهازك المحلي فقط بمنفذ MongoDB، -v حجم دائم حتى لا تضيع البيانات، وmongo:8 صورة رسمية بإصدار رئيسي مثبت. (2) docker exec يدخل الحاوية ويشغّل mongosh، وping يسأل الخادم: هل أنت حي؟",
            en: "Line by line: (1) docker run starts a container, -d in background, --name names it, -p binds only your local port to MongoDB, -v is a persistent volume so data survives, and mongo:8 is the official image with pinned major version. (2) docker exec enters the container and runs mongosh, and ping asks the server: are you alive?",
          },
          expectedOutput: "{ ok: 1 }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا خادم مفتوح بلا كلمة مرور",
            en: "Security: no open server without a password",
          },
          body: {
            ar: "أشهر حوادث MongoDB خوادم منشورة على الإنترنت بلا مصادقة؛ الربط المحلي في التطوير والمصادقة وTLS في الإنتاج قواعد لا تُكسر.",
            en: "The most famous MongoDB incidents are servers published online without authentication; localhost binding in development and authentication plus TLS in production are unbreakable rules.",
          },
        },
      },
      {
        title: {
          ar: "جولة فحص كالمشغّل",
          en: "Inspecting like an operator",
        },
        paragraphs: {
          ar: [
            "بعد الاتصال اسأل دائمًا: ما القواعد؟ ما المجموعات؟ كم مستندًا؟ هذه الأسئلة الثلاثة بداية كل تشخيص. show dbs يعرض القواعد، وshow collections مجموعات القاعدة الحالية، وcountDocuments يعدّ المستندات.",
            "لاحظ أن القاعدة والمجموعة تظهران بعد أول إدخال فعلي؛ الاختيار وحده بـuse لا يكتب شيئًا على القرص.",
          ],
          en: [
            "After connecting always ask: which databases? which collections? how many documents? These three questions start every diagnosis. show dbs lists databases, show collections lists current collections, and countDocuments counts documents.",
            "Notice database and collection appear after the first real insert; selecting with use alone writes nothing to disk.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "show dbs\nuse sanad_store\nshow collections\ndb.books.countDocuments()",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) show dbs يعرض القواعد الموجودة وأحجامها. (2) use sanad_store يبدّل القاعدة الحالية. (3) show collections يعرض مجموعاتها وسترى books. (4) countDocuments() يعدّ مستندات books ويعيد رقمًا واحدًا.",
            en: "Line by line: (1) show dbs lists existing databases and sizes. (2) use sanad_store switches the current database. (3) show collections lists its collections and you will see books. (4) countDocuments() counts books documents and returns one number.",
          },
          expectedOutput: "1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Compass للعين وmongosh للحقيقة",
            en: "Note: Compass for the eye, mongosh for truth",
          },
          body: {
            ar: "Compass ممتاز لتصفح المستندات وبناء الاستعلامات بصريًا، لكن سجّل كل خطوة مهمة كأمر mongosh قابل للإعادة.",
            en: "Compass is great for browsing documents and building queries visually, but record every important step as a repeatable mongosh command.",
          },
        },
      },
      {
        title: {
          ar: "متى تختار MongoDB ومتى ترفضها؟ قرار قبل التثبيت",
          en: "When to choose MongoDB and when to refuse it: a decision before installing",
        },
        paragraphs: {
          ar: [
            "MongoDB قاعدة مستندات: كل سجل مستند JSON-like بحقول قد تختلف من مستند لآخر، بلا مخطط صارم مفروض افتراضيًا. تناسب كتالوج منتجات بخصائص متنوعة، ومحتوى، وبيانات تتطور بسرعة، وتوسعًا أفقيًا لاحقًا. وتضعف أمام علاقات معقدة متشابكة وتقارير ربط كثيرة ومعاملات مالية صارمة عبر جداول كثيرة، حيث قاعدة علائقية أنضج. القرار ليس موضة؛ اسأل عن شكل بياناتك واستعلاماتك واتساقك المطلوب قبل أي تثبيت، لأن هجرة قاعدة بعد الإنتاج مشروع مؤلم.",
            "وعمليًا ابدأ بحاوية Docker محلية أو Atlas مجاني للتعلم، وأنشئ قاعدة متجر ومجموعة كتب وأدخل مستندًا واحدًا واقرأه. لاحظ أن القاعدة والمجموعة تنشآن ضمنيًا عند أول إدخال، وأن كل مستند يحصل على _id فريد تلقائيًا. جرّب إدخال كتاب ثانٍ بحقل إضافي كخصم؛ لن يعترض النظام، وهذه المرونة قوة وخطر معًا: بلا تحقق مخطط لاحق تتحول المرونة إلى فوضى حقول. لهذا درس التحقق من المخطط في هذا الكورس ليس اختياريًا.",
          ],
          en: [
            "MongoDB is a document database: each record is a JSON-like document whose fields may differ from document to document, with no strict schema imposed by default. It suits product catalogs with varied attributes, content, fast-evolving data, and later horizontal scaling. It weakens before complex interwoven relations, many join reports, and strict financial transactions across many tables, where a relational database is more mature. The decision is not fashion; ask about your data shape, queries, and required consistency before any installation, because migrating a database after production is a painful project.",
            "Practically, start with a local Docker container or free Atlas for learning, create a store database and books collection, insert one document and read it. Notice database and collection are created implicitly at first insert, and every document gets a unique _id automatically. Try inserting a second book with an extra field like discount; the system will not object, and this flexibility is power and danger together: without later schema validation, flexibility becomes field chaos. That is why this course's schema validation lesson is not optional.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\nuse store\ndb.books.insertOne({ title: \"Clean Code\", author: \"Martin\", price: 120 })\ndb.books.insertOne({ title: \"Refactoring\", author: \"Fowler\", price: 140, discount: 0.1 })\ndb.books.find({}, { title: 1, price: 1, _id: 0 })",
          explanation: {
            ar: "إدخال مستندين بحقول مختلفة ينجح بلا مخطط مسبق، والقراءة بإسقاط تعيد العنوان والسعر فقط، فيظهر جوهر مرونة المستندات.",
            en: "Inserting two documents with different fields succeeds with no prior schema, and reading with projection returns title and price only, showing document flexibility's essence.",
          },
          expectedOutput: "{ acknowledged: true, insertedId: ObjectId('...') }\n[ { title: 'Clean Code', price: 120 },\n  { title: 'Refactoring', price: 140 } ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الظن أن بلا مخطط يعني بلا تصميم",
          en: "Mistake: thinking schemaless means designless",
        },
        body: {
          ar: "المرونة تسمح بالتغير، لكن شكلًا واضحًا واتفاق أسماء وتحققًا لاحقًا شرط لبيانات نظيفة.",
          en: "Flexibility allows change, but a clear shape, naming agreement, and later validation are required for clean data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية بلا حجم دائم",
          en: "Mistake: container with no persistent volume",
        },
        body: {
          ar: "حذف الحاوية يمسح بياناتك؛ الحجم الدائم شرط لا رفاهية.",
          en: "Removing the container erases your data; a persistent volume is a requirement.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نشر 27017 على الإنترنت بلا مصادقة",
          en: "Mistake: publishing 27017 online without authentication",
        },
        body: {
          ar: "المسح الآلي سيجد الخادم؛ اربطه محليًا وفعّل المصادقة قبل أي نشر.",
          en: "Automated scanning will find the server; bind locally and enable authentication before any exposure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شغّل وافحص",
          en: "Exercise: run and inspect",
        },
        prompt: {
          ar: "شغّل MongoDB بإحدى الطرق الثلاث، واتصل بـmongosh، واعرض القواعد والمجموعات وعدد كتب sanad_store.",
          en: "Run MongoDB one of the three ways, connect with mongosh, and show databases, collections, and the sanad_store book count.",
        },
        requirements: {
          ar: [
            "منفذ محلي أو Atlas بقائمة سماح.",
            "حفظ الأوامر في ملف inspect.js.",
          ],
          en: [
            "Local port or Atlas allowlist.",
            "Save commands in inspect.js.",
          ],
        },
        hint: {
          ar: "ابدأ بـping ثم show dbs.",
          en: "Start with ping then show dbs.",
        },
        solution: {
          language: "javascript",
          code: "db.runCommand({ ping: 1 })\nshow dbs\nuse sanad_store\nshow collections\ndb.books.countDocuments()",
          explanation: {
            ar: "ping يثبت حياة الخادم، ثم القواعد والمجموعات والعدد في جلسة واحدة قابلة للحفظ.",
            en: "Ping proves the server is alive, then databases, collections, and count in one saveable session.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كتابك الثاني",
          en: "Exercise: your second book",
        },
        prompt: {
          ar: "أدخل كتابًا ثانيًا بهوية book-2 وعنوان من اختيارك وسعر، ثم اقرأ كل الكتب وعدّها.",
          en: "Insert a second book with _id book-2, a title you choose, and a price, then read and count all books.",
        },
        requirements: {
          ar: ["هوية فريدة لا تكرر book-1.", "التحقق بالقراءة والعد معًا."],
          en: [
            "Unique identity, not repeating book-1.",
            "Verify by reading and counting.",
          ],
        },
        hint: {
          ar: "انسخ مثال الدرس وغيّر القيم.",
          en: "Copy the lesson example and change values.",
        },
        solution: {
          language: "javascript",
          code: 'use sanad_store\ndb.books.insertOne({ _id: "book-2", title: "Node APIs", price: 59 })\ndb.books.find()\ndb.books.countDocuments()',
          explanation: {
            ar: "إدخال واحد ثم قراءة وعدّ؛ النتيجة المتوقعة كتابان والعدد 2.",
            en: "One insert then read and count; expected result is two books and count 2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المستند بطاقة كاملة، والمجموعة كتب متشابهة، والقاعدة تجمع المجموعات.",
      "mongod خادم وmongosh عميل أوامر وCompass واجهة رسومية.",
      "ابدأ محليًا بمنفذ محلي وحجم دائم أو Atlas بقائمة سماح.",
      "insertOne يُدخل وfind يقرأ؛ هذه حلقة كل درس.",
      "المرونة لا تعني غياب التصميم؛ شكل واضح من أول مستند.",
    ],
    takeawaysEn: [
      "A document is a complete card, a collection similar books, a database groups collections.",
      "mongod is the server, mongosh the command client, Compass the GUI.",
      "Start locally with localhost port and persistent volume, or Atlas with an allowlist.",
      "insertOne writes and find reads; this is every lesson's loop.",
      "Flexibility is not designlessness; keep a clear shape from the first document.",
    ],
    glossary: [
      {
        term: "Document",
        definition: {
          ar: "مستند: بطاقة بيانات كاملة عن شيء واحد.",
          en: "A complete data card about one thing.",
        },
      },
      {
        term: "Collection",
        definition: {
          ar: "مجموعة: مستندات متشابهة الغرض.",
          en: "Documents of similar purpose.",
        },
      },
      {
        term: "NoSQL",
        definition: {
          ar: "عائلة قواعد لا تعتمد الجداول العلائقية وحدها.",
          en: "Database family not relying only on relational tables.",
        },
      },
      {
        term: "mongosh",
        definition: {
          ar: "عميل سطر الأوامر الرسمي لـMongoDB.",
          en: "The official MongoDB command-line client.",
        },
      },
      {
        term: "BSON",
        definition: {
          ar: "الصيغة الثنائية التي تُخزّن بها المستندات.",
          en: "Binary format in which documents are stored.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: first document\nuse sanad_store\ndb.books.insertOne({ _id: "book-1", title: "MongoDB Basics", price: 49 })\ndb.books.find()',
    quiz: [
      {
        questionAr:
          "منتجات لكل نوع خصائص مختلفة وتتغير أسبوعيًا. لماذا قد تناسب MongoDB؟",
        questionEn:
          "Products have different attributes per type changing weekly. Why might MongoDB fit?",
        optionsAr: [
          "مستند مرن لكل منتج مع فهارس",
          "لأنها بلا أي تصميم",
          "لأنها تلغي الحاجة للنسخ الاحتياطي",
          "لأنها أسرع دائمًا من كل قاعدة",
        ],
        optionsEn: [
          "A flexible document per product with indexes",
          "Because it needs no design",
          "Because it removes backups",
          "Because it is always fastest",
        ],
        answer: 0,
        explanationAr: "المرونة مع تصميم وفهارس هي القيمة، لا غياب التصميم.",
        explanationEn:
          "Flexibility with design and indexes is the value, not designlessness.",
      },
      {
        questionAr: "أمر ping أعاد { ok: 1 }. ماذا أثبت؟",
        questionEn: "Ping returned { ok: 1 }. What did it prove?",
        optionsAr: [
          "البيانات منسوخة احتياطيًا",
          "الخادم حي ويستجيب للعميل",
          "المصادقة مفعّلة",
          "كل الفهارس سليمة",
        ],
        optionsEn: [
          "Data is backed up",
          "The server is alive and responding",
          "Authentication is enabled",
          "All indexes are healthy",
        ],
        answer: 1,
        explanationAr:
          "ping فحص حياة فقط؛ النسخ والمصادقة والفهارس تُفحص منفصلة.",
        explanationEn:
          "Ping is only a liveness check; backup, auth, and indexes are checked separately.",
      },
      {
        questionAr: "حاوية MongoDB بلا حجم دائم حُذفت. النتيجة؟",
        questionEn:
          "A MongoDB container with no persistent volume was removed. Result?",
        optionsAr: [
          "تبقى في الصورة",
          "تنتقل إلى Atlas تلقائيًا",
          "تضيع البيانات مع الحاوية",
          "تتحول إلى ملف JSON",
        ],
        optionsEn: [
          "It stays in the image",
          "It moves to Atlas automatically",
          "Data is lost with the container",
          "It becomes a JSON file",
        ],
        answer: 2,
        explanationAr: "الحجم الدائم هو ما يفصل عمر البيانات عن عمر الحاوية.",
        explanationEn:
          "A persistent volume separates data lifetime from container lifetime.",
      },
      {
        questionAr: "ما الفرق بين mongod وmongosh؟",
        questionEn: "What is the difference between mongod and mongosh?",
        optionsAr: [
          "كلاهما واجهة رسومية",
          "mongosh خادم وmongod عميل",
          "لا فرق إلا الاسم",
          "mongod خادم يحفظ وmongosh عميل يكتب الأوامر",
        ],
        optionsEn: [
          "Both are GUIs",
          "mongosh is server, mongod client",
          "Only the name differs",
          "mongod stores, mongosh is the command client",
        ],
        answer: 3,
        explanationAr: "الخادم يحفظ ويخدم، والعميل يرسل الأوامر ويعرض النتائج.",
        explanationEn:
          "The server stores and serves; the client sends commands and shows results.",
      },
    ],
  },
  {
    slug: "documents-bson-types-objectid",
    titleAr: "المستندات وأنواع BSON (BSON Types) والهوية ObjectId",
    titleEn: "Documents, BSON types, and ObjectId identity",
    summaryAr:
      "تتعرف أنواع القيم داخل المستند: نص ورقم وتاريخ ومصفوفة ومستند مضمّن، ومعنى _id وObjectId وDecimal128 للمال.",
    summaryEn:
      "Learn value types inside a document: string, number, date, array, embedded document, plus _id, ObjectId, and Decimal128 for money.",
    duration: "85 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/document/",
    prerequisitesAr: ["إتمام الدرس الأول وإدخال كتاب واحد على الأقل."],
    prerequisitesEn: ["Finish lesson 1 and insert at least one book."],
    objectivesAr: [
      "تمييز أنواع BSON الأساسية واختيار النوع الصحيح.",
      "فهم _id الفريد وObjectId وبنيته.",
      "تضمين مصفوفة ومستند فرعي داخل مستند.",
      "حفظ المال بـDecimal128 والوقت بـDate.",
      "معرفة حدود حجم المستند 16MB.",
    ],
    objectivesEn: [
      "Distinguish core BSON types and choose correctly.",
      "Understand unique _id and ObjectId structure.",
      "Embed an array and subdocument inside a document.",
      "Store money as Decimal128 and time as Date.",
      "Know the 16MB document size limit.",
    ],
    explanationAr: [
      "الحقل (Field) اسم وقيمة، مثل price: 49. القيمة قد تكون نصًا أو رقمًا أو قيمة منطقية true/false أو تاريخًا أو مصفوفة [ ] أو مستندًا مضمّنًا { } داخل المستند. النوع الصحيح مهم: السعر رقم لا نص، حتى تعمل المقارنة والترتيب والحساب.",
      "كل مستند له _id فريد داخل مجموعته؛ إن لم تكتبه يولّد MongoDB قيمة ObjectId من 12 بايت تحمل وقت الإنشاء تقريبًا. هوياتنا التعليمية book-1 نصية لتكون النتائج ثابتة، وفي الإنتاج ObjectId أو UUID خيار شائع.",
      "المال لا يُحفظ برقم عشري عائم double لأنه يقرب الكسور؛ Decimal128 يحفظ العشرية بدقة. والوقت يُحفظ Date بلحظة UTC ويُعرض بمنطقة القارئ، لا نصًا يصعب ترتيبه.",
      "المستند المضّمن ممتاز لما يُقرأ معًا دائمًا مثل أبعاد كتاب أو بنود طلب صغيرة. لكن حد المستند 16MB، والمصفوفة التي تنمو بلا نهاية تصميم خطر سنعالجه في النمذجة.",
    ],
    explanationEn: [
      "A field is a name and value, such as price: 49. A value may be string, number, boolean, date, array [ ], or an embedded document { } inside the document. Correct type matters: price is a number, not text, so comparison, sorting, and maths work.",
      "Every document has a unique _id in its collection; if omitted MongoDB generates an ObjectId of 12 bytes carrying approximate creation time. Our teaching ids book-1 are strings for stable output; in production ObjectId or UUID is common.",
      "Money is not stored as floating double because it approximates fractions; Decimal128 stores decimals exactly. Time is stored as a Date instant in UTC and displayed in the reader zone, not as hard-to-sort text.",
      "Embedded documents suit data always read together, such as book dimensions or small order lines. But documents cap at 16MB, and an endlessly growing array is a risky design handled in modeling.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — كتاب غني بالأنواع",
          en: "Start here: easy example first — a book rich in types",
        },
        paragraphs: {
          ar: ["أدخل كتابًا فيه نص ورقم ومصفوفة ومستند مضمّن، ثم اقرأه."],
          en: [
            "Insert a book with string, number, array, and embedded document, then read it.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.insertOne({\n  _id: "book-3", title: "Python Data", price: 39, inStock: true,\n  tags: ["python", "data"],\n  publisher: { name: "Sanad Press", city: "Cairo" }\n})\ndb.books.findOne({ _id: "book-3" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) insertOne يبدأ مستندًا جديدًا. (2) _id هوية، title نص، price رقم، inStock قيمة منطقية. (3) tags مصفوفة نصين بين [ ]. (4) publisher مستند مضمّن بين {} فيه name وcity. (5) إغلاق المستند والأمر. (6) findOne يقرأ مستندًا واحدًا بهويته.",
            en: "Line by line: (1) insertOne starts a new document. (2) _id identity, title string, price number, inStock boolean. (3) tags is an array of two strings in [ ]. (4) publisher is an embedded document in {} with name and city. (5) Close document and command. (6) findOne reads one document by identity.",
          },
          expectedOutput:
            "{ _id: 'book-3', title: 'Python Data', price: 39, inStock: true, tags: [ 'python', 'data' ], publisher: { name: 'Sanad Press', city: 'Cairo' } }",
        },
        table: {
          title: {
            ar: "قرار: أي نوع لهذه القيمة؟",
            en: "Decision: which type for this value?",
          },
          headers: {
            ar: ["القيمة", "النوع", "لماذا"],
            en: ["Value", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سعر وفواتير",
                "Decimal128",
                "عشرية دقيقة بلا تقريب عائم",
              ],
              cellsEn: [
                "Price and invoices",
                "Decimal128",
                "Exact decimal, no float rounding",
              ],
            },
            {
              cellsAr: [
                "لحظة إنشاء طلب",
                "Date UTC",
                "ترتيب ومقارنة ومناطق زمنية",
              ],
              cellsEn: [
                "Order creation instant",
                "Date UTC",
                "Sorting, comparison, time zones",
              ],
            },
            {
              cellsAr: [
                "وسوم كتاب قليلة",
                "مصفوفة نصوص",
                "تُقرأ مع الكتاب وتُفهرس",
              ],
              cellsEn: [
                "Few book tags",
                "Array of strings",
                "Read with book, indexable",
              ],
            },
            {
              cellsAr: [
                "تعليقات تنمو بلا حد",
                "مجموعة منفصلة",
                "تجنب مستندًا متضخمًا وحد 16MB",
              ],
              cellsEn: [
                "Endlessly growing comments",
                "Separate collection",
                "Avoid bloated document and 16MB cap",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة ولاحظ",
            en: "Tip: change a value and observe",
          },
          body: {
            ar: "اجعل inStock false أو أضف وسمًا ثالثًا في نسخة تجريبية لترى أن الشكل يتبع بياناتك.",
            en: "Set inStock false or add a third tag in a trial copy to see shape follows your data.",
          },
        },
      },
      {
        title: {
          ar: "ObjectId والتاريخ والمال الدقيق",
          en: "ObjectId, dates, and exact money",
        },
        paragraphs: {
          ar: [
            "ObjectId() بلا وسيط يولّد هوية جديدة، وgetTimestamp() يستخرج وقتها التقريبي. NumberDecimal يحفظ مبلغًا عشريًا دقيقًا، وnew Date() لحظة الآن.",
          ],
          en: [
            "ObjectId() with no argument generates a new identity, getTimestamp() extracts its approximate time. NumberDecimal stores an exact decimal amount, new Date() is now.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const id = ObjectId()\nid.getTimestamp() instanceof Date\ndb.books.insertOne({ _id: "book-4", title: "Exact Money", price: NumberDecimal("49.90"), createdAt: new Date("2026-12-28T10:00:00Z") })\ndb.books.findOne({ _id: "book-4" }, { price: 1, createdAt: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ObjectId() يولّد هوية ويحفظها في id. (2) getTimestamp يعيد تاريخًا، وinstanceof Date يتحقق أنه تاريخ فيعيد true. (3) إدخال كتاب بسعر Decimal128 من نص 49.90 وتاريخ UTC صريح. (4) قراءة الحقلين فقط؛ الإسقاط ندرسه لاحقًا.",
            en: "Line by line: (1) ObjectId() generates an identity stored in id. (2) getTimestamp returns a date, instanceof Date checks it, returning true. (3) Insert a book with Decimal128 price from text 49.90 and explicit UTC date. (4) Read only two fields; projection comes later.",
          },
          expectedOutput:
            "{ _id: 'book-4', price: Decimal128('49.90'), createdAt: ISODate('2026-12-28T10:00:00.000Z') }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا مال في double",
            en: "Warning: no money in double",
          },
          body: {
            ar: "0.1 + 0.2 في العائم لا يساوي 0.3 تمامًا؛ الفواتير تحتاج Decimal128 أو أصغر وحدة عملة عددًا صحيحًا.",
            en: "0.1 + 0.2 in floating point is not exactly 0.3; invoices need Decimal128 or integer minor currency units.",
          },
        },
      },
      {
        title: {
          ar: "فحص الأنواع بـ$type",
          en: "Checking types with $type",
        },
        paragraphs: {
          ar: [
            "عامل $type يسأل: ما نوع هذا الحقل؟ مفيد لتدقيق بيانات قديمة دخلت بأنواع مختلطة مثل سعر نصي وسعر رقمي.",
          ],
          en: [
            "The $type operator asks: what type is this field? Useful to audit old data entered with mixed types, such as text and numeric prices.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.countDocuments({ price: { $type: "number" } })\ndb.books.countDocuments({ tags: { $type: "array" } })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) عدّ الكتب التي price فيها رقم بأي نوع رقمي. (2) عدّ الكتب التي tags فيها مصفوفة. الرقمان يخبرانك إن كانت الأنواع متسقة.",
            en: "Line by line: (1) Count books whose price is any numeric type. (2) Count books whose tags is an array. The two numbers tell you whether types are consistent.",
          },
          expectedOutput: "3\n1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: null وغياب الحقل مختلفان",
            en: "Note: null and missing differ",
          },
          body: {
            ar: "حقل قيمته null موجود وفارغ قصدًا، وحقل غائب غير موجود أصلًا؛ الاستعلام والتحقق يميزان بينهما.",
            en: "A null field exists and is intentionally empty; a missing field does not exist; queries and validation distinguish them.",
          },
        },
      },
      {
        title: {
          ar: "أنواع تخدعك: رقم كنص وتاريخ كنص ومال كعشري",
          en: "Types that deceive you: number as text, date as text, money as float",
        },
        paragraphs: {
          ar: [
            "BSON أنواع غنية: نص وعدد صحيح وعشري وعشري دقيق Decimal128 وتاريخ وObjectId ومصفوفة ومستند مضمّن. الخداع الشائع إدخال السعر نصًا \"120\" فيفشل مقارنته رقميًا وفرزه، والتاريخ نصًا فيفرز أبجديًا لا زمنيًا، والمال عشريًا ثنائيًا فيتراكم خطأ تقريب. في الكود فحص $type يكشف نوع كل حقل؛ اجعله عادة عند استلام بيانات من مصدر خارجي، لأن مستندات مرنة بلا انضباط أنواع تتحول لمفاجآت استعلام صامتة.",
            "وObjectId اثنا عشر بايتًا تحمل طابعًا زمنيًا في أولها، فيفرز تقريبًا بزمن الإنشاء ويغني غالبًا عن حقل تاريخ إنشاء منفصل، لكنه ليس سرًا أمنيًا ولا يُعتمد عليه وحده لترتيب دقيق عبر أجهزة. والمال بـDecimal128 أو بأصغر وحدة عددًا صحيحًا كهللات، لا float. وقاعدة عملية: نوع واحد لكل حقل في كل المستندات، يفرضه تحقق مخطط، وإلا صار كل استعلام تفاوضًا مع استثناءات.",
          ],
          en: [
            "BSON has rich types: text, integer, double, exact Decimal128, date, ObjectId, array, and embedded document. Common deception is inserting price as text '120' so numeric comparison and sorting fail, date as text sorting alphabetically not chronologically, and money as binary float accumulating rounding error. In the code, $type inspection reveals each field's type; make it a habit when receiving data from an external source, because flexible documents without type discipline become silent query surprises.",
            "ObjectId is twelve bytes carrying a timestamp in its first part, sorting roughly by creation time and often removing the need for a separate created-at field, but it is not a security secret and is not relied on alone for precise ordering across machines. Money uses Decimal128 or smallest-unit integers like halalas, not float. Practical rule: one type per field across all documents, enforced by schema validation, or every query becomes negotiation with exceptions.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\ndb.books.insertMany([\n  { title: \"A\", price: 120 },\n  { title: \"B\", price: \"90\" }   // text by mistake\n])\ndb.books.find({ price: { $type: \"string\" } }, { title: 1, price: 1 })\ndb.books.find({ price: { $gt: 100 } }, { title: 1 })",
          explanation: {
            ar: "فحص $type يصيد السعر النصي، ومقارنة أكبر من مئة لا تعيد الكتاب النصي رغم أن تسعين أصغر، لأن الأنواع لا تقارن عبر الحدود كما تتوقع.",
            en: "$type inspection catches the text price, and greater-than-a-hundred comparison does not return the text book although ninety is smaller, because types do not compare across boundaries as you expect.",
          },
          expectedOutput: "[ { _id: ObjectId('...'), title: 'B', price: '90' } ]\n[ { _id: ObjectId('...'), title: 'A' } ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام كنصوص",
          en: "Mistake: numbers as strings",
        },
        body: {
          ar: "price: '49' لا يجمع ولا يرتب كرقم؛ حوّل عند الإدخال وتحقق بـ$type.",
          en: "price: '49' does not sum or sort as a number; convert on insert and audit with $type.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرار _id",
          en: "Mistake: duplicate _id",
        },
        body: {
          ar: "الهوية فريدة في المجموعة؛ التكرار خطأ duplicate key لا كتابة فوق القديم.",
          en: "Identity is unique per collection; duplication is a duplicate key error, not overwrite.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة بلا نهاية",
          en: "Mistake: endless array",
        },
        body: {
          ar: "كل تعليق داخل مستند واحد يكبره ويبطئه حتى حد 16MB؛ افصل ما ينمو.",
          en: "Every comment in one document grows and slows it toward 16MB; separate what grows.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كتاب بأنواع كاملة",
          en: "Exercise: fully typed book",
        },
        prompt: {
          ar: "أدخل book-5 فيه تاريخ ومصفوفة ومستند مضمّن وسعر Decimal128 ثم اقرأه.",
          en: "Insert book-5 with date, array, embedded document, Decimal128 price, then read it.",
        },
        requirements: {
          ar: ["هوية فريدة.", "سعر من نص عشري."],
          en: ["Unique identity.", "Price from decimal text."],
        },
        hint: {
          ar: "انسخ مثال القسم الثاني وغيّر القيم.",
          en: "Copy section two and change values.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.insertOne({ _id: "book-5", title: "Typed Data", price: NumberDecimal("29.50"), tags: ["types"], meta: { pages: 180 }, createdAt: new Date("2026-12-28T11:00:00Z") })\ndb.books.findOne({ _id: "book-5" })',
          explanation: {
            ar: "مستند واحد يجمع الأنواع الأساسية ويُقرأ بهويته.",
            en: "One document combining core types, read by identity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق أنواع",
          en: "Exercise: type audit",
        },
        prompt: {
          ar: "عدّ الكتب ذات السعر الرقمي وذات الوسوم المصفوفة وقارن بالعدد الكلي.",
          en: "Count books with numeric price and array tags, compare with total.",
        },
        requirements: {
          ar: ["ثلاثة أعداد."],
          en: ["Three counts."],
        },
        hint: {
          ar: "استخدم $type وcountDocuments.",
          en: "Use $type and countDocuments.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.countDocuments()\ndb.books.countDocuments({ price: { $type: "number" } })\ndb.books.countDocuments({ tags: { $type: "array" } })',
          explanation: {
            ar: "فجوة بين الكلي والرقمي تعني أسعارًا نصية تحتاج إصلاحًا.",
            en: "A gap between total and numeric means text prices needing repair.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النوع الصحيح شرط للمقارنة والحساب والترتيب.",
      "_id فريد وObjectId هوية مولّدة تحمل وقتًا تقريبيًا.",
      "المصفوفة والمستند المضمّن لما يُقرأ معًا.",
      "المال Decimal128 والوقت Date UTC.",
      "حد المستند 16MB؛ افصل ما ينمو بلا نهاية.",
    ],
    takeawaysEn: [
      "Correct type is required for comparison, maths, sorting.",
      "_id is unique; ObjectId is a generated identity with approximate time.",
      "Arrays and embedded documents for data read together.",
      "Money Decimal128, time Date UTC.",
      "16MB document cap; separate endless growth.",
    ],
    glossary: [
      {
        term: "Field",
        definition: {
          ar: "حقل: اسم وقيمة داخل مستند.",
          en: "Name and value inside a document.",
        },
      },
      {
        term: "ObjectId",
        definition: {
          ar: "هوية 12 بايت مولّدة تحمل وقتًا تقريبيًا.",
          en: "Generated 12-byte identity with approximate time.",
        },
      },
      {
        term: "Decimal128",
        definition: {
          ar: "عشرية دقيقة للمال.",
          en: "Exact decimal for money.",
        },
      },
      {
        term: "Embedded document",
        definition: {
          ar: "مستند داخل مستند.",
          en: "Document inside a document.",
        },
      },
      {
        term: "Array",
        definition: {
          ar: "مصفوفة قيم مرتبة بين [ ].",
          en: "Ordered values in [ ].",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: typed document\ndb.books.insertOne({ _id: "book-3", title: "Python Data", price: 39, tags: ["python", "data"], publisher: { name: "Sanad Press", city: "Cairo" } })\ndb.books.findOne({ _id: "book-3" })',
    quiz: [
      {
        questionAr: "سعر فاتورة 49.90. النوع الأنسب؟",
        questionEn: "Invoice price 49.90. Best type?",
        optionsAr: ["double عائم", "Decimal128", "نص", "قيمة منطقية"],
        optionsEn: ["Floating double", "Decimal128", "String", "Boolean"],
        answer: 1,
        explanationAr: "العشرية الدقيقة تمنع أخطاء التقريب في المال.",
        explanationEn: "Exact decimal prevents money rounding errors.",
      },
      {
        questionAr: "أدخلت مستندًا بلا _id. ماذا يحدث؟",
        questionEn: "You insert a document without _id. What happens?",
        optionsAr: [
          "يرفض دائمًا",
          "يجعل _id فارغًا",
          "يولّد MongoDB قيمة ObjectId",
          "يستخدم العنوان هوية",
        ],
        optionsEn: [
          "Always rejected",
          "_id becomes empty",
          "MongoDB generates an ObjectId",
          "Title becomes identity",
        ],
        answer: 2,
        explanationAr: "الهوية تُولّد تلقائيًا إن غابت.",
        explanationEn: "Identity is auto-generated if missing.",
      },
      {
        questionAr: "تعليقات منتج تنمو لملايين. التصميم الأخطر؟",
        questionEn: "Product comments grow to millions. Riskiest design?",
        optionsAr: [
          "مجموعة تعليقات منفصلة",
          "مرجع لمعرف المنتج",
          "فهرس على المنتج والتاريخ",
          "كلها مصفوفة داخل مستند المنتج",
        ],
        optionsEn: [
          "Separate comments collection",
          "Reference to product id",
          "Index on product and date",
          "All in an array inside the product document",
        ],
        answer: 3,
        explanationAr: "النمو بلا حد يصطدم بحجم المستند وأدائه.",
        explanationEn: "Unbounded growth hits document size and performance.",
      },
      {
        questionAr: "price محفوظ نصًا '49' وتريد مجموع الأسعار. المشكلة؟",
        questionEn: "price stored as text '49', you want a sum. Problem?",
        optionsAr: [
          "النص لا يجمع كرقم ويحتاج تحويلًا",
          "لا مشكلة أبدًا",
          "المجموع يصبح تاريخًا",
          "تُحذف الكتب",
        ],
        optionsEn: [
          "Text does not sum as number; convert it",
          "No problem ever",
          "Sum becomes a date",
          "Books get deleted",
        ],
        answer: 0,
        explanationAr: "النوع الخاطئ يكسر الحساب والترتيب.",
        explanationEn: "Wrong type breaks maths and sorting.",
      },
    ],
  },
  {
    slug: "insert-find-crud-basics",
    titleAr: "الإدخال والقراءة (Insert & Find): بداية CRUD",
    titleEn: "Insert and find: the start of CRUD",
    summaryAr:
      "CRUD أربع عمليات: إنشاء وقراءة وتحديث وحذف. هنا تتقن insertOne وinsertMany وfind وfindOne بشروط بسيطة.",
    summaryEn:
      "CRUD is create, read, update, delete. Here you master insertOne, insertMany, find, and findOne with simple filters.",
    duration: "85 دقيقة",
    source: "https://www.mongodb.com/docs/manual/crud/insert/",
    prerequisitesAr: ["الدرس السابق: أنواع المستندات والهوية."],
    prerequisitesEn: ["Previous lesson: document types and identity."],
    objectivesAr: [
      "إدخال مستند واحد وكثير بـinsertOne وinsertMany.",
      "قراءة الكل أو بشرط مساواة بـfind وfindOne.",
      "فهم نتيجة الإدخال acknowledged وinsertedId.",
      "التعامل مع خطأ الهوية المكررة.",
      "العدّ بـcountDocuments والتحقق بعد كل كتابة.",
    ],
    objectivesEn: [
      "Insert one and many with insertOne and insertMany.",
      "Read all or by equality with find and findOne.",
      "Understand acknowledged and insertedId results.",
      "Handle duplicate identity errors.",
      "Count with countDocuments and verify after writes.",
    ],
    explanationAr: [
      "CRUD اختصار Create إنشاء وRead قراءة وUpdate تحديث وDelete حذف؛ وهي قلب أي تطبيق. نبدأ بالإنشاء والقراءة لأنك لا تحدّث ولا تحذف ما لا تراه.",
      "insertOne يُدخل مستندًا ويعيد acknowledged: true وinsertedId. وinsertMany يُدخل مصفوفة مستندات دفعة واحدة وهو أسرع للبذرة الأولية، لكن خطأ هوية مكررة قد يوقف الباقي بحسب ordered.",
      "find بشرط { author: 'Sara' } يعيد مؤشرًا Cursor تتصفحه mongosh ويعرضه مصفوفة. وfindOne يعيد أول مطابق أو null إن لا شيء. الشرط الفارغ {} يعني الكل.",
      "عادة مهنية: بعد كل كتابة اقرأ أو عدّ للتحقق، ولا تفترض النجاح من غياب الخطأ وحده. نتيجة الكتابة نفسها تحمل أعدادًا سنقرؤها في التحديث والحذف.",
    ],
    explanationEn: [
      "CRUD means Create, Read, Update, Delete; the heart of any app. We start with create and read because you cannot update or delete what you cannot see.",
      "insertOne inserts one document returning acknowledged: true and insertedId. insertMany inserts an array at once, faster for seeding, but a duplicate identity may stop the rest depending on ordered.",
      "find with filter { author: 'Sara' } returns a cursor mongosh iterates and shows as an array. findOne returns first match or null. Empty filter {} means all.",
      "Professional habit: after every write, read or count to verify; do not assume success from no error alone. Write results carry counts we read in update and delete.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أدخل واقرأ بشرط",
          en: "Start here: easy example first — insert and read by filter",
        },
        paragraphs: {
          ar: ["أدخل عميلة ثم اقرأها بمدينتها."],
          en: ["Insert a customer then read her by city."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.customers.insertOne({ _id: "cust-1", name: "Sara Ahmed", city: "Cairo" })\ndb.customers.find({ city: "Cairo" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) insertOne يُدخل عميلة في customers بهوية واسم ومدينة. (2) find بشرط city يساوي Cairo يعيد كل عميلات القاهرة، وهنا واحدة.",
            en: "Line by line: (1) insertOne inserts a customer into customers with identity, name, city. (2) find with city equal to Cairo returns all Cairo customers, here one.",
          },
          expectedOutput:
            "[ { _id: 'cust-1', name: 'Sara Ahmed', city: 'Cairo' } ]",
        },
        table: {
          title: {
            ar: "قرار: أي عملية قراءة؟",
            en: "Decision: which read operation?",
          },
          headers: {
            ar: ["الحاجة", "العملية", "لماذا"],
            en: ["Need", "Operation", "Why"],
          },
          rows: [
            {
              cellsAr: ["مستند بهويته", "findOne", "واحد أو null"],
              cellsEn: ["Document by identity", "findOne", "One or null"],
            },
            {
              cellsAr: ["كل مطابق لشرط", "find", "مؤشر بكل النتائج"],
              cellsEn: [
                "All matching a filter",
                "find",
                "Cursor with all results",
              ],
            },
            {
              cellsAr: [
                "عدد المطابق فقط",
                "countDocuments",
                "رقم بلا جلب المستندات",
              ],
              cellsEn: [
                "Count of matches only",
                "countDocuments",
                "Number without fetching documents",
              ],
            },
            {
              cellsAr: ["هل يوجد أي مطابق؟", "findOne بشرط", "أخف من عدّ الكل"],
              cellsEn: [
                "Does any match exist?",
                "findOne with filter",
                "Lighter than counting all",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الشرط بطاقة مطابقة",
            en: "Tip: filter is a matching card",
          },
          body: {
            ar: "اكتب في الشرط الحقول التي تريدها مطابقة تمامًا؛ كل حقل إضافي يضيّق النتيجة.",
            en: "Write fields you want matched exactly; each extra field narrows results.",
          },
        },
      },
      {
        title: {
          ar: "إدخال كثير دفعة واحدة",
          en: "Inserting many at once",
        },
        paragraphs: {
          ar: ["بذرة المتجر: ثلاثة كتب دفعة واحدة بـinsertMany داخل مصفوفة."],
          en: [
            "Store seed: three books at once with insertMany inside an array.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.deleteMany({ _id: { $in: ["book-1", "book-2", "book-3", "book-4", "book-5"] } })\ndb.books.insertMany([\n  { _id: "book-10", title: "MongoDB Basics", author: "Sara", price: 49, stock: 12 },\n  { _id: "book-11", title: "Node APIs", author: "Omar", price: 59, stock: 5 },\n  { _id: "book-12", title: "Python Data", author: "Lina", price: 39, stock: 20 }\n])\ndb.books.countDocuments()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) deleteMany ينظف كتبًا تجريبية من درسين أولين حتى تبدأ بذرة نظيفة معروفة. (2) insertMany يفتح مصفوفة [ ]. (3-5) كل سطر مستند كتاب كامل بهوية وعنوان ومؤلف وسعر ومخزون. (6) إغلاق المصفوفة والأمر. (7) countDocuments يتحقق أن البذرة ثلاثة كتب.",
            en: "Line by line: (1) deleteMany cleans trial books from first two lessons for a known clean seed. (2) insertMany opens an array [ ]. (3-5) Each line is a full book document with identity, title, author, price, stock. (6) Close array and command. (7) countDocuments verifies seed is three books.",
          },
          expectedOutput:
            "{ acknowledged: true, insertedIds: { '0': 'book-10', '1': 'book-11', '2': 'book-12' } }\n3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ordered والخطأ في المنتصف",
            en: "Note: ordered and mid-batch errors",
          },
          body: {
            ar: "افتراضيًا يتوقف insertMany عند أول خطأ؛ ordered: false يكمل الباقي ويجمع الأخطاء، واختر بحسب حاجتك للذرية.",
            en: "By default insertMany stops at first error; ordered: false continues and collects errors; choose by atomicity need.",
          },
        },
      },
      {
        title: {
          ar: "findOne وغياب النتيجة",
          en: "findOne and no result",
        },
        paragraphs: {
          ar: [
            "findOne بهوية يعيد مستندًا واحدًا أو null. التعامل مع null جزء من البرمجة الصحيحة لا مفاجأة.",
          ],
          en: [
            "findOne by identity returns one document or null. Handling null is part of correct programming, not a surprise.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.findOne({ _id: "book-11" }, { title: 1, price: 1 })\ndb.books.findOne({ _id: "book-999" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) findOne يبحث بهوية book-11 ويعرض title وprice مع _id. (2) هوية غير موجودة تعيد null بهدوء بلا خطأ، وعلى تطبيقك أن يحوّلها لرسالة غير موجود.",
            en: "Line by line: (1) findOne searches _id book-11 showing title and price with _id. (2) A missing identity calmly returns null with no error; your app turns it into a not-found message.",
          },
          expectedOutput: "null",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تفترض الوجود",
            en: "Warning: never assume existence",
          },
          body: {
            ar: "قراءة حقل من null تنهار؛ افحص النتيجة قبل استخدامها في كل تطبيق.",
            en: "Reading a field from null crashes; check the result before using it in every app.",
          },
        },
      },
      {
        title: {
          ar: "قراءة مسؤولة: حدّد وافرز ولا تجلب المجموعة كلها",
          en: "Responsible reading: limit, sort, and never fetch the whole collection",
        },
        paragraphs: {
          ar: [
            "find بلا شرط ولا حدّ على مجموعة إنتاجية ملايين المستندات حادث أداء متنكر في سطر بريء. قراءة مسؤولة دائمًا بشرط يضيّق، وإسقاط يعيد حقولًا لازمة فقط، وفرز معلن، وحدّ أقصى. في الكود قراءة أرخص خمسة كتب لمؤلف محدد؛ لاحظ ترتيب العمليات منطقيًا: شرط ثم فرز ثم حدّ، مهما كان ترتيب كتابتها في السلسلة. وfindOne يعيد مستندًا أو null، فتعامل مع غياب النتيجة صراحة بدل افتراض وجودها وانهيار لاحق.",
            "وإدخال جماعي insertMany أسرع من حلقة إدخالات مفردة لأنه رحلات شبكة أقل، لكن انتبه لترتيبه: افتراضيًا يتوقف عند أول خطأ كتكرار مفتاح فريد، وبخيار ordered false يكمل الباقي ويجمع الأخطاء. اختر بحسب معناك: بذرة بيانات تريدها كلها أو لا شيء، واستيراد كبير تريد صالحه مع تقرير فاسده. وكل إدخال يتحقق من أنواعه قبل وصوله؛ قاعدة مرنة لا تعني تطبيقًا مهملًا.",
          ],
          en: [
            "A find with no condition and no limit on a production collection of millions is a performance incident disguised as an innocent line. Responsible reading always has a narrowing condition, projection returning only needed fields, declared sort, and a maximum limit. In the code, reading an author's cheapest five books; notice logical operation order: condition, then sort, then limit, whatever their written chain order. And findOne returns a document or null, so handle absence explicitly instead of assuming existence and crashing later.",
            "Bulk insertMany is faster than a loop of single inserts because fewer network trips, but mind its ordering: by default it stops at the first error like a duplicate unique key, and with ordered false it continues the rest collecting errors. Choose by your meaning: seed data you want all or nothing, large import you want its valid part with a report of its corrupt part. Every insert validates its types before arrival; a flexible database does not mean a careless application.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\ndb.books.find({ author: \"Martin\" }, { title: 1, price: 1, _id: 0 })\n  .sort({ price: 1 }).limit(5)\nconst one = db.books.findOne({ title: \"No Such Book\" })\nprint(one === null ? \"not found: handle explicitly\" : one.title)",
          explanation: {
            ar: "شرط وإسقاط وفرز وحدّ يجعلون القراءة رخيصة ومتوقعة، وفحص null صراحة يمنع انهيارًا عند غياب نتيجة.",
            en: "Condition, projection, sort, and limit make reading cheap and predictable, and explicit null checking prevents a crash on absent results.",
          },
          expectedOutput: "[ { title: 'Clean Code', price: 120 } ]\nnot found: handle explicitly",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل بذرة بهويات ثابتة",
          en: "Mistake: rerunning a seed with fixed ids",
        },
        body: {
          ar: "التشغيل الثاني يصطدم بهويات مكررة؛ اجعل البذرة قابلة لإعادة التشغيل أو احذف التجريبي أولًا.",
          en: "Second run hits duplicate ids; make seeds rerunnable or clear trial data first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: find بلا شرط على مجموعة ضخمة",
          en: "Mistake: unfiltered find on a huge collection",
        },
        body: {
          ar: "يعيد كل شيء ويغرق الشبكة والذاكرة؛ شرط وحدّ وإسقاط دائمًا في الإنتاج.",
          en: "Returns everything flooding network and memory; filter, limit, project in production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل نتيجة الكتابة",
          en: "Mistake: ignoring write results",
        },
        body: {
          ar: "acknowledged والأعداد تخبرك بما حدث فعلًا؛ اقرأها وسجّلها.",
          en: "acknowledged and counts tell what really happened; read and log them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بذرة عميلات",
          en: "Exercise: seed customers",
        },
        prompt: {
          ar: "أدخل عميلتين بـinsertMany واقرأ عميلات Cairo وعدّ الكل.",
          en: "Insert two customers with insertMany, read Cairo customers, count all.",
        },
        requirements: {
          ar: ["هويات فريدة.", "تحقق بالقراءة والعد."],
          en: ["Unique identities.", "Verify by read and count."],
        },
        hint: {
          ar: "مصفوفة مستندين داخل insertMany.",
          en: "Array of two documents in insertMany.",
        },
        solution: {
          language: "javascript",
          code: 'db.customers.insertMany([\n  { _id: "cust-2", name: "Omar Ali", city: "Riyadh" },\n  { _id: "cust-3", name: "Lina Samy", city: "Cairo" }\n])\ndb.customers.find({ city: "Cairo" })\ndb.customers.countDocuments()',
          explanation: {
            ar: "إدخال دفعة ثم قراءة مشروطة وعدّ كلي.",
            en: "Batch insert then filtered read and total count.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: موجود أم لا؟",
          en: "Exercise: exists or not?",
        },
        prompt: {
          ar: "ابحث عن book-10 وعن book-777 واشرح الفرق في النتيجتين.",
          en: "Look up book-10 and book-777 and explain the difference.",
        },
        requirements: {
          ar: ["findOne مرتين."],
          en: ["findOne twice."],
        },
        hint: {
          ar: "الهوية في الشرط.",
          en: "Identity in the filter.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.findOne({ _id: "book-10" })\ndb.books.findOne({ _id: "book-777" })',
          explanation: {
            ar: "الأولى مستند كامل والثانية null لأن الهوية غير موجودة.",
            en: "First is a full document, second null because identity is absent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CRUD إنشاء وقراءة وتحديث وحذف.",
      "insertOne لواحد وinsertMany لدفعة.",
      "find للكل المطابق وfindOne لواحد أو null.",
      "نتيجة الكتابة تحمل acknowledged والهويات.",
      "تحقق بعد كل كتابة بقراءة أو عدّ.",
    ],
    takeawaysEn: [
      "CRUD is create, read, update, delete.",
      "insertOne for one, insertMany for a batch.",
      "find for all matches, findOne for one or null.",
      "Write results carry acknowledged and ids.",
      "Verify after every write by reading or counting.",
    ],
    glossary: [
      {
        term: "CRUD",
        definition: {
          ar: "إنشاء وقراءة وتحديث وحذف.",
          en: "Create, read, update, delete.",
        },
      },
      {
        term: "Filter",
        definition: {
          ar: "شرط مطابقة يختار المستندات.",
          en: "Matching condition selecting documents.",
        },
      },
      {
        term: "Cursor",
        definition: {
          ar: "مؤشر يتصفح نتائج find تدريجيًا.",
          en: "Pointer iterating find results gradually.",
        },
      },
      {
        term: "Seed",
        definition: {
          ar: "بيانات أولية لبدء التجربة.",
          en: "Initial data to start experimenting.",
        },
      },
      {
        term: "acknowledged",
        definition: {
          ar: "تأكيد الخادم استلام الكتابة.",
          en: "Server confirmation of a write.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: insert and find\ndb.customers.insertOne({ _id: "cust-1", name: "Sara Ahmed", city: "Cairo" })\ndb.customers.find({ city: "Cairo" })',
    quiz: [
      {
        questionAr: "بذرة 1000 كتاب أولية. الأنسب؟",
        questionEn: "Seeding 1000 initial books. Best fit?",
        optionsAr: [
          "insertOne ألف مرة منفصلة دائمًا",
          "find ثم حذف",
          "insertMany بدفعات",
          "لا إدخال ممكن",
        ],
        optionsEn: [
          "Always 1000 separate insertOne calls",
          "find then delete",
          "insertMany in batches",
          "Insert impossible",
        ],
        answer: 2,
        explanationAr: "الدفعات أسرع وأوضح للبذرة.",
        explanationEn: "Batches are faster and clearer for seeding.",
      },
      {
        questionAr: "findOne بهوية غير موجودة يعيد؟",
        questionEn: "findOne with missing identity returns?",
        optionsAr: ["خطأ دائمًا", "مستند فارغ {}", "كل المجموعة", "null"],
        optionsEn: [
          "Always an error",
          "Empty document {}",
          "Whole collection",
          "null",
        ],
        answer: 3,
        explanationAr: "غياب النتيجة null ويعالجه التطبيق.",
        explanationEn: "Missing result is null, handled by the app.",
      },
      {
        questionAr: "إعادة بذرة بهويات ثابتة دون حذف. المتوقع؟",
        questionEn: "Rerunning seed with fixed ids without clearing. Expected?",
        optionsAr: [
          "خطأ هوية مكررة",
          "كتابة فوق القديم صامتًا",
          "مضاعفة الهويات",
          "حذف المجموعة",
        ],
        optionsEn: [
          "Duplicate key error",
          "Silent overwrite",
          "Duplicated ids",
          "Collection dropped",
        ],
        answer: 0,
        explanationAr: "_id فريد؛ التكرار يرفض.",
        explanationEn: "_id is unique; duplicates are rejected.",
      },
      {
        questionAr: "تريد عدد كتب Sara فقط بلا جلبها. العملية؟",
        questionEn: "Count Sara books without fetching them. Operation?",
        optionsAr: [
          "find بلا شرط",
          "countDocuments بشرط المؤلف",
          "insertMany",
          "findOne بلا شرط",
        ],
        optionsEn: [
          "Unfiltered find",
          "countDocuments with author filter",
          "insertMany",
          "Unfiltered findOne",
        ],
        answer: 1,
        explanationAr: "العدّ المشروط يعيد رقمًا فقط.",
        explanationEn: "Filtered count returns only a number.",
      },
    ],
  },
  {
    slug: "query-operators-arrays-embedded",
    titleAr: "عوامل الاستعلام (Query Operators) والمصفوفات والمضمّن",
    titleEn: "Query operators, arrays, and embedded fields",
    summaryAr:
      "تتجاوز المساواة إلى أكبر وأصغر وداخل قائمة ومنطق أو/و، وتستعلم داخل مصفوفة ومستند مضمّن بنقطة.",
    summaryEn:
      "Go beyond equality to greater, less, in-list, and/or logic, and query inside arrays and embedded documents with dot notation.",
    duration: "90 دقيقة",
    source: "https://www.mongodb.com/docs/manual/tutorial/query-documents/",
    prerequisitesAr: ["إدخال وقراءة بشرط مساواة."],
    prerequisitesEn: ["Insert and equality-filter reading."],
    objectivesAr: [
      "استخدام $gt و$gte و$lt و$lte و$ne للمقارنة.",
      "استخدام $in و$nin و$exists و$type.",
      "تركيب $and و$or و$not بلا التباس.",
      "الاستعلام داخل مصفوفة و$elemMatch.",
      "الوصول لحقل مضمّن بتدوين النقطة.",
    ],
    objectivesEn: [
      "Use $gt, $gte, $lt, $lte, $ne comparisons.",
      "Use $in, $nin, $exists, $type.",
      "Compose $and, $or, $not unambiguously.",
      "Query inside arrays with $elemMatch.",
      "Reach embedded fields with dot notation.",
    ],
    explanationAr: [
      "عامل الاستعلام (Query Operator) كلمة تبدأ بـ$ تصف شرطًا غير المساواة، مثل price: { $lt: 50 } يعني السعر أصغر من 50. علامة $ هنا ليست مالًا؛ هي بادئة عوامل MongoDB كلها.",
      "شروط حقول مختلفة في شرط واحد تعني وَ ضمنيًا: مؤلف Sara وسعر أقل من 50 معًا. و$or مصفوفة بدائل يكفي واحد منها، و$in اختصار لقيم مقبولة متعددة لحقل واحد.",
      "المصفوفة تُستعلم بقيمة منها مباشرة: tags: 'python' يطابق كتابًا وسومه تحوي python. أما $elemMatch فيشترط أن يحقق عنصر واحد كل الشروط معًا، وهو فرق دقيق في مصفوفات المستندات.",
      "تدوين النقطة publisher.city يصل لحقل داخل مستند مضمّن. و$exists يميز وجود الحقل، و$regex بحث نمطي يحتاج حذر أداء وأمنًا من مدخلات المستخدم.",
    ],
    explanationEn: [
      "A query operator starts with $ describing a non-equality condition, such as price: { $lt: 50 } meaning price under 50. The $ is not money; it prefixes all MongoDB operators.",
      "Conditions on different fields in one filter mean AND implicitly: author Sara and price under 50 together. $or is an array of alternatives where one suffices, $in shorthand for several accepted values of one field.",
      "Arrays are queried by a member value directly: tags: 'python' matches a book whose tags contain python. $elemMatch requires one element to satisfy all conditions together, a subtle difference in document arrays.",
      "Dot notation publisher.city reaches a field inside an embedded document. $exists tests field presence, and $regex pattern search needs performance and user-input security care.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — كتب أرخص من 50",
          en: "Start here: easy example first — books under 50",
        },
        paragraphs: {
          ar: ["شرط مقارنة واحد على كتب البذرة."],
          en: ["One comparison filter on seed books."],
        },
        code: {
          language: "javascript",
          snippet:
            "db.books.find({ price: { $lt: 50 } }, { title: 1, price: 1 })",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) find يبحث في books. الشرط price: { $lt: 50 } يعني السعر أصغر من 50، و$lt اختصار less than. الجزء الثاني { title: 1, price: 1 } يعرض العنوان والسعر فقط مع الهوية.",
            en: "Line by line: (1) find searches books. Filter price: { $lt: 50 } means price less than 50. Second part { title: 1, price: 1 } shows title and price only, plus identity.",
          },
          expectedOutput:
            "[ { _id: 'book-10', title: 'MongoDB Basics', price: 49 }, { _id: 'book-12', title: 'Python Data', price: 39 } ]",
        },
        table: {
          title: {
            ar: "قرار: أي عامل؟",
            en: "Decision: which operator?",
          },
          headers: {
            ar: ["الحاجة", "العامل", "مثال"],
            en: ["Need", "Operator", "Example"],
          },
          rows: [
            {
              cellsAr: ["نطاق سعر", "$gte و$lte", "بين 40 و60 شاملًا"],
              cellsEn: [
                "Price range",
                "$gte and $lte",
                "Between 40 and 60 inclusive",
              ],
            },
            {
              cellsAr: ["قيم مقبولة لحقل", "$in", "مدن Cairo أو Riyadh"],
              cellsEn: ["Accepted values", "$in", "Cities Cairo or Riyadh"],
            },
            {
              cellsAr: ["بديلان مختلفان", "$or", "رخيص أو قليل المخزون"],
              cellsEn: ["Two alternatives", "$or", "Cheap or low stock"],
            },
            {
              cellsAr: [
                "عنصر واحد بشرطين",
                "$elemMatch",
                "بند كميته وسعره معًا",
              ],
              cellsEn: [
                "One element, two conditions",
                "$elemMatch",
                "Item qty and price together",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ العامل بصوتك",
            en: "Tip: read the operator aloud",
          },
          body: {
            ar: "$gte أكبر من أو يساوي و$lte أصغر من أو يساوي؛ النطق يمنع قلب الاتجاه.",
            en: "$gte greater-or-equal, $lte less-or-equal; saying it prevents direction flips.",
          },
        },
      },
      {
        title: {
          ar: "قوائم ومنطق ووجود حقل",
          en: "Lists, logic, and field existence",
        },
        paragraphs: {
          ar: ["$in لقيم مقبولة، و$or لبدائل، و$exists لوجود حقل اختياري."],
          en: [
            "$in for accepted values, $or for alternatives, $exists for optional field presence.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.find({ author: { $in: ["Sara", "Lina"] } }, { title: 1, author: 1 })\ndb.books.countDocuments({ $or: [{ price: { $lt: 40 } }, { stock: { $lt: 10 } }] })\ndb.books.countDocuments({ tags: { $exists: true } })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) author داخل قائمة Sara أو Lina يعيد كتابيهما. (2) $or يعدّ كتابًا سعره أقل من 40 أو مخزونه أقل من 10؛ هنا كتابان. (3) $exists: true يعدّ من له حقل tags فعلًا.",
            en: "Line by line: (1) author in list Sara or Lina returns their books. (2) $or counts price under 40 or stock under 10; here two books. (3) $exists: true counts those actually having tags.",
          },
          expectedOutput:
            "[ { _id: 'book-10', title: 'MongoDB Basics', author: 'Sara' }, { _id: 'book-12', title: 'Python Data', author: 'Lina' } ]\n2\n0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وَ ضمنية بين الحقول",
            en: "Note: implicit AND between fields",
          },
          body: {
            ar: "{ author: 'Sara', price: { $lt: 50 } } شرطان معًا بلا كتابة $and.",
            en: "{ author: 'Sara', price: { $lt: 50 } } is both conditions without writing $and.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة ومضمّن و$elemMatch",
          en: "Arrays, embedded, and $elemMatch",
        },
        paragraphs: {
          ar: [
            "وسم داخل مصفوفة، ومدينة ناشر مضمّنة، وعنصر طلب واحد يحقق شرطين.",
          ],
          en: [
            "Tag inside array, embedded publisher city, and one order element meeting two conditions.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.find({ tags: "python" }, { title: 1 })\ndb.books.find({ "publisher.city": "Cairo" }, { title: 1 })\ndb.orders.insertOne({ _id: "order-1", items: [{ sku: "book-10", qty: 2 }, { sku: "book-11", qty: 1 }] })\ndb.orders.find({ items: { $elemMatch: { sku: "book-10", qty: { $gte: 2 } } } })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) tags يساوي python يطابق مصفوفة تحويه. (2) publisher.city بالنقطة داخل المضمّن. (3) طلب ببنود مصفوفة مستندات. (4) $elemMatch يشترط بندًا واحدًا sku له book-10 وكميته 2 فأكثر، لا بندين منفصلين.",
            en: "Line by line: (1) tags equals python matches an array containing it. (2) publisher.city dot reaches embedded. (3) Order with items array of documents. (4) $elemMatch requires one item with sku book-10 and qty at least 2, not two separate items.",
          },
          expectedOutput:
            "[ { _id: 'order-1', items: [ { sku: 'book-10', qty: 2 }, { sku: 'book-11', qty: 1 } ] } ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: $regex من مدخل مستخدم",
            en: "Warning: $regex from user input",
          },
          body: {
            ar: "نمط خام من المستخدم قد يكون بطيئًا أو خبيثًا؛ اهرب الأحرف الخاصة وقيّد الطول وفضّل بحثًا مفهرسًا.",
            en: "Raw user patterns can be slow or malicious; escape specials, limit length, prefer indexed search.",
          },
        },
      },
      {
        title: {
          ar: "elemMatch: شرط على عنصر واحد لا على المصفوفة كلها",
          en: "elemMatch: a condition on one element, not the whole array",
        },
        paragraphs: {
          ar: [
            "فخ المصفوفات الأشهر: كتاب له طبعات بأسعار وسنوات، واستعلام سعر أقل من خمسين وسنة بعد 2020 بلا $elemMatch قد يطابق طبعة رخيصة قديمة وطبعة جديدة غالية في نفس المستند، فيعيد كتابًا لا توجد فيه طبعة واحدة تحقق الشرطين معًا. $elemMatch يفرض الشرطين على العنصر نفسه. في الكود مثال يظهر الفرق؛ هذا النوع من أخطاء الاستعلام لا يرفع خطأ، بل يعيد نتائج خاطئة بثقة، فاختبر استعلامات مصفوفات ببيانات حدّية مصممة للفخ.",
            "وعوامل منطق ووجود: $in لقائمة قيم، و$or لبدائل، و$exists لحقل قد يغيب، و$ne يستبعد قيمة لكنه يطابق أيضًا مستندات بلا الحقل أصلًا، مفاجأة شائعة. والمضمّن بنقطة كـpublisher.city يصل لحقل داخل مستند فرعي. اكتب استعلامك كجملة عربية أولًا: «كتب لها طبعة واحدة رخيصة وحديثة معًا» ثم ترجمها عوامل؛ الترجمة من معنى واضح تمنع عوامل صحيحة الصياغة خاطئة القصد.",
          ],
          en: [
            "The most famous array trap: a book has editions with prices and years, and querying price under fifty and year after 2020 without $elemMatch may match a cheap old edition and an expensive new edition in the same document, returning a book with no single edition satisfying both conditions. $elemMatch forces both conditions on the same element. The code example shows the difference; this query error type raises no error but returns wrong results confidently, so test array queries with edge data designed for the trap.",
            "Logic and existence operators: $in for a value list, $or for alternatives, $exists for a possibly absent field, and $ne excludes a value but also matches documents without the field at all, a common surprise. Embedded access by dot like publisher.city reaches a field inside a subdocument. Write your query as a plain sentence first: 'books having one edition both cheap and recent' then translate it to operators; translating from clear meaning prevents syntactically correct, intentionally wrong operators.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\ndb.books.insertOne({ title: \"Trap\", editions: [\n  { price: 30, year: 2010 }, { price: 200, year: 2024 } ] })\n// wrong: conditions may match different editions\ndb.books.find({ \"editions.price\": { $lt: 50 }, \"editions.year\": { $gt: 2020 } })\n  .count()\n// right: same edition must satisfy both\ndb.books.find({ editions: { $elemMatch: { price: { $lt: 50 }, year: { $gt: 2020 } } } })\n  .count()",
          explanation: {
            ar: "بلا elemMatch يطابق الكتاب الفخ لأن كل شرط وجد طبعة مختلفة، ومعه صفر لأن لا طبعة واحدة رخيصة وحديثة معًا.",
            en: "Without elemMatch the trap book matches because each condition found a different edition; with it, zero because no single edition is both cheap and recent.",
          },
          expectedOutput: "1\n0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قلب $gt و$lt",
          en: "Mistake: flipping $gt and $lt",
        },
        body: {
          ar: "اقرأ: $gt أكبر من القيمة المكتوبة؛ جرّب على بذرة معروفة النتيجة.",
          en: "Read: $gt greater than written value; test on known seed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرطا مصفوفة بلا $elemMatch",
          en: "Mistake: array conditions without $elemMatch",
        },
        body: {
          ar: "قد يحقق بند شرطًا وبند آخر الثاني فيطابق طلب خاطئ.",
          en: "One item may meet one condition and another the second, matching wrongly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان علامات تنصيص النقطة",
          en: "Mistake: forgetting dot quotes",
        },
        body: {
          ar: "publisher.city بلا تنصيص خطأ صياغة؛ اكتب 'publisher.city'.",
          en: "publisher.city unquoted is a syntax error; write 'publisher.city'.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نطاق وقائمة",
          en: "Exercise: range and list",
        },
        prompt: {
          ar: "اعرض كتب Sara أو Lina بسعر بين 35 و55 شاملًا.",
          en: "Show Sara or Lina books priced 35 to 55 inclusive.",
        },
        requirements: {
          ar: ["$in و$gte و$lte.", "عرض العنوان والسعر."],
          en: ["$in, $gte, $lte.", "Show title and price."],
        },
        hint: {
          ar: "شروط الحقول المختلفة وَ ضمنية.",
          en: "Different fields are implicit AND.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.find(\n  { author: { $in: ["Sara", "Lina"] }, price: { $gte: 35, $lte: 55 } },\n  { title: 1, price: 1 }\n)',
          explanation: {
            ar: "مؤلف مقبول وسعر داخل النطاق معًا.",
            en: "Accepted author and price in range together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مخزون منخفض أو غالٍ",
          en: "Exercise: low stock or expensive",
        },
        prompt: {
          ar: "عدّ الكتب مخزونها أقل من 10 أو سعرها فوق 55.",
          en: "Count books with stock under 10 or price above 55.",
        },
        requirements: {
          ar: ["$or بشرطين."],
          en: ["$or with two conditions."],
        },
        hint: {
          ar: "كل بديل مستند داخل مصفوفة $or.",
          en: "Each alternative is a document in $or array.",
        },
        solution: {
          language: "javascript",
          code: "db.books.countDocuments({ $or: [{ stock: { $lt: 10 } }, { price: { $gt: 55 } }] })",
          explanation: {
            ar: "كتاب Node APIs وحده يحقق الشرطين فيُعدّ مرة واحدة.",
            en: "Node APIs alone meets both and counts once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "$ بادئة العوامل لا علامة مال.",
      "حقول مختلفة وَ ضمنية و$or بدائل.",
      "$in قيم مقبولة و$exists وجود حقل.",
      "المصفوفة تُطابق بقيمة منها و$elemMatch لعنصر واحد.",
      "النقطة تصل للمضمّن وبتنصيص.",
    ],
    takeawaysEn: [
      "$ prefixes operators, not money.",
      "Different fields implicit AND, $or alternatives.",
      "$in accepted values, $exists field presence.",
      "Arrays match by member, $elemMatch for one element.",
      "Dot reaches embedded, quoted.",
    ],
    glossary: [
      {
        term: "Operator",
        definition: {
          ar: "عامل يبدأ بـ$ يصف شرطًا.",
          en: "$-prefixed condition descriptor.",
        },
      },
      {
        term: "$in",
        definition: {
          ar: "القيمة داخل قائمة مقبولة.",
          en: "Value inside accepted list.",
        },
      },
      {
        term: "$or",
        definition: {
          ar: "يكفي بديل واحد من مصفوفة.",
          en: "One alternative suffices.",
        },
      },
      {
        term: "$elemMatch",
        definition: {
          ar: "عنصر مصفوفة واحد يحقق كل الشروط.",
          en: "One array element meets all conditions.",
        },
      },
      {
        term: "Dot notation",
        definition: {
          ar: "تدوين نقطة للوصول لحقل مضمّن.",
          en: "Dot path to embedded field.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: query operators\ndb.books.find({ price: { $lt: 50 } }, { title: 1, price: 1 })",
    quiz: [
      {
        questionAr: "كتب سعرها 50 فأكثر. الشرط؟",
        questionEn: "Books priced 50 or more. Filter?",
        optionsAr: [
          "price: { $lt: 50 }",
          "price: 50 فقط",
          "price: { $exists: 50 }",
          "price: { $gte: 50 }",
        ],
        optionsEn: [
          "price: { $lt: 50 }",
          "price: 50 only",
          "price: { $exists: 50 }",
          "price: { $gte: 50 }",
        ],
        answer: 3,
        explanationAr: "$gte أكبر من أو يساوي.",
        explanationEn: "$gte is greater or equal.",
      },
      {
        questionAr: "مدينة Cairo أو Riyadh. الأنسب؟",
        questionEn: "City Cairo or Riyadh. Best?",
        optionsAr: [
          "city: { $in: ['Cairo','Riyadh'] }",
          "city: 'Cairo Riyadh'",
          "$elemMatch على المدينة",
          "city: { $gt: 'Cairo' }",
        ],
        optionsEn: [
          "city: { $in: ['Cairo','Riyadh'] }",
          "city: 'Cairo Riyadh'",
          "$elemMatch on city",
          "city: { $gt: 'Cairo' }",
        ],
        answer: 0,
        explanationAr: "$in لقيم مقبولة لحقل واحد.",
        explanationEn: "$in for accepted values of one field.",
      },
      {
        questionAr: "بند واحد sku معين وكميته 2 فأكثر. العامل؟",
        questionEn: "One item with given sku and qty at least 2. Operator?",
        optionsAr: ["$exists", "$elemMatch", "$type", "$nin"],
        optionsEn: ["$exists", "$elemMatch", "$type", "$nin"],
        answer: 1,
        explanationAr: "$elemMatch يربط الشرطين بعنصر واحد.",
        explanationEn: "$elemMatch binds both to one element.",
      },
      {
        questionAr: "الوصول لمدينة الناشر المضمّن؟",
        questionEn: "Reaching embedded publisher city?",
        optionsAr: [
          "publisher[city]",
          "$publisher.city",
          "'publisher.city': 'Cairo'",
          "city.publisher",
        ],
        optionsEn: [
          "publisher[city]",
          "$publisher.city",
          "'publisher.city': 'Cairo'",
          "city.publisher",
        ],
        answer: 2,
        explanationAr: "تدوين النقطة بتنصيص.",
        explanationEn: "Quoted dot notation.",
      },
    ],
  },
];
