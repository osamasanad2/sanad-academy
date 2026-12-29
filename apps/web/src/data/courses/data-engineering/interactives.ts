import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Data Engineering lesson. */
export const dataEngineeringInteractives: Record<string, LessonInteractive> = {
  "data-engineering/what-is-data-engineering-first-pipeline": {
    title: {
      ar: "محاكاة: رحلة أول خط بيانات (First Pipeline Journey)",
      en: "Simulation: your first data pipeline journey",
    },
    intro: {
      ar: "تتبّع مبيعات متجر سند من ملف خام عبر التنظيف والتجميع إلى جدول يومي موثوق، وانقر كل عقدة لترى عملها وقاعدة حمايتها.",
      en: "Follow Sanad Store sales from a raw file through cleaning and aggregation to a trusted daily table, clicking each node for its job and guard rule.",
    },
    layout: "flow",
    nodes: [
      {
        id: "source",
        label: { ar: "المصدر الخام (Raw Source)", en: "Raw Source" },
        role: {
          ar: "ملف مبيعات كما وصل",
          en: "Sales file as it arrived",
        },
        detail: {
          ar: "ملف sales.csv فيه مبالغ فارغة ومرتجع سالب وتكرار محتمل. الخام يحفظ كما هو أولًا حتى يمكن إعادة المعالجة عند اكتشاف خطأ.",
          en: "sales.csv holds null amounts, a negative refund, and possible duplicates. Raw is stored as-is first so reprocessing stays possible when errors surface.",
        },
        examples: ["sales.csv", "order_id", "amount"],
        hue: 210,
      },
      {
        id: "extract",
        label: { ar: "الاستخراج (Extract)", en: "Extract" },
        role: {
          ar: "قراءة وعدّ عند الباب",
          en: "Read and count at the door",
        },
        detail: {
          ar: "DuckDB يقرأ CSV مباشرة كجدول. نعدّ الصفوف الداخلة ونتحقق من مخطط الأعمدة قبل أي تحويل، فالكسر يظهر مبكرًا واضحًا.",
          en: "DuckDB reads the CSV directly as a table. We count incoming rows and validate the column schema before any transform, so breakage appears early and clearly.",
        },
        examples: ["FROM 'sales.csv'", "COUNT(*)", "schema check"],
        hue: 180,
      },
      {
        id: "transform",
        label: { ar: "التحويل (Transform)", en: "Transform" },
        role: {
          ar: "تنظيف وتجميع بقواعد صريحة",
          en: "Clean and aggregate by explicit rules",
        },
        detail: {
          ar: "نستبعد مبلغًا فارغًا موثقًا ونبقي مرتجعًا سالبًا حقيقة عمل، ثم نجمع بحسب التاريخ. كل قاعدة مكتوبة ومعدودة لا تنظيف صامت.",
          en: "We exclude documented null amounts, keep the negative refund as business truth, then aggregate by date. Every rule is written and counted, never silent cleaning.",
        },
        examples: [
          "WHERE amount IS NOT NULL",
          "GROUP BY sale_date",
          "SUM(amount)",
        ],
        hue: 150,
      },
      {
        id: "load",
        label: { ar: "التحميل (Load)", en: "Load" },
        role: {
          ar: "جدول يومي آمن الإعادة",
          en: "Idempotent daily table",
        },
        detail: {
          ar: "CREATE OR REPLACE يبني daily_sales ويستبدله عند إعادة التشغيل فلا تتضاعف المبيعات إن أعيد يوم فشل جزئيًا.",
          en: "CREATE OR REPLACE builds daily_sales and replaces it on rerun, so a partially failed day never doubles sales when replayed.",
        },
        examples: ["CREATE OR REPLACE", "daily_sales", "idempotent"],
        hue: 120,
      },
      {
        id: "report",
        label: { ar: "التقرير الموثوق (Trusted Report)", en: "Trusted Report" },
        role: {
          ar: "رقم يتحقق منه المدير",
          en: "A number a manager can verify",
        },
        detail: {
          ar: "إجمالي يومي بمخرجات حرفية تقارن بيدك. نجاح مهندس البيانات رقم صحيح يصل في موعده ويكتشف كسره قبل تقرير المدير.",
          en: "A daily total with literal output you verify by hand. Data-engineering success is a correct number arriving on time, with breakage detected before the manager's report.",
        },
        examples: ["2026-12-27 | 720.50", "freshness", "quality gate"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: { ar: "1 · وصول الخام", en: "1 · Raw arrives" },
        body: {
          ar: "ملف مبيعات يصل بفارغ ومرتجع وتكرار محتمل، ويحفظ كما هو.",
          en: "A sales file arrives with nulls, a refund, possible duplicates, and is stored as-is.",
        },
        nodeIndex: 0,
        payload: "sales.csv",
      },
      {
        title: { ar: "2 · استخراج وعدّ", en: "2 · Extract and count" },
        body: {
          ar: "DuckDB يقرأ الملف جدولًا ونعدّ الداخل ونتحقق مخططًا عند الباب.",
          en: "DuckDB reads the file as a table; we count input and validate schema at the door.",
        },
        nodeIndex: 1,
        payload: "1240 rows",
      },
      {
        title: { ar: "3 · تحويل بقواعد", en: "3 · Transform by rules" },
        body: {
          ar: "فارغ يستبعد موثقًا ومرتجع يبقى، وتجميع يومي بمجموع مبلغ.",
          en: "Nulls excluded documented, refund kept, daily aggregation by summed amount.",
        },
        nodeIndex: 2,
        payload: "SUM(amount)",
      },
      {
        title: { ar: "4 · تحميل آمن الإعادة", en: "4 · Idempotent load" },
        body: {
          ar: "جدول يومي يستبدل عند إعادة تشغيل فلا تضاعف مبيعات.",
          en: "Daily table replaced on rerun, so sales never double.",
        },
        nodeIndex: 3,
        payload: "daily_sales",
      },
      {
        title: { ar: "5 · تقرير يتحقق", en: "5 · Verifiable report" },
        body: {
          ar: "إجمالي يومي بمخرجات حرفية يقارنها المتعلم والمدير بثقة.",
          en: "Daily total with literal output learner and manager verify with confidence.",
        },
        nodeIndex: 4,
        payload: "720.50 ✓",
      },
    ],
  },
};
