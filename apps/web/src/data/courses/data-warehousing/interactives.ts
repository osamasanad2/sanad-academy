import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Data Warehousing lessons (first lesson, grain, star, SCD2, loading, quality, capstone). */
export const dataWarehousingLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "data-warehousing/what-is-data-warehouse-oltp-vs-olap": {
    title: {
      ar: "محاكاة: من بيع لحظي إلى تقرير (OLTP to BI Flow)",
      en: "Simulation: from instant sale to report",
    },
    intro: {
      ar: "تابع طلب شراء من نظام البيع التشغيلي عبر الاستخراج والتحويل إلى نجمة مستودع ثم لوحة ذكاء أعمال، ولاحظ لماذا لا يسأل المدير نظام البيع مباشرة.",
      en: "Follow a purchase order from the operational sales system through extraction and transformation into a warehouse star and a BI dashboard, and see why managers never query the sales system directly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نظام البيع (OLTP)",
          en: "Sales system (OLTP)",
        },
        role: {
          ar: "عمليات صغيرة لحظية",
          en: "Small instant operations",
        },
        detail: {
          ar: "إنشاء طلب وخصم مخزون وتأكيد دفع بالمللي ثانية لعملاء ينتظرون؛ بيانات حالية تحدث فوق نفسها.",
          en: "Create order, decrement stock, confirm payment in milliseconds for waiting customers; current data overwritten in place.",
        },
        examples: ["order 100", "paid", "stock -1"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الاستخراج والتحويل (ETL/ELT)",
          en: "Extract and transform (ETL/ELT)",
        },
        role: {
          ar: "نسخ وتنظيف وتوحيد",
          en: "Copy, clean, unify",
        },
        detail: {
          ar: "تنسخ البيانات دوريًا إلى تجهيز خام ثم تنظف وتوحد بSQL؛ لا يزاحم سؤال تحليلي عميلًا يدفع.",
          en: "Data copies periodically to raw staging, then cleans and unifies in SQL; no analytical question competes with a paying customer.",
        },
        examples: ["nightly load", "staging", "clean"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نجمة المستودع (Star Schema)",
          en: "Warehouse star",
        },
        role: {
          ar: "حقائق أرقام وأبعاد وصف",
          en: "Fact numbers, dimension description",
        },
        detail: {
          ar: "بند البيع حقيقة بكمية وقيمة، حوله أبعاد منتج وعميل وفرع وتاريخ بتاريخ محفوظ لا يمحى.",
          en: "The sales line is a fact with quantity and amount, surrounded by product, customer, branch, and date dimensions with preserved history.",
        },
        examples: ["fact_sales", "dim_product", "dim_date"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "سؤال تحليلي (OLAP)",
          en: "Analytical question (OLAP)",
        },
        role: {
          ar: "تجميع عبر التاريخ",
          en: "Aggregation over history",
        },
        detail: {
          ar: "مبيعات كل فئة شهريًا لثلاث سنوات: مسح وتجميع آمن بعيدًا عن ذروة البيع.",
          en: "Sales per category monthly for three years: safe scan and aggregation away from peak selling.",
        },
        examples: ["GROUP BY category", "3 years", "revenue"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "لوحة ذكاء أعمال (BI)",
          en: "BI dashboard",
        },
        role: {
          ar: "قرار برقم موثوق",
          en: "Decision with a trusted number",
        },
        detail: {
          ar: "المدير يقرأ لوحة من المستودع لا من نظام البيع؛ رقم واحد بتاريخ كامل وبلا إبطاء عملاء.",
          en: "The manager reads a dashboard from the warehouse, not the sales system; one number, full history, no slowing customers.",
        },
        examples: ["dashboard", "KPI", "decision"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نظام البيع (OLTP)",
          en: "1 · Sales system (OLTP)",
        },
        body: {
          ar: "إنشاء طلب وخصم مخزون وتأكيد دفع بالمللي ثانية لعملاء ينتظرون؛ بيانات حالية تحدث فوق نفسها.",
          en: "Create order, decrement stock, confirm payment in milliseconds for waiting customers; current data overwritten in place.",
        },
        nodeIndex: 0,
        payload: "order 100",
      },
      {
        title: {
          ar: "2 · الاستخراج والتحويل (ETL/ELT)",
          en: "2 · Extract and transform (ETL/ELT)",
        },
        body: {
          ar: "تنسخ البيانات دوريًا إلى تجهيز خام ثم تنظف وتوحد بSQL؛ لا يزاحم سؤال تحليلي عميلًا يدفع.",
          en: "Data copies periodically to raw staging, then cleans and unifies in SQL; no analytical question competes with a paying customer.",
        },
        nodeIndex: 1,
        payload: "nightly load",
      },
      {
        title: {
          ar: "3 · نجمة المستودع (Star Schema)",
          en: "3 · Warehouse star",
        },
        body: {
          ar: "بند البيع حقيقة بكمية وقيمة، حوله أبعاد منتج وعميل وفرع وتاريخ بتاريخ محفوظ لا يمحى.",
          en: "The sales line is a fact with quantity and amount, surrounded by product, customer, branch, and date dimensions with preserved history.",
        },
        nodeIndex: 2,
        payload: "fact_sales",
      },
      {
        title: {
          ar: "4 · سؤال تحليلي (OLAP)",
          en: "4 · Analytical question (OLAP)",
        },
        body: {
          ar: "مبيعات كل فئة شهريًا لثلاث سنوات: مسح وتجميع آمن بعيدًا عن ذروة البيع.",
          en: "Sales per category monthly for three years: safe scan and aggregation away from peak selling.",
        },
        nodeIndex: 3,
        payload: "GROUP BY category",
      },
      {
        title: {
          ar: "5 · لوحة ذكاء أعمال (BI)",
          en: "5 · BI dashboard",
        },
        body: {
          ar: "المدير يقرأ لوحة من المستودع لا من نظام البيع؛ رقم واحد بتاريخ كامل وبلا إبطاء عملاء.",
          en: "The manager reads a dashboard from the warehouse, not the sales system; one number, full history, no slowing customers.",
        },
        nodeIndex: 4,
        payload: "dashboard",
      },
    ],
  },
  "data-warehousing/grain-declaring-the-row": {
    title: {
      ar: "محاكاة: حبيبية بند الطلب (Grain Simulation)",
      en: "Simulation: order-line grain",
    },
    intro: {
      ar: "طلب ببندين يفكك إلى صفين بحبيبية معلنة، ثم يجمع صعودًا لمستوى الطلب والمنتج، واحذر صف ملخص يتسلل فيعد البيع مرتين.",
      en: "A two-line order splits into two rows at a declared grain, then aggregates up to order and product levels — and beware a summary row infiltrating and double-counting.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "طلب واحد (Order)",
          en: "One order",
        },
        role: {
          ar: "بندان مختلفان",
          en: "Two different lines",
        },
        detail: {
          ar: "طلب 100 فيه لوحة مفاتيح وفأرة؛ ملخصه وحده يفقد تفاصيل المنتج للأبد.",
          en: "Order 100 holds a keyboard and a mouse; its summary alone loses product detail forever.",
        },
        examples: ["order 100", "2 lines"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "إعلان الحبيبية (Grain)",
          en: "Declare the grain",
        },
        role: {
          ar: "صف لكل بند طلب",
          en: "One row per order line",
        },
        detail: {
          ar: "جملة واحدة قبل أي جدول تحدد معنى كل صف والأبعاد والقياسات والأسئلة الممكنة.",
          en: "One sentence before any table fixes each row's meaning, dimensions, measures, and possible questions.",
        },
        examples: ["one row per line"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "صفا بنود (Line Rows)",
          en: "Line rows",
        },
        role: {
          ar: "أدق مستوى متاح",
          en: "Finest available level",
        },
        detail: {
          ar: "صف لوحة 80 وصف فأرة 30؛ الأدق يجمع لأي مستوى أعلى عند السؤال.",
          en: "Keyboard row 80 and mouse row 30; the finest aggregates to any higher level on demand.",
        },
        examples: ["Keyboard 80", "Mouse 30"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تجميع صاعد (Aggregate Up)",
          en: "Aggregate up",
        },
        role: {
          ar: "طلب ومنتج معًا",
          en: "Order and product together",
        },
        detail: {
          ar: "مجموع الطلب 110 ومبيعات كل منتج من نفس الصفين بلا إعادة تصميم.",
          en: "Order total 110 and per-product sales from the same two rows with no redesign.",
        },
        examples: ["order 110", "by product"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "فخ خلط الحبيبية (Mixed Grain)",
          en: "Mixed-grain trap",
        },
        role: {
          ar: "ملخص يعد مرتين",
          en: "Summary double-counts",
        },
        detail: {
          ar: "صف TOTAL بجانب البنود يجعل المجموع 220 بدل 110؛ افصل كل حبيبية في جدولها.",
          en: "A TOTAL row beside lines makes the sum 220 instead of 110; separate each grain into its table.",
        },
        examples: ["220 wrong", "110 true"],
        hue: 20,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب واحد (Order)",
          en: "1 · One order",
        },
        body: {
          ar: "طلب 100 فيه لوحة مفاتيح وفأرة؛ ملخصه وحده يفقد تفاصيل المنتج للأبد.",
          en: "Order 100 holds a keyboard and a mouse; its summary alone loses product detail forever.",
        },
        nodeIndex: 0,
        payload: "order 100",
      },
      {
        title: {
          ar: "2 · إعلان الحبيبية (Grain)",
          en: "2 · Declare the grain",
        },
        body: {
          ar: "جملة واحدة قبل أي جدول تحدد معنى كل صف والأبعاد والقياسات والأسئلة الممكنة.",
          en: "One sentence before any table fixes each row's meaning, dimensions, measures, and possible questions.",
        },
        nodeIndex: 1,
        payload: "one row per line",
      },
      {
        title: {
          ar: "3 · صفا بنود (Line Rows)",
          en: "3 · Line rows",
        },
        body: {
          ar: "صف لوحة 80 وصف فأرة 30؛ الأدق يجمع لأي مستوى أعلى عند السؤال.",
          en: "Keyboard row 80 and mouse row 30; the finest aggregates to any higher level on demand.",
        },
        nodeIndex: 2,
        payload: "Keyboard 80",
      },
      {
        title: {
          ar: "4 · تجميع صاعد (Aggregate Up)",
          en: "4 · Aggregate up",
        },
        body: {
          ar: "مجموع الطلب 110 ومبيعات كل منتج من نفس الصفين بلا إعادة تصميم.",
          en: "Order total 110 and per-product sales from the same two rows with no redesign.",
        },
        nodeIndex: 3,
        payload: "order 110",
      },
      {
        title: {
          ar: "5 · فخ خلط الحبيبية (Mixed Grain)",
          en: "5 · Mixed-grain trap",
        },
        body: {
          ar: "صف TOTAL بجانب البنود يجعل المجموع 220 بدل 110؛ افصل كل حبيبية في جدولها.",
          en: "A TOTAL row beside lines makes the sum 220 instead of 110; separate each grain into its table.",
        },
        nodeIndex: 4,
        payload: "220 wrong",
      },
    ],
  },
  "data-warehousing/star-vs-snowflake-schema": {
    title: {
      ar: "استكشف النجمة تفاعليًا (Star Explorer)",
      en: "Explore the star interactively",
    },
    intro: {
      ar: "حقائق مبيعات في الوسط حولها أبعاد واسعة بوصف كامل؛ انقر كل جدول لترى دوره، وقارن ربطًا واحدًا لكل بُعد بسلسلة ندفة ثلجية.",
      en: "Sales facts in the center surrounded by wide dimensions with full description; click each table for its role, and compare one join per dimension with a snowflake chain.",
    },
    layout: "join",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "حقائق مبيعات (Fact Sales)",
          en: "Fact sales",
        },
        role: {
          ar: "قياسات ومفاتيح فقط",
          en: "Measures and keys only",
        },
        detail: {
          ar: "كل صف بند بيع بكمية وقيمة ومفاتيح أبعاد؛ لا وصف نصي مكرر هنا.",
          en: "Each row is a sales line with quantity, amount, and dimension keys; no repeated text description here.",
        },
        examples: ["quantity", "amount"],
        hue: 265,
        rows: [
          "product_key | customer_key | amount",
          "1 | 1 | 160",
          "1 | 2 | 700",
          "2 | 1 | 50",
        ],
      },
      {
        id: "node-2",
        label: {
          ar: "بُعد منتج (Dim Product)",
          en: "Dim product",
        },
        role: {
          ar: "وصف واسع في جدول واحد",
          en: "Wide description, one table",
        },
        detail: {
          ar: "اسم وفئة وقسم وعلامة في صف واحد؛ ربط واحد يجيب سؤال القسم بلا سلسلة فئة وقسم منفصلين.",
          en: "Name, category, department, and brand in one row; one join answers the department question with no separate category-department chain.",
        },
        examples: ["category", "department"],
        hue: 215,
        rows: [
          "product_key | product | category | department",
          "1 | Keyboard | Electronics | Tech",
          "2 | Notebook | Stationery | Office",
        ],
      },
      {
        id: "node-3",
        label: {
          ar: "بُعد عميل (Dim Customer)",
          en: "Dim customer",
        },
        role: {
          ar: "مدينة وشريحة جاهزة",
          en: "City and segment ready",
        },
        detail: {
          ar: "وصف عميل بلغة العمل يقطع المبيعات مدينة وشريحة بربط واحد واضح للمحلل وأدوات BI.",
          en: "Business-language customer description slicing sales by city and segment in one clear join for analysts and BI tools.",
        },
        examples: ["city", "segment"],
        hue: 190,
        rows: [
          "customer_key | customer | city | segment",
          "1 | Sara | Cairo | Retail",
          "2 | Omar | Giza | Wholesale",
        ],
      },
      {
        id: "node-4",
        label: {
          ar: "بُعد فرع (Dim Branch)",
          en: "Dim branch",
        },
        role: {
          ar: "منطقة وفرع بلا تطبيع",
          en: "Region and branch, denormalized",
        },
        detail: {
          ar: "تكرار وصفي مقصود رخيص مقابل وضوح وسرعة؛ الندفة توفر التكرار وتضيف ربطًا لكل مستوى.",
          en: "Deliberate cheap descriptive repetition for clarity and speed; snowflaking saves repetition and adds a join per level.",
        },
        examples: ["branch", "region"],
        hue: 160,
        rows: [
          "branch_key | branch | region",
          "1 | Nasr City | Cairo",
          "2 | Dokki | Giza",
        ],
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حقائق مبيعات (Fact Sales)",
          en: "1 · Fact sales",
        },
        body: {
          ar: "كل صف بند بيع بكمية وقيمة ومفاتيح أبعاد؛ لا وصف نصي مكرر هنا.",
          en: "Each row is a sales line with quantity, amount, and dimension keys; no repeated text description here.",
        },
        nodeIndex: 0,
        payload: "quantity",
      },
      {
        title: {
          ar: "2 · بُعد منتج (Dim Product)",
          en: "2 · Dim product",
        },
        body: {
          ar: "اسم وفئة وقسم وعلامة في صف واحد؛ ربط واحد يجيب سؤال القسم بلا سلسلة فئة وقسم منفصلين.",
          en: "Name, category, department, and brand in one row; one join answers the department question with no separate category-department chain.",
        },
        nodeIndex: 1,
        payload: "category",
      },
      {
        title: {
          ar: "3 · بُعد عميل (Dim Customer)",
          en: "3 · Dim customer",
        },
        body: {
          ar: "وصف عميل بلغة العمل يقطع المبيعات مدينة وشريحة بربط واحد واضح للمحلل وأدوات BI.",
          en: "Business-language customer description slicing sales by city and segment in one clear join for analysts and BI tools.",
        },
        nodeIndex: 2,
        payload: "city",
      },
      {
        title: {
          ar: "4 · بُعد فرع (Dim Branch)",
          en: "4 · Dim branch",
        },
        body: {
          ar: "تكرار وصفي مقصود رخيص مقابل وضوح وسرعة؛ الندفة توفر التكرار وتضيف ربطًا لكل مستوى.",
          en: "Deliberate cheap descriptive repetition for clarity and speed; snowflaking saves repetition and adds a join per level.",
        },
        nodeIndex: 3,
        payload: "branch",
      },
    ],
  },
  "data-warehousing/scd-type1-type2-type3-in-sql": {
    title: {
      ar: "محاكاة: خط زمن SCD2 (SCD2 Timeline)",
      en: "Simulation: SCD2 timeline",
    },
    intro: {
      ar: "سارة تنتقل من القاهرة إلى الجيزة: أغلق نسخة وافتح أخرى بفترات متصلة، ثم ابحث عن مفتاح حقيقة قديمة بتاريخها لا بالنسخة الحالية.",
      en: "Sara moves from Cairo to Giza: close one version and open another with contiguous periods, then look up an old fact's key by its date, not the current version.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نسخة قاهرة (Cairo Version)",
          en: "Cairo version",
        },
        role: {
          ar: "سارية 2025 كاملة",
          en: "Effective all of 2025",
        },
        detail: {
          ar: "مفتاح بديل 1 ومدينة قاهرة وعلم حالي مرفوع؛ مبيعات 2025 ترتبط بهذا المفتاح.",
          en: "Surrogate key 1, Cairo city, current flag raised; 2025 sales join this key.",
        },
        examples: ["key 1", "Cairo", "2025"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حدث انتقال (Move Event)",
          en: "Move event",
        },
        role: {
          ar: "تغيير بطيء يلتقط",
          en: "Slow change captured",
        },
        detail: {
          ar: "في 2026-01-01 تنتقل سارة للجيزة؛ حدث CDC أو تحميل ليلي يلتقط التغيير بقيمه قبل وبعد.",
          en: "On 2026-01-01 Sara moves to Giza; a CDC event or nightly load captures the change with before and after values.",
        },
        examples: ["2026-01-01", "Cairo -> Giza"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "إغلاق النسخة (Close Version)",
          en: "Close version",
        },
        role: {
          ar: "نهاية قبل التغيير بيوم",
          en: "Ends day before change",
        },
        detail: {
          ar: "نسخة القاهرة تنتهي 2025-12-31 وينزل علمها الحالي؛ لا فجوة ولا تداخل مع التالية.",
          en: "Cairo version ends 2025-12-31 and its current flag lowers; no gap or overlap with the next.",
        },
        examples: ["to 2025-12-31", "is_current 0"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "فتح نسخة جيزة (Open Giza)",
          en: "Open Giza version",
        },
        role: {
          ar: "مفتاح بديل جديد",
          en: "New surrogate key",
        },
        detail: {
          ar: "مفتاح 2 يبدأ 2026-01-01 بنهاية مفتوحة وعلم حالي مرفوع؛ نسخة حالية واحدة بالضبط.",
          en: "Key 2 starts 2026-01-01 with open end and raised current flag; exactly one current version.",
        },
        examples: ["key 2", "Giza", "is_current 1"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "بحث بتاريخ حقيقة (By-Date Lookup)",
          en: "By-date lookup",
        },
        role: {
          ar: "ماضي ثابت لا يتغير",
          en: "Stable past, unchanged",
        },
        detail: {
          ar: "حقيقة يونيو 2025 تجد مفتاح قاهرة 1 رغم أن الحالية جيزة؛ تقرير العام الماضي لا يتغير بانتقال اليوم.",
          en: "A June 2025 fact finds Cairo key 1 although current is Giza; last year's report never changes with today's move.",
        },
        examples: ["2025 fact", "key 1", "Cairo 160"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نسخة قاهرة (Cairo Version)",
          en: "1 · Cairo version",
        },
        body: {
          ar: "مفتاح بديل 1 ومدينة قاهرة وعلم حالي مرفوع؛ مبيعات 2025 ترتبط بهذا المفتاح.",
          en: "Surrogate key 1, Cairo city, current flag raised; 2025 sales join this key.",
        },
        nodeIndex: 0,
        payload: "key 1",
      },
      {
        title: {
          ar: "2 · حدث انتقال (Move Event)",
          en: "2 · Move event",
        },
        body: {
          ar: "في 2026-01-01 تنتقل سارة للجيزة؛ حدث CDC أو تحميل ليلي يلتقط التغيير بقيمه قبل وبعد.",
          en: "On 2026-01-01 Sara moves to Giza; a CDC event or nightly load captures the change with before and after values.",
        },
        nodeIndex: 1,
        payload: "2026-01-01",
      },
      {
        title: {
          ar: "3 · إغلاق النسخة (Close Version)",
          en: "3 · Close version",
        },
        body: {
          ar: "نسخة القاهرة تنتهي 2025-12-31 وينزل علمها الحالي؛ لا فجوة ولا تداخل مع التالية.",
          en: "Cairo version ends 2025-12-31 and its current flag lowers; no gap or overlap with the next.",
        },
        nodeIndex: 2,
        payload: "to 2025-12-31",
      },
      {
        title: {
          ar: "4 · فتح نسخة جيزة (Open Giza)",
          en: "4 · Open Giza version",
        },
        body: {
          ar: "مفتاح 2 يبدأ 2026-01-01 بنهاية مفتوحة وعلم حالي مرفوع؛ نسخة حالية واحدة بالضبط.",
          en: "Key 2 starts 2026-01-01 with open end and raised current flag; exactly one current version.",
        },
        nodeIndex: 3,
        payload: "key 2",
      },
      {
        title: {
          ar: "5 · بحث بتاريخ حقيقة (By-Date Lookup)",
          en: "5 · By-date lookup",
        },
        body: {
          ar: "حقيقة يونيو 2025 تجد مفتاح قاهرة 1 رغم أن الحالية جيزة؛ تقرير العام الماضي لا يتغير بانتقال اليوم.",
          en: "A June 2025 fact finds Cairo key 1 although current is Giza; last year's report never changes with today's move.",
        },
        nodeIndex: 4,
        payload: "2025 fact",
      },
    ],
  },
  "data-warehousing/etl-vs-elt-loading-patterns": {
    title: {
      ar: "محاكاة: خط تحميل ليلي (Nightly Pipeline)",
      en: "Simulation: nightly pipeline",
    },
    intro: {
      ar: "تابع دفعة ليلية من مصدر إلى تجهيز خام ثم أبعاد وحقائق وفحوص وبوابة نشر، مع علامة مائية وإعادة تشغيل آمنة بلا مضاعفة.",
      en: "Follow a nightly batch from source to raw staging, then dimensions, facts, checks, and a publishing gate, with a watermark and safe rerun without doubling.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مصدر بيع (Source)",
          en: "Sales source",
        },
        role: {
          ar: "جديد ما بعد العلامة",
          en: "New above the watermark",
        },
        detail: {
          ar: "تحميل تزايدي يجلب صفوفًا بعد أعلى معرف ناجح فقط؛ كلفة الليلة بحجم جديدها.",
          en: "Incremental loading fetches only rows above the highest successful ID; tonight's cost is sized by its new data.",
        },
        examples: ["sale_id > watermark"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تجهيز خام (Staging)",
          en: "Raw staging",
        },
        role: {
          ar: "شاهد أمين كما وصل",
          en: "Faithful witness as arrived",
        },
        detail: {
          ar: "خام محفوظ بعيوبه يتيح إعادة تحويل وملء عند تغير قاعدة أو وصول متأخر.",
          en: "Preserved raw with its flaws enables re-transformation and backfill when rules change or late data arrives.",
        },
        examples: ["raw", "preserved"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "أبعاد أولًا (Dimensions First)",
          en: "Dimensions first",
        },
        role: {
          ar: "مفاتيح ونسخ SCD2",
          en: "Keys and SCD2 versions",
        },
        detail: {
          ar: "أبعاد تبنى قبل حقائق حتى توجد مفاتيح بديلة ونسخ تاريخية يبحث عنها التحميل.",
          en: "Dimensions build before facts so surrogate keys and history versions exist for loading to look up.",
        },
        examples: ["SCD2", "surrogate keys"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "حقائق ببحث تاريخ (Facts)",
          en: "Facts with by-date lookup",
        },
        role: {
          ar: "حذف نافذة وإدراج آمن",
          en: "Window delete, safe insert",
        },
        detail: {
          ar: "حقائق ترتبط بنسخة فترة تاريخها، وإعادة ليلة تحذف نافذتها فلا تضاعف أرقامها.",
          en: "Facts join their period's version, and replaying a night deletes its window so numbers never double.",
        },
        examples: ["idempotent", "by-date"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "فحوص وبوابة (Checks & Gate)",
          en: "Checks and gate",
        },
        role: {
          ar: "نشر بعد نجاح فقط",
          en: "Publish only after success",
        },
        detail: {
          ar: "جودة ومطابقة قبل لوحات؛ فشل حرج يبقي لوحات الأمس وينبه مالكًا بدل نشر كذب.",
          en: "Quality and reconciliation before dashboards; critical failure keeps yesterday's dashboards and alerts an owner instead of publishing lies.",
        },
        examples: ["reconciliation", "gate"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مصدر بيع (Source)",
          en: "1 · Sales source",
        },
        body: {
          ar: "تحميل تزايدي يجلب صفوفًا بعد أعلى معرف ناجح فقط؛ كلفة الليلة بحجم جديدها.",
          en: "Incremental loading fetches only rows above the highest successful ID; tonight's cost is sized by its new data.",
        },
        nodeIndex: 0,
        payload: "sale_id > watermark",
      },
      {
        title: {
          ar: "2 · تجهيز خام (Staging)",
          en: "2 · Raw staging",
        },
        body: {
          ar: "خام محفوظ بعيوبه يتيح إعادة تحويل وملء عند تغير قاعدة أو وصول متأخر.",
          en: "Preserved raw with its flaws enables re-transformation and backfill when rules change or late data arrives.",
        },
        nodeIndex: 1,
        payload: "raw",
      },
      {
        title: {
          ar: "3 · أبعاد أولًا (Dimensions First)",
          en: "3 · Dimensions first",
        },
        body: {
          ar: "أبعاد تبنى قبل حقائق حتى توجد مفاتيح بديلة ونسخ تاريخية يبحث عنها التحميل.",
          en: "Dimensions build before facts so surrogate keys and history versions exist for loading to look up.",
        },
        nodeIndex: 2,
        payload: "SCD2",
      },
      {
        title: {
          ar: "4 · حقائق ببحث تاريخ (Facts)",
          en: "4 · Facts with by-date lookup",
        },
        body: {
          ar: "حقائق ترتبط بنسخة فترة تاريخها، وإعادة ليلة تحذف نافذتها فلا تضاعف أرقامها.",
          en: "Facts join their period's version, and replaying a night deletes its window so numbers never double.",
        },
        nodeIndex: 3,
        payload: "idempotent",
      },
      {
        title: {
          ar: "5 · فحوص وبوابة (Checks & Gate)",
          en: "5 · Checks and gate",
        },
        body: {
          ar: "جودة ومطابقة قبل لوحات؛ فشل حرج يبقي لوحات الأمس وينبه مالكًا بدل نشر كذب.",
          en: "Quality and reconciliation before dashboards; critical failure keeps yesterday's dashboards and alerts an owner instead of publishing lies.",
        },
        nodeIndex: 4,
        payload: "reconciliation",
      },
    ],
  },
  "data-warehousing/data-quality-and-reconciliation": {
    title: {
      ar: "محاكاة: بوابة جودة (Quality Gate)",
      en: "Simulation: quality gate",
    },
    intro: {
      ar: "دفعة تحميل تمر بفحوص تفرد وعلاقات وقيم مقبولة ومطابقة مصدر، فتوقف بوابة النشر عند مخالفة بدل وصولها لوحة تنفيذية.",
      en: "A load batch passes uniqueness, relationship, accepted-value, and source-reconciliation checks, and the publishing gate stops on violation instead of reaching an executive dashboard.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "دفعة محملة (Loaded Batch)",
          en: "Loaded batch",
        },
        role: {
          ar: "حقائق وأبعاد جديدة",
          en: "New facts and dimensions",
        },
        detail: {
          ar: "تحميل ليلي اكتمل بنيويًا لكن أرقامه لم تثبت بعد؛ لا نشر قبل فحص.",
          en: "Nightly load completed structurally but its numbers are unproven; no publishing before checks.",
        },
        examples: ["nightly batch"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "فحوص dbt (Data Tests)",
          en: "dbt data tests",
        },
        role: {
          ar: "مخالفون يعادون صراحة",
          en: "Violators returned explicitly",
        },
        detail: {
          ar: "unique وnot_null وrelationships وaccepted_values؛ صفر مخالفين نجاح وأي صف فشل مسمى.",
          en: "unique, not_null, relationships, accepted_values; zero violators is success and any row is a named failure.",
        },
        examples: ["unique", "relationships"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "مطابقة مصدر (Reconciliation)",
          en: "Source reconciliation",
        },
        role: {
          ar: "عد ومجموع وبصمة",
          en: "Count, sum, fingerprint",
        },
        detail: {
          ar: "مقارنة مصدر ومستودع تكشف صفًا مفقودًا أو قيمة مبدلة لا يخفيها مجموع ثابت.",
          en: "Source-versus-warehouse comparison exposes a missing row or swapped value a constant sum would hide.",
        },
        examples: ["count", "sum", "fingerprint"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "بوابة نشر (Publishing Gate)",
          en: "Publishing gate",
        },
        role: {
          ar: "فشل حرج يوقف وينبه",
          en: "Critical failure stops and alerts",
        },
        detail: {
          ar: "مخالفة حرجة تبقي لوحات الأمس وتنبه مالكًا؛ معرفة كذب ونشره أسوأ من جهله.",
          en: "Critical violation keeps yesterday's dashboards and alerts an owner; knowing a lie and publishing it is worse than ignorance.",
        },
        examples: ["stop", "alert owner"],
        hue: 20,
      },
      {
        id: "node-5",
        label: {
          ar: "لوحات موثوقة (Trusted Dashboards)",
          en: "Trusted dashboards",
        },
        role: {
          ar: "أرقام يمكن الدفاع عنها",
          en: "Defensible numbers",
        },
        detail: {
          ar: "فحوص ناجحة ومطابقة موثقة تعني لوحات تنشر بثقة وسلالة تتبع كل رقم لمصدره.",
          en: "Passing checks and documented reconciliation mean dashboards publish confidently with lineage tracing each number to source.",
        },
        examples: ["publish", "lineage"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دفعة محملة (Loaded Batch)",
          en: "1 · Loaded batch",
        },
        body: {
          ar: "تحميل ليلي اكتمل بنيويًا لكن أرقامه لم تثبت بعد؛ لا نشر قبل فحص.",
          en: "Nightly load completed structurally but its numbers are unproven; no publishing before checks.",
        },
        nodeIndex: 0,
        payload: "nightly batch",
      },
      {
        title: {
          ar: "2 · فحوص dbt (Data Tests)",
          en: "2 · dbt data tests",
        },
        body: {
          ar: "unique وnot_null وrelationships وaccepted_values؛ صفر مخالفين نجاح وأي صف فشل مسمى.",
          en: "unique, not_null, relationships, accepted_values; zero violators is success and any row is a named failure.",
        },
        nodeIndex: 1,
        payload: "unique",
      },
      {
        title: {
          ar: "3 · مطابقة مصدر (Reconciliation)",
          en: "3 · Source reconciliation",
        },
        body: {
          ar: "مقارنة مصدر ومستودع تكشف صفًا مفقودًا أو قيمة مبدلة لا يخفيها مجموع ثابت.",
          en: "Source-versus-warehouse comparison exposes a missing row or swapped value a constant sum would hide.",
        },
        nodeIndex: 2,
        payload: "count",
      },
      {
        title: {
          ar: "4 · بوابة نشر (Publishing Gate)",
          en: "4 · Publishing gate",
        },
        body: {
          ar: "مخالفة حرجة تبقي لوحات الأمس وتنبه مالكًا؛ معرفة كذب ونشره أسوأ من جهله.",
          en: "Critical violation keeps yesterday's dashboards and alerts an owner; knowing a lie and publishing it is worse than ignorance.",
        },
        nodeIndex: 3,
        payload: "stop",
      },
      {
        title: {
          ar: "5 · لوحات موثوقة (Trusted Dashboards)",
          en: "5 · Trusted dashboards",
        },
        body: {
          ar: "فحوص ناجحة ومطابقة موثقة تعني لوحات تنشر بثقة وسلالة تتبع كل رقم لمصدره.",
          en: "Passing checks and documented reconciliation mean dashboards publish confidently with lineage tracing each number to source.",
        },
        nodeIndex: 4,
        payload: "publish",
      },
    ],
  },
  "data-warehousing/capstone-build-warehouse-rubric": {
    title: {
      ar: "معمارية الختامي طبقات (Capstone Architecture)",
      en: "Capstone layered architecture",
    },
    intro: {
      ar: "مستودع المتجر الوهمي كاملًا من مصادر إلى تجهيز وقلب نجمي وأسواق ومقاييس دلالية ولوحات، بفحوص وبوابة بين البناء والنشر.",
      en: "The complete fictional-store warehouse from sources to staging, star core, marts, semantic metrics, and dashboards, with checks and a gate between building and publishing.",
    },
    layout: "stack",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "لوحات ومقاييس (BI & Metrics)",
          en: "BI and metrics",
        },
        role: {
          ar: "تعريف واحد لكل رقم",
          en: "One definition per number",
        },
        detail: {
          ar: "إيراد وهامش ومرتجع بعقود دلالية ومالكين؛ خمسة أسئلة إدارة بأجوبة مفسرة قرارات.",
          en: "Revenue, margin, and returns with semantic contracts and owners; five management questions with decision-interpreted answers.",
        },
        examples: ["revenue", "margin", "return rate"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "أسواق ومجمعات (Marts & Aggregates)",
          en: "Marts and aggregates",
        },
        role: {
          ar: "جاهزة لأسئلة أقسام",
          en: "Ready for department questions",
        },
        detail: {
          ar: "أسواق مبيعات ومالية ومجمع شهري مجسد بحداثة معلنة يقرأ بسرعة بلا مسح حقائق ضخمة.",
          en: "Sales and finance marts plus a materialized monthly aggregate with declared freshness, read fast without scanning huge facts.",
        },
        examples: ["mart_sales", "agg_monthly"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "قلب نجمي متوافق (Conformed Star Core)",
          en: "Conformed star core",
        },
        role: {
          ar: "حقائق بأنواعها وأبعاد SCD2",
          en: "Typed facts, SCD2 dimensions",
        },
        detail: {
          ar: "مبيعات ومرتجعات ومخزون وتغطية حول تاريخ ومنتج وعميل وفرع متوافقة بتاريخ صادق.",
          en: "Sales, returns, inventory, and coverage around conformed date, product, customer, and branch with honest history.",
        },
        examples: ["fact_sales", "dim_customer SCD2"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تجهيز خام وCDC (Staging & CDC)",
          en: "Staging and CDC",
        },
        role: {
          ar: "شاهد أمين وأحداث تغيير",
          en: "Faithful witness, change events",
        },
        detail: {
          ar: "خام محفوظ وأحداث إدراج وتحديث وحذف بترتيب تسلسل تغذي إغلاق وفتح نسخ بلا فوات.",
          en: "Preserved raw and insert, update, delete events in sequence order feeding version close-and-open with nothing missed.",
        },
        examples: ["raw", "CDC events"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "مصادر متجر (Store Sources)",
          en: "Store sources",
        },
        role: {
          ar: "بيع ومرتجع ومخزون وحملة",
          en: "Sales, returns, inventory, campaign",
        },
        detail: {
          ar: "أنظمة تشغيل لحظية لا تسأل تحليليًا مباشرة؛ تنسخ دوريًا أو تلتقط تغييراتها بسجل معاملات.",
          en: "Instant operational systems never queried analytically directly; copied periodically or change-captured from the transaction log.",
        },
        examples: ["OLTP", "sources"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · لوحات ومقاييس (BI & Metrics)",
          en: "1 · BI and metrics",
        },
        body: {
          ar: "إيراد وهامش ومرتجع بعقود دلالية ومالكين؛ خمسة أسئلة إدارة بأجوبة مفسرة قرارات.",
          en: "Revenue, margin, and returns with semantic contracts and owners; five management questions with decision-interpreted answers.",
        },
        nodeIndex: 0,
        payload: "revenue",
      },
      {
        title: {
          ar: "2 · أسواق ومجمعات (Marts & Aggregates)",
          en: "2 · Marts and aggregates",
        },
        body: {
          ar: "أسواق مبيعات ومالية ومجمع شهري مجسد بحداثة معلنة يقرأ بسرعة بلا مسح حقائق ضخمة.",
          en: "Sales and finance marts plus a materialized monthly aggregate with declared freshness, read fast without scanning huge facts.",
        },
        nodeIndex: 1,
        payload: "mart_sales",
      },
      {
        title: {
          ar: "3 · قلب نجمي متوافق (Conformed Star Core)",
          en: "3 · Conformed star core",
        },
        body: {
          ar: "مبيعات ومرتجعات ومخزون وتغطية حول تاريخ ومنتج وعميل وفرع متوافقة بتاريخ صادق.",
          en: "Sales, returns, inventory, and coverage around conformed date, product, customer, and branch with honest history.",
        },
        nodeIndex: 2,
        payload: "fact_sales",
      },
      {
        title: {
          ar: "4 · تجهيز خام وCDC (Staging & CDC)",
          en: "4 · Staging and CDC",
        },
        body: {
          ar: "خام محفوظ وأحداث إدراج وتحديث وحذف بترتيب تسلسل تغذي إغلاق وفتح نسخ بلا فوات.",
          en: "Preserved raw and insert, update, delete events in sequence order feeding version close-and-open with nothing missed.",
        },
        nodeIndex: 3,
        payload: "raw",
      },
      {
        title: {
          ar: "5 · مصادر متجر (Store Sources)",
          en: "5 · Store sources",
        },
        body: {
          ar: "أنظمة تشغيل لحظية لا تسأل تحليليًا مباشرة؛ تنسخ دوريًا أو تلتقط تغييراتها بسجل معاملات.",
          en: "Instant operational systems never queried analytically directly; copied periodically or change-captured from the transaction log.",
        },
        nodeIndex: 4,
        payload: "OLTP",
      },
    ],
  },
};
