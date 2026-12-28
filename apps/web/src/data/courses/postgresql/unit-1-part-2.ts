import type { CourseLesson } from "@/data/course-types";

export const postgresqlUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "jsonb-arrays-ranges",
    titleAr:
      "JSONB والمصفوفات (Arrays) والنطاقات (Ranges): بيانات شبه مهيكلة (Semi-Structured) بلا فقدان العلائقية",
    titleEn:
      "JSONB, arrays, and ranges: semi-structured data without losing the relational model",
    summaryAr:
      "صرامة علائقية ومرونة وثائق: JSONB لخصائص متغيرة ومصفوفات لقوائم صغيرة ونطاقات لفترات، بعوامل احتواء وفهارس GIN وقيود. متى تستخدمها ومتى أعمدة وجداول أصح.",
    summaryEn:
      "Relational strictness with document flexibility: JSONB for varying attributes, arrays for small lists, ranges for intervals, with containment operators, GIN indexes, and constraints. When to use them and when columns/tables are more correct.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/datatype-json.html",
    prerequisitesAr: [
      "دروس سابقة: أنواع وقيود واستعلامات.",
      "أساسيات SQL: تطبيع وربط كثير-لكثير.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, constraints, querying.",
      "SQL Fundamentals: normalization, many-to-many junctions.",
    ],
    objectivesAr: [
      "استعلام JSONB استخراجًا واحتواءً ووجودًا.",
      "فهرسة GIN واختيار jsonb_path_ops.",
      "مصفوفات وعوامل وunnest بحدودها.",
      "فترات بنطاقات وعدم تداخل.",
      "قرار عمود أم JSONB أم جدول.",
    ],
    objectivesEn: [
      "Query JSONB extraction, containment, existence.",
      "GIN indexing and choosing jsonb_path_ops.",
      "Arrays, operators, unnest with limits.",
      "Intervals with ranges and non-overlap.",
      "Decision: column, JSONB, or table.",
    ],
    explanationAr: [
      "JSONB ثنائي مفهرس قابل استعلام بخلاف json نصي يحتفظ تنسيقًا وترتيبًا. افتراضيًا JSONB: -> و->> استخراج و@> احتواء و? وجود مفتاح وjsonpath معقد. مرونة بعقد CHECK مفاتيح وأنواع حد أدنى انضباط.",
      "قاعدة معمارية: ما يُستعلم ويُربط ويُقيّد دائمًا عمود أو جدول، ومتغير شكل بصدق كخصائص متنوعة أو حمولة حدث JSONB. دفن علاقات فيه يفقد خارجية وفرادة وربطًا ودين يظهر بأول تقرير.",
      "مصفوفة قائمة صغيرة مرتبة بصف: وسوم بعوامل @> و&& وANY وunnest صفوفًا. كثير-لكثير غنية بخصائص وتاريخ جدول ربط؛ مصفوفة بلا خارجية عناصر ولا منع تكرار سهل.",
      "نطاق فترة بقيمة: tstzrange حجز وnumrange شريحة وdaterange عقد. && تداخل و@> احتواء و-|- تجاور وإقصاء يمنع تداخل مورد. قيمة واحدة تلغي بداية ونهاية متناقضين.",
    ],
    explanationEn: [
      "JSONB is binary indexed queryable unlike text json preserving formatting/order. Default JSONB: ->/->> extraction, @> containment, ? key existence, jsonpath complex. Flexibility with CHECK contract on keys/types for minimum discipline.",
      "Architectural rule: always queried/joined/constrained is column/table; genuinely varying shape like diverse attributes or event payload is JSONB. Burying relations loses foreign keys, uniqueness, joins—debt at first serious report.",
      "Array is a small ordered list in a row: tags with @>, &&, ANY, unnest to rows. Rich many-to-many with attributes/history needs junction; arrays have no element foreign keys or easy duplicate prevention.",
      "Range is interval as one value: tstzrange booking, numrange band, daterange contract. && overlap, @> containment, -|- adjacency, exclusion prevents resource overlap. One value eliminates contradictory start/end.",
    ],
    sections: [
      {
        title: {
          ar: "JSONB لخصائص متنوعة",
          en: "JSONB for diverse attributes",
        },
        paragraphs: {
          ar: [
            "كتاب مؤلف وصفحات وهاتف ذاكرة وشاشة: مشترك أعمدة ومتغير attributes. احتواء يجد ذاكرة معينة وGIN يسرّع.",
            "->> نص مقارنة وعرض و-> إبقاء JSON. تحويل صريح حسابًا (attributes->>'pages')::int بحماية قيد من فاسد.",
          ],
          en: [
            "Book author/pages, phone memory/screen: shared columns, varying attributes. Containment finds given memory, GIN speeds it.",
            "->> text for comparison/display, -> keeps JSON. Explicit cast for arithmetic (attributes->>'pages')::int guarded by constraint.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ALTER TABLE app.products ADD COLUMN attributes jsonb NOT NULL DEFAULT '{}';\nUPDATE app.products SET attributes = '{\"memory_gb\": 256, \"color\": \"black\"}'\nWHERE name = 'Phone X';\nSELECT name, attributes->>'color' AS color FROM app.products\nWHERE attributes @> '{\"memory_gb\": 256}';\nCREATE INDEX products_attributes_gin ON app.products USING gin (attributes);",
          explanation: {
            ar: "متغير JSONB واحتواء مفهرس GIN.",
            en: "Varying JSONB, GIN-indexed containment.",
          },
          expectedOutput: "Phone X | black",
        },
        table: {
          title: {
            ar: "قرار: عمود أم JSONB أم جدول؟",
            en: "Decision: column, JSONB, or table?",
          },
          headers: {
            ar: ["الحقيقة", "الاختيار", "لماذا"],
            en: ["Fact", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سعر وحالة وعميل",
                "أعمدة ومفاتيح",
                "استعلام وربط وقيود",
              ],
              cellsEn: [
                "Price/status/customer",
                "Columns/keys",
                "Query, join, constraints",
              ],
            },
            {
              cellsAr: ["خصائص بفئة متغيرة", "JSONB بعقد", "شكل متغير بصدق"],
              cellsEn: [
                "Category-varying attributes",
                "JSONB with contract",
                "Genuinely varying shape",
              ],
            },
            {
              cellsAr: ["بنود بكمية وسعر", "جدول مرتبط", "علاقة بخصائص وتاريخ"],
              cellsEn: [
                "Items quantity/price",
                "Related table",
                "Relation attributes/history",
              ],
            },
            {
              cellsAr: ["وسوم بسيطة", "text[]", "قائمة صغيرة بصف"],
              cellsEn: ["Simple tags", "text[]", "Small list in row"],
            },
            {
              cellsAr: ["حجز أو شريحة", "نطاق", "تداخل واحتواء قيمة"],
              cellsEn: [
                "Booking or band",
                "Range",
                "Overlap/containment one value",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: JSONB بلا عقد",
            en: "Warning: JSONB without contract",
          },
          body: {
            ar: "مفاتيح حرة مكب بيانات؛ افرض إلزامية وأنواعًا بـCHECK أو تحقق كتابة صارم.",
            en: "Free keys become a dump; enforce required keys/types with CHECK or strict write validation.",
          },
        },
      },
      {
        title: { ar: "مصفوفات وسوم وفكها", en: "Tag arrays and unnesting" },
        paragraphs: {
          ar: [
            "وسوم قائمة صغيرة مصفوفة نصية احتواء وGIN. تقرير عدد وسم بـunnest صفوفًا ثم تجميع.",
            "خصائص أو ترجمة أو تاريخ للوسوم ينقلها جدول ربط. مصفوفة مرحلة بسيطة لا بديل علاقة دائم.",
          ],
          en: [
            "Tags small list: text array containment and GIN. Tag counts via unnest rows then aggregation.",
            "Tag attributes/translation/history move to junction. Array is a simple stage, not permanent relation substitute.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ALTER TABLE app.products ADD COLUMN tags text[] NOT NULL DEFAULT '{}';\nUPDATE app.products SET tags = ARRAY['sale','new'] WHERE name = 'Phone X';\nSELECT name FROM app.products WHERE tags @> ARRAY['sale'];\nSELECT tag, COUNT(*) AS products FROM app.products, unnest(tags) AS tag\nGROUP BY tag ORDER BY products DESC;",
          explanation: {
            ar: "وسوم احتواءً وفكًا تجميعًا.",
            en: "Tags by containment and unnest aggregation.",
          },
          expectedOutput: "sale | 1",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: GIN مصفوفات", en: "Tip: GIN for arrays" },
          body: {
            ar: "GIN مصفوفة يسرّع احتواء وتقاطعًا كـJSONB.",
            en: "Array GIN speeds containment/overlap like JSONB.",
          },
        },
      },
      {
        title: { ar: "نطاقات سعرية وحجوزات", en: "Price bands and bookings" },
        paragraphs: {
          ar: [
            "شريحة خصم بمبلغ numrange وبحث محتوي @> واحد. حدود نصف مفتوحة [) فلا تداخل متجاورة.",
            "حجز نطاق وإقصاء درس قيود؛ نطاق يجعل تداخلًا وتجاورًا واحتواء قاعدة لا حساب تطبيق متكرر.",
          ],
          en: [
            "Discount band by amount numrange, containing lookup one @>. Half-open [) bounds so adjacent bands do not overlap.",
            "Booking range/exclusion from constraints lesson; range makes overlap/adjacency/containment database operations, not repeated app math.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE app.discount_bands (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  amount_range numrange NOT NULL,\n  percent numeric(5,2) NOT NULL CHECK (percent >= 0),\n  EXCLUDE USING gist (amount_range WITH &&)\n);\nINSERT INTO app.discount_bands (amount_range, percent) VALUES\n  ('[0,100)', 0), ('[100,500)', 5), ('[500,)', 10);\nSELECT percent FROM app.discount_bands WHERE amount_range @> 250::numeric;",
          explanation: {
            ar: "شرائح لا تتداخل وبحث احتواء مبلغ.",
            en: "Non-overlapping bands, amount containment lookup.",
          },
          expectedOutput: "5.00",
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: حدود نطاق", en: "Note: range bounds" },
          body: {
            ar: "[100,500) تشمل 100 وتستبعد 500؛ وثّق اتفاقًا بكل جدول.",
            en: " [100,500) includes 100 excludes 500; document convention per table.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دفن علاقات JSONB",
          en: "Mistake: burying relations in JSONB",
        },
        body: {
          ar: "معرفات وثيقة بلا خارجية يتامى صامتة؛ علاقة جدول أو مفتاح.",
          en: "Document ids without foreign keys are silent orphans; relation is table/key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة كثير-لكثير غنية",
          en: "Mistake: array for rich many-to-many",
        },
        body: {
          ar: "كمية وسعر وتاريخ جدول ربط؛ مصفوفة بسيطة فقط.",
          en: "Quantity/price/history means junction; array simple only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: JSONB بلا فهرس بضخم",
          en: "Mistake: JSONB no index on huge table",
        },
        body: {
          ar: "احتواء بلا GIN مسح كامل؛ فهرس تصميم لا تحسين لاحق.",
          en: "Containment without GIN full scan; index is design, not later optimization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خصائص بتحقق",
          en: "Exercise: validated attributes",
        },
        prompt: {
          ar: "attributes منتجات بقيد brand نصي عند وجوده واحتواء GIN.",
          en: "Product attributes with text brand constraint when present, GIN containment.",
        },
        requirements: {
          ar: ["CHECK نوع قيمة.", "GIN و@>."],
          en: ["CHECK value type.", "GIN and @>."],
        },
        hint: {
          ar: "jsonb_typeof(attributes->'brand')",
          en: "jsonb_typeof(attributes->'brand')",
        },
        solution: {
          language: "sql",
          code: "ALTER TABLE app.products ADD CONSTRAINT products_brand_text\n  CHECK (NOT (attributes ? 'brand')\n         OR jsonb_typeof(attributes->'brand') = 'string');\nCREATE INDEX IF NOT EXISTS products_attributes_gin\n  ON app.products USING gin (attributes);\nSELECT name FROM app.products WHERE attributes @> '{\"brand\": \"Sanad\"}';",
          explanation: {
            ar: "عقد حد أدنى واحتواء مفهرس.",
            en: "Minimum contract, indexed containment.",
          },
        },
      },
      {
        title: { ar: "تمرين: شرائح وحجز", en: "Exercise: bands and booking" },
        prompt: {
          ar: "شرائح شحن نطاقات وزن لا تتداخل وسعر 2.5 كجم.",
          en: "Shipping weight-range bands non-overlapping, price for 2.5 kg.",
        },
        requirements: {
          ar: ["إقصاء نطاقات.", "احتواء @>."],
          en: ["Range exclusion.", "Containment @>."],
        },
        hint: {
          ar: "EXCLUDE gist weight_range &&",
          en: "EXCLUDE gist weight_range &&",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE app.shipping_bands (\n  weight_range numrange NOT NULL,\n  price numeric(10,2) NOT NULL CHECK (price >= 0),\n  EXCLUDE USING gist (weight_range WITH &&)\n);\nINSERT INTO app.shipping_bands VALUES ('[0,1)', 30), ('[1,5)', 50), ('[5,)', 90);\nSELECT price FROM app.shipping_bands WHERE weight_range @> 2.5::numeric;",
          explanation: {
            ar: "شرائح حصرية وبحث احتواء واحد.",
            en: "Exclusive bands, single containment lookup.",
          },
        },
      },
    ],
    takeawaysAr: [
      "JSONB متغير بعقد وGIN لا بديل علاقات.",
      "مصفوفة بسيطة وغنية جدول ربط.",
      "نطاق فترة قيمة لتداخل واحتواء وتجاور.",
      "@> احتواء موحد JSONB ومصفوفة ونطاق.",
      "يُربط ويُقيّد دائمًا عمود أو جدول.",
    ],
    takeawaysEn: [
      "JSONB varying with contract/GIN, not relation substitute.",
      "Simple array; rich relation junction.",
      "Range interval value for overlap/containment/adjacency.",
      "@> uniform containment JSONB/array/range.",
      "Always joined/constrained is column/table.",
    ],
    glossary: [
      {
        term: "JSONB",
        definition: {
          ar: "JSON ثنائي مفهرس قابل استعلام.",
          en: "Binary indexed queryable JSON.",
        },
      },
      {
        term: "Containment",
        definition: {
          ar: "@> تضمن قيمة أخرى.",
          en: "@> one value contains another.",
        },
      },
      {
        term: "GIN index",
        definition: {
          ar: "مقلوب معمم لقيم مركبة.",
          en: "Generalized inverted index composite values.",
        },
      },
      {
        term: "Range type",
        definition: { ar: "فترة بقيمة واحدة.", en: "Interval as one value." },
      },
      {
        term: "unnest",
        definition: { ar: "فك مصفوفة صفوفًا.", en: "Expand array into rows." },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: JSONB, arrays, ranges\nSELECT name, attributes->>'brand' AS brand, tags\nFROM app.products\nWHERE attributes @> '{\"brand\": \"Sanad\"}' AND tags @> ARRAY['sale'];\nSELECT percent FROM app.discount_bands WHERE amount_range @> 250::numeric;",
    quiz: [
      {
        questionAr: "خصائص تختلف بفئة وتُستعلم احتواءً. الأنسب؟",
        questionEn: "Attributes vary by category, containment queried. Best?",
        optionsAr: [
          "JSONB بعقد وGIN",
          "عمود لكل محتملة",
          "نص حر بلا فهرس",
          "جدول بلا مفاتيح",
        ],
        optionsEn: [
          "JSONB contract and GIN",
          "Column per possible",
          "Free text no index",
          "Table no keys",
        ],
        answer: 0,
        explanationAr: "JSONB متغير بتحقق وفهرس احتواء.",
        explanationEn: "JSONB varying with validation/containment index.",
      },
      {
        questionAr: "بنود بكمية وسعر وتاريخ. التمثيل؟",
        questionEn: "Items quantity/price/history. Modeling?",
        optionsAr: [
          "مصفوفة معرفات",
          "order_items مرتبط",
          "JSONB بطلب",
          "نص فواصل",
        ],
        optionsEn: [
          "Id array",
          "Related order_items",
          "JSONB in order",
          "Comma text",
        ],
        answer: 1,
        explanationAr: "غنية بخصائص جدول مفاتيح وقيود.",
        explanationEn: "Rich attributes need table keys/constraints.",
      },
      {
        questionAr: "شرائح لا تتداخل وبحث مبلغ محتوي. الأداة؟",
        questionEn: "Bands non-overlap, containing amount lookup. Tool?",
        optionsAr: [
          "بداية ونهاية بلا قيد",
          "مصفوفة أسعار",
          "numrange وإقصاء",
          "JSONB حر",
        ],
        optionsEn: [
          "Start/end no constraint",
          "Price array",
          "numrange and exclusion",
          "Free JSONB",
        ],
        answer: 2,
        explanationAr: "نطاق وإقصاء عدم تداخل واحتواء.",
        explanationEn: "Range/exclusion non-overlap/containment.",
      },
      {
        questionAr: "@> بطيء بملايين بلا فهرس. الإصلاح؟",
        questionEn: "@> slow millions no index. Fix?",
        optionsAr: ["LIMIT أكبر", "B-tree اسم", "حذف JSONB", "GIN attributes"],
        optionsEn: [
          "Bigger LIMIT",
          "B-tree name",
          "Delete JSONB",
          "GIN attributes",
        ],
        answer: 3,
        explanationAr: "احتواء JSONB يحتاج GIN لا مسحًا.",
        explanationEn: "JSONB containment needs GIN, not scan.",
      },
    ],
  },
  {
    slug: "full-text-search-trigram",
    titleAr:
      "البحث النصي الكامل (Full-Text Search) وTrigram: بحث منتجات عربي وإنجليزي مرتب بالأهمية",
    titleEn:
      "Full-text search and trigram: Arabic and English product search ranked by relevance",
    summaryAr:
      "بحث بلا محرك خارجي لمعظم تطبيقات: tsvector وtsquery وتجذيع وترتيب أهمية وأوزان وGIN، وpg_trgm لجزئي وأخطاء إملائية بتشابه. بحث منتجات ثنائي سريع مرتب.",
    summaryEn:
      "Search with no external engine for most apps: tsvector, tsquery, stemming, relevance ranking, weights, GIN, plus pg_trgm for substrings and typos by similarity. Fast ranked bilingual product search.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/textsearch.html",
    prerequisitesAr: [
      "دروس سابقة: JSONB وGIN واستعلامات.",
      "أساسيات SQL: LIKE وحدوده بكبير.",
    ],
    prerequisitesEn: [
      "Previous lessons: JSONB, GIN, querying.",
      "SQL Fundamentals: LIKE limits on large tables.",
    ],
    objectivesAr: [
      "tsvector حقول موزونة مولّد مفهرس.",
      "tsquery عبارات وts_rank أهمية.",
      "عربية وإنجليزية وتجذيع بوعي.",
      "pg_trgm جزئي وتشابه وأخطاء.",
      "قرار بحث PostgreSQL أم خارجي.",
    ],
    objectivesEn: [
      "Weighted generated indexed tsvector.",
      "tsquery phrases and ts_rank relevance.",
      "Arabic/English and stemming deliberately.",
      "pg_trgm substring, similarity, typos.",
      "Decision: PostgreSQL or external search.",
    ],
    explanationAr: [
      "بحث كامل يحوّل نصًا tsvector كلمات مجذعة بمواضع واستعلامًا tsquery بعوامل وعبارات. تجذيع يقابل running وrun بلغة. simple بلا تجذيع أو وقف بداية عربية محدودة تجذيع، مع تطبيع همزات وتاء عند حاجة تطبيق أو دالة.",
      "أوزان تجعل اسمًا أهم وصف: setweight A-D وts_rank يرتب. tsvector مولّد مخزن وGIN سريع محدث ذريًا كل تعديل بلا مزامنة خارجية تنكسر صامتة.",
      "pg_trgm ثلاثيات أحرف وتشابه؛ يسرّع ILIKE جزئيًا GIN/GiST ويجد قريبًا رغم خطأ بعامل %. مكمل كامل لا بديل: كلمات وعبارات وترتيب مقابل جزئي وتشابه.",
      "محرك خارجي تجميع متقدم وتوسع أفقي وتحليل أعمق، لكن نظام ثانٍ بمزامنة واتساق متأخر وتشغيل. ابدأ PostgreSQL حتى حاجة مقاسة حجمًا وزمنًا وميزات مفقودة فعلًا.",
    ],
    explanationEn: [
      "Full-text converts text to tsvector stemmed words with positions and query to tsquery operators/phrases. Stemming meets running/run per language. simple has no stemming/stop words, a start for Arabic with limited stemming, plus hamza/ta normalization in app/function when needed.",
      "Weights make name matter over description: setweight A-D, ts_rank orders. Stored generated tsvector plus GIN is fast and atomically current per update, no silently breaking external sync.",
      "pg_trgm character trigrams and similarity; speeds substring ILIKE via GIN/GiST and finds near names despite typos with %. Complement, not substitute: words/phrases/ranking versus substring/similarity.",
      "External engine adds advanced aggregation, horizontal scale, deeper analysis, but a second system with sync, eventual consistency, operations. Start PostgreSQL until measured volume/latency/missing features prove need.",
    ],
    sections: [
      {
        title: {
          ar: "عمود بحث موزون مفهرس",
          en: "Weighted indexed search column",
        },
        paragraphs: {
          ar: [
            "اسم A ووصف B tsvector مولّد؛ تعديل يحدّث بحثًا ذريًا. simple كما هي وenglish تجذّع إنجليزية؛ ثنائي يجمع أو يختار بوعي.",
            "GIN tsvector مطابقة tsquery مفهرسة لا مسح. راقب حجم فهرس وزمن كتابة كأي فهرس.",
          ],
          en: [
            "Name A description B generated tsvector; update refreshes search atomically. simple as-is, english stems English; bilingual combines or chooses deliberately.",
            "GIN on tsvector makes tsquery indexed, not scan. Monitor index size/write cost like any index.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ALTER TABLE app.products ADD COLUMN description text NOT NULL DEFAULT '';\nALTER TABLE app.products ADD COLUMN search_vector tsvector\n  GENERATED ALWAYS AS (\n    setweight(to_tsvector('simple', name), 'A') ||\n    setweight(to_tsvector('simple', description), 'B')\n  ) STORED;\nCREATE INDEX products_search_gin ON app.products USING gin (search_vector);",
          explanation: {
            ar: "موزون مولّد مفهرس يحدث ذريًا.",
            en: "Weighted generated indexed, atomic updates.",
          },
          expectedOutput: "CREATE INDEX",
        },
        table: {
          title: { ar: "قرار: أي بحث؟", en: "Decision: which search?" },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كلمات وعبارات وأهمية",
                "tsvector كامل",
                "تجذيع وأوزان وrank",
              ],
              cellsEn: [
                "Words/phrases/relevance",
                "Full-text tsvector",
                "Stemming, weights, rank",
              ],
            },
            {
              cellsAr: ["جزء أو خطأ إملائي", "pg_trgm تشابه", "ثلاثيات قرب"],
              cellsEn: [
                "Substring or typo",
                "pg_trgm similarity",
                "Trigram closeness",
              ],
            },
            {
              cellsAr: [
                "بريد دقيق غير حساس",
                "citext أو lower مفهرس",
                "مطابقة لا بحث",
              ],
              cellsEn: [
                "Exact insensitive email",
                "citext/indexed lower",
                "Match, not search",
              ],
            },
            {
              cellsAr: ["تجميع واجهات وتوسع ضخم", "محرك خارجي", "حاجة مقاسة"],
              cellsEn: [
                "Facets/huge scale",
                "External engine",
                "Measured need",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: websearch_to_tsquery",
            en: "Tip: websearch_to_tsquery",
          },
          body: {
            ar: "إدخال حر يفهم اقتباسًا ونفيًا ولا ينكسر برموز.",
            en: "Free input understands quotes/negation, does not break on symbols.",
          },
        },
      },
      {
        title: { ar: "استعلام مرتب أهمية", en: "Relevance-ranked query" },
        paragraphs: {
          ar: [
            "@@ يطابق وts_rank يرتب اسمًا فوق وصف وتكرار وقرب درجة. أهم أولًا لا أحدث افتراضي بحث.",
            "ts_headline مقتطف مظلل؛ عقّم مخرجات واجهة كأي نص مستخدم ضد HTML.",
          ],
          en: [
            "@@ matches, ts_rank orders name over description, repetition/proximity score. Most relevant first, not newest by default.",
            "ts_headline highlighted snippet; sanitize UI output like any user text against HTML injection.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, ts_rank(search_vector, q) AS rank,\n       ts_headline('simple', description, q) AS snippet\nFROM app.products, websearch_to_tsquery('simple', 'postgres book') q\nWHERE search_vector @@ q\nORDER BY rank DESC LIMIT 20;",
          explanation: {
            ar: "مطابقة وأهمية ومقتطف باستعلام.",
            en: "Matching, relevance, snippet in one query.",
          },
          expectedOutput: "PostgreSQL in Practice | 0.6",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا لصق tsquery",
            en: "Security: never glue tsquery",
          },
          body: {
            ar: "إدخال معامل مربوط بـwebsearch؛ لصق SQL حقن كلاسيكي.",
            en: "Bound parameter through websearch; gluing SQL is classic injection.",
          },
        },
      },
      {
        title: {
          ar: "Trigram جزئي وأخطاء",
          en: "Trigram substrings and typos",
        },
        paragraphs: {
          ar: [
            "postgrs خطأ أو phone داخل كلمة: pg_trgm GIN يسرّع ILIKE وتشابه % وsimilarity أقرب ترتيبًا.",
            "عتبة تشابه ضبط: منخفضة ضجيج وعالية تفقد تصحيحًا. قس بيانات وأخطاء فعلية.",
          ],
          en: [
            "postgrs typo or phone inside word: pg_trgm GIN speeds ILIKE, % similarity and similarity() closest ordering.",
            "Similarity threshold tunable: low noise, high loses corrections. Measure real data/typos.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE EXTENSION IF NOT EXISTS pg_trgm;\nCREATE INDEX products_name_trgm ON app.products USING gin (name gin_trgm_ops);\nSELECT name, similarity(name, 'postgrs') AS sim\nFROM app.products WHERE name % 'postgrs'\nORDER BY sim DESC LIMIT 5;",
          explanation: {
            ar: "امتداد وفهرس وتشابه يصحح خطأ.",
            en: "Extension, index, similarity correcting typo.",
          },
          expectedOutput: "PostgreSQL in Practice | 0.45",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: امتداد صلاحية",
            en: "Note: extension privilege",
          },
          body: {
            ar: "إنشاء يحتاج صلاحية وقد يقيده سحابي؛ تحقق مسموحًا مبكرًا.",
            en: "Creation needs privilege, cloud may restrict; check allowed early.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: LIKE بحث رئيسي",
          en: "Mistake: LIKE as main search",
        },
        body: {
          ar: "مسح كامل بلا أهمية أو تجذيع؛ كامل وtrigram لهذا.",
          en: "Full scan no relevance/stemming; full-text/trigram exist for this.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: tsvector مهمة خارجية",
          en: "Mistake: external-job tsvector",
        },
        body: {
          ar: "مزامنة تنكسر صامتة ونتائج قديمة؛ مولّد ذري.",
          en: "Sync silently breaks, stale results; generated atomic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خارجي قبل حاجة",
          en: "Mistake: external before need",
        },
        body: {
          ar: "نظام ثانٍ مزامنة واتساق وتشغيل؛ ابدأ وقس.",
          en: "Second system sync/consistency/ops; start and measure.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: بحث موزون", en: "Exercise: weighted search" },
        prompt: {
          ar: "عمود مولّد اسم ووصف وزنين وGIN وعبارة مستخدم أهمية.",
          en: "Generated name/description two weights, GIN, user phrase by relevance.",
        },
        requirements: {
          ar: ["setweight وwebsearch.", "ts_rank وحد."],
          en: ["setweight and websearch.", "ts_rank and limit."],
        },
        hint: { ar: "اسم A ووصف B.", en: "Name A description B." },
        solution: {
          language: "sql",
          code: "SELECT name, ts_rank(search_vector, q) AS rank\nFROM app.products, websearch_to_tsquery('simple', 'كتاب postgres') q\nWHERE search_vector @@ q\nORDER BY rank DESC LIMIT 20;",
          explanation: {
            ar: "عربي وإنجليزي مختلط اسم أولًا.",
            en: "Mixed Arabic/English, name first.",
          },
        },
      },
      {
        title: { ar: "تمرين: اقتراح تصحيح", en: "Exercise: typo suggestion" },
        prompt: {
          ar: "بلا نتائج اقترح أقرب خمسة أسماء تشابهًا فوق عتبة.",
          en: "No results: suggest five closest names by similarity above threshold.",
        },
        requirements: {
          ar: ["% وsimilarity.", "أقرب ترتيبًا."],
          en: ["% and similarity().", "Closest ordering."],
        },
        hint: {
          ar: "similarity(name, $1) مربوط.",
          en: "similarity(name, $1) bound.",
        },
        solution: {
          language: "sql",
          code: "SELECT name, similarity(name, $1) AS sim\nFROM app.products WHERE name % $1\nORDER BY sim DESC LIMIT 5;",
          explanation: {
            ar: "تصحيح تشابه ثلاثي مفهرس.",
            en: "Indexed trigram correction suggestions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "tsvector موزون مولّد وGIN سريع ذري.",
      "websearch آمن وts_rank أهمية.",
      "عربية simple وتطبيع مقصود حاجة.",
      "pg_trgm جزئي وأخطاء مكمل كامل.",
      "خارجي حاجة مقاسة لا افتراضية.",
    ],
    takeawaysEn: [
      "Weighted generated tsvector/GIN fast atomic.",
      "websearch safe, ts_rank relevance.",
      "Arabic simple, deliberate normalization when needed.",
      "pg_trgm substrings/typos complements full-text.",
      "External on measured, not assumed, need.",
    ],
    glossary: [
      {
        term: "tsvector",
        definition: {
          ar: "كلمات مجذعة بمواضع مفهرسة.",
          en: "Stemmed words positions indexed.",
        },
      },
      {
        term: "tsquery",
        definition: {
          ar: "بحث عوامل وعبارات.",
          en: "Search operators/phrases.",
        },
      },
      {
        term: "Stemming",
        definition: { ar: "تجذيع رد لأصل.", en: "Reduce word to root." },
      },
      {
        term: "Trigram",
        definition: {
          ar: "ثلاثية أحرف تشابه.",
          en: "Character triple similarity.",
        },
      },
      {
        term: "Relevance rank",
        definition: {
          ar: "درجة أهمية ترتيب نتائج.",
          en: "Relevance score ordering results.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: full-text and trigram search\nSELECT name, ts_rank(search_vector, q) AS rank\nFROM app.products, websearch_to_tsquery('simple', 'postgres book') q\nWHERE search_vector @@ q\nORDER BY rank DESC LIMIT 20;\nSELECT name, similarity(name, 'postgrs') AS sim\nFROM app.products WHERE name % 'postgrs'\nORDER BY sim DESC LIMIT 5;",
    quiz: [
      {
        questionAr: "اسم يتفوق وصفًا ترتيبًا. آلية؟",
        questionEn: "Name outranks description. Mechanism?",
        optionsAr: [
          "setweight وts_rank",
          "ORDER BY name",
          "LIMIT أصغر",
          "B-tree",
        ],
        optionsEn: [
          "setweight and ts_rank",
          "ORDER BY name",
          "Smaller LIMIT",
          "B-tree",
        ],
        answer: 0,
        explanationAr: "أوزان حقول درجة أهمية اسم فوق وصف.",
        explanationEn: "Field weights relevance score name over description.",
      },
      {
        questionAr: "postgrs خطأ واقتراح قريب. أداة؟",
        questionEn: "postgrs typo, close suggestion. Tool?",
        optionsAr: ["كامل وحده", "pg_trgm similarity", "DISTINCT ON", "UPSERT"],
        optionsEn: [
          "Full-text alone",
          "pg_trgm similarity",
          "DISTINCT ON",
          "UPSERT",
        ],
        answer: 1,
        explanationAr: "ثلاثي يقيس قرب أسماء رغم أخطاء.",
        explanationEn: "Trigram measures name closeness despite typos.",
      },
      {
        questionAr: "بحث يتخلف تعديلات بمهمة ليلية. جذري؟",
        questionEn: "Search lags updates nightly job. Root fix?",
        optionsAr: ["حذف بحث", "مهمة ساعة", "tsvector مولّد مخزن", "نسخ يدوي"],
        optionsEn: [
          "Remove search",
          "Hourly job",
          "Stored generated tsvector",
          "Manual copy",
        ],
        answer: 2,
        explanationAr: "مولّد يحدث ذريًا كل تعديل صف.",
        explanationEn: "Generated updates atomically per row change.",
      },
      {
        questionAr: "متى خارجي متخصص؟",
        questionEn: "When specialized external?",
        optionsAr: [
          "أول يوم دائمًا",
          "إعجاب فريق",
          "حاجة مقاسة تتجاوز PostgreSQL",
          "أول بطيء",
        ],
        optionsEn: [
          "Day one always",
          "Team likes it",
          "Measured need exceeds PostgreSQL",
          "First slow query",
        ],
        answer: 3,
        explanationAr: "قياس حجم وزمن وميزات مفقودة فعلًا.",
        explanationEn: "Measure volume, latency, genuinely missing features.",
      },
    ],
  },
  {
    slug: "views-cte-window-analytics",
    titleAr:
      "الطرق (Views) وCTE والنوافذ (Window Functions): تحليلات متجر متقدمة ومشروع وحدة",
    titleEn:
      "Views, CTEs, and window functions: advanced store analytics and a unit project",
    summaryAr:
      "ختام وحدة أولى مشروع تحليلات: طرق عادية ومادية بتحديث متزامن، CTE مادية ومدمجة بوعي مخطط، نوافذ ترتيب وتراكمي وLAG، وتجميع مجموعات. تقارير إيراد ونمو واحتفاظ متجر.",
    summaryEn:
      "Unit one closes with analytics project: regular/materialized views concurrent refresh, materialized/inlined CTEs planner-aware, ranking/running/LAG windows, grouping sets. Store revenue, growth, retention reports.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/queries-with.html",
    prerequisitesAr: [
      "أساسيات SQL: CTE ونوافذ وتجميع.",
      "وحدة: متجر أنواع وJSONB وبحث.",
    ],
    prerequisitesEn: [
      "SQL Fundamentals: CTEs, windows, aggregation.",
      "Unit: store types, JSONB, search.",
    ],
    objectivesAr: [
      "عادية ومادية وتحديث متزامن.",
      "CTE مادية ومدمجة أثر مخطط.",
      "نوافذ ترتيب وتراكمي ونمو LAG.",
      "GROUPING SETS وROLLUP مستويات.",
      "مشروع تحليلات متسق إجماليات موثق.",
    ],
    objectivesEn: [
      "Regular/materialized and concurrent refresh.",
      "Materialized/inlined CTE planner effects.",
      "Ranking, running, LAG growth windows.",
      "GROUPING SETS and ROLLUP levels.",
      "Consistent-totals documented analytics project.",
    ],
    explanationAr: [
      "عادية استعلام مسمى كل قراءة حديثة بتكلفة استعلامها. مادية نتيجة مخزنة جدولًا قراءة سريعة قديمة حتى تحديث. حداثة مقاسة: لوحة ساعة مادية ورصيد لحظي عادية أو جدول.",
      "CTE حديث تُدمج افتراضيًا فيعيد مخطط ترتيبًا ودفع شروط، وMATERIALIZED حساب مرة حاجز تحسين. دمج أسرع غالبًا ومادية إعادة مكلفة أو منع إعادة. لا تعويذة أداء بلا EXPLAIN وحدة تالية.",
      "نوافذ عبر مرتبطة بلا طي: row_number وrank وتراكمي إطار وLAG سابق نموًا. إطار افتراضي ORDER BY يجمع أقرانًا متعادلين فحدد ROWS تراكميًا حتميًا.",
      "GROUPING SETS مستويات مرور واحد فئة وشهر وفئة وإجمالي بدل UNION ثلاثة. ROLLUP هرمي وCUBE تركيبات. اتساق مرور بيانات نفسها.",
    ],
    explanationEn: [
      "Regular view named query each read, fresh at query cost. Materialized stored result table-like, fast stale until refresh. Measured freshness: hourly dashboard materialized, live balance regular/table.",
      "Modern CTEs inline by default, planner reorders/pushes conditions; MATERIALIZED computes once as optimization fence. Inline usually faster, materialized expensive reuse/prevent recompute. No performance charm without EXPLAIN next unit.",
      "Windows across related rows without collapsing: row_number/rank, framed running, LAG previous growth. Default ORDER BY frame groups tied peers, specify ROWS deterministic running.",
      "GROUPING SETS levels one pass category-month, category, grand total instead of UNION three. ROLLUP hierarchical, CUBE combinations. Consistency one pass same data.",
    ],
    sections: [
      {
        title: { ar: "مادية إيراد يومي", en: "Materialized daily revenue" },
        paragraphs: {
          ar: [
            "يومي يُقرأ كثيرًا ويتغير بطء: مادية فريد يوم تحديث متزامن لا يقفل قراءة. حداثة وقت تحديث معروض.",
            "متزامن يحتاج فريدًا ويكلف أكثر؛ جدولة حداثة مطلوبة لا دقيقة عبثًا.",
          ],
          en: [
            "Daily read often, changes slowly: materialized unique day concurrent refresh no read lock. Freshness last-refresh shown.",
            "Concurrent needs unique and costs more; schedule required freshness, not every minute pointlessly.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE MATERIALIZED VIEW reporting.daily_revenue AS\nSELECT date_trunc('day', created_at AT TIME ZONE 'Africa/Cairo')::date AS day,\n       COUNT(*) AS orders, SUM(total) AS revenue\nFROM app.orders WHERE status = 'paid'\nGROUP BY 1;\nCREATE UNIQUE INDEX daily_revenue_day_idx ON reporting.daily_revenue (day);\nREFRESH MATERIALIZED VIEW CONCURRENTLY reporting.daily_revenue;",
          explanation: {
            ar: "يومي مخزن متزامن بلا قفل قراءة.",
            en: "Stored daily concurrent, no read lock.",
          },
          expectedOutput: "REFRESH MATERIALIZED VIEW",
        },
        table: {
          title: {
            ar: "قرار: عادية أم مادية أم جدول؟",
            en: "Decision: regular, materialized, or table?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["رصيد لحظي دقيق", "عادية أو جدول", "حداثة كل قراءة"],
              cellsEn: [
                "Exact live balance",
                "Regular/table",
                "Freshness every read",
              ],
            },
            {
              cellsAr: ["لوحة إيراد ساعة", "مادية", "سريعة حداثة موثقة"],
              cellsEn: [
                "Hourly revenue dashboard",
                "Materialized",
                "Fast documented freshness",
              ],
            },
            {
              cellsAr: ["تبسيط متكرر", "عادية", "اسم بلا تخزين"],
              cellsEn: ["Simplify repeated", "Regular", "Name no storage"],
            },
            {
              cellsAr: ["حالة تعدل معاملات", "جدول حقيقي", "قيود كتابة ذرية"],
              cellsEn: [
                "Transactional business state",
                "Real table",
                "Constraints atomic writes",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حداثة مادية",
            en: "Warning: materialized freshness",
          },
          body: {
            ar: "قديمة بين تحديثات؛ اعرض وقتًا ولا قرار لحظي مخزون.",
            en: "Stale between refreshes; show time, no live stock decision.",
          },
        },
      },
      {
        title: { ar: "نمو شهري LAG", en: "Monthly growth LAG" },
        paragraphs: {
          ar: [
            "شهري وسابق ونسبة نمو استعلام تقويم بلا فجوات. قسمة صفر سابق NULLIF حماية.",
            "تراكمي ROWS حتمي وترتيب زمني وكاسر تعادل صحة.",
          ],
          en: [
            "Monthly, previous, growth percentage gapless calendar query. Zero previous division NULLIF guard.",
            "Deterministic ROWS cumulative, time order/tiebreaker correctness.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH monthly AS (\n  SELECT date_trunc('month', day)::date AS month, SUM(revenue) AS revenue\n  FROM reporting.daily_revenue GROUP BY 1\n)\nSELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,\n       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))\n             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2) AS growth_pct,\n       SUM(revenue) OVER (ORDER BY month ROWS UNBOUNDED PRECEDING) AS cumulative\nFROM monthly ORDER BY month;",
          explanation: {
            ar: "نمو وتراكمي شهري نوافذ يومي.",
            en: "Monthly growth/cumulative windows over daily.",
          },
          expectedOutput: "month | revenue | growth_pct",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: نافذة مسماة", en: "Tip: named window" },
          body: {
            ar: "WINDOW مرة إعادة تقسيم وترتيب أوضح أخطاء أقل.",
            en: "Define WINDOW once, reuse partition/order clearer fewer errors.",
          },
        },
      },
      {
        title: { ar: "تجميع متعدد مستويات", en: "Multi-level grouping" },
        paragraphs: {
          ar: [
            "فئة وشهر وفئة وإجمالي مرور GROUPING SETS وgrouping يميز إجماليًا فراغًا حقيقيًا.",
            "مشروع يجمع طرقًا وCTE ونوافذ وتجميعًا وتحقق إجمالي مستويات مجموع بنود. اتساق قبول لا زخرفة.",
          ],
          en: [
            "Category-month, category, grand total one GROUPING SETS pass, grouping() marks totals vs real empty.",
            "Project combines views, CTEs, windows, grouping, verifies level totals item sum. Consistency acceptance, not decoration.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT p.category_id,\n       date_trunc('month', o.created_at)::date AS month,\n       SUM(oi.line_total) AS revenue,\n       grouping(p.category_id, date_trunc('month', o.created_at)) AS grp\nFROM app.orders o\nJOIN app.order_items oi ON oi.order_id = o.id\nJOIN app.products p ON p.id = oi.product_id\nWHERE o.status = 'paid'\nGROUP BY GROUPING SETS ((p.category_id, date_trunc('month', o.created_at)),\n                        (p.category_id), ())\nORDER BY p.category_id NULLS LAST, month NULLS LAST;",
          explanation: {
            ar: "ثلاثة مستويات مرور متسق.",
            en: "Three levels one consistent pass.",
          },
          expectedOutput: "category_id | month | revenue | grp",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مادية بقصد",
            en: "Note: materialized on purpose",
          },
          body: {
            ar: "MATERIALIZED حاجز؛ إعادة مكلفة مثبتة قياسًا لا افتراضيًا.",
            en: "MATERIALIZED fence; measured expensive reuse, not default.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مادية قرار لحظي",
          en: "Mistake: materialized live decision",
        },
        body: {
          ar: "مخزون قديم يبيع غير موجود؛ حداثة اختيار.",
          en: "Stale stock sells nonexistent; freshness selection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطار افتراضي تراكمي",
          en: "Mistake: default running frame",
        },
        body: {
          ar: "أقران متعادلون يجمعون قفزًا؛ ROWS وكاسر.",
          en: "Tied peers group jump; ROWS/tiebreaker.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مادية تعويذة أداء",
          en: "Mistake: materialized performance charm",
        },
        body: {
          ar: "حاجز يمنع دفعًا ويبطئ؛ EXPLAIN قبل وبعد.",
          en: "Fence blocks pushdown slows; EXPLAIN before/after.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مشروع تحليلات",
          en: "Exercise: analytics project",
        },
        prompt: {
          ar: "يومي مادي ونمو LAG وأفضل منتج فئة نافذة واتساق إجماليات.",
          en: "Materialized daily, LAG growth, top product category window, total consistency.",
        },
        requirements: {
          ar: ["متزامن فريد.", "تحقق إجمالي بنود."],
          en: ["Concurrent unique.", "Verify total item sum."],
        },
        hint: {
          ar: "row_number PARTITION category revenue DESC",
          en: "row_number PARTITION category revenue DESC",
        },
        solution: {
          language: "sql",
          code: "WITH product_revenue AS (\n  SELECT p.category_id, p.name, SUM(oi.line_total) AS revenue,\n         row_number() OVER (PARTITION BY p.category_id\n                            ORDER BY SUM(oi.line_total) DESC, p.id) AS rn\n  FROM app.order_items oi JOIN app.products p ON p.id = oi.product_id\n  GROUP BY p.category_id, p.id, p.name\n)\nSELECT category_id, name, revenue FROM product_revenue WHERE rn = 1;",
          explanation: {
            ar: "أفضل فئة ترتيب كاسر تعادل.",
            en: "Top category ranking tiebreaker.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجميع هرمي",
          en: "Exercise: hierarchical grouping",
        },
        prompt: {
          ar: "سنة وشهر وفئة فرعية وعامة ROLLUP وgrouping إجماليات.",
          en: "Year/month/category subtotals/grand ROLLUP, grouping totals.",
        },
        requirements: {
          ar: ["ROLLUP هرمي.", "grouping تمييز."],
          en: ["Hierarchical ROLLUP.", "grouping() marking."],
        },
        hint: {
          ar: "GROUP BY ROLLUP (year, month, category)",
          en: "GROUP BY ROLLUP (year, month, category)",
        },
        solution: {
          language: "sql",
          code: "SELECT EXTRACT(YEAR FROM o.created_at)::int AS year,\n       EXTRACT(MONTH FROM o.created_at)::int AS month,\n       p.category_id, SUM(oi.line_total) AS revenue,\n       grouping(EXTRACT(YEAR FROM o.created_at),\n                EXTRACT(MONTH FROM o.created_at), p.category_id) AS grp\nFROM app.orders o\nJOIN app.order_items oi ON oi.order_id = o.id\nJOIN app.products p ON p.id = oi.product_id\nGROUP BY ROLLUP (1, 2, 3) ORDER BY 1, 2, 3;",
          explanation: {
            ar: "هرمية مرور متسق.",
            en: "Hierarchical one consistent pass.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عادية حديثة ومادية سريعة حداثة موثقة.",
      "CTE دمج افتراضي ومادية حاجز قصد قياس.",
      "نوافذ ترتيب نمو تراكمي إطارات حتمية.",
      "GROUPING SETS مستويات مرور متسق.",
      "مشروع قبول اتساق لا شكل فقط.",
    ],
    takeawaysEn: [
      "Regular fresh, materialized fast documented freshness.",
      "CTE inline default, materialized deliberate measured fence.",
      "Ranking/growth/cumulative deterministic frames.",
      "GROUPING SETS levels consistent pass.",
      "Project acceptance consistency, not shape alone.",
    ],
    glossary: [
      {
        term: "Materialized view",
        definition: {
          ar: "نتيجة مخزنة تحدث دوريًا.",
          en: "Stored result periodic refresh.",
        },
      },
      {
        term: "Concurrent refresh",
        definition: {
          ar: "تحديث لا يقفل قراءة.",
          en: "Refresh not blocking reads.",
        },
      },
      {
        term: "Window frame",
        definition: { ar: "إطار صفوف نافذة.", en: "Window row frame." },
      },
      {
        term: "Grouping sets",
        definition: {
          ar: "تجميع متعدد مستويات.",
          en: "Multi-level grouping combinations.",
        },
      },
      {
        term: "CTE materialization",
        definition: {
          ar: "حساب مرة حاجز مخطط.",
          en: "Compute once planner fence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: analytics windows\nWITH monthly AS (\n  SELECT date_trunc('month', day)::date AS month, SUM(revenue) AS revenue\n  FROM reporting.daily_revenue GROUP BY 1\n)\nSELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,\n       SUM(revenue) OVER (ORDER BY month ROWS UNBOUNDED PRECEDING) AS cumulative\nFROM monthly ORDER BY month;",
    quiz: [
      {
        questionAr: "لوحة آلاف قراءات وحداثة ساعة مقبولة. الأنسب؟",
        questionEn: "Dashboard thousands reads hourly freshness ok. Best?",
        optionsAr: ["مادية متزامن", "خام كل قراءة", "جدول بلا فهرس", "JSONB"],
        optionsEn: [
          "Materialized concurrent",
          "Raw every read",
          "Table no index",
          "JSONB",
        ],
        answer: 0,
        explanationAr: "تخزين متزامن سرعة حداثة موثقة.",
        explanationEn: "Stored concurrent speed documented freshness.",
      },
      {
        questionAr: "تراكمي يقفز تعادل تواريخ. سبب وإصلاح؟",
        questionEn: "Running jumps tied dates. Cause/fix?",
        optionsAr: [
          "فهرس مفقود",
          "افتراضي أقران؛ ROWS وكاسر",
          "LAG خاطئة",
          "مادية",
        ],
        optionsEn: [
          "Missing index",
          "Default peers; ROWS/tiebreaker",
          "Wrong LAG",
          "Materialized",
        ],
        answer: 1,
        explanationAr: "RANGE افتراضي أقران دفعة.",
        explanationEn: "Default RANGE tied peers at once.",
      },
      {
        questionAr: "مادية أبطأت سريعًا. تفسير؟",
        questionEn: "Materialized slowed fast query. Explanation?",
        optionsAr: ["بيانات حتمًا", "فهرس حذف", "حاجز منع دفع دمج", "شبكة"],
        optionsEn: [
          "Data certainly",
          "Index dropped",
          "Fence blocked pushdown/inline",
          "Network",
        ],
        answer: 2,
        explanationAr: "تمنع إعادة ترتيب ودفع داخل CTE.",
        explanationEn: "Blocks reordering/pushdown into CTE.",
      },
      {
        questionAr: "فئة وشهر وفئة وإجمالي متسق مرور. أداة؟",
        questionEn: "Category-month/category/grand consistent pass. Tool?",
        optionsAr: ["ثلاثة منفصلة", "LAG", "بحث نصي", "GROUPING SETS"],
        optionsEn: ["Three separate", "LAG", "Full-text", "GROUPING SETS"],
        answer: 3,
        explanationAr: "مجموعات مستويات مرور واحد.",
        explanationEn: "Grouping sets levels one pass.",
      },
    ],
  },
];
