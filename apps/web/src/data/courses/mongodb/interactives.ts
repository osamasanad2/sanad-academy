import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every MongoDB lesson, keyed by course/lesson slug. */
export const mongodbLessonInteractives: Record<string, LessonInteractive> = {
  "mongodb/mongodb-nosql-install-first-document": {
    title: {
      ar: "محاكاة: رحلة أول مستند (First Document Journey)",
      en: "Simulation: first document journey",
    },
    intro: {
      ar: "تتبّع كتابًا من mongosh إلى الخادم والمجموعة وعودة النتيجة، وانقر كل عقدة.",
      en: "Follow a book from mongosh to server and collection and back, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "mongosh",
        label: {
          ar: "العميل mongosh (Client)",
          en: "Client",
        },
        role: {
          ar: "يكتب الأوامر",
          en: "Writes commands",
        },
        detail: {
          ar: "يرسل insertOne وfind ويعرض النتائج كما كتبتها.",
          en: "Sends insertOne and find and shows results.",
        },
        examples: ["insertOne", "find", "ping"],
        hue: 150,
      },
      {
        id: "mongod",
        label: {
          ar: "الخادم mongod (Server)",
          en: "Server",
        },
        role: {
          ar: "يحفظ ويخدم",
          en: "Stores and serves",
        },
        detail: {
          ar: "يستقبل الطلب ويتحقق ويكتب في التخزين ويرد.",
          en: "Receives the request, checks, writes to storage, replies.",
        },
        examples: ["27017", "WiredTiger"],
        hue: 130,
      },
      {
        id: "collection",
        label: {
          ar: "المجموعة books (Collection)",
          en: "Collection",
        },
        role: {
          ar: "كتب متشابهة",
          en: "Similar books",
        },
        detail: {
          ar: "مستندات الكتب معًا داخل قاعدة sanad_store.",
          en: "Book documents together inside sanad_store.",
        },
        examples: ["books", "customers"],
        hue: 110,
      },
      {
        id: "document",
        label: {
          ar: "المستند (Document)",
          en: "Document",
        },
        role: {
          ar: "بطاقة كتاب",
          en: "Book card",
        },
        detail: {
          ar: "هوية وعنوان وسعر في بطاقة واحدة.",
          en: "Identity, title, and price in one card.",
        },
        examples: ["_id", "title", "price"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إدخال",
          en: "1 · Insert",
        },
        body: {
          ar: "تكتب insertOne في mongosh.",
          en: "You type insertOne in mongosh.",
        },
        nodeIndex: 0,
        payload: "insertOne",
      },
      {
        title: {
          ar: "2 · كتابة",
          en: "2 · Write",
        },
        body: {
          ar: "الخادم يحفظ المستند في books.",
          en: "Server stores the document in books.",
        },
        nodeIndex: 1,
        payload: "book-1",
      },
      {
        title: {
          ar: "3 · قراءة",
          en: "3 · Read",
        },
        body: {
          ar: "find يطلب كل الكتب.",
          en: "find requests all books.",
        },
        nodeIndex: 2,
        payload: "find()",
      },
      {
        title: {
          ar: "4 · عودة",
          en: "4 · Return",
        },
        body: {
          ar: "يظهر الكتاب في الطرفية.",
          en: "The book appears in the terminal.",
        },
        nodeIndex: 0,
        payload: "price: 49 ✓",
      },
    ],
  },
  "mongodb/documents-bson-types-objectid": {
    title: {
      ar: "محاكاة: تشريح مستند (Document Anatomy)",
      en: "Simulation: document anatomy",
    },
    intro: {
      ar: "انقر أجزاء مستند كتاب لترى دور كل نوع.",
      en: "Click parts of a book document to see each type's role.",
    },
    layout: "flow",
    nodes: [
      {
        id: "id",
        label: {
          ar: "الهوية _id (Identity)",
          en: "Identity",
        },
        role: {
          ar: "فريدة في المجموعة",
          en: "Unique in collection",
        },
        detail: {
          ar: "تميز المستند ولا تتكرر.",
          en: "Distinguishes the document, never repeats.",
        },
        examples: ["book-3", "ObjectId"],
        hue: 150,
      },
      {
        id: "scalar",
        label: {
          ar: "قيم بسيطة (Scalars)",
          en: "Scalars",
        },
        role: {
          ar: "نص ورقم ومنطقي",
          en: "String, number, boolean",
        },
        detail: {
          ar: "title وprice وinStock بأنواع صحيحة.",
          en: "title, price, inStock with correct types.",
        },
        examples: ["39", "true"],
        hue: 130,
      },
      {
        id: "array",
        label: {
          ar: "المصفوفة tags (Array)",
          en: "Array",
        },
        role: {
          ar: "قيم مرتبة",
          en: "Ordered values",
        },
        detail: {
          ar: "وسوم قليلة تُقرأ مع الكتاب.",
          en: "Few tags read with the book.",
        },
        examples: ["[python", "data]"],
        hue: 110,
      },
      {
        id: "embedded",
        label: {
          ar: "مضمّن publisher (Embedded)",
          en: "Embedded",
        },
        role: {
          ar: "مستند داخل مستند",
          en: "Document inside document",
        },
        detail: {
          ar: "ناشر ومدينة مع الكتاب دائمًا.",
          en: "Publisher and city always with the book.",
        },
        examples: ["name", "city"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هوية",
          en: "1 · Identity",
        },
        body: {
          ar: "يُفحص _id أولًا.",
          en: "_id checked first.",
        },
        nodeIndex: 0,
        payload: "book-3",
      },
      {
        title: {
          ar: "2 · أنواع",
          en: "2 · Types",
        },
        body: {
          ar: "تُحفظ القيم بأنواعها.",
          en: "Values stored with types.",
        },
        nodeIndex: 1,
        payload: "price 39",
      },
      {
        title: {
          ar: "3 · مصفوفة",
          en: "3 · Array",
        },
        body: {
          ar: "الوسوم داخل المستند.",
          en: "Tags inside document.",
        },
        nodeIndex: 2,
        payload: "tags",
      },
      {
        title: {
          ar: "4 · مضمّن",
          en: "4 · Embedded",
        },
        body: {
          ar: "الناشر جزء من البطاقة.",
          en: "Publisher part of the card.",
        },
        nodeIndex: 3,
        payload: "Cairo ✓",
      },
    ],
  },
  "mongodb/insert-find-crud-basics": {
    title: {
      ar: "محاكاة: حلقة CRUD الأولى (First CRUD Loop)",
      en: "Simulation: first CRUD loop",
    },
    intro: {
      ar: "إدخال ثم قراءة مشروطة ثم تحقق بالعد.",
      en: "Insert, filtered read, then verify by count.",
    },
    layout: "flow",
    nodes: [
      {
        id: "insert",
        label: {
          ar: "الإدخال Insert",
          en: "input Insert",
        },
        role: {
          ar: "كتابة مستند",
          en: "Write a document",
        },
        detail: {
          ar: "insertOne أو insertMany بحسب العدد.",
          en: "insertOne or insertMany by count.",
        },
        examples: ["insertOne", "insertMany"],
        hue: 150,
      },
      {
        id: "store",
        label: {
          ar: "المجموعة Collection",
          en: "the collection Collection",
        },
        role: {
          ar: "حفظ منظم",
          en: "Organised storage",
        },
        detail: {
          ar: "المستندات تستقر بهويات فريدة.",
          en: "Documents settle with unique ids.",
        },
        examples: ["books", "customers"],
        hue: 130,
      },
      {
        id: "find",
        label: {
          ar: "القراءة Find",
          en: "reading Find",
        },
        role: {
          ar: "شرط مطابقة",
          en: "Matching filter",
        },
        detail: {
          ar: "find للكل وfindOne لواحد.",
          en: "find for all, findOne for one.",
        },
        examples: ["find", "findOne"],
        hue: 110,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق Verify",
          en: "validation Verify",
        },
        role: {
          ar: "عدّ وقراءة",
          en: "Count and read",
        },
        detail: {
          ar: "لا نجاح مفترض بلا دليل.",
          en: "No assumed success without evidence.",
        },
        examples: ["countDocuments"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إدخال",
          en: "1 · Insert",
        },
        body: {
          ar: "كتاب يدخل books.",
          en: "Book enters books.",
        },
        nodeIndex: 0,
        payload: "insertOne",
      },
      {
        title: {
          ar: "2 · حفظ",
          en: "2 · Store",
        },
        body: {
          ar: "هوية فريدة تُفحص.",
          en: "Unique identity checked.",
        },
        nodeIndex: 1,
        payload: "book-10",
      },
      {
        title: {
          ar: "3 · قراءة",
          en: "3 · Read",
        },
        body: {
          ar: "شرط المؤلف يطابق.",
          en: "Author filter matches.",
        },
        nodeIndex: 2,
        payload: "find",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "العدد يؤكد النتيجة.",
          en: "Count confirms result.",
        },
        nodeIndex: 3,
        payload: "3 ✓",
      },
    ],
  },
  "mongodb/query-operators-arrays-embedded": {
    title: {
      ar: "محاكاة: مصفاة الاستعلام (Query Filter)",
      en: "Simulation: query filter",
    },
    intro: {
      ar: "مستندات تمر عبر شروط مقارنة ومنطق.",
      en: "Documents pass comparison and logic filters.",
    },
    layout: "flow",
    nodes: [
      {
        id: "docs",
        label: {
          ar: "المستندات Documents",
          en: "documents Documents",
        },
        role: {
          ar: "كل الكتب",
          en: "All books",
        },
        detail: {
          ar: "بذرة بأسعار ومخزون معروف.",
          en: "Seed with known prices and stock.",
        },
        examples: ["49", "59", "39"],
        hue: 150,
      },
      {
        id: "compare",
        label: {
          ar: "المقارنة Compare",
          en: "comparison Compare",
        },
        role: {
          ar: "$lt و$gte",
          en: "$lt and $gte",
        },
        detail: {
          ar: "نطاق السعر يختار المطابق.",
          en: "Price range selects matches.",
        },
        examples: ["$lt:50"],
        hue: 130,
      },
      {
        id: "logic",
        label: {
          ar: "المنطق Logic",
          en: "logic Logic",
        },
        role: {
          ar: "$in و$or",
          en: "$in and $or",
        },
        detail: {
          ar: "قوائم وبدائل توسع أو تضيق.",
          en: "Lists and alternatives widen or narrow.",
        },
        examples: ["$in", "$or"],
        hue: 110,
      },
      {
        id: "result",
        label: {
          ar: "النتيجة Result",
          en: "result Result",
        },
        role: {
          ar: "مطابق فقط",
          en: "Matches only",
        },
        detail: {
          ar: "كتابان تحت 50.",
          en: "Two books under 50.",
        },
        examples: ["book-10", "book-12"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كل",
          en: "1 · All",
        },
        body: {
          ar: "ثلاثة كتب تدخل.",
          en: "Three books enter.",
        },
        nodeIndex: 0,
        payload: "3 books",
      },
      {
        title: {
          ar: "2 · سعر",
          en: "2 · Price",
        },
        body: {
          ar: "أقل من 50 يبقى.",
          en: "Under 50 remains.",
        },
        nodeIndex: 1,
        payload: "$lt 50",
      },
      {
        title: {
          ar: "3 · منطق",
          en: "3 · Logic",
        },
        body: {
          ar: "بدائل عند الحاجة.",
          en: "Alternatives if needed.",
        },
        nodeIndex: 2,
        payload: "$or",
      },
      {
        title: {
          ar: "4 · نتيجة",
          en: "4 · Result",
        },
        body: {
          ar: "كتابان يعودان.",
          en: "Two books return.",
        },
        nodeIndex: 3,
        payload: "2 ✓",
      },
    ],
  },
  "mongodb/projection-sort-pagination-cursor": {
    title: {
      ar: "محاكاة: صفحات بلا تكرار (Pages Without Repeats)",
      en: "Simulation: pages without repeats",
    },
    intro: {
      ar: "ترتيب ثابت ثم مؤشر يستأنف بعد آخر كتاب.",
      en: "Stable sort then cursor resumes after last book.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sort",
        label: {
          ar: "الترتيب Sort",
          en: "ordering Sort",
        },
        role: {
          ar: "سعر ثم هوية",
          en: "Price then identity",
        },
        detail: {
          ar: "ترتيب كلي لا يلتبس عند التساوي.",
          en: "Total order unambiguous on ties.",
        },
        examples: ["price", "_id"],
        hue: 150,
      },
      {
        id: "page1",
        label: {
          ar: "الصفحة 1 Page 1",
          en: "the page 1 Page 1",
        },
        role: {
          ar: "أرخص كتابين",
          en: "Two cheapest",
        },
        detail: {
          ar: "39 ثم 49.",
          en: "39 then 49.",
        },
        examples: ["39", "49"],
        hue: 130,
      },
      {
        id: "cursor",
        label: {
          ar: "المؤشر Cursor",
          en: "the cursor Cursor",
        },
        role: {
          ar: "آخر قيمة وهوية",
          en: "Last value and identity",
        },
        detail: {
          ar: "نقطة استئناف دقيقة.",
          en: "Exact resume point.",
        },
        examples: ["49", "book-10"],
        hue: 110,
      },
      {
        id: "page2",
        label: {
          ar: "الصفحة 2 Page 2",
          en: "the page 2 Page 2",
        },
        role: {
          ar: "التالي بلا تكرار",
          en: "Next without repeats",
        },
        detail: {
          ar: "59 وحده في البذرة.",
          en: "59 alone in seed.",
        },
        examples: ["59 ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رتّب",
          en: "1 · Sort",
        },
        body: {
          ar: "سعر وهوية.",
          en: "Price and identity.",
        },
        nodeIndex: 0,
        payload: "sort",
      },
      {
        title: {
          ar: "2 · صفحة",
          en: "2 · Page",
        },
        body: {
          ar: "أول كتابين.",
          en: "First two.",
        },
        nodeIndex: 1,
        payload: "39,49",
      },
      {
        title: {
          ar: "3 · مؤشر",
          en: "3 · Cursor",
        },
        body: {
          ar: "احفظ آخر زوج.",
          en: "Save last pair.",
        },
        nodeIndex: 2,
        payload: "49/book-10",
      },
      {
        title: {
          ar: "4 · استأنف",
          en: "4 · Resume",
        },
        body: {
          ar: "التالي فقط.",
          en: "Next only.",
        },
        nodeIndex: 3,
        payload: "59 ✓",
      },
    ],
  },
  "mongodb/update-operators-upsert": {
    title: {
      ar: "محاكاة: بيع ذري (Atomic Sale)",
      en: "Simulation: atomic sale",
    },
    intro: {
      ar: "شرط مخزون وإنقاص في عملية واحدة.",
      en: "Stock filter and decrement in one operation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "filter",
        label: {
          ar: "الشرط Filter",
          en: "the condition Filter",
        },
        role: {
          ar: "هوية ومخزون موجب",
          en: "Identity and positive stock",
        },
        detail: {
          ar: "لا مطابقة عند النفاد.",
          en: "No match when sold out.",
        },
        examples: ["stock>0"],
        hue: 150,
      },
      {
        id: "inc",
        label: {
          ar: "الإنقاص $inc",
          en: "decrement $inc",
        },
        role: {
          ar: "ذري في الخادم",
          en: "Atomic in server",
        },
        detail: {
          ar: "لا سباق قراءة وكتابة.",
          en: "No read-write race.",
        },
        examples: ["stock:-1"],
        hue: 130,
      },
      {
        id: "result",
        label: {
          ar: "النتيجة Result",
          en: "result Result",
        },
        role: {
          ar: "matched وmodified",
          en: "Matched and modified",
        },
        detail: {
          ar: "أعداد تثبت ما حدث.",
          en: "Counts prove what happened.",
        },
        examples: ["1", "1"],
        hue: 110,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق Verify",
          en: "validation Verify",
        },
        role: {
          ar: "قراءة المخزون",
          en: "Read stock",
        },
        detail: {
          ar: "4 بعد بيع واحد من 5.",
          en: "4 after one sale from 5.",
        },
        examples: ["stock:4 ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شرط",
          en: "1 · Filter",
        },
        body: {
          ar: "مخزون موجب.",
          en: "Positive stock.",
        },
        nodeIndex: 0,
        payload: "stock>0",
      },
      {
        title: {
          ar: "2 · أنقص",
          en: "2 · Decrement",
        },
        body: {
          ar: "$inc ذري.",
          en: "Atomic $inc.",
        },
        nodeIndex: 1,
        payload: "-1",
      },
      {
        title: {
          ar: "3 · أعداد",
          en: "3 · Counts",
        },
        body: {
          ar: "مطابقة وتعديل.",
          en: "Match and modify.",
        },
        nodeIndex: 2,
        payload: "1/1",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "مخزون 4.",
          en: "Stock 4.",
        },
        nodeIndex: 3,
        payload: "4 ✓",
      },
    ],
  },
  "mongodb/delete-bulkwrite-crud-project": {
    title: {
      ar: "محاكاة: حذف آمن (Safe Delete)",
      en: "Simulation: safe delete",
    },
    intro: {
      ar: "معاينة ثم حذف ثم إثبات غياب.",
      en: "Preview, delete, prove absence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "preview",
        label: {
          ar: "المعاينة Preview",
          en: "preview Preview",
        },
        role: {
          ar: "نفس الشرط",
          en: "Same filter",
        },
        detail: {
          ar: "ترى ما سيزول قبل زواله.",
          en: "See what will go before it goes.",
        },
        examples: ["find", "count"],
        hue: 150,
      },
      {
        id: "delete",
        label: {
          ar: "الحذف Delete",
          en: "deletion Delete",
        },
        role: {
          ar: "deleteOne بالهوية",
          en: "deleteOne by identity",
        },
        detail: {
          ar: "مطابق واحد مقصود.",
          en: "One intended match.",
        },
        examples: ["deletedCount:1"],
        hue: 130,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق Verify",
          en: "validation Verify",
        },
        role: {
          ar: "findOne يعيد null",
          en: "findOne returns null",
        },
        detail: {
          ar: "غياب مثبت لا مفترض.",
          en: "Absence proven, not assumed.",
        },
        examples: ["null"],
        hue: 110,
      },
      {
        id: "audit",
        label: {
          ar: "التدقيق Audit",
          en: "auditing Audit",
        },
        role: {
          ar: "سجل العملية",
          en: "Operation log",
        },
        detail: {
          ar: "من حذف ومتى ولماذا.",
          en: "Who deleted, when, why.",
        },
        examples: ["log"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عاين",
          en: "1 · Preview",
        },
        body: {
          ar: "كتاب تجريبي ظاهر.",
          en: "Trial book visible.",
        },
        nodeIndex: 0,
        payload: "find",
      },
      {
        title: {
          ar: "2 · احذف",
          en: "2 · Delete",
        },
        body: {
          ar: "هوية واحدة.",
          en: "One identity.",
        },
        nodeIndex: 1,
        payload: "deleteOne",
      },
      {
        title: {
          ar: "3 · تحقق",
          en: "3 · Verify",
        },
        body: {
          ar: "null يعود.",
          en: "null returns.",
        },
        nodeIndex: 2,
        payload: "null",
      },
      {
        title: {
          ar: "4 · سجّل",
          en: "4 · Log",
        },
        body: {
          ar: "أثر للمراجعة.",
          en: "Audit trail.",
        },
        nodeIndex: 3,
        payload: "log ✓",
      },
    ],
  },
  "mongodb/data-modeling-embed-vs-reference": {
    title: {
      ar: "محاكاة: تضمين أم مرجع؟ (Embed or Reference?)",
      en: "Simulation: embed or reference?",
    },
    intro: {
      ar: "طلب مضمّن البنود ومرجع عميلة وتقييمات منفصلة.",
      en: "Order embeds items, references customer, reviews separate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "order",
        label: {
          ar: "الطلب Order",
          en: "the request Order",
        },
        role: {
          ar: "مستند كامل",
          en: "Whole document",
        },
        detail: {
          ar: "بنود ومجموع في قراءة واحدة.",
          en: "Items and total in one read.",
        },
        examples: ["items", "total"],
        hue: 150,
      },
      {
        id: "customer",
        label: {
          ar: "العميلة Customer",
          en: "the client Customer",
        },
        role: {
          ar: "مرجع هوية",
          en: "Identity reference",
        },
        detail: {
          ar: "بياناتها مستقلة ومشتركة.",
          en: "Her data independent and shared.",
        },
        examples: ["customerId"],
        hue: 130,
      },
      {
        id: "reviews",
        label: {
          ar: "التقييمات Reviews",
          en: "evaluations Reviews",
        },
        role: {
          ar: "مجموعة منفصلة",
          en: "Separate collection",
        },
        detail: {
          ar: "تنمو بلا حد بمرجع كتاب.",
          en: "Grow unbounded referencing book.",
        },
        examples: ["bookId"],
        hue: 110,
      },
      {
        id: "snapshot",
        label: {
          ar: "اللقطة Snapshot",
          en: "the snapshot Snapshot",
        },
        role: {
          ar: "سعر تاريخي",
          en: "Historical price",
        },
        detail: {
          ar: "لا يتغير بتغير الكتالوج.",
          en: "Unchanged by catalog changes.",
        },
        examples: ["price:45 ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب",
          en: "1 · Order",
        },
        body: {
          ar: "بنود مضمّنة.",
          en: "Embedded items.",
        },
        nodeIndex: 0,
        payload: "items",
      },
      {
        title: {
          ar: "2 · عميلة",
          en: "2 · Customer",
        },
        body: {
          ar: "مرجع فقط.",
          en: "Reference only.",
        },
        nodeIndex: 1,
        payload: "cust-1",
      },
      {
        title: {
          ar: "3 · تقييم",
          en: "3 · Reviews",
        },
        body: {
          ar: "نمو منفصل.",
          en: "Separate growth.",
        },
        nodeIndex: 2,
        payload: "bookId",
      },
      {
        title: {
          ar: "4 · لقطة",
          en: "4 · Snapshot",
        },
        body: {
          ar: "سعر ثابت تاريخيًا.",
          en: "Historically fixed price.",
        },
        nodeIndex: 3,
        payload: "45 ✓",
      },
    ],
  },
  "mongodb/schema-validation-design-patterns": {
    title: {
      ar: "محاكاة: بوابة الشكل (Shape Gate)",
      en: "Simulation: shape gate",
    },
    intro: {
      ar: "مستند صالح يمر ومخالف يرفض عند الخادم.",
      en: "Valid document passes, violator rejected at server.",
    },
    layout: "flow",
    nodes: [
      {
        id: "doc",
        label: {
          ar: "المستند Document",
          en: "the document Document",
        },
        role: {
          ar: "عنوان وسعر",
          en: "Title and price",
        },
        detail: {
          ar: "شكل مرشح للدخول.",
          en: "Candidate shape for entry.",
        },
        examples: ["title", "price"],
        hue: 150,
      },
      {
        id: "rule",
        label: {
          ar: "القاعدة $jsonSchema",
          en: "the rule $jsonSchema",
        },
        role: {
          ar: "مطلوب ونوع وحد",
          en: "Required, type, bound",
        },
        detail: {
          ar: "فحص خادم لا تطبيق فقط.",
          en: "Server check, not app only.",
        },
        examples: ["required", "minimum"],
        hue: 130,
      },
      {
        id: "accept",
        label: {
          ar: "القبول Accept",
          en: "acceptance Accept",
        },
        role: {
          ar: "إدخال ناجح",
          en: "Successful insert",
        },
        detail: {
          ar: "الصالح يستقر في المجموعة.",
          en: "Valid settles in collection.",
        },
        examples: ["book-v1 ✓"],
        hue: 110,
      },
      {
        id: "reject",
        label: {
          ar: "الرفض Reject",
          en: "rejection Reject",
        },
        role: {
          ar: "خطأ تحقق",
          en: "Validation error",
        },
        detail: {
          ar: "المخالف لا يدخل صامتًا.",
          en: "Violator does not enter silently.",
        },
        examples: ["error"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مستند",
          en: "1 · Document",
        },
        body: {
          ar: "كتاب مرشح.",
          en: "Candidate book.",
        },
        nodeIndex: 0,
        payload: "book-v1",
      },
      {
        title: {
          ar: "2 · قاعدة",
          en: "2 · Rule",
        },
        body: {
          ar: "فحص مطلوب ونوع.",
          en: "Required/type check.",
        },
        nodeIndex: 1,
        payload: "$jsonSchema",
      },
      {
        title: {
          ar: "3 · قبول",
          en: "3 · Accept",
        },
        body: {
          ar: "صالح يدخل.",
          en: "Valid enters.",
        },
        nodeIndex: 2,
        payload: "✓",
      },
      {
        title: {
          ar: "4 · رفض",
          en: "4 · Reject",
        },
        body: {
          ar: "ناقص يرفض.",
          en: "Incomplete rejected.",
        },
        nodeIndex: 3,
        payload: "error",
      },
    ],
  },
  "mongodb/indexes-explain-performance": {
    title: {
      ar: "محاكاة: قفزة الفهرس (Index Jump)",
      en: "Simulation: index jump",
    },
    intro: {
      ar: "من مسح كامل إلى قفز للمطابق.",
      en: "From full scan to jumping to matches.",
    },
    layout: "flow",
    nodes: [
      {
        id: "query",
        label: {
          ar: "الاستعلام Query",
          en: "the query Query",
        },
        role: {
          ar: "مؤلفة Sara",
          en: "Author Sara",
        },
        detail: {
          ar: "شرط وترتيب سعر.",
          en: "Filter and price sort.",
        },
        examples: ["author", "sort"],
        hue: 150,
      },
      {
        id: "index",
        label: {
          ar: "الفهرس Index",
          en: "the index Index",
        },
        role: {
          ar: "B-tree مركب",
          en: "Compound B-tree",
        },
        detail: {
          ar: "مداخل مرتبة مؤلف ثم سعر.",
          en: "Entries ordered author then price.",
        },
        examples: ["author_1_price_1"],
        hue: 130,
      },
      {
        id: "fetch",
        label: {
          ar: "الجلب Fetch",
          en: "fetching Fetch",
        },
        role: {
          ar: "مطابق فقط",
          en: "Matches only",
        },
        detail: {
          ar: "مستندات قليلة تُفحص.",
          en: "Few documents examined.",
        },
        examples: ["IXSCAN"],
        hue: 110,
      },
      {
        id: "result",
        label: {
          ar: "النتيجة Result",
          en: "result Result",
        },
        role: {
          ar: "مرتبة جاهزة",
          en: "Sorted ready",
        },
        detail: {
          ar: "بلا فرز منفصل.",
          en: "No separate sort.",
        },
        examples: ["Sara ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اسأل",
          en: "1 · Ask",
        },
        body: {
          ar: "مؤلفة وترتيب.",
          en: "Author and sort.",
        },
        nodeIndex: 0,
        payload: "Sara",
      },
      {
        title: {
          ar: "2 · اقفز",
          en: "2 · Jump",
        },
        body: {
          ar: "فهرس مركب.",
          en: "Compound index.",
        },
        nodeIndex: 1,
        payload: "IXSCAN",
      },
      {
        title: {
          ar: "3 · اجلب",
          en: "3 · Fetch",
        },
        body: {
          ar: "مطابق فقط.",
          en: "Matches only.",
        },
        nodeIndex: 2,
        payload: "FETCH",
      },
      {
        title: {
          ar: "4 · نتيجة",
          en: "4 · Result",
        },
        body: {
          ar: "مرتبة بالسعر.",
          en: "Sorted by price.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/aggregation-pipeline-basics": {
    title: {
      ar: "محاكاة: خط تقرير (Report Pipeline)",
      en: "Simulation: report pipeline",
    },
    intro: {
      ar: "تصفية وتجميع وتشكيل وترتيب.",
      en: "Filter, group, shape, sort.",
    },
    layout: "flow",
    nodes: [
      {
        id: "match",
        label: {
          ar: "التصفية $match",
          en: "filtering $match",
        },
        role: {
          ar: "متاح فقط",
          en: "Available only",
        },
        detail: {
          ar: "عمل أقل من البداية.",
          en: "Less work from start.",
        },
        examples: ["stock>0"],
        hue: 150,
      },
      {
        id: "group",
        label: {
          ar: "التجميع $group",
          en: "aggregation $group",
        },
        role: {
          ar: "لكل مؤلف",
          en: "Per author",
        },
        detail: {
          ar: "متوسط ومجموع مخزون.",
          en: "Average and stock total.",
        },
        examples: ["$avg", "$sum"],
        hue: 130,
      },
      {
        id: "project",
        label: {
          ar: "التشكيل $project",
          en: "shaping $project",
        },
        role: {
          ar: "أسماء واضحة",
          en: "Clear names",
        },
        detail: {
          ar: "تقرير يقرأه إنسان.",
          en: "Human-readable report.",
        },
        examples: ["customerId"],
        hue: 110,
      },
      {
        id: "sort",
        label: {
          ar: "الترتيب $sort",
          en: "ordering $sort",
        },
        role: {
          ar: "أعلى أولًا",
          en: "Highest first",
        },
        detail: {
          ar: "حدّ أعلى نتائج.",
          en: "Limit top results.",
        },
        examples: ["$limit:3 ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صفِّ",
          en: "1 · Filter",
        },
        body: {
          ar: "مخزون موجب.",
          en: "Positive stock.",
        },
        nodeIndex: 0,
        payload: "$match",
      },
      {
        title: {
          ar: "2 · جمّع",
          en: "2 · Group",
        },
        body: {
          ar: "بمؤلف.",
          en: "By author.",
        },
        nodeIndex: 1,
        payload: "$group",
      },
      {
        title: {
          ar: "3 · شكّل",
          en: "3 · Shape",
        },
        body: {
          ar: "أسماء تقرير.",
          en: "Report names.",
        },
        nodeIndex: 2,
        payload: "$project",
      },
      {
        title: {
          ar: "4 · رتّب",
          en: "4 · Sort",
        },
        body: {
          ar: "أعلى ثلاث.",
          en: "Top three.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/aggregation-advanced-lookup-facet": {
    title: {
      ar: "محاكاة: ربط وتفكيك (Join and Flatten)",
      en: "Simulation: join and flatten",
    },
    intro: {
      ar: "طلب يرتبط بعميلة وبنوده تتفكك لتقرير منتج.",
      en: "Order joins customer, items flatten for product report.",
    },
    layout: "flow",
    nodes: [
      {
        id: "order",
        label: {
          ar: "الطلب Order",
          en: "the request Order",
        },
        role: {
          ar: "مرجع عميلة وبنود",
          en: "Customer ref and items",
        },
        detail: {
          ar: "مستند واحد بمعلومتين مختلفتين.",
          en: "One document, two kinds of info.",
        },
        examples: ["customerId", "items"],
        hue: 150,
      },
      {
        id: "lookup",
        label: {
          ar: "الربط $lookup",
          en: "binding $lookup",
        },
        role: {
          ar: "اسم عميلة",
          en: "Customer name",
        },
        detail: {
          ar: "مصفوفة نتيجة تؤخذ أولها.",
          en: "Array result, take first.",
        },
        examples: ["Sara Ahmed"],
        hue: 130,
      },
      {
        id: "unwind",
        label: {
          ar: "التفكيك $unwind",
          en: "destructuring $unwind",
        },
        role: {
          ar: "سطر لكل بند",
          en: "Row per item",
        },
        detail: {
          ar: "تحليل منتج ممكن.",
          en: "Product analysis possible.",
        },
        examples: ["sku", "qty"],
        hue: 110,
      },
      {
        id: "group",
        label: {
          ar: "التجميع $group",
          en: "aggregation $group",
        },
        role: {
          ar: "إيراد منتج",
          en: "Product revenue",
        },
        detail: {
          ar: "سعر في كمية مجموعًا.",
          en: "Price times qty summed.",
        },
        examples: ["revenue ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب",
          en: "1 · Order",
        },
        body: {
          ar: "مرجع وبنود.",
          en: "Reference and items.",
        },
        nodeIndex: 0,
        payload: "order-10",
      },
      {
        title: {
          ar: "2 · اربط",
          en: "2 · Join",
        },
        body: {
          ar: "اسم عميلة.",
          en: "Customer name.",
        },
        nodeIndex: 1,
        payload: "$lookup",
      },
      {
        title: {
          ar: "3 · فكك",
          en: "3 · Flatten",
        },
        body: {
          ar: "بنود أسطر.",
          en: "Items as rows.",
        },
        nodeIndex: 2,
        payload: "$unwind",
      },
      {
        title: {
          ar: "4 · جمّع",
          en: "4 · Group",
        },
        body: {
          ar: "إيراد منتج.",
          en: "Product revenue.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/transactions-atomicity-sessions": {
    title: {
      ar: "محاكاة: كل أو لا شيء (All or Nothing)",
      en: "Simulation: all or nothing",
    },
    intro: {
      ar: "مخزون وطلب ينجحان معًا أو يتراجعان.",
      en: "Stock and order succeed together or roll back.",
    },
    layout: "flow",
    nodes: [
      {
        id: "session",
        label: {
          ar: "الجلسة Session",
          en: "the session Session",
        },
        role: {
          ar: "سياق معاملة",
          en: "Transaction context",
        },
        detail: {
          ar: "بدء وحدود واضحة.",
          en: "Begin, clear boundaries.",
        },
        examples: ["startTransaction"],
        hue: 150,
      },
      {
        id: "stock",
        label: {
          ar: "المخزون Stock",
          en: "inventory Stock",
        },
        role: {
          ar: "إنقاص مشروط",
          en: "Conditional decrement",
        },
        detail: {
          ar: "موجب فقط وإلا تراجع.",
          en: "Positive only or abort.",
        },
        examples: ["stock:-1"],
        hue: 130,
      },
      {
        id: "order",
        label: {
          ar: "الطلب Order",
          en: "the request Order",
        },
        role: {
          ar: "إنشاء داخل معاملة",
          en: "Create inside transaction",
        },
        detail: {
          ar: "لا يظهر قبل commit.",
          en: "Invisible before commit.",
        },
        examples: ["order-20"],
        hue: 110,
      },
      {
        id: "commit",
        label: {
          ar: "التثبيت Commit",
          en: "pinning Commit",
        },
        role: {
          ar: "كل معًا",
          en: "All together",
        },
        detail: {
          ar: "نجاح كلي أو لا شيء.",
          en: "All succeed or nothing.",
        },
        examples: ["committed ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ",
          en: "1 · Begin",
        },
        body: {
          ar: "جلسة ومعاملة.",
          en: "Session, transaction.",
        },
        nodeIndex: 0,
        payload: "begin",
      },
      {
        title: {
          ar: "2 · مخزون",
          en: "2 · Stock",
        },
        body: {
          ar: "إنقاص مشروط.",
          en: "Conditional decrement.",
        },
        nodeIndex: 1,
        payload: "-1",
      },
      {
        title: {
          ar: "3 · طلب",
          en: "3 · Order",
        },
        body: {
          ar: "إنشاء خفي.",
          en: "Hidden creation.",
        },
        nodeIndex: 2,
        payload: "order-20",
      },
      {
        title: {
          ar: "4 · ثبّت",
          en: "4 · Commit",
        },
        body: {
          ar: "كل معًا.",
          en: "All together.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/drivers-node-python-connection-pooling": {
    title: {
      ar: "محاكاة: تطبيق يتصل (App Connects)",
      en: "Simulation: app connects",
    },
    intro: {
      ar: "عميل واحد وتجميع وقراءة وإغلاق.",
      en: "One client, pool, read, close.",
    },
    layout: "flow",
    nodes: [
      {
        id: "app",
        label: {
          ar: "التطبيق App",
          en: "the application App",
        },
        role: {
          ar: "Node أو Python",
          en: "Node or Python",
        },
        detail: {
          ar: "شيفرة تطلب كتابًا.",
          en: "Code requests a book.",
        },
        examples: ["findOne"],
        hue: 150,
      },
      {
        id: "driver",
        label: {
          ar: "السائق Driver",
          en: "the driver Driver",
        },
        role: {
          ar: "ترجمة وتجميع",
          en: "Translate and pool",
        },
        detail: {
          ar: "BSON واتصالات معادة.",
          en: "BSON and reused connections.",
        },
        examples: ["MongoClient"],
        hue: 130,
      },
      {
        id: "server",
        label: {
          ar: "الخادم Server",
          en: "the server Server",
        },
        role: {
          ar: "mongod يجيب",
          en: "mongod answers",
        },
        detail: {
          ar: "مستند كتاب يعود.",
          en: "Book document returns.",
        },
        examples: ["book-10"],
        hue: 110,
      },
      {
        id: "close",
        label: {
          ar: "الإغلاق Close",
          en: "closure Close",
        },
        role: {
          ar: "إيقاف نظيف",
          en: "Clean shutdown",
        },
        detail: {
          ar: "اتصالات تغلق بلا تسريب.",
          en: "Connections close without leak.",
        },
        examples: ["close ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب",
          en: "1 · Request",
        },
        body: {
          ar: "تطبيق يسأل.",
          en: "App asks.",
        },
        nodeIndex: 0,
        payload: "findOne",
      },
      {
        title: {
          ar: "2 · سائق",
          en: "2 · Driver",
        },
        body: {
          ar: "تجميع اتصال.",
          en: "Pooled connection.",
        },
        nodeIndex: 1,
        payload: "pool",
      },
      {
        title: {
          ar: "3 · خادم",
          en: "3 · Server",
        },
        body: {
          ar: "كتاب يعود.",
          en: "Book returns.",
        },
        nodeIndex: 2,
        payload: "book-10",
      },
      {
        title: {
          ar: "4 · إغلاق",
          en: "4 · Close",
        },
        body: {
          ar: "نظيف.",
          en: "Clean.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/replica-sets-read-write-concern": {
    title: {
      ar: "محاكاة: انتخاب وتجاوز (Election and Failover)",
      en: "Simulation: election and failover",
    },
    intro: {
      ar: "أساسي يسقط وثانوي محدث يترقى.",
      en: "Primary falls, up-to-date secondary promotes.",
    },
    layout: "flow",
    nodes: [
      {
        id: "primary",
        label: {
          ar: "الأساسي Primary",
          en: "the primary Primary",
        },
        role: {
          ar: "يكتب وينسخ",
          en: "Writes and replicates",
        },
        detail: {
          ar: "oplog يذهب لثانويات.",
          en: "Oplog goes to secondaries.",
        },
        examples: ["oplog"],
        hue: 150,
      },
      {
        id: "secondary",
        label: {
          ar: "الثانوي Secondary",
          en: "the secondary Secondary",
        },
        role: {
          ar: "يطبق نسخًا",
          en: "Applies replication",
        },
        detail: {
          ar: "جاهز للترقي إن محدث.",
          en: "Ready to promote if current.",
        },
        examples: ["SECONDARY"],
        hue: 130,
      },
      {
        id: "election",
        label: {
          ar: "الانتخاب Election",
          en: "election Election",
        },
        role: {
          ar: "أغلبية تصوت",
          en: "Majority votes",
        },
        detail: {
          ar: "سقوط أساسي يبدأ انتخابًا.",
          en: "Primary loss starts election.",
        },
        examples: ["majority"],
        hue: 110,
      },
      {
        id: "newprimary",
        label: {
          ar: "أساسي جديد New Primary",
          en: "new primary New Primary",
        },
        role: {
          ar: "كتابات تستأنف",
          en: "Writes resume",
        },
        detail: {
          ar: "تطبيق يعيد اتصالًا بسائق.",
          en: "App reconnects via driver.",
        },
        examples: ["PRIMARY ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتابة",
          en: "1 · Write",
        },
        body: {
          ar: "أساسي يقبل.",
          en: "Primary accepts.",
        },
        nodeIndex: 0,
        payload: "write",
      },
      {
        title: {
          ar: "2 · نسخ",
          en: "2 · Replicate",
        },
        body: {
          ar: "ثانوي يطبق.",
          en: "Secondary applies.",
        },
        nodeIndex: 1,
        payload: "oplog",
      },
      {
        title: {
          ar: "3 · انتخاب",
          en: "3 · Election",
        },
        body: {
          ar: "أساسي سقط.",
          en: "Primary fell.",
        },
        nodeIndex: 2,
        payload: "vote",
      },
      {
        title: {
          ar: "4 · استئناف",
          en: "4 · Resume",
        },
        body: {
          ar: "أساسي جديد.",
          en: "New primary.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/sharding-shard-key-scaling": {
    title: {
      ar: "محاكاة: توجيه mongos (mongos Routing)",
      en: "Simulation: mongos routing",
    },
    intro: {
      ar: "استعلام عميلة يتوجه لجزء صحيح.",
      en: "Customer query routes to correct shard.",
    },
    layout: "flow",
    nodes: [
      {
        id: "app",
        label: {
          ar: "التطبيق App",
          en: "the application App",
        },
        role: {
          ar: "طلب عميلة",
          en: "Customer query",
        },
        detail: {
          ar: "مفتاح تجزئة حاضر.",
          en: "Shard key present.",
        },
        examples: ["customerId"],
        hue: 150,
      },
      {
        id: "mongos",
        label: {
          ar: "الموجه mongos",
          en: "the router mongos",
        },
        role: {
          ar: "خريطة توزيع",
          en: "Distribution map",
        },
        detail: {
          ar: "يعرف جزء عميلتها.",
          en: "Knows her shard.",
        },
        examples: ["config"],
        hue: 130,
      },
      {
        id: "shard",
        label: {
          ar: "الجزء Shard",
          en: "the part Shard",
        },
        role: {
          ar: "بيانات عميلة",
          en: "Customer data",
        },
        detail: {
          ar: "عنقود نسخ بجزء طلبات.",
          en: "Replica set with orders part.",
        },
        examples: ["shard-b"],
        hue: 110,
      },
      {
        id: "result",
        label: {
          ar: "النتيجة Result",
          en: "result Result",
        },
        role: {
          ar: "أحدث طلبات",
          en: "Latest orders",
        },
        detail: {
          ar: "بلا انتشار لكل جزء.",
          en: "No scatter to every shard.",
        },
        examples: ["10 ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اسأل",
          en: "1 · Ask",
        },
        body: {
          ar: "عميلة محددة.",
          en: "Given customer.",
        },
        nodeIndex: 0,
        payload: "cust-1",
      },
      {
        title: {
          ar: "2 · وجّه",
          en: "2 · Route",
        },
        body: {
          ar: "mongos يختار.",
          en: "mongos chooses.",
        },
        nodeIndex: 1,
        payload: "mongos",
      },
      {
        title: {
          ar: "3 · جزء",
          en: "3 · Shard",
        },
        body: {
          ar: "بيانات محلية.",
          en: "Local data.",
        },
        nodeIndex: 2,
        payload: "shard-b",
      },
      {
        title: {
          ar: "4 · نتيجة",
          en: "4 · Result",
        },
        body: {
          ar: "أحدث عشر.",
          en: "Latest ten.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/security-auth-rbac-tls": {
    title: {
      ar: "محاكاة: بوابات أمن (Security Gates)",
      en: "Simulation: security gates",
    },
    intro: {
      ar: "شبكة ومصادقة ودور وTLS قبل بيانات.",
      en: "Network, authentication, role, TLS before data.",
    },
    layout: "flow",
    nodes: [
      {
        id: "network",
        label: {
          ar: "الشبكة Network",
          en: "the network Network",
        },
        role: {
          ar: "قائمة سماح",
          en: "Allowlist",
        },
        detail: {
          ar: "مصادر معروفة فقط تصل.",
          en: "Only known sources reach.",
        },
        examples: ["allowlist"],
        hue: 150,
      },
      {
        id: "auth",
        label: {
          ar: "المصادقة Auth",
          en: "authentication Auth",
        },
        role: {
          ar: "SCRAM هوية",
          en: "SCRAM identity",
        },
        detail: {
          ar: "من أنت؟ بلا كلمة صريحة.",
          en: "Who are you, no plain password.",
        },
        examples: ["SCRAM"],
        hue: 130,
      },
      {
        id: "role",
        label: {
          ar: "الدور Role",
          en: "the role Role",
        },
        role: {
          ar: "أقل صلاحية",
          en: "Least privilege",
        },
        detail: {
          ar: "ماذا يسمح لك؟",
          en: "What are you allowed?",
        },
        examples: ["readWrite:store"],
        hue: 110,
      },
      {
        id: "tls",
        label: {
          ar: "التشفير TLS",
          en: "encryption TLS",
        },
        role: {
          ar: "نقل آمن",
          en: "Secure transport",
        },
        detail: {
          ar: "بيانات مشفرة بالطريق.",
          en: "Data encrypted in transit.",
        },
        examples: ["tls=true ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شبكة",
          en: "1 · Network",
        },
        body: {
          ar: "مصدر مسموح.",
          en: "Allowed source.",
        },
        nodeIndex: 0,
        payload: "allowlist",
      },
      {
        title: {
          ar: "2 · هوية",
          en: "2 · Identity",
        },
        body: {
          ar: "SCRAM يتحقق.",
          en: "SCRAM verifies.",
        },
        nodeIndex: 1,
        payload: "auth",
      },
      {
        title: {
          ar: "3 · دور",
          en: "3 · Role",
        },
        body: {
          ar: "صلاحية محدودة.",
          en: "Limited permission.",
        },
        nodeIndex: 2,
        payload: "readWrite",
      },
      {
        title: {
          ar: "4 · نقل",
          en: "4 · Transport",
        },
        body: {
          ar: "TLS يشفر.",
          en: "TLS encrypts.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/backup-restore-monitoring-profiler": {
    title: {
      ar: "محاكاة: استعادة قبل حادث (Restore Before Incident)",
      en: "Simulation: restore before incident",
    },
    intro: {
      ar: "نسخة خارجية تعيد لحظة قبل حذف خاطئ.",
      en: "Offsite backup returns to moment before mistaken delete.",
    },
    layout: "flow",
    nodes: [
      {
        id: "backup",
        label: {
          ar: "النسخة Backup",
          en: "the replica Backup",
        },
        role: {
          ar: "خارج موقع مشفرة",
          en: "Offsite encrypted",
        },
        detail: {
          ar: "مستقلة عن إنتاج وفدية.",
          en: "Independent of production/ransomware.",
        },
        examples: ["mongodump"],
        hue: 150,
      },
      {
        id: "incident",
        label: {
          ar: "الحادث Incident",
          en: "the incident Incident",
        },
        role: {
          ar: "حذف ينسخ",
          en: "Delete replicates",
        },
        detail: {
          ar: "ثانويات لا تنقذ من حذف.",
          en: "Secondaries do not save from delete.",
        },
        examples: ["delete"],
        hue: 130,
      },
      {
        id: "pitr",
        label: {
          ar: "نقطة زمن PITR",
          en: "point in time PITR",
        },
        role: {
          ar: "قبل حادث بدقيقة",
          en: "Minute before incident",
        },
        detail: {
          ar: "سجل عمليات يعيد لحظة.",
          en: "Oplog returns moment.",
        },
        examples: ["PITR"],
        hue: 110,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق Verify",
          en: "validation Verify",
        },
        role: {
          ar: "عدّ واستعلام",
          en: "Count and query",
        },
        detail: {
          ar: "استعادة مجربة معلنة.",
          en: "Tested restore declared.",
        },
        examples: ["count ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · انسخ",
          en: "1 · Back up",
        },
        body: {
          ar: "خارج موقع.",
          en: "Offsite.",
        },
        nodeIndex: 0,
        payload: "mongodump",
      },
      {
        title: {
          ar: "2 · حادث",
          en: "2 · Incident",
        },
        body: {
          ar: "حذف ينتشر.",
          en: "Delete spreads.",
        },
        nodeIndex: 1,
        payload: "delete",
      },
      {
        title: {
          ar: "3 · استعد",
          en: "3 · Restore",
        },
        body: {
          ar: "قبل حذف.",
          en: "Before delete.",
        },
        nodeIndex: 2,
        payload: "PITR",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "عدّ صحيح.",
          en: "Correct count.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/atlas-search-vector-change-streams": {
    title: {
      ar: "محاكاة: بحث وتغيير فوري (Search and Live Change)",
      en: "Simulation: search and live change",
    },
    intro: {
      ar: "كلمة ومعنى وحدث طلب في منصة واحدة.",
      en: "Keyword, meaning, order event on one platform.",
    },
    layout: "flow",
    nodes: [
      {
        id: "search",
        label: {
          ar: "بحث كلمات Search",
          en: "keyword search Search",
        },
        role: {
          ar: "$search صلة",
          en: "$search relevance",
        },
        detail: {
          ar: "عنوان ووسوم بدرجة.",
          en: "Title/tags scored.",
        },
        examples: ["mongodb"],
        hue: 150,
      },
      {
        id: "vector",
        label: {
          ar: "بحث معنى Vector",
          en: "semantic search Vector",
        },
        role: {
          ar: "تضمينات قريبة",
          en: "Near embeddings",
        },
        detail: {
          ar: "معنى بلا كلمات مطابقة.",
          en: "Meaning without exact words.",
        },
        examples: ["0.91"],
        hue: 130,
      },
      {
        id: "change",
        label: {
          ar: "تغيير Change",
          en: "change Change",
        },
        role: {
          ar: "طلب جديد فوري",
          en: "Instant new order",
        },
        detail: {
          ar: "حدث بلا استطلاع.",
          en: "Event without polling.",
        },
        examples: ["insert"],
        hue: 110,
      },
      {
        id: "resume",
        label: {
          ar: "استئناف Resume",
          en: "resume Resume",
        },
        role: {
          ar: "رمز آخر حدث",
          en: "Last event token",
        },
        detail: {
          ar: "لا فقدان عند إعادة تشغيل.",
          en: "No loss on restart.",
        },
        examples: ["token ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كلمة",
          en: "1 · Keyword",
        },
        body: {
          ar: "بحث صلة.",
          en: "Relevance search.",
        },
        nodeIndex: 0,
        payload: "$search",
      },
      {
        title: {
          ar: "2 · معنى",
          en: "2 · Meaning",
        },
        body: {
          ar: "متجه قريب.",
          en: "Near vector.",
        },
        nodeIndex: 1,
        payload: "vector",
      },
      {
        title: {
          ar: "3 · حدث",
          en: "3 · Event",
        },
        body: {
          ar: "طلب جديد.",
          en: "New order.",
        },
        nodeIndex: 2,
        payload: "insert",
      },
      {
        title: {
          ar: "4 · استئناف",
          en: "4 · Resume",
        },
        body: {
          ar: "رمز محفوظ.",
          en: "Saved token.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/nosql-landscape-choosing-database": {
    title: {
      ar: "محاكاة: خريطة NoSQL (NoSQL Map)",
      en: "Simulation: NoSQL map",
    },
    intro: {
      ar: "أربع عائلات لأربعة أسئلة مختلفة.",
      en: "Four families for four different questions.",
    },
    layout: "flow",
    nodes: [
      {
        id: "doc",
        label: {
          ar: "مستندات Documents",
          en: "documents Documents",
        },
        role: {
          ar: "كتالوج مرن",
          en: "Flexible catalog",
        },
        detail: {
          ar: "MongoDB خصائص متغيرة.",
          en: "MongoDB changing attributes.",
        },
        examples: ["catalog"],
        hue: 150,
      },
      {
        id: "kv",
        label: {
          ar: "مفتاح-قيمة Key-Value",
          en: "key-value Key-Value",
        },
        role: {
          ar: "ذاكرة وجلسات",
          en: "Cache and sessions",
        },
        detail: {
          ar: "Redis وصول مفتاح.",
          en: "Redis key access.",
        },
        examples: ["session"],
        hue: 130,
      },
      {
        id: "wide",
        label: {
          ar: "عمود واسع Wide-Column",
          en: "wide column Wide-Column",
        },
        role: {
          ar: "كتابة عالمية",
          en: "Global writes",
        },
        detail: {
          ar: "Cassandra توزيع واسع.",
          en: "Cassandra wide distribution.",
        },
        examples: ["writes"],
        hue: 110,
      },
      {
        id: "graph",
        label: {
          ar: "رسم بياني Graph",
          en: "chart Graph",
        },
        role: {
          ar: "علاقات ومسارات",
          en: "Relationships and paths",
        },
        detail: {
          ar: "Neo4j اجتياز طبيعي.",
          en: "Neo4j natural traversal.",
        },
        examples: ["friends ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتالوج",
          en: "1 · Catalog",
        },
        body: {
          ar: "مستندات.",
          en: "Documents.",
        },
        nodeIndex: 0,
        payload: "MongoDB",
      },
      {
        title: {
          ar: "2 · جلسة",
          en: "2 · Session",
        },
        body: {
          ar: "مفتاح-قيمة.",
          en: "Key-value.",
        },
        nodeIndex: 1,
        payload: "Redis",
      },
      {
        title: {
          ar: "3 · كتابة",
          en: "3 · Writes",
        },
        body: {
          ar: "عمود واسع.",
          en: "Wide-column.",
        },
        nodeIndex: 2,
        payload: "Cassandra",
      },
      {
        title: {
          ar: "4 · علاقات",
          en: "4 · Relationships",
        },
        body: {
          ar: "رسم بياني.",
          en: "Graph.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "mongodb/capstone-production-store-nosql": {
    title: {
      ar: "محاكاة: إطلاق متجر إنتاجي (Production Store Launch)",
      en: "Simulation: production store launch",
    },
    intro: {
      ar: "نمذجة وأداء وأمن ونسخ قبل إطلاق.",
      en: "Modeling, performance, security, backup before launch.",
    },
    layout: "flow",
    nodes: [
      {
        id: "model",
        label: {
          ar: "النمذجة Model",
          en: "modeling Model",
        },
        role: {
          ar: "تضمين ومرجع",
          en: "Embed and reference",
        },
        detail: {
          ar: "بنود مضمّنة وعميلة مرجع.",
          en: "Items embedded, customer referenced.",
        },
        examples: ["orders"],
        hue: 150,
      },
      {
        id: "perf",
        label: {
          ar: "الأداء Performance",
          en: "performance Performance",
        },
        role: {
          ar: "فهارس وتجميع",
          en: "Indexes and aggregation",
        },
        detail: {
          ar: "explain وتقرير إيراد.",
          en: "Explain and revenue report.",
        },
        examples: ["IXSCAN"],
        hue: 130,
      },
      {
        id: "secure",
        label: {
          ar: "الأمن Security",
          en: "security Security",
        },
        role: {
          ar: "محدود وTLS",
          en: "Limited and TLS",
        },
        detail: {
          ar: "قائمة سماح ورفض مختبر.",
          en: "Allowlist, tested rejection.",
        },
        examples: ["readWrite"],
        hue: 110,
      },
      {
        id: "launch",
        label: {
          ar: "الإطلاق Launch",
          en: "launch Launch",
        },
        role: {
          ar: "نسخ ومراقبة",
          en: "Backup and monitoring",
        },
        detail: {
          ar: "استعادة مجربة وروبريك 100.",
          en: "Tested restore, rubric 100.",
        },
        examples: ["100 ✓"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نمذج",
          en: "1 · Model",
        },
        body: {
          ar: "شكل مبرر.",
          en: "Justified shape.",
        },
        nodeIndex: 0,
        payload: "model",
      },
      {
        title: {
          ar: "2 · أداء",
          en: "2 · Performance",
        },
        body: {
          ar: "فهرس وتقرير.",
          en: "Index and report.",
        },
        nodeIndex: 1,
        payload: "explain",
      },
      {
        title: {
          ar: "3 · أمن",
          en: "3 · Security",
        },
        body: {
          ar: "محدود وTLS.",
          en: "Limited and TLS.",
        },
        nodeIndex: 2,
        payload: "TLS",
      },
      {
        title: {
          ar: "4 · إطلاق",
          en: "4 · Launch",
        },
        body: {
          ar: "نسخ مجرب.",
          en: "Tested backup.",
        },
        nodeIndex: 3,
        payload: "100 ✓",
      },
    ],
  },
};
