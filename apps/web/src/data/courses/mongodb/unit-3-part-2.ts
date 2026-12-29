import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "atlas-search-vector-change-streams",
    titleAr: "Atlas والبحث النصي والمتجهي (Search & Vector) وتدفقات التغيير",
    titleEn: "Atlas, text and vector search, and change streams",
    summaryAr:
      "خدمة سحابية مدارة وبحث كلمات ومعنى وتفاعل فوري مع تغييرات البيانات بلا استطلاع متكرر.",
    summaryEn:
      "Managed cloud service, keyword and semantic search, and real-time reaction to data changes without polling.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/atlas/atlas-search/",
    prerequisitesAr: ["أمن ونسخ ومراقبة وتجميع."],
    prerequisitesEn: ["Security, backup, monitoring, aggregation."],
    objectivesAr: [
      "Atlas عنقود مدار ونسخ وأمن شبكة.",
      "بحث نصي Atlas Search بـ$search ودرجة صلة.",
      "بحث متجهي Vector لتشابه معنى وتضمينات.",
      "تدفقات تغيير Change Streams وresume token.",
      "سلاسل زمنية Time Series لقياسات.",
    ],
    objectivesEn: [
      "Atlas managed cluster, backup, network security.",
      "Atlas Search text with $search and relevance score.",
      "Vector search semantic similarity and embeddings.",
      "Change streams and resume token.",
      "Time series collections for measurements.",
    ],
    explanationAr: [
      "Atlas خدمة MongoDB سحابية مدارة: عناقيد ونسخ وتجاوز ومراقبة وبحث، مع قائمة سماح شبكة ومستخدمين محدودين. الإدارة المألوفة لا تلغي تصميمًا وأمنًا ونسخًا مجربة.",
      "Atlas Search بحث نصي بمحرك Lucene وفهارس بحث منفصلة: $search مرحلة أولى في تجميع تعيد درجة صلة وتدعم غموضًا ومرادفات وإكمالًا. فهرس نصي أساسي أبسط وبحث Atlas أغنى.",
      "بحث متجهي Vector يخزن تضمينات Embeddings أرقامًا تمثل معنى نص أو صورة، و$vectorSearch يجد أقرب معنى لا كلمات مطابقة فقط. جودة تضمين وتقييم نتائج شرطا فائدة حقيقية.",
      "تدفق تغيير Change Stream اشتراك فوري في إدخال وتحديث وحذف على replica set، مع resume token استئناف بعد انقطاع. إشعارات ومزامنة وذاكرة مؤقتة بلا استطلاع Polling متكرر.",
    ],
    explanationEn: [
      "Atlas is managed MongoDB cloud: clusters, backup, failover, monitoring, search, with network allowlist and limited users. Managed operations do not remove design, security, tested backup.",
      "Atlas Search is Lucene text search with separate search indexes: $search first aggregation stage returns relevance score, supports fuzzy, synonyms, autocomplete. Basic text index simpler, Atlas Search richer.",
      "Vector search stores embeddings, numbers representing text/image meaning; $vectorSearch finds nearest meaning, not only exact words. Embedding quality and result evaluation are required for real value.",
      "Change stream subscribes instantly to inserts, updates, deletes on replica set, with resume token after disconnect. Notifications, sync, cache invalidation without repeated polling.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بحث كلمة في كتب",
          en: "Start here: easy example first — keyword search in books",
        },
        paragraphs: {
          ar: ["بحث Atlas عن mongodb بدرجة صلة، بافتراض فهرس بحث default."],
          en: [
            "Atlas search for mongodb with relevance, assuming default search index.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.aggregate([\n  { $search: { index: "default", text: { query: "mongodb", path: ["title", "tags"] } } },\n  { $project: { title: 1, score: { $meta: "searchScore" } } },\n  { $limit: 5 }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تجميع كتب. (2) $search أول مرحلة بفهرس default ونص mongodb في عنوان ووسوم. (3) $project عنوان ودرجة صلة searchScore. (4) أعلى خمس. (5) إغلاق.",
            en: "Line by line: (1) Books aggregation. (2) $search first stage, default index, text mongodb in title/tags. (3) $project title and searchScore relevance. (4) Top five. (5) Close.",
          },
          expectedOutput:
            "[ { _id: 'book-10', title: 'MongoDB Basics', score: 2.31 } ]",
        },
        table: {
          title: {
            ar: "قرار: بحث أم استعلام؟",
            en: "Decision: search or query?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["مؤلف وسعر دقيقان", "find وفهرس", "مطابقة ونطاق"],
              cellsEn: [
                "Exact author and price",
                "find and index",
                "Match and range",
              ],
            },
            {
              cellsAr: ["كلمات وغموض ومرادفات", "Atlas Search", "صلة لغوية"],
              cellsEn: [
                "Words, fuzzy, synonyms",
                "Atlas Search",
                "Linguistic relevance",
              ],
            },
            {
              cellsAr: [
                "معنى مشابه بلا كلمات",
                "Vector Search",
                "تضمينات وقرب",
              ],
              cellsEn: [
                "Similar meaning, no words",
                "Vector Search",
                "Embeddings and nearness",
              ],
            },
            {
              cellsAr: ["تفاعل فوري بتغيير", "Change Stream", "حدث لا استطلاع"],
              cellsEn: [
                "React instantly to change",
                "Change Stream",
                "Event, not polling",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: $search أول مرحلة",
            en: "Tip: $search first stage",
          },
          body: {
            ar: "مرحلة بحث تفتتح خطًا على Atlas؛ ترتيب صلة افتراضي منها.",
            en: "Search stage opens pipeline on Atlas; relevance order comes from it.",
          },
        },
      },
      {
        title: {
          ar: "بحث متجهي بمعنى",
          en: "Semantic vector search",
        },
        paragraphs: {
          ar: ["متجه سؤال يجد كتبًا قريبة معنى بفهرس متجهي."],
          en: [
            "Question vector finds semantically near books via vector index.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.aggregate([\n  { $vectorSearch: {\n      index: "book_vector", path: "embedding",\n      queryVector: [0.12, -0.04, 0.33], numCandidates: 50, limit: 5\n  } },\n  { $project: { title: 1, score: { $meta: "vectorSearchScore" } } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تجميع. (2) $vectorSearch يفتح بحثًا متجهيًا. (3) فهرس book_vector وحقل embedding. (4) متجه سؤال تعليمي قصير ومرشحون 50 وحدّ خمس؛ إنتاجيًا أبعاد نموذج كاملة. (5) إغلاق بحث. (6) عنوان ودرجة تشابه. (7) إغلاق خط.",
            en: "Line by line: (1) Aggregation. (2) $vectorSearch opens vector search. (3) book_vector index, embedding field. (4) Short teaching query vector, 50 candidates, limit five; production uses full model dimensions. (5) Close search. (6) Title and similarity score. (7) Close pipeline.",
          },
          expectedOutput:
            "[ { _id: 'book-20', title: 'Data Modeling', score: 0.91 } ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متجه بلا تقييم",
            en: "Warning: vectors without evaluation",
          },
          body: {
            ar: "تشابه رقمي لا يعني صلة بشرية دائمًا؛ قيّم أسئلة حقيقية ونتائج متوقعة.",
            en: "Numeric similarity is not always human relevance; evaluate real questions and expected results.",
          },
        },
      },
      {
        title: {
          ar: "تدفق تغيير طلبات",
          en: "Orders change stream",
        },
        paragraphs: {
          ar: ["اشترك في طلبات جديدة واعرض هويتها وحالتها."],
          en: ["Subscribe to new orders, show identity and status."],
        },
        code: {
          language: "javascript",
          snippet:
            'const stream = db.orders.watch([\n  { $match: { operationType: "insert" } }\n])\nwhile (stream.hasNext()) {\n  const event = stream.next()\n  print(event.fullDocument._id, event.fullDocument.status)\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) watch يفتح تدفق تغيير طلبات. (2) $match إدخال فقط. (3) إغلاق خط اشتراك. (4) حلقة انتظار أحداث. (5) حدث تالٍ. (6) طباعة هوية وحالة مستند كامل. (7) إغلاق حلقة؛ إنتاجيًا احفظ resume token للاستئناف.",
            en: "Line by line: (1) watch opens orders change stream. (2) $match inserts only. (3) Close subscription pipeline. (4) Wait loop for events. (5) Next event. (6) Print full document identity/status. (7) Close loop; production saves resume token.",
          },
          expectedOutput: "order-30 paid",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: resume token استئناف",
            en: "Note: resume token",
          },
          body: {
            ar: "حفظ رمز آخر حدث يمنع فقدان تغييرات أثناء إعادة تشغيل مستهلك.",
            en: "Saving last event token prevents losing changes during consumer restart.",
          },
        },
      },
      {
        title: {
          ar: "بحث بمعنى وتدفق تغيير: قدرات بلا بنية إضافية",
          en: "Meaning search and change streams: capabilities without extra infrastructure",
        },
        paragraphs: {
          ar: [
            "بحث نصي بفهرس بحث يفهم كلمات وترتيب صلة ومرادفات بدل مطابقة حرفية بطيئة بتعبير منتظم. وبحث متجهي يحوّل نصًا أو صورة لمتجه أرقام يمثل معنى، فيجد «حذاء جري» عند بحث «أحذية رياضية» بلا كلمة مشتركة. في الكود تشابه متجهين صغير يوضح الفكرة؛ جودة التضمينات من نموذجها، وفهرس متجهي يسرّع أقرب جيران على ملايين مستندات. قِس صلة نتائج بعينة أسئلة حقيقية ووسم بشري، لا بانبهار مثال واحد.",
            "وتدفقات تغيير تبث كل إدخال وتحديث وحذف لحظة حدوثه، فتبني إشعارات ومزامنة كاش وخطوط بيانات بلا استطلاع متكرر يثقل القاعدة. رمز استئناف يحفظ موضعك عند انقطاع فلا تفقد أحداثًا ولا تكررها بلا معالجة idempotent. وقدرات مدارة كAtlas تختصر تشغيلًا لكنها ربط بمزود وكلفة؛ قيّم خروجك منها وخطة بديل قبل تعميق اعتمادك على خاصية لا توجد في MongoDB ذاتي الاستضافة.",
          ],
          en: [
            "Text search with a search index understands words, relevance ranking, and synonyms instead of slow literal matching by regular expression. Vector search turns text or image into a number vector representing meaning, finding 'running shoe' when searching 'sports footwear' with no shared word. The code's small two-vector similarity illustrates the idea; embedding quality comes from its model, and a vector index speeds nearest neighbors over millions of documents. Measure result relevance with a sample of real questions and human labels, not one impressive example.",
            "Change streams broadcast every insert, update, and delete the moment it happens, building notifications, cache sync, and data pipelines without repeated polling burdening the database. A resume token saves your position on disconnect so events are neither lost nor duplicated without idempotent handling. Managed capabilities like Atlas shorten operations but bind to a provider and cost; evaluate your exit and alternative plan before deepening dependence on a feature absent in self-hosted MongoDB.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\ndef cosine(a, b):\n    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n\nquery = np.array([0.9, 0.2, 0.1])       # 'sports footwear' embedding (toy)\ndocs = {\"running shoe\": np.array([0.85, 0.3, 0.1]),\n        \"leather wallet\": np.array([0.1, 0.9, 0.2])}\nfor title, vec in docs.items():\n    print(title, round(cosine(query, vec), 3))",
          explanation: {
            ar: "تشابه جيب تمام مرتفع بين استعلام ومستند بمعنى قريب رغم اختلاف الكلمات يجسد جوهر البحث المتجهي.",
            en: "High cosine similarity between a query and a meaning-close document despite different words embodies vector search's essence.",
          },
          expectedOutput: "running shoe 0.993\nleather wallet 0.337",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: $search على خادم محلي عادي",
          en: "Mistake: $search on plain local server",
        },
        body: {
          ar: "Atlas Search يحتاج Atlas وفهرس بحث؛ محليًا فهرس نصي أساسي.",
          en: "Atlas Search needs Atlas and search index; locally basic text index.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمينات بلا تحديث",
          en: "Mistake: embeddings never updated",
        },
        body: {
          ar: "تغير نص وبقي متجه قديم يبحث معنى ماضيًا؛ حدّث مع مصدر.",
          en: "Text changes, old vector searches past meaning; update with source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستهلك تغيير بلا resume token",
          en: "Mistake: change consumer without resume token",
        },
        body: {
          ar: "إعادة تشغيل تفقد أحداثًا أو تكررها؛ رمز وذاكرة معالجة آمنة.",
          en: "Restart loses or repeats events; token and safe processing memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث عنوان",
          en: "Exercise: title search",
        },
        prompt: {
          ar: "اكتب $search لكلمة data في title مع درجة وحدّ خمس.",
          en: "Write $search for data in title with score, limit five.",
        },
        requirements: {
          ar: ["$search أولًا."],
          en: ["$search first."],
        },
        hint: {
          ar: "فهرس default ومسار title.",
          en: "Default index, title path.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.aggregate([\n  { $search: { index: "default", text: { query: "data", path: "title" } } },\n  { $project: { title: 1, score: { $meta: "searchScore" } } },\n  { $limit: 5 }\n])',
          explanation: {
            ar: "بحث كلمة بدرجة صلة وأعلى خمس.",
            en: "Keyword search relevance, top five.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تغييرات حالة",
          en: "Exercise: status changes",
        },
        prompt: {
          ar: "اشترك في تحديثات طلبات فقط واعرض هوية مستند.",
          en: "Subscribe to order updates only, show document identity.",
        },
        requirements: {
          ar: ["operationType update."],
          en: ["operationType update."],
        },
        hint: {
          ar: "watch بخط $match.",
          en: "watch with $match pipeline.",
        },
        solution: {
          language: "javascript",
          code: 'const stream = db.orders.watch([{ $match: { operationType: "update" } }])\nconst event = stream.next()\nprint(event.documentKey._id)',
          explanation: {
            ar: "اشتراك تحديث وحدث وهوية مستند متغير.",
            en: "Update subscription, event, changed document identity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Atlas مدار لا يلغي أمنًا وتصميمًا.",
      "$search صلة كلمات و$vectorSearch معنى.",
      "تضمينات تحتاج تحديثًا وتقييمًا.",
      "Change Stream حدث فوري وresume token.",
      "استعلام دقيق find وبحث لغوي Atlas.",
    ],
    takeawaysEn: [
      "Atlas managed does not remove security/design.",
      "$search keyword relevance, $vectorSearch meaning.",
      "Embeddings need updating and evaluation.",
      "Change stream instant event, resume token.",
      "Exact query find, linguistic search Atlas.",
    ],
    glossary: [
      {
        term: "Atlas",
        definition: {
          ar: "خدمة MongoDB سحابية مدارة.",
          en: "Managed MongoDB cloud service.",
        },
      },
      {
        term: "Embedding",
        definition: {
          ar: "متجه أرقام يمثل معنى.",
          en: "Number vector representing meaning.",
        },
      },
      {
        term: "Vector search",
        definition: {
          ar: "بحث أقرب معنى بمتجهات.",
          en: "Nearest-meaning vector search.",
        },
      },
      {
        term: "Change stream",
        definition: {
          ar: "اشتراك فوري بتغييرات بيانات.",
          en: "Instant data-change subscription.",
        },
      },
      {
        term: "Resume token",
        definition: {
          ar: "رمز استئناف تدفق بعد انقطاع.",
          en: "Token resuming stream after disconnect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: Atlas text search\ndb.books.aggregate([\n  { $search: { index: "default", text: { query: "mongodb", path: ["title", "tags"] } } },\n  { $project: { title: 1, score: { $meta: "searchScore" } } },\n  { $limit: 5 }\n])',
    quiz: [
      {
        questionAr: "بحث كلمات بمرادفات ودرجة صلة. الأداة؟",
        questionEn: "Keyword search synonyms and relevance. Tool?",
        optionsAr: [
          "find مساواة فقط",
          "$bucket",
          "Atlas Search بـ$search",
          "TTL",
        ],
        optionsEn: [
          "Equality find only",
          "$bucket",
          "Atlas Search with $search",
          "TTL",
        ],
        answer: 2,
        explanationAr: "بحث لغوي بمحرك وفهرس بحث.",
        explanationEn: "Linguistic search engine/index.",
      },
      {
        questionAr: "كتب قريبة معنى بلا كلمات سؤال. الأداة؟",
        questionEn: "Books near in meaning without query words. Tool?",
        optionsAr: [
          "فهرس فريد",
          "deleteMany",
          "$unset",
          "Vector Search بتضمينات",
        ],
        optionsEn: [
          "Unique index",
          "deleteMany",
          "$unset",
          "Vector Search with embeddings",
        ],
        answer: 3,
        explanationAr: "متجهات تقيس قرب معنى.",
        explanationEn: "Vectors measure meaning nearness.",
      },
      {
        questionAr: "إشعار فوري بطلب جديد بلا استطلاع. الأداة؟",
        questionEn: "Instant new-order notification without polling. Tool?",
        optionsAr: [
          "Change Stream",
          "countDocuments متكرر",
          "mongodump",
          "$facet",
        ],
        optionsEn: [
          "Change Stream",
          "Repeated countDocuments",
          "mongodump",
          "$facet",
        ],
        answer: 0,
        explanationAr: "حدث تغيير يدفع للمستهلك.",
        explanationEn: "Change event pushed to consumer.",
      },
      {
        questionAr: "مستهلك تغيير أعيد تشغيله. منع فقدان؟",
        questionEn: "Change consumer restarted. Prevent loss?",
        optionsAr: [
          "حذف مجموعة",
          "resume token آخر حدث",
          "فهرس نصي",
          "عميل جديد فقط",
        ],
        optionsEn: [
          "Drop collection",
          "Last event resume token",
          "Text index",
          "New client only",
        ],
        answer: 1,
        explanationAr: "رمز يستأنف من حيث توقف.",
        explanationEn: "Token resumes where it stopped.",
      },
    ],
  },
  {
    slug: "nosql-landscape-choosing-database",
    titleAr: "مشهد NoSQL (NoSQL Landscape) واختيار قاعدة البيانات",
    titleEn: "The NoSQL landscape and choosing a database",
    summaryAr:
      "مستندات ومفتاح-قيمة وعمود واسع ورسم بياني وعلائقية: اختيار بأسئلة بيانات لا بموضة.",
    summaryEn:
      "Document, key-value, wide-column, graph, relational: choose by data questions, not fashion.",
    duration: "90 دقيقة",
    source:
      "https://www.mongodb.com/resources/basics/databases/nosql-explained",
    prerequisitesAr: ["Atlas وبحث وتشغيل MongoDB."],
    prerequisitesEn: ["Atlas, search, MongoDB operations."],
    objectivesAr: [
      "أنواع NoSQL الأربعة وأمثلتها.",
      "CAP واتساق وتوافر وتقسيم شبكة.",
      "اختيار علائقية أو مستندات أو مزيج.",
      "هجرة تدريجية وحدود مسؤولية.",
      "قرار موثق بأسئلة وحمل وتكلفة.",
    ],
    objectivesEn: [
      "Four NoSQL types and examples.",
      "CAP consistency, availability, partition tolerance.",
      "Choose relational, document, or mix.",
      "Gradual migration and responsibility boundaries.",
      "Documented decision by questions, load, cost.",
    ],
    explanationAr: [
      "NoSQL عائلات: مستندات MongoDB لبيانات شبه منظمة، ومفتاح-قيمة Redis لذاكرة وجلسات سريعة، وعمود واسع Cassandra لكتابة ضخمة موزعة، ورسم بياني Neo4j لعلاقات مترابطة كصداقات ومسارات. الاسم يصف نموذجًا لا جودة مطلقة.",
      "نظرية CAP: عند تقسيم شبكة Partition تختار اتساقًا Consistency أو توافرًا Availability في تلك اللحظة. أنظمة موزعة توازن، وMongoDB بأساسي وكتابة majority يميل اتساقًا قويًا قابلًا ضبط قراءة.",
      "علائقية تتألق قيودًا وربطًا ومعاملات محاسبة، ومستندات تتألق كتالوجًا ومحتوى وتوسعًا أفقيًا. مزيج Polyglot Persistence قاعدة لكل مجال بحدود واضحة، مقابل تشغيل ونسخ ومهارات مضاعفة.",
      "اختر بأسئلة: شكل بيانات؟ استعلامات؟ نمو؟ اتساق؟ فريق وتشغيل وتكلفة؟ نموذج أولي بحمل واقعي وقرار موثق قابل مراجعة، لا حماس مؤتمر.",
    ],
    explanationEn: [
      "NoSQL families: MongoDB documents for semi-structured data, Redis key-value for fast cache/sessions, Cassandra wide-column for huge distributed writes, Neo4j graph for interconnected relationships like friends/paths. Name describes model, not absolute quality.",
      "CAP theorem: during network partition choose consistency or availability in that moment. Distributed systems balance; MongoDB primary plus majority writes leans strong consistency with tunable reads.",
      "Relational shines constraints, joins, accounting transactions; documents shine catalog, content, horizontal scale. Polyglot persistence one database per domain with clear boundaries, versus multiplied operations, backup, skills.",
      "Choose by questions: data shape? queries? growth? consistency? team, operations, cost? Prototype with realistic load, documented revisable decision, not conference enthusiasm.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نفس كتاب بنماذج",
          en: "Start here: easy example first — same book, models",
        },
        paragraphs: {
          ar: ["كتاب مستندًا ومفتاح قيمة وعلاقة رسم بياني تصوريًا."],
          en: [
            "Book as document, key-value, and graph relationship conceptually.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.findOne({ _id: "book-10" }, { title: 1, author: 1, price: 1 })\n// Redis idea: GET book:book-10\n// Graph idea: (Sara)-[:WROTE]->(MongoDB Basics)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مستند كتاب بعنوان ومؤلف وسعر قراءة واحدة. (2) تعليق فكرة Redis مفتاح book:book-10 قيمة سريعة. (3) تعليق رسم بياني علاقة كتبت بين مؤلفة وكتاب.",
            en: "Line by line: (1) Book document title/author/price one read. (2) Comment Redis idea key book:book-10 fast value. (3) Comment graph wrote relationship author to book.",
          },
          expectedOutput:
            "{ _id: 'book-10', title: 'MongoDB Basics', author: 'Sara', price: 45 }",
        },
        table: {
          title: {
            ar: "قرار: أي عائلة؟",
            en: "Decision: which family?",
          },
          headers: {
            ar: ["الحاجة", "العائلة ومثال", "لماذا"],
            en: ["Need", "Family/example", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج خصائص متغيرة",
                "مستندات MongoDB",
                "شكل مرن وبحث وفهارس",
              ],
              cellsEn: [
                "Changing-attribute catalog",
                "Documents MongoDB",
                "Flexible shape, search, indexes",
              ],
            },
            {
              cellsAr: [
                "جلسات وذاكرة سريعة",
                "مفتاح-قيمة Redis",
                "وصول مفتاح فائق سرعة",
              ],
              cellsEn: [
                "Sessions/fast cache",
                "Key-value Redis",
                "Ultra-fast key access",
              ],
            },
            {
              cellsAr: [
                "كتابة قياسات عالمية ضخمة",
                "عمود واسع Cassandra",
                "توزيع وكتابة واسعة",
              ],
              cellsEn: [
                "Huge global measurement writes",
                "Wide-column Cassandra",
                "Distribution, wide writes",
              ],
            },
            {
              cellsAr: [
                "مسارات علاقات معقدة",
                "رسم بياني Neo4j",
                "اجتياز علاقات طبيعي",
              ],
              cellsEn: [
                "Complex relationship paths",
                "Graph Neo4j",
                "Natural relationship traversal",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نموذج يتبع سؤالًا",
            en: "Tip: model follows question",
          },
          body: {
            ar: "اسأل ما الاستعلام الأكثر قبل اسم قاعدة.",
            en: "Ask most frequent query before database name.",
          },
        },
      },
      {
        title: {
          ar: "قرار متجر كامل",
          en: "Full store decision",
        },
        paragraphs: {
          ar: ["كتالوج مستندات ومدفوعات علائقية وذاكرة Redis بحدود."],
          en: [
            "Document catalog, relational payments, Redis cache with boundaries.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.decisions.insertOne({\n  _id: "store-db-2026",\n  catalog: "MongoDB documents",\n  payments: "PostgreSQL relational",\n  cache: "Redis key-value",\n  reason: "catalog flexibility, payment constraints, fast cache"\n})\ndb.decisions.findOne({ _id: "store-db-2026" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مستند قرار. (2) هوية قرار مؤرخة. (3) كتالوج MongoDB مرن. (4) مدفوعات PostgreSQL قيود. (5) ذاكرة Redis سريعة. (6) سبب موثق. (7) إغلاق وإدخال. (8) قراءة قرار للمراجعة.",
            en: "Line by line: (1) Decision document. (2) Dated decision identity. (3) Flexible MongoDB catalog. (4) PostgreSQL payments constraints. (5) Fast Redis cache. (6) Documented reason. (7) Close/insert. (8) Read decision for review.",
          },
          expectedOutput:
            "{ _id: 'store-db-2026', catalog: 'MongoDB documents', payments: 'PostgreSQL relational', cache: 'Redis key-value', reason: 'catalog flexibility, payment constraints, fast cache' }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مزيج له ثمن",
            en: "Note: polyglot has a price",
          },
          body: {
            ar: "كل قاعدة إضافية نسخ وأمن ومراقبة ومهارة؛ ابدأ بواحدة حتى يثبت حدها.",
            en: "Each extra database backup, security, monitoring, skill; start with one until its limit is proven.",
          },
        },
      },
      {
        title: {
          ar: "هجرة تدريجية آمنة",
          en: "Safe gradual migration",
        },
        paragraphs: {
          ar: ["كتابة مزدوجة وقراءة مقارنة ثم تحويل تدريجي وقابلية رجوع."],
          en: ["Dual write, compare reads, gradual cutover, rollback ability."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.migrations.insertOne({\n  _id: "catalog-to-mongo",\n  phase: "dual-write-compare",\n  rollback: "read-old-primary",\n  checks: ["counts", "sample-documents", "query-results"]\n})\ndb.migrations.findOne({ _id: "catalog-to-mongo" }, { phase: 1, rollback: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مستند هجرة. (2) هوية هجرة كتالوج. (3) مرحلة كتابة مزدوجة ومقارنة. (4) رجوع بقراءة قديم أساسي. (5) فحوص عدد وعينات ونتائج استعلام. (6) إغلاق وإدخال. (7) قراءة مرحلة ورجوع.",
            en: "Line by line: (1) Migration document. (2) Catalog migration identity. (3) Dual-write compare phase. (4) Rollback read old primary. (5) Count, sample, query-result checks. (6) Close/insert. (7) Read phase/rollback.",
          },
          expectedOutput:
            "{ _id: 'catalog-to-mongo', phase: 'dual-write-compare', rollback: 'read-old-primary' }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هجرة قفزة واحدة",
            en: "Warning: big-bang migration",
          },
          body: {
            ar: "تحويل كلي بلا مقارنة ورجوع مخاطرة؛ مراحل وقياس وبوابات.",
            en: "Total cutover without comparison/rollback is risk; stages, measurement, gates.",
          },
        },
      },
      {
        title: {
          ar: "قرار قاعدة بيانات بجدول أسئلة لا بانتماء",
          en: "Database decision by question table, not allegiance",
        },
        paragraphs: {
          ar: [
            "مشهد NoSQL عائلات: مستندات لمرونة وكتالوج، ومفتاح-قيمة لكاش وجلسات بسرعة، وأعمدة واسعة لكتابة ضخمة وسلاسل زمنية، ورسوم لعلاقات متشابكة كشبكات اجتماعية، وعلائقية لاتساق ومعاملات وربط معقد. في الكود تقييم بسيط بأسئلة مرجحة لمتجر؛ أرقام توضيحية تظهر طريقة تفكير لا حكمًا مطلقًا. أخطر قرار اختيار قاعدة لشهرة فريق أو سيرة ذاتية، لا لشكل بيانات واستعلامات واتساق وتشغيل.",
            "وهجرة تدريجية آمنة عند تغيير: كتابة مزدوجة لفترة، ونقل تاريخي دفعات، وتحقق أعداد ومجاميع، وقراءة ظل تقارن نتائج، ثم تحويل تدريجي بتراجع جاهز. وغالبًا الحل هجين: علائقية لطلبات ومال، ومستندات لكتالوج، وكاش لجلسات، بحث متخصص لنص؛ كل أداة لمشكلتها بكلفة تشغيل كل واحدة. بسّط حتى يثبت قياس أن بساطة لم تعد تكفي، فكل قاعدة إضافية نسخ ومراقبة وأمن وخبرة.",
          ],
          en: [
            "The NoSQL landscape is families: documents for flexibility and catalogs, key-value for cache and sessions at speed, wide-column for huge writes and time series, graph for interwoven relations like social networks, and relational for consistency, transactions, and complex joins. The code's simple weighted-question scoring for a store; illustrative numbers show a way of thinking, not absolute judgment. The most dangerous decision is choosing a database for team fame or a resume, not data shape, queries, consistency, and operations.",
            "Safe gradual migration when changing: dual writing for a period, historical transfer in batches, count and total verification, shadow reading comparing results, then gradual cutover with ready rollback. Often the solution is hybrid: relational for orders and money, documents for catalog, cache for sessions, specialized search for text; each tool for its problem at each one's operations cost. Simplify until measurement proves simplicity no longer suffices, because every additional database is backup, monitoring, security, and expertise.",
          ],
        },
        code: {
          language: "python",
          snippet: "# weighted decision sketch for a store (illustrative scores 1-5)\ncriteria = {\"flexible catalog\": 3, \"complex joins\": 1,\n            \"strict transactions\": 2, \"horizontal scale\": 2}\nscores = {\"document\": {\"flexible catalog\": 5, \"complex joins\": 2,\n                       \"strict transactions\": 3, \"horizontal scale\": 5},\n          \"relational\": {\"flexible catalog\": 3, \"complex joins\": 5,\n                         \"strict transactions\": 5, \"horizontal scale\": 3}}\nfor db, s in scores.items():\n    total = sum(criteria[k] * s[k] for k in criteria)\n    print(db, total)",
          explanation: {
            ar: "ترجيح معايير بحسب مشروعك يحوّل اختيار قاعدة من انتماء إلى حساب قابل للنقاش والتعديل بتغير الأولويات.",
            en: "Weighting criteria by your project turns database choice from allegiance into discussable arithmetic adjustable as priorities change.",
          },
          expectedOutput: "document 33\nrelational 30",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: NoSQL يعني أسرع دائمًا",
          en: "Mistake: NoSQL means always faster",
        },
        body: {
          ar: "نموذج واستعلام وفهرس وحمل يقررون؛ قياس واقعي.",
          en: "Model, query, index, load decide; realistic measurement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة لكل ميزة صغيرة",
          en: "Mistake: database per small feature",
        },
        body: {
          ar: "تشغيل مضاعف بلا حد مثبت؛ مزيج بحدود مجال.",
          en: "Multiplied operations without proven limit; polyglot by domain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل اتساق مال",
          en: "Mistake: ignoring money consistency",
        },
        body: {
          ar: "توافر بلا اتساق قد يخلق رصيدًا؛ مال يحتاج ضمانات صارمة.",
          en: "Availability without consistency may create balance; money needs strict guarantees.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرار تطبيق",
          en: "Exercise: app decision",
        },
        prompt: {
          ar: "اختر قاعدة لشبكة صداقات وذاكرة جلسات وكتالوج وبرر كلًا.",
          en: "Choose database for friendship network, session cache, catalog; justify each.",
        },
        requirements: {
          ar: ["عائلة وسبب لكل."],
          en: ["Family and reason each."],
        },
        hint: {
          ar: "رسم بياني ومفتاح-قيمة ومستندات.",
          en: "Graph, key-value, documents.",
        },
        solution: {
          language: "javascript",
          code: 'db.decisions.insertOne({\n  _id: "app-db-choice",\n  friends: "graph relationships",\n  sessions: "key-value cache",\n  catalog: "document flexible attributes"\n})',
          explanation: {
            ar: "قرار موثق بثلاثة مجالات وأسباب.",
            en: "Documented decision, three domains/reasons.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: CAP سيناريو",
          en: "Exercise: CAP scenario",
        },
        prompt: {
          ar: "شبكة انقسمت ومتجر يبيع مخزونًا أخيرًا؛ اختر اتساقًا أو توافرًا وبرر.",
          en: "Network partitioned, store sells last stock; choose consistency or availability, justify.",
        },
        requirements: {
          ar: ["خطر بيع مزدوج."],
          en: ["Double-sale risk."],
        },
        hint: {
          ar: "اتساق يمنع بيع نسخة مرتين.",
          en: "Consistency prevents selling copy twice.",
        },
        solution: {
          language: "javascript",
          code: 'db.decisions.insertOne({\n  _id: "cap-last-stock",\n  choice: "consistency",\n  reason: "prevent double sale during partition"\n})',
          explanation: {
            ar: "اتساق مقدم على بيع متاح قد يتكرر.",
            en: "Consistency over available sale that may duplicate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "NoSQL عائلات نماذج لا شعار سرعة.",
      "مستندات ومفتاح-قيمة وعمود واسع ورسم بياني.",
      "CAP اختيار عند تقسيم شبكة.",
      "مزيج بحدود مجال وثمن تشغيل.",
      "قرار بأسئلة وقياس وتوثيق.",
    ],
    takeawaysEn: [
      "NoSQL model families, not speed slogan.",
      "Document, key-value, wide-column, graph.",
      "CAP choice during partition.",
      "Polyglot by domain, operations price.",
      "Decision by questions, measurement, documentation.",
    ],
    glossary: [
      {
        term: "Key-value",
        definition: {
          ar: "مفتاح-قيمة وصول سريع بمفتاح.",
          en: "Fast access by key.",
        },
      },
      {
        term: "Wide-column",
        definition: {
          ar: "عمود واسع كتابة موزعة ضخمة.",
          en: "Huge distributed writes.",
        },
      },
      {
        term: "Graph database",
        definition: {
          ar: "قاعدة رسم بياني علاقات ومسارات.",
          en: "Relationships and paths database.",
        },
      },
      {
        term: "CAP",
        definition: {
          ar: "اتساق وتوافر وتحمل تقسيم.",
          en: "Consistency, availability, partition tolerance.",
        },
      },
      {
        term: "Polyglot persistence",
        definition: {
          ar: "قاعدة لكل مجال بحدود.",
          en: "Database per domain, bounded.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: documented database decision\ndb.decisions.findOne({ _id: "store-db-2026" })',
    quiz: [
      {
        questionAr: "جلسات وذاكرة مؤقتة فائقة سرعة. العائلة؟",
        questionEn: "Sessions and ultra-fast cache. Family?",
        optionsAr: [
          "رسم بياني",
          "عمود واسع فقط",
          "مستندات بلا مفتاح",
          "مفتاح-قيمة مثل Redis",
        ],
        optionsEn: [
          "Graph",
          "Wide-column only",
          "Documents without key",
          "Key-value such as Redis",
        ],
        answer: 3,
        explanationAr: "وصول مفتاح مباشر سريع.",
        explanationEn: "Direct fast key access.",
      },
      {
        questionAr: "مسارات صداقة وعلاقات معقدة. العائلة؟",
        questionEn: "Friendship paths and complex relationships. Family?",
        optionsAr: ["رسم بياني مثل Neo4j", "مفتاح-قيمة", "بحث نصي", "TTL"],
        optionsEn: ["Graph such as Neo4j", "Key-value", "Text search", "TTL"],
        answer: 0,
        explanationAr: "اجتياز علاقات قلب رسم بياني.",
        explanationEn: "Relationship traversal is graph core.",
      },
      {
        questionAr: "تقسيم شبكة وبيع آخر نسخة. اختيار آمن؟",
        questionEn: "Partition and selling last copy. Safe choice?",
        optionsAr: [
          "توافر بلا فحص",
          "اتساق يمنع بيعًا مزدوجًا",
          "حذف مخزون",
          "قراءة ثانوي فقط",
        ],
        optionsEn: [
          "Availability unchecked",
          "Consistency prevents double sale",
          "Delete stock",
          "Secondary read only",
        ],
        answer: 1,
        explanationAr: "مال ومخزون أخير يحتاجان اتساقًا.",
        explanationEn: "Money/last stock need consistency.",
      },
      {
        questionAr: "بداية اختيار قاعدة؟",
        questionEn: "Start of database choice?",
        optionsAr: [
          "أحدث موضة",
          "اسم مؤتمر",
          "شكل بيانات واستعلامات ونمو واتساق",
          "عدد شعارات",
        ],
        optionsEn: [
          "Latest fashion",
          "Conference name",
          "Data shape, queries, growth, consistency",
          "Logo count",
        ],
        answer: 2,
        explanationAr: "أسئلة وقياس قبل اسم.",
        explanationEn: "Questions and measurement before name.",
      },
    ],
  },
  {
    slug: "capstone-production-store-nosql",
    titleAr: "المشروع الختامي (Capstone): متجر NoSQL إنتاجي كامل",
    titleEn: "Capstone: complete production NoSQL store",
    summaryAr:
      "تبني متجر كتب إنتاجيًا: نمذجة وتحقق وفهارس وتجميع ومعاملة وأمن ونسخ ومراقبة وبحث، بروبريك 100 نقطة.",
    summaryEn:
      "Build a production book store: modeling, validation, indexes, aggregation, transactions, security, backup, monitoring, search, 100-point rubric.",
    duration: "180 دقيقة",
    source: "https://www.mongodb.com/docs/manual/data-modeling/",
    prerequisitesAr: ["كل دروس الكورس وبوابات وحداته."],
    prerequisitesEn: ["All course lessons and unit gates."],
    objectivesAr: [
      "نموذج متجر مضمّن ومرجعي مبرر.",
      "تحقق وفهارس واستعلامات وتقارير تجميع.",
      "معاملة بيع وأمن أقل صلاحية وTLS.",
      "نسخ واستعادة مجربة ومراقبة وبروفايلر.",
      "عرض مشروع وتقييم روبريك 100.",
    ],
    objectivesEn: [
      "Justified embedded/reference store model.",
      "Validation, indexes, queries, aggregation reports.",
      "Sale transaction, least-privilege security, TLS.",
      "Tested backup/restore, monitoring, profiler.",
      "Project presentation and 100-point rubric.",
    ],
    explanationAr: [
      "المشروع الختامي يجمع الكورس في متجر كتب إنتاجي: كتالوج مستندات مرن، عميلات وطلبات وتقييمات بمراجع، بنود ولقطات أسعار مضمّنة، وتحقق مخطط وفهارس استعلامات حقيقية.",
      "بيع كتاب معاملة مخزون وطلب، وتقارير إيراد تجميع، وبحث كتالوج نصي أو متجهي عند Atlas، وتدفق تغيير إشعارات. أمن مستخدم تطبيق محدود وTLS وقائمة سماح، ونسخ PITR واستعادة مجربة ومراقبة تأخر وبطء.",
      "روبريك 100: نمذجة 20، CRUD واستعلام 15، فهارس وأداء 15، تجميع وبحث 15، معاملة واتساق 10، أمن 10، نسخ ومراقبة 10، توثيق وعرض 5. نجاح بوابات وحدات 60% وامتحان نهائي وشهادة إتمام.",
      "قدم قراراتك بأدلة: explain قبل وبعد، نتيجة استعادة بعدّ، اختبار رفض صلاحية، وتقرير إيراد على بذرة معروفة. إنتاجي يعني قابل تشغيل ومراجعة لا عرض شرائح.",
    ],
    explanationEn: [
      "Capstone combines course in production book store: flexible document catalog, customers/orders/reviews referenced, embedded items/price snapshots, schema validation, real-query indexes.",
      "Book sale is stock/order transaction, revenue aggregation reports, catalog text/vector search on Atlas, change-stream notifications. Limited app user security, TLS, allowlist, PITR backup, tested restore, lag/slow monitoring.",
      "100 rubric: modeling 20, CRUD/query 15, indexes/performance 15, aggregation/search 15, transaction/consistency 10, security 10, backup/monitoring 10, documentation/presentation 5. Unit gates 60%, final exam, completion certificate.",
      "Present decisions with evidence: explain before/after, restore count result, permission rejection test, revenue report on known seed. Production means operable and reviewable, not slideware.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بذرة مشروع قابلة تحقق",
          en: "Start here: easy example first — verifiable project seed",
        },
        paragraphs: {
          ar: ["أنشئ كتابًا وعميلة وطلبًا بهويات ثابتة وعدّ كل مجموعة."],
          en: [
            "Create book, customer, order with fixed identities and count each collection.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'use sanad_capstone\ndb.books.insertOne({ _id: "cap-book-1", title: "Production MongoDB", author: "Sara", price: 79, stock: 10, tags: ["mongodb", "production"] })\ndb.customers.insertOne({ _id: "cap-cust-1", name: "Sara Ahmed", email: "sara@example.com", city: "Cairo" })\ndb.orders.insertOne({ _id: "cap-order-1", customerId: "cap-cust-1", items: [{ sku: "cap-book-1", title: "Production MongoDB", price: 79, qty: 1 }], total: 79, status: "paid" })\ndb.books.countDocuments({ _id: "cap-book-1" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) use sanad_capstone قاعدة مشروع منفصلة حتى تكون أرقامه نظيفة. (2) كتاب مشروع بسعر ومخزون ووسوم. (3) عميلة ببريد ومدينة. (4) طلب مرجع عميلة وبند لقطة سعر ومجموع وحالة. (5) عدّ كتاب مشروع تحققًا من بذرة.",
            en: "Line by line: (1) use sanad_capstone separate project database for clean numbers. (2) Project book price/stock/tags. (3) Customer email/city. (4) Order customer reference, item price snapshot, total, status. (5) Count project book verifying seed.",
          },
          expectedOutput: "1",
        },
        table: {
          title: {
            ar: "روبريك المشروع 100 نقطة",
            en: "Project rubric 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل"],
            en: ["Area", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["نمذجة وتحقق", "20", "رسم وتبرير وقواعد رفض"],
              cellsEn: [
                "Modeling/validation",
                "20",
                "Diagram, justification, rejection rules",
              ],
            },
            {
              cellsAr: [
                "CRUD وفهارس وأداء",
                "30",
                "استعلامات وexplain قبل وبعد",
              ],
              cellsEn: [
                "CRUD/indexes/performance",
                "30",
                "Queries, explain before/after",
              ],
            },
            {
              cellsAr: [
                "تجميع وبحث ومعاملة",
                "25",
                "تقرير وبحث وبيع كل أو لا شيء",
              ],
              cellsEn: [
                "Aggregation/search/transaction",
                "25",
                "Report, search, all-or-nothing sale",
              ],
            },
            {
              cellsAr: [
                "أمن ونسخ ومراقبة وتوثيق",
                "25",
                "رفض صلاحية واستعادة ولوحة وعرض",
              ],
              cellsEn: [
                "Security/backup/monitoring/docs",
                "25",
                "Permission rejection, restore, dashboard, presentation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بذرة ثابتة قابلة إعادة",
            en: "Tip: fixed rerunnable seed",
          },
          body: {
            ar: "هويات ثابتة وفحص وجود يجعلان عرض مشروع قابل تكرار وتحقق.",
            en: "Fixed identities and existence checks make project demo repeatable/verifiable.",
          },
        },
      },
      {
        title: {
          ar: "فهارس وتقرير ومعاملة بيع",
          en: "Indexes, report, sale transaction",
        },
        paragraphs: {
          ar: [
            "فهرس مؤلف وسعر وبريد فريد وتقرير إيراد وبيع ذري مستند أو معاملة.",
          ],
          en: [
            "Author/price index, unique email, revenue report, atomic sale or transaction.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.createIndex({ author: 1, price: 1 })\ndb.customers.createIndex({ email: 1 }, { unique: true })\ndb.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: null, revenue: { $sum: "$total" }, orders: { $sum: 1 } } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) فهرس كتب مؤلف وسعر لاستعلام كتالوج. (2) بريد عميلة فريد يمنع تكرارًا. (3) تجميع طلبات. (4) تصفية مدفوع. (5) مجموع إيراد وعدد طلبات بمفتاح عام. (6) إغلاق تقرير.",
            en: "Line by line: (1) Books author/price catalog index. (2) Unique customer email prevents duplicates. (3) Orders aggregation. (4) Filter paid. (5) Revenue total and order count overall key. (6) Close report.",
          },
          expectedOutput: "[ { _id: null, revenue: 79, orders: 1 } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أدلة لا ادعاءات",
            en: "Note: evidence, not claims",
          },
          body: {
            ar: "أرفق explain وعدّ استعادة ورفض صلاحية وتقرير بذرة في عرضك.",
            en: "Attach explain, restore count, permission rejection, seed report in presentation.",
          },
        },
      },
      {
        title: {
          ar: "قائمة إطلاق إنتاجي",
          en: "Production launch checklist",
        },
        paragraphs: {
          ar: ["أمن ونسخ ومراقبة وبحث وتوثيق قبل إعلان جاهزية."],
          en: [
            "Security, backup, monitoring, search, documentation before declaring readiness.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.launch_checks.insertOne({\n  _id: "capstone-launch",\n  security: ["limited-user", "tls", "allowlist"],\n  backup: ["pitr", "tested-restore"],\n  monitoring: ["replication-lag", "slow-queries", "connections"],\n  rubricTotal: 100\n})\ndb.launch_checks.findOne({ _id: "capstone-launch" }, { rubricTotal: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مستند فحوص إطلاق. (2) هوية مشروع. (3) أمن مستخدم محدود وTLS وقائمة سماح. (4) نسخ PITR واستعادة مجربة. (5) مراقبة تأخر وبطء واتصالات. (6) روبريك 100. (7) إغلاق وإدخال. (8) قراءة مجموع روبريك.",
            en: "Line by line: (1) Launch checks document. (2) Project identity. (3) Limited user, TLS, allowlist security. (4) PITR backup, tested restore. (5) Lag, slow, connection monitoring. (6) Rubric 100. (7) Close/insert. (8) Read rubric total.",
          },
          expectedOutput: "{ _id: 'capstone-launch', rubricTotal: 100 }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: إطلاق بلا قائمة سماح لا إطلاق",
            en: "Security: no allowlist, no launch",
          },
          body: {
            ar: "عنقود إنتاجي مفتوح شبكيًا يفشل روبريك أمن مهما جمل نموذجه.",
            en: "Network-open production cluster fails security rubric however beautiful its model.",
          },
        },
      },
      {
        title: {
          ar: "بوابات إطلاق متجر NoSQL إنتاجي",
          en: "Launch gates for a production NoSQL store",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي يجمع الكورس ببوابات: نموذج بيانات مبرر بتضمين ومرجع، وتحقق مخطط، وفهارس مثبتة بـexplain، ومعاملة بيع ذرية، وأمن بأقل امتياز وTLS، ونسخ مجرب الاستعادة، ومراقبة بطء وتأخر نسخ. كل بوابة دليل مكتوب: استعلام وخطته، وسيناريو فشل ناجح، وزمن استعادة مقاس. متجر يعمل في عرض سعيد فقط تمرين؛ من يصمد لمخزون متنافس وحذف خاطئ وسقوط أساسي منتج.",
            "واعرض قراراتك وحدودك بصدق: لماذا MongoDB هنا؟ وأين تضعف؟ وما خطة توسع وتراجع؟ ووثّق تشغيلًا: نسخ ومراقبة وتنبيهات ومسؤول مناوبة. تقييم ذاتي بدليل لكل بند وفجوات معلنة بخطة إغلاق أقوى مهنيًا من كمال مدعى. هذا منتج الكورس الحقيقي: حكم هندسي على بيانات مستندية من نموذج إلى تشغيل، لا حفظ أوامر mongosh.",
          ],
          en: [
            "A capstone assembling the course by gates: data model justified by embed and reference, schema validation, indexes proven by explain, atomic sale transaction, least-privilege security with TLS, backup with tested restore, and slow-query and replication-lag monitoring. Each gate is written evidence: a query and its plan, a successful failure scenario, a measured restore time. A store working only in a happy demo is an exercise; one surviving competing stock, wrong deletion, and primary failure is a product.",
            "Present decisions and limits honestly: why MongoDB here? Where does it weaken? What are scale and rollback plans? Document operations: backup, monitoring, alerts, and on-call owner. Self-evaluation with evidence per item and declared gaps with a closing plan is professionally stronger than claimed perfection. This is the course's real product: engineering judgment on document data from model to operations, not memorizing mongosh commands.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: launch-gate evidence in one pass\nprint(\"books:\", db.books.countDocuments(), \"orders:\", db.orders.countDocuments())\nprint(\"indexes on books:\", db.books.getIndexes().map(i => i.name))\nprint(\"validator:\", db.getCollectionInfos({ name: \"books\" })[0].options.validator\n  ? \"schema validation ON\" : \"MISSING\")",
          explanation: {
            ar: "فحص واحد يجمع أعدادًا وفهارس وحالة تحقق مخطط كدليل بوابة إطلاق، بدل انطباع أن المتجر جاهز.",
            en: "One check gathers counts, indexes, and schema-validation state as launch-gate evidence, instead of an impression the store is ready.",
          },
          expectedOutput: "books: 5 orders: 2\nindexes on books: [ '_id_', 'author_1_price_1' ]\nvalidator: schema validation ON",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع عرض بلا تشغيل",
          en: "Mistake: demo project without operations",
        },
        body: {
          ar: "نموذج جميل بلا أمن ونسخ ومراقبة لا إنتاجي.",
          en: "Beautiful model without security/backup/monitoring is not production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام بلا بذرة معروفة",
          en: "Mistake: numbers without known seed",
        },
        body: {
          ar: "تقرير لا يتحقق منه مراجع؛ بذرة ثابتة ونتائج متوقعة.",
          en: "Reviewer cannot verify report; fixed seed, expected results.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق بلا استعادة مجربة",
          en: "Mistake: launch without tested restore",
        },
        body: {
          ar: "نسخة افتراضية يوم حادث؛ اختبار معزول موثق.",
          en: "Assumed backup on incident day; documented isolated test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء مشروع كامل",
          en: "Exercise: build full project",
        },
        prompt: {
          ar: "ابنِ متجرًا بثلاث مجموعات وتحقق وفهارس وتقرير ومعاملة وأمن ونسخ ووثّق روبريك.",
          en: "Build store three collections, validation, indexes, report, transaction, security, backup; document rubric.",
        },
        requirements: {
          ar: ["أدلة explain واستعادة ورفض.", "بذرة ثابتة وتقرير متوقع."],
          en: [
            "Explain, restore, rejection evidence.",
            "Fixed seed, expected report.",
          ],
        },
        hint: {
          ar: "ابدأ ببذرة قسم أول ثم أضف طبقة طبقة.",
          en: "Start section-one seed, add layer by layer.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.createIndex({ author: 1, price: 1 })\ndb.customers.createIndex({ email: 1 }, { unique: true })\ndb.orders.createIndex({ customerId: 1, createdAt: -1 })\ndb.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: null, revenue: { $sum: "$total" } } }\n])',
          explanation: {
            ar: "فهارس كتالوج وبريد وطلبات عميلة وتقرير إيراد مدفوع.",
            en: "Catalog, email, customer-order indexes and paid revenue report.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض وتقييم ذاتي",
          en: "Exercise: present and self-assess",
        },
        prompt: {
          ar: "قيّم مشروعك بروبريك 100 واذكر أضعف محور وخطة إصلاحه.",
          en: "Assess project by 100 rubric, name weakest area and repair plan.",
        },
        requirements: {
          ar: ["نقاط لكل محور.", "دليل لكل نقطة."],
          en: ["Points per area.", "Evidence per point."],
        },
        hint: {
          ar: "لا نقاط بلا دليل قابل فتح.",
          en: "No points without openable evidence.",
        },
        solution: {
          language: "javascript",
          code: 'db.launch_checks.updateOne(\n  { _id: "capstone-launch" },\n  { $set: { selfScore: 85, weakest: "monitoring", repair: "alerts for lag and slow queries" } },\n  { upsert: true }\n)\ndb.launch_checks.findOne({ _id: "capstone-launch" }, { selfScore: 1, weakest: 1 })',
          explanation: {
            ar: "تقييم ذاتي صريح وأضعف محور وخطة إصلاح.",
            en: "Honest self-score, weakest area, repair plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متجر إنتاجي نمذجة وتحقق وفهارس وتجميع.",
      "بيع معاملة وأمن محدود وTLS.",
      "نسخ PITR واستعادة مجربة ومراقبة.",
      "روبريك 100 بأدلة قابلة مراجعة.",
      "بوابات 60% وامتحان وشهادة إتمام.",
    ],
    takeawaysEn: [
      "Production store modeling, validation, indexes, aggregation.",
      "Sale transaction, limited security, TLS.",
      "PITR backup, tested restore, monitoring.",
      "100 rubric with reviewable evidence.",
      "60% gates, exam, completion certificate.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس.",
          en: "Final project combining course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبريك معايير تقييم بنقاط.",
          en: "Scoring criteria rubric.",
        },
      },
      {
        term: "Production-ready",
        definition: {
          ar: "جاهز إنتاج تشغيلًا وأمنًا ونسخًا.",
          en: "Operable, secure, backed-up production.",
        },
      },
      {
        term: "Evidence",
        definition: {
          ar: "دليل قابل تحقق لا ادعاء.",
          en: "Verifiable evidence, not claim.",
        },
      },
      {
        term: "Launch checklist",
        definition: {
          ar: "قائمة فحوص قبل إطلاق.",
          en: "Pre-launch checks list.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: capstone revenue report\ndb.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: null, revenue: { $sum: "$total" }, orders: { $sum: 1 } } }\n])',
    quiz: [
      {
        questionAr: "مشروع نموذجه جميل بلا نسخ مجرب وأمن. تقييم إنتاجي؟",
        questionEn:
          "Beautiful model, no tested backup/security. Production assessment?",
        optionsAr: [
          "غير جاهز إنتاجيًا",
          "كامل بلا نقص",
          "أسرع إطلاق",
          "يغني عنه بحث",
        ],
        optionsEn: [
          "Not production-ready",
          "Complete",
          "Fastest launch",
          "Search replaces it",
        ],
        answer: 0,
        explanationAr: "تشغيل وأمن ونسخ جزء منتج.",
        explanationEn: "Operations, security, backup are product.",
      },
      {
        questionAr: "دليل فهرس حسّن استعلامًا؟",
        questionEn: "Evidence index improved query?",
        optionsAr: [
          "اسم فهرس جميل",
          "explain قبل وبعد بمستندات مفحوصة",
          "عدد مجموعات",
          "لون لوحة",
        ],
        optionsEn: [
          "Pretty index name",
          "Explain before/after docs examined",
          "Collection count",
          "Dashboard colour",
        ],
        answer: 1,
        explanationAr: "قياس خطة قبل وبعد دليل.",
        explanationEn: "Plan measurement before/after is evidence.",
      },
      {
        questionAr: "بيع مخزون وطلب منفصلان في مشروع. ضمان؟",
        questionEn: "Separate stock/order sale in project. Guarantee?",
        optionsAr: [
          "كتابات بلا ترتيب",
          "حذف مخزون أولًا دائمًا",
          "معاملة كل أو لا شيء",
          "قراءة ثانوي",
        ],
        optionsEn: [
          "Unordered writes",
          "Always delete stock first",
          "All-or-nothing transaction",
          "Secondary read",
        ],
        answer: 2,
        explanationAr: "اتساق بيع يحتاج وحدة معاملة.",
        explanationEn: "Sale consistency needs transaction unit.",
      },
      {
        questionAr: "أضعف محور روبريك ظهر. الخطوة؟",
        questionEn: "Weakest rubric area found. Next step?",
        optionsAr: [
          "إخفاؤه من عرض",
          "رفع نقاط بلا عمل",
          "حذف مشروع",
          "خطة إصلاح ودليل تحسن",
        ],
        optionsEn: [
          "Hide from presentation",
          "Raise points without work",
          "Delete project",
          "Repair plan and improvement evidence",
        ],
        answer: 3,
        explanationAr: "تقييم صادق وإصلاح موثق.",
        explanationEn: "Honest assessment, documented repair.",
      },
    ],
  },
];
