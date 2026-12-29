import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Tableau lesson, keyed by course/lesson slug. */
export const tableauLessonInteractives: Record<string, LessonInteractive> = {
  "tableau/tableau-what-is-first-chart": {
    title: {
      ar: "محاكاة تفاعلية: ما Tableau؟ الإصدارات وأول رسم بياني (First Chart) من الصفر",
      en: "Interactive simulation: What is Tableau? Editions and your first chart from zero",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "السؤال (Question)",
          en: "Question",
        },
        role: {
          ar: "سؤال عمل واحد قابل للقياس قبل أي رسم.",
          en: "One measurable business question before any chart.",
        },
        detail: {
          ar: "سؤال عمل واحد قابل للقياس قبل أي رسم.",
          en: "One measurable business question before any chart.",
        },
        examples: ["Question"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الاتصال (Connect)",
          en: "Connect",
        },
        role: {
          ar: "ربط ملف أو قاعدة بيانات بالمصدر.",
          en: "Link a file or database as the source.",
        },
        detail: {
          ar: "ربط ملف أو قاعدة بيانات بالمصدر.",
          en: "Link a file or database as the source.",
        },
        examples: ["Connect"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "السحب (Drag)",
          en: "Drag",
        },
        role: {
          ar: "حقول إلى الرفوف وبطاقة العلامات.",
          en: "Fields onto shelves and the Marks card.",
        },
        detail: {
          ar: "حقول إلى الرفوف وبطاقة العلامات.",
          en: "Fields onto shelves and the Marks card.",
        },
        examples: ["Drag"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "الرسم الحي (Live Chart)",
          en: "Live Chart",
        },
        role: {
          ar: "تجميع فوري يتغير مع البيانات والفلاتر.",
          en: "Instant aggregation that changes with data and filters.",
        },
        detail: {
          ar: "تجميع فوري يتغير مع البيانات والفلاتر.",
          en: "Instant aggregation that changes with data and filters.",
        },
        examples: ["Live Chart"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السؤال (Question)",
          en: "1 · Question",
        },
        body: {
          ar: "سؤال عمل واحد قابل للقياس قبل أي رسم.",
          en: "One measurable business question before any chart.",
        },
        nodeIndex: 0,
        payload: "Question",
      },
      {
        title: {
          ar: "2 · الاتصال (Connect)",
          en: "2 · Connect",
        },
        body: {
          ar: "ربط ملف أو قاعدة بيانات بالمصدر.",
          en: "Link a file or database as the source.",
        },
        nodeIndex: 1,
        payload: "Connect",
      },
      {
        title: {
          ar: "3 · السحب (Drag)",
          en: "3 · Drag",
        },
        body: {
          ar: "حقول إلى الرفوف وبطاقة العلامات.",
          en: "Fields onto shelves and the Marks card.",
        },
        nodeIndex: 2,
        payload: "Drag",
      },
      {
        title: {
          ar: "4 · الرسم الحي (Live Chart)",
          en: "4 · Live Chart",
        },
        body: {
          ar: "تجميع فوري يتغير مع البيانات والفلاتر.",
          en: "Instant aggregation that changes with data and filters.",
        },
        nodeIndex: 3,
        payload: "Live Chart",
      },
    ],
  },
  "tableau/tableau-connect-data-sources-prep": {
    title: {
      ar: "محاكاة تفاعلية: الاتصال بمصادر البيانات (Data Sources) وتنظيفها الأولي",
      en: "Interactive simulation: Connecting data sources and first cleanup",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الاتصال (Connect)",
          en: "Connect",
        },
        role: {
          ar: "ملف أو قاعدة بيانات من واجهة Connect.",
          en: "File or database from the Connect pane.",
        },
        detail: {
          ar: "ملف أو قاعدة بيانات من واجهة Connect.",
          en: "File or database from the Connect pane.",
        },
        examples: ["Connect"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "المعاينة (Preview)",
          en: "Preview",
        },
        role: {
          ar: "صفوف وأنواع ومجاميع تتحقق منها.",
          en: "Rows, types, and totals you verify.",
        },
        detail: {
          ar: "صفوف وأنواع ومجاميع تتحقق منها.",
          en: "Rows, types, and totals you verify.",
        },
        examples: ["Preview"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "التنظيف (Clean)",
          en: "Clean",
        },
        role: {
          ar: "Data Interpreter وPivot للشكل المرتب.",
          en: "Data Interpreter and pivot to tidy shape.",
        },
        detail: {
          ar: "Data Interpreter وPivot للشكل المرتب.",
          en: "Data Interpreter and pivot to tidy shape.",
        },
        examples: ["Clean"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "عدد صفوف ومجموع معروف قبل الرسم.",
          en: "Row count and known total before charting.",
        },
        detail: {
          ar: "عدد صفوف ومجموع معروف قبل الرسم.",
          en: "Row count and known total before charting.",
        },
        examples: ["Verify"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاتصال (Connect)",
          en: "1 · Connect",
        },
        body: {
          ar: "ملف أو قاعدة بيانات من واجهة Connect.",
          en: "File or database from the Connect pane.",
        },
        nodeIndex: 0,
        payload: "Connect",
      },
      {
        title: {
          ar: "2 · المعاينة (Preview)",
          en: "2 · Preview",
        },
        body: {
          ar: "صفوف وأنواع ومجاميع تتحقق منها.",
          en: "Rows, types, and totals you verify.",
        },
        nodeIndex: 1,
        payload: "Preview",
      },
      {
        title: {
          ar: "3 · التنظيف (Clean)",
          en: "3 · Clean",
        },
        body: {
          ar: "Data Interpreter وPivot للشكل المرتب.",
          en: "Data Interpreter and pivot to tidy shape.",
        },
        nodeIndex: 2,
        payload: "Clean",
      },
      {
        title: {
          ar: "4 · التحقق (Verify)",
          en: "4 · Verify",
        },
        body: {
          ar: "عدد صفوف ومجموع معروف قبل الرسم.",
          en: "Row count and known total before charting.",
        },
        nodeIndex: 3,
        payload: "Verify",
      },
    ],
  },
  "tableau/tableau-relationships-joins-blends-unions": {
    title: {
      ar: "محاكاة تفاعلية: العلاقات والربط والدمج والاتحاد (Relationships, Joins, Blends, Unions)",
      en: "Interactive simulation: Relationships, joins, blends, and unions",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الجداول (Tables)",
          en: "Tables",
        },
        role: {
          ar: "طلبات وعملاء ومنتجات منفصلة.",
          en: "Separate orders, customers, products.",
        },
        detail: {
          ar: "طلبات وعملاء ومنتجات منفصلة.",
          en: "Separate orders, customers, products.",
        },
        examples: ["Tables"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "المفتاح (Key)",
          en: "Key",
        },
        role: {
          ar: "CustomerID يقابل ID بلا غموض.",
          en: "CustomerID matches ID unambiguously.",
        },
        detail: {
          ar: "CustomerID يقابل ID بلا غموض.",
          en: "CustomerID matches ID unambiguously.",
        },
        examples: ["Key"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "العلاقة (Relationship)",
          en: "Relationship",
        },
        role: {
          ar: "ربط منطقي يولّد المناسب لكل رسم.",
          en: "Logical link generating per-chart joins.",
        },
        detail: {
          ar: "ربط منطقي يولّد المناسب لكل رسم.",
          en: "Logical link generating per-chart joins.",
        },
        examples: ["Relationship"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "مجموع مرجعي يكشف أي تضخيم.",
          en: "Reference total exposes any inflation.",
        },
        detail: {
          ar: "مجموع مرجعي يكشف أي تضخيم.",
          en: "Reference total exposes any inflation.",
        },
        examples: ["Verify"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجداول (Tables)",
          en: "1 · Tables",
        },
        body: {
          ar: "طلبات وعملاء ومنتجات منفصلة.",
          en: "Separate orders, customers, products.",
        },
        nodeIndex: 0,
        payload: "Tables",
      },
      {
        title: {
          ar: "2 · المفتاح (Key)",
          en: "2 · Key",
        },
        body: {
          ar: "CustomerID يقابل ID بلا غموض.",
          en: "CustomerID matches ID unambiguously.",
        },
        nodeIndex: 1,
        payload: "Key",
      },
      {
        title: {
          ar: "3 · العلاقة (Relationship)",
          en: "3 · Relationship",
        },
        body: {
          ar: "ربط منطقي يولّد المناسب لكل رسم.",
          en: "Logical link generating per-chart joins.",
        },
        nodeIndex: 2,
        payload: "Relationship",
      },
      {
        title: {
          ar: "4 · التحقق (Verify)",
          en: "4 · Verify",
        },
        body: {
          ar: "مجموع مرجعي يكشف أي تضخيم.",
          en: "Reference total exposes any inflation.",
        },
        nodeIndex: 3,
        payload: "Verify",
      },
    ],
  },
  "tableau/tableau-extracts-vs-live-refresh": {
    title: {
      ar: "محاكاة تفاعلية: المستخلصات مقابل الاتصال الحي (Extracts vs Live) والتحديث",
      en: "Interactive simulation: Extracts vs live connections and refresh",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "المصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "قاعدة أو ملف بصفوف كاملة.",
          en: "Database or file with full rows.",
        },
        detail: {
          ar: "قاعدة أو ملف بصفوف كاملة.",
          en: "Database or file with full rows.",
        },
        examples: ["Source"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الفلتر (Filter)",
          en: "Filter",
        },
        role: {
          ar: "سنوات ومناطق يحتاجها السؤال فقط.",
          en: "Only years/regions the question needs.",
        },
        detail: {
          ar: "سنوات ومناطق يحتاجها السؤال فقط.",
          en: "Only years/regions the question needs.",
        },
        examples: ["Filter"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "Hyper",
          en: "Hyper",
        },
        role: {
          ar: "نسخة عمودية مضغوطة سريعة التفاعل.",
          en: "Compressed columnar copy, fast interaction.",
        },
        detail: {
          ar: "نسخة عمودية مضغوطة سريعة التفاعل.",
          en: "Compressed columnar copy, fast interaction.",
        },
        examples: ["Hyper"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "التحديث (Refresh)",
          en: "Refresh",
        },
        role: {
          ar: "جدولة وتنبيه فشل وتاريخ ظاهر.",
          en: "Schedule, failure alert, visible date.",
        },
        detail: {
          ar: "جدولة وتنبيه فشل وتاريخ ظاهر.",
          en: "Schedule, failure alert, visible date.",
        },
        examples: ["Refresh"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المصدر (Source)",
          en: "1 · Source",
        },
        body: {
          ar: "قاعدة أو ملف بصفوف كاملة.",
          en: "Database or file with full rows.",
        },
        nodeIndex: 0,
        payload: "Source",
      },
      {
        title: {
          ar: "2 · الفلتر (Filter)",
          en: "2 · Filter",
        },
        body: {
          ar: "سنوات ومناطق يحتاجها السؤال فقط.",
          en: "Only years/regions the question needs.",
        },
        nodeIndex: 1,
        payload: "Filter",
      },
      {
        title: {
          ar: "3 · Hyper",
          en: "3 · Hyper",
        },
        body: {
          ar: "نسخة عمودية مضغوطة سريعة التفاعل.",
          en: "Compressed columnar copy, fast interaction.",
        },
        nodeIndex: 2,
        payload: "Hyper",
      },
      {
        title: {
          ar: "4 · التحديث (Refresh)",
          en: "4 · Refresh",
        },
        body: {
          ar: "جدولة وتنبيه فشل وتاريخ ظاهر.",
          en: "Schedule, failure alert, visible date.",
        },
        nodeIndex: 3,
        payload: "Refresh",
      },
    ],
  },
  "tableau/tableau-dimensions-measures-field-types": {
    title: {
      ar: "محاكاة تفاعلية: الأبعاد والمقاييس وأنواع الحقول (Dimensions, Measures, Field Types)",
      en: "Interactive simulation: Dimensions, measures, and field types",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "البُعد (Dimension)",
          en: "Dimension",
        },
        role: {
          ar: "يقطّع البيانات فئات كالمنطقة والشهر.",
          en: "Slices data into region/month categories.",
        },
        detail: {
          ar: "يقطّع البيانات فئات كالمنطقة والشهر.",
          en: "Slices data into region/month categories.",
        },
        examples: ["Dimension"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "المقياس (Measure)",
          en: "Measure",
        },
        role: {
          ar: "رقم يُجمّع SUM أو AVG أو COUNT.",
          en: "Number aggregated as SUM, AVG, or COUNT.",
        },
        detail: {
          ar: "رقم يُجمّع SUM أو AVG أو COUNT.",
          en: "Number aggregated as SUM, AVG, or COUNT.",
        },
        examples: ["Measure"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "أزرق منفصل (Blue)",
          en: "Discrete Blue",
        },
        role: {
          ar: "عناوين فئات منفصلة للمقارنة.",
          en: "Separate category headers for comparison.",
        },
        detail: {
          ar: "عناوين فئات منفصلة للمقارنة.",
          en: "Separate category headers for comparison.",
        },
        examples: ["Discrete Blue"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "أخضر متصل (Green)",
          en: "Continuous Green",
        },
        role: {
          ar: "محور متدرج للاتجاه والشدة.",
          en: "Graduated axis for trend and intensity.",
        },
        detail: {
          ar: "محور متدرج للاتجاه والشدة.",
          en: "Graduated axis for trend and intensity.",
        },
        examples: ["Continuous Green"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البُعد (Dimension)",
          en: "1 · Dimension",
        },
        body: {
          ar: "يقطّع البيانات فئات كالمنطقة والشهر.",
          en: "Slices data into region/month categories.",
        },
        nodeIndex: 0,
        payload: "Dimension",
      },
      {
        title: {
          ar: "2 · المقياس (Measure)",
          en: "2 · Measure",
        },
        body: {
          ar: "رقم يُجمّع SUM أو AVG أو COUNT.",
          en: "Number aggregated as SUM, AVG, or COUNT.",
        },
        nodeIndex: 1,
        payload: "Measure",
      },
      {
        title: {
          ar: "3 · أزرق منفصل (Blue)",
          en: "3 · Discrete Blue",
        },
        body: {
          ar: "عناوين فئات منفصلة للمقارنة.",
          en: "Separate category headers for comparison.",
        },
        nodeIndex: 2,
        payload: "Discrete Blue",
      },
      {
        title: {
          ar: "4 · أخضر متصل (Green)",
          en: "4 · Continuous Green",
        },
        body: {
          ar: "محور متدرج للاتجاه والشدة.",
          en: "Graduated axis for trend and intensity.",
        },
        nodeIndex: 3,
        payload: "Continuous Green",
      },
    ],
  },
  "tableau/tableau-basic-charts-show-me-choice": {
    title: {
      ar: "محاكاة تفاعلية: الرسوم الأساسية واختيارها (Basic Charts & Show Me)",
      en: "Interactive simulation: Basic charts and choosing them (Show Me)",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "السؤال (Question)",
          en: "Question",
        },
        role: {
          ar: "مقارنة أم اتجاه أم علاقة أم حصة؟",
          en: "Compare, trend, relate, or share?",
        },
        detail: {
          ar: "مقارنة أم اتجاه أم علاقة أم حصة؟",
          en: "Compare, trend, relate, or share?",
        },
        examples: ["Question"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الرسم (Chart)",
          en: "Chart",
        },
        role: {
          ar: "أعمدة أو خط أو نقاط أو حصة.",
          en: "Bars, line, scatter, or share.",
        },
        detail: {
          ar: "أعمدة أو خط أو نقاط أو حصة.",
          en: "Bars, line, scatter, or share.",
        },
        examples: ["Chart"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الصدق (Honesty)",
          en: "Honesty",
        },
        role: {
          ar: "صفر للأعمدة ولون بمعنى وتسميات.",
          en: "Zero bars, meaningful color, labels.",
        },
        detail: {
          ar: "صفر للأعمدة ولون بمعنى وتسميات.",
          en: "Zero bars, meaningful color, labels.",
        },
        examples: ["Honesty"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "العنوان (Title)",
          en: "Title",
        },
        role: {
          ar: "نتيجة بوحدة وفترة ومصدر.",
          en: "Result with unit, period, source.",
        },
        detail: {
          ar: "نتيجة بوحدة وفترة ومصدر.",
          en: "Result with unit, period, source.",
        },
        examples: ["Title"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السؤال (Question)",
          en: "1 · Question",
        },
        body: {
          ar: "مقارنة أم اتجاه أم علاقة أم حصة؟",
          en: "Compare, trend, relate, or share?",
        },
        nodeIndex: 0,
        payload: "Question",
      },
      {
        title: {
          ar: "2 · الرسم (Chart)",
          en: "2 · Chart",
        },
        body: {
          ar: "أعمدة أو خط أو نقاط أو حصة.",
          en: "Bars, line, scatter, or share.",
        },
        nodeIndex: 1,
        payload: "Chart",
      },
      {
        title: {
          ar: "3 · الصدق (Honesty)",
          en: "3 · Honesty",
        },
        body: {
          ar: "صفر للأعمدة ولون بمعنى وتسميات.",
          en: "Zero bars, meaningful color, labels.",
        },
        nodeIndex: 2,
        payload: "Honesty",
      },
      {
        title: {
          ar: "4 · العنوان (Title)",
          en: "4 · Title",
        },
        body: {
          ar: "نتيجة بوحدة وفترة ومصدر.",
          en: "Result with unit, period, source.",
        },
        nodeIndex: 3,
        payload: "Title",
      },
    ],
  },
  "tableau/tableau-filters-order-of-operations-sorting": {
    title: {
      ar: "محاكاة تفاعلية: الفلاتر وترتيب تنفيذها (Filters & Order of Operations) والفرز والتجميع والتسلسلات",
      en: "Interactive simulation: Filters and their order of operations, sorting, grouping, and hierarchies",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "Extract/مصدر (Source)",
          en: "Extract/Source",
        },
        role: {
          ar: "استبعاد دائم مبكر يقلص الحجم.",
          en: "Early permanent exclusion shrinks size.",
        },
        detail: {
          ar: "استبعاد دائم مبكر يقلص الحجم.",
          en: "Early permanent exclusion shrinks size.",
        },
        examples: ["Extract/Source"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "سياق (Context)",
          en: "Context",
        },
        role: {
          ar: "يعرّف عالم Top N وLOD.",
          en: "Defines Top N and LOD universe.",
        },
        detail: {
          ar: "يعرّف عالم Top N وLOD.",
          en: "Defines Top N and LOD universe.",
        },
        examples: ["Context"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "بُعد/مقياس (Dim/Measure)",
          en: "Dimension/Measure",
        },
        role: {
          ar: "يزيل صفوفًا من الحساب والعرض.",
          en: "Removes rows from calculation and view.",
        },
        detail: {
          ar: "يزيل صفوفًا من الحساب والعرض.",
          en: "Removes rows from calculation and view.",
        },
        examples: ["Dimension/Measure"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "جدولي (Table Calc)",
          en: "Table Calculation",
        },
        role: {
          ar: "يخفي عرضًا بعد الحساب أخيرًا.",
          en: "Hides display after calculation, last.",
        },
        detail: {
          ar: "يخفي عرضًا بعد الحساب أخيرًا.",
          en: "Hides display after calculation, last.",
        },
        examples: ["Table Calculation"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · Extract/مصدر (Source)",
          en: "1 · Extract/Source",
        },
        body: {
          ar: "استبعاد دائم مبكر يقلص الحجم.",
          en: "Early permanent exclusion shrinks size.",
        },
        nodeIndex: 0,
        payload: "Extract/Source",
      },
      {
        title: {
          ar: "2 · سياق (Context)",
          en: "2 · Context",
        },
        body: {
          ar: "يعرّف عالم Top N وLOD.",
          en: "Defines Top N and LOD universe.",
        },
        nodeIndex: 1,
        payload: "Context",
      },
      {
        title: {
          ar: "3 · بُعد/مقياس (Dim/Measure)",
          en: "3 · Dimension/Measure",
        },
        body: {
          ar: "يزيل صفوفًا من الحساب والعرض.",
          en: "Removes rows from calculation and view.",
        },
        nodeIndex: 2,
        payload: "Dimension/Measure",
      },
      {
        title: {
          ar: "4 · جدولي (Table Calc)",
          en: "4 · Table Calculation",
        },
        body: {
          ar: "يخفي عرضًا بعد الحساب أخيرًا.",
          en: "Hides display after calculation, last.",
        },
        nodeIndex: 3,
        payload: "Table Calculation",
      },
    ],
  },
  "tableau/tableau-calculated-fields-logic": {
    title: {
      ar: "محاكاة تفاعلية: الحقول المحسوبة ودوال المنطق (Calculated Fields & Logic)",
      en: "Interactive simulation: Calculated fields and logic functions",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الحقول (Fields)",
          en: "Fields",
        },
        role: {
          ar: "مبيعات وتكلفة خام من المصدر.",
          en: "Raw sales and cost from source.",
        },
        detail: {
          ar: "مبيعات وتكلفة خام من المصدر.",
          en: "Raw sales and cost from source.",
        },
        examples: ["Fields"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الصيغة (Formula)",
          en: "Formula",
        },
        role: {
          ar: "ربح وهامش ومنطق تصنيف محمي.",
          en: "Profit, margin, guarded class logic.",
        },
        detail: {
          ar: "ربح وهامش ومنطق تصنيف محمي.",
          en: "Profit, margin, guarded class logic.",
        },
        examples: ["Formula"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "صفوف معلومة النتيجة قبل النشر.",
          en: "Known-result rows before publishing.",
        },
        detail: {
          ar: "صفوف معلومة النتيجة قبل النشر.",
          en: "Known-result rows before publishing.",
        },
        examples: ["Verify"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "الحقل الجديد (New Field)",
          en: "New Field",
        },
        role: {
          ar: "يسحب ويلون ويفلتر كأي حقل.",
          en: "Drags, colors, filters like any field.",
        },
        detail: {
          ar: "يسحب ويلون ويفلتر كأي حقل.",
          en: "Drags, colors, filters like any field.",
        },
        examples: ["New Field"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحقول (Fields)",
          en: "1 · Fields",
        },
        body: {
          ar: "مبيعات وتكلفة خام من المصدر.",
          en: "Raw sales and cost from source.",
        },
        nodeIndex: 0,
        payload: "Fields",
      },
      {
        title: {
          ar: "2 · الصيغة (Formula)",
          en: "2 · Formula",
        },
        body: {
          ar: "ربح وهامش ومنطق تصنيف محمي.",
          en: "Profit, margin, guarded class logic.",
        },
        nodeIndex: 1,
        payload: "Formula",
      },
      {
        title: {
          ar: "3 · التحقق (Verify)",
          en: "3 · Verify",
        },
        body: {
          ar: "صفوف معلومة النتيجة قبل النشر.",
          en: "Known-result rows before publishing.",
        },
        nodeIndex: 2,
        payload: "Verify",
      },
      {
        title: {
          ar: "4 · الحقل الجديد (New Field)",
          en: "4 · New Field",
        },
        body: {
          ar: "يسحب ويلون ويفلتر كأي حقل.",
          en: "Drags, colors, filters like any field.",
        },
        nodeIndex: 3,
        payload: "New Field",
      },
    ],
  },
  "tableau/tableau-string-date-functions-aggregation": {
    title: {
      ar: "محاكاة تفاعلية: دوال النص والتاريخ والتجميع (String, Date & Aggregation)",
      en: "Interactive simulation: String, date, and aggregation functions",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "النص الخام (Raw Text)",
          en: "Raw Text",
        },
        role: {
          ar: "حالات ومسافات تصنع فئات وهمية.",
          en: "Case and spaces make phantom categories.",
        },
        detail: {
          ar: "حالات ومسافات تصنع فئات وهمية.",
          en: "Case and spaces make phantom categories.",
        },
        examples: ["Raw Text"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "التنظيف (Clean)",
          en: "Clean",
        },
        role: {
          ar: "TRIM وUPPER وSPLIT بحقل موثق.",
          en: "TRIM, UPPER, SPLIT in a documented field.",
        },
        detail: {
          ar: "TRIM وUPPER وSPLIT بحقل موثق.",
          en: "TRIM, UPPER, SPLIT in a documented field.",
        },
        examples: ["Clean"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الزمن (Time)",
          en: "Time",
        },
        role: {
          ar: "DATEDIFF وDATETRUNC بحدود مختبرة.",
          en: "DATEDIFF and DATETRUNC, boundaries tested.",
        },
        detail: {
          ar: "DATEDIFF وDATETRUNC بحدود مختبرة.",
          en: "DATEDIFF and DATETRUNC, boundaries tested.",
        },
        examples: ["Time"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "المستوى (Level)",
          en: "Level",
        },
        role: {
          ar: "صفي أم تجميعي بقرار واسم واضح.",
          en: "Row or aggregate by decision and clear name.",
        },
        detail: {
          ar: "صفي أم تجميعي بقرار واسم واضح.",
          en: "Row or aggregate by decision and clear name.",
        },
        examples: ["Level"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النص الخام (Raw Text)",
          en: "1 · Raw Text",
        },
        body: {
          ar: "حالات ومسافات تصنع فئات وهمية.",
          en: "Case and spaces make phantom categories.",
        },
        nodeIndex: 0,
        payload: "Raw Text",
      },
      {
        title: {
          ar: "2 · التنظيف (Clean)",
          en: "2 · Clean",
        },
        body: {
          ar: "TRIM وUPPER وSPLIT بحقل موثق.",
          en: "TRIM, UPPER, SPLIT in a documented field.",
        },
        nodeIndex: 1,
        payload: "Clean",
      },
      {
        title: {
          ar: "3 · الزمن (Time)",
          en: "3 · Time",
        },
        body: {
          ar: "DATEDIFF وDATETRUNC بحدود مختبرة.",
          en: "DATEDIFF and DATETRUNC, boundaries tested.",
        },
        nodeIndex: 2,
        payload: "Time",
      },
      {
        title: {
          ar: "4 · المستوى (Level)",
          en: "4 · Level",
        },
        body: {
          ar: "صفي أم تجميعي بقرار واسم واضح.",
          en: "Row or aggregate by decision and clear name.",
        },
        nodeIndex: 3,
        payload: "Level",
      },
    ],
  },
  "tableau/tableau-table-calculations-running-rank-percent": {
    title: {
      ar: "محاكاة تفاعلية: الحسابات الجدولية (Table Calculations)",
      en: "Interactive simulation: Table calculations",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "العلامات (Marks)",
          en: "Marks",
        },
        role: {
          ar: "نتائج معروضة بعد تجميع وفلاتر.",
          en: "Displayed results after aggregation and filters.",
        },
        detail: {
          ar: "نتائج معروضة بعد تجميع وفلاتر.",
          en: "Displayed results after aggregation and filters.",
        },
        examples: ["Marks"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "العنوانة (Addressing)",
          en: "Addressing",
        },
        role: {
          ar: "حركة عبر شهر أو فئة مرتبة.",
          en: "Movement across ordered month/category.",
        },
        detail: {
          ar: "حركة عبر شهر أو فئة مرتبة.",
          en: "Movement across ordered month/category.",
        },
        examples: ["Addressing"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "التقسيم (Partitioning)",
          en: "Partitioning",
        },
        role: {
          ar: "إعادة صفر عند كل منطقة أو فرع.",
          en: "Restart at each region or branch.",
        },
        detail: {
          ar: "إعادة صفر عند كل منطقة أو فرع.",
          en: "Restart at each region or branch.",
        },
        examples: ["Partitioning"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "النتيجة (Result)",
          en: "Result",
        },
        role: {
          ar: "تراكمي أو ترتيب أو نسبة موثقة الاتجاه.",
          en: "Running, rank, or share with documented direction.",
        },
        detail: {
          ar: "تراكمي أو ترتيب أو نسبة موثقة الاتجاه.",
          en: "Running, rank, or share with documented direction.",
        },
        examples: ["Result"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · العلامات (Marks)",
          en: "1 · Marks",
        },
        body: {
          ar: "نتائج معروضة بعد تجميع وفلاتر.",
          en: "Displayed results after aggregation and filters.",
        },
        nodeIndex: 0,
        payload: "Marks",
      },
      {
        title: {
          ar: "2 · العنوانة (Addressing)",
          en: "2 · Addressing",
        },
        body: {
          ar: "حركة عبر شهر أو فئة مرتبة.",
          en: "Movement across ordered month/category.",
        },
        nodeIndex: 1,
        payload: "Addressing",
      },
      {
        title: {
          ar: "3 · التقسيم (Partitioning)",
          en: "3 · Partitioning",
        },
        body: {
          ar: "إعادة صفر عند كل منطقة أو فرع.",
          en: "Restart at each region or branch.",
        },
        nodeIndex: 2,
        payload: "Partitioning",
      },
      {
        title: {
          ar: "4 · النتيجة (Result)",
          en: "4 · Result",
        },
        body: {
          ar: "تراكمي أو ترتيب أو نسبة موثقة الاتجاه.",
          en: "Running, rank, or share with documented direction.",
        },
        nodeIndex: 3,
        payload: "Result",
      },
    ],
  },
  "tableau/tableau-lod-fixed-include-exclude": {
    title: {
      ar: "محاكاة تفاعلية: تعبيرات مستوى التفصيل LOD",
      en: "Interactive simulation: Level of detail expressions",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "حبة الرسم (Chart Grain)",
          en: "Chart Grain",
        },
        role: {
          ar: "منطقة واحدة علامة مجمعة.",
          en: "One region, one aggregated mark.",
        },
        detail: {
          ar: "منطقة واحدة علامة مجمعة.",
          en: "One region, one aggregated mark.",
        },
        examples: ["Chart Grain"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "حبة LOD (LOD Grain)",
          en: "LOD Grain",
        },
        role: {
          ar: "عميل أو مدينة بحسب الصيغة.",
          en: "Customer or city per formula.",
        },
        detail: {
          ar: "عميل أو مدينة بحسب الصيغة.",
          en: "Customer or city per formula.",
        },
        examples: ["LOD Grain"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "FIXED/INCLUDE/EXCLUDE",
          en: "FIXED/INCLUDE/EXCLUDE",
        },
        role: {
          ar: "ثابت أو أدق أو أوسع بقرار.",
          en: "Constant, finer, or broader by decision.",
        },
        detail: {
          ar: "ثابت أو أدق أو أوسع بقرار.",
          en: "Constant, finer, or broader by decision.",
        },
        examples: ["FIXED/INCLUDE/EXCLUDE"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "الفلاتر (Filters)",
          en: "Filters",
        },
        role: {
          ar: "سياق يسبق FIXED وبُعد يليه.",
          en: "Context before FIXED, dimension after.",
        },
        detail: {
          ar: "سياق يسبق FIXED وبُعد يليه.",
          en: "Context before FIXED, dimension after.",
        },
        examples: ["Filters"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حبة الرسم (Chart Grain)",
          en: "1 · Chart Grain",
        },
        body: {
          ar: "منطقة واحدة علامة مجمعة.",
          en: "One region, one aggregated mark.",
        },
        nodeIndex: 0,
        payload: "Chart Grain",
      },
      {
        title: {
          ar: "2 · حبة LOD (LOD Grain)",
          en: "2 · LOD Grain",
        },
        body: {
          ar: "عميل أو مدينة بحسب الصيغة.",
          en: "Customer or city per formula.",
        },
        nodeIndex: 1,
        payload: "LOD Grain",
      },
      {
        title: {
          ar: "3 · FIXED/INCLUDE/EXCLUDE",
          en: "3 · FIXED/INCLUDE/EXCLUDE",
        },
        body: {
          ar: "ثابت أو أدق أو أوسع بقرار.",
          en: "Constant, finer, or broader by decision.",
        },
        nodeIndex: 2,
        payload: "FIXED/INCLUDE/EXCLUDE",
      },
      {
        title: {
          ar: "4 · الفلاتر (Filters)",
          en: "4 · Filters",
        },
        body: {
          ar: "سياق يسبق FIXED وبُعد يليه.",
          en: "Context before FIXED, dimension after.",
        },
        nodeIndex: 3,
        payload: "Filters",
      },
    ],
  },
  "tableau/tableau-parameters-what-if-analysis": {
    title: {
      ar: "محاكاة تفاعلية: المعاملات وتحليل ماذا لو (Parameters & What-If)",
      en: "Interactive simulation: Parameters and what-if analysis",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "المعامل (Parameter)",
          en: "Parameter",
        },
        role: {
          ar: "قيمة مستخدم بمنزلق أو قائمة.",
          en: "User value by slider or list.",
        },
        detail: {
          ar: "قيمة مستخدم بمنزلق أو قائمة.",
          en: "User value by slider or list.",
        },
        examples: ["Parameter"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الصيغة (Formula)",
          en: "Formula",
        },
        role: {
          ar: "تربط المعامل بلون أو حساب أو فلتر.",
          en: "Links parameter to color, math, filter.",
        },
        detail: {
          ar: "تربط المعامل بلون أو حساب أو فلتر.",
          en: "Links parameter to color, math, filter.",
        },
        examples: ["Formula"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "السيناريو (Scenario)",
          en: "Scenario",
        },
        role: {
          ar: "عتبة أو خصم أو مقياس يتغير فورًا.",
          en: "Threshold, discount, measure changes instantly.",
        },
        detail: {
          ar: "عتبة أو خصم أو مقياس يتغير فورًا.",
          en: "Threshold, discount, measure changes instantly.",
        },
        examples: ["Scenario"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "كلفة افتراض ظاهرة قبل الالتزام.",
          en: "Assumption cost visible before committing.",
        },
        detail: {
          ar: "كلفة افتراض ظاهرة قبل الالتزام.",
          en: "Assumption cost visible before committing.",
        },
        examples: ["Decision"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المعامل (Parameter)",
          en: "1 · Parameter",
        },
        body: {
          ar: "قيمة مستخدم بمنزلق أو قائمة.",
          en: "User value by slider or list.",
        },
        nodeIndex: 0,
        payload: "Parameter",
      },
      {
        title: {
          ar: "2 · الصيغة (Formula)",
          en: "2 · Formula",
        },
        body: {
          ar: "تربط المعامل بلون أو حساب أو فلتر.",
          en: "Links parameter to color, math, filter.",
        },
        nodeIndex: 1,
        payload: "Formula",
      },
      {
        title: {
          ar: "3 · السيناريو (Scenario)",
          en: "3 · Scenario",
        },
        body: {
          ar: "عتبة أو خصم أو مقياس يتغير فورًا.",
          en: "Threshold, discount, measure changes instantly.",
        },
        nodeIndex: 2,
        payload: "Scenario",
      },
      {
        title: {
          ar: "4 · القرار (Decision)",
          en: "4 · Decision",
        },
        body: {
          ar: "كلفة افتراض ظاهرة قبل الالتزام.",
          en: "Assumption cost visible before committing.",
        },
        nodeIndex: 3,
        payload: "Decision",
      },
    ],
  },
  "tableau/tableau-sets-topn-dynamic-segmentation": {
    title: {
      ar: "محاكاة تفاعلية: المجموعات (Sets) وتقسيم ديناميكي",
      en: "Interactive simulation: Sets and dynamic segmentation",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الأعضاء (Members)",
          en: "Members",
        },
        role: {
          ar: "عملاء أو منتجات أو مناطق بُعد.",
          en: "Customers, products, or regions of a dimension.",
        },
        detail: {
          ar: "عملاء أو منتجات أو مناطق بُعد.",
          en: "Customers, products, or regions of a dimension.",
        },
        examples: ["Members"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الشرط (Condition)",
          en: "Condition",
        },
        role: {
          ar: "عتبة أو Top N أو اختيار ثابت.",
          en: "Threshold, Top N, or fixed selection.",
        },
        detail: {
          ar: "عتبة أو Top N أو اختيار ثابت.",
          en: "Threshold, Top N, or fixed selection.",
        },
        examples: ["Condition"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "داخل/خارج (In/Out)",
          en: "In/Out",
        },
        role: {
          ar: "تصنيف يبقي الكل ظاهرًا للمقارنة.",
          en: "Classification keeping all visible to compare.",
        },
        detail: {
          ar: "تصنيف يبقي الكل ظاهرًا للمقارنة.",
          en: "Classification keeping all visible to compare.",
        },
        examples: ["In/Out"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "التركيب (Combine)",
          en: "Combine",
        },
        role: {
          ar: "تقاطع واتحاد وفرق لشرائح مركبة.",
          en: "Intersection, union, difference for segments.",
        },
        detail: {
          ar: "تقاطع واتحاد وفرق لشرائح مركبة.",
          en: "Intersection, union, difference for segments.",
        },
        examples: ["Combine"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأعضاء (Members)",
          en: "1 · Members",
        },
        body: {
          ar: "عملاء أو منتجات أو مناطق بُعد.",
          en: "Customers, products, or regions of a dimension.",
        },
        nodeIndex: 0,
        payload: "Members",
      },
      {
        title: {
          ar: "2 · الشرط (Condition)",
          en: "2 · Condition",
        },
        body: {
          ar: "عتبة أو Top N أو اختيار ثابت.",
          en: "Threshold, Top N, or fixed selection.",
        },
        nodeIndex: 1,
        payload: "Condition",
      },
      {
        title: {
          ar: "3 · داخل/خارج (In/Out)",
          en: "3 · In/Out",
        },
        body: {
          ar: "تصنيف يبقي الكل ظاهرًا للمقارنة.",
          en: "Classification keeping all visible to compare.",
        },
        nodeIndex: 2,
        payload: "In/Out",
      },
      {
        title: {
          ar: "4 · التركيب (Combine)",
          en: "4 · Combine",
        },
        body: {
          ar: "تقاطع واتحاد وفرق لشرائح مركبة.",
          en: "Intersection, union, difference for segments.",
        },
        nodeIndex: 3,
        payload: "Combine",
      },
    ],
  },
  "tableau/tableau-maps-advanced-charts-reference": {
    title: {
      ar: "محاكاة تفاعلية: الخرائط والرسوم المتقدمة (Maps & Advanced Charts)",
      en: "Interactive simulation: Maps and advanced charts",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الجغرافيا (Geography)",
          en: "Geography",
        },
        role: {
          ar: "دور جغرافي وأسماء أماكن موحدة.",
          en: "Geographic role and unified place names.",
        },
        detail: {
          ar: "دور جغرافي وأسماء أماكن موحدة.",
          en: "Geographic role and unified place names.",
        },
        examples: ["Geography"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "المعدل (Rate)",
          en: "Rate",
        },
        role: {
          ar: "تطبيع لكل فرد أو حصة عادلة.",
          en: "Per-capita or fair share normalization.",
        },
        detail: {
          ar: "تطبيع لكل فرد أو حصة عادلة.",
          en: "Per-capita or fair share normalization.",
        },
        examples: ["Rate"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الرسم المتقدم (Advanced)",
          en: "Advanced Chart",
        },
        role: {
          ar: "حرارية ورصاصة وصندوق بسؤال يناسب.",
          en: "Heatmap, bullet, box by fitting question.",
        },
        detail: {
          ar: "حرارية ورصاصة وصندوق بسؤال يناسب.",
          en: "Heatmap, bullet, box by fitting question.",
        },
        examples: ["Advanced Chart"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "الصدق (Honesty)",
          en: "Honesty",
        },
        role: {
          ar: "محاور مسماة وتوقع بعدم يقين معلن.",
          en: "Labeled axes, forecast with declared uncertainty.",
        },
        detail: {
          ar: "محاور مسماة وتوقع بعدم يقين معلن.",
          en: "Labeled axes, forecast with declared uncertainty.",
        },
        examples: ["Honesty"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجغرافيا (Geography)",
          en: "1 · Geography",
        },
        body: {
          ar: "دور جغرافي وأسماء أماكن موحدة.",
          en: "Geographic role and unified place names.",
        },
        nodeIndex: 0,
        payload: "Geography",
      },
      {
        title: {
          ar: "2 · المعدل (Rate)",
          en: "2 · Rate",
        },
        body: {
          ar: "تطبيع لكل فرد أو حصة عادلة.",
          en: "Per-capita or fair share normalization.",
        },
        nodeIndex: 1,
        payload: "Rate",
      },
      {
        title: {
          ar: "3 · الرسم المتقدم (Advanced)",
          en: "3 · Advanced Chart",
        },
        body: {
          ar: "حرارية ورصاصة وصندوق بسؤال يناسب.",
          en: "Heatmap, bullet, box by fitting question.",
        },
        nodeIndex: 2,
        payload: "Advanced Chart",
      },
      {
        title: {
          ar: "4 · الصدق (Honesty)",
          en: "4 · Honesty",
        },
        body: {
          ar: "محاور مسماة وتوقع بعدم يقين معلن.",
          en: "Labeled axes, forecast with declared uncertainty.",
        },
        nodeIndex: 3,
        payload: "Honesty",
      },
    ],
  },
  "tableau/tableau-dashboard-design-layout-devices": {
    title: {
      ar: "محاكاة تفاعلية: تصميم لوحات المؤشرات (Dashboard Design)",
      en: "Interactive simulation: Dashboard design",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "السؤال (Question)",
          en: "Question",
        },
        role: {
          ar: "قرار وجمهور واحد قبل الرسوم.",
          en: "One decision and audience before charts.",
        },
        detail: {
          ar: "قرار وجمهور واحد قبل الرسوم.",
          en: "One decision and audience before charts.",
        },
        examples: ["Question"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "المؤشرات (KPIs)",
          en: "KPIs",
        },
        role: {
          ar: "أرقام كبيرة بمقارنة هدف وفترة.",
          en: "Large numbers vs target and period.",
        },
        detail: {
          ar: "أرقام كبيرة بمقارنة هدف وفترة.",
          en: "Large numbers vs target and period.",
        },
        examples: ["KPIs"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الاتجاه والتفصيل (Trend/Detail)",
          en: "Trend and Detail",
        },
        role: {
          ar: "رسم رئيسي ثم مناطق أو منتجات.",
          en: "Main chart then regions or products.",
        },
        detail: {
          ar: "رسم رئيسي ثم مناطق أو منتجات.",
          en: "Main chart then regions or products.",
        },
        examples: ["Trend and Detail"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "الأجهزة (Devices)",
          en: "Devices",
        },
        role: {
          ar: "تخطيط جوال وحاسوب مختبر حقيقيًا.",
          en: "Phone/desktop layouts really tested.",
        },
        detail: {
          ar: "تخطيط جوال وحاسوب مختبر حقيقيًا.",
          en: "Phone/desktop layouts really tested.",
        },
        examples: ["Devices"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السؤال (Question)",
          en: "1 · Question",
        },
        body: {
          ar: "قرار وجمهور واحد قبل الرسوم.",
          en: "One decision and audience before charts.",
        },
        nodeIndex: 0,
        payload: "Question",
      },
      {
        title: {
          ar: "2 · المؤشرات (KPIs)",
          en: "2 · KPIs",
        },
        body: {
          ar: "أرقام كبيرة بمقارنة هدف وفترة.",
          en: "Large numbers vs target and period.",
        },
        nodeIndex: 1,
        payload: "KPIs",
      },
      {
        title: {
          ar: "3 · الاتجاه والتفصيل (Trend/Detail)",
          en: "3 · Trend and Detail",
        },
        body: {
          ar: "رسم رئيسي ثم مناطق أو منتجات.",
          en: "Main chart then regions or products.",
        },
        nodeIndex: 2,
        payload: "Trend and Detail",
      },
      {
        title: {
          ar: "4 · الأجهزة (Devices)",
          en: "4 · Devices",
        },
        body: {
          ar: "تخطيط جوال وحاسوب مختبر حقيقيًا.",
          en: "Phone/desktop layouts really tested.",
        },
        nodeIndex: 3,
        payload: "Devices",
      },
    ],
  },
  "tableau/tableau-dashboard-actions-interactivity": {
    title: {
      ar: "محاكاة تفاعلية: تفاعلات اللوحة (Dashboard Actions)",
      en: "Interactive simulation: Dashboard actions",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "المصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "رسم ينقر أو يمرر فوق علاماته.",
          en: "Chart whose marks are clicked/hovered.",
        },
        detail: {
          ar: "رسم ينقر أو يمرر فوق علاماته.",
          en: "Chart whose marks are clicked/hovered.",
        },
        examples: ["Source"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الفعل (Action)",
          en: "Action",
        },
        role: {
          ar: "فلتر أو تمييز أو رابط أو معامل/مجموعة.",
          en: "Filter, highlight, URL, parameter/set.",
        },
        detail: {
          ar: "فلتر أو تمييز أو رابط أو معامل/مجموعة.",
          en: "Filter, highlight, URL, parameter/set.",
        },
        examples: ["Action"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الأهداف (Targets)",
          en: "Targets",
        },
        role: {
          ar: "رسوم تتفلتر أو تتميز أو تعيد حساب.",
          en: "Charts filtering, highlighting, recomputing.",
        },
        detail: {
          ar: "رسوم تتفلتر أو تتميز أو تعيد حساب.",
          en: "Charts filtering, highlighting, recomputing.",
        },
        examples: ["Targets"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "المسح (Clear)",
          en: "Clear",
        },
        role: {
          ar: "عودة آمنة لكل القيم عند إلغاء تحديد.",
          en: "Safe return to all values on clear.",
        },
        detail: {
          ar: "عودة آمنة لكل القيم عند إلغاء تحديد.",
          en: "Safe return to all values on clear.",
        },
        examples: ["Clear"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المصدر (Source)",
          en: "1 · Source",
        },
        body: {
          ar: "رسم ينقر أو يمرر فوق علاماته.",
          en: "Chart whose marks are clicked/hovered.",
        },
        nodeIndex: 0,
        payload: "Source",
      },
      {
        title: {
          ar: "2 · الفعل (Action)",
          en: "2 · Action",
        },
        body: {
          ar: "فلتر أو تمييز أو رابط أو معامل/مجموعة.",
          en: "Filter, highlight, URL, parameter/set.",
        },
        nodeIndex: 1,
        payload: "Action",
      },
      {
        title: {
          ar: "3 · الأهداف (Targets)",
          en: "3 · Targets",
        },
        body: {
          ar: "رسوم تتفلتر أو تتميز أو تعيد حساب.",
          en: "Charts filtering, highlighting, recomputing.",
        },
        nodeIndex: 2,
        payload: "Targets",
      },
      {
        title: {
          ar: "4 · المسح (Clear)",
          en: "4 · Clear",
        },
        body: {
          ar: "عودة آمنة لكل القيم عند إلغاء تحديد.",
          en: "Safe return to all values on clear.",
        },
        nodeIndex: 3,
        payload: "Clear",
      },
    ],
  },
  "tableau/tableau-stories-data-narrative-annotations": {
    title: {
      ar: "محاكاة تفاعلية: القصص وسرد البيانات (Stories & Narrative)",
      en: "Interactive simulation: Stories and data narrative",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "السياق (Context)",
          en: "Context",
        },
        role: {
          ar: "أين كنا برقم إجمالي ومقارنة.",
          en: "Where we were, total with comparison.",
        },
        detail: {
          ar: "أين كنا برقم إجمالي ومقارنة.",
          en: "Where we were, total with comparison.",
        },
        examples: ["Context"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "التوتر (Tension)",
          en: "Tension",
        },
        role: {
          ar: "مشكلة أو فرصة برقم يشد الانتباه.",
          en: "Problem or opportunity in a gripping number.",
        },
        detail: {
          ar: "مشكلة أو فرصة برقم يشد الانتباه.",
          en: "Problem or opportunity in a gripping number.",
        },
        examples: ["Tension"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الدليل (Evidence)",
          en: "Evidence",
        },
        role: {
          ar: "أين يتركز ولماذا بتعليق حاسم.",
          en: "Where it concentrates and why, decisive annotation.",
        },
        detail: {
          ar: "أين يتركز ولماذا بتعليق حاسم.",
          en: "Where it concentrates and why, decisive annotation.",
        },
        examples: ["Evidence"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "توصية بمالك وموعد وهدف مقاس.",
          en: "Recommendation with owner, date, measured goal.",
        },
        detail: {
          ar: "توصية بمالك وموعد وهدف مقاس.",
          en: "Recommendation with owner, date, measured goal.",
        },
        examples: ["Decision"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السياق (Context)",
          en: "1 · Context",
        },
        body: {
          ar: "أين كنا برقم إجمالي ومقارنة.",
          en: "Where we were, total with comparison.",
        },
        nodeIndex: 0,
        payload: "Context",
      },
      {
        title: {
          ar: "2 · التوتر (Tension)",
          en: "2 · Tension",
        },
        body: {
          ar: "مشكلة أو فرصة برقم يشد الانتباه.",
          en: "Problem or opportunity in a gripping number.",
        },
        nodeIndex: 1,
        payload: "Tension",
      },
      {
        title: {
          ar: "3 · الدليل (Evidence)",
          en: "3 · Evidence",
        },
        body: {
          ar: "أين يتركز ولماذا بتعليق حاسم.",
          en: "Where it concentrates and why, decisive annotation.",
        },
        nodeIndex: 2,
        payload: "Evidence",
      },
      {
        title: {
          ar: "4 · القرار (Decision)",
          en: "4 · Decision",
        },
        body: {
          ar: "توصية بمالك وموعد وهدف مقاس.",
          en: "Recommendation with owner, date, measured goal.",
        },
        nodeIndex: 3,
        payload: "Decision",
      },
    ],
  },
  "tableau/tableau-publishing-public-server-cloud-permissions": {
    title: {
      ar: "محاكاة تفاعلية: النشر والصلاحيات (Publishing & Permissions)",
      en: "Interactive simulation: Publishing and permissions",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الحساسية (Sensitivity)",
          en: "Sensitivity",
        },
        role: {
          ar: "وهمي عام أم حقيقي حساس يقرر الوجهة.",
          en: "Invented/public vs real/sensitive decides destination.",
        },
        detail: {
          ar: "وهمي عام أم حقيقي حساس يقرر الوجهة.",
          en: "Invented/public vs real/sensitive decides destination.",
        },
        examples: ["Sensitivity"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "الوجهة (Destination)",
          en: "Destination",
        },
        role: {
          ar: "Public علني أو Cloud/Server خاص.",
          en: "Public open or Cloud/Server private.",
        },
        detail: {
          ar: "Public علني أو Cloud/Server خاص.",
          en: "Public open or Cloud/Server private.",
        },
        examples: ["Destination"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "الصلاحيات (Permissions)",
          en: "Permissions",
        },
        role: {
          ar: "مشاريع ومجموعات وأدوار وأمن صفوف.",
          en: "Projects, groups, roles, row security.",
        },
        detail: {
          ar: "مشاريع ومجموعات وأدوار وأمن صفوف.",
          en: "Projects, groups, roles, row security.",
        },
        examples: ["Permissions"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "التوزيع (Distribution)",
          en: "Distribution",
        },
        role: {
          ar: "تحديث واشتراكات وتنبيهات مراجعة المستقبلين.",
          en: "Refresh, subscriptions, alerts, reviewed recipients.",
        },
        detail: {
          ar: "تحديث واشتراكات وتنبيهات مراجعة المستقبلين.",
          en: "Refresh, subscriptions, alerts, reviewed recipients.",
        },
        examples: ["Distribution"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحساسية (Sensitivity)",
          en: "1 · Sensitivity",
        },
        body: {
          ar: "وهمي عام أم حقيقي حساس يقرر الوجهة.",
          en: "Invented/public vs real/sensitive decides destination.",
        },
        nodeIndex: 0,
        payload: "Sensitivity",
      },
      {
        title: {
          ar: "2 · الوجهة (Destination)",
          en: "2 · Destination",
        },
        body: {
          ar: "Public علني أو Cloud/Server خاص.",
          en: "Public open or Cloud/Server private.",
        },
        nodeIndex: 1,
        payload: "Destination",
      },
      {
        title: {
          ar: "3 · الصلاحيات (Permissions)",
          en: "3 · Permissions",
        },
        body: {
          ar: "مشاريع ومجموعات وأدوار وأمن صفوف.",
          en: "Projects, groups, roles, row security.",
        },
        nodeIndex: 2,
        payload: "Permissions",
      },
      {
        title: {
          ar: "4 · التوزيع (Distribution)",
          en: "4 · Distribution",
        },
        body: {
          ar: "تحديث واشتراكات وتنبيهات مراجعة المستقبلين.",
          en: "Refresh, subscriptions, alerts, reviewed recipients.",
        },
        nodeIndex: 3,
        payload: "Distribution",
      },
    ],
  },
  "tableau/tableau-performance-optimization": {
    title: {
      ar: "محاكاة تفاعلية: تحسين الأداء (Performance Optimization)",
      en: "Interactive simulation: Performance optimization",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "القياس (Measure)",
          en: "Measure",
        },
        role: {
          ar: "مسجل أداء بأزمنة أحداث حقيقية.",
          en: "Performance Recorder with real event times.",
        },
        detail: {
          ar: "مسجل أداء بأزمنة أحداث حقيقية.",
          en: "Performance Recorder with real event times.",
        },
        examples: ["Measure"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "عنق الزجاجة (Bottleneck)",
          en: "Bottleneck",
        },
        role: {
          ar: "أبطأ استعلام أو رسم أو حساب.",
          en: "Slowest query, render, or calculation.",
        },
        detail: {
          ar: "أبطأ استعلام أو رسم أو حساب.",
          en: "Slowest query, render, or calculation.",
        },
        examples: ["Bottleneck"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "العلاج (Treat)",
          en: "Treat",
        },
        role: {
          ar: "بيانات وعلامات وحساب أقل وأبسط.",
          en: "Less, simpler data, marks, calculation.",
        },
        detail: {
          ar: "بيانات وعلامات وحساب أقل وأبسط.",
          en: "Less, simpler data, marks, calculation.",
        },
        examples: ["Treat"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "الإثبات (Prove)",
          en: "Prove",
        },
        role: {
          ar: "قبل وبعد لنفس التفاعل برقم.",
          en: "Before/after same interaction by number.",
        },
        detail: {
          ar: "قبل وبعد لنفس التفاعل برقم.",
          en: "Before/after same interaction by number.",
        },
        examples: ["Prove"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القياس (Measure)",
          en: "1 · Measure",
        },
        body: {
          ar: "مسجل أداء بأزمنة أحداث حقيقية.",
          en: "Performance Recorder with real event times.",
        },
        nodeIndex: 0,
        payload: "Measure",
      },
      {
        title: {
          ar: "2 · عنق الزجاجة (Bottleneck)",
          en: "2 · Bottleneck",
        },
        body: {
          ar: "أبطأ استعلام أو رسم أو حساب.",
          en: "Slowest query, render, or calculation.",
        },
        nodeIndex: 1,
        payload: "Bottleneck",
      },
      {
        title: {
          ar: "3 · العلاج (Treat)",
          en: "3 · Treat",
        },
        body: {
          ar: "بيانات وعلامات وحساب أقل وأبسط.",
          en: "Less, simpler data, marks, calculation.",
        },
        nodeIndex: 2,
        payload: "Treat",
      },
      {
        title: {
          ar: "4 · الإثبات (Prove)",
          en: "4 · Prove",
        },
        body: {
          ar: "قبل وبعد لنفس التفاعل برقم.",
          en: "Before/after same interaction by number.",
        },
        nodeIndex: 3,
        payload: "Prove",
      },
    ],
  },
  "tableau/tableau-vs-power-bi-tool-choice": {
    title: {
      ar: "محاكاة تفاعلية: مقارنة Power BI وTableau واختيار الأداة (Tool Choice)",
      en: "Interactive simulation: Power BI vs Tableau and tool choice",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "السياق (Context)",
          en: "Context",
        },
        role: {
          ar: "نظام بيئي ومهارة فريق وميزانية حقيقية.",
          en: "Ecosystem, team skill, real budget.",
        },
        detail: {
          ar: "نظام بيئي ومهارة فريق وميزانية حقيقية.",
          en: "Ecosystem, team skill, real budget.",
        },
        examples: ["Context"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "المعايير (Criteria)",
          en: "Criteria",
        },
        role: {
          ar: "كلفة وتكامل وتصور وحوكمة بأوزان.",
          en: "Cost, integration, visualization, governance weighted.",
        },
        detail: {
          ar: "كلفة وتكامل وتصور وحوكمة بأوزان.",
          en: "Cost, integration, visualization, governance weighted.",
        },
        examples: ["Criteria"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "التجربة (Trial)",
          en: "Trial",
        },
        role: {
          ar: "سؤال وبيانات ومستخدمون حقيقيون أسبوعين.",
          en: "Real question, data, users, two weeks.",
        },
        detail: {
          ar: "سؤال وبيانات ومستخدمون حقيقيون أسبوعين.",
          en: "Real question, data, users, two weeks.",
        },
        examples: ["Trial"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "موثق قابل لإعادة نظر سنوية.",
          en: "Documented, revisitable yearly.",
        },
        detail: {
          ar: "موثق قابل لإعادة نظر سنوية.",
          en: "Documented, revisitable yearly.",
        },
        examples: ["Decision"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السياق (Context)",
          en: "1 · Context",
        },
        body: {
          ar: "نظام بيئي ومهارة فريق وميزانية حقيقية.",
          en: "Ecosystem, team skill, real budget.",
        },
        nodeIndex: 0,
        payload: "Context",
      },
      {
        title: {
          ar: "2 · المعايير (Criteria)",
          en: "2 · Criteria",
        },
        body: {
          ar: "كلفة وتكامل وتصور وحوكمة بأوزان.",
          en: "Cost, integration, visualization, governance weighted.",
        },
        nodeIndex: 1,
        payload: "Criteria",
      },
      {
        title: {
          ar: "3 · التجربة (Trial)",
          en: "3 · Trial",
        },
        body: {
          ar: "سؤال وبيانات ومستخدمون حقيقيون أسبوعين.",
          en: "Real question, data, users, two weeks.",
        },
        nodeIndex: 2,
        payload: "Trial",
      },
      {
        title: {
          ar: "4 · القرار (Decision)",
          en: "4 · Decision",
        },
        body: {
          ar: "موثق قابل لإعادة نظر سنوية.",
          en: "Documented, revisitable yearly.",
        },
        nodeIndex: 3,
        payload: "Decision",
      },
    ],
  },
  "tableau/tableau-capstone-interactive-dashboard-rubric": {
    title: {
      ar: "محاكاة تفاعلية: المشروع الختامي (Capstone)",
      en: "Interactive simulation: Capstone",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع المراحل الأربع خطوة بخطوة، وانقر أي مرحلة لترى عملها وعلاقتها بسؤال الدرس.",
      en: "Play the simulation through the four stages step by step, and click any stage to see its job and relation to the lesson question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "السؤال (Question)",
          en: "Question",
        },
        role: {
          ar: "قرار وجمهور يحكمان كل عنصر.",
          en: "Decision and audience governing every element.",
        },
        detail: {
          ar: "قرار وجمهور يحكمان كل عنصر.",
          en: "Decision and audience governing every element.",
        },
        examples: ["Question"],
        hue: 210,
      },
      {
        id: "node-2",
        label: {
          ar: "البناء (Build)",
          en: "Build",
        },
        role: {
          ar: "بيانات وحسابات وتفاعل وتخطيط أجهزة.",
          en: "Data, calculations, interaction, device layout.",
        },
        detail: {
          ar: "بيانات وحسابات وتفاعل وتخطيط أجهزة.",
          en: "Data, calculations, interaction, device layout.",
        },
        examples: ["Build"],
        hue: 180,
      },
      {
        id: "node-3",
        label: {
          ar: "القصة (Story)",
          en: "Story",
        },
        role: {
          ar: "نقاط مرتبة لقرار بمالك وهدف.",
          en: "Ordered points to decision with owner and goal.",
        },
        detail: {
          ar: "نقاط مرتبة لقرار بمالك وهدف.",
          en: "Ordered points to decision with owner and goal.",
        },
        examples: ["Story"],
        hue: 150,
      },
      {
        id: "node-4",
        label: {
          ar: "النشر والتقييم (Publish/Assess)",
          en: "Publish and Assess",
        },
        role: {
          ar: "وجهة آمنة وسلّم 100 ومعرض موثق.",
          en: "Safe destination, 100 rubric, documented portfolio.",
        },
        detail: {
          ar: "وجهة آمنة وسلّم 100 ومعرض موثق.",
          en: "Safe destination, 100 rubric, documented portfolio.",
        },
        examples: ["Publish and Assess"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السؤال (Question)",
          en: "1 · Question",
        },
        body: {
          ar: "قرار وجمهور يحكمان كل عنصر.",
          en: "Decision and audience governing every element.",
        },
        nodeIndex: 0,
        payload: "Question",
      },
      {
        title: {
          ar: "2 · البناء (Build)",
          en: "2 · Build",
        },
        body: {
          ar: "بيانات وحسابات وتفاعل وتخطيط أجهزة.",
          en: "Data, calculations, interaction, device layout.",
        },
        nodeIndex: 1,
        payload: "Build",
      },
      {
        title: {
          ar: "3 · القصة (Story)",
          en: "3 · Story",
        },
        body: {
          ar: "نقاط مرتبة لقرار بمالك وهدف.",
          en: "Ordered points to decision with owner and goal.",
        },
        nodeIndex: 2,
        payload: "Story",
      },
      {
        title: {
          ar: "4 · النشر والتقييم (Publish/Assess)",
          en: "4 · Publish and Assess",
        },
        body: {
          ar: "وجهة آمنة وسلّم 100 ومعرض موثق.",
          en: "Safe destination, 100 rubric, documented portfolio.",
        },
        nodeIndex: 3,
        payload: "Publish and Assess",
      },
    ],
  },
};
