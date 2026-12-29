import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "aggregation-advanced-lookup-facet",
    titleAr: "تجميع متقدم (Advanced Aggregation): $lookup و$unwind و$facet",
    titleEn: "Advanced aggregation: $lookup, $unwind, and $facet",
    summaryAr:
      "تربط مجموعات بـ$lookup، تفكك مصفوفات بـ$unwind، وتبني تقارير متعددة بـ$facet و$bucket.",
    summaryEn:
      "Join collections with $lookup, flatten arrays with $unwind, and build multi reports with $facet and $bucket.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/aggregation-pipeline/",
    prerequisitesAr: ["أساسيات خط التجميع."],
    prerequisitesEn: ["Aggregation pipeline basics."],
    objectivesAr: [
      "ربط طلبات بعميلات بـ$lookup وفك مصفوفة نتيجة.",
      "تفكيك بنود طلب بـ$unwind وحساب إيراد منتج.",
      "تقارير متوازية بـ$facet.",
      "توزيع أسعار بـ$bucket.",
      "حذر أداء ربط وتفكيك على ضخم.",
    ],
    objectivesEn: [
      "Join orders to customers with $lookup and unwind result.",
      "Flatten order items with $unwind, compute product revenue.",
      "Parallel reports with $facet.",
      "Price distribution with $bucket.",
      "Performance caution joining/flattening huge data.",
    ],
    explanationAr: [
      "$lookup ربط (Join) من مجموعة إلى أخرى بحقل محلي وحقل أجنبي، ونتيجته مصفوفة دائمًا حتى لو مطابقة واحدة. $unwind يفكك مصفوفة إلى مستند لكل عنصر، فيتحول طلب ببندين إلى سطرين للتحليل.",
      "إيراد منتج يحتاج تفكيك بنود ثم تجميع sku وضرب سعر في كمية بـ$multiply داخل $sum. هذه قوة التجميع: أسئلة لم تُصمم لها المجموعة أصلًا تُجاب بمراحل.",
      "$facet يشغل خطوطًا فرعية متوازية على نفس المدخلات: أعلى كتب وعدد لكل مؤلف ونطاقات سعر في تقرير واحد. و$bucket يوزع قيمًا على حدود نطاقات.",
      "الربط والتفكيك مكلفان على ضخم بلا فهارس وتصفية مبكرة. صمّم للتكرار: ما يُسأل دائمًا قد يستحق تضمينًا أو محسوبًا بدل ربط كل مرة.",
    ],
    explanationEn: [
      "$lookup joins one collection to another by local and foreign fields, result always an array even for one match. $unwind flattens an array into one document per element, turning a two-item order into two analysis rows.",
      "Product revenue needs flattening items then grouping sku, multiplying price by quantity with $multiply inside $sum. This is aggregation power: questions the collection was not designed for, answered in stages.",
      "$facet runs parallel sub-pipelines on same input: top books, count per author, price ranges in one report. $bucket distributes values across boundary ranges.",
      "Joins and flattening are costly at scale without indexes and early filtering. Design for frequency: constantly asked questions may deserve embedding or precomputation instead of joining every time.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — طلب مع اسم عميلته",
          en: "Start here: easy example first — order with customer name",
        },
        paragraphs: {
          ar: ["ربط طلب واحد بعميلته وإظهار اسمها."],
          en: ["Join one order to its customer and show her name."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $match: { _id: "order-10" } },\n  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },\n  { $project: { total: 1, customerName: { $arrayElemAt: ["$customer.name", 0] } } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مراحل طلبات. (2) $match طلب واحد أولًا. (3) $lookup من customers: localField customerId في الطلب يقابل foreignField _id في العميلة، والنتيجة مصفوفة customer. (4) $project مجموع واسم أول عنصر مصفوفة بـ$arrayElemAt. (5) إغلاق.",
            en: "Line by line: (1) Orders stages. (2) $match one order first. (3) $lookup from customers: localField customerId matches foreignField _id, result customer array. (4) $project total and first array element name via $arrayElemAt. (5) Close.",
          },
          expectedOutput:
            "[ { _id: 'order-10', total: 123, customerName: 'Sara Ahmed' } ]",
        },
        table: {
          title: {
            ar: "قرار: ربط أم تضمين أم محسوب؟",
            en: "Decision: join, embed, or precompute?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقرير شهري مرن",
                "$lookup عند الطلب",
                "مرونة بلا تكرار",
              ],
              cellsEn: [
                "Flexible monthly report",
                "$lookup on demand",
                "Flexibility, no duplication",
              ],
            },
            {
              cellsAr: [
                "اسم عميلة في كل صفحة طلب",
                "تضمين لقطة اسم",
                "قراءة واحدة سريعة",
              ],
              cellsEn: [
                "Customer name on every order page",
                "Embed name snapshot",
                "One fast read",
              ],
            },
            {
              cellsAr: [
                "إيراد منتج في لوحة حية",
                "محسوب مسبقًا",
                "لا تفكيك عند كل عرض",
              ],
              cellsEn: [
                "Product revenue live dashboard",
                "Precomputed",
                "No flattening per view",
              ],
            },
            {
              cellsAr: [
                "تحليل استكشافي",
                "$unwind و$group",
                "أسئلة جديدة بسرعة",
              ],
              cellsEn: [
                "Exploratory analysis",
                "$unwind and $group",
                "New questions quickly",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صفِّ قبل الربط",
            en: "Tip: filter before joining",
          },
          body: {
            ar: "$match قبل $lookup يربط القليل لا المجموعة كلها.",
            en: "$match before $lookup joins few, not whole collection.",
          },
        },
      },
      {
        title: {
          ar: "تفكيك بنود وإيراد منتج",
          en: "Flatten items and product revenue",
        },
        paragraphs: {
          ar: ["كل بند سطر، ثم مجموع سعر في كمية لكل sku."],
          en: ["Each item a row, then sum price times quantity per sku."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $match: { customerId: { $exists: true } } },\n  { $unwind: "$items" },\n  { $group: { _id: "$items.sku", revenue: { $sum: { $multiply: ["$items.price", "$items.qty"] } }, units: { $sum: "$items.qty" } } },\n  { $sort: { revenue: -1 } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مراحل. (2) $match طلبات لها عميلة. (3) $unwind يفكك items سطرًا لكل بند. (4) $group بـsku وإيراد مجموع سعر في كمية ووحدات مجموع كمية. (5) ترتيب إيراد تنازلي. (6) إغلاق.",
            en: "Line by line: (1) Stages. (2) $match orders with customer. (3) $unwind flattens items one row per item. (4) $group by sku, revenue sum price×qty, units sum qty. (5) Sort revenue descending. (6) Close.",
          },
          expectedOutput:
            "[ { _id: 'book-10', revenue: 90, units: 2 }, { _id: 'book-12', revenue: 78, units: 2 }, { _id: 'book-11', revenue: 59, units: 1 } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ترتيب النتيجة تنازلي",
            en: "Note: result sorted descending",
          },
          body: {
            ar: "الأعلى إيرادًا أولًا؛ راجع الأرقام على بذرتك قبل اعتماد تقرير.",
            en: "Highest revenue first; check numbers on your seed before trusting a report.",
          },
        },
      },
      {
        title: {
          ar: "facet وbucket في تقرير واحد",
          en: "Facet and bucket in one report",
        },
        paragraphs: {
          ar: ["أعلى كتابين ونطاقات أسعار معًا."],
          en: ["Top two books and price ranges together."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.aggregate([\n  { $facet: {\n      top: [{ $sort: { price: -1 } }, { $limit: 2 }, { $project: { title: 1, price: 1 } }],\n      ranges: [{ $bucket: { groupBy: "$price", boundaries: [0, 50, 70], default: "other" } }]\n  } }\n])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مراحل كتب. (2) $facet يفتح خطين متوازيين. (3) top ترتيب سعر تنازلي وحدّ اثنين وإسقاط عنوان وسعر. (4) ranges $bucket بسعر وحدود 0 و50 و70 وافتراضي غير ذلك. (5-6) إغلاق facet والخط.",
            en: "Line by line: (1) Books stages. (2) $facet opens parallel pipelines. (3) top sorts price descending, limit two, project title/price. (4) ranges $bucket by price boundaries 0,50,70 default other. (5-6) Close facet and pipeline.",
          },
          expectedOutput:
            "[ { top: [ { _id: 'book-20', title: 'Data Modeling', price: 69 }, { _id: 'book-11', title: 'Node APIs', price: 65 } ], ranges: [ { _id: 0, count: 2 }, { _id: 50, count: 2 } ] } ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: facet على ضخم بلا تصفية",
            en: "Warning: facet on huge data without filtering",
          },
          body: {
            ar: "كل خط فرعي عمل إضافي؛ صفِّ وافهرس وحدّد قبل تقارير متوازية ثقيلة.",
            en: "Each sub-pipeline is extra work; filter, index, limit before heavy parallel reports.",
          },
        },
      },
      {
        title: {
          ar: "lookup بحذر: ربط مكلف وبدائل أرخص",
          en: "Lookup with care: costly joins and cheaper alternatives",
        },
        paragraphs: {
          ar: [
            "$lookup يربط مجموعة بأخرى كربط علائقي، وقوته إغناء نتيجة ببيانات مرجعية، وكلفته أنه يعمل لكل مستند ناجٍ من مراحل سابقة. صفِّ بقوة قبل الربط، واربط على مفتاح مفهرس في المجموعة الأخرى، واشكل حقولًا لازمة فقط. في الكود طلب يغنى باسم عميله؛ لاحظ أن تضمين اسم العميل وقت الطلب أصلًا كان يغني عن ربط متكرر إن كان الاسم التاريخي هو المطلوب، فالنمذجة الجيدة تقلل روابط لاحقة.",
            "و$unwind يفكك مصفوفة لصف لكل عنصر قبل تجميع بنود، و$facet يشغل تجميعات متوازية في مرور واحد لتقرير متعدد الأوجه: أعلى منتجات وتوزيع حالات ومتوسط سلة معًا. وحذر ذاكرة: مراحل تجميع وفرز كبيرة قد تحتاج allowDiskUse أو إعادة تصميم بفهارس وتصفية أبكر. وقِس خطك بـexplain تجميعي؛ مرحلة تلتهم وقتًا تظهر، فتصلحها بفهرس أو ترتيب مراحل لا بتخمين.",
          ],
          en: [
            "$lookup joins one collection to another like a relational join; its strength is enriching results with reference data, its cost is running for every document surviving earlier stages. Filter strongly before joining, join on an indexed key in the other collection, and project only needed fields. In the code an order is enriched with its customer name; notice embedding the customer name at order time would have removed a repeated join if the historical name is what is wanted, so good modeling reduces later joins.",
            "$unwind unpacks an array to a row per element before aggregating items, and $facet runs parallel aggregations in one pass for a multi-faced report: top products, status distribution, and average basket together. Memory caution: large group and sort stages may need allowDiskUse or redesign with indexes and earlier filtering. Measure your pipeline with aggregation explain; a time-devouring stage appears, and you fix it with an index or stage order, not guessing.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh\ndb.customers.insertOne({ _id: ObjectId(\"64b000000000000000000001\"), name: \"Sara\" })\ndb.orders.aggregate([\n  { $match: { status: \"paid\" } },\n  { $lookup: { from: \"customers\", localField: \"customerId\",\n               foreignField: \"_id\", as: \"customer\" } },\n  { $project: { _id: 0, total: 1, customerName: { $first: \"$customer.name\" } } }\n])",
          explanation: {
            ar: "تصفية قبل ربط ثم lookup على مفتاح مفهرس وإسقاط ضيق يغني الطلب باسم عميله بكلفة محدودة.",
            en: "Filtering before joining, then lookup on an indexed key with narrow projection enriches the order with its customer name at bounded cost.",
          },
          expectedOutput: "[ { total: 400, customerName: 'Sara' } ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع $lookup مستندًا لا مصفوفة",
          en: "Mistake: expecting $lookup document not array",
        },
        body: {
          ar: "النتيجة مصفوفة دائمًا؛ فكك أو خذ أول عنصر بوعي.",
          en: "Result always array; unwind or take first deliberately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: $unwind يضاعف عدًّا",
          en: "Mistake: $unwind multiplies counts",
        },
        body: {
          ar: "عدّ طلبات بعد تفكيك بنود يعدّ بنودًا لا طلبات.",
          en: "Counting orders after flattening items counts items, not orders.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط بلا فهرس أجنبي",
          en: "Mistake: join without foreign index",
        },
        body: {
          ar: "حقل الربط في المجموعة الأخرى يحتاج فهرسًا وإلا مسح متكرر.",
          en: "Join field in other collection needs index or repeated scans.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طلبات بأسماء",
          en: "Exercise: orders with names",
        },
        prompt: {
          ar: "اعرض كل طلب له عميلة مع مجموع واسم عميلة.",
          en: "Show every order with customer, total, and customer name.",
        },
        requirements: {
          ar: ["$match و$lookup و$project."],
          en: ["$match, $lookup, $project."],
        },
        hint: {
          ar: "أول عنصر مصفوفة الربط.",
          en: "First join array element.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.aggregate([\n  { $match: { customerId: { $exists: true } } },\n  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },\n  { $project: { total: 1, customerName: { $arrayElemAt: ["$customer.name", 0] } } }\n])',
          explanation: {
            ar: "تصفية ثم ربط ثم اسم ومجموع لكل طلب.",
            en: "Filter, join, name and total per order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وحدات لكل منتج",
          en: "Exercise: units per product",
        },
        prompt: {
          ar: "فكك بنود طلبات واحسب وحدات كل sku مرتبة تنازليًا.",
          en: "Flatten order items and compute units per sku descending.",
        },
        requirements: {
          ar: ["$unwind و$group و$sort."],
          en: ["$unwind, $group, $sort."],
        },
        hint: {
          ar: "مجموع qty لكل sku.",
          en: "Sum qty per sku.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.aggregate([\n  { $unwind: "$items" },\n  { $group: { _id: "$items.sku", units: { $sum: "$items.qty" } } },\n  { $sort: { units: -1 } }\n])',
          explanation: {
            ar: "تفكيك ثم تجميع كمية وترتيب.",
            en: "Flatten, group quantity, sort.",
          },
        },
      },
    ],
    takeawaysAr: [
      "$lookup ربط نتيجته مصفوفة.",
      "$unwind سطر لكل عنصر مصفوفة.",
      "إيراد منتج تفكيك وتجميع وضرب.",
      "$facet تقارير متوازية و$bucket نطاقات.",
      "صفِّ وافهرس قبل ربط ثقيل.",
    ],
    takeawaysEn: [
      "$lookup join result is array.",
      "$unwind row per array element.",
      "Product revenue flatten, group, multiply.",
      "$facet parallel reports, $bucket ranges.",
      "Filter and index before heavy joins.",
    ],
    glossary: [
      {
        term: "$lookup",
        definition: {
          ar: "مرحلة ربط مجموعات.",
          en: "Collection join stage.",
        },
      },
      {
        term: "$unwind",
        definition: {
          ar: "تفكيك مصفوفة لأسطر.",
          en: "Flatten array to rows.",
        },
      },
      {
        term: "$facet",
        definition: {
          ar: "خطوط فرعية متوازية.",
          en: "Parallel sub-pipelines.",
        },
      },
      {
        term: "$bucket",
        definition: {
          ar: "توزيع قيم على نطاقات.",
          en: "Distribute values into ranges.",
        },
      },
      {
        term: "Join",
        definition: {
          ar: "ربط بيانات بمفتاح مشترك.",
          en: "Combining data by shared key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: order with customer\ndb.orders.aggregate([\n  { $match: { _id: "order-10" } },\n  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },\n  { $project: { total: 1, customerName: { $arrayElemAt: ["$customer.name", 0] } } }\n])',
    quiz: [
      {
        questionAr: "نتيجة $lookup دائمًا؟",
        questionEn: "$lookup result always?",
        optionsAr: ["مستند واحد", "رقم", "نص", "مصفوفة"],
        optionsEn: ["One document", "Number", "Text", "An array"],
        answer: 3,
        explanationAr: "حتى مطابقة واحدة داخل مصفوفة.",
        explanationEn: "Even one match inside array.",
      },
      {
        questionAr: "إيراد كل منتج من بنود طلبات. المراحل؟",
        questionEn: "Revenue per product from order items. Stages?",
        optionsAr: [
          "$unwind ثم $group بضرب سعر في كمية",
          "$match فقط",
          "حذف البنود",
          "$bucket فقط",
        ],
        optionsEn: [
          "$unwind then $group multiplying price by qty",
          "$match only",
          "Delete items",
          "$bucket only",
        ],
        answer: 0,
        explanationAr: "فكك ثم جمّع وحاسب.",
        explanationEn: "Flatten, group, compute.",
      },
      {
        questionAr: "تقارير متوازية على نفس البيانات. المرحلة؟",
        questionEn: "Parallel reports on same data. Stage?",
        optionsAr: ["$unwind", "$facet", "$lookup", "$sort"],
        optionsEn: ["$unwind", "$facet", "$lookup", "$sort"],
        answer: 1,
        explanationAr: "$facet خطوط فرعية متوازية.",
        explanationEn: "$facet parallel sub-pipelines.",
      },
      {
        questionAr: "عدّ طلبات بعد $unwind بنودها يعطي؟",
        questionEn: "Counting orders after $unwind items gives?",
        optionsAr: [
          "عدد طلبات دقيق دائمًا",
          "صفر",
          "عدد البنود لا الطلبات",
          "عدد عميلات",
        ],
        optionsEn: [
          "Always exact orders",
          "Zero",
          "Item count, not order count",
          "Customer count",
        ],
        answer: 2,
        explanationAr: "التفكيك يضاعف الأسطر بعدد البنود.",
        explanationEn: "Flattening multiplies rows by items.",
      },
    ],
  },
  {
    slug: "transactions-atomicity-sessions",
    titleAr: "المعاملات (Transactions) والذرية والجلسات Sessions",
    titleEn: "Transactions, atomicity, and sessions",
    summaryAr:
      "تحديث مستند واحد ذري دائمًا، ومتى تحتاج معاملة متعددة المستندات وكيف تعيد المحاولة بأمان.",
    summaryEn:
      "Single-document updates are always atomic; when you need multi-document transactions and how to retry safely.",
    duration: "90 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/transactions/",
    prerequisitesAr: ["تجميع متقدم ونمذجة."],
    prerequisitesEn: ["Advanced aggregation and modeling."],
    objectivesAr: [
      "شرح ذرية مستند واحد وتصميم يغني عن معاملة.",
      "استخدام جلسة ومعاملة على replica set.",
      "تحويل مخزون وطلب في معاملة واحدة.",
      "إعادة محاولة أخطاء عابرة وcommit مجهول.",
      "حدود معاملة وأداء وبدائل.",
    ],
    objectivesEn: [
      "Explain single-document atomicity and design avoiding transactions.",
      "Use session and transaction on a replica set.",
      "Move stock and order in one transaction.",
      "Retry transient errors and unknown commit.",
      "Transaction limits, performance, alternatives.",
    ],
    explanationAr: [
      "ذرية (Atomicity) مستند واحد مضمونة: تحديث حقول كثيرة في مستند ينجح كله أو لا شيء. تصميم يضمّن ما يتغير معًا يغني غالبًا عن معاملات متعددة، وهو سبب قوة النمذجة.",
      "المعاملة متعددة المستندات (Multi-Document Transaction) تجعل كتابات مجموعات عدة وحدة واحدة: تنجح كلها أو تتراجع. تحتاج replica set أو sharded cluster، وتكلف أداء وقفلًا، فهي أداة دقة لا عادة يومية لكل كتابة.",
      "الجلسة Session تحمل سياق المعاملة؛ تبدأ وتلتزم commit أو تتراجع abort. أخطاء عابرة تحمل علامة إعادة محاولة، وcommit مجهول النتيجة يعاد بحذر حتى لا تتكرر كتابة.",
      "مثال متجر: إنقاص مخزون وإنشاء طلب معًا؛ فشل أحدهما يلغي الآخر فلا بيع بلا طلب ولا طلب بلا مخزون. شرط مخزون موجب داخل المعاملة حارس إضافي.",
    ],
    explanationEn: [
      "Single-document atomicity is guaranteed: updating many fields in one document succeeds all or nothing. Design embedding what changes together often avoids multi-document transactions, a modeling strength.",
      "Multi-document transactions make writes across collections one unit: all succeed or roll back. They need replica set or sharded cluster and cost performance/locking, a precision tool not daily habit for every write.",
      "A session carries transaction context; begin, commit, or abort. Transient errors carry retry labels, unknown commit result is retried carefully to avoid duplicate writes.",
      "Store example: decrement stock and create order together; either failing cancels other, no sale without order or order without stock. Positive-stock filter inside transaction is extra guard.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ذرية مستند واحد",
          en: "Start here: easy example first — single-document atomicity",
        },
        paragraphs: {
          ar: ["تحديث سعر ومخزون كتاب معًا بلا معاملة."],
          en: ["Update book price and stock together without transaction."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.updateOne(\n  { _id: "book-20" },\n  { $set: { price: 66 }, $inc: { stock: -1 } }\n)\ndb.books.findOne({ _id: "book-20" }, { price: 1, stock: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) updateOne كتاب واحد. (2) شرط هوية. (3) $set سعر و$inc مخزون في تحديث مستند واحد ذري. (4) إغلاق. (5) قراءة تحقق سعر ومخزون.",
            en: "Line by line: (1) updateOne one book. (2) Identity filter. (3) $set price and $inc stock in one atomic document update. (4) Close. (5) Read verify price and stock.",
          },
          expectedOutput: "{ _id: 'book-20', price: 66, stock: 7 }",
        },
        table: {
          title: {
            ar: "قرار: ذري واحد أم معاملة؟",
            en: "Decision: single atomic or transaction?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حقول مستند واحد",
                "تحديث ذري",
                "مضمون بلا كلفة معاملة",
              ],
              cellsEn: [
                "Fields in one document",
                "Atomic update",
                "Guaranteed, no transaction cost",
              ],
            },
            {
              cellsAr: [
                "مخزون وطلب منفصلان",
                "معاملة متعددة",
                "نجاح كلي أو تراجع",
              ],
              cellsEn: [
                "Separate stock and order",
                "Multi-document transaction",
                "All succeed or roll back",
              ],
            },
            {
              cellsAr: [
                "عداد ومجموع في مستند",
                "$inc ذري",
                "تصميم يغني عن معاملة",
              ],
              cellsEn: [
                "Counter and total in document",
                "Atomic $inc",
                "Design avoids transaction",
              ],
            },
            {
              cellsAr: [
                "تحويل مال بين حسابين",
                "معاملة صارمة",
                "لا خلق ولا فقدان مال",
              ],
              cellsEn: [
                "Money transfer between accounts",
                "Strict transaction",
                "No money created or lost",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم لتغيير معًا",
            en: "Tip: design for changing together",
          },
          body: {
            ar: "ما يتغير معًا في مستند واحد أبسط وأسرع من معاملة.",
            en: "What changes together in one document is simpler and faster than a transaction.",
          },
        },
      },
      {
        title: {
          ar: "معاملة مخزون وطلب",
          en: "Stock and order transaction",
        },
        paragraphs: {
          ar: ["على replica set: أنقص مخزونًا وأنشئ طلبًا أو تراجع عن كليهما."],
          en: [
            "On a replica set: decrement stock and create order, or roll back both.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const session = db.getMongo().startSession()\nsession.startTransaction()\nconst books = session.getDatabase("sanad_store").books\nconst orders = session.getDatabase("sanad_store").orders\nconst sold = books.updateOne({ _id: "book-12", stock: { $gt: 0 } }, { $inc: { stock: -1 } })\nif (sold.matchedCount === 0) { session.abortTransaction(); throw new Error("out of stock") }\norders.insertOne({ _id: "order-20", customerId: "cust-1", items: [{ sku: "book-12", price: 39, qty: 1 }], total: 39, status: "new" })\nsession.commitTransaction()\nsession.endSession()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) جلسة جديدة. (2) بدء معاملة. (3-4) مجموعتا كتب وطلبات داخل الجلسة نفسها. (5) إنقاص مخزون بشرط موجب وحفظ نتيجة. (6) إن لا مطابقة تراجع وخطأ نفاد. (7) إنشاء طلب داخل المعاملة. (8) commit يثبت الكل معًا. (9) إنهاء جلسة.",
            en: "Line by line: (1) New session. (2) Start transaction. (3-4) Books and orders collections in same session. (5) Decrement stock with positive filter, save result. (6) If no match abort and out-of-stock error. (7) Create order inside transaction. (8) Commit makes all permanent together. (9) End session.",
          },
          expectedOutput: "order-20 committed with stock decremented",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معاملة تحتاج replica set",
            en: "Warning: transactions need replica set",
          },
          body: {
            ar: "خادم standalone وحيد يرفض المعاملات متعددة المستندات؛ شغّل replica set ولو عضوًا واحدًا للتطوير.",
            en: "A standalone server rejects multi-document transactions; run a replica set, even single-member for development.",
          },
        },
      },
      {
        title: {
          ar: "إعادة محاولة آمنة",
          en: "Safe retry",
        },
        paragraphs: {
          ar: [
            "أخطاء عابرة تعاد كلها، وcommit مجهول يعاد commit فقط، مع هوية طلب ثابتة تمنع تكرارًا.",
          ],
          en: [
            "Transient errors retry whole transaction, unknown commit retries commit only, fixed order id prevents duplicates.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "function hasLabel(error, label) {\n  return Array.isArray(error.errorLabels) && error.errorLabels.includes(label)\n}\n// Retry whole transaction on TransientTransactionError.\n// Retry commit only on UnknownTransactionCommitResult.",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) دالة فحص علامة خطأ. (2) تتحقق أن errorLabels مصفوفة وتحوي العلامة. (3) إغلاق دالة. (4) تعليق: خطأ عابر يعني إعادة معاملة كاملة. (5) تعليق: commit مجهول يعني إعادة commit فقط لا الكتابات.",
            en: "Line by line: (1) Error-label check function. (2) Verify errorLabels array contains label. (3) Close function. (4) Comment: transient error means retry whole transaction. (5) Comment: unknown commit means retry commit only, not writes.",
          },
          expectedOutput:
            "TransientTransactionError -> retry transaction; UnknownTransactionCommitResult -> retry commit",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مكتبات السائقين تساعد",
            en: "Note: driver libraries help",
          },
          body: {
            ar: "واجهات withTransaction في السائقين تعيد المحاولة بنمط صحيح؛ فضّلها على يدوي هش.",
            en: "Driver withTransaction APIs retry correctly; prefer them over fragile manual code.",
          },
        },
      },
      {
        title: {
          ar: "متى تكفي ذرية مستند ومتى تحتاج معاملة؟",
          en: "When does document atomicity suffice and when do you need a transaction?",
        },
        paragraphs: {
          ar: [
            "تحديث مستند واحد ذري دائمًا، فحجز مخزون كتاب واحد لا يحتاج معاملة. معاملة متعددة المستندات تلزم عندما يجب أن تنجح كتابات معًا أو تفشل معًا: إنقاص مخزون وإنشاء طلب وخصم محفظة. في الكود هيكل جلسة معاملة بإعادة محاولة عند تعارض عابر؛ لاحظ أن معاملة طويلة تحجز موارد وتزيد تعارضًا، فاجعلها قصيرة وبلا نداءات خارجية داخلها، وكل ما يمكن تصميمه مستندًا واحدًا أخرجه منها.",
            "وإعادة محاولة آمنة تعني عملية قابلة للتكرار بلا أثر مزدوج: مفتاح طلب فريد يمنع إنشاء طلبين عند إعادة إرسال. وأخطاء تعارض كتابة عابرة تُعاد، وأخطاء منطق كرصيد ناقص لا تُعاد. واختبر فشلًا منتصف معاملة عمدًا وتأكد أن لا أثر جزئي بقي؛ معاملة لم تُختبر بالفشل وعد نظري. وتذكر أن معاملات MongoDB تتطلب مجموعة نسخ، فبيئة تطوير مفردة قد تخفي سلوك إنتاج.",
          ],
          en: [
            "Single-document update is always atomic, so reserving one book's stock needs no transaction. A multi-document transaction is required when writes must succeed together or fail together: decrementing stock, creating an order, and debiting a wallet. The code shows a transaction session skeleton with retry on transient conflict; notice a long transaction holds resources and increases conflict, so keep it short with no external calls inside, and design out of it everything possible as one document.",
            "Safe retry means an operation repeatable without double effect: a unique order key prevents creating two orders on resubmission. Transient write-conflict errors are retried; logic errors like insufficient balance are not. Deliberately test failure mid-transaction and confirm no partial effect remains; a transaction untested by failure is a theoretical promise. Remember MongoDB transactions require a replica set, so a standalone development environment may hide production behavior.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh (replica set required)\nconst session = db.getMongo().startSession()\ntry {\n  session.startTransaction()\n  const sdb = session.getDatabase(\"store\")\n  sdb.books.updateOne({ title: \"Refactoring\", stock: { $gte: 2 } },\n                      { $inc: { stock: -2 } })\n  sdb.orders.insertOne({ orderKey: \"ord-1001\", total: 280, status: \"paid\" })\n  session.commitTransaction()\n  print(\"committed: stock and order together\")\n} catch (e) {\n  session.abortTransaction()\n  print(\"aborted: nothing partially applied\")\n} finally { session.endSession() }",
          explanation: {
            ar: "إنقاص مخزون وإنشاء طلب داخل معاملة واحدة ينجحان معًا أو يلغيان معًا، فلا طلب بلا مخزون ولا مخزون منقوص بلا طلب.",
            en: "Stock decrement and order creation inside one transaction succeed together or abort together, so no order without stock and no decremented stock without order.",
          },
          expectedOutput: "committed: stock and order together",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة لكل كتابة",
          en: "Mistake: transaction for every write",
        },
        body: {
          ar: "كلفة وقفل بلا حاجة؛ ذرية مستند وتصميم أولًا.",
          en: "Cost and locking needlessly; document atomicity/design first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة طويلة تفاعلية",
          en: "Mistake: long interactive transaction",
        },
        body: {
          ar: "انتظار مستخدم داخل معاملة يقفل موارد؛ اجمع مدخلات قبل البدء.",
          en: "Waiting for user inside transaction locks resources; gather inputs first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كتابات بعد commit مجهول",
          en: "Mistake: rewriting after unknown commit",
        },
        body: {
          ar: "قد تتكرر كتابة نجحت؛ أعد commit فقط بهوية ثابتة.",
          en: "May duplicate successful write; retry commit only, fixed identity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويل مخزون",
          en: "Exercise: stock transfer",
        },
        prompt: {
          ar: "صمم معاملة تنقل نسخة من كتاب لمخزن آخر بمستندين مخزون واكتب خطواتها.",
          en: "Design transaction moving one copy between two stock documents, write steps.",
        },
        requirements: {
          ar: ["جلسة وcommit وabort عند فشل."],
          en: ["Session, commit, abort on failure."],
        },
        hint: {
          ar: "إنقاص مصدر وزيادة هدف وشرط موجب.",
          en: "Decrement source, increment target, positive filter.",
        },
        solution: {
          language: "javascript",
          code: 'const session = db.getMongo().startSession()\nsession.startTransaction()\nconst stock = session.getDatabase("sanad_store").stock\nconst moved = stock.updateOne({ _id: "book-12-cairo", qty: { $gt: 0 } }, { $inc: { qty: -1 } })\nif (moved.matchedCount === 0) { session.abortTransaction(); throw new Error("empty source") }\nstock.updateOne({ _id: "book-12-riyadh" }, { $inc: { qty: 1 } }, { upsert: true })\nsession.commitTransaction()\nsession.endSession()',
          explanation: {
            ar: "مصدر ينقص وهدف يزيد وحدة واحدة أو تراجع كلي.",
            en: "Source decrements, target increments, one unit or full rollback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أعد تصميمًا بلا معاملة",
          en: "Exercise: redesign without transaction",
        },
        prompt: {
          ar: "حالة عداد ومجموع منفصلان؛ اقترح مستندًا واحدًا يغني عن معاملة.",
          en: "Counter and total separate; propose one document avoiding transaction.",
        },
        requirements: {
          ar: ["حقول معًا وتحديث ذري."],
          en: ["Fields together, atomic update."],
        },
        hint: {
          ar: "ضمّن ما يتغير معًا.",
          en: "Embed what changes together.",
        },
        solution: {
          language: "javascript",
          code: 'db.stats.updateOne(\n  { _id: "store" },\n  { $inc: { orders: 1, revenue: 39 } },\n  { upsert: true }\n)',
          explanation: {
            ar: "عداد وإيراد في مستند واحد يزيدان ذريًا معًا.",
            en: "Counter and revenue in one document increment atomically together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستند واحد ذري دائمًا.",
      "معاملة متعددة نجاح كلي أو تراجع وتحتاج replica set.",
      "صمّم لتغيير معًا قبل معاملة.",
      "عابر يعاد كله وcommit مجهول يعاد وحده.",
      "معاملة قصيرة بلا انتظار مستخدم.",
    ],
    takeawaysEn: [
      "Single document always atomic.",
      "Multi-document all-or-rollback, needs replica set.",
      "Design for changing together before transactions.",
      "Transient retries whole, unknown commit retries commit.",
      "Short transaction, no user waiting.",
    ],
    glossary: [
      {
        term: "Atomicity",
        definition: {
          ar: "ذرية: كل العملية أو لا شيء.",
          en: "All of operation or nothing.",
        },
      },
      {
        term: "Transaction",
        definition: {
          ar: "معاملة كتابات وحدة واحدة.",
          en: "Writes as one unit.",
        },
      },
      {
        term: "Session",
        definition: {
          ar: "جلسة تحمل سياق معاملة.",
          en: "Context carrying transaction.",
        },
      },
      {
        term: "Commit",
        definition: {
          ar: "تثبيت معاملة نهائيًا.",
          en: "Making transaction permanent.",
        },
      },
      {
        term: "Abort",
        definition: {
          ar: "تراجع عن معاملة.",
          en: "Rolling back transaction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: atomic document update\ndb.books.updateOne({ _id: "book-20" }, { $set: { price: 66 }, $inc: { stock: -1 } })',
    quiz: [
      {
        questionAr: "تحديث سعر ومخزون مستند واحد. الضمان؟",
        questionEn: "Updating price and stock of one document. Guarantee?",
        optionsAr: [
          "ذري: كلاهما أو لا شيء",
          "قد ينجح واحد فقط",
          "يحتاج معاملة حتمًا",
          "بلا ضمان",
        ],
        optionsEn: [
          "Atomic: both or nothing",
          "One may succeed alone",
          "Always needs transaction",
          "No guarantee",
        ],
        answer: 0,
        explanationAr: "ذرية مستند واحد مضمونة.",
        explanationEn: "Single-document atomicity guaranteed.",
      },
      {
        questionAr: "مخزون وطلب منفصلان يجب نجاحهما معًا. الأسلوب؟",
        questionEn: "Separate stock and order must succeed together. Style?",
        optionsAr: [
          "كتابات مستقلة",
          "معاملة متعددة المستندات",
          "حذف مخزون",
          "find فقط",
        ],
        optionsEn: [
          "Independent writes",
          "Multi-document transaction",
          "Delete stock",
          "find only",
        ],
        answer: 1,
        explanationAr: "وحدة نجاح أو تراجع كلي.",
        explanationEn: "One success or full rollback unit.",
      },
      {
        questionAr: "commit مجهول النتيجة. إعادة ماذا؟",
        questionEn: "Unknown commit result. Retry what?",
        optionsAr: [
          "كل الكتابات بهويات جديدة",
          "لا شيء أبدًا",
          "commit فقط",
          "حذف طلب",
        ],
        optionsEn: [
          "All writes new ids",
          "Nothing ever",
          "Commit only",
          "Delete order",
        ],
        answer: 2,
        explanationAr: "إعادة كتابات قد تكرر نجاحًا خفيًا.",
        explanationEn: "Rewriting may duplicate hidden success.",
      },
      {
        questionAr: "معاملة تنتظر إدخال مستخدم دقائق. الحكم؟",
        questionEn: "Transaction waits minutes for user input. Verdict?",
        optionsAr: [
          "مثالي للأداء",
          "يزيد الذرية",
          "يغني عن فهرس",
          "تصميم خاطئ؛ اجمع قبل البدء",
        ],
        optionsEn: [
          "Ideal performance",
          "Increases atomicity",
          "Replaces indexes",
          "Wrong design; gather before starting",
        ],
        answer: 3,
        explanationAr: "معاملات قصيرة بلا انتظار.",
        explanationEn: "Short transactions, no waiting.",
      },
    ],
  },
  {
    slug: "drivers-node-python-connection-pooling",
    titleAr: "السائقون (Drivers) في Node وPython وتجميع الاتصالات",
    titleEn: "Node and Python drivers and connection pooling",
    summaryAr:
      "تصل تطبيقك بـMongoDB بسائق رسمي، سلسلة اتصال آمنة، تجميع اتصالات، وأخطاء تعالج بلا تسريب أسرار.",
    summaryEn:
      "Connect your app with official drivers, safe connection string, connection pooling, and error handling without leaking secrets.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/drivers/node/current/",
    prerequisitesAr: ["CRUD ومعاملات ومفاهيم خادم."],
    prerequisitesEn: ["CRUD, transactions, server concepts."],
    objectivesAr: [
      "اتصال Node بسائق رسمي وإغلاق نظيف.",
      "اتصال Python بـPyMongo وعمليات CRUD.",
      "سلسلة اتصال ومتغير بيئة وأسرار.",
      "تجميع اتصالات ومهلات وإعادة محاولة.",
      "حقن NoSQL وترميز مدخلات كقيم.",
    ],
    objectivesEn: [
      "Connect Node with official driver, clean close.",
      "Connect Python with PyMongo and CRUD.",
      "Connection string, environment, secrets.",
      "Connection pooling, timeouts, retries.",
      "NoSQL injection and encoding inputs as values.",
    ],
    explanationAr: [
      "السائق (Driver) مكتبة رسمية تترجم عمليات تطبيقك لبروتوكول MongoDB وتدير اتصالات وترميز BSON وأخطاء. Node يستخدم mongodb وPython يستخدم pymongo، وODM مثل Mongoose طبقة نماذج اختيارية فوق سائق Node لا بديل فهم.",
      "سلسلة الاتصال URI تجمع مضيفًا وقاعدة وخيارات، وكلمة المرور فيها سر من متغير بيئة MONGODB_URI لا شيفرة. عميل واحد طويل العمر في التطبيق يجمع اتصالات Pool يعيد استخدامها؛ إنشاء عميل لكل طلب هدر وبطء.",
      "مهلات اتصال وخادم تمنع تعليقًا أبديًا، وإعادة محاولة قراءة وكتابة في السائق تعالج عابرًا. أغلق العميل عند إيقاف التطبيق نظيفًا.",
      "حقن NoSQL يحدث حين يمرر مدخل مستخدم كعامل استعلام مثل $gt بدل قيمة؛ عامل المدخل قيمة دائمًا وتحقق نوعه، فلا يتحول بريد إلى شرط يطابق الكل.",
    ],
    explanationEn: [
      "A driver is the official library translating app operations to MongoDB protocol, managing connections, BSON encoding, errors. Node uses mongodb, Python pymongo; ODM such as Mongoose is optional model layer over Node driver, not substitute for understanding.",
      "Connection URI bundles host, database, options; password inside is a secret from MONGODB_URI environment, not code. One long-lived client pools and reuses connections; client per request wastes and slows.",
      "Connection/server timeouts prevent eternal hangs, driver retryable reads/writes handle transient faults. Close client cleanly on app shutdown.",
      "NoSQL injection happens when user input passes as query operator like $gt instead of value; always treat input as value and check type, so email cannot become match-all filter.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — Node يقرأ كتابًا",
          en: "Start here: easy example first — Node reads a book",
        },
        paragraphs: {
          ar: ["عميل واحد واتصال وقراءة وإغلاق في ملف صغير."],
          en: ["One client, connect, read, close in a small file."],
        },
        code: {
          language: "javascript",
          snippet:
            'import { MongoClient } from "mongodb"\nconst client = new MongoClient(process.env.MONGODB_URI)\nawait client.connect()\nconst book = await client.db("sanad_store").collection("books").findOne({ _id: "book-10" })\nconsole.log(book.title)\nawait client.close()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) استيراد MongoClient من سائق رسمي. (2) عميل بسلسلة اتصال من بيئة لا سر مكتوب. (3) connect يفتح تجميع اتصالات. (4) قاعدة ومجموعة وfindOne بهوية. (5) طباعة عنوان. (6) إغلاق نظيف.",
            en: "Line by line: (1) Import MongoClient official driver. (2) Client with URI from environment, no written secret. (3) connect opens pool. (4) Database, collection, findOne by identity. (5) Print title. (6) Clean close.",
          },
          expectedOutput: "MongoDB Basics",
        },
        table: {
          title: {
            ar: "قرار: سائق أم ODM؟",
            en: "Decision: driver or ODM?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحكم كامل وأداء",
                "سائق رسمي",
                "عمليات مباشرة بلا طبقة",
              ],
              cellsEn: [
                "Full control/performance",
                "Official driver",
                "Direct operations, no layer",
              ],
            },
            {
              cellsAr: [
                "نماذج وتحقق تطبيق Node",
                "Mongoose فوق سائق",
                "مخططات وخطافات مألوفة",
              ],
              cellsEn: [
                "Node models/app validation",
                "Mongoose over driver",
                "Familiar schemas/hooks",
              ],
            },
            {
              cellsAr: ["تحليل Python", "PyMongo", "مباشر وقريب من mongosh"],
              cellsEn: [
                "Python analysis",
                "PyMongo",
                "Direct, close to mongosh",
              ],
            },
            {
              cellsAr: [
                "فريق متعدد لغات",
                "سائق رسمي لكل لغة",
                "مفاهيم واحدة وأسماء محلية",
              ],
              cellsEn: [
                "Polyglot team",
                "Official driver per language",
                "Same concepts, local names",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عميل واحد للتطبيق",
            en: "Tip: one client for the app",
          },
          body: {
            ar: "أنشئ العميل مرة وشاركه؛ التجميع داخله يدير الاتصالات.",
            en: "Create client once and share; its pool manages connections.",
          },
        },
      },
      {
        title: {
          ar: "Python بـPyMongo",
          en: "Python with PyMongo",
        },
        paragraphs: {
          ar: ["نفس العملية بلغة أخرى: إدخال وقراءة وعدّ."],
          en: ["Same operation another language: insert, read, count."],
        },
        code: {
          language: "python",
          snippet:
            'import os\nfrom pymongo import MongoClient\nclient = MongoClient(os.environ["MONGODB_URI"])\nbooks = client["sanad_store"]["books"]\nbooks.update_one({"_id": "book-10"}, {"$set": {"featured": True}})\nprint(books.count_documents({"featured": True}))\nclient.close()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) os لقراءة بيئة. (2) MongoClient من pymongo. (3) عميل بسلسلة بيئة. (4) مجموعة books اختصارًا. (5) update_one يعلّم كتابًا مميزًا. (6) طباعة عدد مميز. (7) إغلاق عميل.",
            en: "Line by line: (1) os for environment. (2) MongoClient from pymongo. (3) Client with environment URI. (4) books collection shortcut. (5) update_one marks featured book. (6) Print featured count. (7) Close client.",
          },
          expectedOutput: "1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء Python بثعبانية",
            en: "Note: Python snake_case names",
          },
          body: {
            ar: "update_one وcount_documents في PyMongo مقابل updateOne في mongosh؛ المفاهيم واحدة.",
            en: "update_one and count_documents in PyMongo versus updateOne in mongosh; same concepts.",
          },
        },
      },
      {
        title: {
          ar: "حقن NoSQL ومهلات",
          en: "NoSQL injection and timeouts",
        },
        paragraphs: {
          ar: ["مدخل مستخدم قيمة لا عامل، ومهلة خادم قصيرة واضحة."],
          en: ["User input as value not operator, clear short server timeout."],
        },
        code: {
          language: "javascript",
          snippet:
            'const email = String(req.body.email ?? "")\nconst user = await users.findOne({ email })\nconst client = new MongoClient(process.env.MONGODB_URI, {\n  serverSelectionTimeoutMS: 5000,\n  maxPoolSize: 20\n})',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تحويل بريد مدخل لنص قسرًا فلا يمر كائن عامل $gt. (2) بحث بقيمة بريد فقط. (3) عميل بخيارات. (4) مهلة اختيار خادم 5 ثوانٍ بدل تعليق طويل. (5) حد تجميع 20 اتصالًا بحسب حمل. (6) إغلاق خيارات وعميل.",
            en: "Line by line: (1) Force email input to string so $gt operator object cannot pass. (2) Search by email value only. (3) Client with options. (4) Server selection timeout 5 seconds instead of long hang. (5) Pool max 20 by load. (6) Close options/client.",
          },
          expectedOutput: "{ email: 'sara@example.com' }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تمرر كائن مستخدم شرطًا",
            en: "Security: never pass user object as filter",
          },
          body: {
            ar: "req.body كاملًا شرطًا يسمح بعوامل خبيثة؛ ابنِ شرطك حقولًا مسماة وقيمًا متحققًا منها.",
            en: "Whole req.body as filter allows malicious operators; build named fields with validated values.",
          },
        },
      },
      {
        title: {
          ar: "تجميع اتصالات وحقن NoSQL: أخطاء تطبيق لا قاعدة",
          en: "Connection pooling and NoSQL injection: application errors, not database",
        },
        paragraphs: {
          ar: [
            "تطبيق يفتح اتصالًا جديدًا لكل طلب يخنق قاعدة البيانات بمصافحات؛ سائق MongoDB يجمع اتصالات يعاد استخدامها، فأنشئ عميلًا واحدًا عند إقلاع التطبيق وشاركه. حجم التجميع بقياس تزامنك: صغير ينتظر طلبات، وضخم يستهلك موارد خادم. ومهلات اتصال وتنفيذ صريحة حتى لا يعلق طلب للأبد على خادم ميت، وإعادة محاولة للقراءات الآمنة فقط لا كتابات قد تكون نجحت.",
            "وحقن NoSQL يحدث عندما يمرر إدخال مستخدم ككائن استعلام: كلمة مرور كـ{$gt: \"\"} تطابق أي مستخدم إن بُني الاستعلام بلا تحقق نوع. الدفاع تحقق أنواع صارم عند حدود التطبيق ورفض كائنات حيث يُتوقع نص، تمامًا كمعاملات مهيأة في SQL. في الكود فحص نوع بسيط يرفض كائنًا مكان نص؛ سطر واحد عند الباب يمنع تجاوز مصادقة كاملًا. وأسرار اتصال من بيئة أو خزنة لا شيفرة مستودع.",
          ],
          en: [
            "An application opening a new connection per request chokes the database with handshakes; the MongoDB driver pools connections for reuse, so create one client at application startup and share it. Pool size by measuring your concurrency: too small queues requests, too huge consumes server resources. Explicit connection and execution timeouts so a request never hangs forever on a dead server, and retry only for safe reads, not writes that may have succeeded.",
            "NoSQL injection happens when user input passes as a query object: a password like {$gt: ''} matches any user if the query is built without type validation. Defense is strict type validation at application boundaries, refusing objects where text is expected, exactly like parameterized queries in SQL. The code's simple type check refuses an object in place of text; one line at the door prevents a complete authentication bypass. Connection secrets come from environment or vault, not repository code.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// Node.js: validate types at the boundary\nfunction findUser(username, password) {\n  if (typeof username !== \"string\" || typeof password !== \"string\") {\n    throw new Error(\"credentials must be strings\");\n  }\n  return db.collection(\"users\").findOne({ username, passwordHash: hash(password) });\n}\ntry { findUser(\"sara\", { $gt: \"\" }); }\ncatch (e) { print(\"injection refused:\", e.message); }",
          explanation: {
            ar: "فحص نوع صارم يرفض كائن عامل استعلام مكان كلمة مرور نصية، فيُغلق باب حقن NoSQL عند حدود التطبيق.",
            en: "Strict type checking refuses a query-operator object in place of a text password, closing the NoSQL injection door at the application boundary.",
          },
          expectedOutput: "injection refused: credentials must be strings",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عميل لكل طلب",
          en: "Mistake: client per request",
        },
        body: {
          ar: "اتصالات تنفجر وبطء؛ عميل واحد طويل العمر بتجميع.",
          en: "Connections explode, slow; one long-lived pooled client.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر في شيفرة أو Git",
          en: "Mistake: secret in code or Git",
        },
        body: {
          ar: "سلسلة اتصال بكلمة مرور مسربة؛ بيئة ومدير أسرار وتبديل فوري.",
          en: "URI password leaked; environment, secret manager, rotate now.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدخل مستخدم شرطًا خامًا",
          en: "Mistake: raw user input as filter",
        },
        body: {
          ar: "عوامل $gt تتسلل؛ قيم متحقق نوعها فقط.",
          en: "$gt operators sneak; validated typed values only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Node CRUD",
          en: "Exercise: Node CRUD",
        },
        prompt: {
          ar: "اكتب ملف Node يدخل كتابًا تجريبيًا ويقرأه ويحذفه ويغلق عميلًا.",
          en: "Write Node file inserting trial book, reading, deleting, closing client.",
        },
        requirements: {
          ar: ["URI من بيئة.", "إغلاق في finally أو نهاية."],
          en: ["URI from environment.", "Close in finally or end."],
        },
        hint: {
          ar: "عميل واحد وعمليات متسلسلة await.",
          en: "One client, awaited sequence.",
        },
        solution: {
          language: "javascript",
          code: 'import { MongoClient } from "mongodb"\nconst client = new MongoClient(process.env.MONGODB_URI)\nawait client.connect()\nconst books = client.db("sanad_store").collection("books")\nawait books.insertOne({ _id: "book-node", title: "Node Trial", price: 10 })\nconsole.log(await books.findOne({ _id: "book-node" }))\nawait books.deleteOne({ _id: "book-node" })\nawait client.close()',
          explanation: {
            ar: "دورة كاملة بعميل واحد وإغلاق نظيف.",
            en: "Full cycle, one client, clean close.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Python تقرير",
          en: "Exercise: Python report",
        },
        prompt: {
          ar: "بـPyMongo اعرض عدد كتب متاحة ومتوسط سعرها بتجميع.",
          en: "With PyMongo show available book count and average price via aggregation.",
        },
        requirements: {
          ar: ["aggregate بمرحلتين."],
          en: ["aggregate two stages."],
        },
        hint: {
          ar: "$match ثم $group.",
          en: "$match then $group.",
        },
        solution: {
          language: "python",
          code: 'import os\nfrom pymongo import MongoClient\nclient = MongoClient(os.environ["MONGODB_URI"])\nbooks = client["sanad_store"]["books"]\nresult = list(books.aggregate([\n    {"$match": {"stock": {"$gt": 0}}},\n    {"$group": {"_id": None, "count": {"$sum": 1}, "avgPrice": {"$avg": "$price"}}},\n]))\nprint(result)\nclient.close()',
          explanation: {
            ar: "تجميع Python بنفس مراحل mongosh وقيم محلية.",
            en: "Python aggregation same stages as mongosh, local values.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سائق رسمي وعميل واحد طويل العمر.",
      "URI سر من بيئة لا شيفرة.",
      "تجميع اتصالات ومهلات واضحة.",
      "مدخل مستخدم قيمة لا عامل حقن.",
      "Mongoose طبقة اختيارية فوق سائق.",
    ],
    takeawaysEn: [
      "Official driver, one long-lived client.",
      "URI secret from environment, not code.",
      "Connection pool and clear timeouts.",
      "User input value, not injection operator.",
      "Mongoose optional layer over driver.",
    ],
    glossary: [
      {
        term: "Driver",
        definition: {
          ar: "سائق رسمي يصل تطبيقًا بقاعدة.",
          en: "Official library connecting app to database.",
        },
      },
      {
        term: "Connection pool",
        definition: {
          ar: "تجميع اتصالات يعاد استخدامها.",
          en: "Reusable connection pool.",
        },
      },
      {
        term: "Connection string",
        definition: {
          ar: "سلسلة مضيف وقاعدة وخيارات وسر.",
          en: "Host, database, options, secret string.",
        },
      },
      {
        term: "ODM",
        definition: {
          ar: "طبقة نماذج فوق سائق.",
          en: "Model layer over driver.",
        },
      },
      {
        term: "NoSQL injection",
        definition: {
          ar: "حقن عوامل عبر مدخل مستخدم.",
          en: "Operator injection via user input.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: Node driver read\nimport { MongoClient } from "mongodb"\nconst client = new MongoClient(process.env.MONGODB_URI)\nawait client.connect()\nconsole.log(await client.db("sanad_store").collection("books").findOne({ _id: "book-10" }))\nawait client.close()',
    quiz: [
      {
        questionAr: "تطبيق ويب يخدم طلبات كثيرة. إدارة عميل؟",
        questionEn: "Web app serving many requests. Client management?",
        optionsAr: [
          "عميل لكل طلب",
          "عميل واحد طويل العمر بتجميع",
          "اتصال بلا إغلاق أبدًا",
          "mongosh لكل طلب",
        ],
        optionsEn: [
          "Client per request",
          "One long-lived pooled client",
          "Never close connections",
          "mongosh per request",
        ],
        answer: 1,
        explanationAr: "التجميع يعيد استخدام اتصالات بأمان.",
        explanationEn: "Pool reuses connections safely.",
      },
      {
        questionAr: "أين تعيش كلمة مرور URI؟",
        questionEn: "Where does URI password live?",
        optionsAr: [
          "شيفرة مصدر",
          "Git",
          "متغير بيئة أو مدير أسرار",
          "تعليق توضيحي",
        ],
        optionsEn: [
          "Source code",
          "Git",
          "Environment or secret manager",
          "Comment",
        ],
        answer: 2,
        explanationAr: "أسرار خارج الشيفرة والمستودع.",
        explanationEn: "Secrets outside code and repository.",
      },
      {
        questionAr: "بريد مدخل وصل كائن $gt. الدفاع؟",
        questionEn: "Email input arrived as $gt object. Defense?",
        optionsAr: [
          "تمريره شرطًا خامًا",
          "حذف مجموعة",
          "تعطيل فهارس",
          "تحويل وفحص نوع قيمة قبل شرط",
        ],
        optionsEn: [
          "Pass raw as filter",
          "Drop collection",
          "Disable indexes",
          "Coerce and type-check value before filter",
        ],
        answer: 3,
        explanationAr: "مدخل قيمة لا عامل استعلام.",
        explanationEn: "Input is value, not query operator.",
      },
      {
        questionAr: "خادم لا يرد والتطبيق معلق دقائق. ضبط؟",
        questionEn: "Server unresponsive, app hangs minutes. Setting?",
        optionsAr: [
          "serverSelectionTimeoutMS قصير واضح",
          "تجميع بلا حد",
          "حذف مهلات",
          "عميل لكل طلب",
        ],
        optionsEn: [
          "Short clear serverSelectionTimeoutMS",
          "Unbounded pool",
          "Remove timeouts",
          "Client per request",
        ],
        answer: 0,
        explanationAr: "مهلة واضحة تفشل سريعًا وتعالج.",
        explanationEn: "Clear timeout fails fast and is handled.",
      },
    ],
  },
];
