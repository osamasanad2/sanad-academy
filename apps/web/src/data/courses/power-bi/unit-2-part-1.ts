import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "relationships-cardinality-cross-filter",
    titleAr:
      "العلاقات واتجاه الفلترة (Relationships, Cardinality, Cross-Filter): كيف تسري الفلاتر في النموذج",
    titleEn:
      "Relationships, cardinality, and cross-filter direction: how filters flow in the model",
    summaryAr:
      "علاقة واحد-لكثير (One-to-Many) بين بعد وحقائق، واتجاه فلترة مفرد مقابل مزدوج ومخاطره، وعلاقات نشطة وغير نشطة وغامضة، ولماذا كثير-لكثير (Many-to-Many) حل أخير لا افتراضي.",
    summaryEn:
      "One-to-many relationships between dimension and facts, single versus both cross-filter direction and its risks, active/inactive and ambiguous relationships, and why many-to-many is a last resort, not a default.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand",
    objectivesAr: [
      "إنشاء علاقة واحد-لكثير صحيحة بين بعد وحقائق.",
      "شرح اتجاه الفلترة المفرد ولماذا هو الافتراضي الآمن.",
      "تشخيص علاقة غامضة ومسارات فلترة متعددة.",
      "استخدام علاقة غير نشطة بمقياس محدد عند الحاجة.",
      "تجنب كثير-لكثير بجدول جسر (Bridge) عند الضرورة.",
    ],
    objectivesEn: [
      "Create a correct one-to-many relationship between dimension and facts.",
      "Explain single cross-filter direction and why it is the safe default.",
      "Diagnose ambiguous relationships and multiple filter paths.",
      "Use an inactive relationship for a specific measure when needed.",
      "Avoid many-to-many with a bridge table when necessary.",
    ],
    explanationAr: [
      "العلاقة تربط مفتاح بعد فريد (واحد) بمفتاح حقائق مكرر (كثير): DimCustomer.CustomerKey واحد لكل عميل، وFactSales.CustomerKey يتكرر مع كل طلب. الفلتر يسري من البعد إلى الحقائق: اختيار Region=North يفلتر العملاء الشماليين ثم طلباتهم فيعطي 210. هذا اتجاه مفرد (Single) وهو الافتراضي الآمن.",
      "اتجاه مزدوج (Both) يجعل الحقائق تفلتر الأبعاد أيضًا؛ يبدو مريحًا لكنه يخلق مسارات غامضة وإجماليات مفاجئة وبطئًا، خاصة مع أبعاد متعددة. استعمله جراحيًا لسبب محدد وموثق، وفضّل مقياس DAX صريحًا أو إعادة نمذجة.",
      "بين جدولين علاقة نشطة واحدة فقط تسري تلقائيًا؛ علاقة ثانية (تاريخ طلب وتاريخ شحن إلى DimDate) تكون غير نشطة وتُفعّل في مقياس بـUSERELATIONSHIP. كثير-لكثير مباشرة تخفي مشكلة نمذجة غالبًا؛ جدول جسر بمفاتيح الطرفين أوضح وأسرع.",
    ],
    explanationEn: [
      "A relationship links a unique dimension key (one) to a repeated fact key (many): DimCustomer.CustomerKey is one per customer; FactSales.CustomerKey repeats per order. Filters flow from dimension to facts: choosing Region=North filters northern customers then their orders, giving 210. That is single direction, the safe default.",
      "Both direction lets facts filter dimensions too; it feels convenient but creates ambiguous paths, surprising totals, and slowness, especially with several dimensions. Use it surgically for a specific documented reason; prefer an explicit DAX measure or remodeling.",
      "Between two tables only one active relationship flows automatically; a second one (order date and ship date to DimDate) is inactive and activated in a measure with USERELATIONSHIP. Direct many-to-many usually hides a modeling problem; a bridge table with both keys is clearer and faster.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فلتر North يسري",
          en: "Start here: easy example first—the North filter flows",
        },
        paragraphs: {
          ar: [
            "في Model view اسحب DimCustomer.CustomerKey إلى FactSales.CustomerKey: تظهر علاقة 1 إلى * باتجاه مفرد. في Report ضع Slicer على DimCustomer.Region واختر North وبطاقة إيراد من FactSales: النتيجة 210 حرفيًا (طلبات Sara وLina). اختر South: ‏90. بلا علاقة لبقيت البطاقة 300 مهما فلترت.",
            "جرّب كسرها ذهنيًا: لو ربطت بالاسم بدل المفتاح ووجد عميلان Sara لاندمجت طلباتهما. المفتاح أولًا دائمًا.",
          ],
          en: [
            "In Model view drag DimCustomer.CustomerKey to FactSales.CustomerKey: a 1-to-* relationship appears, single direction. In Report, put a slicer on DimCustomer.Region, choose North, and a revenue card from FactSales: the result is exactly 210 (Sara's and Lina's orders). Choose South: 90. Without the relationship the card would stay 300 whatever you filter.",
            "Break it mentally: if you related by name and two Saras existed, their orders would merge. Keys first, always.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Total Revenue = SUMX(Sales, Sales[Qty] * Sales[UnitPrice])\n-- Slicer Region=North  -> 210\n-- Slicer Region=South  -> 90\n-- No selection         -> 300",
          explanation: {
            ar: "مقياس إيراد وفلتر منطقة يسري عبر العلاقة.",
            en: "Revenue measure with region filter flowing through the relationship.",
          },
          expectedOutput: "North 210, South 90, All 300",
        },
      },
      {
        title: {
          ar: "غموض ومسارات متعددة واتجاه مزدوج",
          en: "Ambiguity, multiple paths, and both direction",
        },
        paragraphs: {
          ar: [
            "إن وصلت الفلاتر لجدول بمسارين (بعد يفلتر حقائق تفلتر بعدًا آخر يفلتر حقائق ثانية) قد يرفض Power BI العلاقة كغامضة أو يعطي نتائج لا تتوقعها. الحل غالبًا: اتجاه مفرد في كل مكان، ونجمة نظيفة، ومقاييس صريحة للحالات الخاصة بدل فتح كل الاتجاهات.",
            "علامة خطر: إجمالي لا يساوي مجموع أجزائه الظاهرة، أو فلتر يؤثر في رسم لا علاقة له. ارجع لـModel view وتتبع الأسهم قبل لمس DAX.",
          ],
          en: [
            "If filters reach a table by two paths (dimension filters facts filtering another dimension filtering second facts), Power BI may reject the relationship as ambiguous or give unexpected results. The fix is usually single direction everywhere, a clean star, and explicit measures for special cases instead of opening all directions.",
            "Danger sign: a total not equaling the sum of its visible parts, or a filter affecting an unrelated visual. Return to Model view and trace arrows before touching DAX.",
          ],
        },
        table: {
          title: {
            ar: "قرار: اتجاه الفلترة",
            en: "Decision: cross-filter direction",
          },
          headers: {
            ar: ["السيناريو", "الاتجاه", "لماذا"],
            en: ["Scenario", "Direction", "Why"],
          },
          rows: [
            {
              cellsAr: ["نجمة قياسية بعد←حقائق", "Single", "آمن وسريع ومتوقع"],
              cellsEn: [
                "Standard star dimension→facts",
                "Single",
                "Safe, fast, predictable",
              ],
            },
            {
              cellsAr: [
                "إظهار أبعاد لها حقائق فقط في Slicer",
                "Both بحذر أو مقياس فلترة",
                "راحة مقابل غموض محتمل",
              ],
              cellsEn: [
                "Show only dimensions with facts in slicer",
                "Both cautiously or filter measure",
                "Convenience vs possible ambiguity",
              ],
            },
            {
              cellsAr: [
                "تاريخا طلب وشحن لبعد تاريخ واحد",
                "نشطة + غير نشطة بـUSERELATIONSHIP",
                "معنيان مختلفان لا يخلطان",
              ],
              cellsEn: [
                "Order and ship dates to one date dimension",
                "Active + inactive with USERELATIONSHIP",
                "Two meanings must not mix",
              ],
            },
            {
              cellsAr: [
                "طلاب ومواد كثير-لكثير",
                "جدول جسر",
                "مفاتيح صريحة قابلة للتدقيق",
              ],
              cellsEn: [
                "Students and subjects many-to-many",
                "Bridge table",
                "Explicit auditable keys",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سلامة مرجعية وصف فارغ غامض",
          en: "Referential integrity and the blank member",
        },
        paragraphs: {
          ar: [
            "طلب بمفتاح عميل غير موجود في البعد يظهر تحت قيمة فارغة (Blank) في رسوم البعد لكن إيراده في الإجمالي؛ مجموع الأعمدة الظاهرة أقل من البطاقة. هذا ليس خطأ Power BI بل كشف لسلامة مرجعية مكسورة في المصدر: أصلح البعد أو أضف عضو «Unknown» صريحًا.",
            "افحص قبل النشر: مفاتيح حقائق بلا بعد، وأبعاد بلا حقائق، وتكرار مفتاح بعد. ثلاث فحوصات تمنع أغلب شكاوى «الأرقام لا تتطابق».",
          ],
          en: [
            "An order whose customer key is missing from the dimension appears under a blank value in dimension visuals but its revenue stays in the total; visible bars sum below the card. That is not a Power BI bug but exposed broken referential integrity in the source: fix the dimension or add an explicit 'Unknown' member.",
            "Check before publishing: fact keys without dimension, dimensions without facts, duplicated dimension keys. Three checks prevent most 'numbers do not match' complaints.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: Both في كل مكان ليس حلًا",
            en: "Warning: Both everywhere is not a solution",
          },
          body: {
            ar: "فتح كل الاتجاهات يجعل كل فلتر يؤثر في كل شيء بطرق لا تتنبأ بها؛ أغلق افتراضيًا وافتح جراحيًا موثقًا.",
            en: "Opening all directions makes every filter affect everything unpredictably; closed by default, open surgically and documented.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: علاقة بالاسم النصي",
          en: "Mistake: relating by text name",
        },
        body: {
          ar: "تكرار أسماء وتغيرها يكسر الربط؛ مفاتيح رقمية ثابتة.",
          en: "Duplicate and changing names break joins; stable numeric keys.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Both لحل كل مشكلة فلترة",
          en: "Mistake: Both to solve every filtering problem",
        },
        body: {
          ar: "غموض وإجماليات مفاجئة؛ نمذجة ومقاييس صريحة أولًا.",
          en: "Ambiguity and surprising totals; modeling and explicit measures first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل العضو الفارغ",
          en: "Mistake: ignoring the blank member",
        },
        body: {
          ar: "إيراد بلا بعد يختفي من الأعمدة ويبقى بالإجمالي فيبدو تناقضًا.",
          en: "Revenue without dimension vanishes from bars but stays in total, looking contradictory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع فلتر",
          en: "Exercise: trace a filter",
        },
        prompt: {
          ar: "Slicer منتج=Keyboard وبطاقة إيراد. ما القيمة؟ وأي صفوف دخلت؟",
          en: "Product slicer = Keyboard, revenue card. What value? Which rows entered?",
        },
        requirements: {
          ar: ["اذكر الصفوف."],
          en: ["Name the rows."],
        },
        hint: {
          ar: "صفوف Keyboard هي 1 و4 و5.",
          en: "Keyboard rows are 1, 4, 5.",
        },
        solution: {
          language: "text",
          code: "Keyboard revenue = 100 + 50 + 40 = 190\nRows: 1, 4, 5 (filter DimProduct -> FactSales)",
          explanation: {
            ar: "فلتر البعد سارٍ للحقائق عبر العلاقة.",
            en: "Dimension filter flowing to facts through the relationship.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عضو فارغ",
          en: "Exercise: blank member",
        },
        prompt: {
          ar: "أضف طلبًا بمفتاح عميل 99 غير موجود وإيراد 80. بطاقة الإجمالي ومجموع أعمدة المنطقة؟",
          en: "Add an order with missing customer key 99 and revenue 80. Card total and sum of region bars?",
        },
        requirements: {
          ar: ["فسّر الفرق."],
          en: ["Explain the difference."],
        },
        hint: {
          ar: "الإجمالي يشمله والأعمدة لا.",
          en: "Total includes it; bars do not.",
        },
        solution: {
          language: "text",
          code: "Card total = 380\nRegion bars = 210 + 90 = 300 (blank member 80 hidden if filtered out)\nFix: add customer 99 or explicit Unknown member",
          explanation: {
            ar: "فرق 80 سلامة مرجعية مكسورة لا خطأ حساب.",
            en: "The 80 gap is broken referential integrity, not arithmetic error.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بعد واحد لحقائق كثيرة وفلتر يسري بعد←حقائق.",
      "Single افتراضي آمن وBoth جراحي موثق.",
      "علاقة نشطة واحدة وغير نشطة بـUSERELATIONSHIP.",
      "كثير-لكثير بجدول جسر أوضح.",
      "عضو فارغ يكشف سلامة مرجعية مكسورة.",
    ],
    takeawaysEn: [
      "One dimension to many facts; filters flow dimension→facts.",
      "Single is the safe default; Both is surgical and documented.",
      "One active relationship; inactive via USERELATIONSHIP.",
      "Many-to-many is clearer with a bridge table.",
      "A blank member exposes broken referential integrity.",
    ],
    glossary: [
      {
        term: "Cardinality",
        definition: {
          ar: "عددية العلاقة: واحد-لكثير وغيرها.",
          en: "Relationship multiplicity: one-to-many etc.",
        },
      },
      {
        term: "Cross-filter direction",
        definition: {
          ar: "اتجاه سريان الفلاتر عبر العلاقة.",
          en: "Direction filters flow through a relationship.",
        },
      },
      {
        term: "Active relationship",
        definition: {
          ar: "علاقة تسري تلقائيًا افتراضيًا.",
          en: "Relationship flowing automatically by default.",
        },
      },
      {
        term: "Bridge table",
        definition: {
          ar: "جدول وسيط يفك كثير-لكثير.",
          en: "Intermediate table resolving many-to-many.",
        },
      },
      {
        term: "Blank member",
        definition: {
          ar: "قيمة فارغة لصفوف بلا بعد مطابق.",
          en: "Blank value for rows with no matching dimension.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: relationships\n-- DimCustomer 1 -> * FactSales (Single direction)\n-- Region=North -> 210 | South -> 90 | All -> 300",
    quiz: [
      {
        questionAr: "فلتر Region لا يؤثر في بطاقة الإيراد. أول فحص؟",
        questionEn:
          "Region filter does not affect the revenue card. First check?",
        optionsAr: [
          "لون البطاقة",
          "حجم الخط",
          "اسم الملف",
          "وجود علاقة نشطة بين DimCustomer وFactSales",
        ],
        optionsEn: [
          "Card color",
          "Font size",
          "File name",
          "An active relationship between DimCustomer and FactSales",
        ],
        answer: 3,
        explanationAr: "بلا علاقة لا يسري الفلتر.",
        explanationEn: "Without a relationship the filter cannot flow.",
      },
      {
        questionAr: "لماذا Single هو الافتراضي؟",
        questionEn: "Why is Single the default?",
        optionsAr: [
          "متوقع وآمن من مسارات غامضة",
          "لأنه أبطأ",
          "لأنه يحذف بيانات",
          "لأنه يلغي DAX",
        ],
        optionsEn: [
          "Predictable and safe from ambiguous paths",
          "Because it is slower",
          "Because it deletes data",
          "Because it removes DAX",
        ],
        answer: 0,
        explanationAr: "اتجاه واحد واضح يمنع مفاجآت الإجماليات.",
        explanationEn: "One clear direction prevents total surprises.",
      },
      {
        questionAr: "تاريخ طلب وتاريخ شحن لبعد تاريخ واحد. النمط الصحيح؟",
        questionEn:
          "Order date and ship date to one date dimension. Correct pattern?",
        optionsAr: [
          "علاقتان نشطتان معًا",
          "علاقة نشطة وأخرى غير نشطة تُفعّل بالمقياس",
          "حذف تاريخ الشحن",
          "Both في كل مكان",
        ],
        optionsEn: [
          "Two active relationships together",
          "One active, one inactive activated in the measure",
          "Delete ship date",
          "Both everywhere",
        ],
        answer: 1,
        explanationAr: "USERELATIONSHIP يفعّل غير النشطة لمقياس محدد.",
        explanationEn:
          "USERELATIONSHIP activates the inactive one for a specific measure.",
      },
      {
        questionAr: "مجموع أعمدة المنطقة 300 والبطاقة 380. أرجح تفسير؟",
        questionEn:
          "Region bars sum to 300, card shows 380. Most likely explanation?",
        optionsAr: [
          "خطأ جمع في Power BI",
          "البطاقة بعملة أخرى",
          "إيراد 80 بعضو فارغ بلا بعد مطابق",
          "المناطق ثلاث",
        ],
        optionsEn: [
          "Addition bug in Power BI",
          "Card in another currency",
          "80 revenue under blank member with no matching dimension",
          "There are three regions",
        ],
        answer: 2,
        explanationAr: "سلامة مرجعية مكسورة تخفي 80 عن الأعمدة.",
        explanationEn: "Broken referential integrity hides 80 from bars.",
      },
    ],
  },
  {
    slug: "date-table-hierarchies-calendar",
    titleAr:
      "جدول التواريخ والتسلسلات (Date Table and Hierarchies): أساس ذكاء الوقت (Time Intelligence)",
    titleEn: "Date table and hierarchies: the foundation of time intelligence",
    summaryAr:
      "بناء DimDate بـCALENDAR وCALENDARAUTO وسمات سنة وربع وشهر ويوم، وتمييزه كجدول تواريخ (Mark as Date Table)، وإيقاف التاريخ التلقائي، وتسلسل سنة←ربع←شهر←يوم للتنقل (Drill)، وسنة مالية وجدول تواريخ متصل بلا فجوات.",
    summaryEn:
      "Building DimDate with CALENDAR and CALENDARAUTO with year, quarter, month, and day attributes, marking it as the date table, disabling auto date/time, a Year→Quarter→Month→Day hierarchy for drill, fiscal year, and a contiguous gap-free date table.",
    duration: "80 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables",
    objectivesAr: [
      "بناء جدول تواريخ متصل يغطي بياناتك بهامش آمن.",
      "إضافة سمات سنة وربع وشهر واسم شهر ويوم أسبوع.",
      "تمييز الجدول كجدول تواريخ وربطه بالحقائق.",
      "إنشاء تسلسل هرمي للتنقل من سنة إلى يوم.",
      "معالجة سنة مالية وترتيب أسماء الشهور صحيحًا.",
    ],
    objectivesEn: [
      "Build a contiguous date table covering your data with safe margin.",
      "Add year, quarter, month, month name, and weekday attributes.",
      "Mark the table as date table and relate it to facts.",
      "Create a hierarchy to drill from year to day.",
      "Handle fiscal year and correct month-name sorting.",
    ],
    explanationAr: [
      "دوال ذكاء الوقت (TOTALYTD وSAMEPERIODLASTYEAR) تتطلب جدول تواريخ صحيحًا: عمود تاريخ فريد لكل يوم، متصل بلا فجوات، يغطي كل تواريخ الحقائق، ومميز بـMark as Date Table. جدول تلقائي مخفي لكل عمود تاريخ (Auto Date/Time) يضخم النموذج ويشتت؛ عطّله وابنِ DimDate واحدًا صريحًا تشاركه كل الحقائق.",
      "CALENDAR(DATE(2024,1,1), DATE(2025,12,31)) يولّد 731 يومًا (2024 كبيسة 366 + 2025 ‏365). CALENDARAUTO يخمن المدى من البيانات لكنه قد يفاجئك بحدود؛ مدى صريح بهامش سنة قبل وبعد أأمن للنمو والتقارن السنوي.",
      "أسماء الشهور نصوص تترتب أبجديًا (April قبل January)؛ رتّب MonthName برقم Month عبر Sort by Column. السنة المالية (تبدأ أبريل مثلًا) سمات إضافية FiscalYear وFiscalMonth تُحسب بصيغ صريحة وتوثق، لا بتغيير التاريخ نفسه.",
    ],
    explanationEn: [
      "Time-intelligence functions (TOTALYTD, SAMEPERIODLASTYEAR) require a proper date table: a unique date column per day, contiguous with no gaps, covering all fact dates, marked as date table. Hidden auto date/time tables per date column bloat and scatter the model; disable it and build one explicit DimDate shared by all facts.",
      "CALENDAR(DATE(2024,1,1), DATE(2025,12,31)) generates 731 days (leap 2024's 366 + 2025's 365). CALENDARAUTO guesses the range from data but can surprise at edges; an explicit range with a year margin before and after is safer for growth and year comparisons.",
      "Month names are text sorting alphabetically (April before January); sort MonthName by Month number via Sort by Column. Fiscal year (starting April, say) is extra FiscalYear and FiscalMonth attributes computed explicitly and documented, not by changing the date itself.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — DimDate في جدول محسوب",
          en: "Start here: easy example first—DimDate as a calculated table",
        },
        paragraphs: {
          ar: [
            "Modeling ← New Table والصق الصيغة أدناه سطرًا سطرًا: (1) CALENDAR يولّد أيام 2024-2025. (2) ADDCOLUMNS يضيف سمات لكل يوم. (3) YEAR وMONTH وFORMAT يستخرجون السنة ورقم الشهر واسمه. ثم اربط DimDate[Date] بـSales[Date] وميّز الجدول من Table Tools ← Mark as Date Table واختر عمود Date.",
            "تحقق: صفوف DimDate ‏731، وSlicer سنة 2025 يعطي بطاقة 230 وسنة 2024 يعطي 70. إن أعطى فراغًا فالعلاقة أو التمييز ناقص.",
          ],
          en: [
            "Modeling → New Table and paste the formula below line by line: (1) CALENDAR generates 2024-2025 days. (2) ADDCOLUMNS adds attributes per day. (3) YEAR, MONTH, FORMAT extract year, month number, and name. Then relate DimDate[Date] to Sales[Date] and mark the table via Table Tools → Mark as Date Table choosing the Date column.",
            "Verify: DimDate has 731 rows; a Year slicer 2025 gives card 230 and 2024 gives 70. Blank means relationship or marking is missing.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            'DimDate =\nADDCOLUMNS (\n    CALENDAR ( DATE ( 2024, 1, 1 ), DATE ( 2025, 12, 31 ) ),\n    "Year", YEAR ( [Date] ),\n    "Month", MONTH ( [Date] ),\n    "MonthName", FORMAT ( [Date], "MMMM" ),\n    "Quarter", "Q" & FORMAT ( [Date], "Q" )\n)\n// Rows: 731 | Year 2025 revenue: 230 | Year 2024: 70',
          explanation: {
            ar: "جدول تواريخ سنتين بسمات سنة وشهر وربع.",
            en: "Two-year date table with year, month, quarter attributes.",
          },
          expectedOutput: "731 rows; 2025=230, 2024=70",
        },
      },
      {
        title: {
          ar: "تسلسل هرمي وتنقل وترتيب شهور",
          en: "Hierarchy, drill, and month sorting",
        },
        paragraphs: {
          ar: [
            "في Model view انقر يمين DimDate ← Create Hierarchy وأضف Year ثم Quarter ثم MonthName ثم Date. في رسم أعمدة ضع التسلسل محورًا وفعّل Drill Down: سنة 2025 ‏(230) تنفتح أرباعًا ثم شهورًا (يناير 160 وفبراير 70 وبقية الشهور فارغة لأن لا مبيعات فيها — الفراغ صدق لا خطأ).",
            "رتّب MonthName بـMonth وQuarter برقم ربع، وإلا ظهرت الشهور أبجديًا وأفسدت قراءة الموسمية. أخفِ أعمدة أرقام الترتيب من عرض التقرير بعد ضبطها.",
          ],
          en: [
            "In Model view right-click DimDate → Create Hierarchy and add Year, Quarter, MonthName, Date. In a bar chart put the hierarchy on the axis and enable drill down: 2025 (230) opens to quarters then months (January 160, February 70, other months blank because no sales—blank is honesty, not error).",
            "Sort MonthName by Month and Quarter by quarter number, or months appear alphabetically and ruin seasonality reading. Hide sort-number columns from report view after setting them.",
          ],
        },
        table: {
          title: {
            ar: "قرار: جدول تواريخي أم تلقائي أم من المصدر؟",
            en: "Decision: my date table, auto, or from source?",
          },
          headers: {
            ar: ["السيناريو", "الاختيار", "لماذا"],
            en: ["Scenario", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج قياسي",
                "DimDate بـCALENDAR صريح",
                "تحكم وسمات وسنة مالية",
              ],
              cellsEn: [
                "Standard model",
                "Explicit CALENDAR DimDate",
                "Control, attributes, fiscal year",
              ],
            },
            {
              cellsAr: [
                "مستودع فيه DimDate موثوق",
                "استورده من المصدر",
                "تعريف مؤسسي واحد",
              ],
              cellsEn: [
                "Warehouse with trusted DimDate",
                "Import it from source",
                "One enterprise definition",
              ],
            },
            {
              cellsAr: [
                "تجربة سريعة لمرة واحدة",
                "Auto Date/Time مؤقتًا",
                "سرعة بلا التزام",
              ],
              cellsEn: [
                "One-off quick try",
                "Auto date/time temporarily",
                "Speed without commitment",
              ],
            },
            {
              cellsAr: [
                "تواريخ ووقت دقيق بالثانية",
                "تاريخ ووقت منفصلان",
                "حبة يوم للتحليل الزمني",
              ],
              cellsEn: [
                "Precise timestamps",
                "Separate date and time",
                "Day grain for time analysis",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اتصال بلا فجوات وسنة مالية",
          en: "Contiguity without gaps and fiscal year",
        },
        paragraphs: {
          ar: [
            "فجوة يوم واحد في DimDate تكسر حسابات إزاحة زمنية بصمت؛ CALENDAR يضمن الاتصال. مدى يبدأ بعد أول مبيعة يجعل مبيعات مبكرة بعضو فارغ؛ ابدأ قبل أقدم تاريخ بسنة للمقارنة السنوية.",
            "سنة مالية تبدأ أبريل: FiscalYear = IF(MONTH([Date])>=4, YEAR([Date]), YEAR([Date])-1) بحسب اتفاق شركتك (سنة البداية أم النهاية؟) ووثّقه في وصف العمود؛ اتفاقان شائعان وخلطهما يفسد تقارير مجلس الإدارة.",
          ],
          en: [
            "A one-day gap in DimDate silently breaks time-shift calculations; CALENDAR guarantees contiguity. A range starting after the first sale puts early sales under blank; start a year before the earliest date for year comparison.",
            "Fiscal year starting April: FiscalYear = IF(MONTH([Date])>=4, YEAR([Date]), YEAR([Date])-1) per your company's convention (start year or end year?) documented in the column description; two conventions are common and mixing them ruins board reports.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: عطّل Auto Date/Time في النماذج الحقيقية",
            en: "Warning: disable Auto Date/Time in real models",
          },
          body: {
            ar: "جداول مخفية لكل عمود تاريخ تضخم وتشتت تعريف الوقت؛ DimDate واحد صريح هو المعيار المهني.",
            en: "Hidden tables per date column bloat and scatter the time definition; one explicit DimDate is the professional standard.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدول تواريخ بفجوات من تواريخ المبيعات فقط",
          en: "Mistake: date table with gaps from sales dates only",
        },
        body: {
          ar: "أيام بلا مبيعات مفقودة تكسر إزاحات زمنية؛ CALENDAR متصل دائمًا.",
          en: "Missing no-sale days break time shifts; CALENDAR is always contiguous.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهور مرتبة أبجديًا",
          en: "Mistake: months sorted alphabetically",
        },
        body: {
          ar: "April قبل January يفسد الموسمية؛ Sort by Column برقم الشهر.",
          en: "April before January ruins seasonality; Sort by Column by month number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان Mark as Date Table",
          en: "Mistake: forgetting Mark as Date Table",
        },
        body: {
          ar: "دوال وقت قد تخطئ أو ترفض؛ التمييز يعرّف عمود التاريخ الرسمي.",
          en: "Time functions may err or refuse; marking defines the official date column.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مدى وصفوف",
          en: "Exercise: range and rows",
        },
        prompt: {
          ar: "DimDate من 2023-01-01 إلى 2026-12-31: كم صفًا؟ (2024 كبيسة)",
          en: "DimDate from 2023-01-01 to 2026-12-31: how many rows? (2024 leap)",
        },
        requirements: {
          ar: ["اجمع أيام السنوات الأربع."],
          en: ["Sum the four years' days."],
        },
        hint: {
          ar: "365+366+365+365.",
          en: "365+366+365+365.",
        },
        solution: {
          language: "text",
          code: "Rows = 365 + 366 + 365 + 365 = 1461",
          explanation: {
            ar: "أربع سنوات إحداها كبيسة: 1461 يومًا.",
            en: "Four years, one leap: 1461 days.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقق سنة",
          en: "Exercise: year check",
        },
        prompt: {
          ar: "Slicer سنة 2024 وبطاقة إيراد ورسم شهور. القيم المتوقعة؟",
          en: "Year slicer 2024, revenue card, month chart. Expected values?",
        },
        requirements: {
          ar: ["شهرا 2024 في مثالنا."],
          en: ["2024's two months in our example."],
        },
        hint: {
          ar: "يناير 40 وفبراير 30.",
          en: "January 40, February 30.",
        },
        solution: {
          language: "text",
          code: "Card 2024 = 70\nJan 2024 = 40 | Feb 2024 = 30 | Other months blank",
          explanation: {
            ar: "مجموع الشهرين يساوي بطاقة السنة 70.",
            en: "Months sum to the year card 70.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DimDate متصل فريد مميز يغطي البيانات بهامش.",
      "CALENDAR صريح أأمن من تخمين CALENDARAUTO.",
      "رتّب أسماء الشهور بأرقامها.",
      "تسلسل سنة←ربع←شهر←يوم للتنقل.",
      "عطّل التاريخ التلقائي في النماذج الحقيقية.",
    ],
    takeawaysEn: [
      "Contiguous, unique, marked DimDate covering data with margin.",
      "Explicit CALENDAR is safer than CALENDARAUTO guessing.",
      "Sort month names by their numbers.",
      "Year→Quarter→Month→Day hierarchy for drill.",
      "Disable auto date/time in real models.",
    ],
    glossary: [
      {
        term: "Date table",
        definition: {
          ar: "جدول يوم لكل صف بسمات تقويم.",
          en: "One row per day with calendar attributes.",
        },
      },
      {
        term: "Mark as Date Table",
        definition: {
          ar: "تمييز الجدول مرجع وقت رسميًا.",
          en: "Marking the table as official time reference.",
        },
      },
      {
        term: "Hierarchy",
        definition: {
          ar: "تسلسل مستويات للتنقل بالتعمق.",
          en: "Level sequence for drill-down.",
        },
      },
      {
        term: "Fiscal year",
        definition: {
          ar: "سنة مالية تبدأ شهرًا غير يناير.",
          en: "Financial year starting in a non-January month.",
        },
      },
      {
        term: "Contiguous",
        definition: {
          ar: "متصل بلا فجوات أيام.",
          en: "Gap-free day sequence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '-- Sanad Academy — Power BI demo: date table\nDimDate = ADDCOLUMNS(CALENDAR(DATE(2024,1,1),DATE(2025,12,31)),\n  "Year", YEAR([Date]), "Month", MONTH([Date]))\n-- 731 rows | 2025 revenue 230 | 2024 revenue 70',
    quiz: [
      {
        questionAr: "دالة TOTALYTD تعطي نتائج غريبة. أول فحص بنيوي؟",
        questionEn: "TOTALYTD gives strange results. First structural check?",
        optionsAr: [
          "DimDate متصل ومميز ومرتبط بالحقائق",
          "لون الرسم",
          "اسم المقياس",
          "حجم الخط",
        ],
        optionsEn: [
          "DimDate contiguous, marked, and related to facts",
          "Chart color",
          "Measure name",
          "Font size",
        ],
        answer: 0,
        explanationAr: "ذكاء الوقت يقوم على جدول تواريخ صحيح.",
        explanationEn: "Time intelligence stands on a correct date table.",
      },
      {
        questionAr: "شهور تظهر April ثم August ثم December. الإصلاح؟",
        questionEn: "Months appear April, August, December. Fix?",
        optionsAr: [
          "حذف الشهور",
          "Sort MonthName by Month number",
          "تغيير العملة",
          "Both direction",
        ],
        optionsEn: [
          "Delete months",
          "Sort MonthName by Month number",
          "Change currency",
          "Both direction",
        ],
        answer: 1,
        explanationAr: "النص يترتب أبجديًا حتى يُرتب برقم.",
        explanationEn: "Text sorts alphabetically until sorted by number.",
      },
      {
        questionAr: "CALENDAR من 2024-01-01 إلى 2025-12-31 صفوفه؟",
        questionEn: "CALENDAR 2024-01-01 to 2025-12-31 rows?",
        optionsAr: ["730", "365", "731", "24"],
        optionsEn: ["730", "365", "731", "24"],
        answer: 2,
        explanationAr: "366 كبيسة + 365 = 731.",
        explanationEn: "366 leap + 365 = 731.",
      },
      {
        questionAr: "لماذا مدى يبدأ قبل أقدم مبيعة بسنة؟",
        questionEn: "Why start the range a year before the earliest sale?",
        optionsAr: [
          "لزيادة الحجم فقط",
          "لإخفاء بيانات",
          "شرط ترخيص",
          "مقارنات سنوية وإزاحات زمنية تحتاج السنة السابقة",
        ],
        optionsEn: [
          "Only to increase size",
          "To hide data",
          "Licensing requirement",
          "Year comparisons and time shifts need the prior year",
        ],
        answer: 3,
        explanationAr: "نمو سنوي بلا سنة سابقة في الجدول يفرغ.",
        explanationEn: "YoY without prior year in table goes blank.",
      },
    ],
  },
  {
    slug: "dax-calculated-columns-vs-measures",
    titleAr:
      "DAX: أعمدة محسوبة مقابل مقاييس (Calculated Columns vs Measures): أين يعيش الحساب؟",
    titleEn:
      "DAX: calculated columns versus measures—where does the calculation live?",
    summaryAr:
      "عمود محسوب يُخزن لكل صف وقت التحديث، ومقياس يُحسب وقت الاستعلام بسياق الفلترة؛ بناء Revenue وProfit وMargin بالطريقتين على مثالنا ورؤية الفرق: بطاقة 300 وربح 108 وهامش 36% يتغير بالفلترة صحيحًا بالمقياس فقط.",
    summaryEn:
      "A calculated column is stored per row at refresh; a measure computes at query time in filter context. Building Revenue, Profit, and Margin both ways on our example and seeing the difference: card 300, profit 108, margin 36% that filters correctly only as a measure.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures",
    objectivesAr: [
      "كتابة عمود محسوب ومقياس بصيغة DAX صحيحة.",
      "شرح زمن حساب كل منهما وتخزينه.",
      "بناء Revenue وProfit وMargin % على مثالنا بقيم حرفية.",
      "اختيار الموضع الصحيح لحساب جديد بمعيار الفلترة.",
      "تنسيق مقاييس عملة ونسبة وتوثيقها بوصف.",
    ],
    objectivesEn: [
      "Write a calculated column and a measure in correct DAX.",
      "Explain when each computes and how it stores.",
      "Build Revenue, Profit, Margin % on our example with literal values.",
      "Choose the right place for a new calculation by the filtering criterion.",
      "Format currency/percent measures and document them.",
    ],
    explanationAr: [
      "العمود المحسوب (Calculated Column) صيغة DAX تُقيّم لكل صف عند التحديث وتُخزن في النموذج: Revenue = Sales[Qty] * Sales[UnitPrice] يخزن 100,60,20,50,40,30. يصلح للفلترة والتقسيم كأي عمود، لكنه يكبّر النموذج ولا يعرف فلترة المستخدم.",
      "المقياس (Measure) صيغة تُقيّم وقت الاستعلام داخل سياق فلترة الرسم: Total Revenue = SUMX(Sales, Sales[Qty]*Sales[UnitPrice]) يعطي 300 بلا فلتر و210 مع North. لا تخزين لكل صف، ومرونة كاملة؛ أغلب حسابات التقارير مقاييس. جدول مقاييس مخصص (Measures Table) ينظمها.",
      "قاعدة القرار: هل تحتاج تقسيم/فلترة الرسم بهذه القيمة كفئة؟ عمود. هل هي تجميع يتغير بالفلاتر؟ مقياس. الهامش مقياس حتمًا: DIVIDE([Total Profit],[Total Revenue]) يعطي 36% كليًا و37.14% في North (78÷210) و33.33% في South (30÷90)؛ عمود هامش صفي متوسطه كاذب.",
    ],
    explanationEn: [
      "A calculated column is a DAX formula evaluated per row at refresh and stored in the model: Revenue = Sales[Qty] * Sales[UnitPrice] stores 100,60,20,50,40,30. It can filter and slice like any column, but grows the model and does not know user filtering.",
      "A measure is a formula evaluated at query time inside the visual's filter context: Total Revenue = SUMX(Sales, Sales[Qty]*Sales[UnitPrice]) gives 300 unfiltered and 210 with North. No per-row storage and full flexibility; most report calculations are measures. A dedicated measures table organizes them.",
      "Decision rule: must visuals slice/filter by this value as a category? Column. Is it an aggregation changing with filters? Measure. Margin is necessarily a measure: DIVIDE([Total Profit],[Total Revenue]) gives 36% overall, 37.14% in North (78/210), 33.33% in South (30/90); a row-margin column averaged would lie.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ثلاثة مقاييس بقيم حرفية",
          en: "Start here: easy example first—three measures with literal values",
        },
        paragraphs: {
          ar: [
            "Modeling ← New Measure واكتب بالترتيب: (1) Total Revenue = SUMX(Sales, Sales[Qty] * Sales[UnitPrice]) وبطاقة تعرض 300. (2) Total Profit = SUMX(Sales, Sales[Qty] * (Sales[UnitPrice] - Sales[UnitCost])) وبطاقة 108 (تحقق: 40+24+8+20+10+6). (3) Margin % = DIVIDE([Total Profit], [Total Revenue]) ونسّقها نسبة: 36.00%.",
            "DIVIDE بدل ‎/‎ تحمي من قسمة على صفر عند فلتر فارغ فتعرض فراغًا لا خطأ. افلتر North: الإيراد 210 والربح 78 والهامش 37.14%؛ أرقام لا يستطيع عمود ثابت إنتاجها.",
          ],
          en: [
            "Modeling → New Measure and write in order: (1) Total Revenue = SUMX(Sales, Sales[Qty] * Sales[UnitPrice]), card shows 300. (2) Total Profit = SUMX(Sales, Sales[Qty] * (Sales[UnitPrice] - Sales[UnitCost])), card 108 (verify: 40+24+8+20+10+6). (3) Margin % = DIVIDE([Total Profit], [Total Revenue]), formatted percent: 36.00%.",
            "DIVIDE instead of / guards division by zero on empty filters, showing blank not error. Filter North: revenue 210, profit 78, margin 37.14%—numbers no static column can produce.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Total Revenue = SUMX ( Sales, Sales[Qty] * Sales[UnitPrice] )\nTotal Profit  = SUMX ( Sales, Sales[Qty] * ( Sales[UnitPrice] - Sales[UnitCost] ) )\nMargin %      = DIVIDE ( [Total Profit], [Total Revenue] )\n// All: 300 | 108 | 36.00%   North: 210 | 78 | 37.14%   South: 90 | 30 | 33.33%",
          explanation: {
            ar: "ثلاثة مقاييس مترابطة بقيم كلية ومنطقية.",
            en: "Three linked measures with overall and region values.",
          },
          expectedOutput: "300 | 108 | 36.00%",
        },
      },
      {
        title: {
          ar: "متى عمود محسوب فعلًا؟",
          en: "When is a calculated column actually right?",
        },
        paragraphs: {
          ar: [
            'فئة مشتقة للتقسيم: Price Band = IF(Sales[UnitPrice] >= 40, "Premium", "Standard") عمود يصلح محور رسم وSlicer. مفتاح مركب للربط، وسمات بعد مشتقة. كل ما عدا ذلك مقياس غالبًا، وكل عمود رقمي كبير يضخم النموذج ويبطئ التحديث.',
            "بديل أخف أحيانًا: عمود Power Query مخصص يُحسب قبل التحميل ويضغط أفضل. اسأل: هل أحتاجه فئة؟ هل يتغير بالفلتر؟ هل يمكن مبكرًا؟",
          ],
          en: [
            'A derived category for slicing: Price Band = IF(Sales[UnitPrice] >= 40, "Premium", "Standard") is a column fit for chart axis and slicer. Composite join keys and derived dimension attributes too. Almost everything else is a measure, and every large numeric column bloats the model and slows refresh.',
            "A lighter alternative sometimes: a Power Query custom column computed before load compresses better. Ask: do I need it as category? Does it change with filters? Can it be earlier?",
          ],
        },
        table: {
          title: {
            ar: "قرار: عمود أم مقياس أم Power Query؟",
            en: "Decision: column, measure, or Power Query?",
          },
          headers: {
            ar: ["الحساب", "الموضع", "لماذا"],
            en: ["Calculation", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إجمالي إيراد مفلتر",
                "Measure",
                "سياق فلترة وقت الاستعلام",
              ],
              cellsEn: [
                "Filtered total revenue",
                "Measure",
                "Query-time filter context",
              ],
            },
            {
              cellsAr: [
                "فئة سعر للتقسيم",
                "Calculated Column",
                "فئة محور وSlicer",
              ],
              cellsEn: [
                "Price band for slicing",
                "Calculated column",
                "Axis/slicer category",
              ],
            },
            {
              cellsAr: [
                "إيراد صف ثابت",
                "Power Query Custom Column",
                "مبكر ومضغوط",
              ],
              cellsEn: [
                "Fixed row revenue",
                "Power Query custom column",
                "Early and compressed",
              ],
            },
            {
              cellsAr: ["هامش %", "Measure بـDIVIDE", "نسبة مجموعين مفلترين"],
              cellsEn: [
                "Margin %",
                "Measure with DIVIDE",
                "Ratio of two filtered sums",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنظيم وتوثيق وتنسيق",
          en: "Organization, documentation, and formatting",
        },
        paragraphs: {
          ar: [
            "جدول مقاييس فارغ مخصص (_Measures) بلا أعمدة ظاهرة يجمع المقاييس، ومجلدات عرض (Display Folders) تصنفها مبيعات/ربحية/وقت. نسّق من Measure Tools: عملة بلا كسور زائدة ونسبة بمنزلتين، واكتب وصفًا لكل مقياس: تعريفه ومصدره ومالكه. مقياس بلا وصف دين توثيق.",
            "أسماء مقاييس بلغة عمل لا شيفرة: «Total Revenue» لا «SUMX_Rev2». المستهلك يقرأ الاسم في كل رسم.",
          ],
          en: [
            "A dedicated empty measures table (_Measures) with no visible columns gathers measures, and display folders classify them sales/profitability/time. Format from Measure Tools: currency without excess decimals, percent with two places, and write a description per measure: definition, source, owner. An undocumented measure is documentation debt.",
            "Measure names in business language, not code: 'Total Revenue', not 'SUMX_Rev2'. Consumers read the name in every visual.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: DIVIDE دائمًا للنسب",
            en: "Tip: DIVIDE always for ratios",
          },
          body: {
            ar: "قسمة مباشرة على صفر خطأ يفسد الرسم؛ DIVIDE تعيد فراغًا أو بديلًا تحدده.",
            en: "Direct division by zero is an error breaking the visual; DIVIDE returns blank or your chosen alternate.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمود هامش ثم متوسطه",
          en: "Mistake: margin column then averaging it",
        },
        body: {
          ar: "متوسط نسب صفية لا يساوي هامشًا كليًا؛ نسبة مجموعين بمقياس.",
          en: "Average of row ratios is not overall margin; ratio of sums as a measure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس لكل شيء حتى الفئات",
          en: "Mistake: measures for everything including categories",
        },
        body: {
          ar: "مقياس لا يصلح محور تقسيم؛ الفئة عمود.",
          en: "A measure cannot be a slicing axis; categories are columns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعمدة محسوبة رقمية ضخمة بلا حاجة",
          en: "Mistake: huge numeric calculated columns without need",
        },
        body: {
          ar: "تخزين وتحديث أبطأ؛ مقياس أو Power Query أخف.",
          en: "Storage and slower refresh; measure or Power Query is lighter.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: متوسط قيمة طلب بمقياس",
          en: "Exercise: average order value measure",
        },
        prompt: {
          ar: "اكتب مقياس Avg Order Value وتحقق كليًا وفي North (4 طلبات).",
          en: "Write Avg Order Value measure; verify overall and in North (4 orders).",
        },
        requirements: {
          ar: ["DIVIDE إيراد على عدد طلبات."],
          en: ["DIVIDE revenue by order count."],
        },
        hint: {
          ar: "COUNTROWS(Sales).",
          en: "COUNTROWS(Sales).",
        },
        solution: {
          language: "dax",
          code: "Avg Order Value = DIVIDE ( [Total Revenue], COUNTROWS ( Sales ) )\n// All: 300/6 = 50 | North: 210/4 = 52.50 | South: 90/2 = 45",
          explanation: {
            ar: "متوسط يتغير بالفلترة صحيحًا لأنه مقياس.",
            en: "Average changes correctly with filtering because it is a measure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فئة سعر عمودًا",
          en: "Exercise: price band column",
        },
        prompt: {
          ar: "عمود Price Band: ‏Premium إن UnitPrice>=40 وإلا Standard. كم صفًا وإيراد كل فئة؟",
          en: "Price Band column: Premium if UnitPrice>=40 else Standard. Rows and revenue per band?",
        },
        requirements: {
          ar: ["صفوف Premium أسعارها 50,50,40."],
          en: ["Premium rows priced 50,50,40."],
        },
        hint: {
          ar: "Standard أسعارها 20,20,15.",
          en: "Standard priced 20,20,15.",
        },
        solution: {
          language: "dax",
          code: 'Price Band = IF ( Sales[UnitPrice] >= 40, "Premium", "Standard" )\n// Premium: 3 rows, revenue 100+50+40=190\n// Standard: 3 rows, revenue 60+20+30=110',
          explanation: {
            ar: "فئة للتقسيم عمود، وإيرادها مقياس يفلتر بها.",
            en: "Slicing category as column; its revenue a measure filtered by it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمود يُخزن لكل صف، ومقياس يُحسب بسياق فلترة.",
      "إيراد 300 وربح 108 وهامش 36% مقاييس مترابطة.",
      "فئة تقسيم عمود، وتجميع مفلتر مقياس.",
      "DIVIDE تحمي النسب من صفر.",
      "وثّق ونسّق ونظّم المقاييس من اليوم الأول.",
    ],
    takeawaysEn: [
      "Column stores per row; measure computes in filter context.",
      "Revenue 300, profit 108, margin 36% as linked measures.",
      "Slicing category is a column; filtered aggregation a measure.",
      "DIVIDE protects ratios from zero.",
      "Document, format, and organize measures from day one.",
    ],
    glossary: [
      {
        term: "Calculated column",
        definition: {
          ar: "عمود DAX مخزن لكل صف.",
          en: "Stored per-row DAX column.",
        },
      },
      {
        term: "Measure",
        definition: {
          ar: "حساب DAX وقت الاستعلام بسياق فلترة.",
          en: "Query-time DAX in filter context.",
        },
      },
      {
        term: "SUMX",
        definition: {
          ar: "تجميع تعبير صفًا صفًا ثم جمع.",
          en: "Row-by-row expression then sum.",
        },
      },
      {
        term: "DIVIDE",
        definition: {
          ar: "قسمة آمنة من صفر.",
          en: "Zero-safe division.",
        },
      },
      {
        term: "Display folder",
        definition: {
          ar: "مجلد تنظيم مقاييس في العرض.",
          en: "Folder organizing measures in view.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: measures\nTotal Revenue = SUMX(Sales, Sales[Qty]*Sales[UnitPrice])  -- 300\nTotal Profit = SUMX(Sales, Sales[Qty]*(Sales[UnitPrice]-Sales[UnitCost])) -- 108\nMargin % = DIVIDE([Total Profit],[Total Revenue]) -- 36.00%",
    quiz: [
      {
        questionAr: "هامش North الصحيح من ربح 78 وإيراد 210؟",
        questionEn: "Correct North margin from profit 78 and revenue 210?",
        optionsAr: ["36.00%", "37.14%", "78%", "متوسط هوامش صفوف North"],
        optionsEn: ["36.00%", "37.14%", "78%", "Average of North row margins"],
        answer: 1,
        explanationAr: "78÷210=37.14% نسبة مجموعين مفلترين.",
        explanationEn: "78/210=37.14%, ratio of filtered sums.",
      },
      {
        questionAr: "تحتاج تقسيم رسم بفئة سعر مشتقة. الموضع؟",
        questionEn: "You need to slice a chart by derived price band. Place?",
        optionsAr: ["مقياس", "عنوان رسم", "عمود محسوب", "Slicer بلا عمود"],
        optionsEn: [
          "Measure",
          "Chart title",
          "Calculated column",
          "Slicer without a column",
        ],
        answer: 2,
        explanationAr: "الفئات أعمدة لا مقاييس.",
        explanationEn: "Categories are columns, not measures.",
      },
      {
        questionAr: "فلتر فارغ يجعل مقام نسبة صفرًا. الحماية؟",
        questionEn: "Empty filter makes a ratio denominator zero. Protection?",
        optionsAr: [
          "قسمة مباشرة ‎/‎",
          "حذف المقياس",
          "Both direction",
          "DIVIDE",
        ],
        optionsEn: [
          "Direct / division",
          "Delete the measure",
          "Both direction",
          "DIVIDE",
        ],
        answer: 3,
        explanationAr: "DIVIDE تعيد فراغًا بدل خطأ.",
        explanationEn: "DIVIDE returns blank instead of error.",
      },
      {
        questionAr: "مقياس Total Revenue مع Slicer South يعرض؟",
        questionEn: "Total Revenue measure with South slicer shows?",
        optionsAr: ["90", "300", "210", "50"],
        optionsEn: ["90", "300", "210", "50"],
        answer: 0,
        explanationAr: "سياق فلترة South يجمع 60+30=90.",
        explanationEn: "South filter context sums 60+30=90.",
      },
    ],
  },
  {
    slug: "dax-row-context-filter-context",
    titleAr:
      "سياقا الصف والفلترة (Row Context and Filter Context): قلب DAX النابض",
    titleEn: "Row context and filter context: the beating heart of DAX",
    summaryAr:
      "سياق صف يعرف الصف الحالي في عمود محسوب ومكرّرات كـSUMX، وسياق فلترة يحدد الصفوف المرئية لمقياس من رسم وSlicers وعلاقات؛ تتبع حساب 300 و210 خطوة خطوة وفهم انتقال السياق (Context Transition) عند استدعاء مقياس داخل مكرّر.",
    summaryEn:
      "Row context knows the current row in calculated columns and iterators like SUMX; filter context determines rows visible to a measure from visuals, slicers, and relationships. Tracing 300 and 210 step by step and understanding context transition when calling a measure inside an iterator.",
    duration: "90 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/dax-overview",
    objectivesAr: [
      "تمييز سياق الصف من سياق الفلترة بمثال محسوب.",
      "تتبع SUMX صفًا صفًا حتى 300.",
      "شرح كيف يبني الرسم سياق فلترة مقياس.",
      "فهم انتقال السياق عند استدعاء مقياس داخل مكرّر.",
      "تشخيص نتيجة غريبة بسؤال: ما السياقان هنا؟",
    ],
    objectivesEn: [
      "Distinguish row from filter context with a computed example.",
      "Trace SUMX row by row to 300.",
      "Explain how a visual builds a measure's filter context.",
      "Understand context transition calling a measure inside an iterator.",
      "Diagnose a strange result by asking: what are the two contexts here?",
    ],
    explanationAr: [
      "سياق الصف (Row Context): «أنا في أي صف الآن؟» يوجد في عمود محسوب ومكرّرات (SUMX وFILTER وADDCOLUMNS) حيث تُقيّم الصيغة لكل صف بقيمه. لا يفلتر وحده ولا يعبر علاقات تلقائيًا؛ Sales[Qty] داخل SUMX تعني كمية الصف الحالي.",
      "سياق الفلترة (Filter Context): «أي صفوف مرئية لهذا الحساب؟» تبنيه فلاتر الصفحة والرسم وSlicers ونقطة الرسم (عمود North) والعلاقات. مقياس في بطاقة بلا فلتر يرى 6 صفوف فيعطي 300؛ في عمود North يرى 4 صفوف فيعطي 210. نفس المقياس، سياق مختلف، نتيجة مختلفة — هذا DAX كله تقريبًا.",
      "انتقال السياق (Context Transition): استدعاء مقياس داخل سياق صف يحوّل الصف الحالي إلى فلاتر على كل أعمدته ثم يقيّم المقياس. قوي وخطير: SUMX(Customer, [Total Revenue]) يحسب إيراد كل عميل (Sara ‏160، Omar ‏90، Lina ‏50) لأن كل صف عميل صار فلترًا. نسيانه سبب نتائج «مستحيلة» كثيرة.",
    ],
    explanationEn: [
      "Row context: 'which row am I on now?' It exists in calculated columns and iterators (SUMX, FILTER, ADDCOLUMNS) where the formula evaluates per row with its values. It does not filter by itself nor cross relationships automatically; Sales[Qty] inside SUMX means current row's quantity.",
      "Filter context: 'which rows are visible to this calculation?' Built by page/visual filters, slicers, the visual's data point (North bar), and relationships. A measure in an unfiltered card sees 6 rows giving 300; in the North bar it sees 4 rows giving 210. Same measure, different context, different result—that is almost all of DAX.",
      "Context transition: calling a measure inside row context turns the current row into filters on all its columns, then evaluates the measure. Powerful and dangerous: SUMX(Customer, [Total Revenue]) computes each customer's revenue (Sara 160, Omar 90, Lina 50) because each customer row became a filter. Forgetting it causes many 'impossible' results.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تتبع SUMX حتى 300",
          en: "Start here: easy example first—tracing SUMX to 300",
        },
        paragraphs: {
          ar: [
            "Total Revenue = SUMX(Sales, Sales[Qty]*Sales[UnitPrice]) خطوة خطوة: سياق فلترة البطاقة يسلّم 6 صفوف، وSUMX يزور كل صف بسياق صف: ‏2×50=100، 3×20=60، 1×20=20، 1×50=50، 1×40=40، 2×15=30، ثم يجمع: 300. مع Slicer North سياق الفلترة يسلّم 4 صفوف فقط فيجمع 100+20+50+40=210.",
            "SUM(Sales[Revenue]) لو وجد عمود إيراد يعطي الرقم نفسه بلا مكرّر؛ SUMX تحتاجه عندما التعبير صفّي بلا عمود مخزن.",
          ],
          en: [
            "Total Revenue = SUMX(Sales, Sales[Qty]*Sales[UnitPrice]) step by step: the card's filter context hands over 6 rows, SUMX visits each with row context: 2×50=100, 3×20=60, 1×20=20, 1×50=50, 1×40=40, 2×15=30, then sums: 300. With North slicer, filter context hands only 4 rows, summing 100+20+50+40=210.",
            "SUM(Sales[Revenue]) with a stored revenue column gives the same number without an iterator; SUMX is for row expressions without a stored column.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Total Revenue = SUMX ( Sales, Sales[Qty] * Sales[UnitPrice] )\n-- Row context visits: 100, 60, 20, 50, 40, 30\n-- Filter context (all): sum = 300\n-- Filter context (North): 100+20+50+40 = 210",
          explanation: {
            ar: "مكرّر بسياق صف داخل سياق فلترة الرسم.",
            en: "Iterator with row context inside the visual's filter context.",
          },
          expectedOutput: "All 300; North 210",
        },
      },
      {
        title: {
          ar: "انتقال السياق: إيراد كل عميل بمكرّر على البعد",
          en: "Context transition: each customer's revenue via dimension iterator",
        },
        paragraphs: {
          ar: [
            "SUMX(Customer, [Total Revenue]) يزور 3 صفوف عملاء، وكل استدعاء مقياس يحوّل صف العميل لفلتر Customer=Sara مثلًا فيحسب 160، ثم Omar ‏90 وLina ‏50، والمجموع 300. بدون انتقال سياق لعاد 300 ثلاث مرات بمجموع 900 — نتيجة تراها عند كتابة مكرّرات متداخلة بلا ربط صحيح.",
            "CALCULATE أيضًا يسبب انتقال سياق عند وجود سياق صف؛ لذلك CALCULATE داخل عمود محسوب يتصرف كمقياس مفلتر بصفّه. احفظ: مقياس أو CALCULATE داخل مكرّر = انتقال سياق.",
          ],
          en: [
            "SUMX(Customer, [Total Revenue]) visits 3 customer rows; each measure call turns the customer row into a filter like Customer=Sara computing 160, then Omar 90 and Lina 50, totaling 300. Without context transition it would return 300 three times totaling 900—a result seen with unlinked nested iterators.",
            "CALCULATE also causes context transition when row context exists; so CALCULATE inside a calculated column behaves like a measure filtered by its row. Remember: measure or CALCULATE inside an iterator = context transition.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي سياق يفسر النتيجة؟",
            en: "Decision: which context explains the result?",
          },
          headers: {
            ar: ["الموقف", "السياق الحاكم", "الأثر"],
            en: ["Situation", "Governing context", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "عمود محسوب Qty×Price",
                "Row Context",
                "قيمة لكل صف مخزنة",
              ],
              cellsEn: [
                "Calculated column Qty×Price",
                "Row context",
                "Stored value per row",
              ],
            },
            {
              cellsAr: [
                "بطاقة مع Slicer North",
                "Filter Context",
                "4 صفوف مرئية = 210",
              ],
              cellsEn: [
                "Card with North slicer",
                "Filter context",
                "4 visible rows = 210",
              ],
            },
            {
              cellsAr: [
                "SUMX على عملاء يستدعي مقياسًا",
                "Context Transition",
                "إيراد كل عميل على حدة",
              ],
              cellsEn: [
                "SUMX over customers calling measure",
                "Context transition",
                "Each customer's revenue separately",
              ],
            },
            {
              cellsAr: [
                "عمود North في رسم أعمدة",
                "Filter Context من نقطة الرسم",
                "كل عمود سياقه الخاص",
              ],
              cellsEn: [
                "North bar in bar chart",
                "Filter context from data point",
                "Each bar its own context",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تشخيص منهجي لنتائج غريبة",
          en: "Systematic diagnosis of strange results",
        },
        paragraphs: {
          ar: [
            "عند رقم مفاجئ اسأل بالترتيب: (1) ما فلاتر الصفحة/الرسم/Slicer؟ (2) ما نقطة الرسم الحالية؟ (3) هل داخل مكرّر بسياق صف؟ (4) هل استُدعي مقياس أو CALCULATE فحدث انتقال؟ (5) هل علاقة تنقل الفلتر كما أظن؟ اكتب السياق على ورقة قبل تعديل الصيغة.",
            "أداة عملية: مصفوفة (Matrix) بصفوف عملاء ومقياسك تريك قيمًا وسيطة؛ قارنها بحساب يدوي لعميل واحد (Sara ‏160) قبل الثقة بالإجمالي.",
          ],
          en: [
            "For a surprising number ask in order: (1) page/visual/slicer filters? (2) current data point? (3) inside an iterator with row context? (4) measure or CALCULATE called causing transition? (5) does a relationship carry the filter as I think? Write the context on paper before editing the formula.",
            "Practical tool: a matrix with customer rows and your measure shows intermediate values; compare with a hand calculation for one customer (Sara 160) before trusting the total.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ السياق قبل الصيغة",
            en: "Tip: name the context before the formula",
          },
          body: {
            ar: "جملة «أريد إيرادًا عندما Region=North مهما اختار المستخدم» تقود لـCALCULATE؛ بلا جملة سياق تخمن الصيغة.",
            en: "The sentence 'I want revenue when Region=North whatever the user picks' leads to CALCULATE; without a context sentence you guess the formula.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن سياق الصف يفلتر الجداول المرتبطة",
          en: "Mistake: thinking row context filters related tables",
        },
        body: {
          ar: "سياق صف وحده لا يعبر علاقات؛ انتقال سياق أو RELATED يربط.",
          en: "Row context alone does not cross relationships; context transition or RELATED links.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجمالي 900 من مكرّر عملاء",
          en: "Mistake: 900 total from customer iterator",
        },
        body: {
          ar: "300 ثلاث مرات يعني غياب انتقال/ربط؛ استدعِ مقياسًا لينتقل السياق.",
          en: "300 three times means missing transition/link; call a measure to transition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم المقياس قبل فحص فلاتر الرسم",
          en: "Mistake: blaming the measure before checking visual filters",
        },
        body: {
          ar: "فلتر صفحة منسي يغير السياق؛ افحص Filters pane أولًا.",
          en: "A forgotten page filter changes context; check the Filters pane first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع سياق منتج",
          en: "Exercise: trace product context",
        },
        prompt: {
          ar: "رسم أعمدة بالمنتج ومقياس Total Revenue: قيمة كل عمود وسياقه؟",
          en: "Bar chart by product with Total Revenue: each bar's value and context?",
        },
        requirements: {
          ar: ["اذكر الصفوف المرئية لكل عمود."],
          en: ["Name visible rows per bar."],
        },
        hint: {
          ar: "Keyboard صفوف 1,4,5.",
          en: "Keyboard rows 1,4,5.",
        },
        solution: {
          language: "text",
          code: "Keyboard bar: filter Product=Keyboard, rows 1,4,5 -> 190\nMouse bar: filter Product=Mouse, rows 2,3,6 -> 110",
          explanation: {
            ar: "كل عمود سياق فلترة خاص بمقياس واحد.",
            en: "Each bar is its own filter context for one measure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انتقال سياق عملاء",
          en: "Exercise: customer context transition",
        },
        prompt: {
          ar: "احسب SUMX(Customer,[Total Revenue]) بتفصيل كل عميل ومجموعه.",
          en: "Compute SUMX(Customer,[Total Revenue]) detailing each customer and total.",
        },
        requirements: {
          ar: ["ثلاث قيم ومجموع."],
          en: ["Three values and total."],
        },
        hint: {
          ar: "Sara ‏160 وOmar ‏90 وLina ‏50.",
          en: "Sara 160, Omar 90, Lina 50.",
        },
        solution: {
          language: "text",
          code: "Sara 160 + Omar 90 + Lina 50 = 300",
          explanation: {
            ar: "انتقال السياق جعل كل صف عميل فلترًا.",
            en: "Context transition made each customer row a filter.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سياق صف: أي صف أنا فيه؛ سياق فلترة: أي صفوف مرئية.",
      "SUMX يزور صفوفًا مرئية بسياق فلترة ويجمع تعبيرًا صفّيًا.",
      "نفس المقياس 300 كليًا و210 في North باختلاف السياق.",
      "مقياس داخل مكرّر يسبب انتقال سياق.",
      "شخّص الغريب بأسئلة السياق الخمسة.",
    ],
    takeawaysEn: [
      "Row context: which row am I on; filter context: which rows are visible.",
      "SUMX visits filter-visible rows and sums a row expression.",
      "Same measure 300 overall, 210 in North, by context.",
      "A measure inside an iterator causes context transition.",
      "Diagnose surprises with the five context questions.",
    ],
    glossary: [
      {
        term: "Row context",
        definition: {
          ar: "سياق الصف الحالي في مكرّر/عمود.",
          en: "Current-row context in iterator/column.",
        },
      },
      {
        term: "Filter context",
        definition: {
          ar: "فلاتر تحدد الصفوف المرئية لحساب.",
          en: "Filters determining rows visible to a calculation.",
        },
      },
      {
        term: "Context transition",
        definition: {
          ar: "تحول صف حالي إلى فلاتر عند استدعاء مقياس.",
          en: "Current row becoming filters on measure call.",
        },
      },
      {
        term: "Iterator",
        definition: {
          ar: "دالة تزور صفوف جدول كـSUMX.",
          en: "Function visiting table rows like SUMX.",
        },
      },
      {
        term: "Slicer",
        definition: {
          ar: "عنصر فلترة بصري يختاره المستخدم.",
          en: "Visual filter element the user picks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: contexts\nTotal Revenue = SUMX(Sales, Sales[Qty]*Sales[UnitPrice])\n-- All rows visible: 300 | North filter: 210 | Keyboard bar: 190",
    quiz: [
      {
        questionAr:
          "بطاقة 210 مع Slicer North ومقياس نفسه بلا Slicer ‏300. التفسير؟",
        questionEn:
          "Card 210 with North slicer, same measure 300 without. Explanation?",
        optionsAr: [
          "مقياسان مختلفان",
          "بيانات تغيرت",
          "سياق فلترة مختلف",
          "خطأ تقريب",
        ],
        optionsEn: [
          "Two different measures",
          "Data changed",
          "Different filter context",
          "Rounding error",
        ],
        answer: 2,
        explanationAr: "الفلتر قلّص الصفوف المرئية لأربعة.",
        explanationEn: "The filter reduced visible rows to four.",
      },
      {
        questionAr: "داخل SUMX، ‏Sales[Qty] تعني؟",
        questionEn: "Inside SUMX, Sales[Qty] means?",
        optionsAr: [
          "مجموع كل الكميات",
          "متوسط الكمية",
          "عدد الصفوف",
          "كمية الصف الحالي بسياق صف",
        ],
        optionsEn: [
          "Sum of all quantities",
          "Average quantity",
          "Row count",
          "Current row's quantity in row context",
        ],
        answer: 3,
        explanationAr: "المكرّر يقيّم التعبير لكل صف.",
        explanationEn: "The iterator evaluates the expression per row.",
      },
      {
        questionAr: "SUMX(Customer,[Total Revenue]) أعطى 300 لا 900 بسبب؟",
        questionEn: "SUMX(Customer,[Total Revenue]) gave 300 not 900 because?",
        optionsAr: [
          "انتقال سياق: كل عميل صار فلترًا",
          "حذف عملاء",
          "تقريب",
          "Both direction",
        ],
        optionsEn: [
          "Context transition: each customer became a filter",
          "Customers deleted",
          "Rounding",
          "Both direction",
        ],
        answer: 0,
        explanationAr: "160+90+50=300 بانتقال السياق.",
        explanationEn: "160+90+50=300 via context transition.",
      },
      {
        questionAr: "أول فحص لرقم مفاجئ في رسم؟",
        questionEn: "First check for a surprising visual number?",
        optionsAr: [
          "إعادة تثبيت Desktop",
          "فلاتر الصفحة والرسم وSlicers",
          "تغيير الألوان",
          "حذف النموذج",
        ],
        optionsEn: [
          "Reinstall Desktop",
          "Page/visual filters and slicers",
          "Change colors",
          "Delete the model",
        ],
        answer: 1,
        explanationAr: "السياق قبل الصيغة في التشخيص.",
        explanationEn: "Context before formula in diagnosis.",
      },
    ],
  },
];
