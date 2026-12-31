import {
  lesson,
  type Pair,
} from "@/data/courses/excel-data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const excelUnit3Part1Lessons: CourseLesson[] = [
  lesson({
    slug: "excel-power-query-import-clean",
    title: p(
      "Power Query: استيراد وتنظيف قابل للتكرار (Repeatable Cleaning)",
      "Power Query: import and repeatable cleaning",
    ),
    summary: p(
      "بدل تنظيف يدوي كل شهر: استورد CSV أو مجلد ملفات، وسجّل خطوات تنظيف تُعاد بضغطة Refresh — أنواع ومسافات وتكرار وأعمدة مشتقة موثقة.",
      "Instead of manual cleaning every month: import CSV or a folder of files and record cleaning steps replayed with one Refresh—types, spaces, duplicates, documented derived columns.",
    ),
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query",
    prerequisites: [
      p(
        "جداول ومحاور من الوحدة الثانية؛ Excel سطح مكتب لهذا الدرس.",
        "Tables and pivots from unit 2; desktop Excel for this lesson.",
      ),
    ],
    objectives: [
      p(
        "استيراد CSV وملف Excel ومجلد ملفات عبر Data > Get Data.",
        "Import CSV, Excel file, and folder via Data > Get Data.",
      ),
      p(
        "قراءة محرر Power Query وخطواته المسجلة Applied Steps.",
        "Read the Power Query Editor and its recorded Applied Steps.",
      ),
      p(
        "تنظيف أنواع ومسافات وحالة أحرف وصفوف فارغة بخطوات.",
        "Clean types, spaces, case, and blank rows with steps.",
      ),
      p(
        "إضافة عمود مشتق بصيغة M بسيطة أو عمود شرطي.",
        "Add a derived column with simple M or a conditional column.",
      ),
      p(
        "تحميل النتيجة جدولًا أو اتصالًا فقط وتحديثها Refresh.",
        "Load results as a table or connection-only and Refresh them.",
      ),
    ],
    explanation: [
      p(
        "Power Query محرك استيراد وتنظيف داخل Excel سطح المكتب (Data > Get Data)؛ غير متاح كاملًا في Excel للويب، ولا يوجد في LibreOffice Calc ولا Google Sheets بهذا الشكل — بدائلهما تنظيف يدوي أو سكربتات. قوته: كل خطوة تنظيف تُسجل في Applied Steps وتُعاد تلقائيًا على بيانات الشهر القادم بضغطة Refresh All.",
        "Power Query is the import-and-clean engine in desktop Excel (Data > Get Data); not fully available in Excel for the web, and absent in this form from LibreOffice Calc and Google Sheets—their alternatives are manual cleaning or scripts. Its power: every cleaning step is recorded in Applied Steps and replayed on next month's data with one Refresh All.",
      ),
      p(
        "داخل المحرر: معاينة بيانات، شريط تحويلات (Transform) لأنواع واستبدال وتقسيم أعمدة، وAdd Column لأعمدة مشتقة وشرطية. لغة الخطوات اسمها M وتظهر في شريط الصيغة؛ لا تحتاج كتابتها يدويًا للبدء لكن قراءتها توثق عملك. خطوة خاطئة تُحذف من القائمة فيعود كل شيء قبلها.",
        "Inside the editor: data preview, Transform ribbon for types/replace/split columns, Add Column for derived and conditional columns. The step language is M, visible in the formula bar; you need not write it to start, but reading it documents your work. A wrong step is deleted from the list and everything reverts before it.",
      ),
      p(
        "التحميل (Close & Load): إلى جدول في ورقة للفحص، أو Connection Only لتغذية محور أو نموذج بيانات دون نسخ ضخمة في الورقة. ملفات شهرية في مجلد واحد تُدمج تلقائيًا بـ From Folder إن تشابهت بنيتها، فيصبح تقرير الشهر الجديد إسقاط ملف وتحديثًا.",
        "Loading (Close & Load): to a worksheet table for inspection, or Connection Only to feed a pivot or data model without huge sheet copies. Monthly files in one folder combine automatically via From Folder if structures match, making next month's report a file drop and a refresh.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — استيراد CSV وتنظيفه",
          "Start here: an easy example first — import and clean a CSV",
        ),
        paragraphs: [
          p(
            "ملف orders.csv فيه أعمدة OrderId وCity وRevenue ومدن بمسافات وحالات مختلطة. (1) من Data اختر Get Data > From File > From Text/CSV واختر الملف فتفتح معاينة. (2) اضغط Transform Data ليدخل المحرر. (3) حدّد عمود City ثم Transform > Format > Trim ثم Capitalize Each Word. (4) تأكد أن Revenue نوعه Decimal Number من أيقونة العمود. (5) Home > Close & Load فينزل جدول نظيف.",
            "orders.csv has OrderId, City, Revenue with messy city spacing and case. (1) Data > Get Data > From File > From Text/CSV, pick the file; preview opens. (2) Transform Data enters the editor. (3) Select City, Transform > Format > Trim, then Capitalize Each Word. (4) Verify Revenue type is Decimal Number from its column icon. (5) Home > Close & Load drops a clean table.",
          ),
          p(
            "استبدل الملف بنسخة شهر جديد بنفس الاسم والبنية واضغط Data > Refresh All فتتكرر الخطوات كلها على الجديد. هذا هو الفرق بين تنظيف مرة ونظام تنظيف.",
            "Replace the file with next month's same-named, same-structured version and press Data > Refresh All; all steps replay on the new data. That is the difference between cleaning once and a cleaning system.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Data > Get Data > From Text/CSV > Transform Data\nCity: Trim + Capitalize Each Word\nRevenue type: Decimal Number\nClose & Load -> clean table; Refresh All replays",
          explanation: p(
            "خطوات مسجلة تنظف كل نسخة جديدة تلقائيًا.",
            "Recorded steps clean every new version automatically.",
          ),
          expectedOutput: "Clean table loaded; refresh replays steps",
        },
        table: {
          title: p("قرار: مصدر استيراد؟", "Decision: which import source?"),
          headers: [
            p("المصدر", "Source"),
            p("المسار", "Path"),
            p("تنبيه", "Caution"),
          ],
          rows: [
            [
              p("ملف CSV واحد", "One CSV file"),
              p("From Text/CSV", "فحص فاصل وترميز عربي"),
            ],
            [
              p("ملفات شهرية متشابهة", "Similar monthly files"),
              p("From Folder", "بنية موحدة شرط الدمج"),
            ],
            [
              p("جدول في المصنف نفسه", "Table in this workbook"),
              p("From Table/Range", "لا تنسخ البيانات يدويًا"),
            ],
            [
              p("قاعدة بيانات أو ويب", "Database or web"),
              p("From Database/Web", "صلاحيات واعتماديات اتصال"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: سمِّ الاستعلام والخطوات",
            "Tip: name queries and steps",
          ),
          body: p(
            "استعلام اسمه Orders_Clean وخطوات موصوفة يقرأها غيرك؛ Query1 وخطوات غامضة دين صيانة.",
            "A query named Orders_Clean with described steps is readable by others; Query1 with opaque steps is maintenance debt.",
          ),
        },
      },
      {
        title: p(
          "عمود شرطي وإزالة تكرار وأخطاء أنواع",
          "Conditional column, deduplication, and type errors",
        ),
        paragraphs: [
          p(
            "عمود تصنيف داخل الاستعلام: Add Column > Conditional Column: إن Revenue أكبر من أو يساوي 5000 فـ VIP وإلا Regular، فيولد التصنيف مع كل تحديث. إزالة تكرار: حدّد أعمدة المفتاح ثم Home > Remove Rows > Remove Duplicates. صفوف فارغة: Remove Blank Rows.",
            "Classification inside the query: Add Column > Conditional Column: if Revenue >= 5000 then VIP else Regular, regenerated each refresh. Deduplication: select key columns, Home > Remove Rows > Remove Duplicates. Blank rows: Remove Blank Rows.",
          ),
          p(
            "أخطاء Error في خلايا بعد تغيير نوع تعني قيمًا لا تناسب النوع: نص في عمود رقمي أو تاريخ فاسد. لا تحذفها صامتًا؛ افحصها بـ Keep Errors لعرضها وحدها وقرر إصلاح مصدر أو استبدال موثق. خطوة Replace Errors بلا فحص تخفي فساد مصدر يتفاقم.",
            "Error cells after a type change mean values not fitting the type: text in a numeric column or corrupt dates. Do not silently delete them; inspect via Keep Errors to view them alone and decide source fix or documented replacement. Replace Errors without inspection hides worsening source corruption.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Add Column > Conditional: Revenue >= 5000 -> VIP else Regular\nRemove Duplicates on key columns\nKeep Errors to inspect type failures",
          explanation: p(
            "تصنيف وتكرار وأخطاء تعالج داخل خطوات مسجلة.",
            "Classification, duplicates, and errors handled in recorded steps.",
          ),
          expectedOutput:
            "VIP/Regular column; duplicates removed; errors inspected",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: ترميز عربي في CSV",
            "Warning: Arabic encoding in CSV",
          ),
          body: p(
            "نص عربي مشوه عند الاستيراد غالبًا ترميز غير UTF-8؛ اختر الترميز الصحيح في معاينة الاستيراد قبل أي تنظيف.",
            "Garbled Arabic on import is usually non-UTF-8 encoding; choose correct encoding in the import preview before cleaning.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تنظيف يدوي شهري متكرر",
          "Mistake: repeated manual monthly cleaning",
        ),
        body: p(
          "عمل يدوي يعاد كل شهر خطأ ينتظر الحدوث؛ خطوات Power Query تعاد بضغطة.",
          "Manual work repeated monthly is an error waiting to happen; Power Query steps replay in one click.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: Replace Errors بلا فحص",
          "Mistake: Replace Errors without inspection",
        ),
        body: p(
          "إخفاء أخطاء أنواع يخفي فساد مصدر متناميًا. افحص ثم عالج موثقًا.",
          "Hiding type errors hides growing source corruption. Inspect, then treat documented.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: مسار ملف مطلق ينكسر عند نقل المجلد",
          "Mistake: absolute file path breaking when folder moves",
        ),
        body: p(
          "استعلام مرتبط بمسار جهازك يفشل عند زميلك؛ وثّق المسار واتفق على موقع مشترك.",
          "A query bound to your machine's path fails for colleagues; document the path and agree a shared location.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: خطوات تنظيف مدينة", "Exercise: city cleaning steps"),
        prompt: p(
          "عمود City فيه « cairo » و«CAIRO» و«Cairo». اذكر خطوات Power Query توحدها لقيمة واحدة.",
          "City column has ' cairo ', 'CAIRO', 'Cairo'. State Power Query steps unifying them to one value.",
        ),
        requirements: [p("Trim ثم حالة موحدة.", "Trim then unified case.")],
        hint: p("Transform > Format.", "Transform > Format."),
        solution: {
          language: "excel",
          code: "Select City > Transform > Format > Trim\nThen Format > Capitalize Each Word (or UPPERCASE)\nAll become Cairo (or CAIRO)",
          explanation: p(
            "مسافة وحالة موحدتان فلا تتفتت المدينة في التجميع.",
            "Unified space and case so the city never fragments in aggregation.",
          ),
        },
      },
      {
        title: p("تمرين: تحميل اتصال فقط", "Exercise: connection-only load"),
        prompt: p(
          "استعلام ضخم يغذي محورًا فقط ولا تحتاج عرضه في ورقة. أي تحميل ولماذا؟",
          "A huge query feeds only a pivot; no sheet display needed. Which load and why?",
        ),
        requirements: [
          p(
            "Connection Only وسبب حجم/أداء.",
            "Connection Only with size/performance reason.",
          ),
        ],
        hint: p(
          "Close & Load To يتيح الخيار.",
          "Close & Load To offers the option.",
        ),
        solution: {
          language: "excel",
          code: "Close & Load To > Only Create Connection\nFeeds pivot/data model without bloating the sheet",
          explanation: p(
            "بيانات في النموذج لا نسخة ضخمة في ورقة.",
            "Data in the model, no huge sheet copy.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "Power Query خطوات تنظيف مسجلة تعاد بـ Refresh.",
        "Power Query records cleaning steps replayed by Refresh.",
      ),
      p(
        "استيراد CSV ومجلد وجدول من Get Data.",
        "Import CSV, folder, and table from Get Data.",
      ),
      p(
        "أنواع ومسافات وتكرار تعالج داخل المحرر موثقة.",
        "Types, spaces, duplicates treated documented in the editor.",
      ),
      p(
        "أخطاء الأنواع تُفحص لا تُخفى.",
        "Type errors are inspected, not hidden.",
      ),
      p(
        "ميزة Excel سطح مكتب؛ لا مكافئ كامل في Calc وSheets.",
        "A desktop Excel feature; no full equivalent in Calc/Sheets.",
      ),
    ],
    glossary: [
      [
        "Power Query",
        "محرك استيراد وتنظيف بخطوات مسجلة.",
        "Import/clean engine with recorded steps.",
      ],
      [
        "Applied Steps",
        "قائمة خطوات التحويل المسجلة.",
        "List of recorded transformation steps.",
      ],
      ["M language", "لغة خطوات Power Query.", "Power Query's step language."],
      [
        "Connection Only",
        "تحميل بلا جدول ورقة لتغذية نموذج.",
        "Load without sheet table, feeding a model.",
      ],
    ],
    code: "Get Data > From Text/CSV > Transform Data\nTrim + Capitalize City; Revenue Decimal\nClose & Load; Refresh All monthly",
    quiz: [
      {
        question: p(
          "تنظيف ملف مبيعات يستغرق ساعتين يدويًا كل شهر بنفس الخطوات. الحل البنيوي؟",
          "Cleaning a sales file takes two manual hours monthly with identical steps. Structural solution?",
        ),
        options: [
          p("توظيف مساعد", "Hire an assistant"),
          p("حذف نصف الأعمدة", "Delete half the columns"),
          p(
            "Power Query بخطوات مسجلة وRefresh",
            "Power Query recorded steps with Refresh",
          ),
          p("تلوين أسرع", "Faster colouring"),
        ],
        answer: 2,
        explanation: p(
          "خطوات مسجلة تعاد على كل نسخة جديدة.",
          "Recorded steps replay on each new version.",
        ),
      },
      {
        question: p(
          "بعد تحويل عمود لنوع رقمي ظهرت Error في 30 خلية. أول إجراء؟",
          "After converting a column to numeric, 30 cells show Error. First action?",
        ),
        options: [
          p("Replace Errors بصفر فورًا", "Replace Errors with zero immediately"),
          p("حذف الاستعلام", "Delete the query"),
          p("تجاهلها", "Ignore them"),
          p(
            "Keep Errors لفحص القيم الفاسدة ومصدرها",
            "Keep Errors to inspect corrupt values and source",
          ),
        ],
        answer: 3,
        explanation: p(
          "فحص قبل معالجة حتى لا يخفى فساد مصدر.",
          "Inspect before treating so source corruption is not hidden.",
        ),
      },
      {
        question: p(
          "زميل فتح ملفك ففشل Refresh لاستعلام CSV. الأرجح؟",
          "A colleague opened your file and CSV query Refresh failed. Likely?",
        ),
        options: [
          p(
            "مسار الملف على جهازك لا عنده",
            "File path exists on your machine, not theirs",
          ),
          p("الاستعلام محذوف", "Query deleted"),
          p("الألوان مختلفة", "Colours differ"),
          p("Excel يحتاج إعادة تشغيل", "Excel needs restart"),
        ],
        answer: 0,
        explanation: p(
          "مسارات مطلقة محلية تكسر المشاركة.",
          "Local absolute paths break sharing.",
        ),
      },
      {
        question: p(
          "نص عربي مشوه عند استيراد CSV. أول فحص؟",
          "Arabic text garbled on CSV import. First check?",
        ),
        options: [
          p("حجم الخط", "Font size"),
          p(
            "ترميز الملف UTF-8 في معاينة الاستيراد",
            "File encoding UTF-8 in import preview",
          ),
          p("اتجاه الورقة", "Sheet direction"),
          p("اسم الملف", "File name"),
        ],
        answer: 1,
        explanation: p(
          "الترميز الخاطئ يشوه العربية قبل أي تنظيف.",
          "Wrong encoding garbles Arabic before any cleaning.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-power-query-merge-append",
    title: p(
      "دمج Power Query: إلحاق (Append) وضم (Merge) وأنواع الربط",
      "Power Query combining: append, merge, and join kinds",
    ),
    summary: p(
      "جمع ملفات أشهر فوق بعضها، وضم أسعار لطلبات بمفتاح كأنه JOIN في SQL: داخلي ويساري وخارجي، مع فحص مفاتيح يتيمة وتكرار يضخّم الصفوف.",
      "Stacking monthly files, and joining prices to orders by key like a SQL JOIN: inner, left, and full outer, checking orphan keys and row-multiplying duplicates.",
    ),
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/power-query/merge-queries-overview",
    prerequisites: [
      p(
        "استيراد وتنظيف Power Query من الدرس السابق.",
        "Power Query import and cleaning from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "إلحاق استعلامات متشابهة البنية فوق بعضها Append.",
        "Append similarly structured queries stacked together.",
      ),
      p(
        "ضم جدولين بمفتاح Merge واختيار نوع ربط واعٍ.",
        "Merge two tables by key choosing a deliberate join kind.",
      ),
      p(
        "التمييز بين Left Outer وInner وFull Outer بنتائج صفوفها.",
        "Distinguish Left Outer, Inner, and Full Outer by row outcomes.",
      ),
      p(
        "فحص مفاتيح يتيمة وتكرار مرجعي يضاعف الصفوف.",
        "Check orphan keys and reference duplicates multiplying rows.",
      ),
      p(
        "توسيع أعمدة مضمومة واختيار ما يلزم فقط.",
        "Expand merged columns choosing only what is needed.",
      ),
    ],
    explanation: [
      p(
        "الإلحاق (Append) يكدّس صفوف جداول متشابهة الأعمدة: مبيعات Jan فوق Feb فوق Mar في جدول واحد طويل. اختلاف أسماء الأعمدة يخلق أعمدة فارغة منفصلة؛ وحّد الأسماء والأنواع قبل الإلحاق. From Folder يلحق ملفات مجلد تلقائيًا عند تشابه البنية.",
        "Append stacks rows of similarly columned tables: Jan sales over Feb over Mar into one long table. Differing column names create separate blank columns; unify names and types before appending. From Folder appends a folder's files automatically when structures match.",
      ),
      p(
        "الضم (Merge) يربط جدولين بمفتاح كـ JOIN: طلبات بلا أسعار تضم جدول منتجات بمفتاح SKU فتأتي الأسعار. نوع الربط قرار معنى: Left Outer يبقي كل الطلبات ويفرّغ سعر المجهول، Inner يبقي المتطابق فقط فيحذف طلبات يتيمة صامتًا، Full Outer يبقي الطرفين كليهما لكشف اليتامى من الجهتين.",
        "Merge joins two tables by key like a JOIN: orders without prices merge a products table on SKU to bring prices. Join kind is a meaning decision: Left Outer keeps all orders blanking unknown prices, Inner keeps matches only silently dropping orphan orders, Full Outer keeps both sides to expose orphans either way.",
      ),
      p(
        "خطر التضاعف: إن تكرر مفتاح SKU في جدول المنتجات المرجعي تضاعف صف الطلب بعدد التكرار فيتضخم الإيراد. افحص تفرّد مفتاح المرجع قبل الضم، وقارن عدد الصفوف قبل الضم وبعده؛ زيادة غير مفسرة تعني تكرارًا مرجعيًا.",
        "Multiplication danger: if SKU repeats in the reference products table, the order row multiplies by the repeats and revenue inflates. Verify reference-key uniqueness before merging, and compare row counts before/after; unexplained growth means reference duplicates.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — ضم أسعار لطلبات",
          "Start here: an easy example first — merge prices into orders",
        ),
        paragraphs: [
          p(
            "طلبات: ELE-1 كمية 120 وELE-2 كمية 80 وELE-9 كمية 10. منتجات: ELE-1 سعر 45 وELE-2 سعر 30 ولا ELE-9. (1) من Home في المحرر Merge Queries واختر الطلبات أولًا والمنتجات ثانيًا. (2) حدّد عمود SKU في الطرفين. (3) اختر Left Outer فيبقى طلب ELE-9 بسعر فارغ معلنًا مشكلة بيانات. (4) وسّع عمود Price فقط. الإيراد المحسوب: 5400 و2400 وفارغ لليتيم.",
            "Orders: ELE-1 qty 120, ELE-2 qty 80, ELE-9 qty 10. Products: ELE-1 price 45, ELE-2 price 30, no ELE-9. (1) Home > Merge Queries, orders first, products second. (2) Select SKU in both. (3) Choose Left Outer; ELE-9 order remains with blank price declaring a data problem. (4) Expand only Price. Computed revenue: 5400, 2400, blank for the orphan.",
          ),
          p(
            "لو اخترت Inner لاختفى طلب ELE-9 وبدا التقرير نظيفًا ناقصًا. اليساري يكشف اليتيم والفراغ صرخة تدقيق لا عيب عرض.",
            "Had you chosen Inner, the ELE-9 order would vanish and the report look cleanly incomplete. Left join exposes the orphan; the blank is an audit shout, not a display flaw.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Merge Orders + Products on SKU, Left Outer\nELE-1 120 x 45 = 5400\nELE-2 80 x 30 = 2400\nELE-9 10 x (blank) = orphan flagged",
          explanation: p(
            "ضم يساري يبقي اليتيم ظاهرًا بسعر فارغ.",
            "Left merge keeps the orphan visible with blank price.",
          ),
          expectedOutput: "5400, 2400, blank orphan",
        },
        table: {
          title: p("قرار: أي نوع ربط؟", "Decision: which join kind?"),
          headers: [
            p("الهدف", "Goal"),
            p("الربط", "Join"),
            p("أثر اليتامى", "Orphan effect"),
          ],
          rows: [
            [
              p("كل الطلبات مع أسعار إن وجدت", "All orders, prices if present"),
              p("Left Outer", "يتيم الطلب يبقى فارغ السعر"),
            ],
            [
              p("متطابق مؤكد فقط", "Confirmed matches only"),
              p("Inner", "اليتامى يختفون صامتًا"),
            ],
            [
              p("تدقيق طرفين", "Audit both sides"),
              p("Full Outer", "يتامى الجهتين ظاهرة"),
            ],
            [
              p("منتجات بلا طلبات", "Products with no orders"),
              p("Right/Anti حسب الاتجاه", "حسب ترتيب الجدولين"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: عدّ الصفوف قبل وبعد",
            "Tip: count rows before and after",
          ),
          body: p(
            "عدد صفوف بعد الضم أكبر من قبله بلا تفسير يعني مفتاح مرجع مكرر يضاعف بياناتك.",
            "Row count growing after merge without explanation means a duplicate reference key multiplying your data.",
          ),
        },
      },
      {
        title: p(
          "إلحاق أشهر وفحص بنية",
          "Appending months and structure checks",
        ),
        paragraphs: [
          p(
            "ثلاثة استعلامات Jan وFeb وMar بنفس الأعمدة: Append Queries as New فيتكدس الكل مع عمود مصدر يميز الشهر إن أضفته قبل الإلحاق. شهر بأعمدة معاد تسميتها يكسر المحاذاة فيظهر عمودان نصف فارغين؛ وحّد الأسماء في كل استعلام قبل الإلحاق وافحص أنواع الأعمدة المتقابلة.",
            "Three queries Jan, Feb, Mar with same columns: Append Queries as New stacks all, with a source column distinguishing month if added before appending. A month with renamed columns breaks alignment into two half-blank columns; unify names in each query before appending and check corresponding column types.",
          ),
          p(
            "بعد الإلحاق جمّع بمحور شهري وقارن إجمالي كل شهر بمصدره الأصلي؛ مطابقة الإجماليات شهادة سلامة إلحاق لا افتراض.",
            "After appending, pivot by month and compare each month's total with its original source; matching totals certify append integrity rather than assuming it.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Append Jan + Feb + Mar (same columns, source column added)\nVerify monthly totals vs originals",
          explanation: p(
            "تكديس أشهر موحدة البنية مع تحقق إجماليات.",
            "Stacking structure-unified months with total verification.",
          ),
          expectedOutput: "One long table; monthly totals verified",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: Inner يحذف صامتًا",
            "Warning: Inner deletes silently",
          ),
          body: p(
            "ربط داخلي في تقرير مبيعات قد يحذف طلبات منتجات جديدة غير مسعرة فيبدو الأداء أفضل كذبًا.",
            "An inner join in a sales report can drop orders of new unpriced products, making performance falsely look better.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: Inner افتراضي بلا تفكير",
          "Mistake: default Inner without thinking",
        ),
        body: p(
          "حذف يتامى صامت ينقص التقرير. يساري يكشف ويدقق.",
          "Silent orphan deletion shrinks the report. Left join exposes and audits.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: مرجع بمفتاح مكرر",
          "Mistake: reference with duplicate key",
        ),
        body: p(
          "تكرار SKU يضاعف صفوف طلبات ويضخم إيرادًا. تفرّد مرجع أولًا.",
          "Duplicate SKU multiplies order rows and inflates revenue. Reference uniqueness first.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: إلحاق أعمدة مختلفة الأسماء",
          "Mistake: appending differently named columns",
        ),
        body: p(
          "أعمدة نصف فارغة وتجميع مفتت. وحّد أسماء وأنواعًا قبل الإلحاق.",
          "Half-blank columns and fragmented aggregation. Unify names/types before appending.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: اختيار ربط تدقيق", "Exercise: choose audit join"),
        prompt: p(
          "تريد كشف طلبات بلا منتج ومنتجات بلا طلبات معًا. أي ربط ولماذا؟",
          "You want orders without products and products without orders together. Which join and why?",
        ),
        requirements: [
          p(
            "Full Outer وتفسير يتامى الطرفين.",
            "Full Outer with both-side orphan explanation.",
          ),
        ],
        hint: p("يبقي الطرفين كليهما.", "Keeps both sides entirely."),
        solution: {
          language: "excel",
          code: "Full Outer join on SKU\nOrphans from both tables appear with blanks opposite",
          explanation: p(
            "تدقيق طرفين يحتاج إبقاء الطرفين.",
            "Two-sided audit needs both sides kept.",
          ),
        },
      },
      {
        title: p("تمرين: تضاعف صفوف", "Exercise: row multiplication"),
        prompt: p(
          "طلبات 100 صف صارت 130 بعد ضم منتجات. التشخيص والفحص؟",
          "Orders 100 rows became 130 after merging products. Diagnosis and check?",
        ),
        requirements: [
          p(
            "مفتاح مرجع مكرر وفحص تفرّد.",
            "Duplicate reference key and uniqueness check.",
          ),
        ],
        hint: p(
          "عدّ تكرار SKU في المرجع.",
          "Count SKU repeats in the reference.",
        ),
        solution: {
          language: "excel",
          code: "Reference SKU duplicates multiply order rows\nCheck: group reference by SKU, count > 1 must be none",
          explanation: p(
            "30 صفًا زائدًا أثر تكرار مرجعي لا طلبات جديدة.",
            "30 extra rows are reference-duplicate effect, not new orders.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "Append يكدّس صفوفًا وMerge يضم أعمدة بمفتاح.",
        "Append stacks rows; Merge joins columns by key.",
      ),
      p(
        "Left Outer يكشف اليتامى وInner يحذفهم صامتًا.",
        "Left Outer exposes orphans; Inner silently deletes them.",
      ),
      p(
        "تفرّد مفتاح المرجع قبل أي ضم.",
        "Reference-key uniqueness before any merge.",
      ),
      p(
        "عدّ الصفوف قبل الضم وبعده دائمًا.",
        "Always count rows before and after merging.",
      ),
      p(
        "وحّد أسماء وأنواعًا قبل الإلحاق.",
        "Unify names and types before appending.",
      ),
    ],
    glossary: [
      [
        "Append",
        "تكديس صفوف جداول متشابهة.",
        "Stacking rows of similar tables.",
      ],
      [
        "Merge",
        "ضم جدولين بمفتاح مشترك.",
        "Joining two tables on a shared key.",
      ],
      [
        "Orphan key",
        "مفتاح بلا مقابل في الطرف الآخر.",
        "Key with no counterpart on the other side.",
      ],
      [
        "Left Outer",
        "إبقاء كل صفوف الجدول الأول.",
        "Keeping all rows of the first table.",
      ],
    ],
    code: "Merge Orders+Products on SKU (Left Outer)\nAppend Jan+Feb+Mar, verify totals",
    quiz: [
      {
        question: p(
          "طلب منتج جديد غير مسعر اختفى من تقرير بعد ضم. نوع الربط الأرجح؟",
          "An unpriced new-product order vanished from a report after merging. Likely join?",
        ),
        options: [
          p("Left Outer", "Left Outer"),
          p("Full Outer", "Full Outer"),
          p("Append", "Append"),
          p("Inner حذف اليتيم صامتًا", "Inner silently dropped the orphan"),
        ],
        answer: 3,
        explanation: p(
          "الداخلي يبقي المتطابق فقط.",
          "Inner keeps matches only.",
        ),
      },
      {
        question: p(
          "صفوف تضاعفت بعد ضم مرجع. أول فحص؟",
          "Rows multiplied after merging a reference. First check?",
        ),
        options: [
          p(
            "تكرار مفتاح في جدول المرجع",
            "Duplicate key in the reference table",
          ),
          p("ألوان الأعمدة", "Column colours"),
          p("اسم الاستعلام", "Query name"),
          p("حجم الملف", "File size"),
        ],
        answer: 0,
        explanation: p(
          "مفتاح مرجع مكرر يضاعف كل صف مطابق.",
          "A duplicate reference key multiplies every matching row.",
        ),
      },
      {
        question: p(
          "إلحاق أشهر أنتج عمودي Revenue نصف فارغين. السبب؟",
          "Appending months produced two half-blank Revenue columns. Cause?",
        ),
        options: [
          p("البيانات كبيرة", "Data too large"),
          p(
            "اختلاف اسم العمود بين الأشهر",
            "Column name differed between months",
          ),
          p("المحور قديم", "Pivot is old"),
          p("التنسيق عملة", "Currency formatting"),
        ],
        answer: 1,
        explanation: p(
          "الإلحاق يحاذي بالأسماء؛ وحّدها أولًا.",
          "Append aligns by names; unify them first.",
        ),
      },
      {
        question: p(
          "تدقيق يتامى طلبات ومنتجات معًا. الربط؟",
          "Auditing order and product orphans together. Join?",
        ),
        options: [
          p("Inner", "Inner"),
          p("Left Outer فقط", "Left Outer only"),
          p("Full Outer", "Full Outer"),
          p("Append", "Append"),
        ],
        answer: 2,
        explanation: p(
          "الكلي الخارجي يبقي يتامى الطرفين.",
          "Full outer keeps both sides' orphans.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-power-pivot-model",
    title: p(
      "Power Pivot ونمذجة البيانات (Data Model): علاقات بين جداول",
      "Power Pivot and the data model: relationships between tables",
    ),
    summary: p(
      "بدل جدول عريض واحد مكرر: نموذج بيانات بجداول طلبات ومنتجات وعملاء تربطها علاقات، فيحسب المحور عبر الجداول بلا بحث ونسخ متكرر.",
      "Instead of one wide repeated table: a data model with orders, products, and customers tables linked by relationships, so pivots calculate across tables without repeated lookups.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/create-a-data-model-in-excel",
    prerequisites: [
      p(
        "ضم Power Query ومحاور من الدروس السابقة.",
        "Power Query merge and pivots from previous lessons.",
      ),
    ],
    objectives: [
      p(
        "إضافة جداول إلى نموذج البيانات Data Model.",
        "Add tables to the Data Model.",
      ),
      p(
        "إنشاء علاقة واحد-لكثير بين مرجع ووقائع بمفتاح.",
        "Create a one-to-many relationship between reference and facts by key.",
      ),
      p(
        "بناء محور من نموذج بحقول من جداول متعددة.",
        "Build a pivot from the model with fields from multiple tables.",
      ),
      p(
        "التمييز بين جدول وقائع (Fact) وجدول أبعاد (Dimension).",
        "Distinguish fact tables from dimension tables.",
      ),
      p(
        "تشخيص علاقة مكسورة بمفاتيح يتيمة أو مكررة.",
        "Diagnose a broken relationship from orphan or duplicate keys.",
      ),
    ],
    explanation: [
      p(
        "Power Pivot امتداد Excel سطح المكتب لنمذجة بيانات أكبر من ورقة: جداول متعددة في نموذج بيانات (Data Model) تربطها علاقات (Relationships) بمفاتيح، ومحور واحد يقرأ حقولها كلها. غير متاح في Excel للويب كاملًا ولا في Calc وSheets بهذا الشكل؛ بديلهما ضم مسطح أو بحث متكرر.",
        "Power Pivot is desktop Excel's extension for modelling data beyond one sheet: multiple tables in a Data Model linked by key relationships, read by one pivot. Not fully available in Excel for the web, nor in Calc/Sheets in this form; their alternative is flat joins or repeated lookups.",
      ),
      p(
        "التصميم النجمي ببساطة: جدول وقائع (Fact) فيه أحداث وقياسات ومفاتيح — طلبات بكمية ومبلغ ومفتاح منتج وعميل — وجداول أبعاد (Dimensions) تصف: منتجات بفئة وسعر، عملاء بمدينة وشريحة. العلاقة واحد-لكثير: منتج واحد في البعد يقابل طلبات كثيرة في الوقائع، ومفتاح البعد فريد إلزامًا.",
        "Star design simply: a fact table holds events, measures, and keys—orders with quantity, amount, product and customer keys—and dimension tables describe: products with category and price, customers with city and segment. Relationship is one-to-many: one product in the dimension matches many orders in facts, and the dimension key must be unique.",
      ),
      p(
        "تفعيل: File > Options > Add-ins وتفعيل Power Pivot إن غاب تبويبه، أو إضافة جدول للنموذج من Power Query بتحميل إلى Data Model، أو من محور بتأشير Add to Data Model. العلاقات تُدار من Data > Relationships أو مخطط Diagram View في نافذة Power Pivot.",
        "Enable: File > Options > Add-ins, enable Power Pivot if its tab is missing; or load a query to the Data Model; or tick Add to Data Model when creating a pivot. Relationships are managed via Data > Relationships or Diagram View in the Power Pivot window.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — طلبات ومنتجات بعلاقة",
          "Start here: an easy example first — orders and products by relationship",
        ),
        paragraphs: [
          p(
            "جدول Orders فيه SKU وQty، وجدول Products فيه SKU وCategory وPrice. (1) أضف الجدولين إلى Data Model. (2) من Data > Relationships أنشئ علاقة Products[SKU] إلى Orders[SKU]. (3) أنشئ PivotTable من نموذج البيانات واسحب Category من Products إلى Rows وQty من Orders إلى Values فيتجمع بيع كل فئة دون أي XLOOKUP في الطلبات.",
            "Orders has SKU and Qty; Products has SKU, Category, Price. (1) Add both tables to the Data Model. (2) Data > Relationships: create Products[SKU] to Orders[SKU]. (3) Create a PivotTable from the data model, drag Category from Products to Rows and Qty from Orders to Values; each category's sales aggregate with no XLOOKUP in orders.",
          ),
          p(
            "غيّر فئة منتج في جدول الأبعاد مرة واحدة فينعكس في كل تحليل؛ في الجدول المسطح كنت ستطارد نسخًا مكررة في آلاف الصفوف.",
            "Change a product's category once in the dimension and every analysis reflects it; in a flat table you would chase repeated copies across thousands of rows.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Add Orders + Products to Data Model\nRelationship: Products[SKU] 1 -> many Orders[SKU]\nPivot: Rows Products[Category], Values Sum Orders[Qty]",
          explanation: p(
            "علاقة واحدة تغني عن بحث منسوخ في كل صف.",
            "One relationship replaces a lookup copied into every row.",
          ),
          expectedOutput: "Category quantities aggregated across tables",
        },
        table: {
          title: p(
            "قرار: نموذج علاقات أم ضم مسطح؟",
            "Decision: relationship model or flat join?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("الاختيار", "Choice"),
            p("السبب", "Reason"),
          ],
          rows: [
            [
              p(
                "أبعاد تتغير وتتكرر كثيرًا",
                "Dimensions change and repeat often",
              ),
              p("نموذج Power Pivot", "Power Pivot model"),
              p("تعديل واحد ينعكس كليًا", "One edit reflects everywhere"),
            ],
            [
              p("ملف يشارك مع Calc/Sheets", "File shared with Calc/Sheets"),
              p("ضم مسطح Power Query", "Flat Power Query merge"),
              p(
                "النموذج لا ينتقل للبدائل",
                "Model does not travel to alternatives",
              ),
            ],
            [
              p("حجم ضخم ملايين صفوف", "Huge volume, millions of rows"),
              p("نموذج بيانات", "Data model"),
              p(
                "ضغط عمودي وأداء محور",
                "Columnar compression, pivot performance",
              ),
            ],
            [
              p("جدول واحد بسيط", "One simple table"),
              p("محور عادي", "Ordinary pivot"),
              p("لا تعقيد بلا حاجة", "No complexity without need"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: مفاتيح نظيفة قبل علاقات",
            "Tip: clean keys before relationships",
          ),
          body: p(
            "مفتاح بعد مكرر أو يتيم في الوقائع يكسر العلاقة أو يخفي صفوفًا؛ افحص التفرّد واليتامى أولًا.",
            "A duplicate dimension key or orphan fact key breaks the relationship or hides rows; check uniqueness and orphans first.",
          ),
        },
      },
      {
        title: p(
          "يتامى وتكرار واتجاه مرشح",
          "Orphans, duplicates, and filter direction",
        ),
        paragraphs: [
          p(
            "طلب بمفتاح SKU غير موجود في المنتجات يظهر في المحور تحت (blank) في الفئة؛ فراغ يصرخ بيتيم لا يختفي. منتج مكرر المفتاح في البعد يمنع إنشاء العلاقة أصلًا لأن جهة الواحد يجب أن تكون فريدة. هذان الفحصان بوابة نموذج سليم.",
            "An order whose SKU is absent from Products appears in the pivot under (blank) category; the blank shouts orphan rather than vanishing. A duplicate product key in the dimension prevents creating the relationship at all because the one side must be unique. These two checks gate a healthy model.",
          ),
          p(
            "اتجاه المرشح (Filter Direction) من البعد إلى الوقائع: اختيار فئة يفلتر طلباتها. علاقات متعددة بين جدولين تحتاج واحدة نشطة وأخرى غير نشطة تُفعَّل بـ DAX لاحقًا؛ لا ترسم شبكة علاقات عشوائية تخلق مسارات غامضة.",
            "Filter direction runs dimension to facts: choosing a category filters its orders. Multiple relationships between two tables need one active and others inactive, activated later via DAX; do not draw a random relationship web creating ambiguous paths.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Orphan SKU in Orders -> pivot Category (blank)\nDuplicate SKU in Products -> relationship refused",
          explanation: p(
            "فراغ يتيم ورفض تكرار علامتا فحص نموذج.",
            "Orphan blank and duplicate refusal are model health signals.",
          ),
          expectedOutput: "(blank) category flags orphans",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: نموذج لا يعمل في البدائل",
            "Warning: model does not work in alternatives",
          ),
          body: p(
            "ملف بنموذج Power Pivot يفتح في Sheets/Calc بلا علاقاته وقياساته؛ شارك نسخة مسطحة أو PDF عند الحاجة.",
            "A Power Pivot model file opens in Sheets/Calc without its relationships and measures; share a flat copy or PDF when needed.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: جدول عريض مكرر بدل نموذج",
          "Mistake: wide repeated table instead of a model",
        ),
        body: p(
          "نسخ فئة وسعر في كل طلب يخلق تناقضًا عند التغيير. أبعاد منفصلة بعلاقة.",
          "Copying category and price into every order creates inconsistency on change. Separate dimensions with relationships.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: مفتاح بعد مكرر", "Mistake: duplicate dimension key"),
        body: p(
          "علاقة واحد-لكثير تنهار إن لم يكن مفتاح البعد فريدًا. نظف قبل الربط.",
          "One-to-many collapses if the dimension key is not unique. Clean before relating.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: تجاهل (blank) في محور نموذج",
          "Mistake: ignoring (blank) in a model pivot",
        ),
        body: p(
          "فراغ فئة يعني يتامى مفاتيح تخفي مبيعات من التصنيف. عالج المصدر.",
          "Blank category means orphan keys hiding sales from classification. Fix the source.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: تصميم نجمي صغير", "Exercise: small star design"),
        prompt: p(
          "صمم جداول نموذج لمبيعات: وقائع وأبعاد منتج وعميل وتاريخ، واذكر مفاتيح العلاقات.",
          "Design model tables for sales: facts plus product, customer, date dimensions; state relationship keys.",
        ),
        requirements: [
          p(
            "وقائع بقياسات ومفاتيح وأبعاد وصفية.",
            "Facts with measures/keys, descriptive dimensions.",
          ),
        ],
        hint: p("طلب سطرًا واحدًا في الوقائع.", "One order line per fact row."),
        solution: {
          language: "excel",
          code: "FactOrders: OrderId, DateKey, ProductKey, CustomerKey, Qty, Amount\nDimProduct: ProductKey, Category, Price\nDimCustomer: CustomerKey, City, Segment\nDimDate: DateKey, Month, Quarter, Year",
          explanation: p(
            "قياسات في الوقائع ووصف في الأبعاد ومفاتيح تربط.",
            "Measures in facts, description in dimensions, keys linking.",
          ),
        },
      },
      {
        title: p("تمرين: تشخيص فراغ", "Exercise: diagnose blank"),
        prompt: p(
          "محور نموذج أظهر فئة (blank) بمبيعات كبيرة. التشخيص والإصلاح؟",
          "A model pivot shows large sales under (blank) category. Diagnosis and fix?",
        ),
        requirements: [
          p(
            "يتامى مفاتيح وإضافة منتجات ناقصة أو تصحيح مفاتيح.",
            "Orphan keys; add missing products or correct keys.",
          ),
        ],
        hint: p(
          "SKU في طلبات بلا مقابل منتجات.",
          "SKUs in orders with no product counterpart.",
        ),
        solution: {
          language: "excel",
          code: "Orphan SKUs in FactOrders missing from DimProduct\nFix source keys or add missing dimension rows, then refresh",
          explanation: p(
            "الفراغ إنذار جودة لا فئة حقيقية.",
            "Blank is a quality alarm, not a real category.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "نموذج بيانات جداول بعلاقات لا جدول عريض مكرر.",
        "Data model: related tables, not one wide repeated table.",
      ),
      p(
        "وقائع قياسات ومفاتيح وأبعاد وصف فريد المفتاح.",
        "Facts hold measures/keys; dimensions describe with unique keys.",
      ),
      p(
        "علاقة واحد-لكثير من بعد إلى وقائع.",
        "One-to-many from dimension to facts.",
      ),
      p(
        "(blank) في محور يعني يتامى مفاتيح.",
        "(blank) in a pivot means orphan keys.",
      ),
      p(
        "Power Pivot سطح مكتب؛ شارك مسطحًا للبدائل.",
        "Power Pivot is desktop; share flat for alternatives.",
      ),
    ],
    glossary: [
      [
        "Data Model",
        "جداول وعلاقات وقياسات داخل المصنف.",
        "Tables, relationships, measures inside the workbook.",
      ],
      [
        "Fact table",
        "جدول أحداث وقياسات ومفاتيح.",
        "Events, measures, and keys table.",
      ],
      [
        "Dimension table",
        "جدول وصف تصنيفي فريد المفتاح.",
        "Descriptive classification table, unique key.",
      ],
      [
        "Relationship",
        "ربط مفتاحي بين جدولين.",
        "Key link between two tables.",
      ],
    ],
    code: "Products[SKU] 1 -> many Orders[SKU]\nPivot Rows: Products[Category], Values: Sum Orders[Qty]",
    quiz: [
      {
        question: p(
          "فئة (blank) كبيرة في محور نموذج. المعنى؟",
          "Large (blank) category in a model pivot. Meaning?",
        ),
        options: [
          p(
            "طلبات بمفاتيح بلا مقابل في جدول المنتجات",
            "Orders with keys missing from products",
          ),
          p("فئة اسمها فارغ شرعية", "A legitimate blank-named category"),
          p("المحور يحتاج ألوانًا", "Pivot needs colours"),
          p("البيانات محذوفة", "Data deleted"),
        ],
        answer: 0,
        explanation: p(
          "يتامى مفاتيح يظهرون فراغًا لا يختفون.",
          "Orphan keys appear as blank, not vanishing.",
        ),
      },
      {
        question: p(
          "إنشاء علاقة رُفض لأن مفتاح المنتج مكرر. القاعدة؟",
          "Relationship creation refused due to duplicate product key. Rule?",
        ),
        options: [
          p("المفاتيح نصية دائمًا", "Keys are always text"),
          p(
            "جهة الواحد في واحد-لكثير يجب أن تكون فريدة",
            "The one side of one-to-many must be unique",
          ),
          p("الجدول كبير", "Table too large"),
          p("التنسيق يمنع", "Formatting blocks"),
        ],
        answer: 1,
        explanation: p(
          "تفرّد مفتاح البعد شرط علاقة سليمة.",
          "Dimension-key uniqueness gates a healthy relationship.",
        ),
      },
      {
        question: p(
          "فئة منتج تغيرت وتريد انعكاسها في كل التقارير. تصميم يخدمك؟",
          "A product category changed; you want it reflected in all reports. Serving design?",
        ),
        options: [
          p(
            "نسخ فئة في كل طلب وتعديلها صفًا صفًا",
            "Category copied per order, edited row by row",
          ),
          p("صورة تقرير", "Report picture"),
          p(
            "بعد منتجات منفصل بعلاقة يعدل مرة واحدة",
            "Separate product dimension with relationship, edited once",
          ),
          p("فلتر يدوي", "Manual filter"),
        ],
        answer: 2,
        explanation: p(
          "مصدر وصف واحد ينعكس عبر العلاقة.",
          "One description source reflects through the relationship.",
        ),
      },
      {
        question: p(
          "ملف نموذج Power Pivot أُرسل لفريق Google Sheets. التوقع الصادق؟",
          "A Power Pivot model file sent to a Google Sheets team. Honest expectation?",
        ),
        options: [
          p("يعمل كاملًا", "Works fully"),
          p("يتحول تلقائيًا", "Converts automatically"),
          p("يفتح أسرع", "Opens faster"),
          p(
            "العلاقات والقياسات لا تعمل هناك؛ أرسل نسخة مسطحة",
            "Relationships/measures will not work there; send a flat copy",
          ),
        ],
        answer: 3,
        explanation: p(
          "النموذج ميزة Excel سطح مكتب لا تنتقل للبدائل.",
          "The model is a desktop Excel feature not travelling to alternatives.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-dax-measures-intro",
    title: p(
      "مدخل DAX: قياسات (Measures) وأعمدة محسوبة وCALCULATE",
      "DAX intro: measures, calculated columns, and CALCULATE",
    ),
    summary: p(
      "لغة نموذج البيانات: قياس إجمالي إيراد وهامش ونمو سنوي يحسب في سياق فلترة المحور، وفرق القياس عن العمود المحسوب، وCALCULATE لتعديل السياق.",
      "The data-model language: total revenue, margin, and year growth measures computing in pivot filter context, measure vs calculated column, and CALCULATE to modify context.",
    ),
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/dax-overview",
    prerequisites: [
      p(
        "نموذج Power Pivot وعلاقات من الدرس السابق.",
        "Power Pivot model and relationships from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "إنشاء قياس Measure بـ SUM وDIVIDE آمن القسمة.",
        "Create a measure with SUM and safe DIVIDE.",
      ),
      p(
        "التمييز بين قياس يحسب عند العرض وعمود محسوب يخزن لكل صف.",
        "Distinguish a measure computing at display vs a calculated column stored per row.",
      ),
      p(
        "استخدام CALCULATE مع مرشح لتعديل سياق الحساب.",
        "Use CALCULATE with a filter to modify calculation context.",
      ),
      p(
        "حساب هامش وحصة ونمو بقياسات متراكبة على قياسات.",
        "Compute margin, share, and growth with measures built on measures.",
      ),
      p(
        "تنسيق قياس وتسميته وتوثيقه في مجلد عرض.",
        "Format, name, and document a measure in a display folder.",
      ),
    ],
    explanation: [
      p(
        "DAX لغة صيغ نموذج البيانات في Power Pivot وPower BI. القياس (Measure) صيغة تحسب لحظة عرضها في محور بحسب فلاتر الصف والعمود والمقطّع — سياق المرشح (Filter Context). قياس Total Revenue واحد يعطي إجماليًا عامًا وحصة منطقة ومبيعات شهر بحسب موضعه، بلا نسخ صيغ.",
        "DAX is the data-model formula language in Power Pivot and Power BI. A measure computes at display time in a pivot according to row/column/slicer filters—the filter context. One Total Revenue measure gives grand total, region share, and monthly sales by its placement, with no copied formulas.",
      ),
      p(
        "العمود المحسوب (Calculated Column) يحسب لكل صف ويخزن في الجدول: مناسب لتصنيف صف أو مفتاح، ومكلف حجمًا لقياس تجميعي. القياس للتجميع والعمود لوصف الصف. الخلط بينهما أشهر خطأ DAX مبتدئ: متوسط عمود هامش مخزن ليس هامشًا إجماليًا.",
        "A calculated column computes per row and stores in the table: fit for row classification or keys, costly for aggregate measures. Measures aggregate; columns describe rows. Confusing them is the classic beginner DAX error: averaging a stored margin column is not total margin.",
      ),
      p(
        "CALCULATE(قياس، مرشح) تعدل سياق المرشح: إيراد الشمال فقط مهما كان موضع الخلية، أو إيراد سنة سابقة للمقارنة. DIVIDE(بسط، مقام، بديل) قسمة آمنة تعيد بديلًا بدل خطأ عند صفر. ابنِ قياسات أساسية ثم قياسات فوقها: هامش = DIVIDE([Total Revenue]-[Total Cost],[Total Revenue]).",
        "CALCULATE(measure, filter) modifies filter context: North-only revenue regardless of cell placement, or prior-year revenue for comparison. DIVIDE(numerator, denominator, alternate) is safe division returning an alternate instead of error on zero. Build base measures, then measures on measures: Margin = DIVIDE([Total Revenue]-[Total Cost],[Total Revenue]).",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — قياس إيراد وهامش",
          "Start here: an easy example first — revenue and margin measures",
        ),
        paragraphs: [
          p(
            "في نموذجنا FactOrders فيه Amount وCost. (1) من Power Pivot اختر New Measure وسمّه Total Revenue وصيغته =SUM(FactOrders[Amount]). (2) قياس Total Cost مماثل. (3) قياس Margin % صيغته =DIVIDE([Total Revenue]-[Total Cost],[Total Revenue]) ونسّقه نسبة. ضع القياسات في محور بمنطقة: الشمال إيراده 9000 وتكلفته 6000 فهامشه 33.33%، والجنوب 4200 وتكلفة 3000 فهامشه 28.57%، والإجمالي 13200 وتكلفة 9000 فهامشه 31.82% لا متوسط الهامشين.",
            "Our model FactOrders has Amount and Cost. (1) Power Pivot > New Measure, name Total Revenue, formula =SUM(FactOrders[Amount]). (2) Total Cost likewise. (3) Margin % =DIVIDE([Total Revenue]-[Total Cost],[Total Revenue]), formatted percent. Place in a region pivot: North revenue 9000 cost 6000 margin 33.33%, South 4200 cost 3000 margin 28.57%, grand total 13200 cost 9000 margin 31.82%—not the average of the two margins.",
          ),
          p(
            "لاحظ سحر السياق: صيغة هامش واحدة أعطت ثلاث قيم صحيحة لثلاثة سياقات فلترة، والإجمالي مرجح تلقائيًا لأنه يقسم مجاميع لا يتوسط نسبًا.",
            "Notice context magic: one margin formula gave three correct values for three filter contexts, and the total is automatically weighted because it divides sums, not averages ratios.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Total Revenue =SUM(FactOrders[Amount])\nTotal Cost =SUM(FactOrders[Cost])\nMargin % =DIVIDE([Total Revenue]-[Total Cost],[Total Revenue])\nNorth 33.33% | South 28.57% | Total 31.82%",
          explanation: p(
            "قياسات متراكبة وهامش مرجح بسياق فلترة.",
            "Layered measures and weighted margin by filter context.",
          ),
          expectedOutput: "North 33.33%, South 28.57%, Total 31.82%",
        },
        table: {
          title: p(
            "قرار: قياس أم عمود محسوب؟",
            "Decision: measure or calculated column?",
          ),
          headers: [
            p("الحاجة", "Need"),
            p("الأداة", "Tool"),
            p("السبب", "Reason"),
          ],
          rows: [
            [
              p("تجميع يعرض في محور", "Aggregation shown in pivot"),
              p("Measure", "يحسب بسياق فلترة"),
            ],
            [
              p("تصنيف كل صف", "Classify each row"),
              p("Calculated Column", "وصف صف مخزن"),
            ],
            [
              p("مفتاح ربط مشتق", "Derived join key"),
              p(
                "Calculated Column أو Power Query",
                "يفضل Power Query قبل النموذج",
              ),
            ],
            [
              p("نسبة إجمالية صحيحة", "Correct overall ratio"),
              p("Measure بـ DIVIDE مجاميع", "Measure DIVIDE of sums"),
              p("لا متوسط نسب صفوف", "Not average of row ratios"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: DIVIDE بدل شرطة القسمة",
            "Tip: DIVIDE instead of slash",
          ),
          body: p(
            "DIVIDE ببديل يمنع أخطاء قسمة صفر في قياسات تعرض على شرائح فارغة.",
            "DIVIDE with alternate prevents divide-by-zero errors on empty slices.",
          ),
        },
      },
      {
        title: p("CALCULATE لحصة ونمو", "CALCULATE for share and growth"),
        paragraphs: [
          p(
            "حصة منطقة من الكلي: قياس Revenue All =CALCULATE([Total Revenue],ALL(DimRegion)) يزيل فلتر المنطقة فيعيد 13200 دائمًا، والحصة =DIVIDE([Total Revenue],[Revenue All]) تعطي للشمال 68.18%. ALL هنا تعديل سياق مقصود موثق في اسم القياس.",
            "Region share of total: Revenue All =CALCULATE([Total Revenue],ALL(DimRegion)) removes the region filter always returning 13200; Share =DIVIDE([Total Revenue],[Revenue All]) gives North 68.18%. ALL here is a deliberate context modification documented in the measure name.",
          ),
          p(
            "نمو سنوي بجدول تواريخ سليم وعلاقة تاريخ: قياس سنة سابقة بـ SAMEPERIODLASTYEAR داخل CALCULATE ثم نمو =DIVIDE(الحالي-السابق، السابق). بلا جدول تواريخ متصل (Date Table) تنكسر دوال الذكاء الزمني بصمت أو خطأ؛ جدول تواريخ كامل شرط لا زينة.",
            "Year growth with a proper date table and date relationship: prior-year measure via SAMEPERIODLASTYEAR inside CALCULATE, then growth =DIVIDE(current-prior, prior). Without a contiguous Date Table, time-intelligence functions break silently or error; a complete date table is a condition, not decoration.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Revenue All =CALCULATE([Total Revenue],ALL(DimRegion))\nShare % =DIVIDE([Total Revenue],[Revenue All]) -> North 68.18%",
          explanation: p(
            "CALCULATE مع ALL يزيل فلتر منطقة لحساب حصة.",
            "CALCULATE with ALL removes region filter for share.",
          ),
          expectedOutput: "North share 68.18%",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: DAX بلا جدول تواريخ",
            "Warning: DAX without a date table",
          ),
          body: p(
            "ذكاء زمني على عمود تواريخ طلبات متقطع يعطي نتائج ناقصة؛ جدول تواريخ متصل معلّم كجدول تواريخ شرط.",
            "Time intelligence on a gappy order-date column gives incomplete results; a contiguous marked date table is required.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: متوسط عمود هامش", "Mistake: averaging a margin column"),
        body: p(
          "متوسط نسب صفوف بلا ترجيح يكذب إجماليًا. هامش قياس يقسم مجاميع.",
          "Unweighted row-ratio average lies overall. Margin measure divides sums.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: عمود محسوب لقياس تجميعي",
          "Mistake: calculated column for aggregate measure",
        ),
        body: p(
          "تخزين لكل صف حجمًا وبطئًا وسياقًا خاطئًا. التجميع قياس.",
          "Per-row storage bloats, slows, and mis-contexts. Aggregation is a measure.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: ALL بلا توثيق", "Mistake: undocumented ALL"),
        body: p(
          "إزالة فلاتر صامتة في قياس تجعل أرقامًا تتجاهل مقطّعات القارئ. سمِّ ووثّق.",
          "Silent filter removal makes numbers ignore reader slicers. Name and document.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: قياس متوسط طلب", "Exercise: average order measure"),
        prompt: p(
          "اكتب قياسات إيراد وعدد طلبات ومتوسط قيمة طلب بـ DIVIDE، واحسبها لإيراد 13200 و240 طلبًا.",
          "Write revenue, order count, and average order value measures with DIVIDE; evaluate at revenue 13200, 240 orders.",
        ),
        requirements: [
          p("قياسات متراكبة وقسمة آمنة.", "Layered measures, safe division."),
        ],
        hint: p(
          "COUNTROWS لعدد صفوف الوقائع.",
          "COUNTROWS for fact row count.",
        ),
        solution: {
          language: "excel",
          code: "Total Revenue =SUM(FactOrders[Amount])\nOrder Count =COUNTROWS(FactOrders)\nAOV =DIVIDE([Total Revenue],[Order Count]) -> 55",
          explanation: p(
            "13200 على 240 يساوي 55 متوسط طلب.",
            "13200 over 240 equals 55 average order.",
          ),
        },
      },
      {
        title: p("تمرين: قياس أم عمود", "Exercise: measure or column"),
        prompt: p(
          "صنف: تصنيف VIP لكل عميل، هامش إجمالي منطقة، مفتاح شهر لكل طلب. قياس أم عمود محسوب؟",
          "Classify: VIP label per customer, region total margin, month key per order. Measure or calculated column?",
        ),
        requirements: [
          p("تبرير سياق أو صف لكل.", "Context or row justification each."),
        ],
        hint: p(
          "وصف صف مقابل تجميع عرض.",
          "Row description vs display aggregation.",
        ),
        solution: {
          language: "excel",
          code: "VIP label: calculated column (row description)\nRegion margin: measure (filter-context aggregation)\nMonth key: column, preferably in Power Query",
          explanation: p(
            "الصف للعمود والتجميع للقياس.",
            "Rows to columns, aggregation to measures.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "قياس يحسب بسياق فلترة العرض.",
        "A measure computes in display filter context.",
      ),
      p(
        "عمود محسوب وصف صف وقياس تجميع.",
        "Calculated column describes rows; measure aggregates.",
      ),
      p(
        "هامش صحيح يقسم مجاميع لا يتوسط نسبًا.",
        "Correct margin divides sums, not averages ratios.",
      ),
      p(
        "CALCULATE تعدل سياقًا وALL تزيل فلترًا موثقًا.",
        "CALCULATE modifies context; ALL removes a documented filter.",
      ),
      p(
        "ذكاء زمني يشترط جدول تواريخ متصلًا.",
        "Time intelligence requires a contiguous date table.",
      ),
    ],
    glossary: [
      [
        "Measure",
        "صيغة DAX تجميعية بسياق فلترة.",
        "DAX aggregate formula in filter context.",
      ],
      [
        "Filter Context",
        "فلاتر موضع عرض القياس الحالية.",
        "Current filters where a measure displays.",
      ],
      [
        "CALCULATE",
        "تعديل سياق مرشح قياس.",
        "Modifying a measure's filter context.",
      ],
      [
        "DIVIDE",
        "قسمة آمنة ببديل عند صفر.",
        "Safe division with zero alternate.",
      ],
    ],
    code: "Margin % =DIVIDE([Total Revenue]-[Total Cost],[Total Revenue])\nShare % =DIVIDE([Total Revenue],CALCULATE([Total Revenue],ALL(DimRegion)))",
    quiz: [
      {
        question: p(
          "هامش إجمالي من قياس 31.82% ومتوسط هامشي منطقتين 30.95%. الصحيح للإجمالي؟",
          "Total margin measure 31.82%, average of two region margins 30.95%. Correct for grand total?",
        ),
        options: [
          p("30.95% متوسط النسب", "30.95% average of ratios"),
          p("31.82% لأنه يقسم مجاميع مرجحة", "31.82% dividing weighted sums"),
          p("كلاهما خطأ", "Both wrong"),
          p("الأكبر دائمًا", "Always the larger"),
        ],
        answer: 1,
        explanation: p(
          "إجمالي مرجح بحجم كل منطقة لا متوسط نسب.",
          "Grand total weights by region size, not ratio average.",
        ),
      },
      {
        question: p(
          "قياس حصة يستخدم ALL(DimRegion) فلا يستجيب لمقطّع منطقة. هذا؟",
          "A share measure uses ALL(DimRegion) and ignores the region slicer. This is?",
        ),
        options: [
          p("عطل DAX", "DAX malfunction"),
          p("المقطّع مكسور", "Broken slicer"),
          p(
            "مقصود لحساب مقام كلي إن وُثّق وسمّي",
            "Intentional for a total denominator if documented/named",
          ),
          p("العلاقة مقطوعة", "Relationship cut"),
        ],
        answer: 2,
        explanation: p(
          "ALL تزيل فلترًا عمدًا لمقام الحصة.",
          "ALL deliberately removes a filter for share denominator.",
        ),
      },
      {
        question: p(
          "تصنيف VIP لكل صف عميل يبنى؟",
          "VIP label per customer row is built as?",
        ),
        options: [
          p("قياس تجميعي", "Aggregate measure"),
          p("مقطّع", "Slicer"),
          p("رسم", "Chart"),
          p("عمود محسوب أو Power Query", "Calculated column or Power Query"),
        ],
        answer: 3,
        explanation: p(
          "وصف صف مكانه عمود لا قياس عرض.",
          "Row description belongs in a column, not display measure.",
        ),
      },
      {
        question: p(
          "نمو سنوي DAX أعطى فراغات رغم وجود مبيعات سابقة. أول فحص؟",
          "DAX year growth returned blanks despite prior sales. First check?",
        ),
        options: [
          p(
            "جدول تواريخ متصل معلّم وعلاقته بالوقائع",
            "Contiguous marked date table and its fact relationship",
          ),
          p("ألوان المحور", "Pivot colours"),
          p("اسم القياس", "Measure name"),
          p("حجم الخط", "Font size"),
        ],
        answer: 0,
        explanation: p(
          "ذكاء زمني يشترط جدول تواريخ سليمًا.",
          "Time intelligence requires a proper date table.",
        ),
      },
    ],
  }),
];
