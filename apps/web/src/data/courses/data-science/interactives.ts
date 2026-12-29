import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Data Science lesson, keyed by course/lesson. */
export const dataScienceLessonInteractives: Record<string, LessonInteractive> =
  {
    "data-science/data-science-from-zero-tools-first-success": {
      title: {
        ar: "محاكاة: من سؤال إلى أول قرار بيانات (Question to First Data Decision)",
        en: "Simulation: question to first data decision",
      },
      intro: {
        ar: "تتبع أول نجاح كامل: سؤال وجدول وحساب متحقق وقرار بحد صريح، وانقر كل عقدة.",
        en: "Follow a complete first success: question, table, verified computation, and decision with explicit limit. Click each node.",
      },
      layout: "flow",
      nodes: [
        {
          id: "question",
          label: { ar: "السؤال (Question)", en: "Question" },
          role: { ar: "قرار قابل للقياس", en: "Measurable decision" },
          detail: {
            ar: "نبدأ بسؤال: هل زادت مبيعات أيام الإعلان؟ سؤال واضح يوجه كل خطوة بعده ويمنع تحليلًا بلا هدف.",
            en: "Start with a question: did advertised days sell more? A clear question guides every later step and prevents aimless analysis.",
          },
          examples: ["سؤال قرار", "وحدة وفترة"],
          hue: 210,
        },
        {
          id: "data",
          label: { ar: "البيانات (Data)", en: "Data" },
          role: { ar: "جدول صف لكل يوم", en: "Table, one row per day" },
          detail: {
            ar: "مبيعات سبعة أيام في جدول: صف لكل يوم وعمود للمبلغ. نفحص مفقودًا ووحدة قبل أي حساب.",
            en: "Seven days of sales in a table: row per day, amount column. Check missing values and unit before computing.",
          },
          examples: ["CSV", "جدول بيانات"],
          hue: 180,
        },
        {
          id: "compute",
          label: { ar: "الحساب (Compute)", en: "Compute" },
          role: { ar: "مجموع ومتوسط بPython", en: "Sum and average in Python" },
          detail: {
            ar: "قائمة مبيعات ودالتا sum وlen تعطيان مجموعًا 1000 ومتوسطًا 142.86، ونتحقق بصيغة جدول مستقلة.",
            en: "Sales list with sum and len gives total 1000 and average 142.86, verified by an independent spreadsheet formula.",
          },
          examples: ["sum", "AVERAGE"],
          hue: 150,
        },
        {
          id: "decision",
          label: { ar: "القرار (Decision)", en: "Decision" },
          role: {
            ar: "جملة بوحدة وفترة وحد",
            en: "Sentence with unit, period, limit",
          },
          detail: {
            ar: "النتيجة تصبح قرارًا: متوسط يومي 142.86 ألف جنيه آخر 7 أيام، بحد أسبوع قصير لا يمثل مواسم.",
            en: "Result becomes a decision: daily average 142.86 thousand EGP over 7 days, limited by a short week not representing seasons.",
          },
          examples: ["قرار", "متابعة"],
          hue: 120,
        },
      ],
      steps: [
        {
          title: { ar: "1 · اسأل", en: "1 · Ask" },
          body: {
            ar: "صغ سؤالًا قابلًا للقياس بوحدة وفترة قبل لمس البيانات.",
            en: "Frame a measurable question with unit and period before touching data.",
          },
          nodeIndex: 0,
          payload: "question?",
        },
        {
          title: { ar: "2 · اجمع وافحص", en: "2 · Collect and check" },
          body: {
            ar: "جدول سبعة أيام يفحص مفقودًا ووحدة ونوع مبلغ.",
            en: "Seven-day table checked for missing, unit, and amount type.",
          },
          nodeIndex: 1,
          payload: "7 rows",
        },
        {
          title: { ar: "3 · احسب وتحقق", en: "3 · Compute and verify" },
          body: {
            ar: "Python وجدول بيانات يعطيان 1000 و142.86 متطابقين.",
            en: "Python and spreadsheet both give 1000 and 142.86.",
          },
          nodeIndex: 2,
          payload: "142.86",
        },
        {
          title: { ar: "4 · قرر وتابع", en: "4 · Decide and follow up" },
          body: {
            ar: "جملة قرار بحد صريح ومتابعة أسبوع تالٍ للمقارنة.",
            en: "Decision sentence with explicit limit and next-week follow-up.",
          },
          nodeIndex: 3,
          payload: "decision ✓",
        },
      ],
    },
  };
