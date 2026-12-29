import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "power-query-merge-append-pivot-parameters",
    titleAr:
      "دمج وإلحاق ومحور ومعاملات (Merge, Append, Pivot, Parameters): تشكيل متقدم في Power Query",
    titleEn:
      "Merge, append, pivot, and parameters: advanced Power Query shaping",
    summaryAr:
      "Merge Queries كـJOIN بأنواعه، وAppend لتكديس ملفات الشهور، وPivot/Unpivot لقلب الجداول العريضة، ومعاملات (Parameters) لتبديل المصدر بين تطوير وإنتاج، وطيّ الاستعلام (Query Folding) وأخطاء التحديث الشائعة.",
    summaryEn:
      "Merge Queries as JOIN with its kinds, Append to stack monthly files, Pivot/Unpivot to reshape wide tables, parameters to switch sources between development and production, query folding, and common refresh errors.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-query/merge-queries-overview",
    objectivesAr: [
      "دمج جدولين بـMerge واختيار نوع الربط الصحيح.",
      "إلحاق ملفات متشابهة بـAppend مع توحيد الأعمدة.",
      "قلب جدول عريض بـUnpivot وتلخيصه بـPivot.",
      "استخدام معامل لتبديل مسار/خادم دون تعديل خطوات.",
      "فحص Query Folding وتشخيص فشل تحديث شائع.",
    ],
    objectivesEn: [
      "Merge two tables and choose the correct join kind.",
      "Append similar files with aligned columns.",
      "Unpivot a wide table and summarize with Pivot.",
      "Use a parameter to switch path/server without editing steps.",
      "Check query folding and diagnose a common refresh failure.",
    ],
    explanationAr: [
      "Merge يربط جدولين بمفتاح كـSQL JOIN: Left Outer يبقي كل صفوف اليسار (مبيعات بلا عميل معروف تظهر فارغة)، وInner يبقي المتطابق فقط، وFull Outer يبقي الكل. بعد الدمج توسّع (Expand) أعمدة الجدول الثاني التي تحتاجها فقط. الدمج في Power Query مناسب لتشكيل قبل النموذج؛ أما علاقات النموذج (Relationships) فتربط جداول منفصلة وقت التحليل — لا تدمج كل شيء في جدول واحد عملاق عادة.",
      "Append يكدّس صفوف جداول بنفس البنية: ملفات يناير وفبراير ومارس تصير جدول مبيعات واحدًا؛ عمود مفقود في ملف يصير فارغًا لصفوفه. Unpivot يحوّل أعمدة شهور عريضة (Jan, Feb, Mar) إلى صفوف (Month, Value) وهي الصورة الصحيحة للتحليل، وPivot يعكسها للعرض أو التلخيص.",
      "المعامل (Parameter) قيمة مسماة (مسار ملف، اسم خادم، تاريخ بداية) تستعمله الخطوات؛ تبديله من تطوير لإنتاج نقرة واحدة بدل تحرير M. Query Folding يعني ترجمة خطواتك إلى استعلام مصدر واحد (SQL) فينفذ المصدر العمل؛ خطوات تكسر الطي تجبر Power BI على سحب بيانات أكثر ومعالجتها محليًا ببطء.",
    ],
    explanationEn: [
      "Merge joins two tables by key like SQL JOIN: Left Outer keeps all left rows (sales with unknown customer show blank), Inner keeps only matches, Full Outer keeps everything. After merging, Expand only needed columns from the second table. Merging in Power Query suits shaping before the model; model relationships link separate tables at analysis time—do not merge everything into one giant table, usually.",
      "Append stacks rows of same-structure tables: January, February, March files become one sales table; a column missing in a file becomes blank for its rows. Unpivot turns wide month columns (Jan, Feb, Mar) into rows (Month, Value)—the correct shape for analysis—and Pivot reverses it for display or summary.",
      "A parameter is a named value (file path, server name, start date) steps reference; switching development to production is one click instead of editing M. Query folding means your steps translate into one source query (SQL) so the source does the work; steps breaking folding force Power BI to pull more data and process locally, slowly.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دمج العملاء بالمبيعات",
          en: "Start here: easy example first—merging customers into sales",
        },
        paragraphs: {
          ar: [
            "جدول Customers: ‏Sara/North، Omar/South، Lina/North. ادمج Sales (يسار) مع Customers على Customer بـLeft Outer ثم Expand عمود Region فقط. الصفوف الستة تبقى كلها، ومناطقها تطابق جدولنا: North للصفوف 1,3,4,5 وSouth للصفين 2,6، وبطاقة الإيراد ما تزال 300 وإيراد North ‏210.",
            "لو كان في المبيعات عميل «Mona» غير موجود في Customers لظهرت منطقته فارغة مع Left Outer (تنبيه جودة) واختفى صفه كله مع Inner (خسارة صامتة). اختيار نوع الربط قرار جودة بيانات.",
          ],
          en: [
            "Customers table: Sara/North, Omar/South, Lina/North. Merge Sales (left) with Customers on Customer using Left Outer, then Expand only Region. All six rows remain, regions match our table—North for rows 1,3,4,5 and South for 2,6—and the revenue card is still 300 with North at 210.",
            "If sales had a customer 'Mona' missing from Customers, her region would show blank with Left Outer (a quality alert) and her whole row would vanish with Inner (silent loss). Join-kind choice is a data-quality decision.",
          ],
        },
        code: {
          language: "powerquery",
          snippet:
            'let\n    Merged = Table.NestedJoin(Sales, {"Customer"}, Customers, {"Customer"}, "Cust", JoinKind.LeftOuter),\n    Expanded = Table.ExpandTableColumn(Merged, "Cust", {"Region"})\nin\n    Expanded\n// Rows: 6 | Total: 300 | North: 210',
          explanation: {
            ar: "دمج أيسر ثم توسيع المنطقة فقط.",
            en: "Left merge, then expand Region only.",
          },
          expectedOutput: "Rows 6, Total 300, North 210",
        },
      },
      {
        title: {
          ar: "Append وUnpivot: ملفات شهور وجدول عريض",
          en: "Append and Unpivot: monthly files and a wide table",
        },
        paragraphs: {
          ar: [
            "ملفا sales-2025-01 وsales-2025-02 بنفس الأعمدة: Append Queries as New يكدّسهما؛ صفوف يناير 2025 إيرادها 160 وفبراير 70 ومجموعهما 230 وهو إيراد 2025 في مثالنا. قبل الإلحاق وحّد أسماء الأعمدة وأنواعها في كل ملف وإلا ظهرت أعمدة مزدوجة فارغة نصفها.",
            "جدول عريض فيه عمود لكل شهر لا يصلح رسمًا زمنيًا؛ حدد أعمدة الشهور وUnpivot Columns فيصير عمودان Month وRevenue وصف لكل شهر. القاعدة: بيانات للتحليل طويلة (Tidy)، وعريضة للعرض البشري فقط.",
          ],
          en: [
            "Files sales-2025-01 and sales-2025-02 with same columns: Append Queries as New stacks them; January 2025 revenue is 160 and February 70, summing to 230—our example's 2025 revenue. Before appending, unify column names and types in each file or you get doubled half-blank columns.",
            "A wide table with a column per month does not suit a time chart; select month columns and Unpivot Columns to get Month and Revenue columns with a row per month. Rule: analysis data is long (tidy); wide is for human display only.",
          ],
        },
        table: {
          title: {
            ar: "قرار: Merge أم Relationship أم Append؟",
            en: "Decision: Merge, Relationship, or Append?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إضافة صفة عميل لصف مبيعات قبل النموذج",
                "Merge في Power Query",
                "تشكيل مرة واحدة",
              ],
              cellsEn: [
                "Add customer attribute to sales row pre-model",
                "Merge in Power Query",
                "Shape once",
              ],
            },
            {
              cellsAr: [
                "تحليل مبيعات بصفات عميل ومنتج وتاريخ",
                "Relationships في النموذج",
                "أبعاد منفصلة قابلة لإعادة الاستخدام",
              ],
              cellsEn: [
                "Analyze sales by customer/product/date attributes",
                "Model relationships",
                "Separate reusable dimensions",
              ],
            },
            {
              cellsAr: ["ملفات شهور بنفس البنية", "Append", "تكديس صفوف"],
              cellsEn: [
                "Monthly files, same structure",
                "Append",
                "Stack rows",
              ],
            },
            {
              cellsAr: ["أعمدة شهور عريضة", "Unpivot", "صورة طويلة للتحليل"],
              cellsEn: [
                "Wide month columns",
                "Unpivot",
                "Long shape for analysis",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "معاملات وطيّ استعلام وفشل تحديث",
          en: "Parameters, query folding, and refresh failure",
        },
        paragraphs: {
          ar: [
            "أنشئ معامل ServerName ومسار مجلد، واستعملهما في خطوات المصدر؛ عند النشر تغيّر القيم في Service دون فتح الملف. انقر يمينًا خطوة واختر View Native Query إن توفر لترى SQL المطوي؛ غيابه يعني كسر طي عند تلك الخطوة فراجع ما قبلها.",
            "فشل تحديث شائع: ملف نُقل أو عمود أعيدت تسميته في المصدر فتنكسر خطوة. العلاج: مسارات معاملات ثابتة، وعقد أعمدة مع مالك المصدر، ورسالة خطأ تُقرأ لا تُتجاهل — اسم الخطوة الفاشلة في Applied Steps يدلّك.",
          ],
          en: [
            "Create ServerName and folder-path parameters and reference them in source steps; on publish you change values in the Service without opening the file. Right-click a step and choose View Native Query if available to see folded SQL; its absence means folding broke at that step, so review what precedes it.",
            "Common refresh failure: a file moved or a source column renamed, breaking a step. Cure: stable parameter paths, a column contract with the source owner, and reading the error message—the failing step name in Applied Steps points you there.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استعلامات مرجعية لا نسخ",
            en: "Tip: referenced queries, not copies",
          },
          body: {
            ar: "Reference لاستعلام أساسي ثم فرّع منه نسخًا مشكّلة؛ تعديل الأساس ينساب للكل بدل صيانة نسخ متباعدة.",
            en: "Reference a base query and branch shaped variants from it; editing the base flows to all instead of maintaining diverging copies.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Inner join يحذف مبيعات بلا عميل معروف بصمت",
          en: "Mistake: Inner join silently drops sales with unknown customer",
        },
        body: {
          ar: "ابدأ Left Outer وافحص الفارغ؛ الحذف قرار موثق لا افتراضي.",
          en: "Start Left Outer and inspect blanks; deletion is a documented decision, not a default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Append بأعمدة مختلفة الأسماء",
          en: "Mistake: Append with differently named columns",
        },
        body: {
          ar: "«Amount» و«Revenue» عمودان نصف فارغين؛ وحّد قبل التكديس.",
          en: "'Amount' and 'Revenue' become two half-blank columns; unify before stacking.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسار ملف ثابت في الخطوات",
          en: "Mistake: hard-coded file path in steps",
        },
        body: {
          ar: "ينكسر عند أول نقل أو نشر؛ معامل مسار يحلها.",
          en: "Breaks at first move or publish; a path parameter solves it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نوع ربط يكشف مشكلة",
          en: "Exercise: join kind reveals a problem",
        },
        prompt: {
          ar: "مبيعات فيها عميل Mona بإيراد 80 غير موجود في Customers. قارن إجمالي Left Outer وInner وأيهما ينشر؟",
          en: "Sales include customer Mona with revenue 80, missing from Customers. Compare Left Outer and Inner totals; which do you publish?",
        },
        requirements: {
          ar: ["احسب الإجماليين من 300 أساسًا."],
          en: ["Compute both totals from the 300 base."],
        },
        hint: {
          ar: "Left يبقي صف Mona فارغ المنطقة.",
          en: "Left keeps Mona's row with blank region.",
        },
        solution: {
          language: "text",
          code: "Left Outer total = 300 + 80 = 380 (Mona region blank)\nInner total = 300 (Mona silently dropped)\nPublish Left + fix customer master data",
          explanation: {
            ar: "الإجمالي الصادق 380 مع تنبيه جودة، لا 300 نظيف كاذب.",
            en: "The honest total is 380 with a quality alert, not a clean false 300.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Unpivot شهور",
          en: "Exercise: Unpivot months",
        },
        prompt: {
          ar: "جدول عريض: Region | Jan | Feb وصف North: ‏160 | 50. حوّله طويلًا واكتب الصفوف.",
          en: "Wide table: Region | Jan | Feb, North row: 160 | 50. Make it long and write the rows.",
        },
        requirements: {
          ar: ["عمودا Month وRevenue."],
          en: ["Month and Revenue columns."],
        },
        hint: {
          ar: "صف لكل شهر.",
          en: "A row per month.",
        },
        solution: {
          language: "text",
          code: "North | Jan | 160\nNorth | Feb | 50",
          explanation: {
            ar: "صورة طويلة تصلح رسمًا زمنيًا وفلترة شهر.",
            en: "Long shape suits time charts and month filtering.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Merge ربط بمفتاح ونوعه قرار جودة بيانات.",
      "Append يكدّس بنى متماثلة بعد توحيدها.",
      "Unpivot يجعل العريض طويلًا صالحًا للتحليل.",
      "معاملات تبدّل بيئات دون تحرير خطوات.",
      "طيّ الاستعلام يدع المصدر يعمل؛ كسره بطء محلي.",
    ],
    takeawaysEn: [
      "Merge joins by key; its kind is a data-quality decision.",
      "Append stacks identical structures after unifying them.",
      "Unpivot makes wide data long and analysis-ready.",
      "Parameters switch environments without editing steps.",
      "Query folding lets the source work; breaking it is local slowness.",
    ],
    glossary: [
      {
        term: "Merge Queries",
        definition: {
          ar: "دمج جدولين بمفتاح كـJOIN.",
          en: "Joining two tables by key.",
        },
      },
      {
        term: "Append Queries",
        definition: {
          ar: "تكديس صفوف جداول متماثلة البنية.",
          en: "Stacking rows of same-structure tables.",
        },
      },
      {
        term: "Unpivot",
        definition: {
          ar: "قلب أعمدة عريضة إلى صفوف طويلة.",
          en: "Turning wide columns into long rows.",
        },
      },
      {
        term: "Parameter",
        definition: {
          ar: "قيمة مسماة تستعملها الخطوات.",
          en: "Named value referenced by steps.",
        },
      },
      {
        term: "Query Folding",
        definition: {
          ar: "ترجمة الخطوات لاستعلام مصدر واحد.",
          en: "Translating steps into one source query.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: merge + append\n-- Left Outer Sales x Customers on Customer, expand Region\n-- Append Jan (160) + Feb (70) = 2025 revenue 230",
    quiz: [
      {
        questionAr:
          "عميل مبيعات غير موجود في جدول العملاء وتريد كشف المشكلة لا إخفاءها. نوع الربط؟",
        questionEn:
          "A sales customer missing from Customers; you want to reveal, not hide, the problem. Join kind?",
        optionsAr: [
          "Left Outer من المبيعات",
          "Inner",
          "حذف المبيعات",
          "Append",
        ],
        optionsEn: [
          "Left Outer from sales",
          "Inner",
          "Delete the sales",
          "Append",
        ],
        answer: 0,
        explanationAr: "Left يبقي الصف فارغ الصفة فيظهر الخلل.",
        explanationEn:
          "Left keeps the row with blank attribute, exposing the flaw.",
      },
      {
        questionAr: "12 ملف شهر بنفس الأعمدة لجدول واحد. الأداة؟",
        questionEn: "12 monthly files with same columns into one table. Tool?",
        optionsAr: ["Merge", "Append", "Pivot", "Relationship"],
        optionsEn: ["Merge", "Append", "Pivot", "Relationship"],
        answer: 1,
        explanationAr: "تكديس صفوف بنى متماثلة هو Append.",
        explanationEn: "Stacking same-structure rows is Append.",
      },
      {
        questionAr: "أعمدة Jan..Dec عريضة تعيق رسمًا زمنيًا. الحل؟",
        questionEn: "Wide Jan..Dec columns block a time chart. Fix?",
        optionsAr: [
          "حذف الشهور",
          "Merge مع نفسه",
          "Unpivot إلى Month وValue",
          "تغيير الألوان",
        ],
        optionsEn: [
          "Delete months",
          "Merge with itself",
          "Unpivot to Month and Value",
          "Change colors",
        ],
        answer: 2,
        explanationAr: "الصورة الطويلة هي صورة التحليل.",
        explanationEn: "Long shape is the analysis shape.",
      },
      {
        questionAr: "View Native Query غير متاح عند خطوة. المعنى؟",
        questionEn: "View Native Query unavailable at a step. Meaning?",
        optionsAr: [
          "البيانات محذوفة",
          "الترخيص منتهٍ",
          "الملف على Mac",
          "طيّ الاستعلام انكسر عندها أو قبلها",
        ],
        optionsEn: [
          "Data is deleted",
          "License expired",
          "File is on Mac",
          "Query folding broke at or before it",
        ],
        answer: 3,
        explanationAr: "غياب SQL المطوي علامة كسر الطي.",
        explanationEn: "Missing folded SQL signals broken folding.",
      },
    ],
  },
  {
    slug: "data-modeling-star-snowflake-fact-dimension",
    titleAr:
      "النمذجة والمخطط النجمي (Data Modeling and Star Schema): حقائق (Facts) وأبعاد (Dimensions)",
    titleEn: "Data modeling and star schema: facts and dimensions",
    summaryAr:
      "لماذا لا نضع كل شيء في جدول واحد: جدول حقائق بمقاييس ومفاتيح، وأبعاد وصفية حوله كمخطط نجمي (Star) مقابل ثلجي (Snowflake)، وحبة الجدول (Grain) التي تحدد معنى كل صف، بتفكيك مثالنا إلى Sales وCustomers وProducts وDates.",
    summaryEn:
      "Why not put everything in one table: a fact table with measures and keys, descriptive dimensions around it as a star schema versus snowflake, and table grain defining each row's meaning—decomposing our example into Sales, Customers, Products, and Dates.",
    duration: "85 دقيقة",
    source: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    objectivesAr: [
      "تمييز جدول الحقائق من الأبعاد بمعيار القياس والوصف.",
      "تحديد حبة (Grain) جدول المبيعات وصياغتها جملة واحدة.",
      "رسم مخطط نجمي لمثالنا بمفاتيحه.",
      "مقارنة Star بـSnowflake واختيار الافتراضي في Power BI.",
      "تجنب جدول واحد عملاق وعلاقات كثيرة-لكثيرة مبكرة.",
    ],
    objectivesEn: [
      "Distinguish fact from dimension tables by measure versus description.",
      "State the sales table grain in one sentence.",
      "Draw a star schema for our example with its keys.",
      "Compare star with snowflake and choose Power BI's default.",
      "Avoid one giant table and premature many-to-many relationships.",
    ],
    explanationAr: [
      "جدول الحقائق (Fact) يحمل أحداثًا قابلة للقياس: كل صف طلب بمبلغ وكمية ومفاتيح تشير لأبعاد. جدول البعد (Dimension) يحمل أوصافًا للفلترة والتجميع: عميل ومنطقته، منتج وفئته، تاريخ وشهره وسنته. المقاييس تُجمع (SUM) والأوصاف تُفلتر وتُقسّم؛ خلطهما في جدول واحد يكرر الأوصاف ويصعّب الصيانة والفلترة.",
      "الحبة (Grain) معنى الصف الواحد: «صف لكل بند طلب» عندنا. إن اختلطت حبتان (طلبات وبنود) في جدول واحد تضاعفت المبالغ عند الربط. اكتب الحبة جملة قبل البناء والتزمها؛ أغلب كوارث الإجماليات حبة ملتبسة.",
      "المخطط النجمي (Star Schema): حقائق في الوسط وأبعاد مسطحة حولها بعلاقة واحدة لكل بعد — الافتراضي الموصى به في Power BI لسرعته وبساطة DAX. الثلجي (Snowflake) يطبّع الأبعاد لجداول فرعية (منتج←فئة←قسم) فيوفر تكرارًا لكنه يضيف علاقات وبطئًا وتعقيد فلترة؛ لا تثلج إلا لسبب قوي.",
    ],
    explanationEn: [
      "A fact table holds measurable events: each order row with amount, quantity, and keys pointing to dimensions. A dimension table holds descriptions for filtering and grouping: customer and region, product and category, date with month and year. Measures aggregate (SUM); descriptions filter and slice; mixing them in one table repeats descriptions and complicates maintenance and filtering.",
      "Grain is one row's meaning: 'one row per order line' for us. Mixing two grains (orders and lines) in one table doubles amounts when joining. Write the grain as a sentence before building and obey it; most total disasters are ambiguous grain.",
      "Star schema: facts in the center, flat dimensions around, one relationship per dimension—the recommended default in Power BI for speed and DAX simplicity. Snowflake normalizes dimensions into sub-tables (product→category→department), saving repetition but adding relationships, slowness, and filter complexity; snowflake only for a strong reason.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تفكيك جدولنا الستة",
          en: "Start here: easy example first—decomposing our six rows",
        },
        paragraphs: {
          ar: [
            "FactSales: ‏OrderID وDateKey وCustomerKey وProductKey وQty وUnitPrice وUnitCost (6 صفوف). DimCustomer: ‏3 صفوف (Sara/North، Omar/South، Lina/North). DimProduct: صفان (Keyboard، Mouse). DimDate: صف لكل يوم بسمات سنة وشهر. الإيراد ما يزال 300، لكن «North» مكتوبة مرة لكل عميل لا في كل طلب، وتغيير منطقة Sara يعدّل صفًا واحدًا.",
            "المفاتيح أرقام ثابتة (CustomerKey) لا أسماء نصية؛ الاسم قد يتغير أو يتكرر لعميلين، المفتاح لا. هذه عادة النمذجة الأولى.",
          ],
          en: [
            "FactSales: OrderID, DateKey, CustomerKey, ProductKey, Qty, UnitPrice, UnitCost (6 rows). DimCustomer: 3 rows (Sara/North, Omar/South, Lina/North). DimProduct: 2 rows (Keyboard, Mouse). DimDate: a row per day with year/month attributes. Revenue is still 300, but 'North' is written once per customer, not per order, and changing Sara's region edits one row.",
            "Keys are stable numbers (CustomerKey), not text names; a name may change or repeat across two customers, a key does not. That is modeling habit number one.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "FactSales (6 rows): OrderID, DateKey, CustomerKey, ProductKey, Qty, UnitPrice, UnitCost\nDimCustomer (3): CustomerKey, Customer, Region\nDimProduct (2): ProductKey, Product\nDimDate: DateKey, Date, Year, Month, MonthName\nTotal Revenue = 300",
          explanation: {
            ar: "نجمة مثالنا: حقائق وسط وأبعاد حولها.",
            en: "Our example star: facts center, dimensions around.",
          },
          expectedOutput: "Total Revenue = 300",
        },
      },
      {
        title: {
          ar: "حبة وقياسات قابلة للجمع وأخرى لا",
          en: "Grain and additive versus non-additive measures",
        },
        paragraphs: {
          ar: [
            "الكمية والإيراد والربح قابلة للجمع عبر كل الأبعاد (Additive). السعر والنسبة المئوية لا تُجمع: متوسط سعر أو هامش يُحسب من مجموعين (ربح÷إيراد) لا بجمع نسب الصفوف. عدد العملاء المميز لا يُجمع عبر المناطق إن اشترى عميل من منطقتين. معرفة نوع القياس تمنع إجماليات كاذبة.",
            "حبة أخشن (صف لكل يوم ومنتج) تصغّر الجدول لكنها تفقد تفاصيل الطلب؛ حبة أدق تحفظ كل شيء وتكبر. اختر أدق حبة تحتاجها أسئلة العمل فعلًا.",
          ],
          en: [
            "Quantity, revenue, and profit are additive across all dimensions. Price and percentages are not summed: average price or margin is computed from two sums (profit/revenue), not by adding row ratios. Distinct customer count does not add across regions if a customer bought in two. Knowing measure type prevents false totals.",
            "Coarser grain (row per day-product) shrinks the table but loses order detail; finer grain keeps everything and grows. Choose the finest grain business questions actually need.",
          ],
        },
        table: {
          title: {
            ar: "قرار: نجمي أم ثلجي أم جدول واحد؟",
            en: "Decision: star, snowflake, or one table?",
          },
          headers: {
            ar: ["السيناريو", "الاختيار", "لماذا"],
            en: ["Scenario", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج Power BI قياسي سريع",
                "Star Schema",
                "علاقات بسيطة وDAX واضح",
              ],
              cellsEn: [
                "Standard fast Power BI model",
                "Star schema",
                "Simple relationships, clear DAX",
              ],
            },
            {
              cellsAr: [
                "أبعاد ضخمة متكررة جدًا وحوكمة صارمة",
                "Snowflake بحذر",
                "توفير تكرار مقابل تعقيد",
              ],
              cellsEn: [
                "Huge repetitive dimensions, strict governance",
                "Snowflake cautiously",
                "Saves repetition for complexity",
              ],
            },
            {
              cellsAr: [
                "تحليل سريع لمرة واحدة",
                "جدول واحد مؤقت",
                "لا تبنِ نموذجًا لاستعمال واحد",
              ],
              cellsEn: [
                "One-off quick analysis",
                "Temporary single table",
                "Do not build a model for one use",
              ],
            },
            {
              cellsAr: [
                "مصدر مطبّع من نظام تشغيلي",
                "شكّل لنجمي في Power Query/مستودع",
                "التشغيلي ليس تحليليًا",
              ],
              cellsEn: [
                "Normalized operational source",
                "Shape to star in Power Query/warehouse",
                "Operational is not analytical",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أسماء وإخفاء وترتيب: نموذج يفهمه غيرك",
          en: "Names, hiding, ordering: a model others understand",
        },
        paragraphs: {
          ar: [
            "سمِّ الجداول بلا بادئات تقنية غامضة عند العرض (Sales, Customer, Product, Date) أو ببادئة واضحة متسقة، وأخفِ أعمدة المفاتيح من عرض التقرير (Hide in Report View) فلا يراها المستهلك، ورتّب الأعمدة ونسّق المقاييس (عملة، نسبة) من النموذج مرة واحدة. أضف وصفًا (Description) لكل مقياس مهم: تعريفه ومصدره.",
            "النموذج الجيد يجيب سؤال «من أين جاء هذا الرقم؟» دون سؤالك. هذه هي الحوكمة العملية.",
          ],
          en: [
            "Name tables without cryptic technical prefixes for display (Sales, Customer, Product, Date) or with a clear consistent prefix, hide key columns from report view so consumers do not see them, and order columns and format measures (currency, percent) once in the model. Add a description to each important measure: its definition and source.",
            "A good model answers 'where did this number come from?' without asking you. That is practical governance.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: جدول واحد عملاق دين مؤجل",
            en: "Warning: one giant table is deferred debt",
          },
          body: {
            ar: "يبدأ سريعًا ثم تتكاثر الأعمدة والنسخ والفلترة الملتبسة؛ النجمة من البداية أرخص من إعادة بناء بعد النشر.",
            en: "It starts fast, then columns, copies, and ambiguous filtering multiply; a star from the start is cheaper than rebuilding after publishing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حبة ملتبسة تضاعف الإجمالي",
          en: "Mistake: ambiguous grain doubles the total",
        },
        body: {
          ar: "طلب وبنوده في جدول واحد ثم ربط يعيد عدّ مبلغ الطلب لكل بند.",
          en: "Order and its lines in one table, then a join recounts the order amount per line.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع نسب مئوية صفية",
          en: "Mistake: summing row percentages",
        },
        body: {
          ar: "الهامش = مجموع الربح ÷ مجموع الإيراد، لا مجموع هوامش الصفوف.",
          en: "Margin = total profit / total revenue, not sum of row margins.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح نصية بالأسماء",
          en: "Mistake: text keys from names",
        },
        body: {
          ar: "عميلان باسم Sara يندمجان خطأ؛ مفتاح رقمي ثابت يفصلهما.",
          en: "Two customers named Sara merge wrongly; a stable numeric key separates them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صياغة حبة",
          en: "Exercise: state the grain",
        },
        prompt: {
          ar: "جدول فيه صف لكل منتج في كل طلب. اكتب الحبة جملة، وماذا يحدث لو أضفت صف إجمالي طلب؟",
          en: "A table has a row per product in each order. Write the grain sentence; what happens if you add an order-total row?",
        },
        requirements: {
          ar: ["اذكر خطر التضاعف."],
          en: ["State the doubling risk."],
        },
        hint: {
          ar: "صف لكل بند طلب.",
          en: "One row per order line.",
        },
        solution: {
          language: "text",
          code: "Grain: one row per order line (order x product)\nAdding order-total rows mixes grains -> revenue double-counts",
          explanation: {
            ar: "حبة واحدة صارمة أو إجماليات كاذبة.",
            en: "One strict grain or false totals.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هامش صحيح",
          en: "Exercise: correct margin",
        },
        prompt: {
          ar: "من مثالنا: الربح الكلي 108 والإيراد 300. احسب الهامش، ولماذا لا تجمع هوامش الصفوف الستة؟",
          en: "From our example: total profit 108, revenue 300. Compute margin; why not sum the six row margins?",
        },
        requirements: {
          ar: ["نسبة من مجموعين."],
          en: ["Ratio of two sums."],
        },
        hint: {
          ar: "108÷300.",
          en: "108/300.",
        },
        solution: {
          language: "text",
          code: "Margin = 108 / 300 = 36%\nRow margins summed would exceed 100% and mean nothing",
          explanation: {
            ar: "الهامش الكلي 36% بنسبة مجموعين.",
            en: "Overall margin 36% as a ratio of sums.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حقائق تقيس وأبعاد تصف وتفلتر.",
      "الحبة جملة واحدة قبل البناء والتزام صارم.",
      "النجمي افتراضي Power BI؛ الثلجي استثناء مبرر.",
      "مفاتيح رقمية ثابتة لا أسماء.",
      "نسب من مجموعين لا جمع نسب صفية.",
    ],
    takeawaysEn: [
      "Facts measure; dimensions describe and filter.",
      "Grain is one sentence before building, strictly obeyed.",
      "Star is Power BI's default; snowflake a justified exception.",
      "Stable numeric keys, not names.",
      "Ratios from two sums, never summed row ratios.",
    ],
    glossary: [
      {
        term: "Fact table",
        definition: {
          ar: "جدول أحداث قابلة للقياس بمفاتيح أبعاد.",
          en: "Measurable events with dimension keys.",
        },
      },
      {
        term: "Dimension table",
        definition: {
          ar: "جدول أوصاف للفلترة والتجميع.",
          en: "Descriptions for filtering and grouping.",
        },
      },
      {
        term: "Grain",
        definition: {
          ar: "معنى الصف الواحد في الجدول.",
          en: "Meaning of one table row.",
        },
      },
      {
        term: "Star schema",
        definition: {
          ar: "حقائق وسط وأبعاد مسطحة حولها.",
          en: "Facts center, flat dimensions around.",
        },
      },
      {
        term: "Snowflake schema",
        definition: {
          ar: "أبعاد مطبّعة لجداول فرعية.",
          en: "Dimensions normalized into sub-tables.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: star schema\n-- FactSales(6) + DimCustomer(3) + DimProduct(2) + DimDate\n-- Grain: one row per order line | Total = 300 | Margin = 108/300 = 36%",
    quiz: [
      {
        questionAr: "أي عمود ينتمي لجدول حقائق؟",
        questionEn: "Which column belongs in a fact table?",
        optionsAr: [
          "اسم العميل ومنطقته فقط",
          "Qty وUnitPrice ومفاتيح أبعاد",
          "اسم الشهر فقط",
          "فئة المنتج فقط",
        ],
        optionsEn: [
          "Only customer name and region",
          "Qty, UnitPrice, and dimension keys",
          "Only month name",
          "Only product category",
        ],
        answer: 1,
        explanationAr: "الحقائق مقاييس ومفاتيح؛ الأوصاف في الأبعاد.",
        explanationEn:
          "Facts hold measures and keys; descriptions live in dimensions.",
      },
      {
        questionAr: "إجمالي تضاعف بعد إضافة صفوف إجمالي طلب لجدول بنود. السبب؟",
        questionEn:
          "Total doubled after adding order-total rows to a lines table. Cause?",
        optionsAr: [
          "الألوان",
          "الترخيص",
          "خلط حبتين في جدول واحد",
          "اسم الجدول",
        ],
        optionsEn: [
          "Colors",
          "Licensing",
          "Mixing two grains in one table",
          "Table name",
        ],
        answer: 2,
        explanationAr: "حبة ملتبسة تعيد عدّ المبالغ.",
        explanationEn: "Ambiguous grain recounts amounts.",
      },
      {
        questionAr: "هامش ربح كلي من ربح 108 وإيراد 300؟",
        questionEn: "Overall profit margin from profit 108 and revenue 300?",
        optionsAr: ["108%", "مجموع هوامش الصفوف", "72%", "36%"],
        optionsEn: ["108%", "Sum of row margins", "72%", "36%"],
        answer: 3,
        explanationAr: "108÷300=36%.",
        explanationEn: "108/300=36%.",
      },
      {
        questionAr: "لماذا النجمي افتراضي في Power BI؟",
        questionEn: "Why is star the Power BI default?",
        optionsAr: [
          "علاقات بسيطة وسرعة وDAX واضح",
          "يحذف البيانات",
          "يلغي التراخيص",
          "يعمل على Mac",
        ],
        optionsEn: [
          "Simple relationships, speed, clear DAX",
          "It deletes data",
          "It removes licensing",
          "It runs on Mac",
        ],
        answer: 0,
        explanationAr: "بساطة العلاقات تنعكس أداءً ووضوحًا.",
        explanationEn:
          "Relationship simplicity becomes performance and clarity.",
      },
    ],
  },
  {
    slug: "build-star-model-hands-on-checkpoint",
    titleAr:
      "بناء النموذج النجمي عمليًا (Building the Star Model Hands-On): نقطة تحقق الوحدة الأولى",
    titleEn: "Building the star model hands-on: unit one checkpoint",
    summaryAr:
      "تطبيق شامل للوحدة: من ملف مبيعات خام إلى FactSales وDimCustomer وDimProduct وDimDate بعلاقات واحد-لكثير وإخفاء مفاتيح وتنسيق، وقائمة تحقق قبول تثبت 300 و210 و90 قبل دخول DAX العميق.",
    summaryEn:
      "Unit capstone application: from a raw sales file to FactSales, DimCustomer, DimProduct, and DimDate with one-to-many relationships, hidden keys, and formatting, plus an acceptance checklist proving 300, 210, and 90 before deep DAX.",
    duration: "90 دقيقة",
    source: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    objectivesAr: [
      "تشكيل جداول حقائق وأبعاد من مصدر خام واحد.",
      "ربط الأبعاد بالحقائق علاقات واحد-لكثير باتجاه مفرد.",
      "إخفاء مفاتيح وتنسيق أعمدة وتسمية بلغة عمل.",
      "تنفيذ قائمة تحقق قبول بأرقام حرفية.",
      "توثيق الحبة والمصدر والقرارات في وصف النموذج.",
    ],
    objectivesEn: [
      "Shape fact and dimension tables from one raw source.",
      "Relate dimensions to facts one-to-many, single direction.",
      "Hide keys, format columns, and name in business language.",
      "Run an acceptance checklist with literal numbers.",
      "Document grain, source, and decisions in model descriptions.",
    ],
    explanationAr: [
      "نقطة تحقق لا درس مفاهيم جديد: تجمع الاتصال والتنظيف والتشكيل والنمذجة في بناء واحد قابل للفحص. المعيار ليس «يبدو جميلًا» بل أرقام قبول حرفية وعلاقات نظيفة وحبة موثقة؛ نموذج يجتازها جاهز لـDAX، وغيره يصلح الآن أرخص من إصلاح تقارير فوقه.",
      "من جدول خام واحد نشتق الأبعاد: نسخ الاستعلام مرجعًا ثم إزالة أعمدة وإزالة تكرار مفتاح لكل بعد، وجدول حقائق بالمفاتيح والمقاييس الخام فقط. في إنتاج حقيقي تأتي الأبعاد من مصادرها الموثوقة أو مستودع؛ الاشتقاق هنا تعليمي لبيانات صغيرة وموثق كذلك.",
      "قبول النموذج: صفوف حقائق 6، عملاء 3، منتجات 2، DimDate ‏731، إجمالي 300، North ‏210، South ‏90، Keyboard ‏190، Mouse ‏110، لا عضو فارغ، لا علاقة Both، مفاتيح مخفية. أي انحراف يوقف التقدم حتى يفسر.",
    ],
    explanationEn: [
      "A checkpoint, not a new-concepts lesson: it combines connecting, cleaning, shaping, and modeling into one inspectable build. The criterion is not 'looks pretty' but literal acceptance numbers, clean relationships, and documented grain; a model passing it is ready for DAX, otherwise fixing now is cheaper than fixing reports above it.",
      "From one raw table we derive dimensions: reference the query, remove columns, deduplicate the key per dimension, and a fact table with keys and raw measures only. In real production dimensions come from trusted sources or a warehouse; deriving here is educational for small data and documented as such.",
      "Model acceptance: fact rows 6, customers 3, products 2, DimDate 731, total 300, North 210, South 90, Keyboard 190, Mouse 110, no blank member, no Both relationships, keys hidden. Any deviation stops progress until explained.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اشتقاق DimCustomer",
          en: "Start here: easy example first—deriving DimCustomer",
        },
        paragraphs: {
          ar: [
            "في Power Query انقر يمين استعلام Sales النظيف ← Reference وسمِّه DimCustomer. أبقِ CustomerKey وCustomer وRegion فقط (Remove Other Columns) ثم Remove Duplicates على CustomerKey: النتيجة 3 صفوف Sara/North وOmar/South وLina/North. كرر لـDimProduct بمفتاح منتج وصفين، وFactSales بالمفاتيح وQty وUnitPrice وUnitCost وDateKey فقط.",
            "إن ظهر عميل مكرر بمفتاحين فالمفتاح في المصدر غير ثابت؛ أصلح المصدر أو عيّن مفتاحًا بديلًا موثقًا قبل الربط.",
          ],
          en: [
            "In Power Query right-click the clean Sales query → Reference, name it DimCustomer. Keep only CustomerKey, Customer, Region (Remove Other Columns), then Remove Duplicates on CustomerKey: result 3 rows Sara/North, Omar/South, Lina/North. Repeat for DimProduct with product key and 2 rows, and FactSales with keys, Qty, UnitPrice, UnitCost, DateKey only.",
            "If a customer appears duplicated with two keys, the source key is unstable; fix the source or assign a documented surrogate key before relating.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "DimCustomer: 3 rows (Sara/North, Omar/South, Lina/North)\nDimProduct: 2 rows (Keyboard, Mouse)\nFactSales: 6 rows, keys + Qty/UnitPrice/UnitCost\nDimDate: 731 rows (2024-2025)",
          explanation: {
            ar: "أبعاد مشتقة وحقائق وجدول تواريخ بأعداد صفوفها.",
            en: "Derived dimensions, facts, and date table with row counts.",
          },
          expectedOutput: "6 facts, 3 customers, 2 products, 731 dates",
        },
      },
      {
        title: {
          ar: "ربط وإخفاء وتنسيق وتوثيق",
          en: "Relate, hide, format, and document",
        },
        paragraphs: {
          ar: [
            "Model view: اربط DimCustomer وDimProduct وDimDate إلى FactSales واحد-لكثير Single، وتأكد أن الأسهم من الأبعاد للحقائق. أخفِ أعمدة المفاتيح في كل الجداول من Report view، ونسّق UnitPrice وUnitCost عملة، وسمِّ الجداول بلغة عمل، واكتب وصف FactSales: «حبة: صف لكل بند طلب؛ مصدر: sales.csv؛ تحديث: يدوي تعليمي».",
            "عطّل تحميل استعلامات وسيطة (Enable Load إيقاف) حتى لا تدخل جداول خام زائدة النموذج؛ ما لا يحتاجه التقرير لا يُحمّل.",
          ],
          en: [
            "Model view: relate DimCustomer, DimProduct, DimDate to FactSales one-to-many Single, confirming arrows from dimensions to facts. Hide key columns in all tables from report view, format UnitPrice and UnitCost as currency, name tables in business language, and write FactSales description: 'Grain: one row per order line; source: sales.csv; refresh: manual, educational.'",
            "Disable load for intermediate queries so extra raw tables do not enter the model; what the report does not need is not loaded.",
          ],
        },
        table: {
          title: {
            ar: "قائمة قبول النموذج",
            en: "Model acceptance checklist",
          },
          headers: {
            ar: ["الفحص", "المتوقع", "إن انحرف"],
            en: ["Check", "Expected", "If it deviates"],
          },
          rows: [
            {
              cellsAr: ["صفوف FactSales", "6", "تكرار أو حذف تنظيف"],
              cellsEn: [
                "FactSales rows",
                "6",
                "Duplicate or cleaning deletion",
              ],
            },
            {
              cellsAr: ["إجمالي إيراد", "300", "حبة أو نوع أو علاقة"],
              cellsEn: ["Total revenue", "300", "Grain, type, or relationship"],
            },
            {
              cellsAr: ["North / South", "210 / 90", "بعد عميل أو فلتر"],
              cellsEn: [
                "North / South",
                "210 / 90",
                "Customer dimension or filter",
              ],
            },
            {
              cellsAr: ["عضو فارغ", "لا يوجد", "سلامة مرجعية"],
              cellsEn: ["Blank member", "None", "Referential integrity"],
            },
            {
              cellsAr: ["اتجاهات العلاقات", "Single كلها", "غموض مسارات"],
              cellsEn: [
                "Relationship directions",
                "All Single",
                "Path ambiguity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صفحة تحقق مؤقتة ثم حذفها بوعي",
          en: "A temporary verification page, then conscious removal",
        },
        paragraphs: {
          ar: [
            "أنشئ صفحة QA فيها بطاقات إجمالي وNorth وSouth ورسما منطقة ومنتج ومصفوفة عملاء؛ طابق كل رقم بقائمة القبول. احتفظ بصفحة QA مخفية (Hide Page) في ملفات العمل الحقيقية لفحص ما بعد التحديث، ولا تنشرها للمستهلكين.",
            "وثّق نتيجة القبول بتاريخها في وصف النموذج أو ملف مشروع؛ «كان صحيحًا يومًا» بلا تاريخ لا يكفي عند تغير مصدر.",
          ],
          en: [
            "Create a QA page with total, North, South cards, region and product charts, and a customer matrix; match every number to the acceptance list. Keep a hidden QA page in real working files for post-refresh checks, and do not publish it to consumers.",
            "Document acceptance results with their date in the model description or project file; 'it was correct once' without a date is not enough when sources change.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صفحة QA مخفية عادة مهنية",
            en: "Tip: a hidden QA page is a professional habit",
          },
          body: {
            ar: "بعد كل تحديث كبير افتح QA وقارن أرقام قبول معروفة قبل إعلان نجاح التحديث للفريق.",
            en: "After every major refresh open QA and compare known acceptance numbers before announcing refresh success to the team.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحميل كل الاستعلامات الوسيطة",
          en: "Mistake: loading all intermediate queries",
        },
        body: {
          ar: "جداول خام زائدة تربك المستهلك وتكبر النموذج؛ عطّل Enable Load.",
          en: "Extra raw tables confuse consumers and bloat the model; disable Enable Load.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول نموذج برقم إجمالي فقط",
          en: "Mistake: accepting a model on total alone",
        },
        body: {
          ar: "إجمالي صحيح قد يخفي تقسيمًا خاطئًا؛ افحص منطقة ومنتجًا وعميلًا.",
          en: "A correct total can hide wrong splits; check region, product, customer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أبعاد مشتقة في إنتاج بلا توثيق",
          en: "Mistake: derived dimensions in production undocumented",
        },
        body: {
          ar: "اشتقاق تعليمي هنا؛ إنتاجيًا مصدر موثوق أو مستودع ووثّق.",
          en: "Educational derivation here; in production a trusted source or warehouse, documented.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قائمة قبول كاملة",
          en: "Exercise: full acceptance list",
        },
        prompt: {
          ar: "اكتب قيم القبول الثمانية لنموذجنا من الذاكرة ثم تحقق.",
          en: "Write the eight acceptance values for our model from memory, then verify.",
        },
        requirements: {
          ar: ["صفوف وإجمالي وتقسيمات."],
          en: ["Rows, total, splits."],
        },
        hint: {
          ar: "300 و210 و90 و190 و110.",
          en: "300, 210, 90, 190, 110.",
        },
        solution: {
          language: "text",
          code: "Facts 6 | Customers 3 | Products 2 | Dates 731\nTotal 300 | North 210 | South 90 | Keyboard 190 | Mouse 110",
          explanation: {
            ar: "أرقام قبول تثبت النموذج قبل DAX.",
            en: "Acceptance numbers proving the model before DAX.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص انحراف",
          en: "Exercise: diagnose a deviation",
        },
        prompt: {
          ar: "إجمالي 380 وأعمدة منطقة 300. ما الفحص الأول والسبب الأرجح؟",
          en: "Total 380, region bars 300. First check and most likely cause?",
        },
        requirements: {
          ar: ["عضو فارغ ومفاتيح بلا بعد."],
          en: ["Blank member and keys without dimension."],
        },
        hint: {
          ar: "80 بلا عميل مطابق.",
          en: "80 with no matching customer.",
        },
        solution: {
          language: "text",
          code: "Check blank member / fact keys missing in DimCustomer\nLikely: revenue 80 with unknown customer key",
          explanation: {
            ar: "سلامة مرجعية قبل أي تعديل DAX.",
            en: "Referential integrity before any DAX edit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج مقبول بأرقام حرفية لا بانطباع بصري.",
      "أبعاد مشتقة تعليميًا ومصادر موثوقة إنتاجيًا.",
      "علاقات Single ومفاتيح مخفية وحبة موثقة.",
      "صفحة QA مخفية لفحص ما بعد التحديث.",
      "300 و210 و90 و190 و110 بوابة عبور لـDAX.",
    ],
    takeawaysEn: [
      "A model accepted by literal numbers, not visual impression.",
      "Derived dimensions educationally; trusted sources in production.",
      "Single relationships, hidden keys, documented grain.",
      "Hidden QA page for post-refresh checks.",
      "300, 210, 90, 190, 110 gate the way to DAX.",
    ],
    glossary: [
      {
        term: "Acceptance checklist",
        definition: {
          ar: "قائمة فحوص قبول بأرقام متوقعة.",
          en: "Acceptance checks with expected numbers.",
        },
      },
      {
        term: "Surrogate key",
        definition: {
          ar: "مفتاح بديل ثابت يعيّن تحليليًا.",
          en: "Stable analytically assigned substitute key.",
        },
      },
      {
        term: "Enable Load",
        definition: {
          ar: "خيار تحميل الاستعلام إلى النموذج.",
          en: "Option to load a query into the model.",
        },
      },
      {
        term: "QA page",
        definition: {
          ar: "صفحة تحقق مخفية بأرقام معروفة.",
          en: "Hidden verification page with known numbers.",
        },
      },
      {
        term: "Reference query",
        definition: {
          ar: "استعلام يبني على آخر دون نسخ خطواته.",
          en: "Query building on another without copying steps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: model checkpoint\n-- FactSales 6 + DimCustomer 3 + DimProduct 2 + DimDate 731\n-- Acceptance: Total 300 | North 210 | South 90 | Keyboard 190 | Mouse 110",
    quiz: [
      {
        questionAr: "إجمالي صحيح 300 لكن North ‏190 وSouth ‏110. الحكم؟",
        questionEn: "Total correct 300 but North 190 and South 110. Verdict?",
        optionsAr: [
          "مقبول",
          "خطأ تقريب",
          "مرفوض؛ تقسيم منطقة خاطئ رغم إجمالي صحيح",
          "يحتاج Both",
        ],
        optionsEn: [
          "Accepted",
          "Rounding error",
          "Rejected; region split wrong despite correct total",
          "Needs Both",
        ],
        answer: 2,
        explanationAr: "190/110 تقسيم منتج لا منطقة؛ القبول يفحص تقسيمات.",
        explanationEn:
          "190/110 is product split, not region; acceptance checks splits.",
      },
      {
        questionAr: "استعلام وسيط خام لا يحتاجه التقرير؟",
        questionEn: "Intermediate raw query the report does not need?",
        optionsAr: [
          "حمّله دائمًا",
          "احذف المصدر",
          "انشره للمستهلكين",
          "عطّل Enable Load",
        ],
        optionsEn: [
          "Always load it",
          "Delete the source",
          "Publish it to consumers",
          "Disable Enable Load",
        ],
        answer: 3,
        explanationAr: "ما لا يحتاجه التقرير لا يدخل النموذج.",
        explanationEn:
          "What the report does not need does not enter the model.",
      },
      {
        questionAr: "DimCustomer مشتق من مبيعات في إنتاج حقيقي؟",
        questionEn: "DimCustomer derived from sales in real production?",
        optionsAr: [
          "يفضل مصدر موثوق/مستودع وموثق إن اشتق",
          "ممنوع مطلقًا في كل حال",
          "بلا توثيق أبدًا",
          "يغني عن مفاتيح",
        ],
        optionsEn: [
          "Prefer trusted source/warehouse; document if derived",
          "Absolutely forbidden always",
          "Never document",
          "Replaces keys",
        ],
        answer: 0,
        explanationAr: "اشتقاق هنا تعليمي؛ إنتاجيًا حوكمة مصدر.",
        explanationEn:
          "Derivation here is educational; production needs source governance.",
      },
      {
        questionAr: "صفحة QA بعد تحديث كبير وظيفتها؟",
        questionEn: "Hidden QA page after major refresh, its job?",
        optionsAr: [
          "زخرفة تقرير",
          "مقارنة أرقام قبول معروفة قبل إعلان نجاح",
          "بديل ترخيص",
          "حذف بيانات",
        ],
        optionsEn: [
          "Report decoration",
          "Compare known acceptance numbers before announcing success",
          "License substitute",
          "Delete data",
        ],
        answer: 1,
        explanationAr: "فحص سريع موثوق بعد كل تحديث مهم.",
        explanationEn: "Quick trusted check after every important refresh.",
      },
    ],
  },
];
