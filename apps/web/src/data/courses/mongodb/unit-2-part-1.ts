import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "aggregation-pipeline-basics",
    titleAr:
      "خط التجميع (Aggregation Pipeline): مراحل $match و$group و$project و$unwind",
    titleEn:
      "The aggregation pipeline: $match, $group, $project, and $unwind stages",
    summaryAr:
      "تحويل المستندات وتجميعها بخط مراحل متسلسل: كل مرحلة تستقبل مستندات وتخرج مستندات. تصفية مبكرة بـ$match، وتجميع بـ$group وعدّادات ومجاميع ومتوسطات، وإعادة تشكيل بـ$project و$addFields، وفك مصفوفات بـ$unwind، وفرز وحدّ — تقارير متجر حقيقية: إيراد كل فئة وأفضل المنتجات مبيعًا.",
    summaryEn:
      "Transforming and aggregating documents with a staged pipeline: each stage receives documents and emits documents. Early filtering with $match, grouping with $group counters, sums, and averages, reshaping with $project and $addFields, unwinding arrays with $unwind, sorting and limiting—real store reports: revenue per category and best-selling products.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/aggregation/",
    prerequisitesAr: [
      "وحدة الأساسيات: استعلام ونمذجة وتحقق على بيانات المتجر.",
      "تعرف GROUP BY وHAVING من SQL؛ هنا المقابل الأعم.",
    ],
    prerequisitesEn: [
      "Foundations unit: querying, modeling, and validation on store data.",
      "You know GROUP BY and HAVING from SQL; here is the more general counterpart.",
    ],
    objectivesAr: [
      "بناء خط تجميع بمراحل مرتبة بوعي بكلفة كل مرحلة.",
      "التجميع بـ$group و$sum و$avg و$min و$max وعدّادات شرطية.",
      "إعادة تشكيل المستندات بـ$project و$addFields وتعابير شرطية.",
      "فك المصفوفات بـ$unwind وتجميع بنود الطلبات.",
      "تصفية مبكرة وفرز وحدّ لتقارير سريعة صحيحة.",
    ],
    objectivesEn: [
      "Build an aggregation pipeline with stages ordered by cost awareness.",
      "Group with $group, $sum, $avg, $min, $max, and conditional counters.",
      "Reshape documents with $project, $addFields, and conditional expressions.",
      "Unwind arrays with $unwind and aggregate order lines.",
      "Filter early, sort, and limit for fast correct reports.",
    ],
    explanationAr: [
      "خط التجميع (Aggregation Pipeline) سلسلة مراحل (Stages): مخرجات مرحلة مدخلات التالية، كأنابيب Unix التي تعرفها من Linux. $match تصفي كـWHERE، و$group تجمع كـGROUP BY، و$sort تفرز، و$limit تحدّ، و$project تعيد تشكيل الحقول. قوة النموذج أن كل مرحلة مستندات عادية تستطيع فحصها بإيقاف الخط عندها أثناء التطوير.",
      "$group مفتاحها _id هو مفتاح التجميع، وكل حقل آخر مجمّع (Accumulator): $sum للمجموع والعدّ بـ$sum: 1، و$avg للمتوسط، و$min و$max، و$push لجمع قيم في مصفوفة، و$first و$last بعد فرز. التجميع بلا مفتاح _id: null يلخص المجموعة كلها في مستند واحد. وشرط داخل مجمّع بـ$cond يصنع عدّادات شرطية كعدد الطلبات المدفوعة فقط.",
      "$unwind يفك مصفوفة إلى مستند لكل عنصر: طلب بثلاثة بنود يصبح ثلاثة مستندات تحمل بيانات الطلب وبندًا واحدًا. به تجمع بنود كل الطلبات لحساب مبيعات كل منتج. انتبه: مستند بمصفوفة فارغة أو غائبة يختفي افتراضيًا، وخيار preserveNullAndEmptyArrays يبقيه إن كان غيابه معلومة.",
      "ترتيب المراحل أداءً: $match مبكرًا يقلل ما تعالجه المراحل التالية ويستفيد من فهرس إن كان أولًا، و$sort قبل $limit لنتائج أعلى-N، و$project متأخرًا غالبًا إلا لحذف حقول ثقيلة مبكرًا. خط يبدأ بـ$group على ملايين المستندات دون تصفية خط بطيء باختيارك. فكّر كمهندس بيانات: قلّص مبكرًا، وجمّع مرة، وفرز النتيجة الصغيرة.",
    ],
    explanationEn: [
      "The aggregation pipeline is a chain of stages: one stage's output is the next's input, like Unix pipes you know from Linux. $match filters like WHERE, $group groups like GROUP BY, $sort sorts, $limit limits, $project reshapes fields. The model's power: every stage holds ordinary documents you can inspect by truncating the pipeline during development.",
      "$group's _id is the grouping key, and every other field is an accumulator: $sum for totals and counting with $sum: 1, $avg for averages, $min and $max, $push to collect values into an array, $first and $last after sorting. Grouping with _id: null summarizes the whole collection into one document. A $cond inside an accumulator makes conditional counters like paid-orders-only counts.",
      "$unwind explodes an array into one document per element: an order with three lines becomes three documents carrying order data plus one line. With it you aggregate all order lines to compute each product's sales. Careful: a document with an empty or missing array disappears by default; preserveNullAndEmptyArrays keeps it if its absence is information.",
      "Stage order is performance: early $match shrinks what later stages process and can use an index when first; $sort before $limit for top-N; $project usually late except to drop heavy fields early. A pipeline starting with $group over millions of documents without filtering is slow by your choice. Think like a data engineer: shrink early, group once, sort the small result.",
    ],
    sections: [
      {
        title: {
          ar: "إيراد كل فئة ومتوسط أسعارها",
          en: "Revenue and average price per category",
        },
        paragraphs: {
          ar: [
            "من الطلبات المدفوعة: فك البنود، وجمّع بمفتاح فئة البند إن خزنتها أو sku، واجمع السعر في الكمية، وعدّ البنود، ثم فرز بالإيراد تنازليًا. كل مرحلة قابلة للفحص وحدها بإيقاف الخط عندها.",
            "لاحظ تعبير $multiply داخل $sum: المجمّعات تقبل تعابير كاملة لا أسماء حقول فقط، فيحسب إيراد البند داخل التجميع نفسه.",
          ],
          en: [
            "From paid orders: unwind lines, group by line category if stored or sku, sum price times quantity, count lines, then sort by revenue descending. Each stage is inspectable alone by truncating the pipeline there.",
            "Notice $multiply inside $sum: accumulators accept full expressions, not just field names, computing line revenue inside the grouping itself.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $unwind: "$items" },\n  { $group: { _id: "$items.sku",\n      revenue: { $sum: { $multiply: ["$items.price", "$items.qty"] } },\n      units: { $sum: "$items.qty" },\n      lines: { $sum: 1 } } },\n  { $sort: { revenue: -1 } },\n  { $limit: 10 }\n])',
          explanation: {
            ar: "أفضل عشرة منتجات إيرادًا من بنود الطلبات المدفوعة.",
            en: "Top ten products by revenue from paid order lines.",
          },
          expectedOutput:
            "[ { _id: 'LAP-100', revenue: ..., units: ..., lines: ... }, ... ]",
        },
        table: {
          title: {
            ar: "قرار: أي مرحلة أولًا؟",
            en: "Decision: which stage first?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصفية حالة وتاريخ",
                "$match أولًا",
                "يقلص البيانات ويستفيد من فهرس",
              ],
              cellsEn: [
                "Filter status and date",
                "$match first",
                "Shrinks data and can use an index",
              ],
            },
            {
              cellsAr: [
                "بنود مصفوفة للتجميع",
                "$unwind قبل $group",
                "مستند لكل بند قابل للتجميع",
              ],
              cellsEn: [
                "Array lines to aggregate",
                "$unwind before $group",
                "One document per line, groupable",
              ],
            },
            {
              cellsAr: [
                "أعلى عشرة إيرادًا",
                "$sort ثم $limit",
                "فرز النتيجة الصغيرة بعد التجميع",
              ],
              cellsEn: [
                "Top ten by revenue",
                "$sort then $limit",
                "Sort the small post-group result",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابنِ الخط مرحلة مرحلة",
            en: "Tip: build the pipeline stage by stage",
          },
          body: {
            ar: "شغّل أول مرحلة، افحص مخرجاتها، أضف التالية. تجميع خاطئ يُشخَّص في دقائق بهذه الطريقة وساعات بتخمين الخط كاملًا.",
            en: "Run the first stage, inspect output, add the next. A wrong aggregation diagnoses in minutes this way, hours by guessing the whole pipeline.",
          },
        },
      },
      {
        title: {
          ar: "إعادة تشكيل وعدّادات شرطية",
          en: "Reshaping and conditional counters",
        },
        paragraphs: {
          ar: [
            "$addFields يضيف حقلًا محسوبًا دون حذف الباقي: وسم سعر «اقتصادي/متوسط/فاخر» بـ$cond متداخل أو $switch. و$project يبني شكل النتيجة النهائي بأسماء مقروءة للتقرير أو الواجهة.",
            "عدّاد شرطي داخل $group: طلبات مدفوعة وملغاة في تجميع واحد بـ$sum مع $cond، بدل خطين منفصلين ودمج يدوي.",
          ],
          en: [
            "$addFields adds a computed field without dropping the rest: a price tier 'budget/mid/premium' via nested $cond or $switch. $project builds the final result shape with readable names for the report or UI.",
            "A conditional counter inside $group: paid and cancelled orders in one grouping via $sum with $cond, instead of two pipelines and manual merging.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $group: { _id: null,\n      total: { $sum: 1 },\n      paid: { $sum: { $cond: [{ $eq: ["$status", "paid"] }, 1, 0] } },\n      cancelled: { $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] } },\n      revenue: { $sum: { $cond: [{ $eq: ["$status", "paid"] }, "$total", 0] } } } },\n  { $project: { _id: 0, total: 1, paid: 1, cancelled: 1, revenue: 1,\n      cancelRate: { $cond: [{ $gt: ["$total", 0] },\n        { $divide: ["$cancelled", "$total"] }, 0] } } }\n])',
          explanation: {
            ar: "لوحة مؤشرات طلبات في خط واحد بعدّادات شرطية ونسبة إلغاء.",
            en: "An orders KPI panel in one pipeline with conditional counters and cancel rate.",
          },
          expectedOutput:
            "{ total: ..., paid: ..., cancelled: ..., revenue: ..., cancelRate: ... }",
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: قسمة على صفر", en: "Warning: division by zero" },
          body: {
            ar: "$divide بصفر يرمي خطأ يوقف الخط كله. احرس المقام بـ$cond دائمًا في تقارير قد تكون فارغة.",
            en: "$divide by zero throws and stops the whole pipeline. Always guard the denominator with $cond in reports that may be empty.",
          },
        },
      },
      {
        title: {
          ar: "متوسطات وأطراف وأوائل",
          en: "Averages, extremes, and firsts",
        },
        paragraphs: {
          ar: [
            "لكل فئة: عدد منتجات ومتوسط سعر وأرخص وأغلى منتج. $avg يتجاهل القيم غير الرقمية، فانتبه لأسعار نصية قديمة تختفي من المتوسط بصمت — تدقيق الأنواع من درس التحقق يعود هنا.",
            "$first بعد $sort يعطي الأحدث أو الأرخص لكل مجموعة: أحدث طلب لكل عميل بفرز التاريخ تنازليًا ثم تجميع بمفتاح العميل وأخذ $first.",
          ],
          en: [
            "Per category: product count, average price, cheapest and priciest. $avg ignores non-numeric values, so old string prices vanish from the average silently—the type audit from the validation lesson returns here.",
            "$first after $sort gives the newest or cheapest per group: each customer's latest order by sorting date descending, grouping by customer, and taking $first.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.aggregate([\n  { $group: { _id: "$category",\n      products: { $sum: 1 },\n      avgPrice: { $avg: "$price" },\n      minPrice: { $min: "$price" },\n      maxPrice: { $max: "$price" },\n      totalStock: { $sum: "$stock" } } },\n  { $sort: { avgPrice: -1 } }\n])',
          explanation: {
            ar: "ملخص فئات كامل بتجميع واحد وفرز بالنتيجة.",
            en: "A full category summary in one grouping, sorted by result.",
          },
          expectedOutput: "one document per category",
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: $avg والغياب", en: "Note: $avg and absence" },
          body: {
            ar: "حقل غائب أو نصي لا يدخل المتوسط ولا المقام. إن أردت صفرًا للغائب فحوّله صراحة بـ$ifNull قبل التجميع.",
            en: "Missing or string fields enter neither average nor denominator. If absence should count as zero, convert explicitly with $ifNull before grouping.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: $group قبل $match",
          en: "Mistake: $group before $match",
        },
        body: {
          ar: "تجميع ملايين ثم تصفية النتيجة إهدار. صفِّ مبكرًا ما أمكن.",
          en: "Grouping millions then filtering the result is waste. Filter as early as possible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان اختفاء $unwind للفارغ",
          en: "Mistake: forgetting $unwind drops empties",
        },
        body: {
          ar: "طلبات بلا بنود تختفي من التقرير فتتغير الأعداد. preserveNullAndEmptyArrays عند الحاجة.",
          en: "Orders without lines vanish from the report, skewing counts. Use preserveNullAndEmptyArrays when needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط يبتلع النصوص بصمت",
          en: "Mistake: averages silently swallowing strings",
        },
        body: {
          ar: "سعر نصي قديم لا يدخل $avg. نظّف الأنواع وافرض التحقق.",
          en: "An old string price never enters $avg. Clean types and enforce validation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مبيعات كل منتج",
          en: "Exercise: sales per product",
        },
        prompt: {
          ar: "من الطلبات المدفوعة احسب لكل sku: وحدات مباعة وإيرادًا وعدد طلبات ظهر فيها، مرتبة بالإيراد.",
          en: "From paid orders compute per sku: units sold, revenue, and number of orders it appeared in, sorted by revenue.",
        },
        requirements: {
          ar: ["$match قبل $unwind.", "إيراد البند بتعبير $multiply."],
          en: [
            "$match before $unwind.",
            "Line revenue via $multiply expression.",
          ],
        },
        hint: {
          ar: "عدد الطلبات بعد الفك هو عدد البنود إن لم يتكرر المنتج في الطلب.",
          en: "After unwinding, order count equals line count if a product never repeats in an order.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $unwind: "$items" },\n  { $group: { _id: "$items.sku",\n      units: { $sum: "$items.qty" },\n      revenue: { $sum: { $multiply: ["$items.price", "$items.qty"] } },\n      orders: { $sum: 1 } } },\n  { $sort: { revenue: -1 } }\n])',
          explanation: {
            ar: "تقرير مبيعات منتجات كامل من بنود مضمّنة.",
            en: "A complete product sales report from embedded lines.",
          },
        },
      },
      {
        title: { ar: "تمرين: شرائح أسعار", en: "Exercise: price tiers" },
        prompt: {
          ar: "صنّف المنتجات شرائح: أقل من 100 اقتصادي، حتى 700 متوسط، فوقها فاخر، وعدّ كل شريحة ومتوسط سعرها.",
          en: "Classify products into tiers: under 100 budget, up to 700 mid, above premium; count each tier and its average price.",
        },
        requirements: {
          ar: [
            "تصنيف بـ$switch أو $cond متداخل في $addFields.",
            "تجميع بمفتاح الشريحة.",
          ],
          en: [
            "Classify with $switch or nested $cond in $addFields.",
            "Group by the tier key.",
          ],
        },
        hint: {
          ar: "$switch بحالات branches وقيمة default.",
          en: "$switch with branches and a default.",
        },
        solution: {
          language: "javascript",
          code: 'db.products.aggregate([\n  { $addFields: { tier: { $switch: { branches: [\n      { case: { $lt: ["$price", 100] }, then: "budget" },\n      { case: { $lte: ["$price", 700] }, then: "mid" } ],\n      default: "premium" } } } },\n  { $group: { _id: "$tier", products: { $sum: 1 }, avgPrice: { $avg: "$price" } } },\n  { $sort: { avgPrice: 1 } }\n])',
          explanation: {
            ar: "تصنيف محسوب ثم تجميع بمفتاحه.",
            en: "Computed classification, then grouping by its key.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخط مراحل متسلسلة: مخرجات مرحلة مدخلات التالية.",
      "$match مبكرًا يقلص ويستفيد من فهرس.",
      "$group بمجمّعات وتعابير وعدّادات شرطية بـ$cond.",
      "$unwind يفك المصفوفة ويخفي الفارغ افتراضيًا.",
      "ابنِ الخط مرحلة مرحلة وافحص المخرجات.",
    ],
    takeawaysEn: [
      "A pipeline is chained stages: each output feeds the next.",
      "Early $match shrinks data and can use an index.",
      "$group with accumulators, expressions, and $cond counters.",
      "$unwind explodes arrays and drops empties by default.",
      "Build stage by stage and inspect outputs.",
    ],
    glossary: [
      {
        term: "Pipeline",
        definition: {
          ar: "خط تجميع: مراحل تحويل متسلسلة على المستندات.",
          en: "Chained transformation stages over documents.",
        },
      },
      {
        term: "Stage",
        definition: {
          ar: "مرحلة: خطوة واحدة كـ$match أو $group.",
          en: "One step like $match or $group.",
        },
      },
      {
        term: "Accumulator",
        definition: {
          ar: "مجمّع: عامل داخل $group كـ$sum و$avg.",
          en: "An operator inside $group like $sum and $avg.",
        },
      },
      {
        term: "$unwind",
        definition: {
          ar: "فك مصفوفة إلى مستند لكل عنصر.",
          en: "Exploding an array into one document per element.",
        },
      },
      {
        term: "$cond",
        definition: {
          ar: "تعبير شرطي: قيمة عند تحقق شرط وأخرى عند عدمه.",
          en: "Conditional expression: one value if true, another if false.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: revenue per product\ndb.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $unwind: "$items" },\n  { $group: { _id: "$items.sku",\n      revenue: { $sum: { $multiply: ["$items.price", "$items.qty"] } } } },\n  { $sort: { revenue: -1 } }, { $limit: 10 }\n])',
    quiz: [
      {
        questionAr:
          "تقرير إيراد شهر واحد من ملايين الطلبات بطيء وخطه يبدأ بـ$group. الإصلاح الأول؟",
        questionEn:
          "A one-month revenue report over millions of orders is slow and its pipeline starts with $group. First fix?",
        optionsAr: [
          "$match بالتاريخ والحالة أولًا ليقلص ويستخدم فهرسًا",
          "زيادة $limit",
          "حذف $sort",
          "$project أخيرًا فقط",
        ],
        optionsEn: [
          "$match on date and status first to shrink and use an index",
          "Raise $limit",
          "Remove $sort",
          "Only a final $project",
        ],
        answer: 0,
        explanationAr: "التصفية المبكرة تقلل عمل كل المراحل التالية.",
        explanationEn: "Early filtering reduces every later stage's work.",
      },
      {
        questionAr: "طلبات بلا بنود اختفت من تقرير بعد $unwind. السبب والحل؟",
        questionEn:
          "Orders without lines vanished from a report after $unwind. Cause and fix?",
        optionsAr: [
          "حذف تلقائي؛ استعد النسخ",
          "$unwind يخفي الفارغ افتراضيًا؛ preserveNullAndEmptyArrays",
          "الفهرس تالف؛ أعد بناءه",
          "لا حل",
        ],
        optionsEn: [
          "Automatic deletion; restore backup",
          "$unwind drops empties by default; use preserveNullAndEmptyArrays",
          "Corrupt index; rebuild it",
          "No fix",
        ],
        answer: 1,
        explanationAr: "سلوك افتراضي موثق يجب معرفته عند عدّ الكيانات.",
        explanationEn:
          "Documented default behavior to know when counting entities.",
      },
      {
        questionAr:
          "متوسط سعر فئة أقل من المتوقع واكتشفت أسعارًا نصية قديمة. التفسير؟",
        questionEn:
          "A category average price is lower than expected and you found old string prices. Explanation?",
        optionsAr: [
          "$avg يقسم على الكل دائمًا",
          "الأسعار النصية صفر",
          "$avg يتجاهل غير الرقمي فلا يدخل المتوسط ولا المقام",
          "خطأ فرز",
        ],
        optionsEn: [
          "$avg always divides by all",
          "String prices are zero",
          "$avg ignores non-numerics in both sum and denominator",
          "A sorting bug",
        ],
        answer: 2,
        explanationAr: "نظافة الأنواع شرط صحة التجميع.",
        explanationEn:
          "Type cleanliness is a precondition for correct aggregation.",
      },
      {
        questionAr:
          "عدّ الطلبات المدفوعة والملغاة وإيراد المدفوعة في مرور واحد. الأداة؟",
        questionEn:
          "Counting paid and cancelled orders plus paid revenue in one pass. The tool?",
        optionsAr: [
          "ثلاثة خطوط ودمج يدوي",
          "find وعدّ في التطبيق",
          "distinct",
          "$group واحد بعدّادات $cond شرطية",
        ],
        optionsEn: [
          "Three pipelines merged manually",
          "find and count in the app",
          "distinct",
          "One $group with $cond conditional counters",
        ],
        answer: 3,
        explanationAr: "العدّادات الشرطية تجمع مؤشرات متعددة في تجميع واحد.",
        explanationEn:
          "Conditional counters gather multiple KPIs in one grouping.",
      },
    ],
  },
  {
    slug: "aggregation-lookup-facet-expressions",
    titleAr:
      "تجميع متقدم (Advanced Aggregation): ربط $lookup وواجهات $facet وتعابير التاريخ والنص",
    titleEn:
      "Advanced aggregation: $lookup joins, $facet, and date and text expressions",
    summaryAr:
      "حين تحتاج الربط فعلًا: $lookup بين المجموعات وشكله الفرعي بخط داخلي، و$facet لتقارير متعددة بمرور واحد، و$bucket و$bucketAuto لتوزيعات، وتعابير تاريخ ونص و$setWindowFields لترتيب ومجاميع جارية، و$merge و$out لحفظ النتائج، وتحسين الخط وقراءة خطته.",
    summaryEn:
      "When you truly need joins: $lookup between collections and its sub-pipeline form, $facet for multi-report single passes, $bucket and $bucketAuto for distributions, date and text expressions, $setWindowFields for ranking and running totals, $merge and $out to persist results, and pipeline optimization with plan reading.",
    duration: "60 دقيقة",
    source:
      "https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/",
    prerequisitesAr: [
      "الدرس السابق: مراحل التجميع الأساسية وتقارير المتجر.",
      "تعرف JOIN من SQL؛ هنا مقابله المستندي وكلفته.",
    ],
    prerequisitesEn: [
      "Previous lesson: core aggregation stages and store reports.",
      "You know JOIN from SQL; here is its document counterpart and cost.",
    ],
    objectivesAr: [
      "ربط مجموعتين بـ$lookup الأساسي والفرعي بشروط.",
      "تقارير متعددة بمرور واحد بـ$facet وتوزيعات بـ$bucket.",
      "تعابير تاريخ ونص لتقارير زمنية ومسميات نظيفة.",
      "ترتيب ومجاميع جارية بـ$setWindowFields.",
      "حفظ نتائج بـ$merge وتحسين خط بطيء بقراءة خطته.",
    ],
    objectivesEn: [
      "Join two collections with basic and sub-pipeline $lookup.",
      "Multi-report single passes with $facet and distributions with $bucket.",
      "Date and text expressions for time reports and clean labels.",
      "Ranking and running totals with $setWindowFields.",
      "Persist results with $merge and optimize a slow pipeline by reading its plan.",
    ],
    explanationAr: [
      "$lookup ربط أيسر (Left Outer Join): لكل مستند يبحث في مجموعة أخرى عن مطابقات ويضعها مصفوفة. شكله الأساسي بحقول محلية وأجنبية، وشكله الفرعي بخط داخلي وشروط let يتيح تصفية وفرزًا وحدًا داخل الربط نفسه. كلفته حقيقية: بحث لكل مستند، فيحتاج فهرسًا على حقل الربط الأجنبي، وتصميمًا مضمّنًا جيدًا يقلل الحاجة إليه أصلًا.",
      "$facet يشغّل خطوطًا فرعية متوازية على المدخلات نفسها ويعيد مستندًا واحدًا بواجهات متعددة: صفحة كتالوج تعرض منتجات وعدد كل فئة ومدى الأسعار بمرور واحد. و$bucket يوزع القيم على حدود تحددها، و$bucketAuto على عدد دلاء متوازنة — توزيع أسعار ورواتب بلا حساب يدوي.",
      "تعابير التاريخ: $year و$month و$dayOfMonth و$dateToString بتنسيق، و$dateDiff و$dateAdd لحسابات زمنية. بها تقارير إيراد شهري ومتوسط زمن توصيل. وتعابير النص $concat و$toUpper و$substrCP و$trim لمسميات نظيفة. تذكّر المنطقة الزمنية: تواريخ UTC وتقارير محلية تحتاج timezone صريحة وإلا انزاح الشهر عند الحدود.",
      "$setWindowFields يضيف حسابات نافذة فوق مجموعات مرتبة: ترتيب منتج داخل فئته بـ$rank، ومجموع جارٍ للإيراد اليومي، وفرق عن اليوم السابق. و$merge يحفظ مخرجات الخط في مجموعة بتحديث أو إدخال، لبناء تقارير مجمعة مسبقًا تُقرأ بسرعة وتُحدَّث دوريًا بدل تجميع ثقيل عند كل طلب.",
    ],
    explanationEn: [
      "$lookup is a left outer join: for each document it searches another collection for matches and places them in an array. Its basic form uses local and foreign fields; its sub-pipeline form with let variables allows filtering, sorting, and limiting inside the join itself. Its cost is real: a search per document, needing an index on the foreign join field—and good embedded design reduces the need for it in the first place.",
      "$facet runs parallel sub-pipelines over the same input and returns one document with multiple facets: a catalog page showing products, per-category counts, and price range in one pass. $bucket distributes values into boundaries you set, $bucketAuto into balanced buckets—price and salary distributions with no manual math.",
      "Date expressions: $year, $month, $dayOfMonth, $dateToString formatting, $dateDiff and $dateAdd for time math—monthly revenue and average delivery-time reports. Text expressions $concat, $toUpper, $substrCP, $trim for clean labels. Mind time zones: UTC dates with local reports need an explicit timezone or months shift at boundaries.",
      "$setWindowFields adds window computations over partitioned, sorted groups: a product's rank inside its category with $rank, running daily revenue totals, difference from the previous day. $merge persists pipeline output into a collection with update or insert, building pre-aggregated reports read fast and refreshed periodically instead of heavy aggregation per request.",
    ],
    sections: [
      {
        title: {
          ar: "طلبات مع بيانات عميل حديثة",
          en: "Orders with fresh customer data",
        },
        paragraphs: {
          ar: [
            "قائمة طلبات تحتاج هاتف العميل الحالي لا لقطة وقت الشراء: $lookup من orders إلى customers بمفتاح العميل، ثم $unwind للمصفوفة الناتجة أو $arrayElemAt لأول عنصر. فهرس على customers._id موجود افتراضيًا فيكون البحث سريعًا.",
            "إن صار هذا الربط في كل صفحة وكل طلب، فاسأل التصميم: هل حقل الهاتف مرجع ممتد يستحق النسخ مع سياسة تحديث؟ الربط المتكرر إشارة نمذجة.",
          ],
          en: [
            "An order list needs the customer's current phone, not the purchase-time snapshot: $lookup from orders to customers by customer key, then $unwind the resulting array or $arrayElemAt for its first element. The customers._id index exists by default, so lookups are fast.",
            "If this join appears on every page and request, question the design: is phone an extended-reference field worth copying with an update policy? A repeated join is a modeling signal.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $match: { status: "shipped" } },\n  { $lookup: { from: "customers",\n      localField: "customer.id", foreignField: "_id", as: "customerNow" } },\n  { $addFields: { phone: { $arrayElemAt: ["$customerNow.phone", 0] } } },\n  { $project: { orderNo: 1, total: 1, phone: 1, _id: 0 } }\n])',
          explanation: {
            ar: "ربط طلبات مشحونة بهاتف العميل الحالي.",
            en: "Joining shipped orders to the customer's current phone.",
          },
          expectedOutput: "orderNo, total, current phone per order",
        },
        table: {
          title: {
            ar: "قرار: ربط أم تضمين أم تقرير محفوظ؟",
            en: "Decision: join, embed, or saved report?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هاتف عميل حديث في قائمة طلبات",
                "$lookup مفهرس",
                "بيانات حية لا لقطة، وبحث بمفتاح",
              ],
              cellsEn: [
                "Current customer phone in order list",
                "Indexed $lookup",
                "Live data, not snapshot, key lookup",
              ],
            },
            {
              cellsAr: [
                "اسم عميل في فاتورة قديمة",
                "لقطة مضمّنة",
                "حقيقة تاريخية ثابتة",
              ],
              cellsEn: [
                "Customer name on an old invoice",
                "Embedded snapshot",
                "Fixed historical fact",
              ],
            },
            {
              cellsAr: [
                "لوحة إيراد شهري تُفتح كل دقيقة",
                "$merge تقرير مجمع",
                "حساب دوري وقراءة فورية",
              ],
              cellsEn: [
                "Monthly revenue dashboard opened every minute",
                "$merge pre-aggregated report",
                "Periodic compute, instant read",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: $lookup بلا فهرس أجنبي",
            en: "Warning: $lookup without a foreign index",
          },
          body: {
            ar: "ربط بحقل غير مفهرس في المجموعة الأخرى يعني مسحًا لكل مستند. افهرس حقل الربط دائمًا وقس بـexplain.",
            en: "Joining on an unindexed field in the other collection means a scan per document. Always index the join field and measure with explain.",
          },
        },
      },
      {
        title: {
          ar: "صفحة كتالوج بـ$facet وتوزيع أسعار",
          en: "Catalog page with $facet and price distribution",
        },
        paragraphs: {
          ar: [
            "واجهة كتالوج واحدة: أول عشرين منتجًا، وعدد كل فئة للمرشحات الجانبية، وتوزيع أسعار بدلاء. $facet يحسبها بمرور واحد على مجموعة مصفاة بدل ثلاثة استعلامات منفصلة.",
            "انتبه: واجهات $facet تعمل على مدخلات المرحلة نفسها، فصفِّ قبلها بما هو مشترك، واترك لكل واجهة فرزها وحدّها الخاص.",
          ],
          en: [
            "One catalog view: first twenty products, per-category counts for sidebar filters, and a price distribution in buckets. $facet computes them in one pass over the filtered set instead of three separate queries.",
            "Note: $facet sub-pipelines run over the stage's same input, so filter shared conditions before it, leaving each facet its own sort and limit.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.aggregate([\n  { $match: { stock: { $gt: 0 } } },\n  { $facet: {\n      items: [{ $sort: { price: 1 } }, { $limit: 20 },\n              { $project: { name: 1, price: 1, category: 1, _id: 0 } }],\n      byCategory: [{ $group: { _id: "$category", n: { $sum: 1 } } },\n                   { $sort: { n: -1 } }],\n      priceBuckets: [{ $bucket: { groupBy: "$price",\n        boundaries: [0, 100, 500, 1000, 2000], default: "2000+" } }]\n  } }\n])',
          explanation: {
            ar: "منتجات وفئات وتوزيع أسعار بمستند نتيجة واحد.",
            en: "Products, categories, and price distribution in one result document.",
          },
          expectedOutput:
            "{ items: [...], byCategory: [...], priceBuckets: [...] }",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: $facet للواجهات لا للتقارير العملاقة",
            en: "Tip: $facet for views, not giant reports",
          },
          body: {
            ar: "كل واجهة تحتفظ بنتيجتها في الذاكرة ضمن مستند واحد. واجهات ضخمة تعني مستند نتيجة عملاقًا؛ حدّد كل واجهة.",
            en: "Each facet holds its result in memory within one document. Huge facets mean a giant result document; bound every facet.",
          },
        },
      },
      {
        title: {
          ar: "إيراد شهري ومجموع جارٍ وحفظ تقرير",
          en: "Monthly revenue, running total, saved report",
        },
        paragraphs: {
          ar: [
            "جمّع إيراد الطلبات المدفوعة بشهر التاريخ بتنسيق صريح ومنطقة زمنية، ثم مجموع جارٍ بنافذة مرتبة بالشهر، واحفظ النتيجة بـ$merge في مجموعة تقارير تُقرأ فورًا من لوحة المتابعة.",
            "التقرير المحفوظ يحتاج لحظة تحديث موثقة وفحص اتساق، كأي قيمة محسوبة. جدوله دوريًا وراقب زمن آخر تحديث.",
          ],
          en: [
            "Group paid-order revenue by month with explicit format and timezone, then a running total via a month-sorted window, and persist with $merge into a reports collection read instantly by the dashboard.",
            "A saved report needs a documented refresh moment and consistency check, like any computed value. Schedule it periodically and monitor last-refresh time.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt",\n        timezone: "Africa/Cairo" } },\n      revenue: { $sum: "$total" }, orders: { $sum: 1 } } },\n  { $sort: { _id: 1 } },\n  { $setWindowFields: { sortBy: { _id: 1 }, output: {\n      runningRevenue: { $sum: "$revenue",\n        window: { documents: ["unbounded", "current"] } } } } },\n  { $merge: { into: "monthlyRevenue", on: "_id",\n      whenMatched: "replace", whenNotMatched: "insert" } }\n])',
          explanation: {
            ar: "إيراد شهري بمجموع جارٍ محفوظ تقريرًا جاهزًا للقراءة.",
            en: "Monthly revenue with running total saved as a ready-to-read report.",
          },
          expectedOutput: "monthlyRevenue collection updated",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المنطقة الزمنية في التقارير",
            en: "Note: timezone in reports",
          },
          body: {
            ar: "طلب عند منتصف ليل UTC قد ينتمي لشهر مختلف محليًا. حدّد timezone في كل تجميع زمني يقرأه بشر في بلد معين.",
            en: "An order at UTC midnight may belong to a different local month. Set timezone in every time grouping read by humans in a specific country.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: $lookup لكل شيء كـJOIN علائقي",
          en: "Mistake: $lookup for everything like relational JOINs",
        },
        body: {
          ar: "تصميم مستندي جيد يضمّن ما يُقرأ معًا؛ الربط الدائم إشارة إعادة نمذجة.",
          en: "Good document design embeds what is read together; constant joining signals remodeling.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع زمني بلا منطقة زمنية",
          en: "Mistake: time grouping without timezone",
        },
        body: {
          ar: "حدود شهر منزاحة وتقارير لا تطابق المحاسبة المحلية.",
          en: "Shifted month boundaries and reports mismatching local accounting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير $merge بلا لحظة تحديث",
          en: "Mistake: $merge report with no refresh moment",
        },
        body: {
          ar: "لوحة تعرض أرقامًا قديمة بثقة. اعرض زمن آخر تحديث وراقبه.",
          en: "A dashboard confidently showing stale numbers. Display and monitor last-refresh time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجات مع عدد مراجعاتها",
          en: "Exercise: products with review counts",
        },
        prompt: {
          ar: "اعرض كل منتج مع عدد مراجعاته من مجموعة reviews ومتوسط تقييمها، مرتبًا بالمتوسط، بمنتجات بلا مراجعات ظاهرة بعدد صفر.",
          en: "Show each product with its review count and average rating from reviews, sorted by average, with review-less products shown at zero.",
        },
        requirements: {
          ar: [
            "$lookup فرعي أو أساسي مع معالجة المصفوفة الفارغة.",
            "متوسط صفر أو null واضح لغير المراجَع.",
          ],
          en: [
            "Sub-pipeline or basic $lookup handling the empty array.",
            "Clear zero or null average for unreviewed products.",
          ],
        },
        hint: {
          ar: "شكل $lookup الفرعي بخط تجميع داخلي أنظف للحساب.",
          en: "The sub-pipeline $lookup form is cleaner for computation.",
        },
        solution: {
          language: "javascript",
          code: 'db.products.aggregate([\n  { $lookup: { from: "reviews", let: { sku: "$sku" },\n      pipeline: [\n        { $match: { $expr: { $eq: ["$sku", "$$sku"] } } },\n        { $group: { _id: null, n: { $sum: 1 }, avg: { $avg: "$rating" } } }\n      ], as: "stats" } },\n  { $addFields: {\n      reviewCount: { $ifNull: [{ $arrayElemAt: ["$stats.n", 0] }, 0] },\n      avgRating: { $arrayElemAt: ["$stats.avg", 0] } } },\n  { $project: { name: 1, reviewCount: 1, avgRating: 1, _id: 0 } },\n  { $sort: { avgRating: -1 } }\n])',
          explanation: {
            ar: "ربط فرعي يحسب إحصاء المراجعات داخل الربط نفسه.",
            en: "Sub-pipeline join computing review stats inside the join.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توزيع وترتيب",
          en: "Exercise: distribution and ranking",
        },
        prompt: {
          ar: "وزّع أسعار المنتجات على دلاء حدودها 0 و100 و500 و1000 وما فوق، ثم رتّب المنتجات داخل كل فئة بالسعر بـ$rank.",
          en: "Distribute product prices into buckets bounded 0, 100, 500, 1000, and above; then rank products within each category by price with $rank.",
        },
        requirements: {
          ar: [
            "$bucket بحدود صريحة وقيمة افتراضية.",
            "نافذة مقسمة بالفئة مرتبة بالسعر.",
          ],
          en: [
            "$bucket with explicit boundaries and default.",
            "Window partitioned by category, sorted by price.",
          ],
        },
        hint: {
          ar: "partitionBy للفئة وsortBy للسعر في $setWindowFields.",
          en: "partitionBy category and sortBy price in $setWindowFields.",
        },
        solution: {
          language: "javascript",
          code: 'db.products.aggregate([\n  { $bucket: { groupBy: "$price", boundaries: [0, 100, 500, 1000],\n      default: "1000+", output: { n: { $sum: 1 } } } }\n]);\ndb.products.aggregate([\n  { $setWindowFields: { partitionBy: "$category", sortBy: { price: -1 },\n      output: { rankInCategory: { $rank: {} } } } },\n  { $project: { name: 1, category: 1, price: 1, rankInCategory: 1, _id: 0 } }\n])',
          explanation: {
            ar: "توزيع أسعار وترتيب داخل الفئة بخطين واضحين.",
            en: "Price distribution and in-category ranking in two clear pipelines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "$lookup ربط أيسر مكلف يحتاج فهرسًا أجنبيًا وتصميمًا يقلله.",
      "$facet تقارير متوازية بمرور واحد، بحدود لكل واجهة.",
      "التجميع الزمني بمنطقة زمنية صريحة دائمًا.",
      "$setWindowFields ترتيب ومجاميع جارية فوق مجموعات مرتبة.",
      "$merge تقارير مجمعة مسبقًا بلحظة تحديث موثقة.",
    ],
    takeawaysEn: [
      "$lookup is a costly left join needing a foreign index and design that minimizes it.",
      "$facet is parallel reports in one pass, bounded per facet.",
      "Time grouping always with an explicit timezone.",
      "$setWindowFields ranks and running-totals over sorted partitions.",
      "$merge pre-aggregated reports with a documented refresh moment.",
    ],
    glossary: [
      {
        term: "$lookup",
        definition: {
          ar: "ربط أيسر بين مجموعتين بنتيجة مصفوفة.",
          en: "Left outer join between collections, array result.",
        },
      },
      {
        term: "$facet",
        definition: {
          ar: "واجهات خطوط فرعية متوازية على مدخلات واحدة.",
          en: "Parallel sub-pipelines over one input.",
        },
      },
      {
        term: "$bucket",
        definition: {
          ar: "توزيع قيم على دلاء بحدود محددة.",
          en: "Distributing values into bounded buckets.",
        },
      },
      {
        term: "Window function",
        definition: {
          ar: "دالة نافذة: حساب فوق مجموعة مرتبة كترتيب ومجموع جارٍ.",
          en: "Computation over a sorted partition like rank and running total.",
        },
      },
      {
        term: "$merge",
        definition: {
          ar: "حفظ مخرجات خط في مجموعة بتحديث أو إدخال.",
          en: "Persisting pipeline output into a collection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: monthly revenue report\ndb.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt",\n        timezone: "Africa/Cairo" } }, revenue: { $sum: "$total" } } },\n  { $sort: { _id: 1 } }\n])',
    quiz: [
      {
        questionAr:
          "قائمة طلبات تربط هاتف العميل بـ$lookup على حقل غير مفهرس وبطيئة جدًا. السبب؟",
        questionEn:
          "An order list joins customer phone via $lookup on an unindexed field and is very slow. Why?",
        optionsAr: [
          "$lookup ممنوع",
          "بحث مسحي لكل مستند طلب في المجموعة الأخرى",
          "الذاكرة صغيرة",
          "$match ناقص",
        ],
        optionsEn: [
          "$lookup is forbidden",
          "A scanning search per order document in the other collection",
          "Memory is small",
          "Missing $match",
        ],
        answer: 1,
        explanationAr:
          "الربط يحتاج فهرسًا على حقل الربط الأجنبي وإلا مسح لكل مستند.",
        explanationEn:
          "Joins need an index on the foreign join field or scan per document.",
      },
      {
        questionAr:
          "صفحة كتالوج تحتاج منتجات وأعداد فئات وتوزيع أسعار بمرور واحد. الأداة؟",
        questionEn:
          "A catalog page needs products, category counts, and price distribution in one pass. The tool?",
        optionsAr: [
          "ثلاث مجموعات جديدة",
          "$unwind",
          "$facet بواجهات متوازية محدودة",
          "deleteMany",
        ],
        optionsEn: [
          "Three new collections",
          "$unwind",
          "$facet with bounded parallel sub-pipelines",
          "deleteMany",
        ],
        answer: 2,
        explanationAr: "$facet مصمم لواجهات متعددة على مدخلات واحدة.",
        explanationEn: "$facet is designed for multiple views over one input.",
      },
      {
        questionAr:
          "إيراد شهري لا يطابق المحاسبة عند حدود الشهر. المشتبه الأول؟",
        questionEn:
          "Monthly revenue mismatches accounting at month boundaries. First suspect?",
        optionsAr: [
          "$sum خاطئ",
          "الفهرس",
          "الفرز",
          "غياب timezone في التجميع الزمني",
        ],
        optionsEn: [
          "Wrong $sum",
          "The index",
          "Sorting",
          "Missing timezone in time grouping",
        ],
        answer: 3,
        explanationAr: "UTC مقابل المحلي يزيح طلبات حدود الشهر.",
        explanationEn: "UTC versus local shifts month-boundary orders.",
      },
      {
        questionAr:
          "لوحة إيراد تُفتح كل دقيقة وتجميعها ثقيل على ملايين الطلبات. الحل المهني؟",
        questionEn:
          "A revenue dashboard opened every minute with heavy aggregation over millions of orders. Professional fix?",
        optionsAr: [
          "تقرير مجمع مسبقًا بـ$merge يحدَّث دوريًا بلحظة تحديث معروضة",
          "تجميع أسرع بلا فهارس",
          "حذف الطلبات القديمة",
          "limit أصغر فقط",
        ],
        optionsEn: [
          "Pre-aggregated $merge report refreshed periodically with displayed refresh time",
          "Faster aggregation without indexes",
          "Delete old orders",
          "Only a smaller limit",
        ],
        answer: 0,
        explanationAr: "احسب دوريًا واقرأ فورًا بدل حساب ثقيل عند كل طلب.",
        explanationEn:
          "Compute periodically and read instantly instead of heavy compute per request.",
      },
    ],
  },
  {
    slug: "indexes-explain-esr",
    titleAr:
      "الفهارس والأداء (Indexes & Performance): مركّبة وقاعدة ESR وخطط explain",
    titleEn:
      "Indexes and performance: compound indexes, the ESR rule, and explain plans",
    summaryAr:
      "الفهرس هيكل B-tree يجعل البحث قفزًا لا مسحًا، وثمنه كتابة ومساحة. فهارس مفردة ومركّبة، وقاعدة ESR لترتيب الحقول (مساواة ثم فرز ثم مدى)، وقراءة explain: مسح مجموعة مقابل مسح فهرس، ومفاتيح مفحوصة مقابل مستندات عائدة، واستعلام مغطى، وقياس قبل وبعد بصدق.",
    summaryEn:
      "An index is a B-tree structure turning search into a jump, not a scan, paid for in writes and space. Single and compound indexes, the ESR rule for field order (Equality, Sort, Range), reading explain—collection scan versus index scan, keys examined versus documents returned, covered queries, and honest before-and-after measurement.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/indexes/",
    prerequisitesAr: [
      "الدروس السابقة: استعلامات وتجميع على بيانات متنامية.",
      "تعرف فهارس SQL وEXPLAIN؛ هنا المقابل المستندي.",
    ],
    prerequisitesEn: [
      "Previous lessons: queries and aggregation over growing data.",
      "You know SQL indexes and EXPLAIN; here is the document counterpart.",
    ],
    objectivesAr: [
      "شرح عمل فهرس B-tree وثمنه كتابة ومساحة.",
      "بناء فهرس مركّب بقاعدة ESR لاستعلام حقيقي.",
      "قراءة explain وتمييز COLLSCAN عن IXSCAN ونسب الفحص.",
      "تحقيق استعلام مغطى بإسقاط وفهرس مناسبين.",
      "قياس أثر فهرس قبل وبعد وإزالة فهارس زائدة.",
    ],
    objectivesEn: [
      "Explain B-tree index operation and its write and space cost.",
      "Build a compound index with the ESR rule for a real query.",
      "Read explain, distinguish COLLSCAN from IXSCAN, and examination ratios.",
      "Achieve a covered query with matching projection and index.",
      "Measure index impact before and after and remove redundant indexes.",
    ],
    explanationAr: [
      "الفهرس (Index) هيكل B-tree مرتب بمفاتيح الحقول يشير لمستنداتها: بحث بقيمة يقفز لوغاريتميًا بدل مسح كل مستند. _id مفهرس افتراضيًا وحده. كل فهرس إضافي يسرّع قراءات تستخدمه ويبطئ كل كتابة تحدّثه ويستهلك مساحة وذاكرة. فهرس لا يستخدمه استعلام دين صافٍ: قس الاستخدام وأزل الزائد.",
      "الفهرس المركّب (Compound Index) على حقول متعددة بترتيب يهم: فهرس (category, price) يخدم تصفية فئة وفرز سعر، ولا يخدم تصفية سعر وحده بكفاءة لأنه مرتب بالفئة أولًا كبنية دليل هاتف بالاسم ثم المدينة. قاعدة ESR ترتب الحقول: مساواة (Equality) أولًا، ثم فرز (Sort)، ثم مدى (Range) أخيرًا — بهذا يستخدم الاستعلام الفهرس للتصفية والفرز معًا بلا فرز ذاكرة.",
      "explain يكشف الخطة: COLLSCAN مسح مجموعة كامل، وIXSCAN مسح فهرس، وFETCH جلب مستندات، وSORT فرز ذاكرة. أرقام executionStats الحاسمة: totalKeysExamined مفاتيح فُحصت، وtotalDocsExamined مستندات فُحصت، وnReturned عائدة. النسبة المثالية قريبة من 1: فحصت بقدر ما أعدت. فحصت مئة ألف لتعود بعشرة يعني فهرسًا غائبًا أو مرشحًا غير انتقائي.",
      "الاستعلام المغطى (Covered Query) يُجاب من الفهرس وحده دون جلب مستندات: كل حقول المرشح والإسقاط داخل الفهرس، وtotalDocsExamined صفر. قائمة منتجات بالاسم والسعر وفهرس (category, price, name) مثال. وانتقائية (Selectivity) الحقل تحدد قيمة فهرسه: فهرس على حقل بقيمتين كـstatus وحده ضعيف، لكنه داخل مركّب بعد مساواة انتقائية يصبح مفيدًا.",
    ],
    explanationEn: [
      "An index is a B-tree structure sorted by field keys pointing to documents: searching a value jumps logarithmically instead of scanning every document. Only _id is indexed by default. Every extra index speeds reads that use it, slows every write that updates it, and consumes space and memory. An index no query uses is pure debt: measure usage and remove redundancy.",
      "A compound index spans multiple fields in an order that matters: (category, price) serves category filtering with price sorting, but not price-only filtering efficiently, being sorted by category first like a phone book by name then city. The ESR rule orders fields: Equality first, then Sort, then Range last—so the query uses the index for filtering and sorting together with no in-memory sort.",
      "explain reveals the plan: COLLSCAN full collection scan, IXSCAN index scan, FETCH document fetching, SORT in-memory sort. The decisive executionStats numbers: totalKeysExamined, totalDocsExamined, nReturned. The ideal ratio is near 1: examined about as many as returned. Examining a hundred thousand to return ten means a missing index or unselective filter.",
      "A covered query is answered from the index alone without fetching documents: all filter and projection fields live in the index, totalDocsExamined is zero. A product list by name and price with a (category, price, name) index is an example. Field selectivity decides index value: an index on a two-value field like status alone is weak, but inside a compound after selective equality it becomes useful.",
    ],
    sections: [
      {
        title: {
          ar: "قبل وبعد: قياس صادق",
          en: "Before and after: honest measurement",
        },
        paragraphs: {
          ar: [
            "استعلام منتجات فئة بسعر وفرز على مجموعة كبيرة بلا فهرس: explain يظهر COLLSCAN وفحصًا كاملًا. أنشئ فهرسًا مركّبًا بقاعدة ESR وأعد القياس: IXSCAN وفحص بقدر النتائج وزمن أقل بمراحل.",
            "قس دائمًا على حجم بيانات واقعي أو قريب منه؛ مجموعة تجريبية بعشرة مستندات تخفي كل مشاكل الأداء وتكذب عليك بابتسامة.",
          ],
          en: [
            "A category-and-price sorted query on a large collection without an index: explain shows COLLSCAN and full examination. Create an ESR compound index and re-measure: IXSCAN, examination near result size, and time down by orders of magnitude.",
            "Always measure on realistic data volume; a ten-document test collection hides every performance problem and lies with a smile.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.find({ category: "laptops", price: { $lt: 1500 } })\n  .sort({ price: 1 }).explain("executionStats")\n// COLLSCAN, totalDocsExamined = collection size\n\ndb.products.createIndex({ category: 1, price: 1 })\n// ESR: equality category, then price serves sort + range\n// Re-run explain: IXSCAN, docsExamined ~= nReturned',
          explanation: {
            ar: "قياس خطة قبل الفهرس وبعده بالأرقام لا بالانطباع.",
            en: "Measuring the plan before and after the index by numbers, not impressions.",
          },
          expectedOutput: "COLLSCAN -> IXSCAN, examined drops to ~returned",
        },
        table: {
          title: {
            ar: "قرار: ترتيب حقول الفهرس المركّب؟",
            en: "Decision: compound index field order?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فئة مساواة وفرز سعر",
                "(category, price)",
                "مساواة ثم فرز/مدى ESR",
              ],
              cellsEn: [
                "Category equality, price sort",
                "(category, price)",
                "Equality then sort/range, ESR",
              ],
            },
            {
              cellsAr: [
                "حالة مساواة وتاريخ مدى وفرز تاريخ",
                "(status, createdAt)",
                "مساواة ثم فرز ومدى بالحقل نفسه",
              ],
              cellsEn: [
                "Status equality, date range and sort",
                "(status, createdAt)",
                "Equality, then sort/range on same field",
              ],
            },
            {
              cellsAr: [
                "سعر وحده بلا فئة",
                "فهرس price منفصل إن كان الاستعلام متكررًا",
                "بادئة المركّب لا تخدم سعرًا وحده",
              ],
              cellsEn: [
                "Price alone, no category",
                "Separate price index if frequent",
                "Compound prefix cannot serve price alone",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ESR في كل فهرس مركّب",
            en: "Tip: ESR in every compound index",
          },
          body: {
            ar: "قبل createIndex اكتب الاستعلام المستهدف ووسم كل حقل: مساواة أم فرز أم مدى، ثم رتبها بهذا التسلسل.",
            en: "Before createIndex write the target query and tag each field: equality, sort, or range—then order them in that sequence.",
          },
        },
      },
      {
        title: {
          ar: "استعلام مغطى لقائمة منتجات",
          en: "Covered query for a product list",
        },
        paragraphs: {
          ar: [
            "قائمة تعرض الاسم والسعر لفئة مرتبة بالسعر: فهرس (category, price, name) وإسقاط الاسم والسعر دون _id يجعل الإجابة من الفهرس وحده. تحقق بـexplain: totalDocsExamined صفر.",
            "إضافة حقل واحد خارج الفهرس للإسقاط تكسر التغطية وتعيد جلب المستندات. التغطية قرار مشترك بين الفهرس والإسقاط معًا.",
          ],
          en: [
            "A list showing name and price for a category sorted by price: a (category, price, name) index with name-and-price projection without _id answers from the index alone. Verify with explain: totalDocsExamined zero.",
            "Adding one projected field outside the index breaks coverage and restores document fetching. Coverage is a joint decision of index and projection together.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.createIndex({ category: 1, price: 1, name: 1 })\ndb.products.find(\n  { category: "laptops" },\n  { name: 1, price: 1, _id: 0 }\n).sort({ price: 1 }).explain("executionStats")\n// totalDocsExamined: 0  -> covered query',
          explanation: {
            ar: "إسقاط داخل الفهرس يعني صفر جلب مستندات.",
            en: "Projection inside the index means zero document fetches.",
          },
          expectedOutput: "totalDocsExamined: 0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: _id يكسر التغطية",
            en: "Note: _id breaks coverage",
          },
          body: {
            ar: "الإسقاط الافتراضي يشمل _id؛ إن لم يكن في الفهرس المركّب فاستبعده صراحة بـ_id: 0 لتحقيق التغطية.",
            en: "Projection includes _id by default; if it is not in the compound index, exclude it explicitly with _id: 0 for coverage.",
          },
        },
      },
      {
        title: {
          ar: "فهارس زائدة وقياس الاستخدام",
          en: "Redundant indexes and usage measurement",
        },
        paragraphs: {
          ar: [
            "فهرس (category) مفرد زائد بوجود (category, price) لأن المركّب يخدم بادئته. و$indexStats يعرض استخدام كل فهرس منذ الإقلاع: فهرس بصفر استخدام على خادم مشغول مرشح إزالة بعد مراقبة دورة عمل كاملة.",
            "إزالة فهرس عملية خفيفة لكنها قرار: وثّق سبب الإزالة وراقب الاستعلامات بعدها، فاستعلام شهري نادر قد لا يظهر في أسبوع مراقبة.",
          ],
          en: [
            "A single (category) index is redundant beside (category, price) because the compound serves its prefix. $indexStats shows each index's usage since startup: a zero-use index on a busy server is a removal candidate after observing a full business cycle.",
            "Dropping an index is light but a decision: document the reason and watch queries after, since a rare monthly query may not appear in a week of observation.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.aggregate([{ $indexStats: {} }])\n  .forEach(i => print(i.name, "uses:", i.accesses.ops));\ndb.products.getIndexes().forEach(i => printjson(i.key));',
          explanation: {
            ar: "استخدام كل فهرس وبنيته قبل قرار إزالة أو إضافة.",
            en: "Each index's usage and structure before a drop-or-add decision.",
          },
          expectedOutput: "index names with use counts",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فهرس لكل حقل",
            en: "Warning: an index for every field",
          },
          body: {
            ar: "عشرون فهرسًا تعني كل كتابة تحدّث عشرين بنية. افهرس لاستعلامات حقيقية مقاسة، لا احتياطًا لكل احتمال.",
            en: "Twenty indexes mean every write updates twenty structures. Index for measured real queries, not just in case.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرس بترتيب حقول عشوائي",
          en: "Mistake: compound index in random field order",
        },
        body: {
          ar: "(price, category) لا يخدم تصفية فئة وفرز سعر بكفاءة. ESR ليست زخرفة.",
          en: "(price, category) poorly serves category filter with price sort. ESR is not decoration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس أداء على بيانات لعبة",
          en: "Mistake: measuring performance on toy data",
        },
        body: {
          ar: "عشرة مستندات كلها سريعة. ولّد حجمًا واقعيًا أو قس على نسخة إنتاج.",
          en: "Ten documents are all fast. Generate realistic volume or measure on a production copy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرس حقل قليل القيم وحده",
          en: "Mistake: indexing a low-cardinality field alone",
        },
        body: {
          ar: "status بقيمتين يعيد نصف المجموعة؛ فائدته داخل مركّب انتقائي فقط.",
          en: "Two-value status returns half the collection; useful only inside a selective compound.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فهرس لطلبات عميل",
          en: "Exercise: index for customer orders",
        },
        prompt: {
          ar: "استعلام: طلبات عميل محدد بحالة مدفوعة مرتبة بالأحدث. صمم الفهرس المركّب بقاعدة ESR وبرر ترتيب كل حقل.",
          en: "Query: a specific customer's paid orders sorted newest first. Design the compound index by ESR and justify each field's position.",
        },
        requirements: {
          ar: [
            "وسم كل حقل مساواة أو فرز أو مدى.",
            "اتجاه فرز التاريخ في الفهرس.",
          ],
          en: [
            "Tag each field equality, sort, or range.",
            "Date sort direction in the index.",
          ],
        },
        hint: {
          ar: "مساواتان أولًا ثم حقل الفرز أخيرًا.",
          en: "Two equalities first, then the sort field last.",
        },
        solution: {
          language: "javascript",
          code: '// customer.id = equality, status = equality, createdAt = sort\ndb.orders.createIndex({ "customer.id": 1, status: 1, createdAt: -1 })\ndb.orders.find({ "customer.id": ObjectId("..."), status: "paid" })\n  .sort({ createdAt: -1 }).limit(20).explain("executionStats")',
          explanation: {
            ar: "مساواة ثم فرز: الفهرس يصفي ويرتب بلا فرز ذاكرة.",
            en: "Equality then sort: the index filters and orders with no memory sort.",
          },
        },
      },
      {
        title: { ar: "تمرين: تشخيص خطة", en: "Exercise: diagnose a plan" },
        prompt: {
          ar: "explain أظهر COLLSCAN وtotalDocsExamined يساوي 800000 وnReturned يساوي 12 لاستعلام sku وحالة. شخّص واقترح إصلاحًا وقياس تحقق.",
          en: "explain shows COLLSCAN, totalDocsExamined 800000, nReturned 12 for an sku-and-status query. Diagnose, propose a fix, and a verification measurement.",
        },
        requirements: {
          ar: [
            "تسمية المشكلة بنسبة الفحص إلى العودة.",
            "فهرس مقترح وفحص explain بعده.",
          ],
          en: [
            "Name the problem by examined-to-returned ratio.",
            "Proposed index and post-fix explain check.",
          ],
        },
        hint: {
          ar: "فحص 800 ألف لعودة 12 يعني غياب فهرس على مفتاح انتقائي.",
          en: "Examining 800k to return 12 means no index on a selective key.",
        },
        solution: {
          language: "javascript",
          code: "// Diagnosis: full scan; ratio ~66666:1. sku is highly selective.\ndb.products.createIndex({ sku: 1 }, { unique: true })\n// Verify: IXSCAN and totalDocsExamined ~= nReturned (<= 12)",
          explanation: {
            ar: "فهرس فريد على sku يحوّل المسح لقفزة مباشرة.",
            en: "A unique sku index turns the scan into a direct jump.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفهرس B-tree يسرّع قراءة ويكلف كتابة ومساحة.",
      "ESR: مساواة ثم فرز ثم مدى في الفهرس المركّب.",
      "explain بالأرقام: مفحوص مقابل عائد قريب من واحد.",
      "الاستعلام المغطى يُجاب من الفهرس وحده بصفر جلب.",
      "قس الاستخدام وأزل الزائد، وقس على حجم واقعي.",
    ],
    takeawaysEn: [
      "A B-tree index speeds reads and costs writes and space.",
      "ESR: equality, then sort, then range in compound indexes.",
      "explain by numbers: examined versus returned near one.",
      "A covered query answers from the index alone, zero fetches.",
      "Measure usage, drop redundancy, measure at realistic volume.",
    ],
    glossary: [
      {
        term: "Index",
        definition: {
          ar: "فهرس: بنية B-tree مرتبة تقفز للمستندات بدل مسحها.",
          en: "A sorted B-tree structure jumping to documents instead of scanning.",
        },
      },
      {
        term: "Compound index",
        definition: {
          ar: "فهرس مركّب: حقول متعددة بترتيب يحدد ما يخدمه.",
          en: "Multiple fields whose order decides what it serves.",
        },
      },
      {
        term: "ESR rule",
        definition: {
          ar: "قاعدة ترتيب: مساواة ثم فرز ثم مدى.",
          en: "Ordering rule: equality, sort, range.",
        },
      },
      {
        term: "Covered query",
        definition: {
          ar: "استعلام مغطى: يُجاب من الفهرس دون جلب مستندات.",
          en: "Answered from the index without fetching documents.",
        },
      },
      {
        term: "Selectivity",
        definition: {
          ar: "انتقائية: قدرة شرط على تقليص النتائج بشدة.",
          en: "A condition's power to shrink results sharply.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: ESR compound index\ndb.products.createIndex({ category: 1, price: 1 })\ndb.products.find({ category: "laptops", price: { $lt: 1500 } })\n  .sort({ price: 1 }).explain("executionStats")',
    quiz: [
      {
        questionAr:
          "استعلام فئة مساواة وفرز سعر ومدى سعر. ترتيب الفهرس المركّب الصحيح؟",
        questionEn:
          "Query with category equality, price sort, and price range. Correct compound order?",
        optionsAr: [
          "(price, category)",
          "(category, price) بقاعدة ESR",
          "فهرسان منفصلان دائمًا أفضل",
          "لا فهرس",
        ],
        optionsEn: [
          "(price, category)",
          "(category, price) by ESR",
          "Two separate indexes always better",
          "No index",
        ],
        answer: 1,
        explanationAr: "المساواة أولًا ثم حقل الفرز والمدى.",
        explanationEn: "Equality first, then the sort-and-range field.",
      },
      {
        questionAr: "explain: فحص 500 ألف مستند وعاد 20. التشخيص؟",
        questionEn: "explain: examined 500k documents, returned 20. Diagnosis?",
        optionsAr: [
          "أداء ممتاز",
          "استعلام مغطى",
          "غياب فهرس مناسب أو مرشح غير انتقائي؛ نسبة فحص كارثية",
          "ذاكرة زائدة",
        ],
        optionsEn: [
          "Excellent performance",
          "Covered query",
          "Missing suitable index or unselective filter; catastrophic examination ratio",
          "Excess memory",
        ],
        answer: 2,
        explanationAr: "النسبة المثالية مفحوص إلى عائد قريبة من واحد.",
        explanationEn: "The ideal examined-to-returned ratio is near one.",
      },
      {
        questionAr: "قائمة اسم وسعر لفئة تريدها مغطاة. الشرط الحاسم؟",
        questionEn:
          "You want a name-and-price category list covered. The decisive condition?",
        optionsAr: [
          "limit صغير",
          "فرز تصاعدي",
          "حذف _id من القاعدة",
          "كل حقول المرشح والإسقاط داخل الفهرس واستبعاد _id",
        ],
        optionsEn: [
          "Small limit",
          "Ascending sort",
          "Delete _id from the database",
          "All filter and projection fields inside the index, _id excluded",
        ],
        answer: 3,
        explanationAr: "التغطية قرار فهرس وإسقاط مشترك يتحقق بصفر جلب.",
        explanationEn:
          "Coverage is a joint index-projection decision verified by zero fetches.",
      },
      {
        questionAr:
          "عشرون فهرسًا على مجموعة كتابة كثيفة وبطء إدخال. السبب الأرجح؟",
        questionEn:
          "Twenty indexes on a write-heavy collection with slow inserts. Likely cause?",
        optionsAr: [
          "كل كتابة تحدّث كل الفهارس؛ أزل غير المستخدم بمقياس $indexStats",
          "الفهارس تبطئ القراءة",
          "المجموعة صغيرة",
          "_id مكرر",
        ],
        optionsEn: [
          "Every write updates every index; drop unused ones via $indexStats",
          "Indexes slow reads",
          "Collection too small",
          "Duplicate _id",
        ],
        answer: 0,
        explanationAr: "الفهرس دين كتابة؛ يُبقى المستخدم المقاس فقط.",
        explanationEn: "An index is write debt; keep only measured-used ones.",
      },
    ],
  },
];
