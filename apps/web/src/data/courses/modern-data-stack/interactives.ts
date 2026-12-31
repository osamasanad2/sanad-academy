import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Modern Data Stack lessons, including the first lesson. */
export const modernDataStackLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "modern-data-stack/mds-map-elt-vs-etl-first-pipeline": {
    title: {
      ar: "محاكاة: خط ELT من مصدر إلى قرار",
      en: "Simulation: ELT pipeline from source to decision",
    },
    intro: {
      ar: "تابع طلب متجر عبر طبقات المنظومة: مصدر، إدخال، خام، تحويل، لوحة قرار.",
      en: "Follow a store order through stack layers: source, ingestion, raw, transform, decision dashboard.",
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
          ar: "طلب في قاعدة المتجر",
          en: "Order in store DB",
        },
        detail: {
          ar: "طلب مكتمل بمبلغ 120 يولد في نظام التشغيل؛ هو أصل الحقيقة الذي لا نعدله تحليليًا.",
          en: "A completed 120 order is born in the operational system; it is the origin truth we never edit analytically.",
        },
        examples: ["order 1", "120", "completed"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الإدخال (Ingestion)",
          en: "Ingestion",
        },
        role: {
          ar: "موصل ينقل بجدول",
          en: "Connector moves on schedule",
        },
        detail: {
          ar: "موصل قراءة فقط ينقل الطلب إلى المستودع مع وقت تحميل ومصدر موثقين.",
          en: "A read-only connector moves the order to the warehouse with documented load time and source.",
        },
        examples: ["connector", "_loaded_at"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "الخام (Raw)",
          en: "Raw",
        },
        role: {
          ar: "أصل محفوظ لا يمس",
          en: "Preserved original, untouched",
        },
        detail: {
          ar: "الصف الخام يحفظ كما وصل ولو تكرر؛ كل تنظيف لاحق قابل إعادة بناء منه.",
          en: "The raw row is preserved as arrived even if duplicated; all later cleaning is rebuildable from it.",
        },
        examples: ["raw_orders", "6 rows"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "التحويل (Transform)",
          en: "Transform",
        },
        role: {
          ar: "تنظيف ونمذجة SQL",
          en: "SQL cleaning and modelling",
        },
        detail: {
          ar: "إزالة تكرار وتصفية مكتمل تنتج حقائق ثلاثة بإيراد 400 قابل دفاع صفًا صفًا.",
          en: "Dedup and completed filtering produce three facts with revenue 400 defensible row by row.",
        },
        examples: ["dedup", "revenue 400"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "لوحة بحداثة ومالك",
          en: "Dashboard with freshness and owner",
        },
        detail: {
          ar: "مدير يرى إيرادًا بتعريف وحداثة ومالك فيقرر بثقة لا بانطباع رقم غامض.",
          en: "A manager sees revenue with definition, freshness, and owner, deciding with trust not vague-number impression.",
        },
        examples: ["dashboard", "SLA"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المصدر (Source)",
          en: "1 · Source",
        },
        body: {
          ar: "طلب مكتمل بمبلغ 120 يولد في نظام التشغيل؛ هو أصل الحقيقة الذي لا نعدله تحليليًا.",
          en: "A completed 120 order is born in the operational system; it is the origin truth we never edit analytically.",
        },
        nodeIndex: 0,
        payload: "order 120",
      },
      {
        title: {
          ar: "2 · الإدخال (Ingestion)",
          en: "2 · Ingestion",
        },
        body: {
          ar: "موصل قراءة فقط ينقل الطلب إلى المستودع مع وقت تحميل ومصدر موثقين.",
          en: "A read-only connector moves the order to the warehouse with documented load time and source.",
        },
        nodeIndex: 1,
        payload: "loaded",
      },
      {
        title: {
          ar: "3 · الخام (Raw)",
          en: "3 · Raw",
        },
        body: {
          ar: "الصف الخام يحفظ كما وصل ولو تكرر؛ كل تنظيف لاحق قابل إعادة بناء منه.",
          en: "The raw row is preserved as arrived even if duplicated; all later cleaning is rebuildable from it.",
        },
        nodeIndex: 2,
        payload: "raw 6",
      },
      {
        title: {
          ar: "4 · التحويل (Transform)",
          en: "4 · Transform",
        },
        body: {
          ar: "إزالة تكرار وتصفية مكتمل تنتج حقائق ثلاثة بإيراد 400 قابل دفاع صفًا صفًا.",
          en: "Dedup and completed filtering produce three facts with revenue 400 defensible row by row.",
        },
        nodeIndex: 3,
        payload: "400",
      },
      {
        title: {
          ar: "5 · قرار (Decision)",
          en: "5 · Decision",
        },
        body: {
          ar: "مدير يرى إيرادًا بتعريف وحداثة ومالك فيقرر بثقة لا بانطباع رقم غامض.",
          en: "A manager sees revenue with definition, freshness, and owner, deciding with trust not vague-number impression.",
        },
        nodeIndex: 4,
        payload: "decide",
      },
    ],
  },
  "modern-data-stack/cdc-incremental-sync-idempotency": {
    title: {
      ar: "محاكاة: حدث حذف CDC يصحح إيرادًا",
      en: "Simulation: a CDC delete event correcting revenue",
    },
    intro: {
      ar: "تابع حذف طلب من سجل معاملات إلى إيراد صحيح بلا شبح مكرر.",
      en: "Follow an order deletion from transaction log to correct revenue with no ghost duplicate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "حذف مصدر (Delete)",
          en: "Source delete",
        },
        role: {
          ar: "طلب ألغي وحذف",
          en: "Order cancelled and deleted",
        },
        detail: {
          ar: "طلب 80 حذف من قاعدة متجر؛ استعلام تزايدي لن يرى غيابه أبدًا.",
          en: "An 80 order is deleted from the store DB; incremental polling will never see its absence.",
        },
        examples: ["order 2", "80"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "سجل معاملات (Log)",
          en: "Transaction log",
        },
        role: {
          ar: "يومية قاعدة البيانات",
          en: "Database journal",
        },
        detail: {
          ar: "سجل المعاملات يكتب حدث حذف صريحًا بوقته ومفتاحه لأغراض استرداد والتقاط.",
          en: "The transaction log writes an explicit delete event with time and key for recovery and capture.",
        },
        examples: ["op=d", "event_at"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "حدث خام (Raw Event)",
          en: "Raw event",
        },
        role: {
          ar: "حذف يسجل لا يمحى",
          en: "Delete recorded, not erased",
        },
        detail: {
          ar: "حدث الحذف يحفظ في خام أحداث فيبقى تدقيق متى اختفى طلب ولماذا.",
          en: "The delete event is preserved in raw events, keeping audit of when and why the order vanished.",
        },
        examples: ["order_events"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "دمج (Merge)",
          en: "Merge",
        },
        role: {
          ar: "أحدث حدث يفوز",
          en: "Latest event wins",
        },
        detail: {
          ar: "تحويل يأخذ أحدث حدث لكل طلب ويستبعد محذوفًا بدمج عديم أثر عند إعادة تشغيل.",
          en: "Transformation takes latest event per order, excludes deleted, with idempotent merge on rerun.",
        },
        examples: ["latest", "idempotent"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إيراد صحيح (Revenue)",
          en: "Correct revenue",
        },
        role: {
          ar: "320 بلا شبح",
          en: "320 with no ghost",
        },
        detail: {
          ar: "إيراد حي 320 من طلبين بدل 400 مضخمة بشبح محذوف لم يلتقط.",
          en: "Live revenue 320 from two orders instead of 400 inflated by an uncaptured deleted ghost.",
        },
        examples: ["320", "2 orders"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حذف مصدر (Delete)",
          en: "1 · Source delete",
        },
        body: {
          ar: "طلب 80 حذف من قاعدة متجر؛ استعلام تزايدي لن يرى غيابه أبدًا.",
          en: "An 80 order is deleted from the store DB; incremental polling will never see its absence.",
        },
        nodeIndex: 0,
        payload: "delete",
      },
      {
        title: {
          ar: "2 · سجل معاملات (Log)",
          en: "2 · Transaction log",
        },
        body: {
          ar: "سجل المعاملات يكتب حدث حذف صريحًا بوقته ومفتاحه لأغراض استرداد والتقاط.",
          en: "The transaction log writes an explicit delete event with time and key for recovery and capture.",
        },
        nodeIndex: 1,
        payload: "op=d",
      },
      {
        title: {
          ar: "3 · حدث خام (Raw Event)",
          en: "3 · Raw event",
        },
        body: {
          ar: "حدث الحذف يحفظ في خام أحداث فيبقى تدقيق متى اختفى طلب ولماذا.",
          en: "The delete event is preserved in raw events, keeping audit of when and why the order vanished.",
        },
        nodeIndex: 2,
        payload: "event saved",
      },
      {
        title: {
          ar: "4 · دمج (Merge)",
          en: "4 · Merge",
        },
        body: {
          ar: "تحويل يأخذ أحدث حدث لكل طلب ويستبعد محذوفًا بدمج عديم أثر عند إعادة تشغيل.",
          en: "Transformation takes latest event per order, excludes deleted, with idempotent merge on rerun.",
        },
        nodeIndex: 3,
        payload: "live 2",
      },
      {
        title: {
          ar: "5 · إيراد صحيح (Revenue)",
          en: "5 · Correct revenue",
        },
        body: {
          ar: "إيراد حي 320 من طلبين بدل 400 مضخمة بشبح محذوف لم يلتقط.",
          en: "Live revenue 320 from two orders instead of 400 inflated by an uncaptured deleted ghost.",
        },
        nodeIndex: 4,
        payload: "320",
      },
    ],
  },
  "modern-data-stack/dbt-from-zero-sources-models-refs": {
    title: {
      ar: "محاكاة: رسم اعتماديات dbt DAG",
      en: "Simulation: dbt dependency DAG",
    },
    intro: {
      ar: "تابع بناء نماذج بترتيب ref من مصدر خام إلى مقياس إيراد يومي مختبَر.",
      en: "Follow model building in ref order from raw source to tested daily-revenue metric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "خام بمالك وحداثة",
          en: "Raw with owner and freshness",
        },
        detail: {
          ar: "raw_orders معرّف مصدرًا بمالك وحداثة متوقعة فيعرف dbt أصل بياناته.",
          en: "raw_orders is defined as a source with owner and expected freshness, so dbt knows data origin.",
        },
        examples: ["source()", "freshness"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنظيف (Staging)",
          en: "Staging",
        },
        role: {
          ar: "عزل وإزالة تكرار",
          en: "Isolate and dedupe",
        },
        detail: {
          ar: "stg_orders يعيد تسمية ويزيل تكرارًا بلا منطق أعمال فيبقى أمينًا للمصدر.",
          en: "stg_orders renames and dedupes with no business logic, staying faithful to source.",
        },
        examples: ["stg_orders", "5 rows"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "حقائق (Facts)",
          en: "Facts",
        },
        role: {
          ar: "مكتمل فقط بحبة طلب",
          en: "Completed only, order grain",
        },
        detail: {
          ar: "fct_orders يقرأ تنظيفًا بـref ويصفّي مكتملًا بتعريف إيراد واحد مختبَر.",
          en: "fct_orders reads staging via ref and filters completed with one tested revenue definition.",
        },
        examples: ["ref()", "3 rows"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "مقياس (Metric)",
          en: "Metric",
        },
        role: {
          ar: "إيراد يومي مجمع",
          en: "Aggregated daily revenue",
        },
        detail: {
          ar: "revenue_daily يجمع حقائق بيوم فيعطي 200 و200 بمجموع متطابق 400.",
          en: "revenue_daily aggregates facts by day giving 200 and 200 reconciling to 400.",
        },
        examples: ["200+200"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "بناء مختبَر (Build)",
          en: "Tested build",
        },
        role: {
          ar: "اختبار قبل اعتماد",
          en: "Test before dependents",
        },
        detail: {
          ar: "dbt build يختبر كل نموذج قبل بناء ما يعتمد عليه فيفشل مبكرًا بصوت عالٍ.",
          en: "dbt build tests each model before building dependents, failing early and loudly.",
        },
        examples: ["PASS=3"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مصدر (Source)",
          en: "1 · Source",
        },
        body: {
          ar: "raw_orders معرّف مصدرًا بمالك وحداثة متوقعة فيعرف dbt أصل بياناته.",
          en: "raw_orders is defined as a source with owner and expected freshness, so dbt knows data origin.",
        },
        nodeIndex: 0,
        payload: "source",
      },
      {
        title: {
          ar: "2 · تنظيف (Staging)",
          en: "2 · Staging",
        },
        body: {
          ar: "stg_orders يعيد تسمية ويزيل تكرارًا بلا منطق أعمال فيبقى أمينًا للمصدر.",
          en: "stg_orders renames and dedupes with no business logic, staying faithful to source.",
        },
        nodeIndex: 1,
        payload: "stg 5",
      },
      {
        title: {
          ar: "3 · حقائق (Facts)",
          en: "3 · Facts",
        },
        body: {
          ar: "fct_orders يقرأ تنظيفًا بـref ويصفّي مكتملًا بتعريف إيراد واحد مختبَر.",
          en: "fct_orders reads staging via ref and filters completed with one tested revenue definition.",
        },
        nodeIndex: 2,
        payload: "fct 3",
      },
      {
        title: {
          ar: "4 · مقياس (Metric)",
          en: "4 · Metric",
        },
        body: {
          ar: "revenue_daily يجمع حقائق بيوم فيعطي 200 و200 بمجموع متطابق 400.",
          en: "revenue_daily aggregates facts by day giving 200 and 200 reconciling to 400.",
        },
        nodeIndex: 3,
        payload: "daily",
      },
      {
        title: {
          ar: "5 · بناء مختبَر (Build)",
          en: "5 · Tested build",
        },
        body: {
          ar: "dbt build يختبر كل نموذج قبل بناء ما يعتمد عليه فيفشل مبكرًا بصوت عالٍ.",
          en: "dbt build tests each model before building dependents, failing early and loudly.",
        },
        nodeIndex: 4,
        payload: "PASS",
      },
    ],
  },
  "modern-data-stack/orchestration-airflow-dagster": {
    title: {
      ar: "محاكاة: ليلة تنسيق باعتماديات",
      en: "Simulation: an orchestrated night by dependencies",
    },
    intro: {
      ar: "تابع ليلة منظومة من إدخال إلى تفعيل، وكل مرحلة تنتظر نجاح سابقتها فعليًا.",
      en: "Follow a stack night from ingestion to activation, each stage waiting for actual predecessor success.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "إدخال (Ingest)",
          en: "Ingest",
        },
        role: {
          ar: "مصادر بمالكين",
          en: "Sources with owners",
        },
        detail: {
          ar: "مصادر تنقل بحسابات قراءة فقط وإعادة محدودة وتنبيه فشل لمالك مسمى.",
          en: "Sources move with read-only accounts, bounded retries, and failure alerts to named owners.",
        },
        examples: ["ingest", "retry"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "فحص (Check)",
          en: "Check",
        },
        role: {
          ar: "حداثة وعقود",
          en: "Freshness and contracts",
        },
        detail: {
          ar: "فحص حداثة وعقود يوقف ليلة قبل بناء أرقام قديمة أو مكسورة بثقة زائفة.",
          en: "Freshness and contract checks stop the night before building stale or broken numbers confidently.",
        },
        examples: ["freshness", "contract"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "بناء dbt (Build)",
          en: "dbt build",
        },
        role: {
          ar: "نماذج واختبارات ولقطات",
          en: "Models, tests, snapshots",
        },
        detail: {
          ar: "بناء مختبَر بترتيب DAG داخلي ولقطات وتزايدي بنظر خلفي آمن إعادة تشغيل.",
          en: "Tested build in internal DAG order with snapshots and lookback incremental, safe to rerun.",
        },
        examples: ["dbt build", "tests"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "جودة وعرض (BI)",
          en: "Quality and BI",
        },
        role: {
          ar: "لوحات بحداثة مرئية",
          en: "Dashboards with visible freshness",
        },
        detail: {
          ar: "فحوص جودة ثم تحديث لوحات بشارة حداثة وتعريف ومالك بجانب أرقام.",
          en: "Quality checks then dashboard refresh with freshness badge, definition, and owner beside numbers.",
        },
        examples: ["quality", "BI"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تفعيل (Activation)",
          en: "Activation",
        },
        role: {
          ar: "جمهور بموافقة أخيرًا",
          en: "Consented audience last",
        },
        detail: {
          ar: "تفعيل عكسي أخيرًا بعد كل جودة لأنه يتصل بعملاء حقيقيين لا يعرض رقمًا فقط.",
          en: "Reverse ETL last after all quality because it contacts real customers, not merely displays a number.",
        },
        examples: ["consent", "CRM"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إدخال (Ingest)",
          en: "1 · Ingest",
        },
        body: {
          ar: "مصادر تنقل بحسابات قراءة فقط وإعادة محدودة وتنبيه فشل لمالك مسمى.",
          en: "Sources move with read-only accounts, bounded retries, and failure alerts to named owners.",
        },
        nodeIndex: 0,
        payload: "ingest",
      },
      {
        title: {
          ar: "2 · فحص (Check)",
          en: "2 · Check",
        },
        body: {
          ar: "فحص حداثة وعقود يوقف ليلة قبل بناء أرقام قديمة أو مكسورة بثقة زائفة.",
          en: "Freshness and contract checks stop the night before building stale or broken numbers confidently.",
        },
        nodeIndex: 1,
        payload: "check",
      },
      {
        title: {
          ar: "3 · بناء dbt (Build)",
          en: "3 · dbt build",
        },
        body: {
          ar: "بناء مختبَر بترتيب DAG داخلي ولقطات وتزايدي بنظر خلفي آمن إعادة تشغيل.",
          en: "Tested build in internal DAG order with snapshots and lookback incremental, safe to rerun.",
        },
        nodeIndex: 2,
        payload: "build",
      },
      {
        title: {
          ar: "4 · جودة وعرض (BI)",
          en: "4 · Quality and BI",
        },
        body: {
          ar: "فحوص جودة ثم تحديث لوحات بشارة حداثة وتعريف ومالك بجانب أرقام.",
          en: "Quality checks then dashboard refresh with freshness badge, definition, and owner beside numbers.",
        },
        nodeIndex: 3,
        payload: "BI",
      },
      {
        title: {
          ar: "5 · تفعيل (Activation)",
          en: "5 · Activation",
        },
        body: {
          ar: "تفعيل عكسي أخيرًا بعد كل جودة لأنه يتصل بعملاء حقيقيين لا يعرض رقمًا فقط.",
          en: "Reverse ETL last after all quality because it contacts real customers, not merely displays a number.",
        },
        nodeIndex: 4,
        payload: "activate",
      },
    ],
  },
  "modern-data-stack/data-quality-great-expectations-observability": {
    title: {
      ar: "محاكاة: انحراف توزيع يكشف و يحتوي",
      en: "Simulation: distribution drift detected and contained",
    },
    intro: {
      ar: "تابع قفزة نسبة مسترد من إشارة مراقبة إلى احتواء وإصلاح وإعلان وفحص وقائي.",
      en: "Follow a refund-ratio jump from monitoring signal to containment, fix, announcement, and preventive check.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "إشارة (Signal)",
          en: "Signal",
        },
        role: {
          ar: "مسترد 3% إلى 30%",
          en: "Refunds 3% to 30%",
        },
        detail: {
          ar: "مراقبة توزيع تقارن الليلة بنمط أسابيع فتلتقط قفزة لا يراها فحص لحظي.",
          en: "Distribution monitoring compares tonight with weekly pattern, catching a jump momentary checks miss.",
        },
        examples: ["3%->30%"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنبيه سياقي (Alert)",
          en: "Contextual alert",
        },
        role: {
          ar: "أثر ومالك ودليل",
          en: "Impact, owner, evidence",
        },
        detail: {
          ar: "تنبيه يحمل لوحات متأثرة ومالكًا ورابط دليل لا رسالة فشل غامضة تكرر ضجيجًا.",
          en: "Alert carries affected dashboards, owner, and evidence link, not a cryptic repeating failure message.",
        },
        examples: ["lineage", "owner"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "احتواء (Contain)",
          en: "Contain",
        },
        role: {
          ar: "شارة قدم وتجميد تفعيل",
          en: "Staleness badge, freeze activation",
        },
        detail: {
          ar: "لوحات متأثرة بشارة قدم وجمهور مسترد مجمد حتى تحقق سبب كامل.",
          en: "Affected dashboards get staleness badges and refund audience freezes until cause is verified.",
        },
        examples: ["badge", "freeze"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "إصلاح (Fix)",
          en: "Fix",
        },
        role: {
          ar: "سبب جذري وملء رجعي",
          en: "Root cause and backfill",
        },
        detail: {
          ar: "تحقق مصدر يميز أزمة منتج من كسر دلالة، ثم إصلاح وملء من خام محفوظ.",
          en: "Source verification distinguishes product crisis from semantics break, then fix and backfill from preserved raw.",
        },
        examples: ["root cause", "backfill"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "وقاية (Prevent)",
          en: "Prevent",
        },
        role: {
          ar: "فحص توزيع جديد",
          en: "New distribution check",
        },
        detail: {
          ar: "حادث يولد فحص توزيع بعتبة موثقة وإعلان عودة ثقة لمستهلكين متأثرين.",
          en: "Incident births a distribution check with documented threshold and trust-restored announcement to consumers.",
        },
        examples: ["new check"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إشارة (Signal)",
          en: "1 · Signal",
        },
        body: {
          ar: "مراقبة توزيع تقارن الليلة بنمط أسابيع فتلتقط قفزة لا يراها فحص لحظي.",
          en: "Distribution monitoring compares tonight with weekly pattern, catching a jump momentary checks miss.",
        },
        nodeIndex: 0,
        payload: "drift",
      },
      {
        title: {
          ar: "2 · تنبيه سياقي (Alert)",
          en: "2 · Contextual alert",
        },
        body: {
          ar: "تنبيه يحمل لوحات متأثرة ومالكًا ورابط دليل لا رسالة فشل غامضة تكرر ضجيجًا.",
          en: "Alert carries affected dashboards, owner, and evidence link, not a cryptic repeating failure message.",
        },
        nodeIndex: 1,
        payload: "alert",
      },
      {
        title: {
          ar: "3 · احتواء (Contain)",
          en: "3 · Contain",
        },
        body: {
          ar: "لوحات متأثرة بشارة قدم وجمهور مسترد مجمد حتى تحقق سبب كامل.",
          en: "Affected dashboards get staleness badges and refund audience freezes until cause is verified.",
        },
        nodeIndex: 2,
        payload: "contain",
      },
      {
        title: {
          ar: "4 · إصلاح (Fix)",
          en: "4 · Fix",
        },
        body: {
          ar: "تحقق مصدر يميز أزمة منتج من كسر دلالة، ثم إصلاح وملء من خام محفوظ.",
          en: "Source verification distinguishes product crisis from semantics break, then fix and backfill from preserved raw.",
        },
        nodeIndex: 3,
        payload: "fix",
      },
      {
        title: {
          ar: "5 · وقاية (Prevent)",
          en: "5 · Prevent",
        },
        body: {
          ar: "حادث يولد فحص توزيع بعتبة موثقة وإعلان عودة ثقة لمستهلكين متأثرين.",
          en: "Incident births a distribution check with documented threshold and trust-restored announcement to consumers.",
        },
        nodeIndex: 4,
        payload: "prevent",
      },
    ],
  },
  "modern-data-stack/reverse-etl-census-hightouch-activation": {
    title: {
      ar: "محاكاة: تفعيل عكسي آمن بموافقة وخروج",
      en: "Simulation: safe reverse ETL with consent and exit",
    },
    intro: {
      ar: "تابع جمهور قيمة عالية من سوق معتمد إلى CRM بموافقة ومطابقة وخروج وقياس مقارنة.",
      en: "Follow a high-value audience from certified mart to CRM with consent, matching, exit, and holdout measurement.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سوق معتمد (Mart)",
          en: "Certified mart",
        },
        role: {
          ar: "قيمة عميل موثقة",
          en: "Documented customer value",
        },
        detail: {
          ar: "جمهور يبدأ من سوق قيمة عميل بتعريف مختبَر لا خام أو حساب مرتجل في أداة إرسال.",
          en: "Audience starts from a customer-value mart with tested definition, not raw or improvised sending-tool logic.",
        },
        examples: ["customer_ltv"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بوابة موافقة (Consent)",
          en: "Consent gate",
        },
        role: {
          ar: "لا إرسال بلا إذن",
          en: "No sending without permission",
        },
        detail: {
          ar: "موافقة تسويقية شرط بوابة يستبعد عميلًا عالي قيمة بلا إذن مهما بلغت قيمته.",
          en: "Marketing consent is a gate excluding a high-value customer without permission however high their value.",
        },
        examples: ["consent=true"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "مزامنة (Sync)",
          en: "Sync",
        },
        role: {
          ar: "مطابقة عديمة أثر",
          en: "Idempotent matching",
        },
        detail: {
          ar: "مفتاح عميل ثابت يحدّث شريحة CRM ولا يكرر نسخًا عند إعادة تشغيل مزامنة.",
          en: "Stable customer key updates the CRM segment without duplicating copies on sync rerun.",
        },
        examples: ["customer_id", "CRM"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "خروج (Exit)",
          en: "Exit",
        },
        role: {
          ar: "إزالة عند فقد معيار",
          en: "Removal on criteria loss",
        },
        detail: {
          ar: "هبوط قيمة أو سحب موافقة يزيل عميلًا من شريحة وجهة في مزامنة تالية.",
          en: "Value drop or consent withdrawal removes the customer from the destination segment next sync.",
        },
        examples: ["remove"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قياس (Measure)",
          en: "Measure",
        },
        role: {
          ar: "مجموعة مقارنة محتجبة",
          en: "Holdout comparison group",
        },
        detail: {
          ar: "أثر حملة يقاس بمقارنة محتجبة موثقة قبل إطلاق لا بمبيعات لاحقة وحدها.",
          en: "Campaign effect is measured by a pre-documented holdout comparison, not later sales alone.",
        },
        examples: ["holdout 20%"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سوق معتمد (Mart)",
          en: "1 · Certified mart",
        },
        body: {
          ar: "جمهور يبدأ من سوق قيمة عميل بتعريف مختبَر لا خام أو حساب مرتجل في أداة إرسال.",
          en: "Audience starts from a customer-value mart with tested definition, not raw or improvised sending-tool logic.",
        },
        nodeIndex: 0,
        payload: "mart",
      },
      {
        title: {
          ar: "2 · بوابة موافقة (Consent)",
          en: "2 · Consent gate",
        },
        body: {
          ar: "موافقة تسويقية شرط بوابة يستبعد عميلًا عالي قيمة بلا إذن مهما بلغت قيمته.",
          en: "Marketing consent is a gate excluding a high-value customer without permission however high their value.",
        },
        nodeIndex: 1,
        payload: "consent",
      },
      {
        title: {
          ar: "3 · مزامنة (Sync)",
          en: "3 · Sync",
        },
        body: {
          ar: "مفتاح عميل ثابت يحدّث شريحة CRM ولا يكرر نسخًا عند إعادة تشغيل مزامنة.",
          en: "Stable customer key updates the CRM segment without duplicating copies on sync rerun.",
        },
        nodeIndex: 2,
        payload: "sync",
      },
      {
        title: {
          ar: "4 · خروج (Exit)",
          en: "4 · Exit",
        },
        body: {
          ar: "هبوط قيمة أو سحب موافقة يزيل عميلًا من شريحة وجهة في مزامنة تالية.",
          en: "Value drop or consent withdrawal removes the customer from the destination segment next sync.",
        },
        nodeIndex: 3,
        payload: "exit",
      },
      {
        title: {
          ar: "5 · قياس (Measure)",
          en: "5 · Measure",
        },
        body: {
          ar: "أثر حملة يقاس بمقارنة محتجبة موثقة قبل إطلاق لا بمبيعات لاحقة وحدها.",
          en: "Campaign effect is measured by a pre-documented holdout comparison, not later sales alone.",
        },
        nodeIndex: 4,
        payload: "measure",
      },
    ],
  },
  "modern-data-stack/capstone-end-to-end-modern-data-stack": {
    title: {
      ar: "محاكاة: رقم واحد من خام إلى فعل",
      en: "Simulation: one number from raw to action",
    },
    intro: {
      ar: "امشِ إيراد 400 عبر منظومة ختامية كاملة من صف خام إلى لوحة قرار وجمهور تفعيل.",
      en: "Walk revenue 400 through a complete capstone stack from raw row to decision dashboard and activation audience.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "خام (Raw)",
          en: "Raw",
        },
        role: {
          ar: "ستة صفوف بمكرر معروف",
          en: "Six rows, known duplicate",
        },
        detail: {
          ar: "خام طلبات ستة لخمسة مميزة بأحدث تحميل ومالك وعقد وفحص قبول حرفي.",
          en: "Raw orders six for five distinct with latest load, owner, contract, and literal acceptance check.",
        },
        examples: ["6 rows", "5 orders"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "dbt (Models)",
          en: "dbt models",
        },
        role: {
          ar: "تنظيف وحقائق ومقياس",
          en: "Staging, facts, metric",
        },
        detail: {
          ar: "تنظيف خمسة وحقائق مكتملة ثلاثة ومقياس دلالي واحد بإيراد 400 ومتوسط 133.33.",
          en: "Staging five, completed facts three, one semantic metric with revenue 400 and AOV 133.33.",
        },
        examples: ["400", "133.33"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "جودة وحوكمة (Guard)",
          en: "Quality and governance",
        },
        role: {
          ar: "مراقبة وكلفة وأمن وخصوصية",
          en: "Monitoring, cost, security, privacy",
        },
        detail: {
          ar: "إشارات جودة وخريطة حوكمة وتنسيق ليلي وGit/CI تحرس رقمًا قبل عرض وتفعيل.",
          en: "Quality signals, governance map, nightly orchestration, and Git/CI guard the number before presentation and activation.",
        },
        examples: ["SLA", "audit"],
        hue: 200,
      },
      {
        id: "node-4",
        label: {
          ar: "لوحة قرار (Dashboard)",
          en: "Decision dashboard",
        },
        role: {
          ar: "مدينة بحداثة ومالك",
          en: "City with freshness and owner",
        },
        detail: {
          ar: "لوحة تعرض دبي 200 وقاهرة 120 ورياض 80 بتعريف وحداثة وصلاحيات أدوار.",
          en: "Dashboard shows Dubai 200, Cairo 120, Riyadh 80 with definition, freshness, and role permissions.",
        },
        examples: ["Dubai 200"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "فعل عميل (Action)",
          en: "Customer action",
        },
        role: {
          ar: "جمهور موافقة مقاس",
          en: "Consented measured audience",
        },
        detail: {
          ar: "جمهور قيمة عالية عميل 12 بموافقة يدفع CRM ويقاس بمقارنة محتجبة موثقة.",
          en: "High-value audience customer 12 with consent pushes to CRM and is measured by documented holdout.",
        },
        examples: ["customer 12", "holdout"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خام (Raw)",
          en: "1 · Raw",
        },
        body: {
          ar: "خام طلبات ستة لخمسة مميزة بأحدث تحميل ومالك وعقد وفحص قبول حرفي.",
          en: "Raw orders six for five distinct with latest load, owner, contract, and literal acceptance check.",
        },
        nodeIndex: 0,
        payload: "raw",
      },
      {
        title: {
          ar: "2 · dbt (Models)",
          en: "2 · dbt models",
        },
        body: {
          ar: "تنظيف خمسة وحقائق مكتملة ثلاثة ومقياس دلالي واحد بإيراد 400 ومتوسط 133.33.",
          en: "Staging five, completed facts three, one semantic metric with revenue 400 and AOV 133.33.",
        },
        nodeIndex: 1,
        payload: "400",
      },
      {
        title: {
          ar: "3 · جودة وحوكمة (Guard)",
          en: "3 · Quality and governance",
        },
        body: {
          ar: "إشارات جودة وخريطة حوكمة وتنسيق ليلي وGit/CI تحرس رقمًا قبل عرض وتفعيل.",
          en: "Quality signals, governance map, nightly orchestration, and Git/CI guard the number before presentation and activation.",
        },
        nodeIndex: 2,
        payload: "guard",
      },
      {
        title: {
          ar: "4 · لوحة قرار (Dashboard)",
          en: "4 · Decision dashboard",
        },
        body: {
          ar: "لوحة تعرض دبي 200 وقاهرة 120 ورياض 80 بتعريف وحداثة وصلاحيات أدوار.",
          en: "Dashboard shows Dubai 200, Cairo 120, Riyadh 80 with definition, freshness, and role permissions.",
        },
        nodeIndex: 3,
        payload: "decide",
      },
      {
        title: {
          ar: "5 · فعل عميل (Action)",
          en: "5 · Customer action",
        },
        body: {
          ar: "جمهور قيمة عالية عميل 12 بموافقة يدفع CRM ويقاس بمقارنة محتجبة موثقة.",
          en: "High-value audience customer 12 with consent pushes to CRM and is measured by documented holdout.",
        },
        nodeIndex: 4,
        payload: "act",
      },
    ],
  },
};
