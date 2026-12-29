import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for key Power BI lessons, keyed by course/lesson slug. */
export const powerBiLessonInteractives: Record<string, LessonInteractive> = {
  "power-bi/what-is-power-bi-components": {
    title: {
      ar: "محاكاة: رحلة بيانات Power BI من مصدر إلى قرار (Data Journey)",
      en: "Simulation: Power BI data journey from source to decision",
    },
    intro: {
      ar: "تتبّع 6 صفوف مبيعات من ملف خام عبر التنظيف والنموذج وDAX إلى بطاقة 300، وانقر كل عقدة.",
      en: "Follow 6 sales rows from a raw file through cleaning, model, and DAX to the 300 card; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "source",
        label: {
          ar: "المصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "Excel وCSV وقواعد بيانات",
          en: "Excel, CSV, databases",
        },
        detail: {
          ar: "بيانات خام متناثرة: 6 طلبات بمنطقتين ومنتجين وسنتين.",
          en: "Scattered raw data: 6 orders, two regions, two products, two years.",
        },
        examples: ["sales.csv", "SQL Server", "Excel"],
        hue: 210,
      },
      {
        id: "query",
        label: {
          ar: "Power Query (التنظيف)",
          en: "Power Query",
        },
        role: {
          ar: "تشكيل بخطوات قابلة إعادة",
          en: "Re-runnable shaping steps",
        },
        detail: {
          ar: "أنواع صحيحة وتوحيد أسماء وإزالة تكرار قبل النموذج.",
          en: "Correct types, standardized names, deduplication before the model.",
        },
        examples: ["Trim", "Types", "Remove Duplicates"],
        hue: 180,
      },
      {
        id: "model",
        label: {
          ar: "النموذج النجمي (Star Model)",
          en: "Star Model",
        },
        role: {
          ar: "حقائق وأبعاد وعلاقات",
          en: "Facts, dimensions, relationships",
        },
        detail: {
          ar: "FactSales وسط DimCustomer وDimProduct وDimDate بعلاقات واحد-لكثير.",
          en: "FactSales centered among DimCustomer, DimProduct, DimDate, one-to-many.",
        },
        examples: ["FactSales", "DimCustomer", "DimDate"],
        hue: 45,
      },
      {
        id: "dax",
        label: {
          ar: "مقاييس DAX (Measures)",
          en: "DAX Measures",
        },
        role: {
          ar: "حساب بسياق فلترة",
          en: "Calculation in filter context",
        },
        detail: {
          ar: "Total Revenue يجمع Qty×Price: كلي 300 وشمال 210 وجنوب 90.",
          en: "Total Revenue sums Qty×Price: total 300, North 210, South 90.",
        },
        examples: ["SUMX", "CALCULATE", "Margin 36%"],
        hue: 120,
      },
      {
        id: "service",
        label: {
          ar: "الخدمة والنشر (Service)",
          en: "Service",
        },
        role: {
          ar: "مشاركة وتحديث وRLS",
          en: "Sharing, refresh, RLS",
        },
        detail: {
          ar: "نشر مؤسسي بصلاحيات وتحديث مجدول وأدوار منطقة.",
          en: "Organizational publishing with permissions, scheduled refresh, region roles.",
        },
        examples: ["Workspace", "App", "RLS"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اتصال",
          en: "1 · Connect",
        },
        body: {
          ar: "نتصل بملف مبيعات 6 صفوف عبر Get Data.",
          en: "Connect to a 6-row sales file via Get Data.",
        },
        nodeIndex: 0,
        payload: "sales.csv",
      },
      {
        title: {
          ar: "2 · تنظيف",
          en: "2 · Clean",
        },
        body: {
          ar: "Power Query يصلح أنواعًا ويوحد North وSouth.",
          en: "Power Query fixes types and standardizes North/South.",
        },
        nodeIndex: 1,
        payload: "Transform",
      },
      {
        title: {
          ar: "3 · نمذجة",
          en: "3 · Model",
        },
        body: {
          ar: "نجمة حقائق وأبعاد وعلاقات Single.",
          en: "Star of facts and dimensions, Single relationships.",
        },
        nodeIndex: 2,
        payload: "Star",
      },
      {
        title: {
          ar: "4 · حساب وعرض",
          en: "4 · Calculate and show",
        },
        body: {
          ar: "مقياس إيراد بطاقة 300 وأعمدة منطقة 210/90.",
          en: "Revenue measure card 300, region columns 210/90.",
        },
        nodeIndex: 3,
        payload: "300",
      },
      {
        title: {
          ar: "5 · نشر مؤمن",
          en: "5 · Secured publish",
        },
        body: {
          ar: "خدمة بتحديث مجدول وRLS منطقة.",
          en: "Service with scheduled refresh and region RLS.",
        },
        nodeIndex: 4,
        payload: "Publish",
      },
    ],
  },
  "power-bi/dax-row-context-filter-context": {
    title: {
      ar: "محاكاة: سياقا الصف والفلترة (Row and Filter Context)",
      en: "Simulation: row and filter context",
    },
    intro: {
      ar: "تتبّع SUMX وهو يزور صفوفًا مرئية بسياق فلترة North حتى 210.",
      en: "Trace SUMX visiting filter-visible rows under North context to 210.",
    },
    layout: "flow",
    nodes: [
      {
        id: "slicer",
        label: {
          ar: "Slicer المنطقة (Region)",
          en: "Region Slicer",
        },
        role: {
          ar: "يبني سياق فلترة",
          en: "Builds filter context",
        },
        detail: {
          ar: "اختيار North يقلص صفوفًا مرئية لأربعة.",
          en: "Choosing North reduces visible rows to four.",
        },
        examples: ["North", "210"],
        hue: 210,
      },
      {
        id: "rows",
        label: {
          ar: "صفوف مرئية (Visible Rows)",
          en: "Visible Rows",
        },
        role: {
          ar: "4 طلبات شمالية",
          en: "4 northern orders",
        },
        detail: {
          ar: "صفوف 1 و3 و4 و5 بإيرادات 100 و20 و50 و40.",
          en: "Rows 1, 3, 4, 5 with revenues 100, 20, 50, 40.",
        },
        examples: ["100", "20", "50", "40"],
        hue: 160,
      },
      {
        id: "sumx",
        label: {
          ar: "SUMX (مكرّر)",
          en: "SUMX Iterator",
        },
        role: {
          ar: "سياق صف لكل زيارة",
          en: "Row context per visit",
        },
        detail: {
          ar: "كل صف Qty×Price ثم جمع النتائج.",
          en: "Each row Qty×Price, then sum results.",
        },
        examples: ["2×50", "1×20", "1×50", "1×40"],
        hue: 45,
      },
      {
        id: "card",
        label: {
          ar: "بطاقة نتيجة (Card)",
          en: "Result Card",
        },
        role: {
          ar: "210 بسياق North",
          en: "210 in North context",
        },
        detail: {
          ar: "نفس مقياس يعطي 300 بلا فلتر و210 مع North.",
          en: "Same measure gives 300 unfiltered, 210 with North.",
        },
        examples: ["300", "210", "90"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فلتر",
          en: "1 · Filter",
        },
        body: {
          ar: "Slicer North يبني سياق فلترة.",
          en: "North slicer builds filter context.",
        },
        nodeIndex: 0,
        payload: "Region=North",
      },
      {
        title: {
          ar: "2 · صفوف",
          en: "2 · Rows",
        },
        body: {
          ar: "أربعة صفوف مرئية فقط.",
          en: "Only four visible rows.",
        },
        nodeIndex: 1,
        payload: "4 rows",
      },
      {
        title: {
          ar: "3 · تكرار",
          en: "3 · Iterate",
        },
        body: {
          ar: "SUMX يزور كل صف بسياق صف.",
          en: "SUMX visits each row in row context.",
        },
        nodeIndex: 2,
        payload: "SUMX",
      },
      {
        title: {
          ar: "4 · نتيجة",
          en: "4 · Result",
        },
        body: {
          ar: "مجموع 100+20+50+40 يساوي 210.",
          en: "Sum 100+20+50+40 equals 210.",
        },
        nodeIndex: 3,
        payload: "210",
      },
    ],
  },
  "power-bi/row-level-security-static": {
    title: {
      ar: "محاكاة: أمن مستوى الصف بالمنطقة (Region RLS)",
      en: "Simulation: region row-level security",
    },
    intro: {
      ar: "مستخدم شمال يرى 210 وجنوب يرى 90 ومدير شامل يرى 300 من نموذج واحد.",
      en: "North user sees 210, South sees 90, all manager sees 300 from one model.",
    },
    layout: "flow",
    nodes: [
      {
        id: "north",
        label: {
          ar: "مستخدم North",
          en: "North User",
        },
        role: {
          ar: "دور فلتر منطقة",
          en: "Region filter role",
        },
        detail: {
          ar: 'Customer[Region]="North" يقيّد صفوفًا قبل DAX.',
          en: 'Customer[Region]="North" restricts rows before DAX.',
        },
        examples: ["Sara", "Lina", "210"],
        hue: 160,
      },
      {
        id: "south",
        label: {
          ar: "مستخدم South",
          en: "South User",
        },
        role: {
          ar: "دور فلتر منطقة",
          en: "Region filter role",
        },
        detail: {
          ar: "طلبا Omar فقط بإيراد 90.",
          en: "Only Omar's orders, revenue 90.",
        },
        examples: ["Omar", "90"],
        hue: 30,
      },
      {
        id: "model",
        label: {
          ar: "نموذج منشور (Published Model)",
          en: "Published Model",
        },
        role: {
          ar: "RLS قبل مقاييس",
          en: "RLS before measures",
        },
        detail: {
          ar: "مقياس North ثابت داخل دور South يعيد فراغًا.",
          en: "Fixed North measure inside South role returns blank.",
        },
        examples: ["RLS", "Viewer"],
        hue: 280,
      },
      {
        id: "all",
        label: {
          ar: "مدير شامل (All Manager)",
          en: "All Manager",
        },
        role: {
          ar: "دور All موثق",
          en: "Documented All role",
        },
        detail: {
          ar: "يرى إجمالي 300 بصلاحية صريحة.",
          en: "Sees total 300 by explicit permission.",
        },
        examples: ["300"],
        hue: 210,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دخول شمال",
          en: "1 · North sign-in",
        },
        body: {
          ar: "هوية مستخدم تطابق دور North.",
          en: "User identity matches North role.",
        },
        nodeIndex: 0,
        payload: "North role",
      },
      {
        title: {
          ar: "2 · تقييد صفوف",
          en: "2 · Row restriction",
        },
        body: {
          ar: "صفوف South غير مرئية أصلًا.",
          en: "South rows are invisible entirely.",
        },
        nodeIndex: 2,
        payload: "RLS",
      },
      {
        title: {
          ar: "3 · نتيجة شمال",
          en: "3 · North result",
        },
        body: {
          ar: "بطاقة إيراد 210 فقط.",
          en: "Revenue card 210 only.",
        },
        nodeIndex: 0,
        payload: "210",
      },
      {
        title: {
          ar: "4 · مدير شامل",
          en: "4 · All manager",
        },
        body: {
          ar: "دور All صريح يرى 300.",
          en: "Explicit All role sees 300.",
        },
        nodeIndex: 3,
        payload: "300",
      },
    ],
  },
  "power-bi/capstone-executive-dashboard-rubric": {
    title: {
      ar: "محاكاة: لوحة تنفيذية وقرار (Executive Dashboard Decision)",
      en: "Simulation: executive dashboard and decision",
    },
    intro: {
      ar: "من بطاقات KPI إلى خطر تركيز وتوصية تنويع بأرقام مثالنا.",
      en: "From KPI cards to concentration risk and diversification recommendation with our numbers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "kpi",
        label: {
          ar: "بطاقات KPI",
          en: "KPI Cards",
        },
        role: {
          ar: "إيراد وهامش ونمو",
          en: "Revenue, margin, growth",
        },
        detail: {
          ar: "إيراد 300 وهامش 36% ونمو سنوي 228.57%.",
          en: "Revenue 300, margin 36%, YoY growth 228.57%.",
        },
        examples: ["300", "36%", "+228.57%"],
        hue: 210,
      },
      {
        id: "risk",
        label: {
          ar: "خطر تركيز (Concentration Risk)",
          en: "Concentration Risk",
        },
        role: {
          ar: "أعلى عميلين 83.33%",
          en: "Top two customers 83.33%",
        },
        detail: {
          ar: "Sara وOmar ‏250 من 300 اعتماد خطير.",
          en: "Sara and Omar 250 of 300, dangerous dependence.",
        },
        examples: ["250/300", "83.33%"],
        hue: 0,
      },
      {
        id: "detail",
        label: {
          ar: "تفاصيل Drill-through",
          en: "Drill-through Detail",
        },
        role: {
          ar: "عميل وطلباته وحصته",
          en: "Customer, orders, share",
        },
        detail: {
          ar: "Sara ‏160 و3 طلبات وحصة 53.33%.",
          en: "Sara 160, 3 orders, 53.33% share.",
        },
        examples: ["Sara 160"],
        hue: 160,
      },
      {
        id: "decision",
        label: {
          ar: "توصية قرار (Recommendation)",
          en: "Recommendation",
        },
        role: {
          ar: "تنويع قبل توسع",
          en: "Diversify before scaling",
        },
        detail: {
          ar: "تنويع قاعدة عملاء وتوسيع بيانات قبل قرار توسع.",
          en: "Diversify customer base and expand data before scaling decision.",
        },
        examples: ["Diversify"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نتيجة",
          en: "1 · Result",
        },
        body: {
          ar: "نمو قوي وهامش فوق هدف.",
          en: "Strong growth, margin above target.",
        },
        nodeIndex: 0,
        payload: "KPI",
      },
      {
        title: {
          ar: "2 · خطر",
          en: "2 · Risk",
        },
        body: {
          ar: "تركيز عميلين 83.33% يهدد استمرارية.",
          en: "Two-customer concentration 83.33% threatens continuity.",
        },
        nodeIndex: 1,
        payload: "Risk",
      },
      {
        title: {
          ar: "3 · تفصيل",
          en: "3 · Detail",
        },
        body: {
          ar: "Drill-through يثبت Sara ‏160 وحصتها.",
          en: "Drill-through proves Sara 160 and her share.",
        },
        nodeIndex: 2,
        payload: "Sara",
      },
      {
        title: {
          ar: "4 · قرار",
          en: "4 · Decision",
        },
        body: {
          ar: "تنويع عملاء بمالك وموعد.",
          en: "Diversify customers with owner and date.",
        },
        nodeIndex: 3,
        payload: "Decide",
      },
    ],
  },
};
