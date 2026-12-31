import {
  lesson,
  type Pair,
} from "@/data/courses/excel-data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const excelUnit1Part2Lessons: CourseLesson[] = [
  lesson({
    slug: "excel-text-functions",
    title: p(
      "دوال النص (Text Functions): تنظيف الأسماء والرموز بـ TRIM وLEFT وTEXTJOIN",
      "Text functions: cleaning names and codes with TRIM, LEFT, and TEXTJOIN",
    ),
    summary: p(
      "بيانات حقيقية تأتي فوضوية: مسافات زائدة وحالات أحرف مختلطة ورموز ملتصقة. ننظفها بدوال نص دقيقة ونبني مفاتيح ومسميات موحدة.",
      "Real data arrives messy: extra spaces, mixed case, glued codes. We clean it with precise text functions and build unified keys and labels.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/Excel/functions/text-function",
    prerequisites: [
      p(
        "IF والتصنيف من الدرس السابق.",
        "IF and classification from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "تنظيف مسافات وحالة أحرف بـ TRIM وUPPER وLOWER وPROPER.",
        "Clean spaces and case with TRIM, UPPER, LOWER, PROPER.",
      ),
      p(
        "استخراج أجزاء بـ LEFT وRIGHT وMID وFIND وLEN.",
        "Extract parts with LEFT, RIGHT, MID, FIND, LEN.",
      ),
      p(
        "دمج نصوص بـ & وTEXTJOIN وCONCAT.",
        "Combine text with &, TEXTJOIN, CONCAT.",
      ),
      p(
        "استبدال أنماط بـ SUBSTITUTE وتنسيق أرقام كنص بـ TEXT.",
        "Replace patterns with SUBSTITUTE and format numbers as text with TEXT.",
      ),
      p(
        "بناء مفتاح موحد (Key) يصلح للبحث والدمج لاحقًا.",
        "Build a unified key fit for later lookup and merging.",
      ),
    ],
    explanation: [
      p(
        "TRIM تزيل المسافات الطرفية وتختصر الداخلية المتعددة لواحدة؛ «  Ahmed   Ali » تصبح «Ahmed Ali». UPPER وLOWER توحدان الحالة للمقارنة، وPROPER تجعل أول كل كلمة كبيرًا. المقارنة في Excel غير حساسة للحالة غالبًا، لكن المفاتيح الموحدة تمنع ازدواج «Cairo» و«cairo » عند التجميع في أدوات أخرى.",
        "TRIM removes edge spaces and collapses inner multiples to one; '  Ahmed   Ali ' becomes 'Ahmed Ali'. UPPER/LOWER unify case for comparison; PROPER capitalises each word. Excel comparisons are mostly case-insensitive, but unified keys prevent 'Cairo' and 'cairo ' splitting in other tools.",
      ),
      p(
        "الاستخراج: LEFT(نص، عدد) من اليسار، RIGHT من اليمين، MID(نص، بداية، عدد) من الوسط، LEN للطول، FIND(بحث، نص) لموضع حرف. رمز SKU مثل ELE-1042: الفئة LEFT(A2,3) تساوي ELE، والرقم MID(A2,5,4) يساوي 1042 كنص؛ حوّله بـ VALUE إن أردته رقمًا.",
        "Extraction: LEFT(text,n) from the left, RIGHT from the right, MID(text,start,n) from the middle, LEN length, FIND(needle,text) position. SKU ELE-1042: category LEFT(A2,3) is ELE, number MID(A2,5,4) is 1042 as text; wrap VALUE if you need a number.",
      ),
      p(
        'الدمج: & تلصق مباشرة، TEXTJOIN(فاصل، تجاهل الفارغ، نطاق) تدمج قائمة بفاصل نظيف. TEXT(قيمة، تنسيق) تحوّل رقمًا لنص منسق مثل TEXT(D2,"#,##0") أو تاريخ TEXT(A2,"yyyy-mm"). SUBSTITUTE تستبدل كل ظهور لنمط؛ احذر أنها تستبدل داخل الكلمات أيضًا.',
        'Combining: & concatenates directly; TEXTJOIN(delimiter, ignore_empty, range) joins a list cleanly. TEXT(value, format) turns a number into formatted text like TEXT(D2,"#,##0") or a date TEXT(A2,"yyyy-mm"). SUBSTITUTE replaces every occurrence of a pattern—beware it also replaces inside words.',
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — تنظيف اسم",
          "Start here: an easy example first — clean a name",
        ),
        paragraphs: [
          p(
            "في A2 الاسم الخام «  ahmed   ali ». (1) TRIM(A2) تعطي «ahmed ali» بمسافة واحدة. (2) PROPER حولها تعطي «Ahmed Ali». الصيغة الكاملة =PROPER(TRIM(A2)). غيّر الاسم الخام وراقب النظيف يتحدث؛ الأصل يبقى كما هو في عموده ونحن نبني عمودًا نظيفًا بجانبه لا ندمر المصدر.",
            "A2 holds the raw name '  ahmed   ali '. (1) TRIM(A2) gives 'ahmed ali' with one space. (2) PROPER around it gives 'Ahmed Ali'. Full formula =PROPER(TRIM(A2)). Change the raw name and watch the clean one update; the source stays untouched and we build a clean column beside it, never destroying the original.",
          ),
          p(
            "قاعدة تنظيف ذهبية: لا تعدّل البيانات الخام أبدًا؛ أضف أعمدة مشتقة بصيغ موثقة. هكذا تستطيع إعادة التنظيف وتدقيقه ومقارنة قبل وبعد.",
            "Golden cleaning rule: never edit raw data; add derived columns with documented formulas. Then cleaning is repeatable, auditable, and comparable before/after.",
          ),
        ],
        code: {
          language: "excel",
          snippet: 'A2: "  ahmed   ali "\nB2: =PROPER(TRIM(A2))  -> Ahmed Ali',
          explanation: p(
            "TRIM تنظف المسافات وPROPER توحد حالة الأحرف.",
            "TRIM cleans spaces; PROPER unifies capitalisation.",
          ),
          expectedOutput: "B2 displays Ahmed Ali",
        },
        table: {
          title: p("قرار: أي دالة نص؟", "Decision: which text function?"),
          headers: [
            p("المشكلة", "Problem"),
            p("الدالة", "Function"),
            p("مثال", "Example"),
          ],
          rows: [
            [p("مسافات زائدة", "Extra spaces"), p("TRIM", "« a  b » ← «a b»")],
            [
              p("حالة أحرف مختلطة", "Mixed case"),
              p("UPPER/LOWER/PROPER", "مفتاح موحد"),
            ],
            [
              p("جزء من رمز", "Part of a code"),
              p("LEFT/RIGHT/MID+FIND", "فئة SKU"),
            ],
            [
              p("دمج قائمة بفاصل", "Join a list with delimiter"),
              p("TEXTJOIN", "أسماء بفواصل"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: مفتاح موحد قبل البحث",
            "Tip: unified key before lookup",
          ),
          body: p(
            "=UPPER(TRIM(A2)) مفتاح مقارنة يقضي على فشل بحث سببه مسافة خفية.",
            "=UPPER(TRIM(A2)) is a comparison key that kills lookup failures caused by a hidden space.",
          ),
        },
      },
      {
        title: p(
          "تفكيك رمز وبناء مسمى تقرير",
          "Split a code and build a report label",
        ),
        paragraphs: [
          p(
            'رمز طلب ORD-2026-1042: السنة MID(A2,5,4) تساوي 2026، والتسلسل RIGHT(A2,4) يساوي 1042. إن تغير طول البادئة استخدم FIND("-",A2) لتحديد موضع الشرطة بدل عدّ ثابت هش.',
            'Order code ORD-2026-1042: year MID(A2,5,4) is 2026, sequence RIGHT(A2,4) is 1042. If prefix length varies, use FIND("-",A2) to locate the dash instead of fragile fixed counting.',
          ),
          p(
            'مسمى تقرير: ="Revenue: "&TEXT(11400,"#,##0") يعطي «Revenue: 11,400». ودمج مدن بلا فراغات: =TEXTJOIN(", ",TRUE,B2:B5). هذه المسميات تغذي عناوين اللوحات لاحقًا فتتحدث مع البيانات.',
            'Report label: ="Revenue: "&TEXT(11400,"#,##0") gives \'Revenue: 11,400\'. Join cities skipping blanks: =TEXTJOIN(", ",TRUE,B2:B5). Such labels later feed dashboard titles and update with the data.',
          ),
        ],
        code: {
          language: "excel",
          snippet:
            'A2: ORD-2026-1042\n=MID(A2,5,4)   -> 2026\n=RIGHT(A2,4)   -> 1042\n="Revenue: "&TEXT(11400,"#,##0") -> Revenue: 11,400',
          explanation: p(
            "تفكيك رمز ثابت البنية وبناء مسمى منسق.",
            "Splitting a structured code and building a formatted label.",
          ),
          expectedOutput: "2026, 1042, Revenue: 11,400",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: أرقام مستخرجة تبقى نصًا",
            "Warning: extracted numbers stay text",
          ),
          body: p(
            "MID تعيد نصًا حتى لو بدا رقمًا؛ SUM تتجاهله. غلّف بـ VALUE عند الحاجة لحساب.",
            "MID returns text even when it looks numeric; SUM ignores it. Wrap with VALUE when calculation is needed.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تنظيف الخام في مكانه",
          "Mistake: cleaning raw data in place",
        ),
        body: p(
          "الاستبدال فوق المصدر يمحو الأصل ويمنع التدقيق. أعمدة مشتقة دائمًا.",
          "Overwriting the source erases the original and blocks audit. Always derived columns.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: عدّ مواضع ثابت لبيانات متغيرة الطول",
          "Mistake: fixed positions for variable-length data",
        ),
        body: p(
          "MID بموضع ثابت تنكسر عند أول رمز مختلف الطول؛ استخدم FIND.",
          "Fixed-position MID breaks on the first different-length code; use FIND.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: مسافة خفية تكسر البحث",
          "Mistake: hidden space breaking lookup",
        ),
        body: p(
          "«Cairo » لا تساوي «Cairo» في بحث دقيق؛ وحّد المفاتيح بـ TRIM قبل البحث.",
          "'Cairo ' does not equal 'Cairo' in exact lookup; unify keys with TRIM first.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: فئة منتج", "Exercise: product category"),
        prompt: p(
          "رمز SKU في A2 هو ELE-1042. استخرج الفئة والرقم كقيمة عددية.",
          "SKU in A2 is ELE-1042. Extract the category and the number as a numeric value.",
        ),
        requirements: [
          p(
            "LEFT للفئة وVALUE حول MID للرقم.",
            "LEFT for category, VALUE around MID for number.",
          ),
        ],
        hint: p(
          "الفئة أول 3 أحرف والرقم من الموضع 5.",
          "Category first 3 chars; number from position 5.",
        ),
        solution: {
          language: "excel",
          code: "=LEFT(A2,3)          -> ELE\n=VALUE(MID(A2,5,4))  -> 1042",
          explanation: p(
            "رقم حقيقي قابل للجمع لا نص متنكر.",
            "A real number that sums, not disguised text.",
          ),
        },
      },
      {
        title: p("تمرين: مفتاح مدينة", "Exercise: city key"),
        prompt: p(
          "مدينة خام «  cairo » في A2. ابنِ مفتاحًا موحدًا كبير الأحرف بلا مسافات زائدة.",
          "Raw city '  cairo ' in A2. Build a unified uppercase key without extra spaces.",
        ),
        requirements: [p("TRIM داخل UPPER.", "TRIM inside UPPER.")],
        hint: p("نظّف ثم وحّد الحالة.", "Clean, then unify case."),
        solution: {
          language: "excel",
          code: "=UPPER(TRIM(A2))  -> CAIRO",
          explanation: p(
            "مفتاح ثابت يقارن ويبحث بلا مفاجآت مسافات.",
            "A stable key for comparison and lookup without space surprises.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "لا تلمس الخام؛ ابنِ أعمدة نظيفة بصيغ.",
        "Never touch raw data; build clean formula columns.",
      ),
      p(
        "TRIM وPROPER أول خطوة تنظيف أسماء.",
        "TRIM and PROPER are step one for names.",
      ),
      p(
        "LEFT وMID وFIND تفكك الرموز، وVALUE ترقّمها.",
        "LEFT, MID, FIND split codes; VALUE numerises them.",
      ),
      p(
        "TEXTJOIN وTEXT يبنيان مسميات تقارير حية.",
        "TEXTJOIN and TEXT build live report labels.",
      ),
      p(
        "وحّد المفاتيح قبل البحث والدمج.",
        "Unify keys before lookup and merging.",
      ),
    ],
    glossary: [
      [
        "TRIM",
        "إزالة مسافات زائدة طرفية وداخلية.",
        "Removing extra edge and inner spaces.",
      ],
      [
        "Key",
        "مفتاح موحد للمقارنة والبحث.",
        "Unified key for comparison and lookup.",
      ],
      [
        "Delimiter",
        "فاصل بين عناصر مدموجة.",
        "Separator between joined items.",
      ],
      [
        "SKU",
        "رمز منتج مهيكل بفئة ورقم.",
        "Structured product code with category and number.",
      ],
    ],
    code: '=PROPER(TRIM(A2))\n=LEFT(A2,3)  =VALUE(MID(A2,5,4))\n=TEXTJOIN(", ",TRUE,B2:B5)',
    quiz: [
      {
        question: p(
          "بحث دقيق عن Cairo فشل رغم وجودها ظاهريًا. أول فحص؟",
          "Exact lookup for Cairo failed though it visibly exists. First check?",
        ),
        options: [
          p("مسافة خفية؛ قارن بعد TRIM", "Hidden space; compare after TRIM"),
          p("إعادة تثبيت Excel", "Reinstall Excel"),
          p("لون الخلية", "Cell colour"),
          p("حجم الخط", "Font size"),
        ],
        answer: 0,
        explanation: p(
          "المسافات الطرفية أشهر كاسر بحث صامت.",
          "Trailing spaces are the classic silent lookup breaker.",
        ),
      },
      {
        question: p(
          'قيمة =MID("ORD-2026-1042",5,4) ونوعها؟',
          'Value and type of =MID("ORD-2026-1042",5,4)?',
        ),
        options: [
          p("2026 كرقم", "2026 as number"),
          p("2026 كنص", "2026 as text"),
          p("ORD-", "ORD-"),
          p("1042", "1042"),
        ],
        answer: 1,
        explanation: p(
          "MID تعيد نصًا دائمًا؛ VALUE للترقيم.",
          "MID always returns text; VALUE numerises.",
        ),
      },
      {
        question: p(
          "دمج أسماء في B2:B5 بفاصلة وتجاهل الفارغ. الأداة؟",
          "Join names B2:B5 with commas ignoring blanks. Tool?",
        ),
        options: [
          p("SUM", "SUM"),
          p("LEFT", "LEFT"),
          p("TEXTJOIN", "TEXTJOIN"),
          p("PROPER", "PROPER"),
        ],
        answer: 2,
        explanation: p(
          "TEXTJOIN مصممة للدمج بفاصل وتجاهل فارغ.",
          "TEXTJOIN is built for delimiter joins ignoring blanks.",
        ),
      },
      {
        question: p(
          "لماذا لا ننظف عمود المصدر مباشرة؟",
          "Why not clean the source column directly?",
        ),
        options: [
          p("Excel يمنع ذلك", "Excel forbids it"),
          p("التنظيف يبطئ الملف دائمًا", "Cleaning always slows the file"),
          p("الألوان تتغير", "Colours change"),
          p(
            "نفقد الأصل وقابلية التدقيق والإعادة",
            "We lose the original, auditability, and repeatability",
          ),
        ],
        answer: 3,
        explanation: p(
          "أعمدة مشتقة تحفظ الأصل وتوثق القاعدة.",
          "Derived columns preserve the original and document the rule.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-date-functions",
    title: p(
      "دوال التواريخ (Date Functions): TODAY وEDATE وNETWORKDAYS وتحليل زمني",
      "Date functions: TODAY, EDATE, NETWORKDAYS, and time analysis",
    ),
    summary: p(
      "التاريخ في Excel رقم متنكر: نفهم التسلسل، ونحسب أعمارًا واستحقاقات وأيام عمل، ونستخرج شهرًا وسنة للتجميع الزمني في المحاور.",
      "A date in Excel is a disguised number: we understand serials, compute ages, due dates, and working days, and extract month and year for time grouping in pivots.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/Excel/functions/date-function",
    prerequisites: [
      p(
        "دوال نص وتنظيف من الدرس السابق.",
        "Text functions and cleaning from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "شرح الرقم التسلسلي للتاريخ ولماذا يطرح تاريخان فيعطيان أيامًا.",
        "Explain date serials and why subtracting dates gives days.",
      ),
      p(
        "استخدام TODAY وNOW بوعي بتقلبهما عند إعادة الحساب.",
        "Use TODAY and NOW aware they recalculate.",
      ),
      p(
        "حساب استحقاق بـ EDATE وEOMONTH وأيام عمل بـ NETWORKDAYS.",
        "Compute due dates with EDATE/EOMONTH and working days with NETWORKDAYS.",
      ),
      p(
        "استخراج YEAR وMONTH وDAY وبناء مفتاح شهر yyyy-mm.",
        "Extract YEAR/MONTH/DAY and build a yyyy-mm month key.",
      ),
      p(
        "تشخيص تواريخ نصية لا تُحسب وتحويلها.",
        "Diagnose text dates that do not calculate and convert them.",
      ),
    ],
    explanation: [
      p(
        "Excel يخزن التاريخ رقمًا تسلسليًا: 1 يعني 1900-01-01 وكل يوم يزيد واحدًا، والوقت كسر من اليوم. لذلك طرح تاريخين يعطي أيامًا، وإضافة 30 تعني بعد شهر تقريبًا. التنسيق وحده يجعله يبدو تاريخًا؛ غيّر تنسيق خلية تاريخ إلى Number لترى الرقم الحقيقي.",
        "Excel stores a date as a serial number: 1 is 1900-01-01, each day adds one, and time is a fraction of a day. So subtracting dates gives days, and adding 30 means roughly a month later. Formatting alone makes it look like a date; reformat a date cell to Number to see the real value.",
      ),
      p(
        "TODAY() تاريخ اليوم ويتحدث عند كل فتح وحساب؛ مفيد لعمر فاتورة لكنه يجعل تقريرًا مؤرشفًا يتغير بأثر رجعي. للتقارير الثابتة اكتب تاريخ القطع (As-of Date) قيمة في خلية إعدادات واشر إليه. EDATE(تاريخ، أشهر) يضيف أشهرًا تقويمية، وEOMONTH نهاية الشهر.",
        "TODAY() is today's date and updates on every open/recalc; useful for invoice age but makes an archived report change retroactively. For fixed reports, write an as-of date value in a settings cell and reference it. EDATE(date, months) adds calendar months; EOMONTH gives month end.",
      ),
      p(
        'NETWORKDAYS(بداية، نهاية، عطلات) تعد أيام العمل مستبعدة عطلة نهاية الأسبوع وقائمة عطلات اختيارية — جوهر حسابات SLA ومواعيد التسليم. وللتجميع الشهري ابنِ مفتاحًا: =TEXT(A2,"yyyy-mm") أو تاريخ أول الشهر =EOMONTH(A2,-1)+1 الذي يبقى تاريخًا قابلًا للفرز والحساب.',
        'NETWORKDAYS(start, end, holidays) counts working days excluding weekends and an optional holiday list—the core of SLA and delivery calculations. For monthly grouping build a key: =TEXT(A2,"yyyy-mm") or first-of-month =EOMONTH(A2,-1)+1, which stays a sortable, calculable date.',
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — عمر فاتورة واستحقاقها",
          "Start here: an easy example first — invoice age and due date",
        ),
        paragraphs: [
          p(
            "فاتورة بتاريخ 2026-01-01 في A2 وتاريخ قطع 2026-03-15 في $B$1. (1) العمر =$B$1-A2 يساوي 73 يومًا لأن طرح التسلسلين يعطي الفرق. (2) الاستحقاق بعد 30 يومًا =A2+30 يساوي 2026-01-31. (3) الاستحقاق بعد شهرين تقويميين =EDATE(A2,2) يساوي 2026-03-01. لاحظ فرق «30 يومًا» عن «شهر».",
            "Invoice dated 2026-01-01 in A2, as-of date 2026-03-15 in $B$1. (1) Age =$B$1-A2 is 73 days because subtracting serials gives the difference. (2) Due in 30 days =A2+30 is 2026-01-31. (3) Due in two calendar months =EDATE(A2,2) is 2026-03-01. Note '30 days' differs from 'one month'.",
          ),
          p(
            'تصنيف تأخر: =IF($B$1>A2+30,"Overdue","On time") يعطي Overdue لأن القطع بعد الاستحقاق. هكذا يبنى تقرير أعمار ذمم (Aging) كامل من طرح ومقارنة.',
            'Overdue flag: =IF($B$1>A2+30,"Overdue","On time") gives Overdue because as-of is past due. A full receivables aging report is built from subtraction and comparison like this.',
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "A2: 2026-01-01   $B$1: 2026-03-15 (as-of)\n=$B$1-A2     -> 73\n=A2+30       -> 2026-01-31\n=EDATE(A2,2) -> 2026-03-01",
          explanation: p(
            "طرح تاريخين أيام، وإضافة رقم أيام، وEDATE أشهر تقويمية.",
            "Subtracting dates gives days; adding a number adds days; EDATE adds calendar months.",
          ),
          expectedOutput: "73, 2026-01-31, 2026-03-01",
        },
        table: {
          title: p("قرار: أي حساب تاريخ؟", "Decision: which date calculation?"),
          headers: [
            p("الحاجة", "Need"),
            p("الأداة", "Tool"),
            p("تنبيه", "Caution"),
          ],
          rows: [
            [
              p("فرق أيام", "Day difference"),
              p("طرح مباشر", "Direct subtraction"),
              p("تأكد أنهما تاريخان لا نصان", "Ensure real dates, not text"),
            ],
            [
              p("استحقاق بعد أشهر", "Due after months"),
              p("EDATE", "نهاية شهر قصير تُضبط تلقائيًا"),
            ],
            [
              p("أيام عمل وتسليم", "Working days / delivery"),
              p("NETWORKDAYS", "أضف قائمة عطلات بلدك"),
            ],
            [
              p("تجميع شهري", "Monthly grouping"),
              p("EOMONTH(A2,-1)+1", "يبقى تاريخًا قابلًا للفرز"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: تاريخ قطع ثابت للتقارير",
            "Tip: fixed as-of date for reports",
          ),
          body: p(
            "TODAY تجعل تقرير أمس يتغير اليوم؛ خلية إعدادات بتاريخ قطع تجعل التقرير قابلًا لإعادة الإنتاج.",
            "TODAY makes yesterday's report change today; an as-of settings cell makes reports reproducible.",
          ),
        },
      },
      {
        title: p(
          "أيام عمل ومفتاح شهر للتحليل",
          "Working days and a month key for analysis",
        ),
        paragraphs: [
          p(
            "طلب الاثنين 2026-01-05 وتسليم الجمعة 2026-01-09: =NETWORKDAYS(A2,B2) تساوي 5 أيام عمل شاملة الطرفين. إن وقعت عطلة رسمية في قائمة H2:H10 مرّرها وسيطًا ثالثًا فتنقص. عطلة نهاية الأسبوع الافتراضية سبت وأحد؛ NETWORKDAYS.INTL تتيح جمعة وسبتًا لبلداننا.",
            "Order Monday 2026-01-05, delivery Friday 2026-01-09: =NETWORKDAYS(A2,B2) is 5 working days inclusive. Pass a holiday list H2:H10 as third argument and it subtracts them. Default weekend is Sat/Sun; NETWORKDAYS.INTL allows Fri/Sat for our region.",
          ),
          p(
            'مفتاح شهر: لتاريخ 2026-03-15 يعطي =TEXT(A2,"yyyy-mm") النص 2026-03 صالحًا للعرض، ويعطي =EOMONTH(A2,-1)+1 التاريخ 2026-03-01 صالحًا للفرز والمحاور الزمنية. فضّل الثاني للتحليل والأول للمسميات.',
            'Month key: for 2026-03-15, =TEXT(A2,"yyyy-mm") gives text 2026-03 fit for display; =EOMONTH(A2,-1)+1 gives date 2026-03-01 fit for sorting and time pivots. Prefer the second for analysis, the first for labels.',
          ),
        ],
        code: {
          language: "excel",
          snippet:
            '=NETWORKDAYS(DATE(2026,1,5),DATE(2026,1,9)) -> 5\n=TEXT(DATE(2026,3,15),"yyyy-mm") -> 2026-03\n=EOMONTH(DATE(2026,3,15),-1)+1 -> 2026-03-01',
          explanation: p(
            "أيام عمل شاملة الطرفين ومفتاحا شهر نصي وتاريخي.",
            "Inclusive working days and text/date month keys.",
          ),
          expectedOutput: "5, 2026-03, 2026-03-01",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: تواريخ نصية من أنظمة أخرى",
            "Warning: text dates from other systems",
          ),
          body: p(
            "تاريخ محاذٍ لليسار لا يُطرح ولا يُفرز زمنيًا؛ حوّله بـ DATEVALUE أو Power Query لاحقًا وافحص ISNUMBER.",
            "A left-aligned date will not subtract or sort by time; convert with DATEVALUE or Power Query later and check ISNUMBER.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: TODAY في تقرير مؤرشف",
          "Mistake: TODAY in an archived report",
        ),
        body: p(
          "الأرقام تتغير عند إعادة الفتح فينهار تتبع القرار. تاريخ قطع ثابت.",
          "Numbers change on reopen, breaking decision traceability. Fixed as-of date.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: شهر يساوي 30 يومًا دائمًا",
          "Mistake: a month always equals 30 days",
        ),
        body: p(
          "استحقاقات تقويمية تحتاج EDATE لا +30 خصوصًا حول فبراير.",
          "Calendar dues need EDATE not +30, especially around February.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: عطلة نهاية أسبوع غربية مفترضة",
          "Mistake: assumed Western weekend",
        ),
        body: p(
          "NETWORKDAYS الافتراضية سبت/أحد؛ لبيئة جمعة/سبت استخدم NETWORKDAYS.INTL.",
          "Default NETWORKDAYS is Sat/Sun; for Fri/Sat environments use NETWORKDAYS.INTL.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: عمر واستحقاق", "Exercise: age and due"),
        prompt: p(
          "فاتورة 2026-02-01 وقطع 2026-03-01 واستحقاق بعد شهر تقويمي. احسب العمر وتاريخ الاستحقاق.",
          "Invoice 2026-02-01, as-of 2026-03-01, due one calendar month later. Compute age and due date.",
        ),
        requirements: [p("طرح وEDATE.", "Subtraction and EDATE.")],
        hint: p("فبراير 2026 فيه 28 يومًا.", "February 2026 has 28 days."),
        solution: {
          language: "excel",
          code: "Age: =DATE(2026,3,1)-DATE(2026,2,1) -> 28\nDue: =EDATE(DATE(2026,2,1),1) -> 2026-03-01",
          explanation: p(
            "عمر 28 يومًا والاستحقاق أول مارس.",
            "Age 28 days; due 1 March.",
          ),
        },
      },
      {
        title: p("تمرين: مفتاح شهر", "Exercise: month key"),
        prompt: p(
          "لطلب بتاريخ 2026-11-20 ابنِ مفتاح شهر تاريخيًا يصلح للتجميع.",
          "For an order dated 2026-11-20 build a date month key fit for grouping.",
        ),
        requirements: [
          p("EOMONTH بصيغة أول الشهر.", "EOMONTH first-of-month form."),
        ],
        hint: p(
          "نهاية الشهر السابق زائد يوم.",
          "Previous month-end plus one day.",
        ),
        solution: {
          language: "excel",
          code: "=EOMONTH(DATE(2026,11,20),-1)+1 -> 2026-11-01",
          explanation: p(
            "كل طلبات نوفمبر تشترك في المفتاح نفسه.",
            "All November orders share the same key.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "التاريخ رقم تسلسلي والتنسيق يعرضه.",
        "A date is a serial number; formatting displays it.",
      ),
      p("طرح تاريخين يعطي أيامًا.", "Subtracting dates gives days."),
      p(
        "EDATE للأشهر التقويمية وNETWORKDAYS لأيام العمل.",
        "EDATE for calendar months, NETWORKDAYS for working days.",
      ),
      p(
        "تاريخ قطع ثابت بدل TODAY في التقارير.",
        "Fixed as-of date instead of TODAY in reports.",
      ),
      p(
        "مفتاح شهر تاريخي للتجميع والفرز.",
        "A date month key for grouping and sorting.",
      ),
    ],
    glossary: [
      [
        "Serial number",
        "رقم التاريخ التسلسلي الداخلي.",
        "A date's internal serial number.",
      ],
      [
        "As-of date",
        "تاريخ قطع ثابت للتقرير.",
        "Fixed cut-off date for a report.",
      ],
      [
        "Working days",
        "أيام عمل بلا عطلات أسبوعية ورسمية.",
        "Business days excluding weekends/holidays.",
      ],
      [
        "Month key",
        "قيمة موحدة لكل شهر للتجميع.",
        "One unified value per month for grouping.",
      ],
    ],
    code: "=$B$1-A2 -> 73\n=EDATE(A2,2) -> 2026-03-01\n=NETWORKDAYS(A2,B2,Holidays)",
    quiz: [
      {
        question: p(
          "فاتورة 2026-01-01 وقطع 2026-03-15. عمرها بالأيام؟",
          "Invoice 2026-01-01, as-of 2026-03-15. Age in days?",
        ),
        options: [
          p("74", "74"),
          p("73", "73"),
          p("62", "62"),
          p("2 شهر فقط", "2 months only"),
        ],
        answer: 1,
        explanation: p(
          "طرح التسلسلين يعطي 73 يومًا.",
          "Serial subtraction gives 73 days.",
        ),
      },
      {
        question: p(
          "تقرير أعمار ذمم أُعيد فتحه بعد أسبوع فتغيرت كل الأعمار. السبب؟",
          "An aging report reopened a week later shows all ages changed. Cause?",
        ),
        options: [
          p("الملف تالف", "File corruption"),
          p("التنسيق عملة", "Currency formatting"),
          p(
            "استخدام TODAY بدل تاريخ قطع ثابت",
            "TODAY used instead of a fixed as-of date",
          ),
          p("المحاور تحدثت", "Pivots refreshed"),
        ],
        answer: 2,
        explanation: p(
          "TODAY متقلبة؛ القطع الثابت قابل لإعادة الإنتاج.",
          "TODAY is volatile; a fixed as-of is reproducible.",
        ),
      },
      {
        question: p(
          "استحقاق بعد شهر تقويمي من 2026-01-31. الأداة والنتيجة؟",
          "Due one calendar month after 2026-01-31. Tool and result?",
        ),
        options: [
          p("+30 تعطي 2026-02-28", " +30 gives 2026-02-28"),
          p("EOMONTH تعطي 2026-01-31", "EOMONTH gives 2026-01-31"),
          p("TODAY تعطي الاستحقاق", "TODAY gives the due date"),
          p("EDATE تعطي 2026-02-28", "EDATE gives 2026-02-28"),
        ],
        answer: 3,
        explanation: p(
          "EDATE تضبط نهاية فبراير القصير تلقائيًا.",
          "EDATE auto-adjusts short February month-end.",
        ),
      },
      {
        question: p(
          "تجميع مبيعات شهريًا في محور زمني. أفضل مفتاح؟",
          "Grouping sales monthly in a time pivot. Best key?",
        ),
        options: [
          p(
            "تاريخ أول الشهر EOMONTH(A2,-1)+1",
            "First-of-month date EOMONTH(A2,-1)+1",
          ),
          p("اسم الشهر نصًا January", "Month name text January"),
          p("يوم الشهر DAY(A2)", "Day of month DAY(A2)"),
          p("السنة فقط YEAR(A2)", "Year only YEAR(A2)"),
        ],
        answer: 0,
        explanation: p(
          "تاريخ أول الشهر يفرز ويجمّع زمنيًا بصحة.",
          "First-of-month sorts and groups correctly in time.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-lookup-xlookup-index-match",
    title: p(
      "البحث (Lookup): XLOOKUP وINDEX/MATCH وVLOOKUP ومقارنتها الصادقة",
      "Lookup: XLOOKUP, INDEX/MATCH, VLOOKUP, and an honest comparison",
    ),
    summary: p(
      "جلب سعر منتج أو اسم عميل من جدول آخر بمفتاح: الطريقة الحديثة XLOOKUP، والكلاسيكية المرنة INDEX/MATCH، وVLOOKUP القديمة وحدودها، ومعالجة عدم العثور.",
      "Fetching a product price or customer name from another table by key: modern XLOOKUP, flexible classic INDEX/MATCH, legacy VLOOKUP and its limits, and handling not-found.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/Excel/functions/xlookup-function",
    prerequisites: [
      p(
        "مفاتيح موحدة بـ TRIM من درس النصوص.",
        "Unified TRIM keys from the text lesson.",
      ),
    ],
    objectives: [
      p(
        "جلب قيمة بمفتاح دقيق بـ XLOOKUP مع بديل عند عدم العثور.",
        "Fetch a value by exact key with XLOOKUP and a not-found fallback.",
      ),
      p(
        "بناء INDEX/MATCH وفهم فصل موضع الصف عن قيمة الإرجاع.",
        "Build INDEX/MATCH and understand separating row position from returned value.",
      ),
      p(
        "قراءة VLOOKUP قديمة وتشخيص كسرها عند إدراج عمود.",
        "Read legacy VLOOKUP and diagnose its breakage when a column is inserted.",
      ),
      p(
        "اختيار بحث تقريبي (Approximate) لشرائح الأسعار بوعي بترتيبه.",
        "Choose approximate match for price bands aware of its sorting need.",
      ),
      p(
        "تشخيص #N/A: مفتاح غائب أم مسافة أم نوع مختلف.",
        "Diagnose #N/A: missing key, space, or type mismatch.",
      ),
    ],
    explanation: [
      p(
        "البحث (Lookup) يعني: معي مفتاح (رمز منتج) وأريد قيمة مقابله في جدول آخر (سعره). XLOOKUP(المفتاح، نطاق المفاتيح، نطاق الإرجاع، بديل عند الغياب) هي الطريقة الحديثة في Microsoft 365 وExcel 2021 فأحدث وGoogle Sheets؛ في LibreOffice Calc تتوفر في الإصدارات الحديثة، والبديل الآمن عالميًا INDEX/MATCH.",
        "Lookup means: I have a key (product code) and want its counterpart value in another table (its price). XLOOKUP(key, key_range, return_range, if_not_found) is the modern way in Microsoft 365, Excel 2021+, and Google Sheets; LibreOffice Calc has it in recent versions, and the universally safe fallback is INDEX/MATCH.",
      ),
      p(
        "INDEX/MATCH تفصل خطوتين: MATCH(المفتاح، نطاق المفاتيح، 0) تعيد رقم الصف، وINDEX(نطاق الإرجاع، الرقم) تعيد القيمة. الصفر يعني تطابقًا دقيقًا. مرونتها: تبحث يسارًا ويمينًا ولا تنكسر بإدراج أعمدة لأن النطاقات صريحة.",
        "INDEX/MATCH separates two steps: MATCH(key, key_range, 0) returns the row number, INDEX(return_range, number) returns the value. Zero means exact match. Its flexibility: searches left or right and does not break when columns are inserted because ranges are explicit.",
      ),
      p(
        "VLOOKUP(المفتاح، الجدول، رقم عمود الإرجاع، FALSE) قديمة: تبحث في أول عمود فقط وتعيد من يمينه، ورقم العمود الثابت ينكسر صامتًا عند إدراج عمود فيعيد عمودًا خاطئًا. اقرأها في الملفات الموروثة ولا تبنِ بها جديدًا. البحث التقريبي لشرائح (خصم بحسب الكمية) يحتاج جدولًا مرتبًا تصاعديًا وإلا أعاد نتائج عشوائية.",
        "VLOOKUP(key, table, return_column_number, FALSE) is legacy: searches only the first column, returns from its right, and the fixed column number silently breaks when a column is inserted, returning the wrong column. Read it in inherited files; do not build new work with it. Approximate match for bands (quantity discounts) needs an ascending-sorted table or returns nonsense.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — سعر منتج بمفتاحه",
          "Start here: an easy example first — a product price by its key",
        ),
        paragraphs: [
          p(
            "جدول منتجات: الرموز في A2:A4 هي ELE-1 وELE-2 وELE-3 والأسعار في B2:B4 هي 45 و30 و90. طلب يريد سعر ELE-2 في D2. (1) XLOOKUP تبحث عن ELE-2 في A2:A4 فتجده الصف الثاني. (2) تعيد مقابله من B2:B4 وهو 30. (3) البديل «Not found» يظهر فقط إن غاب المفتاح بدل #N/A.",
            "Product table: codes A2:A4 are ELE-1, ELE-2, ELE-3; prices B2:B4 are 45, 30, 90. An order wants ELE-2's price in D2. (1) XLOOKUP finds ELE-2 in A2:A4 at row two. (2) It returns the counterpart from B2:B4, which is 30. (3) The 'Not found' fallback appears only if the key is missing, instead of #N/A.",
          ),
          p(
            "نفسها بـ INDEX/MATCH: MATCH تعيد 2 وINDEX تعيد B3 فعليًا 30. جرّب مفتاحًا غائبًا ELE-9 ولاحظ البديل، ثم احذف البديل لترى #N/A وتتعرف عليها.",
            "The same with INDEX/MATCH: MATCH returns 2, INDEX returns the value 30. Try a missing key ELE-9 and see the fallback, then remove it to meet #N/A and recognise it.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            '=XLOOKUP("ELE-2",A2:A4,B2:B4,"Not found") -> 30\n=INDEX(B2:B4,MATCH("ELE-2",A2:A4,0))       -> 30\n=XLOOKUP("ELE-9",A2:A4,B2:B4,"Not found") -> Not found',
          explanation: p(
            "طريقتان لنتيجة واحدة وبديل نظيف عند الغياب.",
            "Two ways to one result, with a clean missing-key fallback.",
          ),
          expectedOutput: "30, 30, Not found",
        },
        table: {
          title: p(
            "قرار: مقارنة أدوات البحث",
            "Decision: lookup tools compared",
          ),
          headers: [
            p("الأداة", "Tool"),
            p("مزية", "Strength"),
            p("حدّ صادق", "Honest limit"),
          ],
          rows: [
            [
              p("XLOOKUP", "XLOOKUP"),
              p(
                "واضحة وبديل غياب مدمج وبحث عكسي",
                "Clear, built-in fallback, reverse search",
              ),
              p("غير موجودة في Excel قبل 2021", "Absent in Excel before 2021"),
            ],
            [
              p("INDEX/MATCH", "INDEX/MATCH"),
              p(
                "تعمل في كل مكان ولا تنكسر بالأعمدة",
                "Works everywhere, column-safe",
              ),
              p("أطول قراءة للمبتدئ", "Longer to read for beginners"),
            ],
            [
              p("VLOOKUP", "VLOOKUP"),
              p("موجودة في كل ملف قديم", "Present in every old file"),
              p(
                "يمين فقط وتنكسر بإدراج عمود",
                "Right-only; breaks on column insert",
              ),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: ثبّت نطاقات البحث عند النسخ",
            "Tip: pin lookup ranges when copying",
          ),
          body: p(
            "عند نسخ صيغة بحث لأسفل ثبّت جدولي المفاتيح والإرجاع بـ $ وإلا انزلق الجدول وفقدت مفاتيح.",
            "Copying a lookup down, pin key and return ranges with $ or the table slips and keys vanish.",
          ),
        },
      },
      {
        title: p(
          "شرائح تقريبية وتشخيص #N/A",
          "Approximate bands and diagnosing #N/A",
        ),
        paragraphs: [
          p(
            "خصم كمية: جدول شرائح مرتب: 1←0% و50←5% و100←10%. لكمية 80: =XLOOKUP(80,A2:A4,B2:B4,, -1) بوضع «الأصغر أو المساوي» تعيد 5% لأن 80 بين 50 و100. الترتيب التصاعدي شرط صحة لا تجميل.",
            "Quantity discount: sorted band table 1->0%, 50->5%, 100->10%. For quantity 80, =XLOOKUP(80,A2:A4,B2:B4,,-1) in exact-or-next-smaller mode returns 5% because 80 lies between 50 and 100. Ascending order is a correctness condition, not decoration.",
          ),
          p(
            "تشخيص #N/A بثلاثة فحوص: هل المفتاح موجود فعلًا (ابحث يدويًا)؟ هل فيه مسافة خفية (قارن LEN)؟ هل النوع مختلف رقم مقابل نص «1042»؟ تسعون بالمئة من أعطال البحث أحد هذه الثلاثة لا عطل في الدالة.",
            "Diagnose #N/A with three checks: does the key truly exist (search manually)? Hidden space (compare LEN)? Type mismatch, number vs text '1042'? Ninety percent of lookup failures are one of these, not a broken function.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Bands: 1->0%  50->5%  100->10%\n=XLOOKUP(80,A2:A4,B2:B4,,-1) -> 5%",
          explanation: p(
            "بحث تقريبي يعيد شريحة الكمية الصحيحة.",
            "Approximate lookup returns the right quantity band.",
          ),
          expectedOutput: "5%",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: مفاتيح مكررة", "Warning: duplicate keys"),
          body: p(
            "البحث يعيد أول تطابق ويصمت عن الباقي؛ إن تكرر المفتاح في جدول المرجع فالنتيجة تعتمد على الترتيب. افحص التكرار بـ COUNTIF أكبر من 1.",
            "Lookup returns the first match and stays silent about the rest; duplicate reference keys make results order-dependent. Check duplicates with COUNTIF greater than 1.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: VLOOKUP تنكسر بإدراج عمود",
          "Mistake: VLOOKUP breaking on column insert",
        ),
        body: p(
          "رقم عمود ثابت يعيد عمودًا خاطئًا بصمت بعد إدراج. حوّلها XLOOKUP أو INDEX/MATCH.",
          "A fixed column number silently returns the wrong column after insertion. Convert to XLOOKUP or INDEX/MATCH.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: نطاقات بحث غير مثبتة عند النسخ",
          "Mistake: unpinned lookup ranges when copying",
        ),
        body: p(
          "الجدول ينزلق صفًا كل نسخة فتختفي مفاتيح من الأعلى. ثبّت بـ $.",
          "The table slips a row per copy and top keys vanish. Pin with $.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: بديل غياب يخفي مفتاحًا مكسورًا",
          "Mistake: fallback hiding a broken key",
        ),
        body: p(
          "بديل 0 لكل غائب يجعل منتجًا غير مسعّر يبدو مجانيًا. بديل نصي صارخ أفضل للتدقيق.",
          "A 0 fallback for every missing key makes an unpriced product look free. A loud text fallback audits better.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: اسم عميل", "Exercise: customer name"),
        prompt: p(
          "رموز عملاء A2:A4: C1,C2,C3 وأسماء B2:B4: Sara,Omar,Lina. اجلب اسم C3 بـ XLOOKUP وبديل غياب.",
          "Customer codes A2:A4: C1,C2,C3; names B2:B4: Sara,Omar,Lina. Fetch C3's name with XLOOKUP and a fallback.",
        ),
        requirements: [
          p("بديل نصي عند الغياب.", "Text fallback when missing."),
        ],
        hint: p(
          "المفتاح C3 ونطاقا الرموز والأسماء.",
          "Key C3, code and name ranges.",
        ),
        solution: {
          language: "excel",
          code: '=XLOOKUP("C3",A2:A4,B2:B4,"Unknown") -> Lina',
          explanation: p(
            "ثالث رمز يقابله ثالث اسم.",
            "Third code matches third name.",
          ),
        },
      },
      {
        title: p("تمرين: تشخيص #N/A", "Exercise: diagnose #N/A"),
        prompt: p(
          "بحث عن رمز 1042 يعطي #N/A والرمز ظاهر في الجدول. اذكر فحصين وسببين محتملين.",
          "Lookup for code 1042 gives #N/A though the code is visible. Name two checks and likely causes.",
        ),
        requirements: [p("فحص نوع ومسافة.", "Type and space checks.")],
        hint: p(
          "قارن LEN ونوع الخليتين.",
          "Compare LEN and both cells' types.",
        ),
        solution: {
          language: "excel",
          code: 'Check LEN(key) vs LEN(table cell): hidden space\nCheck ISNUMBER both: 1042 number vs "1042" text',
          explanation: p(
            "أشهر سببين: مسافة خفية أو نوع مختلف.",
            "The two classic causes: hidden space or type mismatch.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "XLOOKUP الحديثة الواضحة حيث تتوفر.",
        "XLOOKUP is the clear modern choice where available.",
      ),
      p(
        "INDEX/MATCH بديل عالمي لا ينكسر بالأعمدة.",
        "INDEX/MATCH is the universal, column-safe fallback.",
      ),
      p(
        "VLOOKUP للقراءة الموروثة لا للبناء الجديد.",
        "VLOOKUP for reading legacy files, not new builds.",
      ),
      p("ثبّت نطاقات البحث عند النسخ.", "Pin lookup ranges when copying."),
      p(
        "#N/A تشخيصها: غياب أو مسافة أو نوع.",
        "#N/A diagnosis: missing, space, or type.",
      ),
    ],
    glossary: [
      [
        "Key",
        "مفتاح بحث يطابق صفًا مرجعيًا.",
        "Lookup key matching a reference row.",
      ],
      [
        "Exact match",
        "تطابق كامل للمفتاح لا تقريب.",
        "Full key equality, no approximation.",
      ],
      [
        "Approximate match",
        "أقرب شريحة أصغر أو مساوية.",
        "Nearest band at or below the value.",
      ],
      [
        "#N/A",
        "خطأ عدم العثور على قيمة.",
        "Not-available error: value not found.",
      ],
    ],
    code: '=XLOOKUP(D2,$A$2:$A$4,$B$2:$B$4,"Not found")\n=INDEX($B$2:$B$4,MATCH(D2,$A$2:$A$4,0))',
    quiz: [
      {
        question: p(
          "أُدرج عمود في جدول VLOOKUP فصارت النتائج من عمود خاطئ دون خطأ ظاهر. الدرس؟",
          "A column inserted into a VLOOKUP table made results come from the wrong column with no visible error. Lesson?",
        ),
        options: [
          p("VLOOKUP تحتاج إعادة تشغيل", "VLOOKUP needs restarting"),
          p("الأعمدة لا تُدرج أبدًا", "Never insert columns"),
          p(
            "رقم العمود الثابت هش؛ استخدم XLOOKUP أو INDEX/MATCH",
            "Fixed column number is fragile; use XLOOKUP or INDEX/MATCH",
          ),
          p("التنسيق هو السبب", "Formatting is the cause"),
        ],
        answer: 2,
        explanation: p(
          "النطاقات الصريحة لا تنكسر بإدراج أعمدة.",
          "Explicit ranges do not break on column insertion.",
        ),
      },
      {
        question: p(
          "كمية 80 وشرائح خصم 1/50/100 مرتبة. بحث تقريبي أصغر أو مساوٍ يعيد شريحة؟",
          "Quantity 80, discount bands 1/50/100 sorted. Exact-or-next-smaller returns which band?",
        ),
        options: [
          p("شريحة 100", "The 100 band"),
          p("شريحة 1", "The 1 band"),
          p("#N/A", "#N/A"),
          p("شريحة 50", "The 50 band"),
        ],
        answer: 3,
        explanation: p(
          "80 بين 50 و100 فشريحتها 50.",
          "80 lies between 50 and 100, so its band is 50.",
        ),
      },
      {
        question: p(
          "بحث يعمل في أول صف ويفشل تدريجيًا لأسفل. الأرجح؟",
          "Lookup works in the first row and fails progressively downward. Likely?",
        ),
        options: [
          p("نطاقات الجدول غير مثبتة تنزلق", "Unpinned table ranges slipping"),
          p("المفاتيح تتغير", "Keys are changing"),
          p("Excel بطيء", "Excel is slow"),
          p("البديل نصي", "The fallback is text"),
        ],
        answer: 0,
        explanation: p(
          "كل نسخة تنزلق بالجدول صفًا فتفقد مفاتيح علوية.",
          "Each copy slips the table a row, losing top keys.",
        ),
      },
      {
        question: p(
          "ملف سيُفتح في Excel 2016 وCalc قديم. أداة بحث آمنة؟",
          "A file will open in Excel 2016 and old Calc. Safe lookup tool?",
        ),
        options: [
          p("XLOOKUP", "XLOOKUP"),
          p("INDEX/MATCH", "INDEX/MATCH"),
          p("IFS", "IFS"),
          p("TEXTJOIN", "TEXTJOIN"),
        ],
        answer: 1,
        explanation: p(
          "INDEX/MATCH تعمل في كل الإصدارات والبدائل.",
          "INDEX/MATCH works across all versions and alternatives.",
        ),
      },
    ],
  }),
];
