import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "query-operators-arrays-null",
    titleAr:
      "عوامل الاستعلام العميقة (Query Operators): مصفوفات و$elemMatch وغياب الحقول وNULL",
    titleEn:
      "Deep query operators: arrays, $elemMatch, missing fields, and NULL",
    summaryAr:
      "ما بعد المرشحات الأساسية: الاستعلام داخل المستندات المتداخلة بنقطة الترميز، ومطابقة المصفوفات و$elemMatch و$all و$size، وعوامل الوجود والنوع والتعبير النمطي، والفرق الدقيق بين حقل غائب وقيمة null، و$expr لمقارنة حقلين، وأخطاء صامتة تجعل استعلامك يعيد لا شيء دون خطأ.",
    summaryEn:
      "Beyond basic filters: querying nested documents with dot notation, matching arrays with $elemMatch, $all, and $size, existence, type, and regex operators, the precise difference between a missing field and a null value, $expr for comparing two fields, and silent mistakes that make your query return nothing without an error.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/reference/operator/query/",
    prerequisitesAr: [
      "الدروس السابقة: مرشحات أساسية وتعديلات ذرية.",
      "منتجات بمواصفات متداخلة ووسوم وطلبات ببنود مصفوفة.",
    ],
    prerequisitesEn: [
      "Previous lessons: basic filters and atomic updates.",
      "Products with nested specs and tags, orders with line arrays.",
    ],
    objectivesAr: [
      "الاستعلام في حقول متداخلة بترميز النقطة والتمييز عن مطابقة مستند كامل.",
      "مطابقة المصفوفات: عنصر وكل العناصر و$elemMatch و$size.",
      "استخدام $exists و$type و$regex بوعي بالأداء.",
      "التمييز بين الغائب وnull في المطابقة والفرز.",
      "مقارنة حقلين بـ$expr وتشخيص استعلام يعيد لا شيء.",
    ],
    objectivesEn: [
      "Query nested fields with dot notation versus matching a whole subdocument.",
      "Match arrays: any element, all elements, $elemMatch, and $size.",
      "Use $exists, $type, and $regex with performance awareness.",
      "Distinguish missing from null in matching and sorting.",
      "Compare two fields with $expr and diagnose a query returning nothing.",
    ],
    explanationAr: [
      'ترميز النقطة (Dot Notation) يصل لحقل متداخل: { "specs.ramGB": { $gte: 16 } }. أما مطابقة المستند الفرعي كاملًا { specs: { cpu: "...", ramGB: 16 } } فتتطلب تطابقًا تامًا بالحقول والترتيب، فتكسرها إضافة حقل واحد. القاعدة: اسأل عن حقول محددة بالنقطة دائمًا تقريبًا، ولا تطابق مستندًا فرعيًا كاملًا إلا قصدًا.',
      'المصفوفة في المرشح تعني «أي عنصر»: { tags: "sale" } يطابق منتجًا يحمل الوسم بين وسومه. و$all يعني كل القيم موجودة، و$size طول محدد، و$elemMatch يعني عنصرًا واحدًا يحقق كل الشروط معًا — الفرق حاسم مع مصفوفة بنود طلب: بند بسعر عالٍ وكمية كبيرة في البند نفسه، لا بندين مختلفين يحقق كل منهما شرطًا.',
      "$exists يسأل عن حضور الحقل، و$type عن نوع BSON، و$regex عن نمط نصي. التعبير النمطي المثبّت بالبداية ^ يستطيع استخدام فهرس، أما البحث في المنتصف فيمسح غالبًا. وللبحث النصي الحقيقي توجد فهارس نصية وAtlas Search في درس لاحق؛ $regex أداة أنماط لا محرك بحث.",
      'الغائب ليس null: مرشح { discount: null } يطابق من قيمته null ومن لا حقل له أصلًا، بينما { discount: { $type: "null" } } يطابق null الصريح فقط، و{ discount: { $exists: false } } الغائب فقط. هذا الخلط مصدر تقارير خاطئة صامتة. و$expr يفتح مقارنة حقلين في المستند نفسه: منتجات مخزونها أقل من حد إعادة الطلب.',
    ],
    explanationEn: [
      'Dot notation reaches a nested field: { "specs.ramGB": { $gte: 16 } }. Matching a whole subdocument { specs: { cpu: "...", ramGB: 16 } } demands exact fields and order, broken by one added field. The rule: ask about specific fields with dots almost always; match a whole subdocument only deliberately.',
      "An array in a filter means 'any element': { tags: \"sale\" } matches a product carrying that tag among its tags. $all means every value present, $size an exact length, and $elemMatch means one element satisfying all conditions together—a crucial difference with order lines: a line both expensive and high-quantity in the same line, not two different lines each meeting one condition.",
      "$exists asks about field presence, $type about BSON type, $regex about a text pattern. A start-anchored regex ^ can use an index; searching mid-string usually scans. For real text search there are text indexes and Atlas Search in a later lesson; $regex is a pattern tool, not a search engine.",
      'Missing is not null: { discount: null } matches both explicit null and no field at all, while { discount: { $type: "null" } } matches only explicit null, and { discount: { $exists: false } } only missing. This confusion silently corrupts reports. And $expr enables comparing two fields in the same document: products whose stock is below their reorder threshold.',
    ],
    sections: [
      {
        title: {
          ar: "بنود طلب بـ$elemMatch",
          en: "Order lines with $elemMatch",
        },
        paragraphs: {
          ar: [
            "طلبات فيها بند واحد سعره فوق 500 وكميته 2 أو أكثر: $elemMatch يجمع الشرطين على البند نفسه. بلا $elemMatch قد يطابق طلب فيه بند غالٍ بكمية 1 وبند رخيص بكمية 5 — نتيجة خاطئة بصمت.",
            "هذا أشهر خطأ استعلام مصفوفات في MongoDB، ويظهر في التقارير والفواتير. كلما تعددت الشروط على عناصر مصفوفة مستندات، اسأل: على العنصر نفسه أم أي عناصر؟",
          ],
          en: [
            "Orders with a single line priced over 500 and quantity at least 2: $elemMatch binds both conditions to the same line. Without it, an order with an expensive quantity-1 line and a cheap quantity-5 line matches—silently wrong.",
            "This is the most famous array-query mistake in MongoDB, surfacing in reports and invoices. Whenever conditions multiply over document-array elements, ask: same element or any elements?",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "db.orders.find({\n  items: { $elemMatch: { price: { $gt: 500 }, qty: { $gte: 2 } } }\n}, { _id: 0, orderNo: 1, items: 1 })",
          explanation: {
            ar: "شرطان على البند نفسه لا على بندين مختلفين.",
            en: "Two conditions on the same line, not on two different lines.",
          },
          expectedOutput: "orders with one expensive, multi-unit line",
        },
        table: {
          title: {
            ar: "قرار: أي مطابقة مصفوفة؟",
            en: "Decision: which array match?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "يحمل وسمًا واحدًا",
                '{ tags: "sale" }',
                "أي عنصر يساوي القيمة",
              ],
              cellsEn: [
                "Carries one tag",
                '{ tags: "sale" }',
                "Any element equals the value",
              ],
            },
            {
              cellsAr: ["يحمل وسمين معًا", "$all", "كل القيم موجودة بأي ترتيب"],
              cellsEn: [
                "Carries two tags together",
                "$all",
                "All values present, any order",
              ],
            },
            {
              cellsAr: [
                "بند واحد بشرطين",
                "$elemMatch",
                "الشرطان على العنصر نفسه",
              ],
              cellsEn: [
                "One line meeting two conditions",
                "$elemMatch",
                "Both conditions on the same element",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شروط مصفوفة بلا $elemMatch",
            en: "Warning: array conditions without $elemMatch",
          },
          body: {
            ar: '{"items.price": {$gt:500}, "items.qty": {$gte:2}} يطابق عناصر مختلفة. النتيجة تبدو معقولة وهي خاطئة — أخطر أنواع الأخطاء.',
            en: '{"items.price": {$gt:500}, "items.qty": {$gte:2}} matches different elements. The result looks plausible and is wrong—the most dangerous kind of bug.',
          },
        },
      },
      {
        title: {
          ar: "الغائب وnull والوجود",
          en: "Missing, null, and existence",
        },
        paragraphs: {
          ar: [
            "منتجات بلا حقل خصم أصلًا مقابل خصم null صريح مقابل خصم صفر: ثلاث حالات عمل مختلفة قد تعني «غير محدد» و«لا خصم» و«خصم منتهٍ». وحّد المعنى في تصميمك: احذف الحقل أو ضع صفرًا، ولا تخلط.",
            "لتدقيق البيانات القائمة: عدّ كل حالة بـ$exists و$type قبل كتابة تقارير تعتمد عليها.",
          ],
          en: [
            "Products with no discount field versus explicit null discount versus zero discount: three different business states possibly meaning 'unset', 'no discount', and 'expired discount'. Unify meaning in your design: omit the field or use zero, never mix.",
            "To audit existing data: count each state with $exists and $type before writing reports that depend on it.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'print("missing", db.products.countDocuments({ discount: { $exists: false } }));\nprint("null",    db.products.countDocuments({ discount: { $type: "null" } }));\nprint("either",  db.products.countDocuments({ discount: null }));\nprint("number",  db.products.countDocuments({ discount: { $type: "number" } }));',
          explanation: {
            ar: "تدقيق حالات الحقل الأربع قبل أي تقرير.",
            en: "Auditing the four field states before any report.",
          },
          expectedOutput: "missing/null/either/number counts",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: معنى واحد لكل غياب",
            en: "Tip: one meaning per absence",
          },
          body: {
            ar: "وثّق في مخطط المجموعة: غياب الحقل يعني ماذا؟ والتزم به في كل كتابة. الغموض هنا يتحول لأخطاء تقارير لاحقًا.",
            en: "Document in the collection schema: what does a missing field mean? Enforce it in every write. Ambiguity here becomes report bugs later.",
          },
        },
      },
      {
        title: {
          ar: "$expr ومقارنة الحقول والأنماط",
          en: "$expr, field comparison, and patterns",
        },
        paragraphs: {
          ar: [
            "منتجات تحت حد إعادة طلبها الخاص: stock أقل من reorderLevel في المستند نفسه. المرشح العادي يقارن بقيمة ثابتة فقط؛ $expr يقارن حقلًا بحقل ويفتح تعابير تجميع داخل المرشح.",
            "وللبحث عن SKU يبدأ بـLAP: $regex مثبّت بالبداية يستفيد من فهرس، بينما نمط في المنتصف يمسح المجموعة. اعرف كلفة نمطك قبل تشغيله على ملايين المستندات.",
          ],
          en: [
            "Products below their own reorder level: stock less than reorderLevel in the same document. A plain filter compares to constants only; $expr compares field to field and opens aggregation expressions inside filters.",
            "And for SKUs starting with LAP: a start-anchored $regex can use an index, while a mid-string pattern scans the collection. Know your pattern's cost before running it over millions of documents.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.find({\n  $expr: { $lt: ["$stock", "$reorderLevel"] }\n}, { sku: 1, stock: 1, reorderLevel: 1, _id: 0 })\n\ndb.products.find({ sku: { $regex: "^LAP-" } }, { sku: 1, _id: 0 })',
          explanation: {
            ar: "مقارنة حقلين وبحث نمطي مثبّت بالبداية.",
            en: "Field-to-field comparison and a start-anchored pattern search.",
          },
          expectedOutput: "products needing reorder; LAP-* skus",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: $expr والفهارس",
            en: "Note: $expr and indexes",
          },
          body: {
            ar: "مقارنات $expr بين حقلين لا تستفيد من فهرس عادة. إن كان الاستعلام متكررًا فاحسب حقلًا مشتقًا عند الكتابة وافهرسه.",
            en: "Field-to-field $expr comparisons usually cannot use an index. If the query is frequent, compute a derived field at write time and index it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطابقة مستند فرعي كامل",
          en: "Mistake: matching a whole subdocument",
        },
        body: {
          ar: "إضافة حقل للمواصفات تكسر المطابقة بصمت. استخدم ترميز النقطة لحقول محددة.",
          en: "Adding a specs field silently breaks the match. Use dot notation for specific fields.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوع قيمة خاطئ في المرشح",
          en: "Mistake: wrong value type in the filter",
        },
        body: {
          ar: 'price كنص "699" لا يطابق الرقم 699. النوع جزء من المطابقة؛ وحّد الأنواع عند الكتابة.',
          en: 'price as string "699" never matches number 699. Type is part of matching; unify types at write time.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: $regex في المنتصف على مجموعة ضخمة",
          en: "Mistake: mid-string $regex on a huge collection",
        },
        body: {
          ar: "يمسح كل مستند. ثبّت بالبداية أو استخدم بحثًا نصيًا مخصصًا.",
          en: "It scans every document. Anchor at the start or use dedicated text search.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لابتوبات قوية رخيصة",
          en: "Exercise: powerful cheap laptops",
        },
        prompt: {
          ar: "اعرض اللابتوبات بذاكرة 16GB أو أكثر وسعر أقل من 1500، بالاسم والسعر والذاكرة فقط.",
          en: "Show laptops with at least 16GB RAM priced under 1500, with name, price, and RAM only.",
        },
        requirements: {
          ar: ["ترميز نقطة لحقل الذاكرة المتداخل.", "إسقاط يشمل specs.ramGB."],
          en: [
            "Dot notation for the nested RAM field.",
            "Projection including specs.ramGB.",
          ],
        },
        hint: {
          ar: '"specs.ramGB": { $gte: 16 } في المرشح والإسقاط.',
          en: '"specs.ramGB": { $gte: 16 } in filter and projection.',
        },
        solution: {
          language: "javascript",
          code: 'db.products.find(\n  { category: "laptops", "specs.ramGB": { $gte: 16 }, price: { $lt: 1500 } },\n  { name: 1, price: 1, "specs.ramGB": 1, _id: 0 }\n).sort({ price: 1 })',
          explanation: {
            ar: "سؤال مواصفات متداخلة بترميز النقطة وإسقاط دقيق.",
            en: "A nested-specs question with dot notation and precise projection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق حقل الخصم",
          en: "Exercise: audit the discount field",
        },
        prompt: {
          ar: "عدّ المنتجات في كل حالة: خصم غائب، خصم null، خصم رقمي موجب، واقترح توحيدًا للمعنى.",
          en: "Count products in each state: discount missing, discount null, positive numeric discount, and propose a unified meaning.",
        },
        requirements: {
          ar: [
            "ثلاثة عدّات بـ$exists و$type ومقارنة.",
            "اقتراح مكتوب لتوحيد الغياب.",
          ],
          en: [
            "Three counts with $exists, $type, and comparison.",
            "A written proposal unifying absence.",
          ],
        },
        hint: {
          ar: "الموجب: { discount: { $gt: 0 } } يستبعد الغائب وnull تلقائيًا.",
          en: "Positive: { discount: { $gt: 0 } } excludes missing and null automatically.",
        },
        solution: {
          language: "javascript",
          code: 'print("missing", db.products.countDocuments({ discount: { $exists: false } }));\nprint("null", db.products.countDocuments({ discount: { $type: "null" } }));\nprint("positive", db.products.countDocuments({ discount: { $gt: 0 } }));\n// Proposal: omit the field = no discount; never store null or 0.',
          explanation: {
            ar: "تدقيق يكشف خلط المعاني قبل أن يفسد التقارير.",
            en: "An audit exposing mixed meanings before they corrupt reports.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترميز النقطة لحقول متداخلة، لا مطابقة مستند فرعي كامل.",
      "$elemMatch يربط الشروط بعنصر مصفوفة واحد.",
      "الغائب وnull والصفر ثلاث حالات؛ وحّد معناها.",
      "$regex المثبّت بالبداية يستخدم فهرسًا، والمنتصف يمسح.",
      "$expr يقارن حقلين، وغالبًا بلا فهرس.",
    ],
    takeawaysEn: [
      "Dot notation for nested fields, not whole-subdocument matching.",
      "$elemMatch binds conditions to a single array element.",
      "Missing, null, and zero are three states; unify their meaning.",
      "Start-anchored $regex can use an index; mid-string scans.",
      "$expr compares two fields, usually without an index.",
    ],
    glossary: [
      {
        term: "Dot notation",
        definition: {
          ar: "ترميز النقطة: الوصول لحقل متداخل بمساره.",
          en: "Reaching a nested field by its path.",
        },
      },
      {
        term: "$elemMatch",
        definition: {
          ar: "عامل يطابق عنصر مصفوفة واحدًا بكل الشروط.",
          en: "Matches one array element against all conditions.",
        },
      },
      {
        term: "$exists",
        definition: {
          ar: "عامل حضور الحقل أو غيابه.",
          en: "Field presence or absence operator.",
        },
      },
      {
        term: "$expr",
        definition: {
          ar: "تعابير تجميع داخل مرشح لمقارنة الحقول.",
          en: "Aggregation expressions inside a filter for field comparison.",
        },
      },
      {
        term: "Anchored regex",
        definition: {
          ar: "تعبير نمطي مثبّت بالبداية ^ قابل للفهرسة.",
          en: "A ^-anchored pattern that can use an index.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: $elemMatch on order lines\ndb.orders.find({\n  items: { $elemMatch: { price: { $gt: 500 }, qty: { $gte: 2 } } }\n}, { _id: 0, orderNo: 1, items: 1 })",
    quiz: [
      {
        questionAr:
          "طلب فيه بند بسعر 900 وكمية 1 وبند بسعر 10 وكمية 5. مرشح بلا $elemMatch بشرطي سعر>500 وكمية>=2؟",
        questionEn:
          "An order has a 900-price quantity-1 line and a 10-price quantity-5 line. A filter without $elemMatch requiring price>500 and qty>=2?",
        optionsAr: [
          "لا يطابق أبدًا",
          "يطابق خطأً لأن الشرطين تحققا في بندين مختلفين",
          "يرمي خطأ",
          "يطابق البند الأول فقط",
        ],
        optionsEn: [
          "Never matches",
          "Matches wrongly because conditions met in two different lines",
          "Throws an error",
          "Matches only the first line",
        ],
        answer: 1,
        explanationAr: "بلا $elemMatch كل شرط يبحث في أي عنصر مستقلًا.",
        explanationEn:
          "Without $elemMatch each condition searches any element independently.",
      },
      {
        questionAr: "مرشح { discount: null } يطابق؟",
        questionEn: "The filter { discount: null } matches?",
        optionsAr: [
          "null الصريح فقط",
          "الغائب فقط",
          "null الصريح والغائب معًا",
          "الصفر أيضًا",
        ],
        optionsEn: [
          "Only explicit null",
          "Only missing",
          "Both explicit null and missing",
          "Zero as well",
        ],
        answer: 2,
        explanationAr:
          "مطابقة null تشمل غياب الحقل؛ افصل بـ$type أو $exists عند الحاجة.",
        explanationEn:
          "Null matching includes missing fields; separate with $type or $exists when needed.",
      },
      {
        questionAr:
          "أضفت حقل color لمواصفات منتج فتوقف استعلام مطابقة المستند الفرعي الكامل. السبب والحل؟",
        questionEn:
          "You added a color field to product specs and a whole-subdocument match stopped working. Cause and fix?",
        optionsAr: [
          "الفهرس تالف؛ أعد بناءه",
          "المنتج حُذف؛ أعد إدخاله",
          "لا حل",
          "المطابقة الكاملة تتطلب تطابقًا تامًا؛ استخدم ترميز النقطة",
        ],
        optionsEn: [
          "Corrupt index; rebuild it",
          "Product deleted; reinsert it",
          "No fix",
          "Whole matching demands exact equality; use dot notation",
        ],
        answer: 3,
        explanationAr:
          "المطابقة الكاملة حساسة لكل حقل وترتيبه؛ النقطة تسأل عن حقول محددة.",
        explanationEn:
          "Whole matching is sensitive to every field and order; dots ask about specific fields.",
      },
      {
        questionAr:
          "منتجات مخزونها أقل من حد إعادة طلبها الخاص بكل منتج. الأداة؟",
        questionEn:
          "Products whose stock is below each product's own reorder level. The tool?",
        optionsAr: [
          "$expr بمقارنة $stock و$reorderLevel",
          "مرشح بقيمة ثابتة واحدة",
          "$size",
          "distinct",
        ],
        optionsEn: [
          "$expr comparing $stock and $reorderLevel",
          "A filter with one constant value",
          "$size",
          "distinct",
        ],
        answer: 0,
        explanationAr: "مقارنة حقل بحقل تحتاج $expr لا قيمة ثابتة.",
        explanationEn: "Field-to-field comparison needs $expr, not a constant.",
      },
    ],
  },
  {
    slug: "data-modeling-embed-reference",
    titleAr:
      "نمذجة البيانات (Data Modeling): التضمين (Embedding) مقابل الإشارة (Referencing)",
    titleEn: "Data modeling: embedding versus referencing",
    summaryAr:
      "أهم قرار في MongoDB كلها: ما يُضمَّن داخل المستند وما يُشار إليه في مجموعة أخرى. علاقات واحد-لقليل وواحد-لكثير وواحد-لأعداد هائلة، وأنماط المرجع الممتد والمجموعة الفرعية، وحد 16MB للمستند، ونمذجة متجرنا: منتج وعميل وطلب ببنوده ومراجعاته، بقرارات مبررة بأنماط الوصول.",
    summaryEn:
      "The most important decision in all of MongoDB: what embeds inside a document and what is referenced in another collection. One-to-few, one-to-many, and one-to-squillions relations, extended-reference and subset patterns, the 16MB document limit, and modeling our store—product, customer, order with lines and reviews—with decisions justified by access patterns.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/data-modeling/",
    prerequisitesAr: [
      "الدروس السابقة: استعلام وتعديل على مستندات المتجر.",
      "تعرف علاقات واحد-لكثير وكثير-لكثير من SQL.",
    ],
    prerequisitesEn: [
      "Previous lessons: querying and updating store documents.",
      "You know one-to-many and many-to-many from SQL.",
    ],
    objectivesAr: [
      "القرار بين التضمين والإشارة بأنماط الوصول وحجم النمو.",
      "نمذجة واحد-لقليل وواحد-لكثير وواحد-لأعداد هائلة.",
      "تطبيق نمطي المرجع الممتد والمجموعة الفرعية.",
      "احترام حد 16MB ومخاطر المصفوفات غير المحدودة.",
      "نمذجة متجر كامل بقرارات موثقة الأسباب.",
    ],
    objectivesEn: [
      "Decide embedding versus referencing by access patterns and growth.",
      "Model one-to-few, one-to-many, and one-to-squillions.",
      "Apply extended-reference and subset patterns.",
      "Respect the 16MB limit and unbounded-array risks.",
      "Model a complete store with documented decision reasons.",
    ],
    explanationAr: [
      "التضمين (Embedding) يضع البيانات المرتبطة داخل المستند نفسه: عنوان العميل داخل مستند العميل، وبنود الطلب داخل الطلب. ميزته قراءة واحدة ذرية وتعديل ذري للمستند كله. الإشارة (Referencing) تخزن معرفًا يشير لمستند آخر: الطلب يحمل customerId. ميزتها لا تكرار ونمو غير محدود للطرف الكثير. القرار ليس ذوقًا: اسأل كيف تُقرأ البيانات معًا، وكيف تنمو، وكم تتغير.",
      "سلّم العلاقات: واحد-لقليل (عناوين عميل) يُضمَّن دائمًا تقريبًا. واحد-لكثير (بنود طلب، عشرات) يُضمَّن غالبًا. واحد-لأعداد هائلة (Squillions: سجلات جهاز، تعليقات فيديو مشهور) يُشار إليه حتمًا بمصفوفة في الطرف الكثير لا في الأب، لأن مصفوفة أب تنمو بلا حد تصطدم بحد المستند 16MB وتجعل كل قراءة أثقل.",
      "بين الطرفين أنماط ذكية: المرجع الممتد (Extended Reference) ينسخ حقولًا قليلة كثيرة القراءة مع الإشارة — الطلب يحمل customerId واسم العميل وقت الشراء، فتعرض قائمة الطلبات بلا ربط، وتقبل أن الاسم لقطة تاريخية. والمجموعة الفرعية (Subset) تضمّن أحدث عشرة تعليقات في مستند المنتج وتشير لبقية التعليقات في مجموعتها، فصفحة المنتج سريعة والتاريخ كامل محفوظ.",
      "التكرار في MongoDB قرار واعٍ لا خطأ: تنسخ لتقرأ بسرعة، وتدفع ثمن تحديث النسخ أو قبول قدمها. اسأل لكل نسخة: إن تغير الأصل، هل يجب أن تتغير النسخة فورًا؟ اسم العميل في طلب قديم لا يجب أن يتغير أصلًا — اللقطة صحيحة تاريخيًا. أما سعر المنتج الحالي في قائمة طلبات حديثة فيجب أن يكون حديثًا. وثّق قرارك وسببه في مخطط المجموعة.",
    ],
    explanationEn: [
      "Embedding puts related data inside the same document: a customer's address inside the customer, order lines inside the order. Its strength is one atomic read and atomic whole-document updates. Referencing stores an id pointing to another document: an order carries customerId. Its strength is no duplication and unbounded growth on the many side. The decision is not taste: ask how data is read together, how it grows, and how often it changes.",
      "The relationship ladder: one-to-few (customer addresses) almost always embeds. One-to-many (order lines, dozens) usually embeds. One-to-squillions (device logs, comments on a viral video) must reference, with the array on the many side, not the parent—because an unbounded parent array hits the 16MB document limit and makes every read heavier.",
      "Between the extremes sit smart patterns: extended reference copies a few frequently read fields alongside the reference—an order carries customerId and the customer's name at purchase time, so order lists render without joins, accepting the name as a historical snapshot. The subset pattern embeds the ten latest comments in the product document and references the rest in their collection, keeping the product page fast with full history preserved.",
      "Duplication in MongoDB is a deliberate decision, not an error: you copy to read fast, paying with copy updates or accepted staleness. For each copy ask: if the original changes, must the copy change immediately? A customer name on an old order should not change at all—the snapshot is historically correct. But a current product price in a recent-orders list must be fresh. Document your decision and its reason in the collection schema.",
    ],
    sections: [
      {
        title: {
          ar: "طلب ببنوده ولقطة عميله",
          en: "An order with its lines and customer snapshot",
        },
        paragraphs: {
          ar: [
            "الطلب مستند واحد: بنوده مضمّنة بأسعار وقت الشراء، ومرجع ممتد للعميل باسمه وبريده وقتها، وحالة وتواريخ. عرض الطلب قراءة واحدة، وتاريخه لا يتأثر بتغير أسعار المنتجات أو اسم العميل لاحقًا — وهذا مقصود محاسبيًا.",
            "لكن العميل نفسه مجموعة مستقلة: طلباته قد تكون آلافًا عبر السنوات، فلا مصفوفة طلبات داخل العميل. الطلب يشير للعميل، واستعلام طلبات عميل بفهرس على customerId.",
          ],
          en: [
            "An order is one document: lines embedded at purchase-time prices, an extended customer reference with name and email at the time, status and dates. Displaying it is one read, and its history is immune to later price or name changes—deliberately, for accounting.",
            "But the customer is its own collection: their orders may be thousands over years, so no orders array inside the customer. The order references the customer, and a customer's orders are queried via an index on customerId.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.insertOne({\n  orderNo: "ORD-1001",\n  customer: { id: ObjectId("..."), name: "Sara Ahmed", email: "sara@example.com" },\n  items: [\n    { sku: "LAP-100", name: "SanadBook Pro 14", price: 1299, qty: 1 },\n    { sku: "BOOK-200", name: "MongoDB in Practice", price: 39.99, qty: 2 }\n  ],\n  total: 1378.98, status: "paid", createdAt: new Date()\n})',
          explanation: {
            ar: "بنود مضمّنة بأسعار اللقطة ومرجع ممتد للعميل.",
            en: "Embedded lines at snapshot prices and an extended customer reference.",
          },
          expectedOutput: "acknowledged: true",
        },
        table: {
          title: {
            ar: "قرار: تضمين أم إشارة؟",
            en: "Decision: embed or reference?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عناوين عميل (قليلة، تُقرأ معه)",
                "تضمين",
                "قليل ومحدود ويُقرأ مع الأب دائمًا",
              ],
              cellsEn: [
                "Customer addresses (few, read with them)",
                "Embed",
                "Few, bounded, always read with parent",
              ],
            },
            {
              cellsAr: [
                "بنود طلب (عشرات، لقطة تاريخية)",
                "تضمين",
                "محدودة وحقائق وقت الشراء ثابتة",
              ],
              cellsEn: [
                "Order lines (dozens, historical snapshot)",
                "Embed",
                "Bounded, purchase-time facts are fixed",
              ],
            },
            {
              cellsAr: [
                "سجلات جهاز أو تعليقات مشهورة",
                "إشارة",
                "نمو هائل غير محدود يقتل المستند",
              ],
              cellsEn: [
                "Device logs or viral comments",
                "Reference",
                "Huge unbounded growth kills the document",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اللقطة ليست تكرارًا خاطئًا",
            en: "Tip: a snapshot is not wrong duplication",
          },
          body: {
            ar: "سعر البند واسم المنتج وقت الشراء حقائق تاريخية يجب ألا تتغير. التضمين هنا يحفظ الحقيقة لا يكررها.",
            en: "Line price and product name at purchase time are historical facts that must not change. Embedding here preserves truth, not duplicates it.",
          },
        },
      },
      {
        title: {
          ar: "مراجعات: مجموعة فرعية وإشارة",
          en: "Reviews: subset plus reference",
        },
        paragraphs: {
          ar: [
            "منتج مشهور قد يجمع مئة ألف مراجعة: تضمينها كلها يقتل مستند المنتج. ضمّن أحدث خمس مراجعات ومتوسط التقييم وعددها في المنتج لصفحة سريعة، وخزّن كل مراجعة مستندًا مستقلًا يشير للمنتج لصفحات المراجعات الكاملة.",
            "عند إضافة مراجعة: أدخلها في مجموعتها، وحدّث ملخص المنتج ومصفوفته الفرعية بـ$push مع $slice لإبقاء الأحدث فقط. عمليتان منسقتان من التطبيق أو معاملة عند الحاجة الصارمة.",
          ],
          en: [
            "A popular product may collect a hundred thousand reviews: embedding all kills the product document. Embed the five latest reviews, average rating, and count in the product for a fast page, and store each review as its own document referencing the product for full review pages.",
            "On adding a review: insert it in its collection, and update the product summary and subset array with $push plus $slice to keep only the latest. Two coordinated operations from the app, or a transaction when strictness demands.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.reviews.insertOne({ sku: "LAP-100", author: "Omar", rating: 5,\n  text: "Fast and quiet", createdAt: new Date() });\ndb.products.updateOne({ sku: "LAP-100" }, {\n  $push: { recentReviews: { $each: [{ author: "Omar", rating: 5, text: "Fast and quiet" }],\n                             $slice: -5 } },\n  $inc: { reviewCount: 1 }\n})',
          explanation: {
            ar: "مراجعة كاملة في مجموعتها وملخص حديث مضمّن في المنتج.",
            en: "Full review in its collection, fresh summary embedded in the product.",
          },
          expectedOutput: "matched 1 modified 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مصفوفة تنمو بلا حد",
            en: "Warning: an array growing without bound",
          },
          body: {
            ar: "كل مصفوفة مضمّنة اسألها: ما أقصى حجم واقعي؟ إن كان الجواب «لا أعرف» فهي إشارة لا تضمين، قبل أن تصطدم بـ16MB في الإنتاج.",
            en: "Ask every embedded array: what is its realistic maximum size? If the answer is 'unknown', it is a reference, not an embed—before it hits 16MB in production.",
          },
        },
      },
      {
        title: {
          ar: "كثير-لكثير بلا جدول ربط",
          en: "Many-to-many without a junction table",
        },
        paragraphs: {
          ar: [
            "طلاب ودورات: كل طالب في دورات كثيرة وكل دورة فيها طلاب كثر. في MongoDB تخزن مصفوفة معرفات في طرف واحد وتستعلم بالاتجاه الآخر بفهرس على المصفوفة، أو مجموعة تسجيلات مستقلة إن كان للعلاقة حقائقها كتاريخ وتقدم ودرجة.",
            "حين تحمل العلاقة بيانات، تصبح كيانًا مستقلًا كما في SQL تمامًا. النموذج يتبع الحقائق لا العادات.",
          ],
          en: [
            "Students and courses: each student in many courses, each course with many students. In MongoDB store an id array on one side and query the other direction via an index on the array, or a separate enrollments collection if the relationship has its own facts like date, progress, and grade.",
            "When the relationship carries data, it becomes its own entity, exactly as in SQL. The model follows the facts, not habits.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Relationship with facts -> its own collection\ndb.enrollments.insertOne({\n  studentId: ObjectId("..."), courseSlug: "mongodb",\n  enrolledAt: new Date(), progress: 0.35, grade: null\n});\ndb.enrollments.find({ studentId: ObjectId("...") })\ndb.enrollments.find({ courseSlug: "mongodb", progress: { $gte: 0.9 } })',
          explanation: {
            ar: "تسجيل ككيان مستقل بحقائق العلاقة، قابل للاستعلام بالاتجاهين.",
            en: "Enrollment as its own entity with relationship facts, queryable both ways.",
          },
          expectedOutput: "student courses; near-finishing students",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فهرس المصفوفة متعدد المفاتيح",
            en: "Note: multikey array indexes",
          },
          body: {
            ar: "فهرس على حقل مصفوفة يفهرس كل عنصر، فيصبح بحث «من يحمل هذا الوسم» سريعًا. سنفصّله في درس الفهارس.",
            en: "An index on an array field indexes every element, making 'who carries this tag' fast. We detail it in the indexes lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمين كل شيء خوفًا من الربط",
          en: "Mistake: embedding everything fearing joins",
        },
        body: {
          ar: "مصفوفات هائلة ومستندات منتفخة وقراءات ثقيلة. الربط بـ$lookup موجود عند الحاجة الحقيقية.",
          en: "Huge arrays, bloated documents, heavy reads. $lookup joins exist for genuine need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إشارة لكل شيء كالجداول",
          en: "Mistake: referencing everything like tables",
        },
        body: {
          ar: "رحلات شبكية كثيرة لجلب كيان واحد. ضمّن ما يُقرأ معًا دائمًا.",
          en: "Many network round trips to fetch one entity. Embed what is always read together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بلا سياسة تحديث",
          en: "Mistake: copies without an update policy",
        },
        body: {
          ar: "نسخة قديمة بلا قرار موثق تتحول لبيانات خاطئة. حدد: لقطة ثابتة أم نسخة تُحدَّث وكيف.",
          en: "A stale copy without a documented decision becomes wrong data. Decide: fixed snapshot or updated copy, and how.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: نمذجة مدونة", en: "Exercise: model a blog" },
        prompt: {
          ar: "صمم مجموعات مدونة: مقالات وتعليقات وكتّاب ووسوم. قرر لكل علاقة تضمينًا أو إشارة وبرر بنمط وصول وحجم نمو.",
          en: "Design blog collections: posts, comments, authors, tags. Decide embed or reference per relationship, justified by access pattern and growth.",
        },
        requirements: {
          ar: [
            "قرار مبرر لكل علاقة من العلاقات الأربع.",
            "معالجة مقال مشهور بتعليقات هائلة.",
          ],
          en: [
            "A justified decision for each of the four relationships.",
            "Handle a viral post with huge comments.",
          ],
        },
        hint: {
          ar: "صفحة المقال تقرأ المقال وأحدث تعليقاته وكاتبه معًا.",
          en: "The post page reads the post, its latest comments, and its author together.",
        },
        solution: {
          language: "javascript",
          code: '// posts: { title, body, author: {id, name} /* extended ref */,\n//          tags: ["mongodb"], recentComments: [/* latest 5 subset */],\n//          commentCount: 1234 }\n// comments: { postId, authorId, text, createdAt }  // unbounded -> reference\n// authors:  { name, bio }  // shared, edited rarely, referenced by id\n// tags embedded as strings: few, read with post, indexed multikey.',
          explanation: {
            ar: "مرجع ممتد للكاتب ومجموعة فرعية للتعليقات ووسوم مضمّنة.",
            en: "Extended author reference, comment subset, embedded tags.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح نموذج منتفخ",
          en: "Exercise: fix a bloated model",
        },
        prompt: {
          ar: "مستند منتج يحمل كل مراجعاته وصور كل عميل اشتراه وسجل أسعار كاملًا منذ سنوات ويقترب من 16MB. أعد تصميمه.",
          en: "A product document carries all its reviews, photos from every buyer, and a full multi-year price history, approaching 16MB. Redesign it.",
        },
        requirements: {
          ar: [
            "ما يبقى مضمّنًا ولماذا.",
            "ما ينتقل لمجموعات مستقلة وبأي مفتاح إشارة.",
          ],
          en: [
            "What stays embedded and why.",
            "What moves to separate collections and by which reference key.",
          ],
        },
        hint: {
          ar: "صفحة المنتج تحتاج ملخصًا حديثًا لا التاريخ كله.",
          en: "The product page needs a fresh summary, not all history.",
        },
        solution: {
          language: "javascript",
          code: "// Keep in product: specs, tags, ratingAvg, reviewCount,\n//   recentReviews (latest 5), currentPrice.\n// Move out: reviews {sku,...}, customerPhotos {sku,...},\n//   priceHistory {sku, price, at}  // time-series-like, queried rarely\n// Product page = 1 read; history pages query their collections by sku.",
          explanation: {
            ar: "ملخص سريع مضمّن وتاريخ كامل مرجعي بمفتاح sku.",
            en: "Fast embedded summary, full referenced history keyed by sku.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التضمين لما يُقرأ معًا وينمو بحد، والإشارة للنمو الهائل.",
      "واحد-لقليل يضمّن، وواحد-لأعداد هائلة يشير حتمًا.",
      "المرجع الممتد والمجموعة الفرعية حلول وسط ذكية.",
      "حد المستند 16MB والمصفوفة غير المحدودة عدوك الأول.",
      "التكرار قرار موثق: لقطة ثابتة أو نسخة تُحدَّث.",
    ],
    takeawaysEn: [
      "Embed what is read together and grows boundedly; reference huge growth.",
      "One-to-few embeds; one-to-squillions must reference.",
      "Extended reference and subset are smart middle grounds.",
      "The 16MB limit and unbounded arrays are your first enemy.",
      "Duplication is a documented decision: fixed snapshot or updated copy.",
    ],
    glossary: [
      {
        term: "Embedding",
        definition: {
          ar: "تضمين: وضع البيانات المرتبطة داخل المستند نفسه.",
          en: "Putting related data inside the same document.",
        },
      },
      {
        term: "Referencing",
        definition: {
          ar: "إشارة: تخزين معرف مستند آخر وربطه عند الحاجة.",
          en: "Storing another document's id and linking when needed.",
        },
      },
      {
        term: "Extended reference",
        definition: {
          ar: "مرجع ممتد: إشارة مع نسخ حقول كثيرة القراءة.",
          en: "A reference plus copies of frequently read fields.",
        },
      },
      {
        term: "Subset pattern",
        definition: {
          ar: "نمط المجموعة الفرعية: تضمين الأحدث وإشارة للباقي.",
          en: "Embed the latest, reference the rest.",
        },
      },
      {
        term: "Squillions",
        definition: {
          ar: "أعداد هائلة: طرف كثير ينمو بلا حد واقعي.",
          en: "A many side growing with no realistic bound.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: order with embedded lines\ndb.orders.insertOne({\n  orderNo: "ORD-1001",\n  customer: { id: ObjectId("..."), name: "Sara Ahmed" },\n  items: [{ sku: "LAP-100", name: "SanadBook Pro 14", price: 1299, qty: 1 }],\n  total: 1299, status: "paid", createdAt: new Date()\n})',
    quiz: [
      {
        questionAr: "عميل له 3 عناوين تُعرض دائمًا في صفحته. النمذجة الأصح؟",
        questionEn:
          "A customer has 3 addresses always shown on their page. Best modeling?",
        optionsAr: [
          "مجموعة عناوين منفصلة وربط كل مرة",
          "تضمين العناوين في مستند العميل",
          "حذف العناوين",
          "مصفوفة معرفات فقط",
        ],
        optionsEn: [
          "Separate addresses collection joined every time",
          "Embed addresses in the customer document",
          "Delete the addresses",
          "An id array only",
        ],
        answer: 1,
        explanationAr: "قليل ومحدود ويُقرأ مع الأب: تضمين نموذجي.",
        explanationEn:
          "Few, bounded, read with the parent: textbook embedding.",
      },
      {
        questionAr: "فيديو مشهور بملايين التعليقات. أين تعيش التعليقات؟",
        questionEn:
          "A viral video with millions of comments. Where do comments live?",
        optionsAr: [
          "مصفوفة داخل مستند الفيديو",
          "حقل نصي واحد",
          "مجموعة مستقلة تشير للفيديو، مع ملخص مضمّن",
          "لا تُحفظ",
        ],
        optionsEn: [
          "An array inside the video document",
          "One text field",
          "Their own collection referencing the video, with an embedded summary",
          "Not stored",
        ],
        answer: 2,
        explanationAr:
          "النمو الهائل إشارة حتمًا؛ الملخص الحديث يبقى مضمّنًا للسرعة.",
        explanationEn:
          "Huge growth must reference; a fresh summary stays embedded for speed.",
      },
      {
        questionAr:
          "اسم العميل في طلب قبل سنتين يختلف عن اسمه الحالي بعد تعديله. الحكم؟",
        questionEn:
          "A customer name on a two-year-old order differs from their current edited name. Verdict?",
        optionsAr: [
          "فساد بيانات يجب إصلاحه فورًا",
          "حذف الطلب",
          "تحديث كل الطلبات القديمة",
          "لقطة تاريخية صحيحة إن كان القرار موثقًا",
        ],
        optionsEn: [
          "Data corruption to fix immediately",
          "Delete the order",
          "Update all old orders",
          "A correct historical snapshot if the decision was documented",
        ],
        answer: 3,
        explanationAr:
          "حقائق وقت الشراء ثابتة تاريخيًا؛ التكرار هنا مقصود وموثق.",
        explanationEn:
          "Purchase-time facts are historically fixed; this duplication is deliberate and documented.",
      },
      {
        questionAr: "علاقة طالب-دورة تحمل تاريخ تسجيل وتقدمًا ودرجة. النمذجة؟",
        questionEn:
          "A student-course relationship carries enrollment date, progress, and grade. Modeling?",
        optionsAr: [
          "مجموعة تسجيلات مستقلة لأن العلاقة تحمل حقائق",
          "مصفوفة أسماء دورات في الطالب فقط",
          "حذف الدرجة",
          "تضمين الطلاب كلهم في الدورة",
        ],
        optionsEn: [
          "A separate enrollments collection because the relationship carries facts",
          "Only a course-name array in the student",
          "Drop the grade",
          "Embed all students in the course",
        ],
        answer: 0,
        explanationAr: "حين تحمل العلاقة بيانات تصبح كيانًا مستقلًا.",
        explanationEn:
          "When a relationship carries data, it becomes its own entity.",
      },
    ],
  },
  {
    slug: "schema-patterns-validation",
    titleAr:
      "أنماط المخطط والتحقق (Schema Patterns & Validation): انضباط بلا جمود",
    titleEn: "Schema patterns and validation: discipline without rigidity",
    summaryAr:
      "«بلا مخطط» لا تعني بلا انضباط: تحقق $jsonSchema يفرض الحقول والأنواع عند الكتابة، وأنماط مخطط عملية — متعدد الأشكال، والدلو للسلاسل الزمنية، والمحسوب، والقيم الشاذة، وإصدار المخطط للترحيل التدريجي — وأنماط مضادة قاتلة كالمصفوفات غير المحدودة والمستندات العملاقة.",
    summaryEn:
      "'Schemaless' does not mean undisciplined: $jsonSchema validation enforces fields and types at write time, and practical schema patterns—polymorphic, bucket for time series, computed, outlier, and schema versioning for gradual migration—plus deadly anti-patterns like unbounded arrays and giant documents.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/schema-validation/",
    prerequisitesAr: [
      "الدرس السابق: تضمين وإشارة وأنماط مرجع ممتد ومجموعة فرعية.",
      "منتجات وطلبات ومراجعات المتجر بأشكال متفق عليها.",
    ],
    prerequisitesEn: [
      "Previous lesson: embedding, referencing, extended reference, and subset.",
      "Store products, orders, and reviews with agreed shapes.",
    ],
    objectivesAr: [
      "فرض تحقق $jsonSchema بحقول مطلوبة وأنواع وحدود.",
      "اختيار مستوى التحقق وفعله عند الترحيل التدريجي.",
      "تطبيق أنماط متعدد الأشكال والدلو والمحسوب والشاذ.",
      "إصدار المخطط وترحيل المستندات القديمة بأمان.",
      "تجنب الأنماط المضادة: مصفوفات هائلة ومستندات عملاقة وحقول غامضة.",
    ],
    objectivesEn: [
      "Enforce $jsonSchema validation with required fields, types, and bounds.",
      "Choose validation level and action during gradual migration.",
      "Apply polymorphic, bucket, computed, and outlier patterns.",
      "Version the schema and migrate old documents safely.",
      "Avoid anti-patterns: huge arrays, giant documents, ambiguous fields.",
    ],
    explanationAr: [
      "التحقق من المخطط (Schema Validation) بقواعد $jsonSchema يفحص كل كتابة: حقول مطلوبة، وأنواع BSON، وحدود رقمية، وقيم مسموحة، وأنماط نصية. كتابة مخالفة تُرفض بخطأ واضح بدل أن تتسلل وتفسد تقارير بعد شهر. بهذا تجمع مرونة المستندات وانضباط العلائقية: الشكل متفق عليه ومفروض من القاعدة لا من حسن نية كل مطور.",
      "عند تطبيق تحقق على بيانات قائمة فيها مخالفات قديمة: مستوى strict يفحص كل كتابة، وmoderate يفحص المستندات الصالحة أصلًا فقط فيسمح بإصلاح القديم تدريجيًا. وفعل error يرفض، وwarn يسجل ويسمح — ابدأ بـwarn لاكتشاف المخالفات، ثم شدّد إلى error بعد تنظيفها. ترحيل آمن بلا توقف.",
      "أنماط مخطط تحل مشاكل متكررة: متعدد الأشكال (Polymorphic) لمستندات أنواع مختلفة في مجموعة واحدة بحقل type يميزها كمنتجاتنا. والدلو (Bucket) يجمع قياسات سلسلة زمنية كثيرة في مستند واحد لكل ساعة أو يوم بدل مستند لكل قياس. والمحسوب (Computed) يخزن نتيجة تجميع متكرر كمتوسط تقييم يُحدَّث عند الكتابة. والشاذ (Outlier) يعالج قلة ضخمة الاستثناء بعلامة hasOverflow وإشارة للفيض.",
      "إصدار المخطط (Schema Versioning): حقل schemaVersion في كل مستند، وشيفرة تقرأ الإصدارات القديمة والجديدة معًا، وترحيل كسول عند القراءة أو دفعات خلفية. هكذا يتطور شكل البيانات دون توقف ودون إعادة كتابة ملايين المستندات دفعة واحدة. والأنماط المضادة التي تقتل الأداء: مصفوفة غير محدودة، ومستند عملاق يُقرأ كله دائمًا، وحقول بأسماء غامضة، وتخزين ما يمكن حسابه رخيصًا بلا سبب.",
    ],
    explanationEn: [
      "Schema validation with $jsonSchema rules checks every write: required fields, BSON types, numeric bounds, allowed values, and text patterns. A violating write is rejected with a clear error instead of sneaking in and corrupting reports a month later. This combines document flexibility with relational discipline: the shape is agreed and enforced by the database, not by every developer's goodwill.",
      "Applying validation to existing data with old violations: strict level checks every write, moderate checks only already-valid documents, letting you fix old ones gradually. The error action rejects, warn logs and allows—start with warn to discover violations, then tighten to error after cleaning. Safe migration with no downtime.",
      "Schema patterns solve recurring problems: polymorphic for different document types in one collection distinguished by a type field, like our products. Bucket groups many time-series measurements into one document per hour or day instead of one per measurement. Computed stores a frequent aggregation result like average rating updated at write time. Outlier handles a few huge exceptions with a hasOverflow flag and a reference to the overflow.",
      "Schema versioning: a schemaVersion field in every document, code reading old and new versions together, and lazy migration on read or in background batches. Data shape evolves with no downtime and no rewriting millions of documents at once. Anti-patterns that kill performance: unbounded arrays, giant documents always read whole, cryptically named fields, and storing cheaply computable values without reason.",
    ],
    sections: [
      {
        title: {
          ar: "تحقق يفرض شكل المنتج",
          en: "Validation enforcing the product shape",
        },
        paragraphs: {
          ar: [
            "قواعد منتج: sku ونوعه نص مطلوب، وسعر رقم غير سالب، ومخزون عدد صحيح، وفئة من قائمة مسموحة. أي كتابة مخالفة تُرفض فورًا برسالة تحدد الحقل المخالف.",
            "ابدأ بـvalidationAction warn على بيانات قائمة لترى المخالفات في السجلات، نظّفها، ثم حوّل إلى error. الانضباط بلا كسر للإنتاج.",
          ],
          en: [
            "Product rules: sku required string, price a non-negative number, stock an integer, category from an allowed list. Any violating write is rejected immediately with a message naming the offending field.",
            "Start with validationAction warn on existing data to see violations in logs, clean them, then switch to error. Discipline without breaking production.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.runCommand({ collMod: "products",\n  validator: { $jsonSchema: {\n    bsonType: "object",\n    required: ["sku", "name", "category", "price", "stock"],\n    properties: {\n      sku: { bsonType: "string", pattern: "^[A-Z]+-[0-9]+$" },\n      price: { bsonType: ["double", "int", "decimal"], minimum: 0 },\n      stock: { bsonType: "int", minimum: 0 },\n      category: { enum: ["laptops", "phones", "books", "tablets", "furniture"] }\n    } } },\n  validationLevel: "moderate", validationAction: "error" })',
          explanation: {
            ar: "تحقق $jsonSchema بحقول وأنواع وحدود وقيم مسموحة.",
            en: "$jsonSchema validation with fields, types, bounds, and allowed values.",
          },
          expectedOutput: "{ ok: 1 }",
        },
        table: {
          title: {
            ar: "قرار: أي نمط مخطط؟",
            en: "Decision: which schema pattern?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أنواع منتجات مختلفة بمجموعة واحدة",
                "متعدد الأشكال + type",
                "شكل لكل نوع وحقل مميز وتحقق لكل شكل",
              ],
              cellsEn: [
                "Different product types, one collection",
                "Polymorphic + type",
                "A shape per type, discriminator field, per-shape validation",
              ],
            },
            {
              cellsAr: [
                "قياسات حساسات كل ثانية",
                "الدلو أو سلاسل زمنية",
                "مستند لكل نافذة زمنية بملخصات",
              ],
              cellsEn: [
                "Sensor readings every second",
                "Bucket or time series",
                "One document per time window with summaries",
              ],
            },
            {
              cellsAr: [
                "متوسط تقييم يُعرض في كل صفحة",
                "المحسوب",
                "يُحدَّث عند كتابة مراجعة ويُقرأ فورًا",
              ],
              cellsEn: [
                "Average rating shown on every page",
                "Computed",
                "Updated on review write, read instantly",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: اختبر الرفض", en: "Tip: test the rejection" },
          body: {
            ar: "بعد فرض التحقق جرّب كتابة مخالفة عمدًا وتأكد أنها تُرفض. تحقق لم يُختبر رفضه قد يكون صامتًا بسبب خطأ إملائي في القاعدة.",
            en: "After enforcing validation, deliberately try a violating write and confirm rejection. Untested validation may be silently inert due to a typo in the rule.",
          },
        },
      },
      {
        title: {
          ar: "الدلو للقياسات الزمنية",
          en: "Bucketing time-series measurements",
        },
        paragraphs: {
          ar: [
            "حساس حرارة يرسل قياسًا كل ثانية: مستند لكل قياس يعني 86400 مستندًا يوميًا لكل حساس وفهارس منتفخة. الدلو يجمع قياسات ساعة في مستند واحد بمصفوفة قيم وملخصات، فيقل العدد 3600 مرة وتسرع استعلامات النطاق.",
            "MongoDB توفر أيضًا مجموعات سلاسل زمنية أصلية (Time Series Collections) تدير الدلو داخليًا. افهم النمط يدويًا أولًا ثم استخدم الأصلي بوعي.",
          ],
          en: [
            "A temperature sensor sends a reading every second: one document per reading means 86,400 documents daily per sensor and bloated indexes. Bucketing groups an hour of readings into one document with a values array and summaries, cutting count 3600-fold and speeding range queries.",
            "MongoDB also offers native time series collections managing buckets internally. Understand the pattern manually first, then use the native feature knowingly.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.sensorBuckets.updateOne(\n  { sensorId: "S-1", hour: new Date("2026-12-28T10:00:00Z") },\n  { $push: { readings: { at: new Date(), temp: 24.5 } },\n    $inc: { count: 1 },\n    $min: { minTemp: 24.5 }, $max: { maxTemp: 24.5 } },\n  { upsert: true }\n)',
          explanation: {
            ar: "دلو ساعة واحد يستقبل قياسات وملخصات جارية.",
            en: "One hourly bucket receiving readings and running summaries.",
          },
          expectedOutput: "matched/upserted 1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حجم الدلو قرار",
            en: "Note: bucket size is a decision",
          },
          body: {
            ar: "دلو أكبر يعني مستندات أقل وقراءات أثقل؛ وازن بحسب نمط الاستعلام: تقارير يومية تناسب دلو يوم، ومراقبة لحظية تناسب دلو دقيقة.",
            en: "Bigger buckets mean fewer documents and heavier reads; balance by query pattern: daily reports suit day buckets, live monitoring suits minute buckets.",
          },
        },
      },
      {
        title: {
          ar: "إصدار المخطط والترحيل الكسول",
          en: "Schema versioning and lazy migration",
        },
        paragraphs: {
          ar: [
            "نضيف حقل currency للمنتجات: إصدار 2 يكتب العملة صراحة، وقراءة إصدار 1 تعتبرها USD افتراضيًا وتحدّث المستند عند أول تعديل. لا توقف، لا إعادة كتابة جماعية فورية، وتتبع واضح لتقدم الترحيل بعدّ الإصدارات.",
            "حين يصبح القديم قليلًا، دفعة خلفية صغيرة تنهي الترحيل ثم تُشدد قواعد التحقق لتشترط الحقل الجديد.",
          ],
          en: [
            "We add a currency field to products: version 2 writes it explicitly, reading version 1 defaults it to USD and upgrades the document on first edit. No downtime, no instant mass rewrite, and clear migration progress by counting versions.",
            "When old documents dwindle, a small background batch finishes migration, then validation tightens to require the new field.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// New writes carry schemaVersion: 2 and currency\nprint("v1", db.products.countDocuments({ schemaVersion: { $ne: 2 } }));\nprint("v2", db.products.countDocuments({ schemaVersion: 2 }));\n// Background batch: upgrade 500 at a time, resumable\nconst old = db.products.find({ schemaVersion: { $ne: 2 } }).limit(500).toArray();\nfor (const p of old) db.products.updateOne({ _id: p._id },\n  { $set: { currency: p.currency ?? "USD", schemaVersion: 2 } });',
          explanation: {
            ar: "عدّ الإصدارات وترحيل دفعات صغيرة قابلة للاستئناف.",
            en: "Counting versions and migrating in small resumable batches.",
          },
          expectedOutput: "v1/v2 counts, then upgrades",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترحيل جماعي دفعة واحدة",
            en: "Warning: one-shot mass migration",
          },
          body: {
            ar: "تحديث ملايين المستندات بعملية واحدة يضغط القاعدة والنسخ المتماثل. دفعات صغيرة بفواصل ومراقبة هي الطريق المهني.",
            en: "Updating millions of documents in one operation stresses the database and replication. Small batches with pauses and monitoring are the professional way.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق صارم فوري على بيانات مخالفة",
          en: "Mistake: instant strict validation on violating data",
        },
        body: {
          ar: "يكسر كتابات قائمة فجأة. ابدأ warn وmoderate ثم شدّد بعد التنظيف.",
          en: "Breaks existing writes suddenly. Start warn and moderate, tighten after cleaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حقل type غائب في متعدد الأشكال",
          en: "Mistake: missing type field in polymorphic data",
        },
        body: {
          ar: "لا تعرف شكل المستند ولا كيف تتحقق منه. المميز إلزامي منذ أول مستند.",
          en: "You cannot know a document's shape or validate it. The discriminator is mandatory from the first document.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محسوب بلا سياسة تحديث",
          en: "Mistake: computed values with no update policy",
        },
        body: {
          ar: "متوسط قديم يعرض رقمًا خاطئًا بثقة. كل قيمة محسوبة لها لحظة تحديث موثقة وفحص اتساق.",
          en: "A stale average confidently shows a wrong number. Every computed value needs a documented update moment and consistency check.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحقق للطلبات",
          en: "Exercise: validation for orders",
        },
        prompt: {
          ar: "اكتب $jsonSchema لمجموعة orders: orderNo وcustomer وitems مطلوبة، وtotal غير سالب، وstatus من قائمة حالات، وitems مصفوفة غير فارغة.",
          en: "Write $jsonSchema for orders: orderNo, customer, and items required, total non-negative, status from a state list, items a non-empty array.",
        },
        requirements: {
          ar: ["حالة من enum محدد.", "مصفوفة بنود بحد أدنى عنصر واحد."],
          en: [
            "Status from a fixed enum.",
            "Items array with at least one element.",
          ],
        },
        hint: {
          ar: "minItems: 1 للمصفوفة وenum للحالة.",
          en: "minItems: 1 for the array, enum for status.",
        },
        solution: {
          language: "javascript",
          code: 'db.runCommand({ collMod: "orders",\n  validator: { $jsonSchema: { bsonType: "object",\n    required: ["orderNo", "customer", "items", "total", "status"],\n    properties: {\n      total: { bsonType: ["double", "int", "decimal"], minimum: 0 },\n      status: { enum: ["pending", "paid", "shipped", "delivered", "cancelled"] },\n      items: { bsonType: "array", minItems: 1 }\n    } } },\n  validationLevel: "moderate", validationAction: "error" })',
          explanation: {
            ar: "شكل طلب مفروض من القاعدة لا من اتفاق شفهي.",
            en: "Order shape enforced by the database, not a verbal agreement.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختر النمط", en: "Exercise: pick the pattern" },
        prompt: {
          ar: "اختر نمطًا وبرر: (أ) منتجات إلكترونية وملابس بمجموعة واحدة، (ب) نبضات قلب كل ثانية لمرضى، (ج) عدد متابعين يُعرض في كل ملف.",
          en: "Pick a pattern and justify: (a) electronics and clothing in one collection, (b) per-second heartbeats for patients, (c) follower count shown on every profile.",
        },
        requirements: {
          ar: ["تبرير بنمط الوصول أو النمو.", "ذكر خطر كل نمط وكيف تديره."],
          en: [
            "Justify by access pattern or growth.",
            "Name each pattern's risk and how you manage it.",
          ],
        },
        hint: {
          ar: "نوعان مختلفان، قياسات زمنية، تجميع متكرر.",
          en: "Two types, time measurements, frequent aggregation.",
        },
        solution: {
          language: "javascript",
          code: "// (a) Polymorphic + type discriminator + per-type validation.\n//     Risk: shape drift -> validator per type.\n// (b) Bucket / time-series collection per patient-hour.\n//     Risk: bucket size -> balance by query window.\n// (c) Computed followerCount updated on follow/unfollow.\n//     Risk: drift -> periodic recount job verifies.",
          explanation: {
            ar: "كل نمط يجيب عن مشكلة نمو أو قراءة محددة.",
            en: "Each pattern answers a specific growth or read problem.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحقق $jsonSchema يفرض الشكل عند الكتابة لا بعد الفساد.",
      "warn وmoderate للترحيل الآمن ثم error بعد التنظيف.",
      "متعدد الأشكال والدلو والمحسوب والشاذ أنماط لمشاكل متكررة.",
      "إصدار المخطط يطوّر الشكل بلا توقف ولا إعادة كتابة جماعية.",
      "المصفوفة غير المحدودة والمستند العملاق أنماط مضادة قاتلة.",
    ],
    takeawaysEn: [
      "$jsonSchema validation enforces shape at write time, not after corruption.",
      "Warn and moderate for safe migration, then error after cleaning.",
      "Polymorphic, bucket, computed, and outlier solve recurring problems.",
      "Schema versioning evolves shape with no downtime or mass rewrite.",
      "Unbounded arrays and giant documents are deadly anti-patterns.",
    ],
    glossary: [
      {
        term: "Schema validation",
        definition: {
          ar: "التحقق من المخطط: قواعد شكل تُفرض عند الكتابة.",
          en: "Shape rules enforced at write time.",
        },
      },
      {
        term: "Polymorphic pattern",
        definition: {
          ar: "متعدد الأشكال: أنواع مستندات بمجموعة واحدة وحقل مميز.",
          en: "Multiple document types in one collection with a discriminator.",
        },
      },
      {
        term: "Bucket pattern",
        definition: {
          ar: "نمط الدلو: تجميع قياسات زمنية في مستند نافذة.",
          en: "Grouping time measurements into a window document.",
        },
      },
      {
        term: "Computed pattern",
        definition: {
          ar: "النمط المحسوب: تخزين نتيجة تجميع متكرر عند الكتابة.",
          en: "Storing a frequent aggregation result at write time.",
        },
      },
      {
        term: "Schema versioning",
        definition: {
          ar: "إصدار المخطط: حقل إصدار وترحيل تدريجي آمن.",
          en: "A version field with safe gradual migration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: product validation\ndb.runCommand({ collMod: "products",\n  validator: { $jsonSchema: { bsonType: "object",\n    required: ["sku", "name", "price", "stock"],\n    properties: { price: { minimum: 0 }, stock: { bsonType: "int", minimum: 0 } } } },\n  validationLevel: "moderate", validationAction: "error" })',
    quiz: [
      {
        questionAr:
          "بيانات قائمة فيها مخالفات وتريد فرض تحقق دون كسر الإنتاج. البداية؟",
        questionEn:
          "Existing data has violations and you want validation without breaking production. The start?",
        optionsAr: [
          "strict مع error فورًا",
          "حذف البيانات المخالفة",
          "moderate مع warn ثم تنظيف وتشديد تدريجي",
          "إلغاء التحقق نهائيًا",
        ],
        optionsEn: [
          "strict with error immediately",
          "Delete violating data",
          "moderate with warn, then clean and tighten gradually",
          "Abandon validation entirely",
        ],
        answer: 2,
        explanationAr: "warn يكشف وmoderate يسمح بإصلاح القديم قبل التشديد.",
        explanationEn:
          "Warn reveals and moderate allows fixing old data before tightening.",
      },
      {
        questionAr:
          "قياسات حرارة كل ثانية من آلاف الحساسات وتقارير بالساعة. النمط؟",
        questionEn:
          "Per-second temperature readings from thousands of sensors with hourly reports. The pattern?",
        optionsAr: [
          "مستند لكل قياس",
          "تضمين كل القياسات في مستند الحساس للأبد",
          "حقل نصي",
          "الدلو: مستند لكل حساس وساعة بملخصات",
        ],
        optionsEn: [
          "One document per reading",
          "Embed all readings in the sensor document forever",
          "A text field",
          "Bucket: one document per sensor-hour with summaries",
        ],
        answer: 3,
        explanationAr:
          "الدلو يقلل عدد المستندات آلاف المرات ويسرّع تقارير النافذة.",
        explanationEn:
          "Bucketing cuts document count thousands-fold and speeds window reports.",
      },
      {
        questionAr: "إضافة حقل عملة لملايين المنتجات بلا توقف. الطريق المهني؟",
        questionEn:
          "Adding a currency field to millions of products with no downtime. The professional way?",
        optionsAr: [
          "schemaVersion وقراءة مزدوجة وترحيل دفعات صغيرة",
          "تحديث الكل بعملية واحدة ليلًا",
          "حذف المنتجات وإعادة إدخالها",
          "تجاهل الحقل",
        ],
        optionsEn: [
          "schemaVersion, dual reading, small-batch migration",
          "Update all in one operation at night",
          "Delete and reinsert products",
          "Ignore the field",
        ],
        answer: 0,
        explanationAr:
          "الإصدار والترحيل التدريجي يطوران الشكل بأمان قابل للمراقبة.",
        explanationEn:
          "Versioning and gradual migration evolve shape safely and observably.",
      },
      {
        questionAr:
          "متوسط تقييم محسوب مخزن يعرض رقمًا لا يطابق المراجعات. الدرس؟",
        questionEn:
          "A stored computed average rating shows a number not matching reviews. The lesson?",
        optionsAr: [
          "المحسوب ممنوع دائمًا",
          "كل قيمة محسوبة تحتاج سياسة تحديث وفحص اتساق دوري",
          "احذف المراجعات",
          "زد الذاكرة",
        ],
        optionsEn: [
          "Computed values are always forbidden",
          "Every computed value needs an update policy and periodic consistency check",
          "Delete the reviews",
          "Add memory",
        ],
        answer: 1,
        explanationAr: "المحسوب سريع لكنه دين اتساق يجب إدارته وفحصه.",
        explanationEn:
          "Computed is fast but a consistency debt to manage and verify.",
      },
    ],
  },
];
