import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "indexes-special-types",
    titleAr:
      "فهارس متخصصة (Specialized Indexes): نصية وجغرافية وTTL وجزئية وفريدة ومتعددة المفاتيح",
    titleEn:
      "Specialized indexes: text, geospatial, TTL, partial, unique, and multikey",
    summaryAr:
      "ما وراء الفهرس العادي: فريد يفرض سلامة، ومتعدد مفاتيح للمصفوفات، ونصي للبحث بالكلمات، وجغرافي 2dsphere للقرب، وTTL لحذف منتهي تلقائيًا، وجزئي ومتناثر لاقتصاد المساحة، وبطاقة برية ومهشّمة لحالات خاصة — وكلفة كل منها ومتى تختاره.",
    summaryEn:
      "Beyond the ordinary index: unique enforcing integrity, multikey for arrays, text for word search, 2dsphere geospatial for proximity, TTL for automatic expiry, partial and sparse for space economy, wildcard and hashed for special cases—and each one's cost and when to choose it.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/indexes/#index-types",
    prerequisitesAr: [
      "الدرس السابق: فهارس مركّبة وESR وexplain.",
      "منتجات بوسوم ووصف، وطلبات بتواريخ، ومتاجر بمواقع.",
    ],
    prerequisitesEn: [
      "Previous lesson: compound indexes, ESR, and explain.",
      "Products with tags and descriptions, orders with dates, stores with locations.",
    ],
    objectivesAr: [
      "فرض فرادة بفهرس فريد ومعالجة خطأ التكرار.",
      "فهرسة مصفوفات متعددة المفاتيح وحدودها المركّبة.",
      "بحث نصي بفهرس نصي وترتيب صلة وحدوده.",
      "استعلام قرب جغرافي 2dsphere وTTL لانتهاء تلقائي.",
      "اقتصاد بفهارس جزئية ومتناثرة واختيار متخصص واعٍ.",
    ],
    objectivesEn: [
      "Enforce uniqueness with a unique index and handle duplicate errors.",
      "Index arrays with multikey indexes and their compound limits.",
      "Text search with a text index, relevance ranking, and its limits.",
      "Geospatial proximity with 2dsphere and TTL auto-expiry.",
      "Economize with partial and sparse indexes and choose specializations deliberately.",
    ],
    explanationAr: [
      "الفهرس الفريد (Unique Index) قيد سلامة لا مجرد سرعة: sku فريد يرفض منتجين بالمفتاح نفسه بخطأ 11000، وبريد عميل فريد يمنع حسابين. مركّبًا يفرض فرادة تركيبة كمنتج ومتجر. وحين تبنيه على بيانات فيها تكرار يفشل البناء حتى تنظف — اكتشاف مبكر مرحب به لا عطل.",
      "متعدد المفاتيح (Multikey) يفهرس كل عنصر مصفوفة: بحث وسم sale يقفز للمنتجات الحاملة. حدوده: فهرس مركّب لا يحمل مصفوفتين، ومديات على مصفوفة قد تطابق عناصر مختلفة كما في الاستعلام. والنصي (Text Index) يفهرس كلمات حقول نصية لبحث $text بترتيب صلة $meta، لكنه بحث كلمات بسيط بلا مرادفات ولا تصحيح إملائي — للبحث الجاد Atlas Search لاحقًا.",
      "الجغرافي 2dsphere يفهرس نقاط GeoJSON على سطح كرة: أقرب متجر لنقطة بـ$near، ومتاجر داخل نطاق بـ$geoWithin. الإحداثيات [خط طول, خط عرض] بهذا الترتيب حصرًا — عكسها أشهر خطأ يضع متجرك في محيط آخر. وTTL يحذف مستندات بعد مدة من تاريخ حقلها: جلسات ورموز تحقق وسجلات مؤقتة تنتهي وحدها بلا مهمة تنظيف.",
      "الجزئي (Partial) يفهرس مستندات تحقق شرطًا فقط: طلبات نشطة فقط في مجموعة أرشيفها ضخم، فيصغر الفهرس ويسرع. والمتناثر (Sparse) يتخطى غائبي الحقل. والبطاقة البرية (Wildcard) تفهرس حقولًا متغيرة الأسماء في مستندات حرة الشكل. والمهشّم (Hashed) يوزع قيم مفتاح تجزئة للتجزئة العنقودية. كل تخصص يجيب مشكلة؛ لا تجمعها كلها احتياطًا.",
    ],
    explanationEn: [
      "A unique index is an integrity constraint, not just speed: unique sku rejects two products with the same key via error 11000, unique customer email prevents duplicate accounts. Compound, it enforces combination uniqueness like product-plus-store. Building it over duplicated data fails until you clean—welcome early discovery, not a fault.",
      "Multikey indexes every array element: searching tag sale jumps to carrying products. Its limits: a compound index cannot hold two arrays, and ranges over an array may match different elements as in queries. A text index indexes words of text fields for $text search with $meta relevance ranking, but it is simple word search without synonyms or typo tolerance—for serious search, Atlas Search later.",
      "Geospatial 2dsphere indexes GeoJSON points on a sphere: nearest store to a point with $near, stores within an area with $geoWithin. Coordinates are [longitude, latitude] in exactly that order—reversing them is the famous mistake placing your store in another ocean. TTL deletes documents after a duration from their date field: sessions, verification codes, and temporary logs expire alone with no cleanup job.",
      "Partial indexes only documents meeting a condition: active orders only in a huge archive collection, shrinking and speeding the index. Sparse skips documents missing the field. Wildcard indexes variably named fields in free-shaped documents. Hashed distributes shard-key values for sharding. Each specialization answers a problem; do not collect them all just in case.",
    ],
    sections: [
      {
        title: {
          ar: "فرادة sku وبريد العميل",
          en: "Unique sku and customer email",
        },
        paragraphs: {
          ar: [
            "فهرس فريد على sku وآخر على بريد العميل يحوّلان اتفاقًا شفهيًا لقيد قاعدة. كتابة مكررة تُرفض 11000 فيتعامل التطبيق معها كرسالة «موجود مسبقًا» لا انهيار.",
            "قبل البناء على بيانات قائمة: ابحث عن التكرارات بتجميع $group وعدّ أكبر من واحد ونظّفها، وإلا فشل البناء في منتصف الطريق.",
          ],
          en: [
            "A unique index on sku and another on customer email turn a verbal agreement into a database constraint. A duplicate write is rejected with 11000, which the app handles as an 'already exists' message, not a crash.",
            "Before building over existing data: find duplicates by grouping and counting above one, and clean them, or the build fails midway.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.createIndex({ sku: 1 }, { unique: true })\ndb.customers.createIndex({ email: 1 }, { unique: true })\n// Duplicate check before building on existing data:\ndb.products.aggregate([\n  { $group: { _id: "$sku", n: { $sum: 1 } } },\n  { $match: { n: { $gt: 1 } } }\n])',
          explanation: {
            ar: "قيود فرادة وفحص تكرار قبل البناء.",
            en: "Uniqueness constraints and a duplicate check before building.",
          },
          expectedOutput: "indexes created; duplicates listed if any",
        },
        table: {
          title: {
            ar: "قرار: أي فهرس متخصص؟",
            en: "Decision: which specialized index?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["sku لا يتكرر أبدًا", "فريد", "قيد سلامة بخطأ 11000"],
              cellsEn: [
                "sku never repeats",
                "Unique",
                "Integrity constraint via error 11000",
              ],
            },
            {
              cellsAr: ["بحث وسم في مصفوفة", "متعدد المفاتيح", "يفهرس كل عنصر"],
              cellsEn: [
                "Tag search in an array",
                "Multikey",
                "Indexes every element",
              ],
            },
            {
              cellsAr: [
                "جلسات تنتهي وحدها",
                "TTL",
                "حذف خلفي بعد مدة من التاريخ",
              ],
              cellsEn: [
                "Sessions expire alone",
                "TTL",
                "Background deletion after a duration",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الفرادة في القاعدة لا التطبيق",
            en: "Tip: uniqueness in the database, not the app",
          },
          body: {
            ar: "فحص «هل يوجد؟» في التطبيق ثم إدخال سباق يسمح بمكررين متزامنين. القيد الفريد وحده يحسم.",
            en: "App-side 'does it exist?' then insert is a race allowing concurrent duplicates. Only the unique constraint settles it.",
          },
        },
      },
      {
        title: {
          ar: "وسوم وبحث نصي وقرب جغرافي",
          en: "Tags, text search, and geo proximity",
        },
        paragraphs: {
          ar: [
            "فهرس وسوم متعدد المفاتيح، وفهرس نصي على الاسم والوصف بأوزان تجعل الاسم أهم، وفهرس 2dsphere على موقع المتجر. ثلاثة أسئلة مختلفة ثلاثة فهارس متخصصة.",
            "بحث $text يرتب بالصلة عبر $meta textScore. جرّب كلمة في الاسم مقابل الوصف ولاحظ الترتيب، وتذكّر حدوده: لا مرادفات ولا أخطاء إملائية.",
          ],
          en: [
            "A multikey tags index, a text index on name and description with weights making name matter more, and a 2dsphere index on store location. Three different questions, three specialized indexes.",
            "$text search ranks by relevance via $meta textScore. Try a word in name versus description and watch ranking, remembering its limits: no synonyms, no typos.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.createIndex({ tags: 1 })\ndb.products.createIndex({ name: "text", description: "text" },\n  { weights: { name: 5, description: 1 } })\ndb.products.find({ $text: { $search: "mongodb laptop" } },\n  { name: 1, score: { $meta: "textScore" } }).sort({ score: { $meta: "textScore" } })\n\ndb.stores.createIndex({ location: "2dsphere" })\ndb.stores.find({ location: { $near: { $geometry:\n  { type: "Point", coordinates: [31.2357, 30.0444] }, $maxDistance: 5000 } } })',
          explanation: {
            ar: "وسوم وبحث كلمات مرجح وأقرب متاجر ضمن خمسة كيلومترات.",
            en: "Tags, weighted word search, and nearest stores within five kilometers.",
          },
          expectedOutput: "ranked matches; nearby stores nearest-first",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب الإحداثيات",
            en: "Warning: coordinate order",
          },
          body: {
            ar: "GeoJSON ‏[longitude, latitude] طول ثم عرض. عكسها ينجح بلا خطأ ويضع النقطة في مكان خاطئ تمامًا.",
            en: "GeoJSON is [longitude, latitude]. Reversing succeeds silently and places the point entirely wrong.",
          },
        },
      },
      {
        title: {
          ar: "TTL وجزئي: اقتصاد وانتهاء",
          en: "TTL and partial: economy and expiry",
        },
        paragraphs: {
          ar: [
            "رموز تحقق تنتهي بعد عشر دقائق بفهرس TTL على حقل انتهائها، وجلسات بعد يوم. الحذف خلفي دوري لا لحظي تمامًا، فلا تعتمد عليه لقطع وصول في الثانية نفسها.",
            "فهرس جزئي على طلبات نشطة فقط: أرشيف مئة مليون طلب منتهٍ لا يدخل الفهرس، فاستعلام النشطة سريع والفهرس صغير. شرط الجزئي يجب أن يطابق مرشح الاستعلام ليُستخدم.",
          ],
          en: [
            "Verification codes expire after ten minutes via a TTL index on their expiry field, sessions after a day. Deletion is periodic background work, not instant, so do not rely on it to cut access in the same second.",
            "A partial index on active orders only: a hundred-million finished archive never enters the index, so active queries are fast and the index small. The partial condition must match the query filter to be used.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.verificationCodes.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })\ndb.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 })\ndb.orders.createIndex({ "customer.id": 1, createdAt: -1 },\n  { partialFilterExpression: { status: { $in: ["pending", "paid", "shipped"] } } })',
          explanation: {
            ar: "انتهاء تلقائي للرموز والجلسات وفهرس نشطة فقط للطلبات.",
            en: "Automatic expiry for codes and sessions, active-only index for orders.",
          },
          expectedOutput: "indexes created",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: TTL على حقل تاريخ فقط",
            en: "Note: TTL needs a date field",
          },
          body: {
            ar: "حقل TTL يجب أن يكون Date أو مصفوفة تواريخ. نص تاريخ لا ينتهي أبدًا بصمت — نوع الحقل يعود ليحكم.",
            en: "The TTL field must be a Date or array of dates. A date string never expires, silently—field type rules again.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فريد على بيانات مكررة دون تنظيف",
          en: "Mistake: unique over duplicated data without cleaning",
        },
        body: {
          ar: "البناء يفشل. اكتشف التكرار بتجميع ونظّف ثم ابنِ.",
          en: "The build fails. Find duplicates by grouping, clean, then build.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إحداثيات معكوسة",
          en: "Mistake: reversed coordinates",
        },
        body: {
          ar: "طول ثم عرض في GeoJSON؛ العكس صامت وخاطئ جغرافيًا.",
          en: "Longitude then latitude in GeoJSON; reversal is silent and geographically wrong.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: TTL لقطع وصول فوري",
          en: "Mistake: TTL for instant access cutoff",
        },
        body: {
          ar: "الحذف دوري خلفي قد يتأخر. افحص الانتهاء في الاستعلام أيضًا.",
          en: "Background deletion may lag. Check expiry in the query too.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فهارس متجر كاملة",
          en: "Exercise: complete store indexes",
        },
        prompt: {
          ar: "صمم فهارس: sku فريد، وسوم، بحث اسم ووصف، طلبات عميل نشطة، رموز تحقق منتهية. برر كل فهرس بسؤال يخدمه.",
          en: "Design indexes: unique sku, tags, name-and-description search, active customer orders, expiring verification codes. Justify each by a question it serves.",
        },
        requirements: {
          ar: ["خمسة فهارس بأنواعها الصحيحة.", "تبرير سؤال لكل فهرس."],
          en: [
            "Five indexes of correct types.",
            "A question justifying each index.",
          ],
        },
        hint: {
          ar: "فريد ومتعدد مفاتيح ونصي وجزئي وTTL.",
          en: "Unique, multikey, text, partial, TTL.",
        },
        solution: {
          language: "javascript",
          code: 'db.products.createIndex({ sku: 1 }, { unique: true });       // no duplicate products\ndb.products.createIndex({ tags: 1 });                          // tag browsing\ndb.products.createIndex({ name: "text", description: "text" }); // word search\ndb.orders.createIndex({ "customer.id": 1, createdAt: -1 },\n  { partialFilterExpression: { status: { $ne: "delivered" } } }); // active orders\ndb.verificationCodes.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // auto-expire',
          explanation: {
            ar: "كل فهرس يجيب سؤالًا حقيقيًا بنوعه المتخصص.",
            en: "Each index answers a real question with its specialized type.",
          },
        },
      },
      {
        title: { ar: "تمرين: أقرب متجر", en: "Exercise: nearest store" },
        prompt: {
          ar: "أنشئ فهرس موقع وابحث عن متاجر ضمن 3 كيلومترات من نقطة القاهرة المعطاة مرتبة بالأقرب، مع اسم المتجر فقط.",
          en: "Create a location index and find stores within 3 kilometers of the given Cairo point, nearest first, store name only.",
        },
        requirements: {
          ar: ["إحداثيات بالترتيب الصحيح.", "حد مسافة بالمتر."],
          en: ["Coordinates in correct order.", "Distance limit in meters."],
        },
        hint: {
          ar: "$near مع $maxDistance بالمتر ويرتب بالأقرب تلقائيًا.",
          en: "$near with $maxDistance in meters sorts nearest automatically.",
        },
        solution: {
          language: "javascript",
          code: 'db.stores.createIndex({ location: "2dsphere" });\ndb.stores.find(\n  { location: { $near: { $geometry: { type: "Point",\n      coordinates: [31.2357, 30.0444] }, $maxDistance: 3000 } } },\n  { name: 1, _id: 0 }\n).limit(10)',
          explanation: {
            ar: "قرب جغرافي مفهرس مرتب بالأقرب ضمن نطاق.",
            en: "Indexed geo proximity, nearest-first within range.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفريد قيد سلامة، والفرادة تُحسم في القاعدة لا التطبيق.",
      "متعدد المفاتيح يفهرس عناصر المصفوفة وله حدود مركّبة.",
      "النصي بحث كلمات بسيط مرجح، والجاد له Atlas Search.",
      "2dsphere قرب جغرافي بإحداثيات طول ثم عرض.",
      "TTL وجزئي اقتصاد وانتهاء، بحدود يجب معرفتها.",
    ],
    takeawaysEn: [
      "Unique is an integrity constraint, settled in the database not the app.",
      "Multikey indexes array elements with compound limits.",
      "Text is simple weighted word search; serious search gets Atlas Search.",
      "2dsphere is geo proximity with longitude-then-latitude.",
      "TTL and partial bring economy and expiry, with limits to know.",
    ],
    glossary: [
      {
        term: "Unique index",
        definition: {
          ar: "فهرس فريد: قيد يرفض تكرار المفتاح.",
          en: "A constraint rejecting duplicate keys.",
        },
      },
      {
        term: "Multikey index",
        definition: {
          ar: "متعدد المفاتيح: فهرسة كل عنصر مصفوفة.",
          en: "Indexing every array element.",
        },
      },
      {
        term: "Text index",
        definition: {
          ar: "فهرس نصي: كلمات حقول نصية لبحث $text.",
          en: "Words of text fields for $text search.",
        },
      },
      {
        term: "2dsphere",
        definition: {
          ar: "فهرس جغرافي كروي لنقاط GeoJSON وقربها.",
          en: "Spherical geo index for GeoJSON points and proximity.",
        },
      },
      {
        term: "TTL index",
        definition: {
          ar: "فهرس انتهاء: حذف تلقائي بعد مدة من تاريخ.",
          en: "Automatic deletion after a duration from a date.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: specialized indexes\ndb.products.createIndex({ sku: 1 }, { unique: true })\ndb.products.createIndex({ tags: 1 })\ndb.verificationCodes.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })",
    quiz: [
      {
        questionAr:
          "حسابان بنفس البريد دخلا رغم فحص التطبيق «هل يوجد؟». الإصلاح الجذري؟",
        questionEn:
          "Two accounts with the same email entered despite app-side existence checks. Root fix?",
        optionsAr: [
          "فحص أسرع",
          "فهرس فريد على البريد يحسم التزامن بقيد قاعدة",
          "حذف أحدهما يدويًا كل مرة",
          "ذاكرة أكبر",
        ],
        optionsEn: [
          "Faster checking",
          "A unique index on email settling concurrency by database constraint",
          "Manually delete one each time",
          "More memory",
        ],
        answer: 1,
        explanationAr: "الفحص ثم الإدخال سباق؛ القيد الفريد وحده ذري.",
        explanationEn:
          "Check-then-insert races; only the unique constraint is atomic.",
      },
      {
        questionAr: "أقرب متجر يعيد نتائج في قارة أخرى بلا خطأ. المشتبه الأول؟",
        questionEn:
          "Nearest-store returns results on another continent with no error. First suspect?",
        optionsAr: [
          "الفهرس غائب",
          "المسافة بالميل",
          "إحداثيات معكوسة: عرض قبل طول بدل GeoJSON الصحيح",
          "الفرز",
        ],
        optionsEn: [
          "Missing index",
          "Distance in miles",
          "Reversed coordinates: latitude before longitude instead of GeoJSON order",
          "Sorting",
        ],
        answer: 2,
        explanationAr: "GeoJSON طول ثم عرض؛ العكس صامت وخاطئ.",
        explanationEn:
          "GeoJSON is longitude then latitude; reversal is silent and wrong.",
      },
      {
        questionAr: "رموز تحقق بتاريخ نصي وفهرس TTL لا تُحذف أبدًا. السبب؟",
        questionEn:
          "Verification codes with string dates and a TTL index never delete. Why?",
        optionsAr: [
          "TTL معطل",
          "الحذف يدوي فقط",
          "الفهرس جزئي",
          "TTL يحتاج حقل Date حقيقيًا لا نصًا",
        ],
        optionsEn: [
          "TTL is broken",
          "Deletion is manual only",
          "The index is partial",
          "TTL needs a real Date field, not a string",
        ],
        answer: 3,
        explanationAr: "نوع الحقل يحكم عمل TTL بصمت.",
        explanationEn: "Field type silently governs TTL operation.",
      },
      {
        questionAr:
          "أرشيف طلبات ضخم واستعلام النشطة فقط بطيء وفهرسه عملاق. الحل الاقتصادي؟",
        questionEn:
          "A huge order archive, active-only queries slow, index gigantic. Economical fix?",
        optionsAr: [
          "فهرس جزئي بشرط الحالة النشطة يطابق مرشح الاستعلام",
          "حذف الأرشيف",
          "فهرس نصي",
          "فهرس لكل حقل",
        ],
        optionsEn: [
          "Partial index with active-status condition matching the query filter",
          "Delete the archive",
          "Text index",
          "An index per field",
        ],
        answer: 0,
        explanationAr: "الجزئي يفهرس ما يُستعلم عنه فقط فيصغر ويسرع.",
        explanationEn:
          "Partial indexes only what is queried, shrinking and speeding.",
      },
    ],
  },
  {
    slug: "transactions-consistency",
    titleAr:
      "المعاملات والاتساق (Transactions & Consistency): ذرية المستند وACID متعدد المستندات",
    titleEn:
      "Transactions and consistency: document atomicity and multi-document ACID",
    summaryAr:
      "متى تكفي ذرية مستند واحد ومتى تحتاج معاملة متعددة المستندات: تحويل مخزون وطلب ودفع بكلها أو لا شيء، وجلسات ومعاملات بإعادة محاولة، ومخاوف قراءة وكتابة (Read/Write Concern) واتساق سببي، وكلفة المعاملات ولماذا التصميم الجيد يقللها.",
    summaryEn:
      "When single-document atomicity suffices and when you need a multi-document transaction: stock, order, and payment all-or-nothing; sessions and transactions with retry; read and write concerns and causal consistency; and transaction cost—why good design minimizes them.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/transactions/",
    prerequisitesAr: [
      "الدروس السابقة: تعديلات ذرية ونمذجة تضمين وإشارة.",
      "تعرف ACID والعزل من كورس SQL.",
    ],
    prerequisitesEn: [
      "Previous lessons: atomic updates and embed-versus-reference modeling.",
      "You know ACID and isolation from the SQL course.",
    ],
    objectivesAr: [
      "التمييز بين ذرية مستند واحد ومعاملة متعددة المستندات.",
      "تنفيذ معاملة جلسة بإعادة محاولة صحيحة عند أخطاء عابرة.",
      "اختيار مخاوف كتابة وقراءة لسيناريوهات دفع وقراءة.",
      "شرح الاتساق السببي وقراءة كتاباتك.",
      "تقليل الحاجة للمعاملات بتصميم مضمّن واعٍ.",
    ],
    objectivesEn: [
      "Distinguish single-document atomicity from multi-document transactions.",
      "Run a session transaction with correct retry on transient errors.",
      "Choose write and read concerns for payment and read scenarios.",
      "Explain causal consistency and read-your-writes.",
      "Reduce transaction need with deliberate embedded design.",
    ],
    explanationAr: [
      "كل عملية على مستند واحد ذرية (Atomic) في MongoDB: تحديث بعوامل متعددة ينجح كله أو لا شيء، وقارئ لا يرى نصف تحديث. لهذا تصميم مضمّن جيد — طلب ببنوده وحالته ومجموعه في مستند — يجعل أغلب عمليات العمل ذرية بلا معاملة. المعاملة متعددة المستندات (Multi-Document Transaction) توسع الذرية عبر مستندات ومجموعات وقواعد، بكلفة أداء وتنسيق.",
      "تحتاج معاملة حين يجب أن تتغير مستندات مستقلة معًا بلا حالة وسطى مرئية: خصم مخزون منتج وإنشاء طلب وتسجيل دفعة. جلسة (Session) تحمل المعاملة، وبدء والتزام وإلغاء صريح، وكل عملية داخلها تمرر الجلسة. أخطاء عابرة كتعارض كتابة تطلب إعادة محاولة المعاملة كلها — شيفرة إعادة المحاولة جزء من التصميم لا إضافة لاحقة.",
      'مخاوف الكتابة (Write Concern) تحدد متى تُعد الكتابة ناجحة: w:1 تأكيد الأساسي، وw:"majority" تأكيد أغلبية النسخ فلا تضيع بانتخاب جديد، وj:true انتظار مجلة القرص. ومخاوف القراءة (Read Concern) تحدد حداثة ما تقرأ: local أحدث محلي، وmajority بيانات ملتزمة أغلبية لا تُراجع، وsnapshot لقطة متسقة داخل معاملة.',
      "الاتساق السببي (Causal Consistency) بجلسة يضمن قراءة كتاباتك وترتيب عملياتك المرتبطة سببيًا حتى مع قراءة من نسخ ثانوية. وكلفة المعاملات: قفل منطقي وذاكرة واحتمال إلغاء تحت تنازع، وحدود زمن وحجم. القاعدة الذهبية: صمّم لتقليلها، واستخدمها حيث صحة العمل تتطلبها، ولا تجعل كل عملية معاملة احتياطًا.",
    ],
    explanationEn: [
      "Every single-document operation in MongoDB is atomic: a multi-operator update succeeds wholly or not at all, and no reader sees half an update. So good embedded design—an order with lines, status, and total in one document—makes most business operations atomic with no transaction. A multi-document transaction extends atomicity across documents, collections, and databases, at performance and coordination cost.",
      "You need a transaction when independent documents must change together with no visible intermediate state: decrement product stock, create an order, record a payment. A session carries the transaction with explicit start, commit, and abort, and every operation inside passes the session. Transient errors like write conflicts demand retrying the whole transaction—retry code is part of the design, not an afterthought.",
      'Write concern defines when a write counts as successful: w:1 primary acknowledgment, w:"majority" majority-of-replicas acknowledgment so it survives a new election, j:true waiting for the disk journal. Read concern defines freshness of what you read: local latest local, majority majority-committed data that will not roll back, snapshot a consistent view inside a transaction.',
      "Causal consistency via a session guarantees read-your-writes and ordering of your causally related operations even reading from secondaries. Transaction cost: logical locking, memory, abort probability under contention, and time and size limits. The golden rule: design to minimize them, use them where business correctness demands, and do not make every operation a transaction just in case.",
    ],
    sections: [
      {
        title: {
          ar: "طلب ودفع ومخزون بمعاملة واحدة",
          en: "Order, payment, and stock in one transaction",
        },
        paragraphs: {
          ar: [
            "إتمام شراء: خصم مخزون مشروط، وإنشاء طلب، وتسجيل دفعة — كلها أو لا شيء. جلسة واحدة تمرر لكل عملية، والتزام في النهاية، وإلغاء عند أي فشل فيعود كل شيء كما كان.",
            "لاحظ أن خصم المخزون وحده ذري بشرطه؛ المعاملة تضيف ربطه بالطلب والدفعة. اسأل دائمًا: ما الحالة الوسطى الممنوعة التي تبرر الكلفة؟",
          ],
          en: [
            "Checkout: conditional stock decrement, order creation, payment recording—all or nothing. One session passes to every operation, commit at the end, abort on any failure restoring everything.",
            "Notice the stock decrement alone is atomic with its condition; the transaction adds binding it to order and payment. Always ask: what forbidden intermediate state justifies the cost?",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const session = db.getMongo().startSession();\ntry {\n  session.startTransaction({\n    readConcern: { level: "snapshot" },\n    writeConcern: { w: "majority" } });\n  const products = session.getDatabase("sanad_store").products;\n  const orders = session.getDatabase("sanad_store").orders;\n  const r = products.updateOne(\n    { sku: "LAP-100", stock: { $gte: 1 } }, { $inc: { stock: -1 } }, { session });\n  if (r.matchedCount === 0) throw new Error("out of stock");\n  orders.insertOne({ orderNo: "ORD-1002", total: 1299, status: "paid",\n    createdAt: new Date() }, { session });\n  session.commitTransaction();\n} catch (e) {\n  session.abortTransaction();\n  print("rolled back:", e.message);\n} finally { session.endSession(); }',
          explanation: {
            ar: "معاملة جلسة بمخاوف لقطة وأغلبية وإلغاء عند النفاد.",
            en: "Session transaction with snapshot and majority concerns, abort on stock-out.",
          },
          expectedOutput: "committed, or rolled back with no partial state",
        },
        table: {
          title: {
            ar: "قرار: ذرية مستند أم معاملة؟",
            en: "Decision: document atomicity or transaction?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحديث حالة طلب وبنوده ومجموعه",
                "ذرية مستند واحد",
                "كلها في مستند الطلب",
              ],
              cellsEn: [
                "Update order status, lines, total",
                "Single-document atomicity",
                "All inside the order document",
              ],
            },
            {
              cellsAr: [
                "مخزون وطلب ودفعة معًا",
                "معاملة متعددة المستندات",
                "حالة وسطى ممنوعة عبر مجموعات",
              ],
              cellsEn: [
                "Stock, order, payment together",
                "Multi-document transaction",
                "Forbidden intermediate state across collections",
              ],
            },
            {
              cellsAr: [
                "عدّاد مشاهدات",
                "ذرية $inc بمخاوف خفيفة",
                "فقدان قليل مقبول مقابل سرعة",
              ],
              cellsEn: [
                "View counter",
                "Atomic $inc, light concerns",
                "Small loss acceptable for speed",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسيان تمرير الجلسة",
            en: "Warning: forgetting to pass the session",
          },
          body: {
            ar: "عملية داخل كتلة المعاملة بلا { session } تعمل خارجها فورًا ولا تُراجع عند الإلغاء. خطأ صامت خطير؛ راجع كل عملية.",
            en: "An operation inside the transaction block without { session } runs outside it immediately and never rolls back. A dangerous silent bug; audit every operation.",
          },
        },
      },
      {
        title: {
          ar: "إعادة المحاولة عند أخطاء عابرة",
          en: "Retrying transient errors",
        },
        paragraphs: {
          ar: [
            "تعارض كتابة أو انتخاب أساسي جديد أثناء معاملة خطأ عابر موسوم TransientTransactionError: أعد المعاملة كلها من البداية بتراجع زمني وعدد محاولات محدود. وخطأ التزام غير معروف النتيجة UnknownTransactionCommitResult يعيد محاولة الالتزام فقط.",
            "برامج تشغيل MongoDB توفر withTransaction التي تدير إعادة المحاولة عنك. استخدمها بدل كتابة منطقك الخاص المعرض للثغرات.",
          ],
          en: [
            "A write conflict or new primary election during a transaction is a transient error labeled TransientTransactionError: retry the whole transaction from the start with backoff and bounded attempts. UnknownTransactionCommitResult retries only the commit.",
            "MongoDB drivers provide withTransaction managing retry for you. Use it instead of hand-rolling error-prone logic.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Driver pattern (Node.js): retry handled by withTransaction\nawait session.withTransaction(async () => {\n  await products.updateOne(\n    { sku: "LAP-100", stock: { $gte: 1 } },\n    { $inc: { stock: -1 } }, { session });\n  await orders.insertOne({ orderNo: "ORD-1003", total: 1299,\n    status: "paid", createdAt: new Date() }, { session });\n}, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } });',
          explanation: {
            ar: "withTransaction تعيد المحاولة عند أخطاء عابرة تلقائيًا.",
            en: "withTransaction retries transient errors automatically.",
          },
          expectedOutput: "committed after any needed retries",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عمليات قابلة لإعادة التنفيذ",
            en: "Tip: retry-safe operations",
          },
          body: {
            ar: "جسم المعاملة قد يُنفذ أكثر من مرة عند إعادة المحاولة؛ لا آثار جانبية خارجية فيه كإرسال بريد قبل الالتزام.",
            en: "A transaction body may run more than once on retry; keep external side effects like sending email out until after commit.",
          },
        },
      },
      {
        title: {
          ar: "مخاوف كتابة وقراءة بقرار عمل",
          en: "Write and read concerns as business decisions",
        },
        paragraphs: {
          ar: [
            "دفعة مالية: كتابة majority ومجلة، فلا تضيع بفشل أساسي. عدّاد مشاهدات: w:1 يكفي وفقدان قليل مقبول مقابل سرعة. قرار مخاوف لكل عملية بحسب ثمن فقدانها، لا إعداد واحد لكل شيء.",
            "قراءة رصيد بعد دفعة: جلسة سببية أو قراءة majority تضمن رؤية كتابتك. قراءة كتالوج عامة: local سريعة وقدم ثوانٍ مقبول.",
          ],
          en: [
            "A financial payment: majority write with journal, so it cannot vanish on primary failure. A view counter: w:1 suffices, small loss acceptable for speed. Concern per operation by cost of loss, not one setting for everything.",
            "Reading a balance after payment: a causal session or majority read guarantees seeing your write. Public catalog reads: fast local with seconds of staleness acceptable.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Payment: must survive primary failure\ndb.payments.insertOne({ orderNo: "ORD-1002", amount: 1299, at: new Date() },\n  { writeConcern: { w: "majority", j: true } });\n// View counter: speed over perfection\ndb.productViews.updateOne({ sku: "LAP-100", day: "2026-12-28" },\n  { $inc: { views: 1 } }, { upsert: true, writeConcern: { w: 1 } });',
          explanation: {
            ar: "مخاوف مشددة للمال ومخففة للعدّادات بقرار واعٍ.",
            en: "Strict concerns for money, relaxed for counters, by deliberate decision.",
          },
          expectedOutput: "acknowledged at chosen durability",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: majority تحتاج مجموعة نسخ",
            en: "Note: majority needs a replica set",
          },
          body: {
            ar: "مخاوف majority ذات معنى في مجموعة نسخ متماثلة؛ خادم منفرد لا أغلبية له. Atlas يوفر مجموعة نسخ افتراضيًا.",
            en: "Majority concerns are meaningful in a replica set; a standalone server has no majority. Atlas provides a replica set by default.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة لكل عملية احتياطًا",
          en: "Mistake: a transaction for every operation just in case",
        },
        body: {
          ar: "كلفة وتنازع وإلغاءات بلا حاجة. صمّم مضمّنًا واقتصد بالمعاملات.",
          en: "Cost, contention, and aborts without need. Design embedded, economize on transactions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: آثار جانبية داخل جسم المعاملة",
          en: "Mistake: side effects inside the transaction body",
        },
        body: {
          ar: "إعادة المحاولة تكرر البريد أو الخصم الخارجي. الآثار بعد الالتزام فقط.",
          en: "Retry repeats email or external charges. Side effects only after commit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مخاوف خفيفة لبيانات مالية",
          en: "Mistake: light concerns for financial data",
        },
        body: {
          ar: "w:1 قد يضيع بفشل أساسي قبل النسخ. المال majority ومجلة.",
          en: "w:1 may vanish on primary failure before replication. Money gets majority and journal.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: تحويل رصيد", en: "Exercise: balance transfer" },
        prompt: {
          ar: "اكتب معاملة تحويل 100 من حساب A إلى B بشرط رصيد كافٍ، بإلغاء عند عدم الكفاية، ومخاوف مناسبة للمال.",
          en: "Write a transaction transferring 100 from account A to B conditional on sufficient balance, aborting if insufficient, with money-appropriate concerns.",
        },
        requirements: {
          ar: [
            "شرط الرصيد في مرشح الخصم.",
            "جلسة تمرر لكل عملية والتزام أو إلغاء.",
          ],
          en: [
            "Balance condition in the debit filter.",
            "Session passed to every operation, commit or abort.",
          ],
        },
        hint: {
          ar: "خصم مشروط ثم إضافة ثم التزام؛ matched صفر يعني إلغاء.",
          en: "Conditional debit, then credit, then commit; zero matched means abort.",
        },
        solution: {
          language: "javascript",
          code: 'const session = db.getMongo().startSession();\ntry {\n  session.startTransaction({ writeConcern: { w: "majority", j: true } });\n  const accounts = session.getDatabase("sanad_store").accounts;\n  const r = accounts.updateOne({ _id: "A", balance: { $gte: 100 } },\n    { $inc: { balance: -100 } }, { session });\n  if (r.matchedCount === 0) throw new Error("insufficient funds");\n  accounts.updateOne({ _id: "B" }, { $inc: { balance: 100 } }, { session });\n  session.commitTransaction();\n} catch (e) { session.abortTransaction(); print(e.message); }\nfinally { session.endSession(); }',
          explanation: {
            ar: "خصم وإضافة ذريان معًا بمخاوف مالية مشددة.",
            en: "Debit and credit atomic together with strict money concerns.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هل تحتاج معاملة؟",
          en: "Exercise: do you need a transaction?",
        },
        prompt: {
          ar: "احكم وبرر: (أ) تحديث حالة طلب ومجموعه، (ب) حجز مقعد وإصدار تذكرة ودفع، (ج) زيادة عدّاد إعجاب.",
          en: "Judge and justify: (a) updating an order's status and total, (b) reserving a seat, issuing a ticket, and payment, (c) incrementing a like counter.",
        },
        requirements: {
          ar: [
            "تسمية الحالة الوسطى الممنوعة عند الحاجة.",
            "مخاوف مقترحة لكل حالة.",
          ],
          en: [
            "Name the forbidden intermediate state where relevant.",
            "Suggested concerns per case.",
          ],
        },
        hint: {
          ar: "اسأل: كم مستندًا يتغير وهل الوسط مرئي ممنوع؟",
          en: "Ask: how many documents change, and is a visible middle forbidden?",
        },
        solution: {
          language: "javascript",
          code: "// (a) No transaction: one order document, atomic update.\n// (b) Transaction: seat + ticket + payment across collections;\n//     forbidden middle = paid without seat. majority concerns.\n// (c) No transaction: atomic $inc, w:1 is fine.",
          explanation: {
            ar: "المعاملة حيث الحالة الوسطى ممنوعة فقط.",
            en: "Transactions only where the intermediate state is forbidden.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستند واحد ذري دائمًا؛ التصميم المضمّن يقلل المعاملات.",
      "المعاملة عبر مستندات بجلسة تمرر لكل عملية.",
      "أخطاء عابرة تعيد المعاملة؛ withTransaction تديرها.",
      "مخاوف الكتابة والقراءة قرار ثمن فقدان وحداثة.",
      "لا آثار جانبية خارجية قبل الالتزام.",
    ],
    takeawaysEn: [
      "One document is always atomic; embedded design reduces transactions.",
      "Cross-document transactions via a session passed to every operation.",
      "Transient errors retry the transaction; withTransaction manages it.",
      "Write and read concerns price loss and freshness.",
      "No external side effects before commit.",
    ],
    glossary: [
      {
        term: "Atomicity",
        definition: {
          ar: "ذرية: كل العملية أو لا شيء، بلا حالة وسطى مرئية.",
          en: "All of an operation or nothing, no visible middle.",
        },
      },
      {
        term: "Session",
        definition: {
          ar: "جلسة: سياق يحمل معاملة واتساقًا سببيًا.",
          en: "A context carrying a transaction and causal consistency.",
        },
      },
      {
        term: "Write concern",
        definition: {
          ar: "مخاوف كتابة: متى تُعد الكتابة مؤكدة ومتينة.",
          en: "When a write counts as acknowledged and durable.",
        },
      },
      {
        term: "Read concern",
        definition: {
          ar: "مخاوف قراءة: حداثة واتساق ما تقرأ.",
          en: "Freshness and consistency of what you read.",
        },
      },
      {
        term: "Causal consistency",
        definition: {
          ar: "اتساق سببي: قراءة كتاباتك بترتيبها المرتبط.",
          en: "Reading your writes in their related order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: checkout transaction\nconst session = db.getMongo().startSession();\nsession.startTransaction({ writeConcern: { w: "majority" } });\n// pass { session } to every operation, then commit or abort',
    quiz: [
      {
        questionAr:
          "تحديث حالة طلب وبنوده ومجموعه في مستند واحد. هل تحتاج معاملة؟",
        questionEn:
          "Updating an order's status, lines, and total in one document. Transaction needed?",
        optionsAr: [
          "نعم دائمًا",
          "لا؛ عملية مستند واحد ذرية أصلًا",
          "فقط ليلًا",
          "فقط مع فهرس",
        ],
        optionsEn: [
          "Yes always",
          "No; a single-document operation is already atomic",
          "Only at night",
          "Only with an index",
        ],
        answer: 1,
        explanationAr:
          "الذرية مضمونة داخل المستند؛ المعاملة لما عبر المستندات.",
        explanationEn:
          "Atomicity is guaranteed inside a document; transactions are for across documents.",
      },
      {
        questionAr:
          "عملية داخل كتلة معاملة نسيت تمرير { session } ثم أُلغيت المعاملة. مصيرها؟",
        questionEn:
          "An operation inside a transaction block forgot { session }, then the transaction aborted. Its fate?",
        optionsAr: [
          "تُراجع مع الباقي",
          "تُحذف المجموعة",
          "نُفذت خارج المعاملة وبقيت — خطأ صامت",
          "تنتظر الالتزام",
        ],
        optionsEn: [
          "Rolled back with the rest",
          "Collection deleted",
          "It ran outside the transaction and stayed—a silent bug",
          "It waits for commit",
        ],
        answer: 2,
        explanationAr: "بلا جلسة العملية مستقلة فورية لا تُراجع.",
        explanationEn:
          "Without the session the operation is independent and immediate, never rolled back.",
      },
      {
        questionAr:
          "دفعة مالية يجب ألا تضيع بفشل الخادم الأساسي. مخاوف الكتابة؟",
        questionEn:
          "A financial payment must not vanish on primary failure. Write concern?",
        optionsAr: [
          "w:0 بلا تأكيد",
          "w:1 فقط",
          "لا مخاوف",
          'w:"majority" مع مجلة j:true',
        ],
        optionsEn: [
          "w:0 unacknowledged",
          "w:1 only",
          "No concern",
          'w:"majority" with journal j:true',
        ],
        answer: 3,
        explanationAr: "الأغلبية والمجلة متانة تنجو من انتخاب جديد.",
        explanationEn:
          "Majority and journal durability survive a new election.",
      },
      {
        questionAr: "معاملة أُلغيت بخطأ عابر تعارض كتابة. التصرف الصحيح؟",
        questionEn:
          "A transaction aborted with a transient write-conflict error. Correct action?",
        optionsAr: [
          "إعادة المعاملة كلها بتراجع ومحاولات محدودة، أو withTransaction",
          "تجاهل الخطأ",
          "حذف البيانات",
          "إعادة العملية الأخيرة فقط",
        ],
        optionsEn: [
          "Retry the whole transaction with backoff and bounded attempts, or withTransaction",
          "Ignore the error",
          "Delete the data",
          "Retry only the last operation",
        ],
        answer: 0,
        explanationAr: "الأخطاء العابرة تُعالج بإعادة المعاملة كاملة.",
        explanationEn:
          "Transient errors are handled by retrying the whole transaction.",
      },
    ],
  },
  {
    slug: "nodejs-driver-mongoose-security",
    titleAr:
      "التكامل التطبيقي (App Integration): مشغّل Node.js وMongoose وأمن حقن NoSQL",
    titleEn:
      "App integration: the Node.js driver, Mongoose, and NoSQL injection security",
    summaryAr:
      "من mongosh إلى تطبيق حقيقي: اتصال Node.js بمجمّع اتصالات، وCRUD بالمشغّل الرسمي، وMongoose بمخططات ونماذج وتحقق تطبيقي، ومتى تختار أيهما، وحقن NoSQL حين يتحول مدخل مستخدم لعامل استعلام وكيف تمنعه بأنواع صارمة وقوائم سماح، وأسرار اتصال لا تُسرَّب.",
    summaryEn:
      "From mongosh to a real app: Node.js connection with pooling, CRUD with the official driver, Mongoose schemas, models, and app-level validation, when to choose which, NoSQL injection when user input becomes a query operator and how strict types and allowlists prevent it, and connection secrets that never leak.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/drivers/node/current/",
    prerequisitesAr: [
      "الدروس السابقة: CRUD وتجميع وفهارس ومعاملات في mongosh.",
      "تعرف Node.js وasync وawait من كورسات الويب.",
    ],
    prerequisitesEn: [
      "Previous lessons: CRUD, aggregation, indexes, and transactions in mongosh.",
      "You know Node.js and async/await from the web courses.",
    ],
    objectivesAr: [
      "اتصال واحد بمجمّع اتصالات يُعاد استخدامه لا اتصال لكل طلب.",
      "CRUD وترقيم صفحات بالمشغّل الرسمي بأنواع آمنة.",
      "نمذجة Mongoose بمخطط وتحقق وفهارس معلنة في الشيفرة.",
      "اختيار المشغّل الخام أو Mongoose بمعايير واضحة.",
      "منع حقن NoSQL بأنواع صارمة وقوائم سماح ورفض عوامل المدخل.",
    ],
    objectivesEn: [
      "One pooled connection reused, not a connection per request.",
      "CRUD and pagination with the official driver and safe types.",
      "Model with Mongoose schema, validation, and indexes declared in code.",
      "Choose raw driver or Mongoose by clear criteria.",
      "Prevent NoSQL injection with strict types, allowlists, and rejecting input operators.",
    ],
    explanationAr: [
      "المشغّل الرسمي (Driver) يدير مجمّع اتصالات (Connection Pool): اتصال منطقي واحد في التطبيق يعيد استخدام مقابس كثيرة، يُنشأ عند الإقلاع ويُغلق عند الإيقاف. إنشاء عميل جديد لكل طلب يستنزف المقابس ويبطئ كل شيء. سلسلة الاتصال فيها كلمة مرور: متغير بيئة سري لا شيفرة ولا Git أبدًا.",
      "Mongoose طبقة نمذجة فوق المشغّل: مخطط (Schema) بأنواع وتحقق وافتراضيات وفهارس معلنة، ونموذج (Model) بأساليب، وخطافات قبل الحفظ. ميزته انضباط تطبيقي وسرعة تطوير؛ كلفته تجريد قد يخفي استعلامات ثقيلة ويقاتل مرونة المستندات إن بالغت. المشغّل الخام أخف وأقرب للقاعدة لتقارير وأداء دقيق. اختر بوعي فريقك وحاجتك لا بالعادة.",
      'حقن NoSQL (NoSQL Injection): مدخل مستخدم يُدمج في مرشح فيتحول من قيمة لعامل — كلمة مرور { $gt: "" } تطابق أي حساب إن مررت جسم الطلب كما هو في الاستعلام. الدفاع: أنواع صارمة ترفض كائنًا حيث تتوقع نصًا، وقوائم سماح للحقول والفرز، وعدم تمرير جسم طلب خام لمرشح أبدًا، وتحقق مخطط على المدخل قبل القاعدة.',
      "أداء تطبيقي: إسقاط حقول القوائم، وlean في Mongoose لنتائج خفيفة بلا مستندات كاملة، وفهارس معلنة تُبنى بترحيل لا تلقائيًا في الإنتاج، ومهلات زمنية للاستعلامات، وسجلات بطيئة تُراقب. واختبار تكامل بقاعدة حقيقية مؤقتة يكشف ما لا تكشفه محاكاة سطحية.",
    ],
    explanationEn: [
      "The official driver manages a connection pool: one logical client in the app reusing many sockets, created at startup and closed at shutdown. Creating a new client per request exhausts sockets and slows everything. The connection string contains a password: a secret environment variable, never code or Git.",
      "Mongoose is a modeling layer over the driver: schemas with types, validation, defaults, and declared indexes, models with methods, and pre-save hooks. Its strength is app-level discipline and development speed; its cost is abstraction that can hide heavy queries and fight document flexibility if overused. The raw driver is lighter and closer to the database for reporting and precise performance. Choose by team and need, not habit.",
      'NoSQL injection: user input merged into a filter turns from value into operator—a password of { $gt: "" } matches any account if you pass the request body as-is into the query. Defense: strict types rejecting an object where a string is expected, allowlists for fields and sorting, never passing a raw request body into a filter, and schema validation of input before the database.',
      "App performance: project list fields, use lean in Mongoose for light results without full documents, declare indexes built by migration not automatically in production, set query timeouts, and monitor slow logs. Integration tests against a real temporary database reveal what shallow mocks cannot.",
    ],
    sections: [
      {
        title: {
          ar: "اتصال وCRUD بالمشغّل الرسمي",
          en: "Connection and CRUD with the official driver",
        },
        paragraphs: {
          ar: [
            "عميل واحد عند الإقلاع، ومجموعة منتجات، واستعلام مرقّم بإسقاط وفرز حتمي وحدّ. لاحظ await في كل خطوة وإغلاقًا نظيفًا عند الإيقاف، ومهلة اختيار خادم تفشل بسرعة بدل تعليق الطلبات.",
            "ObjectId من نص مدخل يجب تحويله والتحقق منه؛ نص غير صالح يرمي خطأ تعالجه كطلب خاطئ لا انهيار خادم.",
          ],
          en: [
            "One client at startup, a products collection, and a paginated query with projection, deterministic sort, and limit. Note await at each step, clean shutdown closing, and a server-selection timeout failing fast instead of hanging requests.",
            "An ObjectId from input text must be converted and validated; invalid text throws, handled as a bad request, not a server crash.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'import { MongoClient, ObjectId } from "mongodb";\n\nconst client = new MongoClient(process.env.MONGODB_URI, {\n  maxPoolSize: 20, serverSelectionTimeoutMS: 5000 });\nawait client.connect();\nconst products = client.db("sanad_store").collection("products");\n\nconst page = await products\n  .find({ category: "laptops", stock: { $gt: 0 } },\n        { projection: { name: 1, price: 1 } })\n  .sort({ price: 1, _id: 1 }).limit(20).toArray();\n\nconst one = await products.findOne({ _id: new ObjectId(idFromRequest) });',
          explanation: {
            ar: "مجمّع اتصالات واحد واستعلام مرقّم وتحويل معرف متحقق منه.",
            en: "One connection pool, paginated query, validated id conversion.",
          },
          expectedOutput: "page of 20 lightweight products",
        },
        table: {
          title: {
            ar: "قرار: مشغّل خام أم Mongoose؟",
            en: "Decision: raw driver or Mongoose?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقارير تجميع ثقيلة وأداء دقيق",
                "المشغّل الرسمي",
                "قرب كامل من القاعدة بلا تجريد",
              ],
              cellsEn: [
                "Heavy aggregation reports, precise performance",
                "Official driver",
                "Full closeness to the database, no abstraction",
              ],
            },
            {
              cellsAr: [
                "تطبيق CRUD بفريق يحتاج انضباط مخطط",
                "Mongoose",
                "تحقق وافتراضيات وأساليب جاهزة",
              ],
              cellsEn: [
                "CRUD app, team needing schema discipline",
                "Mongoose",
                "Validation, defaults, ready methods",
              ],
            },
            {
              cellsAr: [
                "خدمة صغيرة بحقول حرة الشكل",
                "المشغّل الرسمي",
                "مرونة بلا قتال مخطط صارم",
              ],
              cellsEn: [
                "Small service, free-shaped fields",
                "Official driver",
                "Flexibility without fighting a strict schema",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سلسلة الاتصال سر",
            en: "Security: the connection string is a secret",
          },
          body: {
            ar: "MONGODB_URI في متغير بيئة أو مدير أسرار، لا في Git ولا سجلات ولا رسائل خطأ للعميل. تسريبها يعني قاعدتك كاملة.",
            en: "MONGODB_URI in an environment variable or secret manager, never Git, logs, or client error messages. Leaking it means your whole database.",
          },
        },
      },
      {
        title: {
          ar: "Mongoose: مخطط وتحقق وفهرس معلن",
          en: "Mongoose: schema, validation, declared index",
        },
        paragraphs: {
          ar: [
            "مخطط منتج بأنواع وحدود وقيم مسموحة وفهرس فريد معلن، وتحقق يعمل عند الحفظ فيرفض سعرًا سالبًا قبل القاعدة. وlean لقوائم خفيفة سريعة بلا أساليب مستند.",
            "تحقق التطبيق وتحقق القاعدة $jsonSchema طبقتان متكاملتان: الأول رسائل ودية مبكرة، والثاني حارس أخير ضد أي كاتب آخر.",
          ],
          en: [
            "A product schema with types, bounds, allowed values, and a declared unique index; validation runs on save, rejecting a negative price before the database. And lean for fast light lists without document methods.",
            "App validation and database $jsonSchema validation are complementary layers: the first friendly and early, the second a final guard against any other writer.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'import mongoose from "mongoose";\n\nconst productSchema = new mongoose.Schema({\n  sku: { type: String, required: true, unique: true, match: /^[A-Z]+-[0-9]+$/ },\n  name: { type: String, required: true, trim: true },\n  category: { type: String, enum: ["laptops", "phones", "books", "tablets", "furniture"] },\n  price: { type: Number, required: true, min: 0 },\n  stock: { type: Number, default: 0, min: 0 },\n  tags: [String]\n}, { timestamps: true });\nproductSchema.index({ category: 1, price: 1 });\nexport const Product = mongoose.model("Product", productSchema);\n\nconst list = await Product.find({ category: "laptops" })\n  .select("name price").sort({ price: 1 }).limit(20).lean();',
          explanation: {
            ar: "مخطط منضبط وفهرس ESR معلن وقائمة lean خفيفة.",
            en: "Disciplined schema, declared ESR index, light lean list.",
          },
          expectedOutput: "validated model; lightweight list",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فهارس تلقائية في الإنتاج",
            en: "Warning: automatic indexes in production",
          },
          body: {
            ar: "بناء الفهارس التلقائي عند الإقلاع على مجموعة ضخمة قد يضغط الإنتاج. ابنِ الفهارس بترحيلات مخططة وراقب اكتمالها.",
            en: "Automatic index building at startup over a huge collection can stress production. Build indexes via planned migrations and monitor completion.",
          },
        },
      },
      {
        title: {
          ar: "حقن NoSQL ودفاعه",
          en: "NoSQL injection and its defense",
        },
        paragraphs: {
          ar: [
            'تسجيل دخول يمرر جسم الطلب مباشرة: { email, password } حيث password كائن { $gt: "" } فيطابق أول حساب. الثغرة ليست في MongoDB بل في تمرير مدخل غير متحقق منه لمرشح.',
            "الدفاع طبقات: تحقق نوع صارم يرفض غير النص، ومخطط مدخل بقائمة سماح، وبحث بالبريد فقط ثم مقارنة تجزئة كلمة مرور في التطبيق، وحد معدل محاولات.",
          ],
          en: [
            'A login passing the request body directly: { email, password } where password is the object { $gt: "" }, matching the first account. The flaw is not MongoDB but passing unvalidated input into a filter.',
            "Layered defense: strict type checks rejecting non-strings, an allowlist input schema, lookup by email only then password-hash comparison in the app, and attempt rate limiting.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// VULNERABLE: raw body into filter\n// await users.findOne({ email: req.body.email, password: req.body.password });\n\n// SAFE: strict types + lookup by email + hash compare in app\nasync function login(req, res) {\nconst { email, password } = req.body;\nif (typeof email !== "string" || typeof password !== "string") {\n  return res.status(400).json({ error: "invalid input" });\n}\nconst user = await users.findOne({ email: email.toLowerCase() });\nconst ok = user && await verifyPasswordHash(password, user.passwordHash);\nif (!ok) return res.status(401).json({ error: "invalid credentials" });\n}',
          explanation: {
            ar: "رفض كائنات المدخل وبحث بالبريد ومقارنة تجزئة آمنة.",
            en: "Rejecting input objects, email lookup, safe hash comparison.",
          },
          expectedOutput: "400 on object input; 401 on bad credentials",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا مرشح من جسم خام أبدًا",
            en: "Security: never a filter from a raw body",
          },
          body: {
            ar: "أي حقل فرز أو مرشح من المستخدم يمر بقائمة سماح صريحة. عامل $ في مدخل يعني رفضًا أو تعقيمًا موثقًا.",
            en: "Any user-supplied sort or filter field passes an explicit allowlist. A $ operator in input means rejection or documented sanitization.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عميل اتصال لكل طلب",
          en: "Mistake: a connection client per request",
        },
        body: {
          ar: "استنزاف مقابس وبطء شامل. عميل واحد بمجمّع عند الإقلاع.",
          en: "Socket exhaustion and global slowness. One pooled client at startup.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: جسم طلب خام في مرشح",
          en: "Mistake: raw request body in a filter",
        },
        body: {
          ar: "عوامل $ من المهاجم تصبح منطق استعلامك. أنواع صارمة وقوائم سماح.",
          en: "Attacker $ operators become your query logic. Strict types and allowlists.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوائم Mongoose بلا lean وإسقاط",
          en: "Mistake: Mongoose lists without lean and projection",
        },
        body: {
          ar: "مستندات كاملة ثقيلة لعرض أسماء. lean وselect وlimit دائمًا.",
          en: "Heavy full documents to show names. Always lean, select, and limit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث منتجات آمن",
          en: "Exercise: safe product search",
        },
        prompt: {
          ar: "اكتب نقطة بحث تقبل فئة وحد سعر من المستخدم بأمان: تحقق أنواع وقائمة سماح فئات وفرز ثابت وحدّ نتائج.",
          en: "Write a search endpoint accepting category and max price from the user safely: type checks, category allowlist, fixed sort, result limit.",
        },
        requirements: {
          ar: ["رفض كائنات في أي مدخل.", "فئة من قائمة سماح وسعر رقم موجب."],
          en: [
            "Reject objects in any input.",
            "Category from allowlist, price a positive number.",
          ],
        },
        hint: {
          ar: "typeof وNumber.isFinite وقائمة فئات ثابتة.",
          en: "typeof, Number.isFinite, and a fixed category list.",
        },
        solution: {
          language: "javascript",
          code: 'const CATEGORIES = ["laptops", "phones", "books", "tablets", "furniture"];\napp.get("/products", async (req, res) => {\n  const { category, maxPrice } = req.query;\n  if (!CATEGORIES.includes(category)) return res.status(400).json({ error: "bad category" });\n  const cap = Number(maxPrice);\n  if (!Number.isFinite(cap) || cap <= 0) return res.status(400).json({ error: "bad price" });\n  const items = await products.find(\n    { category, price: { $lte: cap }, stock: { $gt: 0 } },\n    { projection: { name: 1, price: 1 } }\n  ).sort({ price: 1, _id: 1 }).limit(50).toArray();\n  res.json(items);\n});',
          explanation: {
            ar: "مدخل متحقق منه بأنواع وقائمة سماح قبل أي مرشح.",
            en: "Input validated by types and allowlist before any filter.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مخطط طلب Mongoose",
          en: "Exercise: Mongoose order schema",
        },
        prompt: {
          ar: "صمم مخطط طلب: رقم فريد وحالة من قائمة وبنود مضمّنة بسعر وكمية موجبة ومجموع غير سالب وفهرس طلبات عميل.",
          en: "Design an order schema: unique number, status from a list, embedded lines with positive price and quantity, non-negative total, and a customer-orders index.",
        },
        requirements: {
          ar: [
            "بنود فرعية بمخطط خاص وتحقق حدود.",
            "فهرس مركّب لطلبات عميل بالأحدث.",
          ],
          en: [
            "Subdocument lines with their own schema and bounds.",
            "Compound index for a customer's newest orders.",
          ],
        },
        hint: {
          ar: "مخطط بند فرعي داخل مصفوفة items وindex على customer وcreatedAt.",
          en: "A line sub-schema inside items array, index on customer and createdAt.",
        },
        solution: {
          language: "javascript",
          code: 'const lineSchema = new mongoose.Schema({\n  sku: { type: String, required: true },\n  price: { type: Number, required: true, min: 0 },\n  qty: { type: Number, required: true, min: 1 }\n}, { _id: false });\nconst orderSchema = new mongoose.Schema({\n  orderNo: { type: String, required: true, unique: true },\n  customerId: { type: mongoose.Types.ObjectId, required: true },\n  items: { type: [lineSchema], validate: v => v.length > 0 },\n  total: { type: Number, required: true, min: 0 },\n  status: { type: String, enum: ["pending", "paid", "shipped", "delivered", "cancelled"],\n            default: "pending" }\n}, { timestamps: true });\norderSchema.index({ customerId: 1, createdAt: -1 });',
          explanation: {
            ar: "طلب منضبط ببنود مضمّنة وفهرس استعلامه الرئيسي.",
            en: "Disciplined order with embedded lines and its main query index.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عميل واحد بمجمّع اتصالات، وسلسلة الاتصال سر بيئي.",
      "Mongoose انضباط تطبيقي والمشغّل الخام قرب وأداء.",
      "حقن NoSQL مدخل يتحول لعامل؛ الدفاع أنواع وقوائم سماح.",
      "لا مرشح من جسم طلب خام أبدًا.",
      "lean وإسقاط وحدّ لقوائم خفيفة سريعة.",
    ],
    takeawaysEn: [
      "One pooled client; the connection string is an environment secret.",
      "Mongoose is app discipline; the raw driver is closeness and performance.",
      "NoSQL injection turns input into an operator; defense is types and allowlists.",
      "Never build a filter from a raw request body.",
      "Lean, projection, and limit for light fast lists.",
    ],
    glossary: [
      {
        term: "Driver",
        definition: {
          ar: "مشغّل: مكتبة رسمية تصل التطبيق بالقاعدة وتدير الاتصالات.",
          en: "Official library connecting app to database, managing connections.",
        },
      },
      {
        term: "Connection pool",
        definition: {
          ar: "مجمّع اتصالات: مقابس معاد استخدامها لطلبات متزامنة.",
          en: "Reused sockets for concurrent requests.",
        },
      },
      {
        term: "ODM",
        definition: {
          ar: "طبقة نمذجة كائنات كمخططات Mongoose فوق المشغّل.",
          en: "Object modeling layer like Mongoose schemas over the driver.",
        },
      },
      {
        term: "NoSQL injection",
        definition: {
          ar: "حقن NoSQL: مدخل يتحول لعامل استعلام خبيث.",
          en: "Input turning into a malicious query operator.",
        },
      },
      {
        term: "Allowlist",
        definition: {
          ar: "قائمة سماح: قيم مقبولة صريحة وما عداها مرفوض.",
          en: "Explicit accepted values; everything else rejected.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: safe pooled query\nimport { MongoClient } from "mongodb";\nconst client = new MongoClient(process.env.MONGODB_URI, { maxPoolSize: 20 });\nawait client.connect();\nconst products = client.db("sanad_store").collection("products");\nconst page = await products.find({ category: "laptops" })\n  .sort({ price: 1, _id: 1 }).limit(20).toArray();',
    quiz: [
      {
        questionAr:
          'تسجيل دخول بكلمة مرور { $gt: "" } نجح لأي حساب. الثغرة والدفاع؟',
        questionEn:
          'Login with password { $gt: "" } succeeded for any account. Flaw and defense?',
        optionsAr: [
          "لا ثغرة",
          "حقن NoSQL من تمرير جسم خام لمرشح؛ أنواع صارمة وبحث بالبريد ومقارنة تجزئة",
          "ضعف فهرس",
          "بطء شبكة",
        ],
        optionsEn: [
          "No flaw",
          "NoSQL injection from raw body into filter; strict types, email lookup, hash comparison",
          "Weak index",
          "Network slowness",
        ],
        answer: 1,
        explanationAr: "المدخل صار عامل استعلام؛ التحقق النوعي يقطع الطريق.",
        explanationEn:
          "Input became a query operator; type validation cuts it off.",
      },
      {
        questionAr:
          "تطبيق ينشئ MongoClient جديدًا لكل طلب ويختنق تحت الحمل. الإصلاح؟",
        questionEn:
          "An app creates a new MongoClient per request and chokes under load. Fix?",
        optionsAr: [
          "خوادم أكثر فقط",
          "حذف الفهارس",
          "عميل واحد بمجمّع اتصالات عند الإقلاع يعاد استخدامه",
          "limit أصغر",
        ],
        optionsEn: [
          "Only more servers",
          "Drop indexes",
          "One pooled client at startup, reused",
          "Smaller limit",
        ],
        answer: 2,
        explanationAr: "المجمّع مصمم لمشاركة المقابس بين الطلبات المتزامنة.",
        explanationEn:
          "The pool exists to share sockets across concurrent requests.",
      },
      {
        questionAr: "سلسلة اتصال ظهرت في مستودع Git عام. التصرف الصحيح؟",
        questionEn:
          "A connection string appeared in a public Git repo. Correct action?",
        optionsAr: [
          "حذف السطر فقط",
          "تجاهلها",
          "تغيير اسم القاعدة",
          "تدوير كلمة المرور فورًا ونقل السر لمتغير بيئة ومراجعة الوصول",
        ],
        optionsEn: [
          "Just delete the line",
          "Ignore it",
          "Rename the database",
          "Rotate the password immediately, move secret to env, audit access",
        ],
        answer: 3,
        explanationAr: "المسرَّب يُعد مخترقًا؛ الحذف لا يلغي النسخ.",
        explanationEn:
          "Leaked means compromised; deletion does not undo copies.",
      },
      {
        questionAr:
          "قائمة منتجات Mongoose بطيئة وثقيلة الذاكرة. تحسينات فورية؟",
        questionEn:
          "A Mongoose product list is slow and memory-heavy. Immediate improvements?",
        optionsAr: [
          "lean وإسقاط حقول وlimit وفهرس استعلام",
          "مستندات أكمل",
          "حذف الفرز والحد",
          "عميل لكل طلب",
        ],
        optionsEn: [
          "lean, field projection, limit, and a query index",
          "Fuller documents",
          "Remove sort and limit",
          "Client per request",
        ],
        answer: 0,
        explanationAr: "خفة النتيجة وحدّها وفهرسها أساس أداء القوائم.",
        explanationEn:
          "Light results, limits, and indexes underpin list performance.",
      },
    ],
  },
];
