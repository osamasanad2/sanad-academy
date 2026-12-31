import {
  lesson,
  type Pair,
} from "@/data/courses/excel-data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const excelUnit2Part2Lessons: CourseLesson[] = [
  lesson({
    slug: "excel-pivottables",
    title: p(
      "الجداول المحورية (PivotTables): تجميع بلا صيغ من جدول خام",
      "PivotTables: aggregation without formulas from a raw table",
    ),
    summary: p(
      "أقوى أداة تحليل في Excel: اسحب الحقول إلى صفوف وأعمدة وقيم وفلاتر فيتولد ملخص مبيعات بمنطقة ومنتج وشهر، مع تجميع تواريخ وحقول محسوبة وتحديث منضبط.",
      "Excel's most powerful analysis tool: drag fields to rows, columns, values, and filters to generate sales summaries by region, product, and month, with date grouping, calculated fields, and disciplined refresh.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-au/excel/use-multiple-tables-to-create-a-pivottable-in-excel",
    prerequisites: [
      p(
        "جدول Excel نظيف بعناوين فريدة من درس الجداول.",
        "A clean Excel Table with unique headers from the tables lesson.",
      ),
    ],
    objectives: [
      p(
        "إنشاء PivotTable من جدول Excel وتسمية مصدره.",
        "Create a PivotTable from an Excel Table and name its source.",
      ),
      p(
        "ترتيب حقول صفوف وأعمدة وقيم وفلاتر لسؤال عمل.",
        "Arrange row, column, value, and filter fields for a business question.",
      ),
      p(
        "تغيير تجميع قيمة بين مجموع وعدد ومتوسط وعرض كنسبة.",
        "Change value aggregation among sum, count, average, and percent-of-total.",
      ),
      p(
        "تجميع تواريخ بشهر وربع وسنة داخل المحور.",
        "Group dates by month, quarter, and year inside the pivot.",
      ),
      p(
        "تحديث المحور بعد بيانات جديدة والتحقق من مصدره.",
        "Refresh the pivot after new data and verify its source.",
      ),
    ],
    explanation: [
      p(
        "PivotTable يلخص جدولًا خامًا بسحب الحقول (Fields) إلى أربع مناطق: Rows للتصنيف، Columns لتقسيم ثانٍ، Values للقياس المجمع، Filters لتصفية عامة. لا صيغ تكتبها؛ المحرك يجمع. شرطه بيانات مرتبة: صف عناوين فريد وكل صف سجل وبلا فراغات قاطعة أو خلايا مدمجة.",
        "A PivotTable summarises a raw table by dragging fields into four areas: Rows for categories, Columns for a second split, Values for the aggregated measure, Filters for global filtering. You write no formulas; the engine aggregates. It requires tidy data: unique header row, each row a record, no cutting blanks or merged cells.",
      ),
      p(
        "القيمة الافتراضية Sum للأرقام وCount للنصوص؛ من Value Field Settings تغيرها متوسطًا أو أكبر قيمة أو عرضًا كنسبة من الإجمالي الكلي (% of Grand Total) أو نموًا عن فترة سابقة (% Difference From). كل عرض يجيب سؤالًا مختلفًا من المصدر نفسه.",
        "Values default to Sum for numbers, Count for text; Value Field Settings changes to average, max, or show-as percent of grand total or percent difference from previous. Each view answers a different question from the same source.",
      ),
      p(
        "المحور لقطة مخزنة (Cache) لا مرآة حية: بيانات جديدة لا تظهر حتى Refresh من Data أو النقر الأيمن. مصدره جدول Excel يتمدد فيشمل الجديد عند التحديث؛ مصدره نطاق ثابت ينسى صفوفًا أضيفت خارجه. افحص المصدر من PivotTable Analyze > Change Data Source عند الشك.",
        "A pivot is a stored cache snapshot, not a live mirror: new data appears only after Refresh from Data or right-click. A table source expands to include new rows on refresh; a fixed-range source forgets rows added outside it. Check the source via PivotTable Analyze > Change Data Source when in doubt.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — مبيعات بمنطقة",
          "Start here: an easy example first — sales by region",
        ),
        paragraphs: [
          p(
            "جدول Sales فيه Region وRevenue: الشمال 5400 و3600 والجنوب 2400 و1800. (1) انقر داخل الجدول ثم Insert > PivotTable ووافق على ورقة جديدة. (2) اسحب Region إلى Rows. (3) اسحب Revenue إلى Values فيظهر Sum of Revenue: North يساوي 9000 وSouth يساوي 4200 والإجمالي 13200. لم تكتب صيغة واحدة.",
            "Table Sales has Region and Revenue: North 5400 and 3600, South 2400 and 1800. (1) Click inside the table, Insert > PivotTable, accept a new sheet. (2) Drag Region to Rows. (3) Drag Revenue to Values; Sum of Revenue appears: North 9000, South 4200, grand total 13200. You wrote no formula.",
          ),
          p(
            "أضف Product إلى Columns فيتقاطع كل منتج بمنطقة، أو Status إلى Filters لعرض المدفوع فقط. كل سحبة سؤال جديد بلا إعادة بناء.",
            "Add Product to Columns to cross each product by region, or Status to Filters for paid only. Each drag is a new question with no rebuild.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Insert > PivotTable from Sales table\nRows: Region | Values: Sum of Revenue\nNorth 9000 | South 4200 | Grand Total 13200",
          explanation: p(
            "سحبتان تلخصان جدولًا كاملًا بمنطقة.",
            "Two drags summarise a whole table by region.",
          ),
          expectedOutput: "North 9000, South 4200, Grand Total 13200",
        },
        table: {
          title: p(
            "قرار: أين يذهب الحقل؟",
            "Decision: where does the field go?",
          ),
          headers: [
            p("نوع الحقل", "Field type"),
            p("المنطقة", "Area"),
            p("مثال", "Example"),
          ],
          rows: [
            [p("تصنيف رئيسي", "Main category"), p("Rows", "Region, Product")],
            [p("تقسيم متقاطع", "Cross split"), p("Columns", "Month, Channel")],
            [p("قياس رقمي", "Numeric measure"), p("Values", "Sum of Revenue")],
            [p("تصفية عامة", "Global filter"), p("Filters", "Status = Paid")],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: مصدر جدول لا نطاق", "Tip: table source, not range"),
          body: p(
            "ابنِ المحور من جدول Excel مسمى فيتمدد مصدره مع البيانات؛ النطاق الثابت ينسى الصفوف الجديدة.",
            "Build the pivot from a named Excel Table so its source expands with data; a fixed range forgets new rows.",
          ),
        },
      },
      {
        title: p(
          "تجميع تواريخ وحقل محسوب ونسبة من الكلي",
          "Date grouping, calculated field, percent of total",
        ),
        paragraphs: [
          p(
            "اسحب OrderDate إلى Rows ثم انقر يمينًا Group واختر Months وYears فيتجمع كل شهر صفًا. إن رفض التجميع فغالبًا تواريخ نصية أو فراغات في العمود؛ نظف المصدر أولًا. اعرض Revenue كنسبة من الإجمالي فتظهر حصة الشمال 9000/13200 تساوي 68.18%.",
            "Drag OrderDate to Rows, right-click Group, choose Months and Years; each month becomes a row. If grouping refuses, the column likely has text dates or blanks; clean the source first. Show Revenue as percent of grand total and North's share 9000/13200 appears as 68.18%.",
          ),
          p(
            "حقل محسوب (Calculated Field) من PivotTable Analyze > Fields, Items & Sets يضيف هامشًا =Revenue-Cost داخل المحور. احذر: الحقل المحسوب يجمع أولًا ثم يحسب، فمتوسط هامش منه ليس متوسط هوامش الصفوف؛ للمتوسطات الدقيقة ابنِ عمودًا في المصدر.",
            "A Calculated Field via PivotTable Analyze > Fields, Items & Sets adds margin =Revenue-Cost inside the pivot. Beware: it aggregates first then calculates, so its average margin is not the average of row margins; for precise averages build a source column.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Group OrderDate by Months+Years\nShow Revenue as % of Grand Total: North 68.18%\nCalculated Field: =Revenue-Cost",
          explanation: p(
            "تجميع زمني وحصة وحقل محسوب داخل المحور.",
            "Time grouping, share, and calculated field inside the pivot.",
          ),
          expectedOutput: "North share 68.18%",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: محور لا يُحدَّث", "Warning: unrefreshed pivot"),
          body: p(
            "أرقام محور قديمة بعد إضافة بيانات أخطر من غياب المحور؛ Refresh وافحص الإجمالي مقابل SUM المصدر.",
            "Stale pivot numbers after adding data are worse than no pivot; Refresh and check the grand total against source SUM.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: نسيان Refresh", "Mistake: forgetting Refresh"),
        body: p(
          "المحور لقطة مخزنة؛ بيانات اليوم لا تظهر حتى التحديث.",
          "The pivot is a cached snapshot; today's data waits for refresh.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: مصدر نطاق ثابت", "Mistake: fixed-range source"),
        body: p(
          "صفوف جديدة خارج النطاق تُنسى صامتًا. مصدر جدول متمدد.",
          "New rows outside the range are silently forgotten. Expanding table source.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: تجميع تواريخ نصية", "Mistake: grouping text dates"),
        body: p(
          "رفض التجميع علامة تواريخ نصية أو فراغات في المصدر؛ نظف قبل المحور.",
          "Grouping refusal signals text dates or blanks in the source; clean before pivoting.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: مبيعات بمنتج", "Exercise: sales by product"),
        prompt: p(
          "من جدول Sales بمنتجات Keyboard 5400 وMouse 2400 وMonitor 3600 صمم محورًا يعرض مجموع كل منتج وحصته من الكلي.",
          "From Sales with Keyboard 5400, Mouse 2400, Monitor 3600 design a pivot showing each product total and share of grand total.",
        ),
        requirements: [
          p(
            "حقول صفوف وقيم وعرض نسبة.",
            "Row/value fields and percent show-as.",
          ),
        ],
        hint: p(
          "Product في Rows وRevenue في Values مرتين.",
          "Product in Rows, Revenue in Values twice.",
        ),
        solution: {
          language: "excel",
          code: "Rows: Product\nValues: Sum of Revenue (11400 total)\nValues again: Revenue as % of Grand Total\nKeyboard 47.37%, Mouse 21.05%, Monitor 31.58%",
          explanation: p(
            "قيمة واحدة بعرضين تجيب كم وحصة كم.",
            "One value in two views answers how much and what share.",
          ),
        },
      },
      {
        title: p("تمرين: فحص تحديث", "Exercise: refresh check"),
        prompt: p(
          "أضفت طلبات جديدة وبقي إجمالي المحور كما هو. اذكر فحصين وسببين.",
          "You added new orders and the pivot total stayed. Name two checks and causes.",
        ),
        requirements: [
          p("Refresh ومصدر البيانات.", "Refresh and data source."),
        ],
        hint: p("لقطة مخزنة ونطاق ثابت.", "Cached snapshot and fixed range."),
        solution: {
          language: "excel",
          code: "1) Data > Refresh All (pivot cache)\n2) PivotTable Analyze > Change Data Source: table vs fixed range",
          explanation: p(
            "إما لم يُحدَّث أو المصدر لا يشمل الجديد.",
            "Either not refreshed or source excludes new rows.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "محور بسحب حقول لا بكتابة صيغ.",
        "Pivot by dragging fields, not writing formulas.",
      ),
      p(
        "Rows تصنيف وColumns تقسيم وValues قياس وFilters تصفية.",
        "Rows category, Columns split, Values measure, Filters filter.",
      ),
      p(
        "مصدر جدول متمدد وتحديث Refresh منضبط.",
        "Expanding table source and disciplined Refresh.",
      ),
      p(
        "تجميع تواريخ يتطلب تواريخ حقيقية نظيفة.",
        "Date grouping requires clean real dates.",
      ),
      p(
        "حقل محسوب يجمع أولًا ثم يحسب.",
        "Calculated fields aggregate first, then calculate.",
      ),
    ],
    glossary: [
      [
        "PivotTable",
        "ملخص تفاعلي بسحب حقول جدول خام.",
        "Interactive summary by dragging raw-table fields.",
      ],
      [
        "Pivot cache",
        "لقطة بيانات مخزنة تغذي المحور.",
        "Stored data snapshot feeding the pivot.",
      ],
      [
        "Calculated Field",
        "حقل صيغي داخل المحور.",
        "Formula field inside the pivot.",
      ],
      ["Grand Total", "إجمالي المحور الكلي.", "The pivot's overall total."],
    ],
    code: "Rows: Region | Values: Sum of Revenue\nNorth 9000 | South 4200 | Total 13200",
    quiz: [
      {
        question: p(
          "أضفت 100 طلب وبقي إجمالي المحور ثابتًا. أول إجراء؟",
          "Added 100 orders, pivot total unchanged. First action?",
        ),
        options: [
          p("إعادة بناء الملف", "Rebuild the file"),
          p("حذف المحور", "Delete the pivot"),
          p("تغيير الألوان", "Change colours"),
          p(
            "Refresh ثم فحص أن المصدر جدول متمدد",
            "Refresh, then verify source is an expanding table",
          ),
        ],
        answer: 3,
        explanation: p(
          "المحور لقطة مخزنة ومصدره قد يكون نطاقًا ثابتًا.",
          "Pivot is a cache; its source may be a fixed range.",
        ),
      },
      {
        question: p(
          "تجميع تواريخ بشهر رُفض في المحور. الأرجح؟",
          "Grouping dates by month was refused. Likely?",
        ),
        options: [
          p(
            "تواريخ نصية أو فراغات في عمود المصدر",
            "Text dates or blanks in the source column",
          ),
          p("المحور ممتلئ", "Pivot is full"),
          p("الشهر غير موجود", "Month does not exist"),
          p("التنسيق عملة", "Currency formatting"),
        ],
        answer: 0,
        explanation: p(
          "التجميع يشترط تواريخ حقيقية نظيفة.",
          "Grouping requires clean real dates.",
        ),
      },
      {
        question: p(
          "حصة الشمال من إيراد 13200 وشماله 9000. عرض المحور؟",
          "North share of 13200 revenue, North 9000. Pivot view?",
        ),
        options: [
          p("Count يعطي الحصة", "Count gives the share"),
          p("% of Grand Total يعطي 68.18%", "% of Grand Total gives 68.18%"),
          p("Max يعطي الحصة", "Max gives the share"),
          p("لا يمكن", "Impossible"),
        ],
        answer: 1,
        explanation: p(
          "عرض كنسبة من الكلي يجيب سؤال الحصة.",
          "Show-as percent of grand total answers share.",
        ),
      },
      {
        question: p(
          "متوسط هامش من حقل محسوب محور خالف متوسط هوامش الصفوف. تفسير؟",
          "Average margin from a pivot calculated field disagreed with row-margin average. Explanation?",
        ),
        options: [
          p("المحور معطل", "Pivot is broken"),
          p("الهامش لا يُتوسط", "Margin cannot be averaged"),
          p(
            "الحقل المحسوب يجمع أولًا ثم يحسب",
            "Calculated field aggregates first, then calculates",
          ),
          p("البيانات مكررة حتمًا", "Data must be duplicated"),
        ],
        answer: 2,
        explanation: p(
          "ترتيب التجميع والحساب يغير معنى المتوسط.",
          "Order of aggregation and calculation changes the average's meaning.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-pivotcharts-slicers",
    title: p(
      "PivotCharts والمقطّعات (Slicers) والخطوط الزمنية (Timelines)",
      "PivotCharts, slicers, and timelines",
    ),
    summary: p(
      "تحويل المحور إلى رسم حي يتحرك مع الفلاتر: PivotChart مرتبط بمصدره، ومقطّعات أزرار بصرية لتصفية منطقة وحالة، وخط زمني لفترات، وربط مقطّع واحد بعدة محاور.",
      "Turning a pivot into a living chart that moves with filters: a source-linked PivotChart, visual slicer buttons for region and status, a timeline for periods, and one slicer driving several pivots.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/pivottable-and-pivotchart-wizard",
    prerequisites: [
      p("PivotTable من الدرس السابق.", "PivotTable from the previous lesson."),
    ],
    objectives: [
      p(
        "إنشاء PivotChart من محور واختيار نوع رسم مناسب.",
        "Create a PivotChart from a pivot and choose a fitting chart type.",
      ),
      p(
        "إضافة Slicer لحقل تصنيفي وتنسيقه وتصفيته متعددة الاختيار.",
        "Add a slicer for a categorical field, format it, and multi-select filter.",
      ),
      p(
        "إضافة Timeline لتصفية فترات تاريخية بمستويات.",
        "Add a timeline to filter date periods by levels.",
      ),
      p(
        "ربط مقطّع واحد بعدة محاور عبر Report Connections.",
        "Connect one slicer to several pivots via Report Connections.",
      ),
      p(
        "تجنب مقطّعات زائدة تشتت لوحة قرار.",
        "Avoid excess slicers cluttering a decision dashboard.",
      ),
    ],
    explanation: [
      p(
        "PivotChart رسم مرتبط بمحور: انقر داخل المحور ثم PivotTable Analyze > PivotChart واختر أعمدة (Column) لمقارنة مناطق أو خطًا (Line) لاتجاه شهري. كل تحديث أو فلترة في المحور ينعكس في الرسم؛ نسخ الرسم ولصقه كصورة يقتله ويجمّد أرقامًا قديمة في العروض.",
        "A PivotChart is a chart linked to a pivot: click inside the pivot, PivotTable Analyze > PivotChart, choose Column to compare regions or Line for a monthly trend. Every pivot refresh or filter reflects in the chart; copying it as a picture kills it and freezes stale numbers into presentations.",
      ),
      p(
        "المقطّع (Slicer) أزرار تصفية بصرية من PivotTable Analyze > Insert Slicer: انقر North فيتفلتر المحور والرسم، وCtrl للنقر المتعدد، وزر مسح الفلتر يعيد الكل. المقطّع يعلن حالة الفلترة بصريًا فلا ينسى القارئ أن الأرقام جزئية — عكس فلتر مخفي في قائمة.",
        "A slicer is visual filter buttons from PivotTable Analyze > Insert Slicer: click North and pivot and chart filter; Ctrl for multi-select; the clear-filter button restores all. A slicer declares filter state visually so readers never forget numbers are partial—unlike a filter hidden in a menu.",
      ),
      p(
        "الخط الزمني (Timeline) مقطّع تواريخ بمستويات سنة وربع وشهر ويوم يسحب فترة. ربط مقطّع بعدة محاور: انقر المقطّع يمينًا Report Connections وعلّم المحاور المطلوبة فتتحرك لوحة كاملة بضغطة منطقة واحدة. شرط الربط اشتراك المحاور في مصدر البيانات نفسه.",
        "A timeline is a date slicer with year/quarter/month/day levels dragging a period. Connecting one slicer to several pivots: right-click slicer, Report Connections, tick the pivots, and a whole dashboard moves with one region click. Connection requires pivots sharing the same data source.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — رسم مناطق ومقطّع حالة",
          "Start here: an easy example first — region chart and status slicer",
        ),
        paragraphs: [
          p(
            "محورنا: North 9000 وSouth 4200. (1) انقر داخل المحور ثم PivotTable Analyze > PivotChart > Column فيظهر عمودان. (2) أضف عنوانًا يجيب سؤالًا: «إيراد الشمال أكثر من ضعف الجنوب». (3) أدرج Slicer لحقل Status وانقر Paid فتتحدث الأعمدة لمدفوع فقط ويبقى زر Paid مضيئًا معلنًا الفلترة.",
            "Our pivot: North 9000, South 4200. (1) Click inside the pivot, PivotTable Analyze > PivotChart > Column; two columns appear. (2) Add a question-answering title: 'North revenue more than double South'. (3) Insert a Status slicer, click Paid; columns update to paid-only and the Paid button stays lit declaring the filter.",
          ),
          p(
            "أخفِ أزرار حقول الرسم (Field Buttons) من النقر الأيمن إن شتتت العرض، لكن أبقِ المقطّع ظاهرًا لأنه إعلان حالة لا زينة.",
            "Hide chart Field Buttons via right-click if they clutter the view, but keep the slicer visible because it declares state, not decoration.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "PivotTable Analyze > PivotChart > Column\nNorth 9000 | South 4200\nInsert Slicer: Status -> click Paid",
          explanation: p(
            "رسم حي من محور وفلترة بصرية معلنة.",
            "A living chart from a pivot with declared visual filtering.",
          ),
          expectedOutput: "Two columns; Paid filter visibly active",
        },
        table: {
          title: p(
            "قرار: مقطّع أم فلتر محور؟",
            "Decision: slicer or pivot filter?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("الأداة", "Tool"),
            p("السبب", "Reason"),
          ],
          rows: [
            [
              p("لوحة لغير تقنيين", "Dashboard for non-technical readers"),
              p("Slicer أزرار ظاهرة", "Visible slicer buttons"),
              p("حالة الفلترة معلنة", "Filter state declared"),
            ],
            [
              p("تصفية تاريخ بفترة", "Date period filtering"),
              p("Timeline", "سحب فترة بمستويات"),
            ],
            [
              p("فلترة تحليلية مؤقتة", "Temporary analytical filtering"),
              p("Filters داخل المحور", "Pivot Filters area"),
              p("لا تشغل مساحة لوحة", "No dashboard space used"),
            ],
            [
              p("عدة محاور تتحرك معًا", "Several pivots moving together"),
              p("Slicer + Report Connections", "مصدر مشترك شرط"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: مقطّعان أو ثلاثة تكفي",
            "Tip: two or three slicers suffice",
          ),
          body: p(
            "كل مقطّع إضافي سؤال يشتت القرار؛ اختر أبعاد القرار الحقيقية فقط: منطقة وحالة وفترة.",
            "Each extra slicer is a distracting question; pick only true decision dimensions: region, status, period.",
          ),
        },
      },
      {
        title: p(
          "ربط مقطّع بلوحة وخط زمني",
          "Connecting a slicer to a dashboard and a timeline",
        ),
        paragraphs: [
          p(
            "لوحة فيها محور مناطق ومحور منتجات ومحور شهري من مصدر Sales نفسه. مقطّع Region واحد مربوط بالثلاثة عبر Report Connections: نقرة North تحدّث الرسوم الثلاثة متناسقة. إن لم يظهر محور في قائمة الربط فمصدره مختلف؛ وحّد المصدر أو اقبل استقلالها ووثّقه.",
            "A dashboard with region, product, and monthly pivots from the same Sales source. One Region slicer connected to all three via Report Connections: clicking North updates all charts consistently. If a pivot is absent from the connection list, its source differs; unify the source or accept and document independence.",
          ),
          p(
            "Timeline على OrderDate بمستوى Months: اسحب من Jan إلى Mar فيعرض الربع الأول فقط عبر اللوحة. امسح الفلتر قبل حفظ نسخة التقرير حتى لا يفتح القارئ على أرقام جزئية ظنًا أنها الكل.",
            "A timeline on OrderDate at Months level: drag Jan to Mar to show Q1 only across the dashboard. Clear filters before saving the report copy so readers do not open on partial numbers mistaken for the whole.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Right-click Slicer > Report Connections > tick 3 pivots\nInsert Timeline: OrderDate, Months, drag Jan-Mar",
          explanation: p(
            "مقطّع واحد يقود لوحة وخط زمني يحدد ربعًا.",
            "One slicer drives a dashboard; timeline selects a quarter.",
          ),
          expectedOutput: "All pivots filter together; Q1 only",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: حفظ لوحة مفلترة",
            "Warning: saving a filtered dashboard",
          ),
          body: p(
            "لوحة محفوظة بفلتر منسي تُقرأ كأرقام كلية؛ امسح الفلاتر أو علّم العنوان بالفترة والشريحة صراحة.",
            "A dashboard saved with a forgotten filter reads as grand numbers; clear filters or label title with period and slice explicitly.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: لصق رسم كصورة في عرض",
          "Mistake: pasting chart as picture into a deck",
        ),
        body: p(
          "الصورة تجمّد أرقام يومها وتكذب لاحقًا بصمت. اربط أو حدّث قبل العرض.",
          "A picture freezes its day's numbers and silently lies later. Link or refresh before presenting.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: مقطّعات لكل حقل", "Mistake: slicers for every field"),
        body: p(
          "جدار أزرار يشتت القرار ويخفي الرسالة. أبعاد قرار فقط.",
          "A wall of buttons distracts decisions and hides the message. Decision dimensions only.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: ربط مقطّع بمحاور مختلفة المصدر ظنًا",
          "Mistake: assuming slicer links different-source pivots",
        ),
        body: p(
          "الربط يشترط مصدرًا مشتركًا؛ غياب محور من القائمة علامة اختلاف مصدر.",
          "Connection requires a shared source; absence from the list signals differing sources.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: مقطّع منطقة", "Exercise: region slicer"),
        prompt: p(
          "اذكر خطوات إضافة مقطّع Region لمحور مبيعات وتصفية North وSouth معًا ثم مسح الفلترة.",
          "State steps to add a Region slicer to a sales pivot, filter North and South together, then clear.",
        ),
        requirements: [
          p("إدراج واختيار متعدد ومسح.", "Insert, multi-select, clear."),
        ],
        hint: p(
          "Insert Slicer ثم Ctrl للنقر الثاني.",
          "Insert Slicer, then Ctrl-click the second.",
        ),
        solution: {
          language: "excel",
          code: "PivotTable Analyze > Insert Slicer > Region\nClick North, Ctrl+click South\nClear Filter button (top-right of slicer)",
          explanation: p(
            "اختيار متعدد معلن بصريًا ومسح بضغطة.",
            "Visually declared multi-select, cleared in one click.",
          ),
        },
      },
      {
        title: p("تمرين: ربط لوحة", "Exercise: dashboard connection"),
        prompt: p(
          "مقطّع Status يحرّك محورًا واحدًا وتريده لمحورين آخرين من المصدر نفسه. اذكر الخطوة وشرطها.",
          "A Status slicer drives one pivot; you want two more from the same source. State the step and its condition.",
        ),
        requirements: [
          p(
            "Report Connections ومصدر مشترك.",
            "Report Connections and shared source.",
          ),
        ],
        hint: p("نقر أيمن على المقطّع.", "Right-click the slicer."),
        solution: {
          language: "excel",
          code: "Right-click slicer > Report Connections > tick both pivots\nCondition: all pivots share the same data source/cache",
          explanation: p(
            "مصدر مشترك شرط الربط لا اختيار شكلي.",
            "Shared source is the connection condition, not a formality.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "PivotChart حي يتحرك مع محوره لا صورة جامدة.",
        "PivotChart lives with its pivot, not a frozen picture.",
      ),
      p(
        "Slicer فلترة معلنة بصريًا لغير التقنيين.",
        "Slicers declare filtering visually for non-technical readers.",
      ),
      p(
        "Timeline فترات تاريخية بسحب ومستويات.",
        "Timelines drag date periods by levels.",
      ),
      p(
        "Report Connections تربط مقطّعًا بلوحة بمصدر مشترك.",
        "Report Connections link a slicer to a shared-source dashboard.",
      ),
      p(
        "امسح الفلاتر قبل حفظ نسخة تقرير.",
        "Clear filters before saving a report copy.",
      ),
    ],
    glossary: [
      [
        "Slicer",
        "أزرار تصفية بصرية لحقل محور.",
        "Visual filter buttons for a pivot field.",
      ],
      [
        "Timeline",
        "مقطّع تواريخ بمستويات فترة.",
        "Date slicer with period levels.",
      ],
      [
        "PivotChart",
        "رسم مرتبط بمحور يتحدث معه.",
        "Chart linked to and updating with a pivot.",
      ],
      [
        "Report Connections",
        "ربط مقطّع بعدة محاور.",
        "Connecting a slicer to several pivots.",
      ],
    ],
    code: "PivotChart: Column, North 9000 South 4200\nSlicer: Status=Paid (declared filter)",
    quiz: [
      {
        question: p(
          "عرض تقديمي أظهر أرقام شهر ماضٍ رغم تحديث البيانات. الأرجح؟",
          "A deck showed last month's numbers despite updated data. Likely?",
        ),
        options: [
          p(
            "الرسم ملصوق صورة جامدة لا PivotChart حي",
            "Chart pasted as frozen picture, not a live PivotChart",
          ),
          p("المحور حذف نفسه", "Pivot deleted itself"),
          p("الألوان قديمة", "Colours are old"),
          p("الملف كبير", "File is large"),
        ],
        answer: 0,
        explanation: p(
          "الصورة تجمّد لحظتها؛ الحي يتحدث مع مصدره.",
          "A picture freezes its moment; a live chart updates with its source.",
        ),
      },
      {
        question: p(
          "محور لا يظهر في Report Connections لمقطّع. السبب؟",
          "A pivot is absent from a slicer's Report Connections. Cause?",
        ),
        options: [
          p("اسمه طويل", "Its name is long"),
          p(
            "مصدر بياناته مختلف عن مصدر المقطّع",
            "Its data source differs from the slicer's",
          ),
          p("فيه رسم", "It has a chart"),
          p("مفلتر حاليًا", "Currently filtered"),
        ],
        answer: 1,
        explanation: p(
          "الربط يشترط مصدرًا مشتركًا.",
          "Connection requires a shared source.",
        ),
      },
      {
        question: p(
          "قارئ غير تقني يجب أن يعرف أن الأرقام لشمال فقط. الأداة؟",
          "A non-technical reader must know numbers are North-only. Tool?",
        ),
        options: [
          p("فلتر مخفي في قائمة", "Filter hidden in a menu"),
          p("ملاحظة صغيرة أسفل الملف", "Small note at file bottom"),
          p(
            "Slicer ظاهر بزر North مضيء",
            "Visible slicer with North button lit",
          ),
          p("لون خلفية فقط", "Background colour only"),
        ],
        answer: 2,
        explanation: p(
          "المقطّع يعلن حالة الفلترة بصريًا.",
          "The slicer declares filter state visually.",
        ),
      },
      {
        question: p(
          "لوحة فتحت على أرقام ربع واحد ظنها المدير سنوية. وقاية؟",
          "A dashboard opened on one quarter's numbers mistaken for annual. Prevention?",
        ),
        options: [
          p("حذف Timeline", "Delete the timeline"),
          p("تكبير الرسوم", "Enlarge charts"),
          p("حماية الورقة", "Protect the sheet"),
          p(
            "مسح فلاتر قبل الحفظ أو تعليم العنوان بالفترة",
            "Clear filters before saving or label title with period",
          ),
        ],
        answer: 3,
        explanation: p(
          "حالة فلترة محفوظة منسية مصدر قراءة خاطئة.",
          "A saved forgotten filter state sources misreading.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-charts-choosing",
    title: p(
      "الرسوم البيانية (Charts): اختيار النوع بالسؤال وتنسيق صادق",
      "Charts: choosing type by question and honest formatting",
    ),
    summary: p(
      "رسم لكل سؤال: أعمدة للمقارنة وخط للاتجاه ونقاط لعلاقة ودائرة بحذر، بعناوين تجيب ومحاور تبدأ من صفر وتسميات مباشرة بلا زخرفة مضللة.",
      "A chart per question: columns for comparison, line for trend, scatter for relationship, pie with caution—with answering titles, zero-based axes, and direct labels without misleading decoration.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/available-chart-types-in-office",
    prerequisites: [
      p(
        "PivotCharts ومقطّعات من الدرس السابق.",
        "PivotCharts and slicers from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "اختيار نوع رسم بحسب سؤال: مقارنة أو اتجاه أو علاقة أو حصة.",
        "Choose chart type by question: comparison, trend, relationship, or share.",
      ),
      p(
        "إنشاء رسم من جدول أو محور وتنسيق عنوان ومحاور وتسميات.",
        "Create a chart from a table or pivot; format title, axes, labels.",
      ),
      p(
        "بدء محور أعمدة من صفر وكشف محور مقطوع مضلل.",
        "Start column axes at zero and spot a misleading truncated axis.",
      ),
      p(
        "استخدام رسم مدمج خط وأعمدة لمقياسين بوعي بمخاطره.",
        "Use a combo line/column for two measures aware of its risks.",
      ),
      p(
        "إضافة خط اتجاه (Trendline) دون ادعاء تنبؤ زائف.",
        "Add a trendline without false forecasting claims.",
      ),
    ],
    explanation: [
      p(
        "اختيار الرسم بالسؤال لا بالذوق: مقارنة فئات بأعمدة (Column) أو أشرطة أفقية (Bar) للأسماء الطويلة، اتجاه زمني بخط (Line)، علاقة متغيرين بنقاط مبعثرة (Scatter)، حصة من كل بأعمدة مكدسة 100% غالبًا أصدق من دائرة (Pie) تصعب مقارنة شرائحها المتقاربة.",
        "Choose charts by question, not taste: category comparison with Column or horizontal Bar for long names, time trend with Line, two-variable relationship with Scatter, share-of-whole usually more honestly with 100% stacked columns than a Pie whose similar slices are hard to compare.",
      ),
      p(
        "إنشاء: حدّد البيانات ثم Insert واختر النوع، أو Alt+F1 لرسم افتراضي سريع. عنوان الرسم جملة نتيجة لا اسم موضوع: «إيراد الشمال ضعف الجنوب» لا «المبيعات». تسميات بيانات (Data Labels) مباشرة تغني عن أسطورة بعيدة، وشبكة خفيفة لا تنافس البيانات.",
        "Create: select data, Insert, choose type, or Alt+F1 for a quick default. The chart title is a result sentence, not a topic name: 'North revenue double South', not 'Sales'. Direct data labels beat a distant legend; light gridlines never compete with data.",
      ),
      p(
        "صدق المحور: أعمدة تبدأ من غير صفر تضخّم فروقًا؛ عمودا 9000 و4200 من محور يبدأ 4000 يبدوان نسبة عشرة أضعاف. خط الاتجاه (Trendline) يصف ميل الماضي ولا يتنبأ بمستقبل؛ تمديده ادعاء يحتاج نموذجًا وحدود ثقة لا خطًا مستقيمًا واثقًا.",
        "Axis honesty: columns not starting at zero inflate differences; columns 9000 and 4200 on an axis starting at 4000 look tenfold. A trendline describes past slope, not future prediction; extending it is a claim needing a model and confidence bounds, not a confident straight line.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — أعمدة مناطق بعنوان نتيجة",
          "Start here: an easy example first — region columns with a result title",
        ),
        paragraphs: [
          p(
            "بيانات مناطق: North 9000 وSouth 4200. (1) حدّد الجدول الصغير ثم Insert > Column. (2) غيّر العنوان إلى «الشمال 9000 مقابل الجنوب 4200: أكثر من الضعف». (3) فعّل Data Labels فتظهر القيم فوق الأعمدة. (4) تأكد أن محور القيم يبدأ من 0 فيعكس طول العمودين النسبة الحقيقية 2.14 مرة.",
            "Region data: North 9000, South 4200. (1) Select the small table, Insert > Column. (2) Retitle 'North 9000 vs South 4200: more than double'. (3) Enable Data Labels so values sit atop columns. (4) Verify the value axis starts at 0 so column lengths reflect the true 2.14x ratio.",
          ),
          p(
            "رسم بلا وحدة ولا فترة ناقص: أضف «إيراد 2026 بالجنيه» في عنوان فرعي أو محور. القارئ يجب أن يفهم الرسم وحده دون شرحك الشفهي.",
            "A chart without unit or period is incomplete: add '2026 revenue in EGP' as subtitle or axis title. The reader must understand the chart alone without your narration.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Insert > Column: North 9000, South 4200\nTitle: North more than double South (2026 revenue)\nAxis starts at 0, data labels on",
          explanation: p(
            "مقارنة فئات بأعمدة صادقة المحور وعنوان نتيجة.",
            "Category comparison with honest-axis columns and a result title.",
          ),
          expectedOutput: "Two labelled columns, ratio 2.14x visible",
        },
        table: {
          title: p(
            "قرار: أي رسم لأي سؤال؟",
            "Decision: which chart for which question?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("الرسم", "Chart"),
            p("تحذير", "Warning"),
          ],
          rows: [
            [
              p("أي فئة أكبر؟", "Which category is bigger?"),
              p("Column/Bar", "محور من صفر"),
            ],
            [
              p("كيف تغير عبر الزمن؟", "How did it change over time?"),
              p("Line", "فجوات زمنية لا تُوصَل كذبًا"),
            ],
            [
              p("هل يرتبط متغيران؟", "Are two variables related?"),
              p("Scatter", "ارتباط لا سببية"),
            ],
            [
              p("حصة كل جزء؟", "Share of each part?"),
              p("100% Stacked Bar", "دائرة لشرائح قليلة فقط"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: رتّب الأعمدة تنازليًا",
            "Tip: sort columns descending",
          ),
          body: p(
            "أعمدة مرتبة بالقيمة تُقرأ في ثانية؛ ترتيب أبجدي يخفي البطل والمتذيل.",
            "Value-sorted columns read in a second; alphabetical order hides hero and tail.",
          ),
        },
      },
      {
        title: p(
          "خط اتجاه شهري ومحور مقطوع",
          "Monthly trend line and truncated axis",
        ),
        paragraphs: [
          p(
            "إيراد شهري Jan-Mar: 9000 و9900 و10800 خط صاعد نمو 20% عبر الربع. رسم خط بنقاط معلمة وتسميات قيم يري الاتجاه والمستوى معًا. خط اتجاه مستقيم فوقه يلخص الميل لكنه لا يعد بأن Apr سيكون 11700؛ موسمية أو حملة قد تكسره.",
            "Monthly revenue Jan-Mar: 9000, 9900, 10800, a rising line, 20% growth across the quarter. A line with markers and value labels shows trend and level together. A straight trendline summarises slope but does not promise April will be 11700; seasonality or a campaign can break it.",
          ),
          p(
            "محور مقطوع في خط زمني قد يكون مقبولًا لإظهار تغير صغير إن عُلّم بوضوح، أما في أعمدة فهو تضليل بنيوي لأن الطول هو الرسالة. افحص بداية المحور في كل رسم يصلك قبل تصديق انطباعه.",
            "A truncated axis on a time line can be acceptable to show small change if clearly labelled; on columns it is structural deception because length is the message. Check axis start on every chart you receive before believing its impression.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Line: Jan 9000, Feb 9900, Mar 10800 (+20% quarter)\nTrendline = past slope, not a forecast",
          explanation: p(
            "اتجاه ربعي صاعد بلا ادعاء تنبؤ.",
            "Rising quarterly trend without forecast claims.",
          ),
          expectedOutput: "Rising line 9000 to 10800",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: رسم ثلاثي الأبعاد", "Warning: 3D charts"),
          body: p(
            "الأبعاد الثلاثية تشوه النسب وتخفي قيمًا خلف أخرى؛ رسم مسطح صادق دائمًا في تقارير العمل.",
            "3D distorts proportions and hides values behind others; flat honest charts always in business reports.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: محور أعمدة مقطوع", "Mistake: truncated column axis"),
        body: p(
          "بداية من 4000 تجعل ضعفًا يبدو عشرة أضعاف. أعمدة من صفر دائمًا.",
          "Starting at 4000 makes double look tenfold. Columns from zero always.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: دائرة بشرائح كثيرة متقاربة",
          "Mistake: pie with many similar slices",
        ),
        body: p(
          "زوايا متقاربة لا تُقارن بالعين؛ أشرطة مرتبة أصدق.",
          "Similar angles cannot be compared by eye; sorted bars are honester.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: عنوان موضوع لا نتيجة",
          "Mistake: topic title, not result",
        ),
        body: p(
          "«المبيعات» عنوان كسول؛ جملة نتيجة توجه قرار القارئ.",
          "'Sales' is a lazy title; a result sentence guides the reader's decision.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: اختيار رسم", "Exercise: choose a chart"),
        prompt: p(
          "اختر رسمًا لكل: مقارنة مبيعات 8 فروع، إيراد 24 شهرًا، علاقة سعر بكمية مباعة، حصة 3 قنوات من الكلي.",
          "Choose a chart for: comparing 8 branch sales, 24-month revenue, price vs quantity sold, share of 3 channels.",
        ),
        requirements: [
          p("نوع لكل سؤال مع سبب.", "A type per question with reason."),
        ],
        hint: p(
          "مقارنة واتجاه وعلاقة وحصة.",
          "Comparison, trend, relationship, share.",
        ),
        solution: {
          language: "excel",
          code: "Branches: sorted Bar\n24 months: Line\nPrice vs qty: Scatter\n3 channels: 100% stacked bar (or pie, few slices)",
          explanation: p(
            "السؤال يختار الرسم لا الذوق.",
            "The question chooses the chart, not taste.",
          ),
        },
      },
      {
        title: p("تمرين: كشف تضليل", "Exercise: spot deception"),
        prompt: p(
          "رسم أعمدة قيمتاه 9000 و4200 ومحوره يبدأ 4000 فيبدو الأول عشرة أضعاف. اشرح الخلل والإصلاح.",
          "Column chart values 9000 and 4200, axis starting 4000, first looks tenfold. Explain flaw and fix.",
        ),
        requirements: [
          p(
            "طول العمود رسالة ومحور صفر.",
            "Column length is the message; zero axis.",
          ),
        ],
        hint: p("النسبة الحقيقية 2.14 مرة.", "True ratio is 2.14x."),
        solution: {
          language: "excel",
          code: "Lengths encode value; truncated axis breaks proportion\nFix: value axis minimum 0, data labels shown",
          explanation: p(
            "من صفر يعكس الطولان نسبة 2.14 الحقيقية.",
            "From zero, lengths reflect the true 2.14 ratio.",
          ),
        },
      },
    ],
    takeaways: [
      p("السؤال يختار نوع الرسم.", "The question chooses the chart type."),
      p(
        "عنوان نتيجة ووحدة وفترة في كل رسم.",
        "Result title, unit, and period on every chart.",
      ),
      p(
        "أعمدة من صفر دائمًا وبلا ثلاثي أبعاد.",
        "Columns from zero always, never 3D.",
      ),
      p(
        "تسميات مباشرة تغني عن أسطورة بعيدة.",
        "Direct labels beat distant legends.",
      ),
      p(
        "خط اتجاه يصف ماضيًا لا يتنبأ وحده.",
        "A trendline describes the past; alone it does not forecast.",
      ),
    ],
    glossary: [
      [
        "Column chart",
        "أعمدة عمودية لمقارنة فئات.",
        "Vertical columns comparing categories.",
      ],
      [
        "Scatter",
        "نقاط علاقة متغيرين عدديين.",
        "Points of two numeric variables' relationship.",
      ],
      [
        "Trendline",
        "خط ميل ملخص لاتجاه ماضٍ.",
        "Slope line summarising past trend.",
      ],
      [
        "Data labels",
        "قيم معروضة على عناصر الرسم.",
        "Values shown on chart elements.",
      ],
    ],
    code: "Column: North 9000 South 4200, axis from 0\nLine: 9000, 9900, 10800 monthly",
    quiz: [
      {
        question: p(
          "رسم أعمدة يبدأ محوره من 4000 وقيمتاه 9000 و4200. الحكم؟",
          "Column chart axis starts at 4000, values 9000 and 4200. Verdict?",
        ),
        options: [
          p("دقيق ومبتكر", "Precise and innovative"),
          p(
            "مضلل؛ الطول لا يعكس نسبة 2.14 الحقيقية",
            "Misleading; length hides the true 2.14 ratio",
          ),
          p("مقبول بلا تعليم", "Acceptable unlabelled"),
          p("أفضل من الصفر", "Better than zero"),
        ],
        answer: 1,
        explanation: p(
          "أعمدة مقطوعة المحور تضخم الفروق بنيويًا.",
          "Truncated column axes structurally inflate differences.",
        ),
      },
      {
        question: p(
          "علاقة سعر المنتج بكمية مباعة عبر 200 منتج. الرسم؟",
          "Price vs quantity sold across 200 products. Chart?",
        ),
        options: [
          p("Pie دائرة", "Pie"),
          p("أعمدة فئات", "Category columns"),
          p("Scatter نقاط مبعثرة", "Scatter plot"),
          p("خط زمني", "Time line"),
        ],
        answer: 2,
        explanation: p(
          "متغيران عدديين يعني نقاط علاقة.",
          "Two numeric variables mean scatter.",
        ),
      },
      {
        question: p(
          "خط اتجاه ممتد لشهر قادم في عرض مجلس إدارة كتنبؤ مؤكد. المشكلة؟",
          "A trendline extended to next month in a board deck as certain forecast. Problem?",
        ),
        options: [
          p(
            "الخط مستقيم أكثر من اللازم جماليًا",
            "Line too straight aesthetically",
          ),
          p("الألوان باهتة", "Colours are pale"),
          p("لا مشكلة", "No problem"),
          p(
            "ميل ماضٍ لا نموذج تنبؤ بحدود ثقة",
            "Past slope is not a forecast model with confidence bounds",
          ),
        ],
        answer: 3,
        explanation: p(
          "التمديد ادعاء يحتاج نموذجًا لا خطًا واثقًا.",
          "Extension is a claim needing a model, not a confident line.",
        ),
      },
      {
        question: p(
          "حصة 12 قناة متقاربة الحصص في تقرير. الأصدق؟",
          "Share of 12 similar channels in a report. Honestest?",
        ),
        options: [
          p("أشرطة مرتبة أو مكدس 100%", "Sorted bars or 100% stacked"),
          p("دائرة 12 شريحة", "12-slice pie"),
          p("رسم ثلاثي الأبعاد", "3D chart"),
          p("خط بلا نقاط", "Line without markers"),
        ],
        answer: 0,
        explanation: p(
          "زوايا متقاربة لا تقارن؛ أطوال مرتبة تقارن.",
          "Similar angles do not compare; sorted lengths do.",
        ),
      },
    ],
  }),
];
