import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Data Visualization lesson, keyed by lesson slug. */
export const dataVisualizationLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "data-visualization/what-is-data-and-a-chart": {
    title: {
      ar: "محاكاة: ما البيانات (Data) وما الرسم البياني (Chart)؟ من سؤال بسيط إلى أول صورة",
      en: "Simulation: What is data and what is a chart? From a simple question to your first picture",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "البيانات (Data)",
          en: "Data",
        },
        role: {
          ar: "حقائق مسجلة: أرقام وكلمات وتواريخ.",
          en: "Recorded facts: numbers, words, and dates.",
        },
        detail: {
          ar: "حقائق مسجلة: أرقام وكلمات وتواريخ.",
          en: "Recorded facts: numbers, words, and dates.",
        },
        examples: ["Data"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الرسم البياني (Chart)",
          en: "Chart",
        },
        role: {
          ar: "صورة منظمة تحول القيم إلى أطوال ومواضع وألوان.",
          en: "An organized picture turning values into lengths, positions,",
        },
        detail: {
          ar: "صورة منظمة تحول القيم إلى أطوال ومواضع وألوان.",
          en: "An organized picture turning values into lengths, positions, and colors.",
        },
        examples: ["Chart"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "الفئة (Category)",
          en: "Category",
        },
        role: {
          ar: "اسم مجموعة مثل منتج أو مدينة.",
          en: "A group name such as a product or city.",
        },
        detail: {
          ar: "اسم مجموعة مثل منتج أو مدينة.",
          en: "A group name such as a product or city.",
        },
        examples: ["Category"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "القيمة (Value)",
          en: "Value",
        },
        role: {
          ar: "الرقم أو النص في خلية واحدة.",
          en: "The number or text in one cell.",
        },
        detail: {
          ar: "الرقم أو النص في خلية واحدة.",
          en: "The number or text in one cell.",
        },
        examples: ["Value"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — أعمدة من علامات #",
          en: "1 · Start here: easy example first — bars made of # marks",
        },
        body: {
          ar: "قبل أي مكتبة، ارسم بعلامات #: كل علامة تمثل وحدة مبيعات واحدة. هكذا ترى الفكرة نفسها: قيمة أكبر تعني عمودًا أطول.",
          en: "Before any library, draw with # marks: each mark is one sales unit. You see the idea itself: a bigger value means a longer bar.",
        },
        nodeIndex: 0,
        payload: "Data",
      },
      {
        title: {
          ar: "2 · من جدول إلى سؤال إلى رسم",
          en: "2 · From table to question to chart",
        },
        body: {
          ar: "الخطوات دائمًا: سؤال، ثم بيانات تجيبه، ثم رسم يناسب نوع البيانات، ثم قراءة صادقة. تخطي السؤال هو أشهر سبب لرسوم بلا معنى.",
          en: "The steps are always: question, data answering it, a chart fitting the data type, then an honest reading. Skipping the question is the commonest cause of meaningless charts.",
        },
        nodeIndex: 1,
        payload: "Chart",
      },
      {
        title: {
          ar: "3 · قراءة رسم في ثلاث خطوات",
          en: "3 · Reading a chart in three steps",
        },
        body: {
          ar: "اقرأ العنوان أولًا لتعرف السؤال، ثم المحاور والوحدات لتعرف ماذا تقيس الأطوال، ثم قارن الأعمدة واكتب جملة واحدة بالنتيجة.",
          en: "Read the title first to know the question, then axes and units to know what lengths measure, then compare bars and write one sentence with the result.",
        },
        nodeIndex: 2,
        payload: "Category",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "البيانات حقائق مسجلة والرسم صورة تجيب عن سؤال",
          en: "Data are recorded facts; a chart is a picture answering a question",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/install-tools-python-matplotlib-pandas": {
    title: {
      ar: "محاكاة: تثبيت الأدوات (Tools)",
      en: "Simulation: Installing the tools",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المكتبة (Library)",
          en: "Library",
        },
        role: {
          ar: "أوامر جاهزة كتبها آخرون تستعيرها بـimport.",
          en: "Ready commands by others, borrowed with import.",
        },
        detail: {
          ar: "أوامر جاهزة كتبها آخرون تستعيرها بـimport.",
          en: "Ready commands by others, borrowed with import.",
        },
        examples: ["Library"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "أداة تثبيت الحزم (pip)",
          en: "pip",
        },
        role: {
          ar: "تنزل المكتبات من الإنترنت وتثبتها.",
          en: "Downloads and installs libraries from the internet.",
        },
        detail: {
          ar: "تنزل المكتبات من الإنترنت وتثبتها.",
          en: "Downloads and installs libraries from the internet.",
        },
        examples: ["pip"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "البيئة الافتراضية (Virtual Environment)",
          en: "Virtual Environment",
        },
        role: {
          ar: "مجلد معزول لمكتبات مشروع واحد.",
          en: "An isolated folder for one project's libraries.",
        },
        detail: {
          ar: "مجلد معزول لمكتبات مشروع واحد.",
          en: "An isolated folder for one project's libraries.",
        },
        examples: ["Virtual Environment"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "الاستيراد (Import)",
          en: "Import",
        },
        role: {
          ar: "جلب مكتبة إلى ملفك بسطر import.",
          en: "Bringing a library into your file with import.",
        },
        detail: {
          ar: "جلب مكتبة إلى ملفك بسطر import.",
          en: "Bringing a library into your file with import.",
        },
        examples: ["Import"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — هل Python موجود؟",
          en: "1 · Start here: easy example first — is Python there?",
        },
        body: {
          ar: "افتح الطرفية (Terminal) وهي نافذة تكتب فيها أوامر نصية، واكتب الأمر التالي. إن ظهر رقم إصدار فـPython مثبت.",
          en: "Open the terminal—the window where you type text commands—and run the command below. If a version number appears, Python is installed.",
        },
        nodeIndex: 0,
        payload: "Library",
      },
      {
        title: {
          ar: "2 · تثبيت المكتبتين في بيئة افتراضية",
          en: "2 · Installing both libraries in a virtual environment",
        },
        body: {
          ar: "أنشئ مجلد مشروع وبيئة افتراضية داخله، فعّلها، ثم ثبّت المكتبتين. التفعيل يجعل أوامر python تشير لبيئتك المعزولة.",
          en: "Create a project folder and a virtual environment inside it, activate it, then install both libraries. Activation makes python commands point to your isolated environment.",
        },
        nodeIndex: 1,
        payload: "pip",
      },
      {
        title: {
          ar: "3 · التحقق بالاستيراد وطباعة الإصدار",
          en: "3 · Verifying by import and version print",
        },
        body: {
          ar: "أنشئ ملف check.py بالأسطر التالية وشغّله بـpython check.py. اختصار plt وpd عرف متفق عليه بين المبرمجين.",
          en: "Create check.py with the lines below and run python check.py. The plt and pd shortcuts are a shared convention among programmers.",
        },
        nodeIndex: 2,
        payload: "Virtual Environment",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "Python لغة والمكتبة أوامر جاهزة تستعيرها",
          en: "Python is the language; a library is borrowed ready commands",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/first-chart-matplotlib-bar": {
    title: {
      ar: "محاكاة: أول رسم حقيقي (First Chart)",
      en: "Simulation: Your first real chart",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الشكل/اللوحة (Figure)",
          en: "Figure",
        },
        role: {
          ar: "اللوحة كلها التي تحمل الرسم.",
          en: "The whole canvas holding the chart.",
        },
        detail: {
          ar: "اللوحة كلها التي تحمل الرسم.",
          en: "The whole canvas holding the chart.",
        },
        examples: ["Figure"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "المحاور/منطقة الرسم (Axes)",
          en: "Axes",
        },
        role: {
          ar: "منطقة الرسم داخل اللوحة.",
          en: "The plotting area inside the figure.",
        },
        detail: {
          ar: "منطقة الرسم داخل اللوحة.",
          en: "The plotting area inside the figure.",
        },
        examples: ["Axes"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "اسم المحور (Axis Label)",
          en: "Axis Label",
        },
        role: {
          ar: "نص يشرح ماذا يقيس المحور ووحدته.",
          en: "Text explaining what an axis measures and its unit.",
        },
        detail: {
          ar: "نص يشرح ماذا يقيس المحور ووحدته.",
          en: "Text explaining what an axis measures and its unit.",
        },
        examples: ["Axis Label"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "نقاط في البوصة (dpi)",
          en: "dpi",
        },
        role: {
          ar: "دقة الصورة المحفوظة.",
          en: "Resolution of the saved image.",
        },
        detail: {
          ar: "دقة الصورة المحفوظة.",
          en: "Resolution of the saved image.",
        },
        examples: ["dpi"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — ثلاثة أعمدة",
          en: "1 · Start here: easy example first — three bars",
        },
        body: {
          ar: "أصغر رسم كامل: استيراد، بيانات، أعمدة، حفظ. شغّله وافتح ملف first-chart.png بجانب ملفك.",
          en: "The smallest complete chart: import, data, bars, save. Run it and open first-chart.png beside your file.",
        },
        nodeIndex: 0,
        payload: "Figure",
      },
      {
        title: {
          ar: "2 · عنوان ومحاور وقيم فوق الأعمدة",
          en: "2 · Title, axes, and values on bars",
        },
        body: {
          ar: "الآن اجعل الرسم يشرح نفسه: عنوان يقول ماذا ومتى، واسم محور عمودي بالوحدة، ورقم فوق كل عمود.",
          en: "Now make the chart explain itself: a title saying what and when, a y-label with the unit, and a number above each bar.",
        },
        nodeIndex: 1,
        payload: "Axes",
      },
      {
        title: {
          ar: "3 · ترتيب الأعمدة من الأكبر",
          en: "3 · Sorting bars from largest",
        },
        body: {
          ar: "عند المقارنة رتّب الأعمدة تنازليًا فيرى القارئ الترتيب فورًا، إلا إذا كان للفئات ترتيب طبيعي كأيام الأسبوع.",
          en: "For comparisons sort bars descending so ranking is instant—unless categories have a natural order like weekdays.",
        },
        nodeIndex: 2,
        payload: "Axis Label",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "fig اللوحة وax منطقة الرسم",
          en: "fig is the canvas, ax the plot area",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/data-types-tidy-csv-pandas": {
    title: {
      ar: "محاكاة: أنواع البيانات (Data Types) والجدول المنظم (Tidy Data) وقراءة CSV بـPandas",
      en: "Simulation: Data types, tidy data, and reading CSV with Pandas",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "إطار البيانات/الجدول (DataFrame)",
          en: "DataFrame",
        },
        role: {
          ar: "جدول Pandas بأعمدة مسماة وأنواع.",
          en: "Pandas table with named, typed columns.",
        },
        detail: {
          ar: "جدول Pandas بأعمدة مسماة وأنواع.",
          en: "Pandas table with named, typed columns.",
        },
        examples: ["DataFrame"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "البيانات المنظمة (Tidy Data)",
          en: "Tidy Data",
        },
        role: {
          ar: "عمود لكل صفة وصف لكل سجل وقيمة لكل خلية.",
          en: "One column per attribute, row per record, value per cell.",
        },
        detail: {
          ar: "عمود لكل صفة وصف لكل سجل وقيمة لكل خلية.",
          en: "One column per attribute, row per record, value per cell.",
        },
        examples: ["Tidy Data"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "ملف قيم مفصولة بفواصل (CSV)",
          en: "CSV",
        },
        role: {
          ar: "نص جدولي بسيط لتبادل البيانات.",
          en: "Plain-text table format for exchanging data.",
        },
        detail: {
          ar: "نص جدولي بسيط لتبادل البيانات.",
          en: "Plain-text table format for exchanging data.",
        },
        examples: ["CSV"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "نوع البيانات في العمود (dtype)",
          en: "dtype",
        },
        role: {
          ar: "نوع قيم العمود كرقم أو نص أو تاريخ.",
          en: "The type of a column's values: number, text, date.",
        },
        detail: {
          ar: "نوع قيم العمود كرقم أو نص أو تاريخ.",
          en: "The type of a column's values: number, text, date.",
        },
        examples: ["dtype"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — جدول صغير بيدك",
          en: "1 · Start here: easy example first — a small table by hand",
        },
        body: {
          ar: "أنشئ DataFrame من قاموس: كل مفتاح اسم عمود وقيمته قائمة الصفوف. هكذا ترى بنية الجدول قبل الملفات.",
          en: "Build a DataFrame from a dictionary: each key is a column name, its value the row list. See table structure before files.",
        },
        nodeIndex: 0,
        payload: "DataFrame",
      },
      {
        title: {
          ar: "2 · قراءة ملف CSV وفحصه",
          en: "2 · Reading and inspecting a CSV file",
        },
        body: {
          ar: "احفظ ملف sales.csv بسطر عناوين ثم صفوف، واقرأه بـread_csv. العناوين في أول سطر تصبح أسماء الأعمدة.",
          en: "Save sales.csv with a header line then rows, and read it with read_csv. First-line headers become column names.",
        },
        nodeIndex: 1,
        payload: "Tidy Data",
      },
      {
        title: {
          ar: "3 · إصلاح الأنواع: تاريخ ورقم كنص",
          en: "3 · Fixing types: dates and numbers-as-text",
        },
        body: {
          ar: "تواريخ مقروءة كنص لا ترتب زمنيًا صح، وأرقام فيها فواصل أو عملة تصبح نصًا. to_datetime وto_numeric يصلحانها.",
          en: "Dates read as text sort wrongly; numbers with commas or currency become text. to_datetime and to_numeric fix them.",
        },
        nodeIndex: 2,
        payload: "CSV",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "نوع العمود يقرر الرسم الممكن",
          en: "Column type decides possible charts",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/cleaning-aggregation-for-charts": {
    title: {
      ar: "محاكاة: تنظيف البيانات (Cleaning) والتجميع (Aggregation) قبل الرسم",
      en: "Simulation: Cleaning data and aggregation before charting",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "القيمة المفقودة (Missing Value)",
          en: "Missing Value",
        },
        role: {
          ar: "خلية فارغة NaN تحتاج قرارًا موثقًا.",
          en: "An empty NaN cell needing a documented decision.",
        },
        detail: {
          ar: "خلية فارغة NaN تحتاج قرارًا موثقًا.",
          en: "An empty NaN cell needing a documented decision.",
        },
        examples: ["Missing Value"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "المكرر (Duplicate)",
          en: "Duplicate",
        },
        role: {
          ar: "صف منسوخ يضخم المجاميع.",
          en: "A copied row inflating totals.",
        },
        detail: {
          ar: "صف منسوخ يضخم المجاميع.",
          en: "A copied row inflating totals.",
        },
        examples: ["Duplicate"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "التجميع (Aggregation)",
          en: "Aggregation",
        },
        role: {
          ar: "تلخيص صفوف كثيرة في قيمة لكل فئة.",
          en: "Summarizing many rows into one value per category.",
        },
        detail: {
          ar: "تلخيص صفوف كثيرة في قيمة لكل فئة.",
          en: "Summarizing many rows into one value per category.",
        },
        examples: ["Aggregation"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "التجميع حسب فئة (groupby)",
          en: "groupby",
        },
        role: {
          ar: "تقسيم الجدول حسب فئة ثم تلخيص كل قسم.",
          en: "Splitting by category then summarizing each part.",
        },
        detail: {
          ar: "تقسيم الجدول حسب فئة ثم تلخيص كل قسم.",
          en: "Splitting by category then summarizing each part.",
        },
        examples: ["groupby"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — عدّ المفقود والمكرر",
          en: "1 · Start here: easy example first — count missing and duplicates",
        },
        body: {
          ar: "جدول صغير فيه مفقود ومكرر عمدًا. isna().sum() يعد المفقود لكل عمود وduplicated().sum() يعد المكرر.",
          en: "A small table with deliberate missing and duplicate values. isna().sum() counts missing per column; duplicated().sum() counts duplicates.",
        },
        nodeIndex: 0,
        payload: "Missing Value",
      },
      {
        title: {
          ar: "2 · تنظيف: توحيد فئات وحذف مكرر ومعالجة مفقود",
          en: "2 · Cleaning: unify categories, drop duplicates, handle missing",
        },
        body: {
          ar: "strip يزيل المسافات الطرفية وtitle يوحد حالة الأحرف، وreplace يصلح أخطاء معروفة. ثم drop_duplicates وdropna بقرار موثق.",
          en: "strip removes edge spaces, title unifies case, replace fixes known typos. Then drop_duplicates and dropna as a documented decision.",
        },
        nodeIndex: 1,
        payload: "Duplicate",
      },
      {
        title: {
          ar: "3 · التجميع بـgroupby ثم الرسم",
          en: "3 · Aggregating with groupby, then charting",
        },
        body: {
          ar: "بيانات طلبات كثيرة: كل صف طلب. groupby المنتج وsum المبيعات يعطي قيمة لكل منتج جاهزة للأعمدة.",
          en: "Many order rows: each row one order. groupby product with sum of sales gives one value per product ready for bars.",
        },
        nodeIndex: 2,
        payload: "Aggregation",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "المفقود قرار موثق لا حذف صامت",
          en: "Missing values need a documented decision",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/chart-anatomy-choosing-by-question": {
    title: {
      ar: "محاكاة: تشريح الرسم (Chart Anatomy) واختيار النوع حسب السؤال",
      en: "Simulation: Chart anatomy and choosing the type by question",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "علامات المحور (Ticks)",
          en: "Ticks",
        },
        role: {
          ar: "أرقام مرجعية على المحور.",
          en: "Reference numbers on an axis.",
        },
        detail: {
          ar: "أرقام مرجعية على المحور.",
          en: "Reference numbers on an axis.",
        },
        examples: ["Ticks"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "خطوط الشبكة (Gridlines)",
          en: "Gridlines",
        },
        role: {
          ar: "خطوط خفيفة تساعد تقدير القيم.",
          en: "Light lines helping value estimation.",
        },
        detail: {
          ar: "خطوط خفيفة تساعد تقدير القيم.",
          en: "Light lines helping value estimation.",
        },
        examples: ["Gridlines"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "وسيلة الإيضاح (Legend)",
          en: "Legend",
        },
        role: {
          ar: "شرح معنى الألوان والرموز.",
          en: "Key explaining colors and symbols.",
        },
        detail: {
          ar: "شرح معنى الألوان والرموز.",
          en: "Key explaining colors and symbols.",
        },
        examples: ["Legend"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "التعليق التوضيحي (Annotation)",
          en: "Annotation",
        },
        role: {
          ar: "نص أو سهم يشير لنقطة مهمة.",
          en: "Text or arrow pointing at an important point.",
        },
        detail: {
          ar: "نص أو سهم يشير لنقطة مهمة.",
          en: "Text or arrow pointing at an important point.",
        },
        examples: ["Annotation"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — رسم كامل الأجزاء",
          en: "1 · Start here: easy example first — a chart with all parts",
        },
        body: {
          ar: "رسم أعمدة بعنوان ومحاور وشبكة خفيفة وتعليق على الأعلى. كل جزء له وظيفة تراها.",
          en: "A bar chart with title, axes, light grid, and an annotation on the top bar. Every part has a visible job.",
        },
        nodeIndex: 0,
        payload: "Ticks",
      },
      {
        title: {
          ar: "2 · من السؤال إلى النوع بخريطة قرار",
          en: "2 · From question to type with a decision map",
        },
        body: {
          ar: "صنف سؤالك أولًا ثم اختر. الجدول أسفل القسم خريطتك الدائمة في هذا الكورس.",
          en: "Classify your question first, then choose. The table below is your permanent map in this course.",
        },
        nodeIndex: 1,
        payload: "Gridlines",
      },
      {
        title: {
          ar: "3 · وسيلة الإيضاح عند تعدد السلاسل",
          en: "3 · Legend when series multiply",
        },
        body: {
          ar: "سلسلتان (Series) أي مجموعتا قيم كفرعين: لون لكل فرع ووسيلة إيضاح تشرح اللونين.",
          en: "Two series—two value sets like two branches: one color each and a legend explaining both.",
        },
        nodeIndex: 2,
        payload: "Legend",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "كل جزء في الرسم يخدم القراءة أو يحذف",
          en: "Every chart part serves reading or is removed",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/color-labels-accessibility-basics": {
    title: {
      ar: "محاكاة: اللون (Color) والتسميات (Labels) وإمكانية الوصول (Accessibility)",
      en: "Simulation: Color, labels, and accessibility",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "اللوحة الفئوية (Categorical Palette)",
          en: "Categorical Palette",
        },
        role: {
          ar: "ألوان متميزة لفئات بلا ترتيب.",
          en: "Distinct colors for unordered categories.",
        },
        detail: {
          ar: "ألوان متميزة لفئات بلا ترتيب.",
          en: "Distinct colors for unordered categories.",
        },
        examples: ["Categorical Palette"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "اللوحة المتدرجة (Sequential Palette)",
          en: "Sequential Palette",
        },
        role: {
          ar: "فاتح لغامق لقيم متصاعدة.",
          en: "Light to dark for rising values.",
        },
        detail: {
          ar: "فاتح لغامق لقيم متصاعدة.",
          en: "Light to dark for rising values.",
        },
        examples: ["Sequential Palette"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "اللوحة المتباعدة (Diverging Palette)",
          en: "Diverging Palette",
        },
        role: {
          ar: "لونان حول قيمة وسطى كالصفر.",
          en: "Two hues around a midpoint like zero.",
        },
        detail: {
          ar: "لونان حول قيمة وسطى كالصفر.",
          en: "Two hues around a midpoint like zero.",
        },
        examples: ["Diverging Palette"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "إمكانية الوصول (Accessibility)",
          en: "Accessibility",
        },
        role: {
          ar: "أن يقرأ الرسم الجميع بمن فيهم عمى الألوان.",
          en: "Everyone can read it, including colorblind readers.",
        },
        detail: {
          ar: "أن يقرأ الرسم الجميع بمن فيهم عمى الألوان.",
          en: "Everyone can read it, including colorblind readers.",
        },
        examples: ["Accessibility"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — إبراز بلون واحد",
          en: "1 · Start here: easy example first — highlight with one color",
        },
        body: {
          ar: "كل الأعمدة رمادية هادئة إلا الأعلى بلون قوي؛ عين القارئ تذهب للرسالة فورًا.",
          en: "All bars calm gray except the top in a strong color; the eye goes straight to the message.",
        },
        nodeIndex: 0,
        payload: "Categorical Palette",
      },
      {
        title: {
          ar: "2 · لوحة متدرجة لقيم متصاعدة",
          en: "2 · Sequential palette for rising values",
        },
        body: {
          ar: "عندما القيم متدرجة كحرارة أو كثافة، لون واحد يتدرج فاتحًا لغامق يطابق إحساس «أكثر = أغمق».",
          en: "When values rise like temperature or density, one hue from light to dark matches 'more = darker'.",
        },
        nodeIndex: 1,
        payload: "Sequential Palette",
      },
      {
        title: {
          ar: "3 · تسمية مباشرة بجانب الخطوط",
          en: "3 · Direct labels beside lines",
        },
        body: {
          ar: "اكتب اسم الفرع عند نهاية خطه بدل وسيلة إيضاح؛ القراءة أسرع والخطأ أقل.",
          en: "Write each branch name at its line end instead of a legend; reading is faster, errors fewer.",
        },
        nodeIndex: 2,
        payload: "Diverging Palette",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "اللون لغة: فئوي ومتدرج ومتباعد",
          en: "Color is language: categorical, sequential, diverging",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/unit1-project-first-report-chart": {
    title: {
      ar: "محاكاة: مشروع الوحدة الأولى",
      en: "Simulation: Unit 1 project",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المشروع المصغر (Mini Project)",
          en: "Mini Project",
        },
        role: {
          ar: "منتج صغير يجمع مهارات الوحدة.",
          en: "A small product combining unit skills.",
        },
        detail: {
          ar: "منتج صغير يجمع مهارات الوحدة.",
          en: "A small product combining unit skills.",
        },
        examples: ["Mini Project"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الحدود (Limitations)",
          en: "Limitations",
        },
        role: {
          ar: "ما لا تستطيع البيانات قوله.",
          en: "What the data cannot say.",
        },
        detail: {
          ar: "ما لا تستطيع البيانات قوله.",
          en: "What the data cannot say.",
        },
        examples: ["Limitations"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "المصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "من أين البيانات ومتى جمعت.",
          en: "Where data came from and when.",
        },
        detail: {
          ar: "من أين البيانات ومتى جمعت.",
          en: "Where data came from and when.",
        },
        examples: ["Source"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "بوابة الوحدة (Unit Gate)",
          en: "Unit Gate",
        },
        role: {
          ar: "اختبار 60% قبل الوحدة التالية.",
          en: "60% exam before the next unit.",
        },
        detail: {
          ar: "اختبار 60% قبل الوحدة التالية.",
          en: "60% exam before the next unit.",
        },
        examples: ["Unit Gate"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — هيكل المشروع",
          en: "1 · Start here: easy example first — project skeleton",
        },
        body: {
          ar: "ابدأ بملف بيانات صغير تصنعه بنفسك حتى تتحكم فيه، ثم استبدله ببياناتك الحقيقية لاحقًا.",
          en: "Start with a small data file you make yourself so you control it; swap in real data later.",
        },
        nodeIndex: 0,
        payload: "Mini Project",
      },
      {
        title: {
          ar: "2 · رسم المقارنة: أعمدة مرتبة مبرزة",
          en: "2 · Comparison chart: sorted highlighted bars",
        },
        body: {
          ar: "جمّع حسب المنتج ورتّب وأبرز الأعلى بلون وبقية رمادية، بعنوان نتيجة ووحدة ومصدر.",
          en: "Aggregate by product, sort, highlight the top in color with gray rest, result title, unit, and source.",
        },
        nodeIndex: 1,
        payload: "Limitations",
      },
      {
        title: {
          ar: "3 · رسم الاتجاه وخلاصة ثلاث جمل",
          en: "3 · Trend chart and a three-sentence summary",
        },
        body: {
          ar: "اجمع المبيعات اليومية وارسم خطًا بنقاط؛ الفجوات الزمنية تبقى فجوات لا وصل كاذب.",
          en: "Aggregate daily sales and draw a line with markers; time gaps stay gaps, no false connection.",
        },
        nodeIndex: 2,
        payload: "Source",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "رسم لكل سؤال وعنوان يقول النتيجة",
          en: "One chart per question, title states result",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/bar-charts-grouped-stacked": {
    title: {
      ar: "محاكاة: الأعمدة (Bar Charts) بعمق",
      en: "Simulation: Bar charts in depth",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الأعمدة المجمعة (Grouped Bar)",
          en: "Grouped Bar",
        },
        role: {
          ar: "أعمدة متجاورة تقارن سلاسل لكل فئة.",
          en: "Side-by-side bars comparing series per category.",
        },
        detail: {
          ar: "أعمدة متجاورة تقارن سلاسل لكل فئة.",
          en: "Side-by-side bars comparing series per category.",
        },
        examples: ["Grouped Bar"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الأعمدة المكدسة (Stacked Bar)",
          en: "Stacked Bar",
        },
        role: {
          ar: "أجزاء متراكبة تري الكل وحصصه.",
          en: "Piled parts showing whole and shares.",
        },
        detail: {
          ar: "أجزاء متراكبة تري الكل وحصصه.",
          en: "Piled parts showing whole and shares.",
        },
        examples: ["Stacked Bar"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "خط الأساس (Baseline)",
          en: "Baseline",
        },
        role: {
          ar: "بداية المحور؛ صفر إلزامي للأعمدة.",
          en: "Axis start; zero mandatory for bars.",
        },
        detail: {
          ar: "بداية المحور؛ صفر إلزامي للأعمدة.",
          en: "Axis start; zero mandatory for bars.",
        },
        examples: ["Baseline"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "السلسلة (Series)",
          en: "Series",
        },
        role: {
          ar: "مجموعة قيم واحدة كسنة أو فرع.",
          en: "One set of values like a year or branch.",
        },
        detail: {
          ar: "مجموعة قيم واحدة كسنة أو فرع.",
          en: "One set of values like a year or branch.",
        },
        examples: ["Series"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — أفقي مرتب",
          en: "1 · Start here: easy example first — sorted horizontal",
        },
        body: {
          ar: "أسماء مدن طويلة نسبيًا: الأفقي يقرأ براحة. رتّب تصاعديًا في البيانات ليظهر الأكبر أعلى.",
          en: "Fairly long city names: horizontal reads comfortably. Sort ascending in data so the largest appears on top.",
        },
        nodeIndex: 0,
        payload: "Grouped Bar",
      },
      {
        title: {
          ar: "2 · مجمّع: سنتان جنبًا لجنب",
          en: "2 · Grouped: two years side by side",
        },
        body: {
          ar: "مواضع رقمية للفئات وإزاحة صغيرة لكل سلسلة وعرض عمود أضيق. وسيلة إيضاح تشرح اللونين.",
          en: "Numeric positions for categories, a small offset per series, narrower bars. A legend explains both colors.",
        },
        nodeIndex: 1,
        payload: "Stacked Bar",
      },
      {
        title: {
          ar: "3 · مكدّس ومكدّس 100%",
          en: "3 · Stacked and 100% stacked",
        },
        body: {
          ar: "bottom يضع الجزء الثاني فوق الأول. وللنسب اقسم كل جزء على مجموع عموده واضرب 100.",
          en: "bottom places the second part atop the first. For percentages divide each part by its column total times 100.",
        },
        nodeIndex: 2,
        payload: "Baseline",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "أفقي للأسماء الطويلة والفئات الكثيرة",
          en: "Horizontal for long names and many categories",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/line-charts-time-series": {
    title: {
      ar: "محاكاة: الخطوط (Line Charts) والسلاسل الزمنية (Time Series)",
      en: "Simulation: Line charts and time series",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "السلسلة الزمنية (Time Series)",
          en: "Time Series",
        },
        role: {
          ar: "قيم مرتبة بزمنها.",
          en: "Values ordered by time.",
        },
        detail: {
          ar: "قيم مرتبة بزمنها.",
          en: "Values ordered by time.",
        },
        examples: ["Time Series"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الاتجاه (Trend)",
          en: "Trend",
        },
        role: {
          ar: "الحركة العامة صعودًا أو هبوطًا.",
          en: "Overall up or down movement.",
        },
        detail: {
          ar: "الحركة العامة صعودًا أو هبوطًا.",
          en: "Overall up or down movement.",
        },
        examples: ["Trend"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "الموسمية (Seasonality)",
          en: "Seasonality",
        },
        role: {
          ar: "نمط يتكرر بانتظام زمني.",
          en: "A regularly repeating time pattern.",
        },
        detail: {
          ar: "نمط يتكرر بانتظام زمني.",
          en: "A regularly repeating time pattern.",
        },
        examples: ["Seasonality"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "المتوسط المتحرك (Moving Average)",
          en: "Moving Average",
        },
        role: {
          ar: "متوسط نافذة أخيرة ينعّم الضجيج.",
          en: "Recent-window mean smoothing noise.",
        },
        detail: {
          ar: "متوسط نافذة أخيرة ينعّم الضجيج.",
          en: "Recent-window mean smoothing noise.",
        },
        examples: ["Moving Average"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — أسبوع مبيعات",
          en: "1 · Start here: easy example first — a week of sales",
        },
        body: {
          ar: "تواريخ حقيقية على المحور ونقطة لكل يوم. لاحظ ذروة نهاية الأسبوع.",
          en: "Real dates on the axis, a marker per day. Notice the weekend peak.",
        },
        nodeIndex: 0,
        payload: "Time Series",
      },
      {
        title: {
          ar: "2 · فجوة صادقة بـNaN",
          en: "2 · An honest gap with NaN",
        },
        body: {
          ar: "يوم مغلق بلا بيانات: NaN يكسر الخط بدل وصل كاذب بين قبل وبعد.",
          en: "A closed day with no data: NaN breaks the line instead of a false bridge.",
        },
        nodeIndex: 1,
        payload: "Trend",
      },
      {
        title: {
          ar: "3 · متوسط متحرك مع الخام",
          en: "3 · Moving average with raw data",
        },
        body: {
          ar: "بيانات يومية متقلبة: الخام رمادي خفيف ومتوسط 7 أيام قوي يري الاتجاه والموسمية الأسبوعية تختفي.",
          en: "Wiggly daily data: raw light gray, 7-day average strong showing trend as weekly seasonality fades.",
        },
        nodeIndex: 2,
        payload: "Seasonality",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "الخط يري اتجاهًا وموسمية وضجيجًا",
          en: "Lines show trend, seasonality, noise",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/scatter-correlation": {
    title: {
      ar: "محاكاة: النقاط المبعثرة (Scatter Plot) والارتباط (Correlation) وحدوده",
      en: "Simulation: Scatter plots, correlation, and its limits",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "النقاط المبعثرة (Scatter Plot)",
          en: "Scatter Plot",
        },
        role: {
          ar: "نقطة لكل سجل بموضعين رقميين.",
          en: "One point per record at two numeric positions.",
        },
        detail: {
          ar: "نقطة لكل سجل بموضعين رقميين.",
          en: "One point per record at two numeric positions.",
        },
        examples: ["Scatter Plot"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الارتباط (Correlation)",
          en: "Correlation",
        },
        role: {
          ar: "تحرك رقمين معًا بنمط.",
          en: "Two numbers moving together in a pattern.",
        },
        detail: {
          ar: "تحرك رقمين معًا بنمط.",
          en: "Two numbers moving together in a pattern.",
        },
        examples: ["Correlation"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "القيمة الشاذة (Outlier)",
          en: "Outlier",
        },
        role: {
          ar: "نقطة بعيدة عن السحابة تحتاج تحقيقًا.",
          en: "A far point needing investigation.",
        },
        detail: {
          ar: "نقطة بعيدة عن السحابة تحتاج تحقيقًا.",
          en: "A far point needing investigation.",
        },
        examples: ["Outlier"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "السببية (Causation)",
          en: "Causation",
        },
        role: {
          ar: "أن يسبب تغيرٌ تغيرًا آخر فعلًا.",
          en: "One change actually causing another.",
        },
        detail: {
          ar: "أن يسبب تغيرٌ تغيرًا آخر فعلًا.",
          en: "One change actually causing another.",
        },
        examples: ["Causation"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — سعر وكمية",
          en: "1 · Start here: easy example first — price and quantity",
        },
        body: {
          ar: "كل نقطة منتج: سعره أفقيًا وكميته عموديًا. النمط هابط: سعر أعلى كمية أقل غالبًا.",
          en: "Each point a product: price horizontal, quantity vertical. Pattern falls: higher price, lower quantity.",
        },
        nodeIndex: 0,
        payload: "Scatter Plot",
      },
      {
        title: {
          ar: "2 · معامل الارتباط برقم واحد",
          en: "2 · Correlation coefficient in one number",
        },
        body: {
          ar: "corr في Pandas يعطي بيرسون بين عمودين. قرب -1 علاقة هابطة قوية مستقيمة، وقرب صفر لا علاقة مستقيمة.",
          en: "Pandas corr gives Pearson between two columns. Near -1 strong falling linear relation; near zero no linear relation.",
        },
        nodeIndex: 1,
        payload: "Correlation",
      },
      {
        title: {
          ar: "3 · حجم ولون نقطة لمتغير ثالث",
          en: "3 · Point size and color for a third variable",
        },
        body: {
          ar: "الفقاعة (Bubble Chart) مبعثر بحجم نقطة لمتغير ثالث كالإيراد، ولون لفئة. لا تزد عن ذلك حتى لا يعمى الرسم.",
          en: "A bubble chart is a scatter with point size for a third variable like revenue, color for category. No more, or the chart blinds.",
        },
        nodeIndex: 2,
        payload: "Outlier",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "نقطة لكل سجل بلا خط وصل",
          en: "One point per record, no connecting line",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/distribution-histogram-box": {
    title: {
      ar: "محاكاة: التوزيع (Distribution)",
      en: "Simulation: Distribution",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المدرج التكراري (Histogram)",
          en: "Histogram",
        },
        role: {
          ar: "أعمدة تعدّ القيم في فئات.",
          en: "Bars counting values in bins.",
        },
        detail: {
          ar: "أعمدة تعدّ القيم في فئات.",
          en: "Bars counting values in bins.",
        },
        examples: ["Histogram"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "فئات المدرج (Bins)",
          en: "Bins",
        },
        role: {
          ar: "تقسيمات مجال القيم للعدّ.",
          en: "Value-range divisions for counting.",
        },
        detail: {
          ar: "تقسيمات مجال القيم للعدّ.",
          en: "Value-range divisions for counting.",
        },
        examples: ["Bins"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "الوسيط (Median)",
          en: "Median",
        },
        role: {
          ar: "القيمة الوسطى بعد الترتيب.",
          en: "Middle value after ordering.",
        },
        detail: {
          ar: "القيمة الوسطى بعد الترتيب.",
          en: "Middle value after ordering.",
        },
        examples: ["Median"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "الالتواء (Skew)",
          en: "Skew",
        },
        role: {
          ar: "ذيل طويل في جهة يشد المتوسط.",
          en: "A long tail on one side pulling the mean.",
        },
        detail: {
          ar: "ذيل طويل في جهة يشد المتوسط.",
          en: "A long tail on one side pulling the mean.",
        },
        examples: ["Skew"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — درجات فصل",
          en: "1 · Start here: easy example first — class grades",
        },
        body: {
          ar: "درجات عشرين طالبًا في مدرج: ترى التجمع حول السبعينات وذيلًا يسارًا.",
          en: "Twenty students' grades in a histogram: clustering in the seventies, a left tail.",
        },
        nodeIndex: 0,
        payload: "Histogram",
      },
      {
        title: {
          ar: "2 · متوسط ووسيط وخطان على الرسم",
          en: "2 · Mean and median lines on the chart",
        },
        body: {
          ar: "ارسم خطين عموديين للمتوسط والوسيط؛ تقاربهما يعني تماثلًا تقريبًا وابتعادهما التواء.",
          en: "Draw vertical lines for mean and median; closeness means near symmetry, distance means skew.",
        },
        nodeIndex: 1,
        payload: "Bins",
      },
      {
        title: {
          ar: "3 · صندوق لمقارنة مجموعتين",
          en: "3 · Box plot comparing two groups",
        },
        body: {
          ar: "صندوقا درجات فصلين: قارن الوسيط وارتفاع الصندوق (الانتشار) والشاذات بنظرة واحدة.",
          en: "Two class grade boxes: compare median, box height (spread), and outliers at a glance.",
        },
        nodeIndex: 2,
        payload: "Median",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "التوزيع مركز وانتشار وشكل وذيول",
          en: "Distribution is center, spread, shape, tails",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/part-to-whole-pie-treemap": {
    title: {
      ar: "محاكاة: الجزء من الكل (Part to Whole)",
      en: "Simulation: Part to whole",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الرسم الدائري (Pie Chart)",
          en: "Pie Chart",
        },
        role: {
          ar: "شرائح زواياها بنسب الحصص.",
          en: "Slices with angles proportional to shares.",
        },
        detail: {
          ar: "شرائح زواياها بنسب الحصص.",
          en: "Slices with angles proportional to shares.",
        },
        examples: ["Pie Chart"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "رسم الدونات (Donut Chart)",
          en: "Donut Chart",
        },
        role: {
          ar: "دائرة بفراغ وسطي لرقم الكل.",
          en: "Pie with center hole for the total.",
        },
        detail: {
          ar: "دائرة بفراغ وسطي لرقم الكل.",
          en: "Pie with center hole for the total.",
        },
        examples: ["Donut Chart"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "الخريطة الشجرية (Treemap)",
          en: "Treemap",
        },
        role: {
          ar: "مستطيلات متداخلة لهرمية وحصص.",
          en: "Nested rectangles for hierarchy and shares.",
        },
        detail: {
          ar: "مستطيلات متداخلة لهرمية وحصص.",
          en: "Nested rectangles for hierarchy and shares.",
        },
        examples: ["Treemap"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "الحصة (Share)",
          en: "Share",
        },
        role: {
          ar: "جزء من كل كنسبة مئوية.",
          en: "Part of a whole as a percentage.",
        },
        detail: {
          ar: "جزء من كل كنسبة مئوية.",
          en: "Part of a whole as a percentage.",
        },
        examples: ["Share"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — دائرة ثلاث حصص",
          en: "1 · Start here: easy example first — three-share pie",
        },
        body: {
          ar: "ثلاث فئات وحصة مهيمنة: حالة الدائرة المثالية. نسب مكتوبة على الشرائح.",
          en: "Three categories, one dominant: the pie's ideal case. Percentages written on slices.",
        },
        nodeIndex: 0,
        payload: "Pie Chart",
      },
      {
        title: {
          ar: "2 · البديل الأقوى: أعمدة حصص مرتبة",
          en: "2 · Stronger alternative: sorted share bars",
        },
        body: {
          ar: "نفس البيانات أعمدة أفقية مرتبة بنسب مكتوبة؛ المقارنة أدق والترتيب فوري.",
          en: "Same data as sorted horizontal bars with percent labels; comparison is precise, ranking instant.",
        },
        nodeIndex: 1,
        payload: "Donut Chart",
      },
      {
        title: {
          ar: "3 · حصص عبر مجموعات: مكدس 100% أفقي",
          en: "3 · Shares across groups: horizontal 100% stacked",
        },
        body: {
          ar: "تركيب مبيعات فرعين في شريطين أفقيين طولهما 100%؛ مقارنة الحصص مباشرة.",
          en: "Sales mix of two branches in two horizontal 100% bars; share comparison is direct.",
        },
        nodeIndex: 2,
        payload: "Treemap",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "الدائرة لفئات قليلة وحصة مهيمنة فقط",
          en: "Pie only for few categories, dominant share",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/maps-geospatial-choropleth": {
    title: {
      ar: "محاكاة: الخرائط (Maps) والبيانات الجغرافية",
      en: "Simulation: Maps and geospatial data",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الخريطة الملونة (Choropleth)",
          en: "Choropleth",
        },
        role: {
          ar: "مناطق ملونة بقيمها على تدرج.",
          en: "Regions colored by value on a gradient.",
        },
        detail: {
          ar: "مناطق ملونة بقيمها على تدرج.",
          en: "Regions colored by value on a gradient.",
        },
        examples: ["Choropleth"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "التطبيع (Normalization)",
          en: "Normalization",
        },
        role: {
          ar: "قسمة على حجم للحصول على معدل عادل.",
          en: "Dividing by size for a fair rate.",
        },
        detail: {
          ar: "قسمة على حجم للحصول على معدل عادل.",
          en: "Dividing by size for a fair rate.",
        },
        examples: ["Normalization"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "المعدل (Rate)",
          en: "Rate",
        },
        role: {
          ar: "عدد لكل وحدة سكان ك100 ألف.",
          en: "Count per population unit like 100k.",
        },
        detail: {
          ar: "عدد لكل وحدة سكان ك100 ألف.",
          en: "Count per population unit like 100k.",
        },
        examples: ["Rate"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "شريط الألوان (Colorbar)",
          en: "Colorbar",
        },
        role: {
          ar: "مفتاح يربط اللون برقم ووحدة.",
          en: "Key linking color to number and unit.",
        },
        detail: {
          ar: "مفتاح يربط اللون برقم ووحدة.",
          en: "Key linking color to number and unit.",
        },
        examples: ["Colorbar"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — معدل قبل الخريطة",
          en: "1 · Start here: easy example first — rate before map",
        },
        body: {
          ar: "قبل أي خريطة احسب المعدل: مدينة أ إصابات أكثر عددًا لكن معدلها أقل من ب الصغيرة.",
          en: "Before any map compute rates: city A has more cases but a lower rate than small city B.",
        },
        nodeIndex: 0,
        payload: "Choropleth",
      },
      {
        title: {
          ar: "2 · خريطة شبكية مبسطة بتدرج وشريط ألوان",
          en: "2 · Simplified grid map with gradient and colorbar",
        },
        body: {
          ar: "بدون مكتبات جغرافية ثقيلة: شبكة مربعات تمثل مناطق، لونها بالمعدل، وشريط ألوان بوحدة. الفكرة نفسها في خرائط حقيقية بملفات حدود.",
          en: "Without heavy geo libraries: a grid of squares as regions, colored by rate, with a unit colorbar. Real maps with boundary files follow the same idea.",
        },
        nodeIndex: 1,
        payload: "Normalization",
      },
      {
        title: {
          ar: "3 · نقاط مواقع وحجم بقيمة",
          en: "3 · Location points sized by value",
        },
        body: {
          ar: "فروع على إحداثيات: نقطة لكل فرع وحجمها مبيعاته ولونها منطقته. خريطة نقاط تجيب أين تتركز الفروع؟",
          en: "Branches at coordinates: a point per branch, size by sales, color by region. A point map answers where branches cluster.",
        },
        nodeIndex: 2,
        payload: "Rate",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "الخريطة الملونة لون لكل منطقة بقيمتها",
          en: "Choropleth colors each region by value",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/heatmaps-small-multiples-advanced-choice": {
    title: {
      ar: "محاكاة: خرائط حرارية (Heatmaps) ولوحات صغيرة (Small Multiples) وإعادة صنع رسم سيئ",
      en: "Simulation: Heatmaps, small multiples, and remaking a bad chart",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الخريطة الحرارية (Heatmap)",
          en: "Heatmap",
        },
        role: {
          ar: "جدول خلاياه ملونة بقيمها.",
          en: "Table with cells colored by value.",
        },
        detail: {
          ar: "جدول خلاياه ملونة بقيمها.",
          en: "Table with cells colored by value.",
        },
        examples: ["Heatmap"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "اللوحات الصغيرة (Small Multiples)",
          en: "Small Multiples",
        },
        role: {
          ar: "رسوم متكررة بنفس المقاييس لمجموعات.",
          en: "Repeated same-scale charts for groups.",
        },
        detail: {
          ar: "رسوم متكررة بنفس المقاييس لمجموعات.",
          en: "Repeated same-scale charts for groups.",
        },
        examples: ["Small Multiples"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "المقاييس الموحدة (Shared Scales)",
          en: "Shared Scales",
        },
        role: {
          ar: "حدود محاور متطابقة للمقارنة العادلة.",
          en: "Identical axis limits for fair comparison.",
        },
        detail: {
          ar: "حدود محاور متطابقة للمقارنة العادلة.",
          en: "Identical axis limits for fair comparison.",
        },
        examples: ["Shared Scales"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "إعادة صنع الرسم (Chart Remake)",
          en: "Chart Remake",
        },
        role: {
          ar: "تشخيص ازدحام وإعادة بناء بوضوح.",
          en: "Diagnosing clutter and rebuilding clearly.",
        },
        detail: {
          ar: "تشخيص ازدحام وإعادة بناء بوضوح.",
          en: "Diagnosing clutter and rebuilding clearly.",
        },
        examples: ["Chart Remake"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — حرارة أسبوع",
          en: "1 · Start here: easy example first — week heatmap",
        },
        body: {
          ar: "صفوف أيام وأعمدة فترات: أغمق خلية ذروة مبيعات. اكتب القيم داخل الخلايا لقراءة دقيقة.",
          en: "Rows days, columns periods: darkest cell is the sales peak. Write values inside cells for precision.",
        },
        nodeIndex: 0,
        payload: "Heatmap",
      },
      {
        title: {
          ar: "2 · لوحات صغيرة بمقاييس موحدة",
          en: "2 · Small multiples with shared scales",
        },
        body: {
          ar: "خط لكل فرع في لوحته بنفس حدود المحور العمودي؛ شكل النمو يقارن بعدل.",
          en: "One line per branch in its panel with identical y-limits; growth shapes compare fairly.",
        },
        nodeIndex: 1,
        payload: "Small Multiples",
      },
      {
        title: {
          ar: "3 · إعادة صنع: من مزدحم إلى واضح",
          en: "3 · Remake: from cluttered to clear",
        },
        body: {
          ar: "رسم سيئ: دائرة عشر فئات بألوان قوس قزح وعنوان «بيانات». الإعادة: أعمدة أفقية مرتبة بلون واحد مبرز وعنوان نتيجة.",
          en: "Bad chart: ten-category rainbow pie titled 'Data'. Remake: sorted horizontal bars, one highlight color, result title.",
        },
        nodeIndex: 2,
        payload: "Shared Scales",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "الحرارة جدول ملون لنمط صف×عمود",
          en: "Heatmap is a colored row×column table",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/storytelling-with-data": {
    title: {
      ar: "محاكاة: سرد القصة بالبيانات (Storytelling)",
      en: "Simulation: Storytelling with data",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "سرد القصة بالبيانات (Data Storytelling)",
          en: "Data Storytelling",
        },
        role: {
          ar: "ترتيب أدلة بصرية من سؤال لقرار.",
          en: "Arranging visual evidence from question to decision.",
        },
        detail: {
          ar: "ترتيب أدلة بصرية من سؤال لقرار.",
          en: "Arranging visual evidence from question to decision.",
        },
        examples: ["Data Storytelling"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "عنوان النتيجة (Result Title)",
          en: "Result Title",
        },
        role: {
          ar: "عنوان يخبر بما وجدته لا بموضوعه.",
          en: "Title stating the finding, not the topic.",
        },
        detail: {
          ar: "عنوان يخبر بما وجدته لا بموضوعه.",
          en: "Title stating the finding, not the topic.",
        },
        examples: ["Result Title"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "الحبر الزخرفي الزائد (Chartjunk)",
          en: "Chartjunk",
        },
        role: {
          ar: "زخرفة لا تحمل معلومة.",
          en: "Decoration carrying no information.",
        },
        detail: {
          ar: "زخرفة لا تحمل معلومة.",
          en: "Decoration carrying no information.",
        },
        examples: ["Chartjunk"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "التنظيف البصري (Decluttering)",
          en: "Decluttering",
        },
        role: {
          ar: "حذف عناصر لا تخدم القراءة.",
          en: "Removing elements not serving reading.",
        },
        detail: {
          ar: "حذف عناصر لا تخدم القراءة.",
          en: "Removing elements not serving reading.",
        },
        examples: ["Decluttering"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — قبل وبعد العنوان",
          en: "1 · Start here: easy example first — before/after title",
        },
        body: {
          ar: "نفس الخط بعنوانين: موضوع ثم نتيجة مع تعليق على نقطة الهبوط. اشعر بفرق القراءة.",
          en: "Same line, two titles: topic then result with an annotation at the drop. Feel the reading difference.",
        },
        nodeIndex: 0,
        payload: "Data Storytelling",
      },
      {
        title: {
          ar: "2 · تنظيف بصري خطوة خطوة",
          en: "2 · Visual decluttering step by step",
        },
        body: {
          ar: "احذف إطارين علويًا وأيمن، خفف الشبكة، وحّد اللون وأبرز الرسالة، سمِّ مباشرة. كل حذف يزيد وضوحًا.",
          en: "Remove top/right spines, lighten grid, unify color with one highlight, label directly. Each removal adds clarity.",
        },
        nodeIndex: 1,
        payload: "Result Title",
      },
      {
        title: {
          ar: "3 · قوس قصة في ثلاث شرائح",
          en: "3 · Story arc in three slides",
        },
        body: {
          ar: "شريحة سياق: مبيعات مستقرة. توتر: هبوط بعد سعر. قرار: تجربة سعر وسط وقياس. كل شريحة رسم واحد ورسالة واحدة.",
          en: "Context slide: stable sales. Tension: drop after price. Decision: test a middle price and measure. One chart, one message per slide.",
        },
        nodeIndex: 2,
        payload: "Chartjunk",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "رسالة واحدة في جملة برقم",
          en: "One message in a sentence with a number",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/interactive-charts-plotly": {
    title: {
      ar: "محاكاة: الرسوم التفاعلية (Interactive Charts) بـPlotly",
      en: "Simulation: Interactive charts with Plotly",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الرسم التفاعلي (Interactive Chart)",
          en: "Interactive Chart",
        },
        role: {
          ar: "رسم يستجيب لمرور ونقر وتكبير القارئ.",
          en: "Chart responding to reader hover/click/zoom.",
        },
        detail: {
          ar: "رسم يستجيب لمرور ونقر وتكبير القارئ.",
          en: "Chart responding to reader hover/click/zoom.",
        },
        examples: ["Interactive Chart"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "تلميح المرور (Hover Tooltip)",
          en: "Hover Tooltip",
        },
        role: {
          ar: "صندوق قيم يظهر عند مرور المؤشر.",
          en: "Value box appearing on cursor hover.",
        },
        detail: {
          ar: "صندوق قيم يظهر عند مرور المؤشر.",
          en: "Value box appearing on cursor hover.",
        },
        examples: ["Hover Tooltip"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "واجهة Plotly المختصرة (Plotly Express)",
          en: "Plotly Express",
        },
        role: {
          ar: "أوامر قصيرة لرسوم تفاعلية من جدول.",
          en: "Short commands for interactive charts from a table.",
        },
        detail: {
          ar: "أوامر قصيرة لرسوم تفاعلية من جدول.",
          en: "Short commands for interactive charts from a table.",
        },
        examples: ["Plotly Express"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "التصفية (Filter)",
          en: "Filter",
        },
        role: {
          ar: "إخفاء أو إظهار سلاسل باختيار القارئ.",
          en: "Hiding/showing series by reader choice.",
        },
        detail: {
          ar: "إخفاء أو إظهار سلاسل باختيار القارئ.",
          en: "Hiding/showing series by reader choice.",
        },
        examples: ["Filter"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — أعمدة تفاعلية",
          en: "1 · Start here: easy example first — interactive bars",
        },
        body: {
          ar: "ثبّت plotly بـpip ثم ابن أعمدة من DataFrame بسطر واحد تقريبًا واحفظ HTML وافتحه بمتصفحك ومرّر فوق الأعمدة.",
          en: "Install plotly with pip, build bars from a DataFrame in about one line, save HTML, open in your browser, and hover the bars.",
        },
        nodeIndex: 0,
        payload: "Interactive Chart",
      },
      {
        title: {
          ar: "2 · خطوط ملونة وتلميح غني وتصفية",
          en: "2 · Colored lines, rich hover, and filtering",
        },
        body: {
          ar: "color باسم عمود يفصل السلاسل بألوان ووسيلة إيضاح قابلة للنقر للتصفية.",
          en: "color by column name splits series with colors and a clickable legend for filtering.",
        },
        nodeIndex: 1,
        payload: "Hover Tooltip",
      },
      {
        title: {
          ar: "3 · مبعثر تفاعلي وتكبير منطقة مزدحمة",
          en: "3 · Interactive scatter and zooming a crowded region",
        },
        body: {
          ar: "نقاط كثيرة متداخلة: التكبير بالسحب وتلميح كل نقطة يجعل الاستكشاف ممكنًا حيث الثابت يعمى.",
          en: "Many overlapping points: drag-zoom and per-point hover make exploration possible where static blinds.",
        },
        nodeIndex: 2,
        payload: "Plotly Express",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "تلميح وتصفية وتكبير بيد القارئ",
          en: "Hover, filter, zoom in reader's hands",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/dashboards-streamlit": {
    title: {
      ar: "محاكاة: لوحات المعلومات (Dashboards) بـStreamlit",
      en: "Simulation: Dashboards with Streamlit",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "لوحة المعلومات (Dashboard)",
          en: "Dashboard",
        },
        role: {
          ar: "صفحة مؤشرات ورسوم لمتابعة حالة بنظرة.",
          en: "One page of indicators/charts monitoring status at a glance.",
        },
        detail: {
          ar: "صفحة مؤشرات ورسوم لمتابعة حالة بنظرة.",
          en: "One page of indicators/charts monitoring status at a glance.",
        },
        examples: ["Dashboard"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "مؤشر الأداء الرئيسي (KPI)",
          en: "KPI",
        },
        role: {
          ar: "رقم مهم مقارن بهدف أو فترة سابقة.",
          en: "Key number compared with target or previous period.",
        },
        detail: {
          ar: "رقم مهم مقارن بهدف أو فترة سابقة.",
          en: "Key number compared with target or previous period.",
        },
        examples: ["KPI"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "مكتبة لوحات Python (Streamlit)",
          en: "Streamlit",
        },
        role: {
          ar: "تحول سكربت Python لصفحة ويب تفاعلية.",
          en: "Turns a Python script into an interactive web page.",
        },
        detail: {
          ar: "تحول سكربت Python لصفحة ويب تفاعلية.",
          en: "Turns a Python script into an interactive web page.",
        },
        examples: ["Streamlit"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "الفلتر الجانبي (Sidebar Filter)",
          en: "Sidebar Filter",
        },
        role: {
          ar: "أداة اختيار جانبية تصفي العرض.",
          en: "Side selection tool filtering the view.",
        },
        detail: {
          ar: "أداة اختيار جانبية تصفي العرض.",
          en: "Side selection tool filtering the view.",
        },
        examples: ["Sidebar Filter"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — أول لوحة",
          en: "1 · Start here: easy example first — first dashboard",
        },
        body: {
          ar: "ثبّت streamlit بـpip واحفظ app.py وشغّله بـstreamlit run app.py فيفتح متصفحك محليًا.",
          en: "Install streamlit with pip, save app.py, run streamlit run app.py; your browser opens locally.",
        },
        nodeIndex: 0,
        payload: "Dashboard",
      },
      {
        title: {
          ar: "2 · بطاقات مؤشرات بمقارنة",
          en: "2 · KPI cards with comparison",
        },
        body: {
          ar: "st.metric يعرض رقمًا ودلتا تغير عن فترة سابقة في بطاقة. ثلاث بطاقات في أعمدة أعلى اللوحة.",
          en: "st.metric shows a number and change delta vs previous period in a card. Three cards in columns atop the dashboard.",
        },
        nodeIndex: 1,
        payload: "KPI",
      },
      {
        title: {
          ar: "3 · فلتر جانبي يحدث الرسم",
          en: "3 · Sidebar filter updating the chart",
        },
        body: {
          ar: "selectbox في الشريط الجانبي يختار فرعًا فيصفى الجدول ويتحدث الرسم والمؤشرات عند إعادة التشغيل التلقائية.",
          en: "A sidebar selectbox picks a branch; the table filters and chart/KPIs update on automatic rerun.",
        },
        nodeIndex: 2,
        payload: "Streamlit",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "لوحة غرفة مراقبة لا تقرير قصة",
          en: "Dashboard is a control room, not a story report",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/dashboard-design-performance-sharing": {
    title: {
      ar: "محاكاة: تصميم اللوحات وأداؤها ومشاركتها",
      en: "Simulation: Dashboard design, performance, and sharing",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "التخزين المؤقت (Caching)",
          en: "Caching",
        },
        role: {
          ar: "حفظ نتيجة ثقيلة لإعادة استخدامها.",
          en: "Storing a heavy result for reuse.",
        },
        detail: {
          ar: "حفظ نتيجة ثقيلة لإعادة استخدامها.",
          en: "Storing a heavy result for reuse.",
        },
        examples: ["Caching"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "عمر التخزين (TTL)",
          en: "TTL",
        },
        role: {
          ar: "مدة صلاحية المحفوظ قبل تحديثه.",
          en: "How long cached data stays valid.",
        },
        detail: {
          ar: "مدة صلاحية المحفوظ قبل تحديثه.",
          en: "How long cached data stays valid.",
        },
        examples: ["TTL"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "الاتجاه يمينًا لليسار (RTL)",
          en: "RTL",
        },
        role: {
          ar: "ترتيب واجهة العربية من اليمين.",
          en: "Arabic interface direction from the right.",
        },
        detail: {
          ar: "ترتيب واجهة العربية من اليمين.",
          en: "Arabic interface direction from the right.",
        },
        examples: ["RTL"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "متغير البيئة (Environment Variable)",
          en: "Environment Variable",
        },
        role: {
          ar: "قيمة خارج الشيفرة كسر أو إعداد.",
          en: "Value outside code, like a secret or setting.",
        },
        detail: {
          ar: "قيمة خارج الشيفرة كسر أو إعداد.",
          en: "Value outside code, like a secret or setting.",
        },
        examples: ["Environment Variable"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — تخزين مؤقت",
          en: "1 · Start here: easy example first — caching",
        },
        body: {
          ar: "دالة قراءة مزينة بـcache_data تنفذ مرة ثم تعيد النتيجة المحفوظة عند كل تفاعل.",
          en: "A load function decorated with cache_data runs once, then returns the stored result each interaction.",
        },
        nodeIndex: 0,
        payload: "Caching",
      },
      {
        title: {
          ar: "2 · تجميع مسبق لبيانات كبيرة",
          en: "2 · Pre-aggregating big data",
        },
        body: {
          ar: "مليون صف خام لا يرسل للمتصفح؛ جمّع في Pandas لقيم لكل فئة ثم ارسم الملخص الصغير.",
          en: "A million raw rows should not ship to the browser; aggregate in Pandas to per-category values and chart the small summary.",
        },
        nodeIndex: 1,
        payload: "TTL",
      },
      {
        title: {
          ar: "3 · أسرار من البيئة لا الشيفرة",
          en: "3 · Secrets from environment, not code",
        },
        body: {
          ar: "اقرأ سرًا من متغير بيئة ولا تطبعه ولا تحفظه في Git. في النشر السحابي مدير أسرار المنصة مكانه.",
          en: "Read a secret from an environment variable; never print it or commit it. In cloud publishing, the platform secret manager is its home.",
        },
        nodeIndex: 2,
        payload: "RTL",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "تخزين مؤقت بـttl سرعة وحداثة",
          en: "Cache with ttl: speed and freshness",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/ethics-misleading-charts-privacy": {
    title: {
      ar: "محاكاة: الأخلاقيات (Ethics)",
      en: "Simulation: Ethics",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الرسم المضلل (Misleading Chart)",
          en: "Misleading Chart",
        },
        role: {
          ar: "أرقام صحيحة وانطباع كاذب.",
          en: "Correct numbers, false impression.",
        },
        detail: {
          ar: "أرقام صحيحة وانطباع كاذب.",
          en: "Correct numbers, false impression.",
        },
        examples: ["Misleading Chart"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "انتقاء البيانات (Cherry-Picking)",
          en: "Cherry-Picking",
        },
        role: {
          ar: "اختيار ما يؤيد القصة وإخفاء الباقي.",
          en: "Selecting supporting data, hiding the rest.",
        },
        detail: {
          ar: "اختيار ما يؤيد القصة وإخفاء الباقي.",
          en: "Selecting supporting data, hiding the rest.",
        },
        examples: ["Cherry-Picking"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "المحور المزدوج (Dual Axis)",
          en: "Dual Axis",
        },
        role: {
          ar: "مقياسان على رسم واحد قد يوهمَان بارتباط.",
          en: "Two scales on one chart, may fake correlation.",
        },
        detail: {
          ar: "مقياسان على رسم واحد قد يوهمَان بارتباط.",
          en: "Two scales on one chart, may fake correlation.",
        },
        examples: ["Dual Axis"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "الخصوصية (Privacy)",
          en: "Privacy",
        },
        role: {
          ar: "حماية هوية الأفراد وبياناتهم الحساسة.",
          en: "Protecting individual identity and sensitive data.",
        },
        detail: {
          ar: "حماية هوية الأفراد وبياناتهم الحساسة.",
          en: "Protecting individual identity and sensitive data.",
        },
        examples: ["Privacy"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — محور مقصوص وإصلاحه",
          en: "1 · Start here: easy example first — truncated axis and fix",
        },
        body: {
          ar: "قيما 95 و100 بمحور يبدأ 90 يبدو الفرق مضاعفًا. الإصلاح صفر للأعمدة أو نقاط بمحور معلن.",
          en: "Values 95 and 100 with axis from 90 look doubled. Fix: zero for bars or dots with declared axis.",
        },
        nodeIndex: 0,
        payload: "Misleading Chart",
      },
      {
        title: {
          ar: "2 · انتقاء فترة مقابل سياق كامل",
          en: "2 · Cherry-picked period vs full context",
        },
        body: {
          ar: "هبوط شهر منتقى يخفي نمو سنة. اعرض السنة وعلّم الشهر داخل سياقه.",
          en: "A cherry-picked month's drop hides a year's growth. Show the year and mark the month in context.",
        },
        nodeIndex: 1,
        payload: "Cherry-Picking",
      },
      {
        title: {
          ar: "3 · خصوصية: تجميع قبل النشر",
          en: "3 · Privacy: aggregate before publishing",
        },
        body: {
          ar: "رواتب أفراد لا تنشر نقاطًا؛ متوسطات أقسام كبيرة الحجم تنشر. مجموعة صغيرة جدًا قد تكشف فردًا.",
          en: "Individual salaries are not published as points; large-department means are. A tiny group can expose a person.",
        },
        nodeIndex: 2,
        payload: "Dual Axis",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "الأمانة انطباع صادق لا رقم صحيح فقط",
          en: "Honesty is true impression, not just correct numbers",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/professional-workflow-portfolio": {
    title: {
      ar: "محاكاة: سير عمل مهني (Professional Workflow)",
      en: "Simulation: Professional workflow",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "قابلية إعادة الإنتاج (Reproducibility)",
          en: "Reproducibility",
        },
        role: {
          ar: "تشغيل السكربت يعطي الناتج نفسه.",
          en: "Running the script gives identical output.",
        },
        detail: {
          ar: "تشغيل السكربت يعطي الناتج نفسه.",
          en: "Running the script gives identical output.",
        },
        examples: ["Reproducibility"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "قاموس البيانات (Data Dictionary)",
          en: "Data Dictionary",
        },
        role: {
          ar: "شرح معنى ووحدة ومصدر كل عمود.",
          en: "Meaning, unit, source of every column.",
        },
        detail: {
          ar: "شرح معنى ووحدة ومصدر كل عمود.",
          en: "Meaning, unit, source of every column.",
        },
        examples: ["Data Dictionary"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "أدوات ذكاء الأعمال (BI Tools)",
          en: "BI Tools",
        },
        role: {
          ar: "لوحات سحب وإفلات كTableau وPower BI.",
          en: "Drag-drop dashboards like Tableau/Power BI.",
        },
        detail: {
          ar: "لوحات سحب وإفلات كTableau وPower BI.",
          en: "Drag-drop dashboards like Tableau/Power BI.",
        },
        examples: ["BI Tools"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "معرض الأعمال (Portfolio)",
          en: "Portfolio",
        },
        role: {
          ar: "قصص بيانات كاملة تثبت المهارة.",
          en: "Complete data stories proving skill.",
        },
        detail: {
          ar: "قصص بيانات كاملة تثبت المهارة.",
          en: "Complete data stories proving skill.",
        },
        examples: ["Portfolio"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — هيكل وسكربت",
          en: "1 · Start here: easy example first — structure and script",
        },
        body: {
          ar: "مجلدات data وscripts وoutputs وملف README يشرح التشغيل. سكربت واحد من قراءة لحفظ.",
          en: "Folders data, scripts, outputs, and a README explaining how to run. One script from load to save.",
        },
        nodeIndex: 0,
        payload: "Reproducibility",
      },
      {
        title: {
          ar: "2 · قاموس بيانات وفحص جودة آلي",
          en: "2 · Data dictionary and automated quality checks",
        },
        body: {
          ar: "قاموس في جدول يطبع مع المشروع، وفحوص assert توقف النشر عند كسر قاعدة: لا مفقود، حصص تجمع 100.",
          en: "A dictionary table shipped with the project, and assert checks stopping publication when a rule breaks: no missing, shares sum to 100.",
        },
        nodeIndex: 1,
        payload: "Data Dictionary",
      },
      {
        title: {
          ar: "3 · كود أم BI؟ قرار بمعايير",
          en: "3 · Code or BI? A criteria decision",
        },
        body: {
          ar: "اسأل عن الجمهور والتحديث والتخصيص والمراجعة. لوحة فريق يومية بـBI، تحليل عميق مؤتمت بالكود.",
          en: "Ask about audience, refresh, customization, and review. Daily team dashboard in BI; deep automated analysis in code.",
        },
        nodeIndex: 2,
        payload: "BI Tools",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "سكربت واحد يعيد إنتاج كل شيء",
          en: "One script reproduces everything",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-visualization/capstone-data-story-dashboard": {
    title: {
      ar: "محاكاة: المشروع الختامي (Capstone)",
      en: "Simulation: Capstone",
    },
    intro: {
      ar: "انقر كل عقدة لتتعرف المصطلح، ثم شغّل الخطوات لتتبع رحلة الدرس من السؤال إلى القرار.",
      en: "Click each node to learn the term, then play the steps to follow the lesson journey from question to decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المشروع الختامي (Capstone)",
          en: "Capstone",
        },
        role: {
          ar: "منتج دمج شامل لمهارات الكورس.",
          en: "Integrating product of whole-course skills.",
        },
        detail: {
          ar: "منتج دمج شامل لمهارات الكورس.",
          en: "Integrating product of whole-course skills.",
        },
        examples: ["Capstone"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "روبرك التقييم (Rubric)",
          en: "Rubric",
        },
        role: {
          ar: "معايير معلنة بنقاط لكل جزء.",
          en: "Declared criteria with points per part.",
        },
        detail: {
          ar: "معايير معلنة بنقاط لكل جزء.",
          en: "Declared criteria with points per part.",
        },
        examples: ["Rubric"],
        hue: 160,
      },
      {
        id: "n2",
        label: {
          ar: "شهادة الإتمام (Certificate)",
          en: "Certificate",
        },
        role: {
          ar: "إثبات اجتياز بوابات وامتحان ومشروع.",
          en: "Proof of passing gates, exam, and project.",
        },
        detail: {
          ar: "إثبات اجتياز بوابات وامتحان ومشروع.",
          en: "Proof of passing gates, exam, and project.",
        },
        examples: ["Certificate"],
        hue: 35,
      },
      {
        id: "n3",
        label: {
          ar: "لوحة القرار (Decision Dashboard)",
          en: "Decision Dashboard",
        },
        role: {
          ar: "لوحة متابعة تدعم قرارًا متكررًا.",
          en: "Monitoring dashboard supporting repeated decisions.",
        },
        detail: {
          ar: "لوحة متابعة تدعم قرارًا متكررًا.",
          en: "Monitoring dashboard supporting repeated decisions.",
        },
        examples: ["Decision Dashboard"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ من هنا: مثال سهل أولًا — خطة مشروع في صفحة",
          en: "1 · Start here: easy example first — one-page project plan",
        },
        body: {
          ar: "اكتب خطتك قبل البيانات: سؤال وقرار وجمهور وثلاثة رسوم مخططة ومصدر بيانات.",
          en: "Write your plan before data: question, decision, audience, three planned charts, data source.",
        },
        nodeIndex: 0,
        payload: "Capstone",
      },
      {
        title: {
          ar: "2 · هيكل سكربت المشروع الكامل",
          en: "2 · Full project script skeleton",
        },
        body: {
          ar: "سكربت واحد: قراءة وتنظيف وفحوص وتجميع ورسوم وحفظ ولوحة. شغّله من الصفر قبل التسليم.",
          en: "One script: load, clean, checks, aggregate, charts, save, dashboard. Run it from scratch before delivery.",
        },
        nodeIndex: 1,
        payload: "Rubric",
      },
      {
        title: {
          ar: "3 · تقييم ذاتي بالروبرك قبل التسليم",
          en: "3 · Self-grading with the rubric before delivery",
        },
        body: {
          ar: "قيّم نفسك بصدق على المعايير الخمسة واصلح أضعفها أولًا؛ غالبًا الحدود والقصة لا الرسوم.",
          en: "Grade yourself honestly on five criteria and fix the weakest first; usually limits/story, not charts.",
        },
        nodeIndex: 2,
        payload: "Certificate",
      },
      {
        title: {
          ar: "4 · الخلاصة والقرار",
          en: "4 · Takeaway and decision",
        },
        body: {
          ar: "مشروع قرار لا معرض صور",
          en: "A decision project, not an image gallery",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
};
