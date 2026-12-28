import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "nosql-document-model",
    titleAr:
      "قواعد NoSQL ونموذج المستند (Document Model): لماذا MongoDB ومتى لا تستخدمها",
    titleEn:
      "NoSQL and the document model: why MongoDB, and when not to use it",
    summaryAr:
      "مدخل كورس MongoDB وقواعد NoSQL في عائلة قواعد البيانات، بعد أساسيات SQL. نبني متجرًا إلكترونيًا بمستندات JSON غنية بدل صفوف مترابطة: منتج بمواصفاته وصوره ووسومه في مستند واحد يُقرأ بضربة واحدة. نتعرف عائلات NoSQL الأربع، وBSON وأنواعه، ومتى تتفوق العلائقية بصدق، ونجهّز بيئة العمل بـAtlas وmongosh وCompass ونُدخل أول مستند.",
    summaryEn:
      "Entry to MongoDB and NoSQL databases in the Databases family, after SQL Fundamentals. We build an online store with rich JSON documents instead of linked rows: a product with its specs, images, and tags in one document read in a single hit. We meet the four NoSQL families, BSON and its types, when relational honestly wins, set up Atlas, mongosh, and Compass, and insert a first document.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/document/",
    prerequisitesAr: [
      "موضع الكورس: عائلة قواعد البيانات، بعد أساسيات SQL ويمهّد لهندسة البيانات وتحليلها.",
      "تعرف JSON والجداول والمفاتيح من كورس SQL؛ لا خبرة NoSQL مطلوبة.",
      "سنستخدم MongoDB Atlas (طبقة مجانية) أو نسخة محلية، وmongosh للشيفرة وCompass للاستكشاف البصري.",
    ],
    prerequisitesEn: [
      "Course placement: Databases family, after SQL Fundamentals, paving the way for data engineering and analysis.",
      "You know JSON, tables, and keys from the SQL course; no NoSQL experience needed.",
      "We use MongoDB Atlas (free tier) or a local install, mongosh for code, and Compass for visual exploration.",
    ],
    objectivesAr: [
      "شرح عائلات NoSQL الأربع وموضع المستندات بينها.",
      "وصف المستند والمجموعة وقاعدة البيانات وBSON وأنواعه الأساسية.",
      "المقارنة الصادقة بين النموذجين العلائقي والمستندي واختيار المناسب لسيناريو.",
      "تجهيز Atlas أو محلي والاتصال بـmongosh وCompass.",
      "إدخال أول مستند منتج وقراءته والتحقق من _id المولّد.",
    ],
    objectivesEn: [
      "Explain the four NoSQL families and where document stores sit.",
      "Describe document, collection, database, BSON, and its core types.",
      "Compare relational and document models honestly and choose for a scenario.",
      "Set up Atlas or local MongoDB and connect with mongosh and Compass.",
      "Insert a first product document, read it back, and inspect the generated _id.",
    ],
    explanationAr: [
      "NoSQL ليست قاعدة واحدة بل عائلات: مفتاح-قيمة (Key-Value) كـRedis للسرعة القصوى، وعمودية عريضة (Wide-Column) كـCassandra للكتابة الهائلة، ورسومية (Graph) كـNeo4j للعلاقات المتشابكة، ومستندية (Document) كـMongoDB لبيانات غنية متغيرة الشكل. القاسم المشترك: التخلي عن بعض صرامة العلائقية مقابل مرونة وتوسّع أفقي (Horizontal Scaling) بإضافة خوادم لا بتضخيم خادم واحد.",
      "المستند (Document) بنية JSON: حقول (Fields) بقيم قد تكون نصًا أو رقمًا أو تاريخًا أو مصفوفة أو مستندًا متداخلًا. المجموعة (Collection) مجموعة مستندات متقاربة لا يُفرض عليها مخطط واحد، وقاعدة البيانات (Database) حاوية مجموعات. داخليًا تُخزَّن المستندات بصيغة BSON الثنائية التي تضيف أنواعًا لا يعرفها JSON: ObjectId وDate وDecimal128 وبيانات ثنائية، وكل مستند له _id فريد يكون مفتاحه الأساسي.",
      "الفرق الجوهري فلسفة تصميم: العلائقية تُطبّع (Normalize) لتخزن كل حقيقة مرة واحدة وتربط عند القراءة بـJOIN، والمستندية تُضمّن (Embed) ما يُقرأ معًا لتقرأه مرة واحدة وتدفع ثمن التكرار عند التعديل. لا يوجد فائز مطلق: معاملات مالية صارمة وعلاقات معقدة متعددة الجهات تميل للعلائقية، وكتالوج منتجات متغير المواصفات ومحتوى وبيانات تطبيق سريعة التطور تميل للمستندات. كثير من الأنظمة الحقيقية تستخدم الاثنين معًا (Polyglot Persistence).",
      "متجرنا المرافق طوال الكورس: منتجات بمواصفات مختلفة لكل فئة (لابتوب بمعالج وذاكرة، كتاب بصفحات ومؤلف)، وعملاء بعناوين متعددة، وطلبات ببنودها. في العلائقية احتاج هذا جداول كثيرة وJOINs؛ هنا المنتج مستند واحد مكتمل. لكن المرونة ليست فوضى: سنفرض انضباط المخطط بالتحقق (Validation) وأنماط تصميم مدروسة في دروس الوحدة، لأن «بلا مخطط» تعني أن المخطط مسؤوليتك أنت.",
    ],
    explanationEn: [
      "NoSQL is not one database but families: key-value like Redis for extreme speed, wide-column like Cassandra for massive writes, graph like Neo4j for tangled relationships, and document like MongoDB for rich, shape-shifting data. The common thread: trading some relational strictness for flexibility and horizontal scaling—adding servers instead of enlarging one.",
      "A document is a JSON structure: fields whose values may be text, numbers, dates, arrays, or nested documents. A collection groups related documents with no single enforced schema, and a database holds collections. Internally documents are stored as binary BSON, which adds types JSON lacks: ObjectId, Date, Decimal128, and binary data; every document has a unique _id as its primary key.",
      "The core difference is design philosophy: relational normalizes, storing each fact once and joining at read time; document embeds what is read together, reading it once and paying duplication at update time. There is no absolute winner: strict financial transactions and complex many-sided relations lean relational, while variable product catalogs, content, and fast-evolving app data lean document. Many real systems use both (polyglot persistence).",
      "Our companion store for the whole course: products with per-category specs (a laptop with CPU and RAM, a book with pages and author), customers with multiple addresses, and orders with their lines. Relationally this needed many tables and JOINs; here a product is one complete document. But flexibility is not chaos: we will enforce schema discipline with validation and deliberate design patterns in this unit, because 'schemaless' means the schema is your responsibility.",
    ],
    sections: [
      {
        title: {
          ar: "أول مستند: منتج مكتمل في قراءة واحدة",
          en: "First document: a complete product in one read",
        },
        paragraphs: {
          ar: [
            "اتصل بـmongosh ثم اختر قاعدة sanad_store وأدخل منتجًا بمواصفات متداخلة ومصفوفة وسوم. لاحظ أن المجموعة تُنشأ تلقائيًا عند أول إدخال، وأن _id يُولَّد إن لم تقدمه.",
            "قارن: جلب هذا المنتج علائقيًا يحتاج JOIN مع جداول المواصفات والصور والوسوم؛ هنا قراءة واحدة بمفتاح _id أو sku. هذه هي ميزة التجميع (Aggregation of data) التي صُممت المستندات لأجلها.",
          ],
          en: [
            "Connect with mongosh, switch to the sanad_store database, and insert a product with nested specs and a tags array. Notice the collection is created automatically on first insert, and _id is generated if you do not supply it.",
            "Compare: fetching this product relationally needs JOINs with specs, images, and tags tables; here it is one read by _id or sku. This data aggregation is what documents were designed for.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'use sanad_store\ndb.products.insertOne({\n  sku: "LAP-100",\n  name: "SanadBook Pro 14",\n  category: "laptops",\n  price: 1299.0,\n  stock: 40,\n  specs: { cpu: "M-class 8-core", ramGB: 16, storageGB: 512 },\n  tags: ["laptop", "work", "14-inch"],\n  createdAt: new Date()\n})\ndb.products.findOne({ sku: "LAP-100" })',
          explanation: {
            ar: "إدخال منتج بمستند متداخل ومصفوفة ثم قراءته بمفتاح العمل sku.",
            en: "Inserting a product with a nested document and array, then reading it by the business key sku.",
          },
          expectedOutput:
            "{ _id: ObjectId('...'), sku: 'LAP-100', name: 'SanadBook Pro 14', ... }",
        },
        table: {
          title: {
            ar: "قرار: أي نموذج لبياناتك؟",
            en: "Decision: which model for your data?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج منتجات بمواصفات متغيرة",
                "مستندات MongoDB",
                "كل منتج مكتمل بمواصفاته، قراءة واحدة",
              ],
              cellsEn: [
                "Product catalog with variable specs",
                "MongoDB documents",
                "Each product complete with its specs, one read",
              ],
            },
            {
              cellsAr: [
                "دفتر محاسبة بقيود صارمة",
                "علائقية PostgreSQL",
                "سلامة مرجعية ومعاملات وتقارير معقدة",
              ],
              cellsEn: [
                "Accounting ledger with strict constraints",
                "Relational PostgreSQL",
                "Referential integrity, transactions, complex reports",
              ],
            },
            {
              cellsAr: [
                "جلسات وكاش سريع الزوال",
                "مفتاح-قيمة Redis",
                "وصول بمفتاح واحد وسرعة قصوى وانتهاء تلقائي",
              ],
              cellsEn: [
                "Sessions and ephemeral cache",
                "Key-value Redis",
                "Single-key access, extreme speed, automatic expiry",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: _id وObjectId", en: "Note: _id and ObjectId" },
          body: {
            ar: "ObjectId قيمة 12 بايت تحمل طابعًا زمنيًا، فهي فريدة ومرتبة تقريبًا بزمن الإنشاء. يمكنك تقديم _id خاص بك (نص أو رقم) بشرط الفرادة، لكن الافتراضي آمن غالبًا.",
            en: "ObjectId is a 12-byte value embedding a timestamp, so it is unique and roughly creation-ordered. You may supply your own _id (string or number) if unique, but the default is usually safest.",
          },
        },
      },
      {
        title: {
          ar: "BSON: أنواع أغنى من JSON",
          en: "BSON: richer types than JSON",
        },
        paragraphs: {
          ar: [
            "JSON يعرف النص والرقم والمنطقي والمصفوفة والكائن وnull فقط. BSON يضيف Date الحقيقي (لا نص تاريخ)، وObjectId، وDecimal128 للمال بدقة عشرية، وInt32 وInt64 وDouble، وبيانات ثنائية. اختيار النوع الصحيح يحدد صحة المقارنات والفرز والفهارس لاحقًا.",
            "أخطر خطأ مبكر: حفظ التاريخ أو السعر كنص. النص يُفرز أبجديًا لا زمنيًا، وجمع الأسعار النصية مستحيل دون تحويل. احفظ كل قيمة بنوعها الطبيعي منذ أول مستند.",
          ],
          en: [
            "JSON knows only string, number, boolean, array, object, and null. BSON adds a real Date (not a date string), ObjectId, Decimal128 for exact decimal money, Int32, Int64, Double, and binary data. Choosing the right type decides whether comparisons, sorting, and indexes behave later.",
            "The most dangerous early mistake: storing dates or prices as strings. Strings sort alphabetically, not chronologically, and text prices cannot be summed without conversion. Store every value in its natural type from the first document.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.insertOne({\n  sku: "BOOK-200",\n  name: "MongoDB in Practice",\n  category: "books",\n  price: NumberDecimal("39.99"),\n  publishedAt: new Date("2026-01-15T00:00:00Z"),\n  specs: { pages: 420, author: "Lina Haddad", language: "ar" },\n  tags: ["book", "mongodb"]\n})\n// Same collection, different shape: no ALTER TABLE needed',
          explanation: {
            ar: "منتج ثانٍ بشكل مختلف تمامًا في المجموعة نفسها، بسعر عشري دقيق وتاريخ حقيقي.",
            en: "A second product with a completely different shape in the same collection, with exact decimal price and a real date.",
          },
          expectedOutput: "acknowledged: true",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: Compass للاستكشاف",
            en: "Tip: Compass for exploration",
          },
          body: {
            ar: "واجهة Compass تعرض المستندات والمخطط المستنتج والفهارس بصريًا؛ استخدمها للفهم والتحقق، وmongosh للشيفرة القابلة للتكرار والحفظ في Git.",
            en: "Compass shows documents, inferred schema, and indexes visually; use it to understand and verify, and mongosh for repeatable code you keep in Git.",
          },
        },
      },
      {
        title: {
          ar: "متى لا تستخدم MongoDB؟",
          en: "When should you not use MongoDB?",
        },
        paragraphs: {
          ar: [
            "إن كانت بياناتك علاقات كثيفة متعددة الجهات مع تقارير تحليلية معقدة وقيود سلامة صارمة بين كيانات كثيرة، فالعلائقية أنضج وأبسط. وإن احتجت معاملات موزعة معقدة عبر كيانات كثيرة باستمرار، فهذا مؤشر تصميم علائقي. MongoDB تدعم معاملات متعددة المستندات لكنها ليست نقطة قوتها الأولى.",
            "القاعدة العملية: صمّم حول أنماط الوصول (Access Patterns) لا حول الكيانات. اسأل: ما الاستعلامات الأكثر تكرارًا؟ إن كانت «اجلب كيانًا كاملًا بمفتاحه» فالمستندات تتألق؛ وإن كانت «اربط خمسة جداول بطرق لم نتوقعها» فالعلائقية تتألق.",
          ],
          en: [
            "If your data is dense many-sided relations with complex analytical reporting and strict integrity constraints across many entities, relational is more mature and simpler. If you constantly need complex distributed transactions across many entities, that signals a relational design. MongoDB supports multi-document transactions, but they are not its first strength.",
            "The practical rule: design around access patterns, not entities. Ask: what are the most frequent queries? If they are 'fetch a whole entity by its key', documents shine; if they are 'join five tables in ways we did not anticipate', relational shines.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Access-pattern thinking for the store:\n// 1) Product page      -> one document by sku        (document wins)\n// 2) Category listing  -> filter + sort by price     (document + index)\n// 3) Order with lines  -> one order document         (document wins)\n// 4) Finance audit     -> strict multi-entity joins  (relational wins)\ndb.products.countDocuments()\ndb.getCollectionNames()",
          explanation: {
            ar: "التفكير بأنماط الوصول قبل اختيار القاعدة أو شكل المستند.",
            en: "Thinking in access patterns before choosing the database or document shape.",
          },
          expectedOutput: "2\n[ 'products' ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المرونة بلا انضباط دين",
            en: "Warning: flexibility without discipline is debt",
          },
          body: {
            ar: "مستندات بأشكال عشوائية في مجموعة واحدة تجعل كل استعلام تخمينًا. سنثبت شكلًا متفقًا عليه لكل مجموعة ونفرضه بالتحقق في درس لاحق من هذه الوحدة.",
            en: "Randomly shaped documents in one collection make every query a guess. We will fix an agreed shape per collection and enforce it with validation later in this unit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ تصميم الجداول كما هو",
          en: "Mistake: copying the table design as-is",
        },
        body: {
          ar: "مجموعات منفصلة لكل جدول وربط يدوي في الشيفرة يلغي ميزة المستندات ويضاعف الرحلات. صمّم حول ما يُقرأ معًا.",
          en: "Separate collections per table with manual joins in code cancels the document advantage and multiplies round trips. Design around what is read together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التواريخ والأسعار كنصوص",
          en: "Mistake: dates and prices as strings",
        },
        body: {
          ar: "النص يكسر الفرز والمقارنة والتجميع. استخدم Date وNumberDecimal أو أعدادًا صحيحة بالقرش.",
          en: "Strings break sorting, comparison, and aggregation. Use Date and NumberDecimal, or integer minor units.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فتح Atlas للعالم كله",
          en: "Mistake: opening Atlas to the whole world",
        },
        body: {
          ar: "قائمة سماح IP ‏0.0.0.0/0 مع كلمة مرور ضعيفة دعوة للاختراق والابتزاز. قيّد العناوين واستخدم كلمة مرور قوية وحسابًا بأقل امتياز.",
          en: "An IP allowlist of 0.0.0.0/0 with a weak password invites breach and ransom. Restrict addresses, use a strong password, and a least-privilege user.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجك الأول بشكلين",
          en: "Exercise: your first product, two shapes",
        },
        prompt: {
          ar: "أدخل منتجين من فئتين مختلفتين بمواصفات مختلفة في مجموعة products، ثم اعرض كل المنتجات وعدّها.",
          en: "Insert two products from different categories with different specs into products, then list and count all products.",
        },
        requirements: {
          ar: [
            "سعر كل منتج رقم أو NumberDecimal لا نص.",
            "لكل منتج مصفوفة tags ومستند specs متداخل.",
          ],
          en: [
            "Each price is a number or NumberDecimal, not a string.",
            "Each product has a tags array and a nested specs document.",
          ],
        },
        hint: {
          ar: "insertMany تدخل مصفوفة مستندات دفعة واحدة.",
          en: "insertMany inserts an array of documents at once.",
        },
        solution: {
          language: "javascript",
          code: 'db.products.insertMany([\n  { sku: "PHN-300", name: "SanadPhone", category: "phones",\n    price: 699, stock: 120, specs: { screenInch: 6.7, ramGB: 12 },\n    tags: ["phone", "5g"], createdAt: new Date() },\n  { sku: "CHR-400", name: "Ergo Chair", category: "furniture",\n    price: 249, stock: 15, specs: { material: "mesh", warrantyYears: 5 },\n    tags: ["chair", "office"], createdAt: new Date() }\n])\ndb.products.find().toArray()\ndb.products.countDocuments()',
          explanation: {
            ar: "شكلان مختلفان في مجموعة واحدة دون أي تعديل مخطط.",
            en: "Two different shapes in one collection with no schema change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار نموذج لثلاثة أنظمة",
          en: "Exercise: model choice for three systems",
        },
        prompt: {
          ar: "اختر النموذج الأنسب وبرّر بسطر: (أ) تطبيق ملاحظات بمستندات غنية ووسوم، (ب) نظام بنكي بتحويلات وقيود، (ج) شبكة اجتماعية بصداقات واقتراحات أصدقاء الأصدقاء.",
          en: "Choose the best model and justify in one line: (a) a notes app with rich documents and tags, (b) a banking system with transfers and constraints, (c) a social network with friendships and friend-of-friend suggestions.",
        },
        requirements: {
          ar: ["تبرير بنمط الوصول لا بالموضة.", "ذكر متى يتغير القرار."],
          en: [
            "Justify by access pattern, not fashion.",
            "State when the decision would flip.",
          ],
        },
        hint: {
          ar: "اسأل: ما الاستعلام الأكثر تكرارًا في كل نظام؟",
          en: "Ask: what is the most frequent query in each system?",
        },
        solution: {
          language: "javascript",
          code: "// (a) Document: a note is fetched whole by id with tags embedded.\n// (b) Relational: strict integrity + multi-entity transactions dominate.\n// (c) Graph: friend-of-friend is a multi-hop traversal.\n// Flip example: if (a) grows complex cross-note reporting,\n// add a relational/analytics store beside MongoDB (polyglot).",
          explanation: {
            ar: "القرار يتبع نمط الوصول وطبيعة العلاقات، لا اسم التقنية الرائج.",
            en: "The decision follows access patterns and relation shape, not the fashionable name.",
          },
        },
      },
    ],
    takeawaysAr: [
      "NoSQL عائلات، والمستندية منها لبيانات غنية متغيرة الشكل.",
      "المستند JSON يُخزَّن BSON بأنواع أغنى و_id فريد.",
      "العلائقية تُطبّع وتربط عند القراءة، والمستندية تُضمّن وتقرأ مرة واحدة.",
      "صمّم حول أنماط الوصول لا الكيانات، واختر بصدق.",
      "المرونة مسؤولية: شكل متفق عليه لكل مجموعة منذ اليوم الأول.",
    ],
    takeawaysEn: [
      "NoSQL is families; the document family fits rich, variable-shaped data.",
      "A JSON document is stored as BSON with richer types and a unique _id.",
      "Relational normalizes and joins at read; document embeds and reads once.",
      "Design around access patterns, not entities, and choose honestly.",
      "Flexibility is responsibility: an agreed shape per collection from day one.",
    ],
    glossary: [
      {
        term: "Document",
        definition: {
          ar: "مستند: بنية JSON بحقول وقيم متداخلة.",
          en: "A JSON structure of fields and nested values.",
        },
      },
      {
        term: "Collection",
        definition: {
          ar: "مجموعة: حاوية مستندات متقاربة بلا مخطط مفروض.",
          en: "A container of related documents with no enforced schema.",
        },
      },
      {
        term: "BSON",
        definition: {
          ar: "الصيغة الثنائية للمستندات بأنواع إضافية كالتاريخ وObjectId.",
          en: "Binary document format with extra types like Date and ObjectId.",
        },
      },
      {
        term: "Access pattern",
        definition: {
          ar: "نمط الوصول: الاستعلامات الفعلية المتكررة التي يُصمم حولها.",
          en: "The actual frequent queries you design around.",
        },
      },
      {
        term: "Polyglot persistence",
        definition: {
          ar: "استخدام أكثر من نموذج قاعدة بيانات في النظام نفسه.",
          en: "Using more than one database model in the same system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: first store documents\nuse sanad_store\ndb.products.insertOne({\n  sku: "LAP-100", name: "SanadBook Pro 14", category: "laptops",\n  price: 1299, stock: 40,\n  specs: { cpu: "8-core", ramGB: 16, storageGB: 512 },\n  tags: ["laptop", "work"], createdAt: new Date()\n})\ndb.products.findOne({ sku: "LAP-100" })',
    quiz: [
      {
        questionAr:
          "كتالوج منتجات لكل فئة مواصفات مختلفة، وصفحة المنتج تُجلب كاملة آلاف المرات. الأنسب؟",
        questionEn:
          "A product catalog where each category has different specs, and the product page is fetched whole thousands of times. Best fit?",
        optionsAr: [
          "مستندات MongoDB بمواصفات مضمّنة",
          "جدول واحد بأعمدة لكل مواصفة ممكنة",
          "ملف نصي لكل منتج",
          "مفتاح-قيمة بقيم نصية فقط",
        ],
        optionsEn: [
          "MongoDB documents with embedded specs",
          "One table with a column for every possible spec",
          "A text file per product",
          "Key-value with string values only",
        ],
        answer: 0,
        explanationAr:
          "شكل متغير وقراءة كيان كامل بمفتاحه هو ملعب المستندات الأول.",
        explanationEn:
          "Variable shape plus whole-entity reads by key is the document model's home turf.",
      },
      {
        questionAr:
          'حفظت تاريخ الإنشاء كنص "2026-1-5" و"2026-12-1" ثم فرزت. المشكلة؟',
        questionEn:
          'You stored creation dates as strings "2026-1-5" and "2026-12-1", then sorted. The problem?',
        optionsAr: [
          "لا مشكلة، النص يُفرز زمنيًا دائمًا",
          "الفرز أبجدي فيتقدّم ديسمبر على يناير؛ استخدم Date الحقيقي",
          "MongoDB ترفض النصوص في الفرز",
          "يجب حذف الحقل",
        ],
        optionsEn: [
          "No problem, strings always sort chronologically",
          "Sorting is alphabetical, so December precedes January; use a real Date",
          "MongoDB refuses strings in sorting",
          "The field must be deleted",
        ],
        answer: 1,
        explanationAr:
          "النوع يحدد دلالة الفرز والمقارنة؛ التاريخ الحقيقي يُفرز زمنيًا.",
        explanationEn:
          "Type defines sort and comparison semantics; a real Date sorts chronologically.",
      },
      {
        questionAr:
          "نظام تحويلات بنكية بقيود سلامة صارمة وتقارير ربط معقدة متعددة الجهات. القرار الصادق؟",
        questionEn:
          "A bank transfer system with strict integrity constraints and complex many-sided join reporting. The honest choice?",
        optionsAr: [
          "MongoDB لأنها الأحدث",
          "ملفات JSON على القرص",
          "قاعدة علائقية كـPostgreSQL",
          "مفتاح-قيمة",
        ],
        optionsEn: [
          "MongoDB because it is newer",
          "JSON files on disk",
          "A relational database like PostgreSQL",
          "Key-value",
        ],
        answer: 2,
        explanationAr:
          "السلامة المرجعية والمعاملات والتقارير المعقدة قوة العلائقية الناضجة.",
        explanationEn:
          "Referential integrity, transactions, and complex reporting are relational's mature strength.",
      },
      {
        questionAr: "أدخلت مستندًا بلا _id. ماذا يحدث؟",
        questionEn: "You inserted a document without _id. What happens?",
        optionsAr: [
          "يُرفض الإدخال",
          "يُحفظ بلا هوية",
          "يُستخدم الاسم مفتاحًا",
          "يُولَّد ObjectId فريد تلقائيًا",
        ],
        optionsEn: [
          "The insert is rejected",
          "It is stored with no identity",
          "The name becomes the key",
          "A unique ObjectId is generated automatically",
        ],
        answer: 3,
        explanationAr: "كل مستند له _id فريد؛ إن لم تقدمه تولّده MongoDB.",
        explanationEn:
          "Every document has a unique _id; if you do not supply it, MongoDB generates one.",
      },
    ],
  },
  {
    slug: "crud-insert-find-filters",
    titleAr:
      "عمليات CRUD والاستعلام (Query): إدخال وقراءة ومرشحات (Filters) وإسقاط (Projection)",
    titleEn: "CRUD and querying: insert, read, filters, and projection",
    summaryAr:
      "قلب العمل اليومي مع MongoDB: insertOne وinsertMany، وfind بمرشحات مقارنة ومنطق، وإسقاط الحقول المطلوبة فقط، وفرز وحدّ وتخطٍّ لترقيم الصفحات، والمؤشر (Cursor) وكيف تستهلكه دون إغراق الذاكرة. نستعلم عن متجرنا بأسئلة عمل حقيقية: منتجات فئة بسعر، ومتوفرة، ومرتبة.",
    summaryEn:
      "The daily core of MongoDB work: insertOne and insertMany, find with comparison and logic filters, projecting only needed fields, sort, limit, and skip for pagination, and the cursor—how to consume it without flooding memory. We query our store with real business questions: category products by price, in stock, sorted.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/crud/",
    prerequisitesAr: [
      "الدرس السابق: نموذج المستند وأول منتجات المتجر.",
      "تعرف WHERE وORDER BY وLIMIT من SQL؛ سنقابلها بمقابلاتها المستندية.",
    ],
    prerequisitesEn: [
      "Previous lesson: the document model and the store's first products.",
      "You know WHERE, ORDER BY, and LIMIT from SQL; we meet their document counterparts.",
    ],
    objectivesAr: [
      "إدخال مستندات مفردة ومجموعات وفهم نتيجة الإدخال وأخطاء التكرار.",
      "بناء مرشحات مقارنة ومنطق وعضوية قوائم.",
      "إسقاط الحقول المطلوبة فقط وتقليل حجم النتيجة.",
      "الفرز والحد والتخطي وترقيم صفحات حتمي.",
      "استهلاك المؤشر بوعي بالذاكرة والدفعات.",
    ],
    objectivesEn: [
      "Insert single and many documents and understand results and duplicate errors.",
      "Build comparison, logic, and list-membership filters.",
      "Project only needed fields and shrink result size.",
      "Sort, limit, skip, and paginate deterministically.",
      "Consume the cursor with awareness of memory and batches.",
    ],
    explanationAr: [
      'المرشح (Filter) مستند يصف الشروط: { category: "laptops", price: { $lt: 1500 } } يعني فئة لابتوبات وسعر أقل من 1500، والحقول المتعددة تُربط بـAND ضمنيًا. عوامل المقارنة $gt و$gte و$lt و$lte و$ne و$in و$nin، والمنطق الصريح $or و$and و$not و$nor عند الحاجة. لاحظ أن المرشح نفسه مستند، فالاستعلام بيانات لا نص يُبنى بالدمج — وهذا أساس الأمان ضد الحقن لاحقًا.',
      "الإسقاط (Projection) يختار الحقول العائدة: { name: 1, price: 1, _id: 0 } يعيد الاسم والسعر فقط. جلب المستند كاملًا لعرض قائمة أسماء إهدار شبكة وذاكرة، وقد يسرّب حقولًا داخلية. القاعدة كـSQL: سمِّ ما تحتاجه. والإسقاط مع فهرس مناسب قد يمكّن استعلامًا مغطى (Covered Query) يُجاب من الفهرس وحده دون لمس المستندات.",
      "الفرز sort({ price: 1 }) تصاعدي و-1 تنازلي، وبلا فرز لا ترتيب مضمونًا كـSQL تمامًا. الحد limit والتخطي skip يصنعان ترقيم صفحات، لكن skip العميق مكلف لأنه يعدّ ويتجاهل، والترقيم بالمفتاح (Keyset Pagination) بشرط «أكبر من آخر قيمة رأيتها» أسرع وأثبت عند الإدخال المتزامن. أضف دائمًا مفتاح فرز فريدًا كـ_id كاسر تعادل لترتيب حتمي.",
      "find لا تعيد مصفوفة بل مؤشرًا (Cursor) يجلب النتائج دفعات من الخادم؛ toArray() تجمعها كلها في الذاكرة فتصلح للصغير فقط. في الشيفرة الحقيقية عالِج تدريجيًا أو حدّد limit دائمًا. وfindOne تعيد أول مطابق أو null، وcountDocuments تعدّ بمرشح، وdistinct تجلب قيمًا فريدة لحقل كالفئات.",
    ],
    explanationEn: [
      'A filter is a document describing conditions: { category: "laptops", price: { $lt: 1500 } } means laptops category and price under 1500, with multiple fields implicitly ANDed. Comparison operators are $gt, $gte, $lt, $lte, $ne, $in, $nin, with explicit logic $or, $and, $not, $nor when needed. Note the filter itself is a document—queries are data, not string-built text—which is the foundation of injection safety later.',
      "Projection selects returned fields: { name: 1, price: 1, _id: 0 } returns name and price only. Fetching whole documents to show a name list wastes network and memory and may leak internal fields. The rule mirrors SQL: name what you need. Projection with a suitable index can enable a covered query answered from the index alone without touching documents.",
      "sort({ price: 1 }) is ascending, -1 descending, and without sort no order is guaranteed, exactly like SQL. limit and skip make pagination, but deep skip is costly because it counts and discards; keyset pagination—'greater than the last value seen'—is faster and stable under concurrent inserts. Always add a unique sort key like _id as tiebreaker for deterministic order.",
      "find returns not an array but a cursor fetching results in batches from the server; toArray() collects everything into memory, suitable only for small results. In real code process incrementally or always set a limit. findOne returns the first match or null, countDocuments counts with a filter, and distinct fetches unique values of a field like categories.",
    ],
    sections: [
      {
        title: {
          ar: "أسئلة عمل بمرشحات",
          en: "Business questions with filters",
        },
        paragraphs: {
          ar: [
            "«لابتوبات أو هواتف بأقل من 1000 ومتوفرة» تترجم لمرشح فيه $in للفئات ومقارنة سعر ومخزون. لاحظ أن $in تقابل IN في SQL، وأن الشروط المتجاورة AND ضمنية.",
            "اختبر مرشحك بعدّ النتائج أولًا بـcountDocuments قبل جلبها، عادة تحميك من نتائج ضخمة غير متوقعة في الإنتاج.",
          ],
          en: [
            "'Laptops or phones under 1000 and in stock' becomes a filter with $in for categories plus price and stock comparisons. Note $in mirrors SQL's IN, and adjacent conditions are implicit AND.",
            "Test your filter by counting with countDocuments before fetching—a habit protecting you from unexpectedly huge results in production.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.find(\n  { category: { $in: ["laptops", "phones"] },\n    price: { $lt: 1000 }, stock: { $gt: 0 } },\n  { name: 1, price: 1, stock: 1, _id: 0 }\n).sort({ price: 1 }).limit(20)',
          explanation: {
            ar: "مرشح وإسقاط وفرز وحد في استعلام واحد مقروء.",
            en: "Filter, projection, sort, and limit in one readable query.",
          },
          expectedOutput: "[ { name: 'SanadPhone', price: 699, stock: 120 } ]",
        },
        table: {
          title: {
            ar: "قرار: أي أداة قراءة؟",
            en: "Decision: which read tool?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منتج واحد بمفتاحه",
                "findOne",
                "أول مطابق أو null، بلا مؤشر",
              ],
              cellsEn: [
                "One product by its key",
                "findOne",
                "First match or null, no cursor",
              ],
            },
            {
              cellsAr: [
                "قائمة معروضة بترقيم",
                "find + sort + limit",
                "إسقاط خفيف وترتيب حتمي",
              ],
              cellsEn: [
                "A displayed paginated list",
                "find + sort + limit",
                "Light projection, deterministic order",
              ],
            },
            {
              cellsAr: [
                "عدد المطابقات فقط",
                "countDocuments",
                "عدّ دون جلب المستندات",
              ],
              cellsEn: [
                "Only how many match",
                "countDocuments",
                "Count without fetching documents",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ المرشح كجملة",
            en: "Tip: read the filter as a sentence",
          },
          body: {
            ar: "كل حقل شرط، وكل عامل يبدأ بـ$ سؤال عن الحقل. إن لم تستطع قراءته جملة عربية واضحة فبسّطه قبل تشغيله.",
            en: "Each field is a condition, each $-operator a question about the field. If you cannot read it as a clear sentence, simplify before running.",
          },
        },
      },
      {
        title: {
          ar: "ترقيم الصفحات دون مفاجآت",
          en: "Pagination without surprises",
        },
        paragraphs: {
          ar: [
            "صفحة ثانية بحجم 20: sort ثم skip(20) ثم limit(20). لكن منتجًا جديدًا يُدخل أثناء التصفح قد يزيح النتائج فيتكرر عنصر أو يختفي. الترقيم بالمفتاح يثبّت نقطة البداية بقيمة آخر عنصر.",
            "للصفحات العميقة في كتالوج ضخم، skip(100000) يجعل الخادم يعدّ مئة ألف مستند ليرميها. شرط «price أكبر من آخر سعر مع _id كاسر تعادل» يقفز مباشرة عبر الفهرس.",
          ],
          en: [
            "Page two of size 20: sort, then skip(20), then limit(20). But a product inserted mid-browsing can shift results, repeating or hiding an item. Keyset pagination anchors the start at the last item's value.",
            "For deep pages in a huge catalog, skip(100000) makes the server count a hundred thousand documents to discard them. A condition 'price greater than last price, with _id tiebreaker' jumps straight through the index.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Keyset pagination: remember last { price, _id } of the page\nconst last = { price: 699, _id: ObjectId("...") };\ndb.products.find({\n  $or: [\n    { price: { $gt: last.price } },\n    { price: last.price, _id: { $gt: last._id } }\n  ]\n}).sort({ price: 1, _id: 1 }).limit(20)',
          explanation: {
            ar: "ترقيم بالمفتاح ثابت وسريع مهما عمقت الصفحة.",
            en: "Keyset pagination: stable and fast however deep the page.",
          },
          expectedOutput: "next 20 products after the anchor",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فرز بلا كاسر تعادل",
            en: "Warning: sorting without a tiebreaker",
          },
          body: {
            ar: "أسعار متساوية كثيرة وفرز بالسعر وحده يعني ترتيبًا غير حتمي بين الصفحات. أضف _id دائمًا مفتاحًا أخيرًا.",
            en: "Many equal prices sorted by price alone means nondeterministic order across pages. Always append _id as the final key.",
          },
        },
      },
      {
        title: {
          ar: "الإدخال الجماعي وأخطاؤه",
          en: "Bulk insert and its errors",
        },
        paragraphs: {
          ar: [
            "insertMany تدخل مصفوفة وتعيد المعرفات. افتراضيًا مرتبة (Ordered): تتوقف عند أول خطأ كتكرار _id فلا يدخل ما بعده. بخيار ordered:false تكمل الباقي وتجمع الأخطاء — مناسب لاستيراد بيانات كبيرة تريد أقصى نجاح منها.",
            "خطأ المفتاح المكرر (Duplicate Key, code 11000) صديقك: يعني أن قيد فرادة حماك. تعامل معه في الشيفرة كحالة متوقعة لا كارثة، واعرض رسالة مفهومة للمستخدم.",
          ],
          en: [
            "insertMany inserts an array and returns ids. By default it is ordered: it stops at the first error such as a duplicate _id, and later documents do not enter. With ordered:false it continues and collects errors—right for large imports where you want maximum success.",
            "The duplicate key error (code 11000) is your friend: a uniqueness constraint protected you. Handle it in code as an expected case, not a catastrophe, and show the user a clear message.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'try {\n  db.products.insertMany([\n    { sku: "TAB-500", name: "SanadTab", category: "tablets", price: 449, stock: 60 },\n    { sku: "LAP-100", name: "Duplicate", category: "laptops", price: 1, stock: 1 }\n  ], { ordered: false });\n} catch (e) {\n  print("inserted:", e.result?.nInserted, "errors:", e.writeErrors?.length);\n}',
          explanation: {
            ar: "إدخال جماعي غير مرتب يكمل رغم خطأ واحد ويبلّغ عنه.",
            en: "Unordered bulk insert continues past one error and reports it.",
          },
          expectedOutput: "inserted: 1 errors: 1 (if sku has a unique index)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الفرادة تحتاج فهرسًا",
            en: "Note: uniqueness needs an index",
          },
          body: {
            ar: "sku لا يصبح فريدًا تلقائيًا؛ الفرادة تأتي من فهرس فريد (Unique Index) سنبنيه في درس الفهارس. _id وحده فريد افتراضيًا.",
            en: "sku is not automatically unique; uniqueness comes from a unique index we build in the indexes lesson. Only _id is unique by default.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: find بلا limit في الإنتاج",
          en: "Mistake: find without limit in production",
        },
        body: {
          ar: "مجموعة تنمو لمليون مستند تعني ذاكرة وشبكة منهارتين. حدّد دائمًا أو عالِج بالمؤشر تدريجيًا.",
          en: "A collection growing to a million documents means collapsed memory and network. Always limit or process via cursor incrementally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: $or بلا أقواس منطقية واعية",
          en: "Mistake: careless $or logic",
        },
        body: {
          ar: "خلط $or مع شروط مجاورة يغيّر المعنى بصمت. اكتب المنطق صريحًا واختبر بعدّ النتائج.",
          en: "Mixing $or with adjacent conditions silently changes meaning. Write logic explicitly and test by counting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جلب المستند كاملًا لقائمة",
          en: "Mistake: fetching whole documents for a list",
        },
        body: {
          ar: "حقول ثقيلة كالوصف والصور تُبطئ القائمة وتسرّب داخليًا. أسقِط ما تعرضه فقط.",
          en: "Heavy fields like descriptions and images slow lists and leak internals. Project only what you display.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجات متوفرة رخيصة",
          en: "Exercise: cheap in-stock products",
        },
        prompt: {
          ar: "اعرض أسماء وأسعار المنتجات المتوفرة (stock أكبر من 0) بسعر 500 أو أقل، مرتبة بالسعر تصاعديًا، أول 10 فقط.",
          en: "Show names and prices of in-stock products (stock above 0) priced 500 or less, sorted by price ascending, first 10 only.",
        },
        requirements: {
          ar: ["إسقاط الاسم والسعر فقط دون _id.", "فرز حتمي بكاسر تعادل."],
          en: [
            "Project name and price only, without _id.",
            "Deterministic sort with a tiebreaker.",
          ],
        },
        hint: {
          ar: "$lte تعني أصغر من أو يساوي.",
          en: "$lte means less than or equal.",
        },
        solution: {
          language: "javascript",
          code: "db.products.find(\n  { stock: { $gt: 0 }, price: { $lte: 500 } },\n  { name: 1, price: 1, _id: 0 }\n).sort({ price: 1, _id: 1 }).limit(10)",
          explanation: {
            ar: "مرشح شرطين وإسقاط خفيف وفرز حتمي وحدّ آمن.",
            en: "Two-condition filter, light projection, deterministic sort, safe limit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فئات المتجر وعدد كل فئة يدويًا",
          en: "Exercise: store categories, counted manually",
        },
        prompt: {
          ar: "اجلب الفئات الفريدة، ثم عدّ منتجات كل فئة بـcountDocuments لكل فئة، وقارن المجموع بعدد المنتجات الكلي.",
          en: "Fetch the distinct categories, count products per category with countDocuments, and compare the sum to the total product count.",
        },
        requirements: {
          ar: [
            "استخدام distinct للفئات.",
            "التحقق أن مجموع الفئات يساوي الكلي.",
          ],
          en: [
            "Use distinct for categories.",
            "Verify category counts sum to the total.",
          ],
        },
        hint: {
          ar: 'db.products.distinct("category") نقطة البداية.',
          en: 'db.products.distinct("category") is the starting point.',
        },
        solution: {
          language: "javascript",
          code: 'const cats = db.products.distinct("category");\nlet sum = 0;\nfor (const c of cats) {\n  const n = db.products.countDocuments({ category: c });\n  print(c, n); sum += n;\n}\nprint("sum", sum, "total", db.products.countDocuments());',
          explanation: {
            ar: "فحص اتساق بسيط يكشف منتجات بلا فئة فورًا.",
            en: "A simple consistency check exposing category-less products immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المرشح مستند شروط، والحقول المتعددة AND ضمنية.",
      "الإسقاط يسمّي الحقول العائدة ويحمي الأداء والخصوصية.",
      "بلا فرز لا ترتيب، وبلا كاسر تعادل لا حتمية.",
      "skip العميق مكلف؛ الترقيم بالمفتاح أسرع وأثبت.",
      "find مؤشر دفعات، وtoArray للصغير فقط.",
    ],
    takeawaysEn: [
      "A filter is a condition document; multiple fields are implicit AND.",
      "Projection names returned fields, protecting performance and privacy.",
      "No sort, no order; no tiebreaker, no determinism.",
      "Deep skip is costly; keyset pagination is faster and stabler.",
      "find is a batched cursor; toArray is for small results only.",
    ],
    glossary: [
      {
        term: "Filter",
        definition: {
          ar: "مرشح: مستند شروط يصف المستندات المطلوبة.",
          en: "A condition document describing wanted documents.",
        },
      },
      {
        term: "Projection",
        definition: {
          ar: "إسقاط: اختيار الحقول العائدة في النتيجة.",
          en: "Choosing which fields return in the result.",
        },
      },
      {
        term: "Cursor",
        definition: {
          ar: "مؤشر: جالب نتائج دفعات من الخادم عند الطلب.",
          en: "A batched result fetcher pulling from the server on demand.",
        },
      },
      {
        term: "Keyset pagination",
        definition: {
          ar: "ترقيم بالمفتاح: الصفحة التالية بعد آخر قيمة مرئية.",
          en: "Next page anchored after the last seen value.",
        },
      },
      {
        term: "Duplicate key",
        definition: {
          ar: "مفتاح مكرر: خطأ 11000 عند خرق قيد فرادة.",
          en: "Error 11000 when a uniqueness constraint is violated.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: filter, project, sort, limit\ndb.products.find(\n  { category: { $in: ["laptops", "phones"] }, price: { $lt: 1000 }, stock: { $gt: 0 } },\n  { name: 1, price: 1, _id: 0 }\n).sort({ price: 1, _id: 1 }).limit(20)',
    quiz: [
      {
        questionAr:
          "تريد صفحة منتجات تعرض الاسم والسعر فقط من مستندات ضخمة. الأصح؟",
        questionEn:
          "You want a product page showing only name and price from huge documents. Best?",
        optionsAr: [
          "find بلا إسقاط ثم تجاهل الباقي في الواجهة",
          "find بإسقاط { name: 1, price: 1, _id: 0 } وlimit",
          "جلب الكل بـtoArray وتصفيته في المتصفح",
          "حذف الحقول الثقيلة من القاعدة",
        ],
        optionsEn: [
          "find without projection, ignore the rest in the UI",
          "find with projection { name: 1, price: 1, _id: 0 } and a limit",
          "Fetch all with toArray and filter in the browser",
          "Delete the heavy fields from the database",
        ],
        answer: 1,
        explanationAr:
          "الإسقاط والحدّ ينقلان ما تحتاجه فقط عبر الشبكة والذاكرة.",
        explanationEn:
          "Projection and limit move only what you need across network and memory.",
      },
      {
        questionAr:
          "كتالوج بمليون منتج وترقيم يصل للصفحة 5000 ببطء شديد مع skip. الحل المهني؟",
        questionEn:
          "A million-product catalog paginating to page 5000 crawls with skip. The professional fix?",
        optionsAr: [
          "زيادة ذاكرة الخادم فقط",
          "حذف الفرز",
          "الترقيم بالمفتاح بعد آخر قيمة مرئية مع فهرس",
          "limit أكبر",
        ],
        optionsEn: [
          "Only add server memory",
          "Remove sorting",
          "Keyset pagination after the last seen value, with an index",
          "A larger limit",
        ],
        answer: 2,
        explanationAr: "skip يعدّ ويرمي؛ شرط المفتاح يقفز عبر الفهرس مباشرة.",
        explanationEn:
          "skip counts and discards; a key condition jumps through the index directly.",
      },
      {
        questionAr:
          "insertMany مرتبة واجهت _id مكررًا في المستند الثالث من خمسة. ماذا دخل؟",
        questionEn:
          "Ordered insertMany hit a duplicate _id at document three of five. What entered?",
        optionsAr: [
          "الخمسة كلها",
          "لا شيء إطلاقًا",
          "الأخيران فقط",
          "الأولان فقط وتوقف عند الخطأ",
        ],
        optionsEn: [
          "All five",
          "Nothing at all",
          "Only the last two",
          "Only the first two; it stopped at the error",
        ],
        answer: 3,
        explanationAr:
          "الوضع المرتب يتوقف عند أول خطأ؛ غير المرتب يكمل ويجمع الأخطاء.",
        explanationEn:
          "Ordered mode stops at the first error; unordered continues and collects errors.",
      },
      {
        questionAr:
          'مرشح { category: "books", price: { $lt: 50 } } يعني منطقيًا؟',
        questionEn:
          'The filter { category: "books", price: { $lt: 50 } } logically means?',
        optionsAr: [
          "كتب وسعرها أقل من 50 معًا (AND ضمنية)",
          "كتب أو سعر أقل من 50",
          "كل الكتب مهما كان السعر",
          "لا شيء حتى تضيف $and",
        ],
        optionsEn: [
          "Books AND price under 50 (implicit AND)",
          "Books OR price under 50",
          "All books regardless of price",
          "Nothing until you add $and",
        ],
        answer: 0,
        explanationAr: "الحقول المتعددة في المرشح تُربط بـAND ضمنيًا.",
        explanationEn: "Multiple filter fields are implicitly ANDed.",
      },
    ],
  },
  {
    slug: "update-delete-upsert-bulk",
    titleAr:
      "التعديل والحذف (Update & Delete): عوامل التحديث وUpsert والعمليات الجماعية (Bulk)",
    titleEn: "Update and delete: update operators, upsert, and bulk operations",
    summaryAr:
      "تعديل المستندات بأمان: $set و$unset و$inc و$push و$pull و$addToSet، والفرق بين updateOne وupdateMany والاستبدال الكامل، وupsert الذي يُدخل إن غاب، وحذف محروس، وbulkWrite لعمليات مختلطة في رحلة واحدة، ونتيجة كل عملية وكيف تقرأ matched وmodified.",
    summaryEn:
      "Modifying documents safely: $set, $unset, $inc, $push, $pull, and $addToSet; updateOne versus updateMany versus full replacement; upsert that inserts when absent; guarded deletes; bulkWrite for mixed operations in one round trip; and reading matched versus modified in every result.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/crud/#update-operations",
    prerequisitesAr: [
      "الدرس السابق: مرشحات find وإسقاط وفرز.",
      "منتجات المتجر موجودة بأسعار ومخزون ووسوم.",
    ],
    prerequisitesEn: [
      "Previous lesson: find filters, projection, and sorting.",
      "Store products exist with prices, stock, and tags.",
    ],
    objectivesAr: [
      "تعديل حقول بعوامل $set و$inc و$unset دون مسح المستند.",
      "التعامل مع المصفوفات بـ$push و$pull و$addToSet وموضعيًا بـ$[] وarrayFilters.",
      "التمييز بين updateOne وupdateMany وreplaceOne.",
      "استخدام upsert لبناء عدّادات ومزامنة آمنة من التكرار.",
      "حذف محروس وbulkWrite وقراءة نتائج العمليات.",
    ],
    objectivesEn: [
      "Modify fields with $set, $inc, $unset without wiping the document.",
      "Handle arrays with $push, $pull, $addToSet, and positionally with $[] and arrayFilters.",
      "Distinguish updateOne, updateMany, and replaceOne.",
      "Use upsert for counters and idempotent sync.",
      "Guarded deletes, bulkWrite, and reading operation results.",
    ],
    explanationAr: [
      "عامل التحديث (Update Operator) يصف تغييرًا جزئيًا: $set يضع قيمة، و$unset يحذف حقلًا، و$inc يزيد رقمًا ذريًا، و$mul يضرب، و$min و$max يبقيان الأصغر أو الأكبر، و$currentDate يختم الوقت. الذرية هنا جوهرية: $inc على المخزون يقرأ ويزيد ويكتب كعملية واحدة لا تتخللها عملية أخرى، فلا تضيع زيادات متزامنة كما في قراءة-ثم-كتابة من التطبيق.",
      "المصفوفات لها عواملها: $push يضيف (مع $each و$slice و$sort لضبط الحجم والترتيب)، و$addToSet يضيف إن غاب فقط، و$pull يحذف المطابق، و$pop يحذف طرفًا. والتعديل الموضعي: $ يعدّل أول عنصر مطابق لشرط المرشح، و$[] يعدّل كل العناصر، و$[elem] مع arrayFilters يعدّل العناصر المطابقة لشرط دقيق — بهذا تعدّل بندًا واحدًا داخل طلب دون إعادة كتابة الطلب كله.",
      "updateOne يعدّل أول مطابق، وupdateMany كل المطابقين، وreplaceOne يستبدل المستند كاملًا بمستند جديد (يبقى _id). الاستبدال خطير إن نسيت حقلًا: يختفي. القاعدة: تعديل جزئي بالعوامل افتراضيًا، واستبدال فقط حين تملك النسخة الكاملة الموثوقة. وكل عملية تعيد matchedCount وmodifiedCount وفرقهما يخبرك إن كان التعديل غيّر شيئًا فعلًا.",
      "upsert خيار يجمع: عدّل إن وُجد وأدخل إن غاب، في عملية ذرية واحدة. به تبني عدّاد مشاهدات يومي ومواصفات مزامنة لا تتكرر عند إعادة التشغيل (Idempotency). والحذف deleteOne وdeleteMany بمرشح دقيق دائمًا؛ وحذف بلا مرشح يفرّغ المجموعة. وbulkWrite تجمع عمليات مختلطة في رحلة شبكية واحدة مرتبة أو غير مرتبة.",
    ],
    explanationEn: [
      "An update operator describes a partial change: $set assigns, $unset removes a field, $inc atomically increments, $mul multiplies, $min and $max keep the smaller or larger, $currentDate stamps time. Atomicity is essential: $inc on stock reads, adds, and writes as one indivisible operation, so concurrent increments are not lost as in app-side read-then-write.",
      "Arrays have their operators: $push appends (with $each, $slice, $sort to bound size and order), $addToSet adds only if absent, $pull removes matches, $pop removes an end. Positional updates: $ modifies the first element matching the filter, $[] modifies all elements, and $[elem] with arrayFilters modifies elements matching a precise condition—so you edit one line inside an order without rewriting the whole order.",
      "updateOne modifies the first match, updateMany all matches, and replaceOne replaces the whole document with a new one (_id stays). Replacement is dangerous if you forget a field: it vanishes. The rule: partial operator updates by default, replacement only when you hold the trusted complete version. Every operation returns matchedCount and modifiedCount, and their difference tells you whether anything actually changed.",
      "upsert combines: update if present, insert if absent, in one atomic operation. With it you build daily view counters and sync that does not duplicate on rerun (idempotency). Deletes are deleteOne and deleteMany, always with a precise filter; a filterless delete empties the collection. bulkWrite batches mixed operations into one network round trip, ordered or unordered.",
    ],
    sections: [
      {
        title: {
          ar: "مخزون وسعر ووسوم بعوامل ذرية",
          en: "Stock, price, and tags with atomic operators",
        },
        paragraphs: {
          ar: [
            "بيع قطعة: $inc على stock بمقدار -1 بشرط stock أكبر من صفر في المرشح نفسه، فلا يباع ما نفد حتى تحت التزامن. إن كان matched صفرًا فالمنتج نافد أو غير موجود — قرار عمل نظيف بلا سباقات.",
            "أضف وسمًا بـ$addToSet حتى لا يتكرر، واحذف وسمًا بـ$pull، واختم updatedAt بـ$currentDate في العملية نفسها.",
          ],
          en: [
            "Selling one unit: $inc stock by -1 with stock above zero in the filter itself, so sold-out items never sell even under concurrency. If matched is zero, the product is out of stock or missing—a clean business decision with no races.",
            "Add a tag with $addToSet so it never duplicates, remove one with $pull, and stamp updatedAt with $currentDate in the same operation.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const r = db.products.updateOne(\n  { sku: "LAP-100", stock: { $gt: 0 } },\n  { $inc: { stock: -1 },\n    $addToSet: { tags: "bestseller" },\n    $currentDate: { updatedAt: true } }\n);\nprint("matched", r.matchedCount, "modified", r.modifiedCount);',
          explanation: {
            ar: "حجز مخزون ذري مشروط وإضافة وسم وختم وقت في عملية واحدة.",
            en: "Conditional atomic stock reservation, tag add, and timestamp in one operation.",
          },
          expectedOutput: "matched 1 modified 1",
        },
        table: {
          title: {
            ar: "قرار: أي عملية تعديل؟",
            en: "Decision: which update operation?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تغيير حقل أو زيادة عدّاد",
                "updateOne بالعوامل",
                "جزئي ذري لا يمس بقية المستند",
              ],
              cellsEn: [
                "Change a field or bump a counter",
                "updateOne with operators",
                "Partial and atomic, rest untouched",
              ],
            },
            {
              cellsAr: [
                "خصم على فئة كاملة",
                "updateMany",
                "كل المطابقين بعملية واحدة",
              ],
              cellsEn: [
                "Discount a whole category",
                "updateMany",
                "All matches in one operation",
              ],
            },
            {
              cellsAr: [
                "مزامنة مصدر خارجي قابلة للإعادة",
                "upsert بمفتاح فريد",
                "إدخال أو تعديل بلا تكرار",
              ],
              cellsEn: [
                "Retryable external sync",
                "upsert on a unique key",
                "Insert or update, never duplicate",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الشرط في المرشح لا في الشيفرة",
            en: "Tip: condition in the filter, not the code",
          },
          body: {
            ar: "فحص المخزون في التطبيق ثم التعديل سباق كلاسيكي. ضع الشرط في مرشح التحديث نفسه فيصبح الفحص والتعديل ذريين.",
            en: "Checking stock in the app then updating is a classic race. Put the condition in the update filter itself so check and change are atomic.",
          },
        },
      },
      {
        title: {
          ar: "upsert: عدّاد لا يتكرر",
          en: "Upsert: a counter that never duplicates",
        },
        paragraphs: {
          ar: [
            "عدّاد مشاهدات لكل منتج وكل يوم: مرشح بالمنتج والتاريخ، و$inc للمشاهدات، و$setOnInsert لحقول الإنشاء. أول مشاهدة تُدخل المستند، وباقي اليوم يزيد العداد نفسه.",
            "$setOnInsert يعمل عند الإدخال فقط، فيحفظ createdAt ثابتًا بينما يتغير العداد. هذا النمط أساس مزامنة آمنة عند إعادة المحاولة.",
          ],
          en: [
            "A view counter per product per day: filter by product and date, $inc for views, $setOnInsert for creation fields. The first view inserts the document; the rest of the day increments the same counter.",
            "$setOnInsert applies only on insert, keeping createdAt fixed while the counter changes. This pattern is the basis of retry-safe sync.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.productViews.updateOne(\n  { sku: "LAP-100", day: "2026-12-28" },\n  { $inc: { views: 1 },\n    $setOnInsert: { createdAt: new Date() } },\n  { upsert: true }\n);\ndb.productViews.findOne({ sku: "LAP-100", day: "2026-12-28" })',
          explanation: {
            ar: "عدّاد يومي ذري بلا قراءة سابقة ولا تكرار.",
            en: "An atomic daily counter with no prior read and no duplication.",
          },
          expectedOutput:
            "{ sku: 'LAP-100', day: '2026-12-28', views: 1, ... }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: upsert بلا فهرس فريد",
            en: "Warning: upsert without a unique index",
          },
          body: {
            ar: "تحت تزامن عالٍ قد يُدخل upsertان مستندين لعدم وجود قيد فرادة على مفتاح المرشح. فهرس فريد على (sku, day) يجعل أحدهما يفشل بأمان فتعيد المحاولة.",
            en: "Under high concurrency two upserts may insert two documents absent a uniqueness constraint on the filter key. A unique index on (sku, day) makes one fail safely so you retry.",
          },
        },
      },
      {
        title: {
          ar: "حذف محروس وbulkWrite",
          en: "Guarded deletes and bulkWrite",
        },
        paragraphs: {
          ar: [
            "قبل أي حذف واسع: عدّ المطابقين، واعرض عينة، ثم احذف بمرشح صريح. الحذف الناعم (Soft Delete) بحقل deletedAt غالبًا أفضل للبيانات التجارية: قابل للاسترجاع والتدقيق.",
            "bulkWrite تجمع تحديثات أسعار وإدخالات وحذوفًا في رحلة واحدة، أسرع بكثير من عمليات متتابعة من التطبيق، مع نتيجة مجمعة بالأعداد.",
          ],
          en: [
            "Before any wide delete: count matches, show a sample, then delete with an explicit filter. Soft delete via a deletedAt field is usually better for business data: recoverable and auditable.",
            "bulkWrite batches price updates, inserts, and deletes into one round trip, far faster than sequential app operations, with aggregated counts.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'print("to delete:", db.products.countDocuments({ stock: 0, discontinued: true }));\ndb.products.bulkWrite([\n  { updateOne: { filter: { sku: "PHN-300" }, update: { $set: { price: 649 } } } },\n  { updateMany: { filter: { category: "books" }, update: { $mul: { price: 0.9 } } } },\n  { deleteMany: { filter: { stock: 0, discontinued: true } } }\n], { ordered: false })',
          explanation: {
            ar: "عدّ قبل الحذف، ثم دفعة مختلطة غير مرتبة في رحلة واحدة.",
            en: "Count before deleting, then a mixed unordered batch in one round trip.",
          },
          expectedOutput: "{ nMatched: ..., nModified: ..., nRemoved: ... }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مرشح فارغ كارثة",
            en: "Security: an empty filter is a catastrophe",
          },
          body: {
            ar: "updateMany({}) أو deleteMany({}) يلمس المجموعة كلها. في شيفرة الإنتاج ارفض المرشح الفارغ برمجيًا واطلب تأكيدًا صريحًا للعمليات الواسعة.",
            en: "updateMany({}) or deleteMany({}) touches the whole collection. In production code, reject empty filters programmatically and require explicit confirmation for wide operations.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة ثم تعديل في التطبيق",
          en: "Mistake: read-then-update in the app",
        },
        body: {
          ar: "بين القراءة والكتابة تتغير القيمة فتضيع تحديثات. استخدم $inc وشرطًا في المرشح.",
          en: "Between read and write the value changes and updates are lost. Use $inc and a filter condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: replaceOne بنسخة ناقصة",
          en: "Mistake: replaceOne with an incomplete copy",
        },
        body: {
          ar: "حقول غائبة من النسخة تختفي من القاعدة. التعديل الجزئي بالعوامل هو الافتراضي الآمن.",
          en: "Fields absent from the copy vanish from the database. Partial operator updates are the safe default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل matched وmodified",
          en: "Mistake: ignoring matched and modified",
        },
        body: {
          ar: "صفر matched يعني مرشحك لم يجد شيئًا؛ صمتك عنه يخفي أخطاء sku والشروط. افحص النتيجة دائمًا.",
          en: "Zero matched means your filter found nothing; silence hides sku and condition bugs. Always check the result.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تخفيض ووسم للكتب",
          en: "Exercise: discount and tag the books",
        },
        prompt: {
          ar: "خفّض أسعار الكتب 10% بـ$mul، وأضف وسم sale لكل كتاب دون تكرار، واختم updatedAt، ثم تحقق بعدّ الكتب الحاملة للوسم.",
          en: "Discount book prices by 10% with $mul, add a sale tag to every book without duplication, stamp updatedAt, then verify by counting tagged books.",
        },
        requirements: {
          ar: [
            "عملية updateMany واحدة بثلاثة عوامل.",
            "فحص modifiedCount ومقارنته بعدد الكتب.",
          ],
          en: [
            "One updateMany with three operators.",
            "Check modifiedCount against the book count.",
          ],
        },
        hint: {
          ar: "$mul: { price: 0.9 } مع $addToSet و$currentDate.",
          en: "$mul: { price: 0.9 } with $addToSet and $currentDate.",
        },
        solution: {
          language: "javascript",
          code: 'const r = db.products.updateMany(\n  { category: "books" },\n  { $mul: { price: 0.9 },\n    $addToSet: { tags: "sale" },\n    $currentDate: { updatedAt: true } }\n);\nprint(r.matchedCount, r.modifiedCount);\nprint(db.products.countDocuments({ category: "books", tags: "sale" }));',
          explanation: {
            ar: "تعديل جماعي ذري لكل كتاب بعملية واحدة قابلة للتحقق.",
            en: "Atomic bulk change to every book in one verifiable operation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجز مخزون آمن من النفاد",
          en: "Exercise: stock reservation safe from overselling",
        },
        prompt: {
          ar: "اكتب حجزًا لثلاث قطع من منتج لا ينجح إلا إن كان المخزون 3 أو أكثر، وفسّر النتيجة عند matched يساوي صفرًا.",
          en: "Write a reservation of three units that succeeds only if stock is at least 3, and interpret a zero matched result.",
        },
        requirements: {
          ar: ["الشرط داخل مرشح التحديث لا قبله.", "رسالة واضحة عند الفشل."],
          en: [
            "The condition inside the update filter, not before it.",
            "A clear message on failure.",
          ],
        },
        hint: {
          ar: "{ stock: { $gte: 3 } } مع $inc: { stock: -3 }.",
          en: "{ stock: { $gte: 3 } } with $inc: { stock: -3 }.",
        },
        solution: {
          language: "javascript",
          code: 'const r = db.products.updateOne(\n  { sku: "TAB-500", stock: { $gte: 3 } },\n  { $inc: { stock: -3 } }\n);\nif (r.matchedCount === 0) print("Not enough stock or unknown sku");\nelse print("Reserved 3 units");',
          explanation: {
            ar: "فحص وتعديل ذريان يمنعان البيع فوق المخزون تحت أي تزامن.",
            en: "Atomic check-and-change prevents overselling under any concurrency.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عوامل التحديث جزئية وذرية؛ $inc لا يضيّع زيادات متزامنة.",
      "الشرط في مرشح التحديث يلغي سباقات القراءة-ثم-الكتابة.",
      "المصفوفات تُعدَّل موضعيًا بـ$ و$[] وarrayFilters.",
      "upsert بمفتاح فريد أساس العدّادات والمزامنة الآمنة.",
      "افحص matched وmodified دائمًا، واحذر المرشح الفارغ.",
    ],
    takeawaysEn: [
      "Update operators are partial and atomic; $inc loses no concurrent increments.",
      "A condition in the update filter eliminates read-then-write races.",
      "Arrays are edited positionally with $, $[], and arrayFilters.",
      "Upsert on a unique key underpins counters and safe sync.",
      "Always check matched and modified, and fear the empty filter.",
    ],
    glossary: [
      {
        term: "Update operator",
        definition: {
          ar: "عامل تحديث: وصف تغيير جزئي كـ$set و$inc.",
          en: "A partial-change description like $set and $inc.",
        },
      },
      {
        term: "Atomic",
        definition: {
          ar: "ذري: عملية لا تتجزأ ولا تتخللها عملية أخرى.",
          en: "Indivisible; no other operation interleaves.",
        },
      },
      {
        term: "Upsert",
        definition: {
          ar: "إدخال-أو-تعديل: عدّل إن وُجد وأدخل إن غاب.",
          en: "Update if present, insert if absent.",
        },
      },
      {
        term: "Idempotent",
        definition: {
          ar: "قابل للإعادة بأمان: تكرار العملية لا يغيّر النتيجة.",
          en: "Safe to retry: repeating does not change the outcome.",
        },
      },
      {
        term: "Soft delete",
        definition: {
          ar: "حذف ناعم: وسم deletedAt بدل الإزالة الفعلية.",
          en: "Marking deletedAt instead of physically removing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: atomic stock reservation\nconst r = db.products.updateOne(\n  { sku: "LAP-100", stock: { $gt: 0 } },\n  { $inc: { stock: -1 }, $currentDate: { updatedAt: true } }\n);\nprint(r.matchedCount, r.modifiedCount);',
    quiz: [
      {
        questionAr:
          "طلبان متزامنان يخصمان من مخزون 1 بقراءة ثم كتابة من التطبيق. الخطر والحل؟",
        questionEn:
          "Two concurrent orders decrement stock of 1 via app read-then-write. The risk and fix?",
        optionsAr: [
          "لا خطر؛ الحل لا شيء",
          "قد ينجح الاثنان ويصبح المخزون سالبًا؛ الحل $inc بشرط stock>0 في المرشح",
          "الخطر بطء فقط؛ الحل ذاكرة أكبر",
          "يُحذف المنتج؛ الحل نسخ احتياطي",
        ],
        optionsEn: [
          "No risk; no fix needed",
          "Both may succeed and stock goes negative; fix with $inc and stock>0 in the filter",
          "Only slowness; fix with more memory",
          "The product is deleted; fix with backup",
        ],
        answer: 1,
        explanationAr:
          "الفحص والتعديل الذريان في عملية واحدة يمنعان البيع المزدوج.",
        explanationEn:
          "Atomic check-and-change in one operation prevents double-selling.",
      },
      {
        questionAr:
          "تريد إضافة وسم دون تكرار وحذف وسم آخر من المنتج نفسه. العاملان؟",
        questionEn:
          "You want to add a tag without duplication and remove another tag from the same product. The operators?",
        optionsAr: [
          "$push و$pop فقط",
          "$set للمصفوفة كلها دائمًا",
          "$addToSet للإضافة و$pull للحذف",
          "$inc و$unset",
        ],
        optionsEn: [
          "$push and $pop only",
          "Always $set the whole array",
          "$addToSet to add and $pull to remove",
          "$inc and $unset",
        ],
        answer: 2,
        explanationAr: "$addToSet يضيف الغائب فقط و$pull يحذف المطابق.",
        explanationEn: "$addToSet adds only if absent; $pull removes matches.",
      },
      {
        questionAr:
          "updateOne أعادت matched=1 وmodified=0 عند $set للقيمة نفسها. التفسير؟",
        questionEn:
          "updateOne returned matched=1, modified=0 for a $set to the same value. Interpretation?",
        optionsAr: [
          "خطأ في الخادم",
          "المستند حُذف",
          "المرشح خاطئ",
          "وُجد المستند لكن القيمة لم تتغير فعلًا",
        ],
        optionsEn: [
          "Server error",
          "The document was deleted",
          "The filter is wrong",
          "The document was found but the value did not actually change",
        ],
        answer: 3,
        explanationAr:
          "matched للوجود وmodified للتغيير الفعلي؛ فرقهما معلومة.",
        explanationEn:
          "matched is existence, modified is real change; their difference is information.",
      },
      {
        questionAr:
          "عدّاد مشاهدات يومي يُزاد آلاف المرات ويجب ألا يتكرر مستنده. النمط الصحيح؟",
        questionEn:
          "A daily view counter incremented thousands of times must never duplicate its document. The right pattern?",
        optionsAr: [
          "upsert بـ$inc وفهرس فريد على (sku, day)",
          "find ثم insert إن غاب من التطبيق",
          "replaceOne كل مرة",
          "deleteMany ثم insertOne",
        ],
        optionsEn: [
          "upsert with $inc and a unique index on (sku, day)",
          "find then insert if absent, from the app",
          "replaceOne every time",
          "deleteMany then insertOne",
        ],
        answer: 0,
        explanationAr: "upsert ذري والفهرس الفريد يحسم التزامن.",
        explanationEn:
          "Upsert is atomic and the unique index settles concurrency.",
      },
    ],
  },
];
