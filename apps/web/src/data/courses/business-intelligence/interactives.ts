import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Business Intelligence lesson, keyed by course/lesson. */
export const businessIntelligenceLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "business-intelligence/business-intelligence-from-zero-first-dashboard": {
    title: {
      ar: "محاكاة: من سؤال إدارة إلى أول لوحة (Management Question to First Dashboard)",
      en: "Simulation: management question to first dashboard",
    },
    intro: {
      ar: "تتبع أول لوحة كاملة: سؤال وجدول نظيف ومؤشرات متحقق منها ونشر آمن، وانقر كل عقدة.",
      en: "Follow a complete first dashboard: question, clean table, verified KPIs, and safe publishing. Click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "question",
        label: { ar: "سؤال الإدارة (Question)", en: "Management question" },
        role: { ar: "أي مدينة تحتاج دعمًا؟", en: "Which city needs support?" },
        detail: {
          ar: "لوحة تبدأ بسؤال إدارة وقرار ومالك، لا برسوم جميلة بلا فعل.",
          en: "A dashboard starts with a management question, decision, and owner, not pretty charts without action.",
        },
        examples: ["هدف", "مالك قرار"],
        hue: 210,
      },
      {
        id: "table",
        label: { ar: "جدول نظيف (Clean Table)", en: "Clean table" },
        role: { ar: "صف لكل طلب", en: "One row per order" },
        detail: {
          ar: "طلبات بتاريخ ومدينة ومبلغ، بلا مجاميع داخل البيانات وبلا خلايا مدمجة.",
          en: "Orders with date, city, and amount, no totals inside data and no merged cells.",
        },
        examples: ["CSV", "SUM"],
        hue: 180,
      },
      {
        id: "kpi",
        label: { ar: "مؤشرات (KPIs)", en: "KPIs" },
        role: { ar: "إجمالي وطلبات ومتوسط", en: "Total, orders, average" },
        detail: {
          ar: "بطاقات إجمالي 360 وطلبات 3 ومتوسط 120 تتحقق بصيغ جدول مستقلة قبل نشر.",
          en: "Cards for total 360, orders 3, average 120 verified by independent spreadsheet formulas before publishing.",
        },
        examples: ["360", "120"],
        hue: 150,
      },
      {
        id: "dashboard",
        label: { ar: "اللوحة (Dashboard)", en: "Dashboard" },
        role: {
          ar: "رسم بمدينة وعنوان رسالة",
          en: "City chart, message title",
        },
        detail: {
          ar: "أعمدة قاهرة 270 وجيزة 90 بعنوان يقول الرسالة وفترة ومصدر ووقت تحديث.",
          en: "Bars Cairo 270 and Giza 90 with a title stating the message, period, source, and refresh time.",
        },
        examples: ["Cairo 270", "Giza 90"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · اسأل الإدارة", en: "1 · Ask management" },
        body: {
          ar: "أي مدينة تحتاج دعم مبيعات هذا الأسبوع ومن يقرر؟",
          en: "Which city needs sales support this week and who decides?",
        },
        nodeIndex: 0,
        payload: "question?",
      },
      {
        title: { ar: "2 · نظف الجدول", en: "2 · Clean the table" },
        body: {
          ar: "صف لكل طلب وعناوين واضحة ومبلغ رقمي وتاريخ حقيقي.",
          en: "Row per order, clear headers, numeric amount, real date.",
        },
        nodeIndex: 1,
        payload: "3 orders",
      },
      {
        title: { ar: "3 · احسب المؤشرات", en: "3 · Compute KPIs" },
        body: {
          ar: "إجمالي 360 ومتوسط 120 بصيغ تتحقق يدويًا.",
          en: "Total 360 and average 120 verified manually by formulas.",
        },
        nodeIndex: 2,
        payload: "360 · 120",
      },
      {
        title: { ar: "4 · انشر بأمان", en: "4 · Publish safely" },
        body: {
          ar: "لوحة ببيانات تعليمية آمنة وعنوان رسالة ومصدر وتحديث.",
          en: "Dashboard with safe learning data, message title, source, and refresh.",
        },
        nodeIndex: 3,
        payload: "dashboard ✓",
      },
    ],
  },
};
