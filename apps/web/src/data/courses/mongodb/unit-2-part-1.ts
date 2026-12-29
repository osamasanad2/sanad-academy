import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "data-modeling-embed-vs-reference",
    titleAr:
      "نمذجة البيانات (Data Modeling): التضمين Embed أم المرجع Reference؟",
    titleEn: "Data modeling: embed or reference?",
    summaryAr:
      "أهم قرار في MongoDB: ما يعيش داخل المستند وما يعيش مجموعة منفصلة، بحسب القراءة والنمو والتحديث.",
    summaryEn:
      "MongoDB's key decision: what lives inside a document and what lives separately, by reading, growth, and updates.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/data-modeling/",
    prerequisitesAr: ["اكتمال وحدة CRUD ومشروع المتجر."],
    prerequisitesEn: ["CRUD unit and store project complete."],
    objectivesAr: [
      "التمييز بين تضمين ومرجع وأمثلتهما.",
      "النمذجة من أسئلة التطبيق لا من الجداول.",
      "تقدير النمو وحد 16MB وتكرار البيانات.",
      "تضمين لقطة سعر الطلب ومرجع العميلة.",
      "رسم نموذج متجر كامل وتبريره.",
    ],
    objectivesEn: [
      "Distinguish embedding and referencing with examples.",
      "Model from app questions, not tables.",
      "Estimate growth, 16MB cap, duplication.",
      "Embed order price snapshot, reference customer.",
      "Draw and justify a full store model.",
    ],
    explanationAr: [
      "النمذجة (Data Modeling) قرار شكل البيانات وعلاقاتها. في MongoDB تبدأ من أسئلة التطبيق: ما الصفحة؟ ما الاستعلام الأكثر؟ ما يُقرأ معًا دائمًا؟ لا تنسخ جداول علائقية كما هي ولا تضع كل شيء في مستند واحد.",
      "التضمين (Embedding) وضع بيانات داخل مستند، مثل بنود طلب داخل الطلب. قراءة واحدة سريعة وتحديث ذري للمستند، مقابل تكرار ونمو. المرجع (Reference) حفظ هوية فقط، مثل customerId في طلب، وبيانات العميلة في مجموعتها؛ مرونة وبلا تكرار مقابل قراءة إضافية أو $lookup.",
      "قواعد عملية: ضمّن ما يُقرأ معًا ولا ينمو بلا حد وينتمي لمالك واحد. ارجع لما ينمو كثيرًا أو يُشارك بين كثيرين أو يتحدث مستقلًا. وكرّر بوعي قيمة تُقرأ كثيرًا وتتغير نادرًا مثل اسم منتج في طلب قديم.",
      "لقطة (Snapshot) سعر البند وقت الشراء تضمين مقصود: تغيّر سعر الكتاب اليوم لا يعيد كتابة فاتورة الأمس. التكرار هنا صحة تاريخية لا عيب.",
    ],
    explanationEn: [
      "Data modeling decides data shape and relationships. In MongoDB start from app questions: which page? most frequent query? what is always read together? Neither copy relational tables as-is nor put everything in one document.",
      "Embedding puts data inside a document, such as order items inside the order. One fast read and atomic document update, versus duplication and growth. Referencing stores only an identity, such as customerId in an order, customer data in its collection; flexible, no duplication, versus extra read or $lookup.",
      "Practical rules: embed what is read together, bounded, owned by one. Reference what grows large, is shared by many, or updates independently. Deliberately duplicate values read often, changed rarely, such as product name in an old order.",
      "A price snapshot at purchase time is intentional embedding: today's book price change must not rewrite yesterday's invoice. Duplication here is historical correctness, not a flaw.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — طلب مضمّن البنود",
          en: "Start here: easy example first — order with embedded items",
        },
        paragraphs: {
          ar: ["طلب يقرأ كاملًا في مستند واحد مع مرجع عميلة."],
          en: ["Order read whole in one document with customer reference."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.insertOne({\n  _id: "order-10", customerId: "cust-1", status: "new",\n  items: [\n    { sku: "book-10", title: "MongoDB Basics", price: 45, qty: 1 },\n    { sku: "book-12", title: "Python Data", price: 39, qty: 2 }\n  ],\n  total: 123\n})\ndb.orders.findOne({ _id: "order-10" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) طلب جديد. (2) customerId مرجع لعميلة في مجموعتها وحالة الطلب. (3) items مصفوفة بنود مضمّنة. (4-5) كل بند لقطة عنوان وسعر وقت الشراء وكمية. (6) إغلاق البنود. (7) مجموع محسوب 45 + 78. (8) إغلاق وإدخال. (9) قراءة الطلب كاملًا بلا ربط.",
            en: "Line by line: (1) New order. (2) customerId references customer in her collection, plus status. (3) items embedded array. (4-5) Each item snapshots title and price at purchase with quantity. (6) Close items. (7) Computed total 45 + 78. (8) Close and insert. (9) Read whole order with no join.",
          },
          expectedOutput:
            "{ _id: 'order-10', customerId: 'cust-1', status: 'new', items: [ { sku: 'book-10', title: 'MongoDB Basics', price: 45, qty: 1 }, { sku: 'book-12', title: 'Python Data', price: 39, qty: 2 } ], total: 123 }",
        },
        table: {
          title: {
            ar: "قرار: تضمين أم مرجع؟",
            en: "Decision: embed or reference?",
          },
          headers: {
            ar: ["السؤال", "يميل للتضمين", "يميل للمرجع"],
            en: ["Question", "Leans embed", "Leans reference"],
          },
          rows: [
            {
              cellsAr: [
                "يُقرأ معًا دائمًا؟",
                "نعم، صفحة واحدة",
                "لا، استعلامات مستقلة",
              ],
              cellsEn: [
                "Always read together?",
                "Yes, one page",
                "No, independent queries",
              ],
            },
            {
              cellsAr: ["النمو محدود؟", "بنود طلب قليلة", "تعليقات بملايين"],
              cellsEn: [
                "Bounded growth?",
                "Few order items",
                "Millions of comments",
              ],
            },
            {
              cellsAr: ["مالك واحد؟", "عنوان داخل عميلة", "مؤلف لكتب كثيرة"],
              cellsEn: [
                "One owner?",
                "Address inside customer",
                "Author of many books",
              ],
            },
            {
              cellsAr: [
                "يتغير مستقلًا كثيرًا؟",
                "نادرًا أو لقطة تاريخية",
                "سعر ومخزون لحظي",
              ],
              cellsEn: [
                "Changes independently often?",
                "Rarely or historical snapshot",
                "Live price and stock",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم للقراءة الأكثر",
            en: "Tip: design for the most frequent read",
          },
          body: {
            ar: "صفحة الطلب تقرأ البنود دائمًا معه؛ التضمين يخدمها مباشرة.",
            en: "Order page always reads items with it; embedding serves it directly.",
          },
        },
      },
      {
        title: {
          ar: "حين يكون المرجع أصح",
          en: "When referencing is righter",
        },
        paragraphs: {
          ar: [
            "تعليقات كتاب بملايين وعميلات يتشاركن كتبًا: مجموعات منفصلة بمراجع وفهارس.",
          ],
          en: [
            "Millions of book comments and customers sharing books: separate collections with references and indexes.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.reviews.insertMany([\n  { _id: "rev-1", bookId: "book-10", customerId: "cust-1", rating: 5, text: "Clear" },\n  { _id: "rev-2", bookId: "book-10", customerId: "cust-3", rating: 4, text: "Useful" }\n])\ndb.reviews.find({ bookId: "book-10" }).sort({ rating: -1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) insertMany لتقييمات منفصلة. (2-3) كل تقييم مرجع كتاب وعميلة وتقييم ونص، بلا نسخ بياناتهما. (4) إغلاق. (5) قراءة تقييمات كتاب مرتبة بالأعلى؛ فهرس bookId يجعلها سريعة.",
            en: "Line by line: (1) insertMany separate reviews. (2-3) Each review references book and customer with rating and text, no copied data. (4) Close. (5) Read a book's reviews highest first; bookId index makes it fast.",
          },
          expectedOutput:
            "[ { _id: 'rev-1', bookId: 'book-10', customerId: 'cust-1', rating: 5, text: 'Clear' }, { _id: 'rev-2', bookId: 'book-10', customerId: 'cust-3', rating: 4, text: 'Useful' } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: علاقة كثير لكثير بمراجع",
            en: "Note: many-to-many by references",
          },
          body: {
            ar: "كتب وعميلات عبر طلبات وتقييمات؛ المرجع يمنع انفجار التكرار.",
            en: "Books and customers via orders and reviews; references prevent duplication explosion.",
          },
        },
      },
      {
        title: {
          ar: "تكرار واعٍ واتساقه",
          en: "Deliberate duplication and its consistency",
        },
        paragraphs: {
          ar: [
            "اسم مؤلف داخل كتاب يُقرأ كثيرًا؛ إن تغيّر الاسم حدّث النسخ أو اقبل قديمًا موثقًا بحسب المعنى.",
          ],
          en: [
            "Author name inside book read often; if name changes update copies or accept documented old value by meaning.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.updateMany({ author: "Sara" }, { $set: { authorName: "Sara Ahmed" } })\ndb.books.countDocuments({ author: "Sara", authorName: "Sara Ahmed" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) updateMany يحدّث اسم المؤلف المكرر في كل كتبه دفعة واحدة. (2) عدّ المتسق للتحقق أن لا نسخة قديمة بقيت.",
            en: "Line by line: (1) updateMany updates duplicated author name in all her books at once. (2) Count consistent copies verifying no old copy remains.",
          },
          expectedOutput: "2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تكرار بلا خطة تحديث",
            en: "Warning: duplication without update plan",
          },
          body: {
            ar: "كل قيمة مكررة تحتاج جوابًا: من يحدّثها ومتى وكيف نتحقق؟ بلا جواب ارجع لا تكرّر.",
            en: "Every duplicated value needs: who updates, when, how verified? Without answer, reference instead.",
          },
        },
      },
      {
        title: {
          ar: "قرار تضمين بثلاثة أسئلة: نمو ووصول واتساق",
          en: "The embed decision in three questions: growth, access, consistency",
        },
        paragraphs: {
          ar: [
            "ضمّن ما يُقرأ معًا وينمو بحد معلوم: بنود طلب داخل الطلب لأنها تولد معه ولا تتغير بعده وتُقرأ دائمًا معه. وارجع لما ينمو بلا حد أو يُشارك أو يتغير مستقلًا: تعليقات منشور قد تصبح ملايين فتضخّم مستندًا واحدًا لحد ستة عشر ميغابايت، وبيانات عميل تتغير فيجب ألا تتكرر في ألف طلب قديم. في الكود طلب مضمّن البنود ومرجع عميل؛ لاحظ أن اسم العميل وقت الطلب قد يُنسخ قصدًا كحقيقة تاريخية، تكرار واعٍ موثق لا إهمال.",
            "واسأل عن نمط وصولك أولًا: ما الاستعلامات الأكثر تكرارًا وكلفة؟ نمذج لها، لا لشكل كيانات نظري. تضمين يسرّع قراءة واحدة ويبطئ تحديثًا منتشرًا، ومرجع يبقي مصدرًا واحدًا بكلفة ربط عند القراءة. وكل تكرار واعٍ يحتاج خطة اتساق: من يحدّث النسخ ومتى وبأي تأخر مقبول؟ تكرار بلا خطة قنبلة اختلاف بيانات. راجع النموذج عند نمو حقيقي؛ نموذج مثالي لألف مستخدم قد ينهار عند مليون.",
          ],
          en: [
            "Embed what is read together and grows with a known bound: order items inside the order because they are born with it, do not change after, and are always read with it. Reference what grows unboundedly, is shared, or changes independently: post comments may become millions inflating one document toward the sixteen-megabyte limit, and customer data changes so must not repeat in a thousand old orders. In the code, an order with embedded items and a customer reference; notice the customer name at order time may be copied deliberately as historical fact, conscious documented duplication, not negligence.",
            "Ask about your access pattern first: what are the most frequent and costly queries? Model for them, not for a theoretical entity shape. Embedding speeds one read and slows widespread updates; referencing keeps one source at join cost on read. Every conscious duplication needs a consistency plan: who updates copies, when, with what acceptable lag? Duplication without a plan is a data-divergence bomb. Review the model at real growth; a model perfect for a thousand users may collapse at a million.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: embed items, reference customer\ndb.orders.insertOne({\n  customerId: ObjectId(\"64b000000000000000000001\"),\n  customerNameAtOrder: \"Sara\",   // conscious historical copy\n  items: [ { title: \"Clean Code\", price: 120, qty: 1 },\n           { title: \"Refactoring\", price: 140, qty: 2 } ],\n  total: 400, status: \"paid\"\n})\ndb.orders.findOne({}, { items: 1, total: 1, _id: 0 })",
          explanation: {
            ar: "بنود الطلب مضمّنة لأنها تولد وتموت معه، والعميل مرجع لأنه يتغير مستقلًا، واسمه منسوخ قصدًا كحقيقة تاريخية.",
            en: "Order items are embedded because they are born and die with it, the customer is a reference because they change independently, and their name is copied deliberately as historical fact.",
          },
          expectedOutput: "{ items: [ { title: 'Clean Code', price: 120, qty: 1 },\n           { title: 'Refactoring', price: 140, qty: 2 } ],\n  total: 400 }",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ جداول علائقية حرفيًا",
          en: "Mistake: copying relational tables literally",
        },
        body: {
          ar: "ربط في كل قراءة يهدر قوة المستند؛ صمّم لأسئلة التطبيق.",
          en: "Joining every read wastes document strength; design for app questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستند عملاق واحد لكل شيء",
          en: "Mistake: one giant document for everything",
        },
        body: {
          ar: "نمو وحد 16MB وتحديثات متصارعة؛ افصل ما ينمو ويُشارك.",
          en: "Growth, 16MB cap, contended updates; separate growing/shared.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرجع بلا فهرس",
          en: "Mistake: reference without index",
        },
        body: {
          ar: "استعلام bookId بلا فهرس مسح كامل؛ الفهرس رفيق المرجع.",
          en: "bookId query without index is full scan; index accompanies reference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نمذج مدونة",
          en: "Exercise: model a blog",
        },
        prompt: {
          ar: "قرر تضمين أو مرجع: تعليقات مقال، وسوم، مؤلف، واكتب مستند مقال ومراجعة منفصلة.",
          en: "Decide embed/reference: article comments, tags, author; write article document and separate comment.",
        },
        requirements: {
          ar: ["تبرير بالنمو والقراءة.", "مستندان مثالان."],
          en: ["Justify by growth and reading.", "Two example documents."],
        },
        hint: {
          ar: "وسوم قليلة تضمّن وتعليقات كثيرة ترجع.",
          en: "Few tags embed, many comments reference.",
        },
        solution: {
          language: "javascript",
          code: 'db.articles.insertOne({ _id: "art-1", authorId: "auth-1", title: "Modeling", tags: ["mongodb"] })\ndb.comments.insertOne({ _id: "com-1", articleId: "art-1", text: "Great" })',
          explanation: {
            ar: "وسوم محدودة مضمّنة وتعليقات نامية منفصلة بمرجع مقال.",
            en: "Bounded tags embedded, growing comments separate referencing article.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لقطة فاتورة",
          en: "Exercise: invoice snapshot",
        },
        prompt: {
          ar: "أنشئ طلبًا بلقطة سعر ثم غيّر سعر الكتاب وأثبت أن الطلب لم يتغير.",
          en: "Create order with price snapshot, change book price, prove order unchanged.",
        },
        requirements: {
          ar: ["قراءة قبل وبعد."],
          en: ["Read before and after."],
        },
        hint: {
          ar: "سعر البند داخل الطلب لا مرجع حي.",
          en: "Item price inside order, not live reference.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.insertOne({ _id: "order-11", customerId: "cust-3", items: [{ sku: "book-11", price: 59, qty: 1 }], total: 59 })\ndb.books.updateOne({ _id: "book-11" }, { $set: { price: 65 } })\ndb.orders.findOne({ _id: "order-11" }, { total: 1 })',
          explanation: {
            ar: "سعر الكتاب تغيّر ومجموع الفاتورة التاريخية بقي 59.",
            en: "Book price changed, historical invoice total stayed 59.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمذج من أسئلة التطبيق لا الجداول.",
      "ضمّن المقروء معًا المحدود المملوك.",
      "ارجع للنمو والمشاركة والتغير المستقل.",
      "لقطة السعر تكرار تاريخي صحيح.",
      "كل تكرار يحتاج خطة تحديث وتحقق.",
    ],
    takeawaysEn: [
      "Model from app questions, not tables.",
      "Embed read-together, bounded, owned.",
      "Reference growth, sharing, independent change.",
      "Price snapshot is correct historical duplication.",
      "Every duplication needs update/verify plan.",
    ],
    glossary: [
      {
        term: "Embedding",
        definition: {
          ar: "تضمين بيانات داخل مستند.",
          en: "Data inside a document.",
        },
      },
      {
        term: "Reference",
        definition: {
          ar: "مرجع هوية لبيانات منفصلة.",
          en: "Identity pointing to separate data.",
        },
      },
      {
        term: "Snapshot",
        definition: {
          ar: "لقطة قيمة وقت حدث تاريخي.",
          en: "Value frozen at historical event.",
        },
      },
      {
        term: "Duplication",
        definition: {
          ar: "تكرار واعٍ لقيمة مقروءة كثيرًا.",
          en: "Deliberate copy of often-read value.",
        },
      },
      {
        term: "Cardinality",
        definition: {
          ar: "عدد العلاقات: واحد لكثير وغيره.",
          en: "Relationship counts: one-to-many etc.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: embedded order\ndb.orders.findOne({ _id: "order-10" })',
    quiz: [
      {
        questionAr: "بنود طلب قليلة تُقرأ معه دائمًا. النموذج؟",
        questionEn: "Few order items always read with it. Model?",
        optionsAr: [
          "مجموعة بلا مرجع",
          "مستند عميلة عملاق",
          "حذف البنود",
          "تضمين داخل الطلب",
        ],
        optionsEn: [
          "Collection without reference",
          "Giant customer document",
          "Delete items",
          "Embed inside order",
        ],
        answer: 3,
        explanationAr: "مقروء معًا ومحدود ومملوك: تضمين.",
        explanationEn: "Read together, bounded, owned: embed.",
      },
      {
        questionAr: "تعليقات منتج بملايين. النموذج؟",
        questionEn: "Millions of product comments. Model?",
        optionsAr: [
          "مجموعة منفصلة بمرجع منتج وفهرس",
          "مصفوفة داخل المنتج",
          "حقل نص واحد",
          "نسخ المنتج في كل تعليق كاملًا",
        ],
        optionsEn: [
          "Separate collection, product reference, index",
          "Array inside product",
          "One text field",
          "Copy whole product per comment",
        ],
        answer: 0,
        explanationAr: "النمو الكبير يفصل ويرجع ويفهرس.",
        explanationEn: "Large growth separates, references, indexes.",
      },
      {
        questionAr: "سعر بند فاتورة قديمة بعد تغير سعر الكتاب؟",
        questionEn: "Old invoice item price after book price changes?",
        optionsAr: [
          "يتحدث تلقائيًا",
          "يبقى لقطة وقت الشراء",
          "يصبح صفرًا",
          "يُحذف البند",
        ],
        optionsEn: [
          "Auto-updates",
          "Stays purchase-time snapshot",
          "Becomes zero",
          "Item deleted",
        ],
        answer: 1,
        explanationAr: "الفاتورة تاريخ لا مرآة حية.",
        explanationEn: "Invoice is history, not live mirror.",
      },
      {
        questionAr: "بداية نمذجة صحيحة؟",
        questionEn: "Correct modeling start?",
        optionsAr: [
          "نسخ جداول SQL حرفيًا",
          "مستند واحد لكل شيء",
          "أسئلة التطبيق واستعلاماته الأكثر",
          "أسماء مجموعات أولًا",
        ],
        optionsEn: [
          "Copy SQL tables literally",
          "One document for everything",
          "App questions and most frequent queries",
          "Collection names first",
        ],
        answer: 2,
        explanationAr: "الشكل يتبع الاستخدام.",
        explanationEn: "Shape follows usage.",
      },
    ],
  },
  {
    slug: "schema-validation-design-patterns",
    titleAr: "التحقق من المخطط (Schema Validation) وأنماط التصميم",
    titleEn: "Schema validation and design patterns",
    summaryAr:
      "تفرض شكلًا نظيفًا على مجموعة مرنة بـ$jsonSchema، وتتعرف أنماط Bucket وComputed وSubset وPolymorphic.",
    summaryEn:
      "Enforce clean shape on a flexible collection with $jsonSchema, and learn Bucket, Computed, Subset, and Polymorphic patterns.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/schema-validation/",
    prerequisitesAr: ["نمذجة تضمين ومرجع."],
    prerequisitesEn: ["Embed/reference modeling."],
    objectivesAr: [
      "كتابة $jsonSchema بحقول مطلوبة وأنواع وحدود.",
      "اختيار validationLevel وvalidationAction.",
      "نمط Bucket لقياسات زمنية.",
      "أنماط Computed وSubset وOutlier.",
      "نمط Polymorphic لأنواع منتجات مختلفة.",
    ],
    objectivesEn: [
      "Write $jsonSchema with required fields, types, bounds.",
      "Choose validationLevel and validationAction.",
      "Bucket pattern for time measurements.",
      "Computed, Subset, Outlier patterns.",
      "Polymorphic pattern for varied product types.",
    ],
    explanationAr: [
      "التحقق من المخطط (Schema Validation) قواعد خادم ترفض مستندًا ناقصًا أو خاطئ النوع، فتجمع مرونة MongoDB وانضباط الشكل. $jsonSchema يصف الحقول المطلوبة وأنواعها وحدودها وأنماط نصوصها.",
      "validationAction error يرفض المخالف وwarn يسجّله فقط أثناء إصلاح بيانات قديمة. وvalidationLevel strict يفحص كل إدخال وتحديث، وmoderate يتجاوز مستندات قديمة مخالفة عند تحديثها جزئيًا.",
      "أنماط التصميم حلول مجربة: Bucket يجمع قياسات ساعة في مستند واحد، وComputed يحفظ مجموعًا محسوبًا للقراءة السريعة، وSubset يضمّن أحدث عناصر فقط والباقي منفصل، وOutlier يعزل حالة شاذة ضخمة عن النمط العادي.",
      "Polymorphic مستندات أنواع مختلفة في مجموعة واحدة بحقل type يميزها، مثل كتاب ورقي وإلكتروني بخصائص مختلفة، مع تحقق شرطي لكل نوع عند الحاجة.",
    ],
    explanationEn: [
      "Schema validation is server rules rejecting incomplete or wrong-typed documents, combining MongoDB flexibility with shape discipline. $jsonSchema describes required fields, types, bounds, and text patterns.",
      "validationAction error rejects violators, warn only logs while fixing old data. validationLevel strict checks every insert/update, moderate skips already-invalid old documents on partial update.",
      "Design patterns are proven solutions: Bucket groups an hour of measurements in one document, Computed stores a precomputed total for fast reads, Subset embeds only recent items with rest separate, Outlier isolates a huge exceptional case from the normal pattern.",
      "Polymorphic stores different types in one collection distinguished by a type field, such as paper and ebook with different attributes, with conditional validation per type when needed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قاعدة كتاب صالحة",
          en: "Start here: easy example first — a valid book rule",
        },
        paragraphs: {
          ar: ["أنشئ مجموعة كتب متحققًا منها ثم أدخل كتابًا صالحًا وجرّب ناقصًا."],
          en: [
            "Create a validated books collection, insert a valid book, try an invalid one.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.createCollection("books_validated", {\n  validator: { $jsonSchema: {\n    bsonType: "object",\n    required: ["title", "price"],\n    properties: {\n      title: { bsonType: "string" },\n      price: { bsonType: ["int", "long", "double", "decimal"], minimum: 0 }\n    }\n  } },\n  validationAction: "error"\n})\ndb.books_validated.insertOne({ _id: "book-v1", title: "Validated", price: 49 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) createCollection ينشئ books_validated. (2) validator يفتح قاعدة التحقق. (3) $jsonSchema ونوع مستند object. (4) required عنوان وسعر إلزاميان. (5) properties تصف الأنواع. (6) title نص. (7) price رقمي بأنواعه وحد أدنى صفر. (8-10) إغلاق القواعد وvalidationAction error يرفض المخالف. (11) إغلاق الإنشاء. (12) كتاب صالح ينجح.",
            en: "Line by line: (1) createCollection creates books_validated. (2) validator opens validation rule. (3) $jsonSchema, document type object. (4) required title and price mandatory. (5) properties describe types. (6) title string. (7) price numeric types, minimum zero. (8-10) Close rules, validationAction error rejects violators. (11) Close creation. (12) Valid book succeeds.",
          },
          expectedOutput: "{ acknowledged: true, insertedId: 'book-v1' }",
        },
        table: {
          title: {
            ar: "قرار: أي نمط؟",
            en: "Decision: which pattern?",
          },
          headers: {
            ar: ["المشكلة", "النمط", "الفكرة"],
            en: ["Problem", "Pattern", "Idea"],
          },
          rows: [
            {
              cellsAr: ["قياسات كل ثانية", "Bucket", "دلو زمني بمستند واحد"],
              cellsEn: [
                "Per-second measurements",
                "Bucket",
                "Time bucket, one document",
              ],
            },
            {
              cellsAr: ["مجموع يُقرأ باستمرار", "Computed", "احسب عند الكتابة"],
              cellsEn: [
                "Constantly read total",
                "Computed",
                "Compute on write",
              ],
            },
            {
              cellsAr: [
                "أحدث عناصر في صفحة",
                "Subset",
                "ضمّن القليل والباقي منفصل",
              ],
              cellsEn: [
                "Latest items on page",
                "Subset",
                "Embed few, rest separate",
              ],
            },
            {
              cellsAr: ["حالة شاذة ضخمة", "Outlier", "اعزلها عن العادي"],
              cellsEn: [
                "Huge exceptional case",
                "Outlier",
                "Isolate from normal",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرّب المخالف عمدًا",
            en: "Tip: deliberately try a violator",
          },
          body: {
            ar: "إدخال بلا سعر يجب أن يرفض؛ اختبار الرفض جزء من إثبات القاعدة.",
            en: "Insert without price must reject; testing rejection proves the rule.",
          },
        },
      },
      {
        title: {
          ar: "Bucket وComputed لقياسات ومجاميع",
          en: "Bucket and Computed for measurements and totals",
        },
        paragraphs: {
          ar: [
            "قياسات حرارة ساعة في مستند دلو، ومجموع طلبات عميلة محسوب مسبقًا.",
          ],
          en: [
            "Hour of temperature readings in a bucket document, customer order total precomputed.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.sensor_buckets.insertOne({\n  _id: "sensor-1-2026-12-28T10", sensorId: "sensor-1",\n  hour: new Date("2026-12-28T10:00:00Z"),\n  readings: [21.5, 21.7, 21.6], count: 3, avg: 21.6\n})\ndb.sensor_buckets.findOne({ sensorId: "sensor-1" }, { avg: 1, count: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مستند دلو جديد. (2) هوية تجمع حساسًا وساعة ومعرف الحساس. (3) ساعة البداية تاريخًا. (4) قراءات مصفوفة وعدد ومتوسط محسوب مسبقًا للقراءة السريعة. (5) إغلاق وإدخال. (6) قراءة متوسط وعدد فقط.",
            en: "Line by line: (1) New bucket document. (2) Identity combining sensor and hour, plus sensor id. (3) Hour start as date. (4) Readings array, count, precomputed average for fast read. (5) Close and insert. (6) Read average and count only.",
          },
          expectedOutput:
            "{ _id: 'sensor-1-2026-12-28T10', count: 3, avg: 21.6 }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المحسوب يحتاج صيانة",
            en: "Note: computed needs maintenance",
          },
          body: {
            ar: "كل كتابة تغيّر القراءات يجب أن تحدّث count وavg معًا، وإلا كذب المحسوب.",
            en: "Every write changing readings must update count and avg together, or computed lies.",
          },
        },
      },
      {
        title: {
          ar: "Subset وPolymorphic في كتالوج",
          en: "Subset and Polymorphic in a catalog",
        },
        paragraphs: {
          ar: [
            "منتج يضمّن أحدث 3 تقييمات فقط، وأنواع كتب مختلفة في مجموعة واحدة.",
          ],
          en: [
            "Product embeds only latest 3 reviews; different book types in one collection.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.insertMany([\n  { _id: "prod-1", type: "paper", title: "MongoDB Basics", pages: 320, recentReviews: [{ rating: 5 }, { rating: 4 }] },\n  { _id: "prod-2", type: "ebook", title: "Node APIs", fileSizeMb: 12, recentReviews: [{ rating: 5 }] }\n])\ndb.products.find({ type: "ebook" }, { title: 1, fileSizeMb: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) insertMany لمنتجات. (2) كتاب ورقي بصفحات وأحدث تقييمين مضمّنين والباقي في مجموعة تقييمات. (3) كتاب إلكتروني بحجم ملف بدل صفحات وحقل type يميز. (4) إغلاق. (5) قراءة الإلكتروني فقط بحقوله الخاصة.",
            en: "Line by line: (1) insertMany products. (2) Paper book with pages and latest two reviews embedded, rest in reviews collection. (3) Ebook with file size instead of pages, type field distinguishes. (4) Close. (5) Read ebooks only with their fields.",
          },
          expectedOutput:
            "[ { _id: 'prod-2', title: 'Node APIs', fileSizeMb: 12 } ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نوع بلا تحقق شرطي",
            en: "Warning: type without conditional validation",
          },
          body: {
            ar: "Polymorphic بلا قواعد لكل type قد يقبل ورقيًا بلا صفحات؛ أضف تحققًا شرطيًا عند الإنتاج.",
            en: "Polymorphic without per-type rules may accept paper without pages; add conditional validation in production.",
          },
        },
      },
      {
        title: {
          ar: "تحقق مخطط يرفض الفوضى عند الباب",
          en: "Schema validation refusing chaos at the door",
        },
        paragraphs: {
          ar: [
            "مرونة MongoDB بلا تحقق تتحول لحقول بأسماء متعددة وأنواع متضاربة تكتشفها تقارير لاحقة. تحقق مخطط بـ$jsonSchema يفرض حقولًا لازمة وأنواعًا ومديات عند كل كتابة، فيُرفض كتاب بسعر نصي أو بلا عنوان فورًا برسالة واضحة. في الكود قاعدة تحقق على مجموعة كتب ومحاولة إدخال فاسدة تُرفض؛ لاحظ أن التحقق لا يصلح بيانات قديمة فاسدة، فتحتاج تدقيقًا وتنظيفًا قبل تفعيله صارمًا على مجموعة قائمة.",
            "وأنماط تصميم تحل مشاكل قياس: Bucket يجمع قياسات زمنية في مستندات فترات بدل مستند لكل نبضة، وComputed يخزن مجموعًا محسوبًا يقرأ كثيرًا ويتحدث نادرًا، وSubset يبقي أحدث عناصر في مستند رئيسي وأرشيفًا منفصلًا، وPolymorphic يوحد منتجات بأنواع مختلفة في مجموعة واحدة بحقل نوع. كل نمط مقايضة قراءة وكتابة وتعقيد؛ لا تطبقه استباقيًا بلا مشكلة مقاسة، فتعقيد بلا ألم دين صيانة.",
          ],
          en: [
            "MongoDB flexibility without validation becomes fields with multiple names and conflicting types discovered by later reports. Schema validation with $jsonSchema enforces required fields, types, and ranges at every write, so a book with text price or no title is refused immediately with a clear message. In the code, a validation rule on the books collection and a corrupt insert attempt refused; notice validation does not fix old corrupt data, so you need audit and cleaning before enabling it strictly on an existing collection.",
            "Design patterns solve scale problems: Bucket groups time measurements into period documents instead of one per tick, Computed stores a calculated total read often and updated rarely, Subset keeps newest items in a main document with separate archive, and Polymorphic unifies differently-typed products in one collection with a type field. Each pattern trades read, write, and complexity; do not apply it preemptively without a measured problem, because complexity without pain is maintenance debt.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\ndb.runCommand({ collMod: \"books\", validator: { $jsonSchema: {\n  bsonType: \"object\", required: [\"title\", \"price\"],\n  properties: { title: { bsonType: \"string\" },\n                price: { bsonType: \"number\", minimum: 0 } } } } })\ntry {\n  db.books.insertOne({ title: \"Bad\", price: \"free\" })\n} catch (e) { print(\"rejected:\", e.codeName) }",
          explanation: {
            ar: "قاعدة تحقق تفرض عنوانًا نصيًا وسعرًا رقميًا غير سالب، فيُرفض إدخال سعر نصي عند الباب بدل اكتشافه في تقرير.",
            en: "A validation rule enforces a text title and non-negative numeric price, so a text-price insert is refused at the door instead of discovered in a report.",
          },
          expectedOutput: "rejected: DocumentValidationFailure",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق في التطبيق فقط",
          en: "Mistake: validation only in app",
        },
        body: {
          ar: "مسار كتابة آخر يتجاوزه؛ قاعدة الخادم خط دفاع أخير.",
          en: "Another write path bypasses it; server rule is last defense.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: error على بيانات قديمة مخالفة",
          en: "Mistake: error over invalid old data",
        },
        body: {
          ar: "تحديثات تنكسر فجأة؛ ابدأ warn وأصلح ثم شدّد.",
          en: "Updates suddenly break; start warn, fix, then tighten.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محسوب بلا صيانة",
          en: "Mistake: computed without maintenance",
        },
        body: {
          ar: "مجموع قديم يكذب بثقة؛ حدّثه ذريًا مع مصدره.",
          en: "Stale total lies confidently; update atomically with source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قاعدة عميلة",
          en: "Exercise: customer rule",
        },
        prompt: {
          ar: "أنشئ customers_validated ببريد نصي مطلوب ومدينة اختيارية واختبر صالحًا ومخالفًا.",
          en: "Create customers_validated with required text email, optional city, test valid and invalid.",
        },
        requirements: {
          ar: ["$jsonSchema وrequired.", "اختبار رفض."],
          en: ["$jsonSchema and required.", "Rejection test."],
        },
        hint: {
          ar: "انسخ قاعدة الكتاب وبدّل الحقول.",
          en: "Copy book rule, change fields.",
        },
        solution: {
          language: "javascript",
          code: 'db.createCollection("customers_validated", {\n  validator: { $jsonSchema: {\n    bsonType: "object", required: ["email"],\n    properties: { email: { bsonType: "string" }, city: { bsonType: "string" } }\n  } },\n  validationAction: "error"\n})\ndb.customers_validated.insertOne({ _id: "cust-v1", email: "sara@example.com", city: "Cairo" })',
          explanation: {
            ar: "قاعدة بريد مطلوب وكتاب صالح ينجح؛ بلا بريد يرفض.",
            en: "Required email rule, valid insert succeeds; without email rejects.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دلو قياسات",
          en: "Exercise: measurement bucket",
        },
        prompt: {
          ar: "أنشئ دلو حساس لساعة فيه 4 قراءات وعدد ومتوسط صحيحان.",
          en: "Create sensor hour bucket with 4 readings and correct count and average.",
        },
        requirements: {
          ar: ["متوسط محسوب يدويًا صحيح."],
          en: ["Correct hand-computed average."],
        },
        hint: {
          ar: "اجمع واقسم على 4.",
          en: "Sum and divide by 4.",
        },
        solution: {
          language: "javascript",
          code: 'db.sensor_buckets.insertOne({\n  _id: "sensor-2-2026-12-28T10", sensorId: "sensor-2",\n  hour: new Date("2026-12-28T10:00:00Z"),\n  readings: [20, 22, 21, 21], count: 4, avg: 21\n})',
          explanation: {
            ar: "قراءات وعدد ومتوسط متسقة في دلو واحد.",
            en: "Consistent readings, count, average in one bucket.",
          },
        },
      },
    ],
    takeawaysAr: [
      "$jsonSchema شكل منضبط على مرونة.",
      "error يرفض وwarn يراقب أثناء الإصلاح.",
      "Bucket للزمن وComputed للقراءة السريعة.",
      "Subset أحدث قليل مضمّن والباقي منفصل.",
      "Polymorphic أنواع بحقل type وتحقق شرطي.",
    ],
    takeawaysEn: [
      "$jsonSchema disciplined shape on flexibility.",
      "error rejects, warn observes during repair.",
      "Bucket for time, Computed for fast reads.",
      "Subset embeds recent few, rest separate.",
      "Polymorphic types with type field and conditional rules.",
    ],
    glossary: [
      {
        term: "Schema validation",
        definition: {
          ar: "قواعد خادم لشكل المستند.",
          en: "Server rules for document shape.",
        },
      },
      {
        term: "Bucket pattern",
        definition: {
          ar: "تجميع قياسات زمنية في دلو.",
          en: "Grouping time measurements in bucket.",
        },
      },
      {
        term: "Computed pattern",
        definition: {
          ar: "قيمة محسوبة مسبقًا للقراءة.",
          en: "Precomputed value for reading.",
        },
      },
      {
        term: "Subset pattern",
        definition: {
          ar: "تضمين جزء حديث فقط.",
          en: "Embedding only recent subset.",
        },
      },
      {
        term: "Polymorphic",
        definition: {
          ar: "أنواع مختلفة بمجموعة وحقل type.",
          en: "Different types, one collection, type field.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: validated insert\ndb.books_validated.insertOne({ _id: "book-v2", title: "Clean Shape", price: 39 })',
    quiz: [
      {
        questionAr: "مستند بلا سعر في مجموعة متحقق منها error. النتيجة؟",
        questionEn:
          "Document without price in error-validated collection. Result?",
        optionsAr: [
          "يرفض الخادم الإدخال",
          "يقبل ويخفي",
          "يولّد سعرًا",
          "يحذف المجموعة",
        ],
        optionsEn: [
          "Server rejects insert",
          "Accepts and hides",
          "Generates price",
          "Drops collection",
        ],
        answer: 0,
        explanationAr: "required مع error رفض صريح.",
        explanationEn: "required with error is explicit rejection.",
      },
      {
        questionAr: "قياسات حرارة كل ثانية لسنوات. النمط؟",
        questionEn: "Per-second temperature for years. Pattern?",
        optionsAr: [
          "مستند لكل قراءة دائمًا",
          "Bucket زمني",
          "Subset فقط",
          "حذف القديم فورًا",
        ],
        optionsEn: [
          "Document per reading always",
          "Time Bucket",
          "Subset only",
          "Delete old immediately",
        ],
        answer: 1,
        explanationAr: "الدلو يجمع زمنًا ويقلل مستندات وفهارس.",
        explanationEn: "Bucket groups time, reducing documents/indexes.",
      },
      {
        questionAr: "مجموع طلبات يُعرض في كل صفحة. النمط؟",
        questionEn: "Order total shown on every page. Pattern?",
        optionsAr: [
          "تجميع عند كل قراءة حتمًا",
          "حذف المجموع",
          "Computed محسوب عند الكتابة",
          "مرجع بلا فهرس",
        ],
        optionsEn: [
          "Aggregate every read always",
          "Delete total",
          "Computed on write",
          "Reference without index",
        ],
        answer: 2,
        explanationAr: "احسب مرة واقرأ كثيرًا مع صيانة ذرية.",
        explanationEn: "Compute once, read many, maintain atomically.",
      },
      {
        questionAr: "ورقي وإلكتروني بخصائص مختلفة في كتالوج واحد. النمط؟",
        questionEn:
          "Paper and ebook different attributes, one catalog. Pattern?",
        optionsAr: [
          "مجموعتان بلا بحث موحد حتمًا",
          "مستند عملاق",
          "حذف الخصائص",
          "Polymorphic بحقل type",
        ],
        optionsEn: [
          "Two collections, no unified search always",
          "Giant document",
          "Delete attributes",
          "Polymorphic with type field",
        ],
        answer: 3,
        explanationAr: "type يميز والتحقق الشرطي يضبط.",
        explanationEn: "type distinguishes, conditional validation controls.",
      },
    ],
  },
  {
    slug: "indexes-explain-performance",
    titleAr: "الفهارس (Indexes) وEXPLAIN: لماذا الاستعلام سريع أو بطيء؟",
    titleEn: "Indexes and explain: why is a query fast or slow?",
    summaryAr:
      "تنشئ فهارس مفردة ومركبة وفريدة ومتعددة المفاتيح ونصية، وتقرأ خطة التنفيذ بدل التخمين.",
    summaryEn:
      "Create single, compound, unique, multikey, and text indexes, and read execution plans instead of guessing.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/indexes/",
    prerequisitesAr: ["نمذجة وتحقق من مخطط."],
    prerequisitesEn: ["Modeling and schema validation."],
    objectivesAr: [
      "شرح فهرس B-tree ومسح مجموعة COLLSCAN.",
      "إنشاء فهرس مركب بترتيب ESR.",
      "فهرس فريد وجزئي ومتعدد مفاتيح ونصي.",
      "قراءة explain وtotalDocsExamined.",
      "موازنة سرعة قراءة وكلفة كتابة وفهارس ميتة.",
    ],
    objectivesEn: [
      "Explain B-tree index and COLLSCAN collection scan.",
      "Create compound index in ESR order.",
      "Unique, partial, multikey, text indexes.",
      "Read explain and totalDocsExamined.",
      "Balance read speed, write cost, dead indexes.",
    ],
    explanationAr: [
      "الفهرس (Index) بنية مرتبة B-tree تصل للمستندات المطابقة دون مسح المجموعة كلها. بلا فهرس مناسب يحدث COLLSCAN مسح كامل يبطأ مع النمو، وبفهرس IXSCAN يقفز الخادم للمطابق.",
      "الفهرس المركب على حقول عدة وترتيبه مهم؛ قاعدة ESR: مساواة Equality أولًا، ثم ترتيب Sort، ثم نطاق Range. فهرس author ثم price يخدم مؤلفًا محددًا مرتبًا بالسعر.",
      "أنواع خاصة: فريد Unique يمنع تكرار بريد، وجزئي Partial يفهرس جزءًا فقط، ومتعدد مفاتيح Multikey لمصفوفة وسوم، ونصي Text لبحث كلمات، وTTL لحذف منتهٍ تلقائيًا. كل فهرس يكلف كتابة ومساحة وذاكرة.",
      "explain('executionStats') خطة تنفيذ بأرقام: مرحلة الفوز وعدد المفاتيح والمستندات المفحوصة والمعادة. قارن قبل وبعد؛ لا تحسين بلا قياس.",
    ],
    explanationEn: [
      "An index is an ordered B-tree structure reaching matching documents without scanning the whole collection. Without a suitable index COLLSCAN full scan slows with growth; with IXSCAN the server jumps to matches.",
      "A compound index covers several fields and order matters; ESR rule: Equality first, then Sort, then Range. Index author then price serves a given author sorted by price.",
      "Special types: Unique prevents duplicate email, Partial indexes a subset, Multikey for tag arrays, Text for word search, TTL auto-expires. Every index costs writes, space, memory.",
      "explain('executionStats') is an execution plan with numbers: winning stage, keys and documents examined and returned. Compare before and after; no optimisation without measurement.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فهرس مؤلف وسعر",
          en: "Start here: easy example first — author and price index",
        },
        paragraphs: {
          ar: ["أنشئ فهرسًا مركبًا ثم استعلم بما يخدمه."],
          en: ["Create a compound index then query what it serves."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.createIndex({ author: 1, price: 1 })\ndb.books.find({ author: "Sara" }).sort({ price: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) createIndex يبني فهرسًا مركبًا author تصاعديًا ثم price، و1 اتجاه تصاعدي. (2) find مؤلفة Sara مساواة وsort سعر؛ الفهرس يخدم الشرط والترتيب معًا بلا فرز منفصل.",
            en: "Line by line: (1) createIndex builds compound author ascending then price, 1 is ascending. (2) find author Sara equality and sort price; index serves filter and sort together with no separate sort.",
          },
          expectedOutput: "author_1_price_1",
        },
        table: {
          title: {
            ar: "قرار: أي فهرس؟",
            en: "Decision: which index?",
          },
          headers: {
            ar: ["الحاجة", "الفهرس", "ملاحظة"],
            en: ["Need", "Index", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "بريد لا يتكرر",
                "فريد email",
                "نظّف تكرارًا قبل الإنشاء",
              ],
              cellsEn: [
                "Email never duplicates",
                "Unique email",
                "Clean duplicates before creation",
              ],
            },
            {
              cellsAr: [
                "مؤلف مرتب بسعر",
                "مركب author,price",
                "ESR مساواة ثم ترتيب",
              ],
              cellsEn: [
                "Author sorted by price",
                "Compound author,price",
                "ESR equality then sort",
              ],
            },
            {
              cellsAr: ["وسوم مصفوفة", "متعدد مفاتيح tags", "مدخل لكل وسم"],
              cellsEn: ["Tag array", "Multikey tags", "Entry per tag"],
            },
            {
              cellsAr: ["جلسات تنتهي", "TTL على انتهاء", "حذف تلقائي بعد مدة"],
              cellsEn: [
                "Expiring sessions",
                "TTL on expiry",
                "Auto-delete after duration",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ESR قبل إنشاء الفهرس",
            en: "Tip: ESR before creating index",
          },
          body: {
            ar: "مساواة ثم ترتيب ثم نطاق؛ رتّب حقول فهرسك على هذا النحو.",
            en: "Equality, Sort, Range; order index fields this way.",
          },
        },
      },
      {
        title: {
          ar: "فريد وجزئي ومتعدد مفاتيح",
          en: "Unique, partial, and multikey",
        },
        paragraphs: {
          ar: ["بريد لا يتكرر، وكتب متاحة فقط، ووسوم مصفوفة."],
          en: ["Email never duplicates, available books only, tag arrays."],
        },
        code: {
          language: "javascript",
          snippet:
            "db.customers.createIndex({ email: 1 }, { unique: true })\ndb.books.createIndex({ price: 1 }, { partialFilterExpression: { stock: { $gt: 0 } } })\ndb.books.createIndex({ tags: 1 })\ndb.books.getIndexes().length",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) فهرس بريد فريد يرفض تكرار عميلة بنفس البريد. (2) فهرس سعر جزئي للمتاح مخزونه موجب فقط فيصغر. (3) فهرس وسوم متعدد مفاتيح: مدخل لكل وسم. (4) عدّ فهارس الكتب للتحقق.",
            en: "Line by line: (1) Unique email index rejects duplicate customer email. (2) Partial price index only for in-stock books, smaller. (3) Multikey tags index: entry per tag. (4) Count book indexes to verify.",
          },
          expectedOutput: "4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فريد على بيانات مكررة",
            en: "Warning: unique over duplicated data",
          },
          body: {
            ar: "إنشاء فريد يفشل إن وجد تكرار؛ نظّف أولًا واختبر في بيئة آمنة.",
            en: "Unique creation fails if duplicates exist; clean first, test safely.",
          },
        },
      },
      {
        title: {
          ar: "explain: قس لا تخمّن",
          en: "Explain: measure, do not guess",
        },
        paragraphs: {
          ar: ["اقرأ عدد المستندات المفحوصة لاستعلام مؤلفة مفهرس."],
          en: ["Read documents examined for an indexed author query."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.find({ author: "Sara" }).explain("executionStats").executionStats.totalDocsExamined\ndb.books.find({ author: "Sara" }).explain("executionStats").queryPlanner.winningPlan.stage',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) find مؤلفة Sara ثم explain بإحصاءات تنفيذ، ونأخذ totalDocsExamined عدد ما فُحص فعلًا. (2) مرحلة خطة الفوز؛ مع فهرس مناسب تكون FETCH فوق IXSCAN لا COLLSCAN.",
            en: "Line by line: (1) find author Sara then explain with execution stats, taking totalDocsExamined actually inspected. (2) Winning plan stage; with suitable index FETCH over IXSCAN, not COLLSCAN.",
          },
          expectedOutput: "FETCH",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فهرس مغطٍّ",
            en: "Note: covering index",
          },
          body: {
            ar: "إن حمل الفهرس كل حقول الاستعلام والإسقاط أجاب وحده بلا جلب مستندات.",
            en: "If index carries all filter and projection fields it answers alone without fetching documents.",
          },
        },
      },
      {
        title: {
          ar: "explain بيدك: فحص مجموعة كاملة مقابل فهرس",
          en: "Explain by hand: collection scan versus index",
        },
        paragraphs: {
          ar: [
            "استعلام بلا فهرس يفحص كل مستند في المجموعة، وفهرس على حقل الشرط يقفز للمطابق مباشرة. explain بأرقام: مستندات مفحوصة مقابل معادة، ومرحلة COLLSCAN تعني فحصًا كاملًا وIXSCAN تعني فهرسًا. في الكود مقارنة قبل فهرس مؤلف وبعده؛ نسبة مفحوص لمعاد قريبة من واحد هدف صحي، وألف لواحد يعني فهرسًا ناقصًا أو شرطًا غير قابل للفهرسة كتعبير منتظم بلا بادئة.",
            "وفهرس مركب ترتيبه مهم: مساواة أولًا ثم فرز ثم مدى، قاعدة ESR العملية. وفريد يفرض عدم تكرار كبريد مستخدم، وجزئي يفهرس شريحة حية فقط فيصغر، ومتعدد مفاتيح يفهرس عناصر مصفوفة. وكل فهرس كلفة كتابة وذاكرة، ففهرس لا يخدم استعلامًا حقيقيًا عبء. راجع فهارس غير مستخدمة دوريًا واحذفها، وقِس قبل إضافة وبعدها على بيانات بحجم إنتاجي؛ فهرس على ألف مستند تجريبي لا يثبت شيئًا عن مليون.",
          ],
          en: [
            "A query without an index examines every document in the collection; an index on the condition field jumps straight to matches. Explain in numbers: documents examined versus returned, with COLLSCAN meaning full scan and IXSCAN meaning index. The code compares before and after an author index; an examined-to-returned ratio near one is a healthy goal, and a thousand to one means a missing index or a non-indexable condition like a regular expression without prefix.",
            "Compound index order matters: equality first, then sort, then range — the practical ESR rule. Unique enforces non-duplication like user email, partial indexes only a live slice so it stays small, and multikey indexes array elements. Every index costs write and memory, so an index serving no real query is burden. Review unused indexes periodically and drop them, and measure before and after adding on production-sized data; an index on a thousand test documents proves nothing about a million.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\nlet e = db.books.find({ author: \"Martin\" }).explain(\"executionStats\")\nprint(\"before index stage:\", e.queryPlanner.winningPlan.stage,\n      \"examined:\", e.executionStats.totalDocsExamined)\ndb.books.createIndex({ author: 1, price: 1 })\ne = db.books.find({ author: \"Martin\" }).explain(\"executionStats\")\nprint(\"after index examined:\", e.executionStats.totalDocsExamined,\n      \"returned:\", e.executionStats.nReturned)",
          explanation: {
            ar: "explain يكشف فحصًا كاملًا قبل الفهرس ومستندات مفحوصة بقدر المعادة بعده، فيُقاس أثر الفهرس لا يُخمن.",
            en: "Explain reveals a full scan before the index and examined documents equal to returned after it, so index effect is measured, not guessed.",
          },
          expectedOutput: "before index stage: COLLSCAN examined: 5\nafter index examined: 1 returned: 1",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرس لكل حقل",
          en: "Mistake: index on every field",
        },
        body: {
          ar: "كتابة ومساحة وذاكرة تتضخم؛ افهرس أنماط استعلام حقيقية.",
          en: "Writes, space, memory bloat; index real query patterns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب مركب عشوائي",
          en: "Mistake: random compound order",
        },
        body: {
          ar: "فهرس price,author لا يخدم author وحده كفهرس author,price.",
          en: "price,author index does not serve author alone like author,price.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا explain",
          en: "Mistake: optimising without explain",
        },
        body: {
          ar: "قد لا يُستخدم فهرسك أصلًا؛ قس قبل وبعد.",
          en: "Your index may not even be used; measure before/after.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فهرس طلبات عميلة",
          en: "Exercise: customer orders index",
        },
        prompt: {
          ar: "أنشئ فهرسًا لطلبات عميلة مرتبة بالأحدث واشرح ESR.",
          en: "Create index for customer orders newest first, explain ESR.",
        },
        requirements: {
          ar: ["customerId مساواة ثم createdAt تنازلي."],
          en: ["customerId equality then createdAt descending."],
        },
        hint: {
          ar: "مساواة قبل ترتيب.",
          en: "Equality before sort.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.createIndex({ customerId: 1, createdAt: -1 })\ndb.orders.find({ customerId: "cust-1" }).sort({ createdAt: -1 })',
          explanation: {
            ar: "فهرس مركب يخدم شرط عميلة وترتيب أحدث معًا.",
            en: "Compound index serves customer filter and newest sort together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن خطة",
          en: "Exercise: compare a plan",
        },
        prompt: {
          ar: "اعرض مرحلة خطة استعلام وسم وعدد مستنداته المفحوصة.",
          en: "Show plan stage and docs examined for a tag query.",
        },
        requirements: {
          ar: ["explain executionStats."],
          en: ["explain executionStats."],
        },
        hint: {
          ar: "winningPlan وtotalDocsExamined.",
          en: "winningPlan and totalDocsExamined.",
        },
        solution: {
          language: "javascript",
          code: 'const plan = db.books.find({ tags: "api" }).explain("executionStats")\nplan.queryPlanner.winningPlan.stage\nplan.executionStats.totalDocsExamined',
          explanation: {
            ar: "مرحلة وعدد مفحوص دليل استخدام الفهرس أو غيابه.",
            en: "Stage and examined count prove index use or absence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفهرس B-tree يقفز للمطابق وCOLLSCAN مسح كامل.",
      "مركب بترتيب ESR مساواة ترتيب نطاق.",
      "فريد وجزئي ومتعدد مفاتيح ونصي وTTL بحسب الحاجة.",
      "explain أرقام لا تخمين.",
      "كل فهرس كلفة كتابة ومساحة.",
    ],
    takeawaysEn: [
      "B-tree index jumps to matches, COLLSCAN full scan.",
      "Compound in ESR equality-sort-range order.",
      "Unique, partial, multikey, text, TTL as needed.",
      "Explain is numbers, not guessing.",
      "Every index costs writes and space.",
    ],
    glossary: [
      {
        term: "Index",
        definition: {
          ar: "فهرس مرتب للوصول السريع.",
          en: "Ordered structure for fast access.",
        },
      },
      {
        term: "COLLSCAN",
        definition: {
          ar: "مسح مجموعة كامل.",
          en: "Full collection scan.",
        },
      },
      {
        term: "IXSCAN",
        definition: {
          ar: "مسح فهرس للمطابق.",
          en: "Index scan for matches.",
        },
      },
      {
        term: "Compound index",
        definition: {
          ar: "فهرس حقول عدة بترتيب مهم.",
          en: "Multi-field index, order matters.",
        },
      },
      {
        term: "Covering index",
        definition: {
          ar: "فهرس يجيب وحده بلا جلب.",
          en: "Index answering alone without fetch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: compound index\ndb.books.createIndex({ author: 1, price: 1 })\ndb.books.find({ author: "Sara" }).sort({ price: 1 })',
    quiz: [
      {
        questionAr: "استعلام مؤلف محدد مرتب بسعر. الفهرس؟",
        questionEn: "Given author sorted by price. Index?",
        optionsAr: [
          "{ price: 1, author: 1 } دائمًا أفضل",
          "{ author: 1, price: 1 }",
          "لا فهرس",
          "فهرس عنوان فقط",
        ],
        optionsEn: [
          "{ price: 1, author: 1 } always better",
          "{ author: 1, price: 1 }",
          "No index",
          "Title index only",
        ],
        answer: 1,
        explanationAr: "ESR: مساواة المؤلف قبل ترتيب السعر.",
        explanationEn: "ESR: author equality before price sort.",
      },
      {
        questionAr: "خطة فيها COLLSCAN على مجموعة ضخمة. المعنى؟",
        questionEn: "Plan shows COLLSCAN on huge collection. Meaning?",
        optionsAr: [
          "أسرع خطة دائمًا",
          "فهرس مغطٍّ",
          "مسح كامل بلا فهرس مناسب",
          "حذف تلقائي",
        ],
        optionsEn: [
          "Always fastest plan",
          "Covering index",
          "Full scan, no suitable index",
          "Auto-delete",
        ],
        answer: 2,
        explanationAr: "COLLSCAN يفحص الكل؛ ابحث فهرسًا مناسبًا.",
        explanationEn: "COLLSCAN inspects all; seek suitable index.",
      },
      {
        questionAr: "بريد عميلة لا يتكرر. الفهرس؟",
        questionEn: "Customer email never duplicates. Index?",
        optionsAr: ["جزئي على مدينة", "متعدد مفاتيح", "TTL", "فريد على email"],
        optionsEn: ["Partial on city", "Multikey", "TTL", "Unique on email"],
        answer: 3,
        explanationAr: "الفريد يفرض عدم التكرار في الخادم.",
        explanationEn: "Unique enforces non-duplication server-side.",
      },
      {
        questionAr: "لماذا لا نفهرس كل حقل؟",
        questionEn: "Why not index every field?",
        optionsAr: [
          "كلفة كتابة ومساحة وذاكرة",
          "الفهارس ممنوعة",
          "تبطئ كل قراءة دائمًا",
          "تلغي التحقق",
        ],
        optionsEn: [
          "Write, space, memory cost",
          "Indexes forbidden",
          "Always slows every read",
          "Cancels validation",
        ],
        answer: 0,
        explanationAr: "كل فهرس يُصان مع كل كتابة.",
        explanationEn: "Every index is maintained on every write.",
      },
    ],
  },
  {
    slug: "aggregation-pipeline-basics",
    titleAr: "خط التجميع (Aggregation Pipeline): $match و$group و$project",
    titleEn: "Aggregation pipeline: $match, $group, and $project",
    summaryAr:
      "تحوّل مستندات كثيرة إلى تقارير: تصفية وتجميع وحساب وترتيب في مراحل متسلسلة.",
    summaryEn:
      "Turn many documents into reports: filter, group, compute, and sort in sequential stages.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/aggregation/",
    prerequisitesAr: ["استعلام وفهارس."],
    prerequisitesEn: ["Querying and indexes."],
    objectivesAr: [
      "فهم مرحلة Pipeline وتسلسلها.",
      "تصفية مبكرة بـ$match لاستخدام فهرس.",
      "تجميع بـ$group و$sum و$avg و$count.",
      "تشكيل مخرجات بـ$project و$sort و$limit.",
      "تقرير مبيعات لكل مؤلف.",
    ],
    objectivesEn: [
      "Understand pipeline stages and sequence.",
      "Filter early with $match to use indexes.",
      "Group with $group, $sum, $avg, $count.",
      "Shape output with $project, $sort, $limit.",
      "Sales report per author.",
    ],
    explanationAr: [
      "خط التجميع (Aggregation Pipeline) سلسلة مراحل؛ مخرجات مرحلة مدخلات التالية. $match يصفي كشرط find، و$group يجمع بمفتاح ويحسب، و$project يشكل الحقول، و$sort و$limit يرتبان ويحدان.",
      "$match أولًا يقلل العمل ويستخدم فهرسًا إن وجد؛ تجميع ملايين ثم تصفية هدر. و$group مفتاحه _id في النتيجة، و$sum: 1 يعدّ، و$sum: '$price' يجمع أسعارًا، وعلامة $ قبل اسم حقل تعني قيمته.",
      "التجميع قراءة تحليلية لا يغير البيانات الأصلية إلا بمراحل كتابة لاحقة. تقارير لوحة تحكم ومبيعات ومخزون منخفض تطبيقات يومية.",
      "رتب المراحل بوعي: صفِّ، جمّع، شكّل، رتّب، حدّد. واختبر على بذرة صغيرة معروفة النتيجة قبل ملايين.",
    ],
    explanationEn: [
      "Aggregation pipeline is a stage chain; one stage output feeds next. $match filters like find, $group groups by key and computes, $project shapes fields, $sort and $limit order and cap.",
      "$match first reduces work and uses an index if present; grouping millions then filtering wastes. $group key is _id in output, $sum: 1 counts, $sum: '$price' sums prices; $ before field name means its value.",
      "Aggregation is analytical reading, not changing source data except later write stages. Dashboards, sales, low-stock reports are daily uses.",
      "Order stages deliberately: filter, group, shape, sort, limit. Test on small seed with known result before millions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدد كتب كل مؤلف",
          en: "Start here: easy example first — books per author",
        },
        paragraphs: {
          ar: ["تجميع واحد بسيط على بذرة الكتب."],
          en: ["One simple grouping on seed books."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.aggregate([\n  { $group: { _id: "$author", books: { $sum: 1 } } },\n  { $sort: { _id: 1 } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) aggregate يفتح مصفوفة مراحل. (2) $group يجمع بمفتاح author؛ $author قيمة الحقل، وbooks مجموع $sum: 1 أي عدّ كل كتاب واحدًا. (3) $sort بالمفتاح أبجديًا. (4) إغلاق الخط.",
            en: "Line by line: (1) aggregate opens stages array. (2) $group groups by author key; $author is field value, books sums $sum: 1 counting each book. (3) $sort by key alphabetically. (4) Close pipeline.",
          },
          expectedOutput:
            "[ { _id: 'Lina', books: 1 }, { _id: 'Omar', books: 1 }, { _id: 'Sara', books: 2 } ]",
        },
        table: {
          title: {
            ar: "قرار: أي مرحلة؟",
            en: "Decision: which stage?",
          },
          headers: {
            ar: ["الحاجة", "المرحلة", "مثال"],
            en: ["Need", "Stage", "Example"],
          },
          rows: [
            {
              cellsAr: ["تصفية مبكرة", "$match", "مخزون موجب"],
              cellsEn: ["Early filter", "$match", "Positive stock"],
            },
            {
              cellsAr: ["مجموع لكل مفتاح", "$group مع $sum", "إيراد لكل عميلة"],
              cellsEn: [
                "Total per key",
                "$group with $sum",
                "Revenue per customer",
              ],
            },
            {
              cellsAr: ["إعادة تسمية حقول", "$project", "_id إلى customerId"],
              cellsEn: ["Rename fields", "$project", "_id to customerId"],
            },
            {
              cellsAr: ["أعلى نتائج", "$sort ثم $limit", "أعلى 3 إيرادًا"],
              cellsEn: ["Top results", "$sort then $limit", "Top 3 revenue"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: $ قبل الحقل قيمة",
            en: "Tip: $ before field is value",
          },
          body: {
            ar: "'$author' قيمة حقل المؤلف، و'author' نص حرفي؛ فرق يغير النتيجة كلها.",
            en: "'$author' is author field value, 'author' literal text; difference changes everything.",
          },
        },
      },
      {
        title: {
          ar: "تصفية ثم تجميع وحساب",
          en: "Filter then group and compute",
        },
        paragraphs: {
          ar: ["كتب متاحة فقط، ومتوسط سعر ومجموع مخزون لكل مؤلف."],
          en: [
            "Available books only, average price and total stock per author.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.aggregate([\n  { $match: { stock: { $gt: 0 } } },\n  { $group: { _id: "$author", avgPrice: { $avg: "$price" }, totalStock: { $sum: "$stock" } } },\n  { $sort: { avgPrice: -1 } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) aggregate مراحل. (2) $match مخزون موجب أولًا. (3) $group بمؤلف ومتوسط سعر $avg ومجموع مخزون $sum. (4) ترتيب بمتوسط تنازلي. (5) إغلاق.",
            en: "Line by line: (1) aggregate stages. (2) $match positive stock first. (3) $group by author, average price $avg, total stock $sum. (4) Sort average descending. (5) Close.",
          },
          expectedOutput:
            "[ { _id: 'Omar', avgPrice: 65, totalStock: 4 }, { _id: 'Sara', avgPrice: 57, totalStock: 20 }, { _id: 'Lina', avgPrice: 39, totalStock: 25 } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: $match مبكرًا",
            en: "Note: $match early",
          },
          body: {
            ar: "تصفية أولًا تقلل مستندات التجميع وتستفيد فهرسًا.",
            en: "Filtering first reduces grouping documents and can use an index.",
          },
        },
      },
      {
        title: {
          ar: "تشكيل تقرير مبيعات",
          en: "Shaping a sales report",
        },
        paragraphs: {
          ar: ["مجموع طلبات كل عميلة مع إعادة تسمية حقول وحدّ أعلى ثلاث."],
          en: ["Order totals per customer, renamed fields, top three limit."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $match: { status: { $ne: "cancelled" }, customerId: { $exists: true } } },\n  { $group: { _id: "$customerId", revenue: { $sum: "$total" }, orders: { $sum: 1 } } },\n  { $project: { _id: 0, customerId: "$_id", revenue: 1, orders: 1 } },\n  { $sort: { revenue: -1 } },\n  { $limit: 3 }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مراحل. (2) $match استبعاد ملغي. (3) $group بعميلة ومجموع إيراد وعدد طلبات. (4) $project يخفي _id ويسميه customerId ويبقي إيرادًا وعددًا. (5) ترتيب إيراد تنازلي. (6) أعلى ثلاث. (7) إغلاق.",
            en: "Line by line: (1) Stages. (2) $match exclude cancelled. (3) $group by customer, revenue sum, order count. (4) $project hides _id renaming customerId, keeps revenue/orders. (5) Sort revenue descending. (6) Top three. (7) Close.",
          },
          expectedOutput:
            "[ { revenue: 168, orders: 2, customerId: 'cust-1' }, { revenue: 59, orders: 1, customerId: 'cust-3' } ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجميع بلا $match على ضخم",
            en: "Warning: grouping huge data without $match",
          },
          body: {
            ar: "تقارير ثقيلة متكررة قد تحتاج فهرسًا أو محسوبًا مسبقًا أو تشغيلًا مجدولًا.",
            en: "Repeated heavy reports may need indexes, precomputation, or scheduled runs.",
          },
        },
      },
      {
        title: {
          ar: "خط تجميع بمراحل: صفِّ مبكرًا وجمّع واشكل",
          en: "Pipeline in stages: filter early, group, shape",
        },
        paragraphs: {
          ar: [
            "خط التجميع مراحل متسلسلة يمر فيها كل مستند: $match يصفّي مبكرًا فيقلل عمل كل مرحلة بعده ويستفيد من فهرس، و$group يجمع بمفتاح ويحسب عدًا ومجموعًا ومتوسطًا، و$project يشكل مخرج التقرير، و$sort و$limit لأعلى نتائج. في الكود إيراد كل مؤلف من كتب مباعة؛ لاحظ أن $match أولًا ليس ترتيبًا تجميليًا بل فرق أداء على ملايين المستندات، وأن $group بلا مفتاح يجمع الكل في صف إجمالي واحد.",
            "وأخطاء شائعة: تجميع قبل تصفية فيحسب ما سيرمى، ومتوسط متوسطات بدل مجموع على عدد، ونسيان أن $sum بواحد يعدّ وبقيمة حقل يجمع. وابنِ خطك مرحلة مرحلة مشغّلًا بعد كل إضافة ومراقبًا مخرجًا وسيطًا؛ خط من عشر مراحل يكتب دفعة واحدة ويخطئ لا يُصحح. وتجميع تقارير ثقيلة متكررة قد يستحق نتيجة مخزنة محدثة دوريًا بدل حساب حي يزاحم كتابات إنتاج.",
          ],
          en: [
            "An aggregation pipeline is sequential stages each document passes: $match filters early reducing every later stage's work and using an index, $group groups by key computing count, sum, and average, $project shapes report output, and $sort with $limit for top results. In the code, revenue per author from sold books; notice $match first is not cosmetic order but a performance difference on millions of documents, and $group with no key aggregates all into one total row.",
            "Common errors: grouping before filtering computing what will be discarded, averaging averages instead of sum over count, and forgetting $sum with one counts while with a field value sums. Build your pipeline stage by stage, running after each addition and watching intermediate output; a ten-stage pipeline written at once and erring cannot be debugged. Heavy repeated report aggregation may deserve a stored result refreshed periodically instead of live computation competing with production writes.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\ndb.orders.aggregate([\n  { $match: { status: \"paid\" } },\n  { $unwind: \"$items\" },\n  { $group: { _id: \"$items.title\",\n              copies: { $sum: \"$items.qty\" },\n              revenue: { $sum: { $multiply: [\"$items.price\", \"$items.qty\"] } } } },\n  { $sort: { revenue: -1 } }\n])",
          explanation: {
            ar: "تصفية مدفوع أولًا ثم تفكيك بنود وتجميع بعنوان الكتاب ينتج نسخًا وإيرادًا لكل كتاب مرتبًا تنازليًا.",
            en: "Filtering paid first, then unwinding items and grouping by book title produces copies and revenue per book sorted descending.",
          },
          expectedOutput: "[ { _id: 'Refactoring', copies: 2, revenue: 280 },\n  { _id: 'Clean Code', copies: 1, revenue: 120 } ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان $ قبل حقل",
          en: "Mistake: forgetting $ before field",
        },
        body: {
          ar: "$sum: 'price' يجمع نصًا لا قيمة؛ اكتب '$price'.",
          en: "$sum: 'price' sums text not value; write '$price'.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: $match متأخر",
          en: "Mistake: late $match",
        },
        body: {
          ar: "تجميع الكل ثم تصفية هدر؛ صفِّ أولًا ما أمكن.",
          en: "Grouping all then filtering wastes; filter first when possible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح _id غامض في تقرير",
          en: "Mistake: cryptic _id key in report",
        },
        body: {
          ar: "أعد تسميته بـ$project ليفهم قارئ التقرير.",
          en: "Rename with $project so report readers understand.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخزون لكل مؤلف",
          en: "Exercise: stock per author",
        },
        prompt: {
          ar: "احسب عدد كتب ومجموع مخزون كل مؤلف مرتبًا بمخزون تنازلي.",
          en: "Compute book count and total stock per author sorted by stock descending.",
        },
        requirements: {
          ar: ["$group و$sort."],
          en: ["$group and $sort."],
        },
        hint: {
          ar: "$sum: 1 عدّ و$sum: '$stock' مجموع.",
          en: "$sum: 1 counts, $sum: '$stock' totals.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.aggregate([\n  { $group: { _id: "$author", books: { $sum: 1 }, stock: { $sum: "$stock" } } },\n  { $sort: { stock: -1 } }\n])',
          explanation: {
            ar: "تجميع بمؤلف وعدّ ومجموع ثم ترتيب مخزون.",
            en: "Group by author with count/total then stock sort.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متوسط سعر متاح",
          en: "Exercise: available average price",
        },
        prompt: {
          ar: "متوسط سعر كتب متاحة كلها في نتيجة واحدة.",
          en: "Average price of all available books in one result.",
        },
        requirements: {
          ar: ["$match ثم $group بمفتاح null."],
          en: ["$match then $group null key."],
        },
        hint: {
          ar: "_id: null يجمع الكل مجموعة واحدة.",
          en: "_id: null groups all into one.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.aggregate([\n  { $match: { stock: { $gt: 0 } } },\n  { $group: { _id: null, avgPrice: { $avg: "$price" } } }\n])',
          explanation: {
            ar: "تصفية متاح ثم متوسط عام واحد.",
            en: "Filter available then one overall average.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Pipeline مراحل متسلسلة.",
      "$match أولًا و$group بمفتاح _id.",
      "$sum: 1 عدّ و$sum: '$price' مجموع.",
      "$project تشكيل و$sort و$limit أعلى نتائج.",
      "اختبر على بذرة معروفة.",
    ],
    takeawaysEn: [
      "Pipeline is sequential stages.",
      "$match first, $group key _id.",
      "$sum: 1 count, $sum: '$price' total.",
      "$project shape, $sort/$limit top results.",
      "Test on known seed.",
    ],
    glossary: [
      {
        term: "Aggregation pipeline",
        definition: {
          ar: "خط مراحل تحليل متسلسلة.",
          en: "Sequential analysis stages.",
        },
      },
      {
        term: "$match",
        definition: {
          ar: "مرحلة تصفية كشرط find.",
          en: "Filter stage like find.",
        },
      },
      {
        term: "$group",
        definition: {
          ar: "تجميع بمفتاح وحساب.",
          en: "Group by key and compute.",
        },
      },
      {
        term: "Accumulator",
        definition: {
          ar: "مجمع مثل $sum و$avg.",
          en: "Accumulator such as $sum/$avg.",
        },
      },
      {
        term: "$project",
        definition: {
          ar: "تشكيل حقول المخرجات.",
          en: "Shaping output fields.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: books per author\ndb.books.aggregate([\n  { $group: { _id: "$author", books: { $sum: 1 } } },\n  { $sort: { _id: 1 } }\n])',
    quiz: [
      {
        questionAr: "عدّ مستندات داخل $group. التعبير؟",
        questionEn: "Count documents inside $group. Expression?",
        optionsAr: [
          "{ $sum: 'one' }",
          "{ $avg: 1 } دائمًا",
          "{ $sum: 1 }",
          "{ $match: 1 }",
        ],
        optionsEn: [
          "{ $sum: 'one' }",
          "{ $avg: 1 } always",
          "{ $sum: 1 }",
          "{ $match: 1 }",
        ],
        answer: 2,
        explanationAr: "$sum: 1 يضيف واحدًا لكل مستند.",
        explanationEn: "$sum: 1 adds one per document.",
      },
      {
        questionAr: "أين يوضع $match غالبًا؟",
        questionEn: "Where does $match usually go?",
        optionsAr: [
          "أخيرًا دائمًا",
          "بعد $limit حتمًا",
          "لا يوضع",
          "أولًا قبل التجميع",
        ],
        optionsEn: [
          "Always last",
          "After $limit necessarily",
          "Never",
          "First, before grouping",
        ],
        answer: 3,
        explanationAr: "تصفية مبكرة تقلل العمل وتستخدم فهرسًا.",
        explanationEn: "Early filtering reduces work, uses index.",
      },
      {
        questionAr: "'$price' في تجميع تعني؟",
        questionEn: "'$price' in aggregation means?",
        optionsAr: ["قيمة حقل السعر", "نص price حرفيًا", "عملة", "خطأ صياغة"],
        optionsEn: [
          "Value of price field",
          "Literal text price",
          "Currency",
          "Syntax error",
        ],
        answer: 0,
        explanationAr: "$ قبل الاسم قيمة الحقل.",
        explanationEn: "$ before name is field value.",
      },
      {
        questionAr: "أعلى 3 إيرادًا. ترتيب المراحل؟",
        questionEn: "Top 3 revenue. Stage order?",
        optionsAr: [
          "$limit ثم $group",
          "$group ثم $sort تنازلي ثم $limit 3",
          "$project فقط",
          "$match أخيرًا",
        ],
        optionsEn: [
          "$limit then $group",
          "$group, sort descending, $limit 3",
          "$project only",
          "$match last",
        ],
        answer: 1,
        explanationAr: "اجمع ورتّب ثم حدّد.",
        explanationEn: "Group, sort, then limit.",
      },
    ],
  },
];
