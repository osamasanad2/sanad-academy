import type { CourseLesson } from "@/data/course-types";

export const googleCloudUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "dataflow-dataproc-pipelines",
    titleAr:
      "خطوط بيانات سحابية: Dataflow وBeam وDataproc وComposer باختيار دفعي وتدفقي مُدار",
    titleEn:
      "Cloud data pipelines: Dataflow, Beam, Dataproc, and Composer by managed batch and streaming choice",
    summaryAr:
      "تبني خطوط متجر سند المدارة: Dataflow بنموذج Beam دفعي وتدفقي موحد ونوافذ وعلامات، Dataproc لSpark وHadoop، وComposer تنسيق Airflow مدار، باختيار حجم وكلفة وتشغيل.",
    summaryEn:
      "You build Sanad Store managed pipelines: Dataflow with unified Beam batch/streaming model, windows and watermarks; Dataproc for Spark/Hadoop; Composer managed Airflow orchestration—by volume, cost, and operations choice.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/dataflow/docs",
    prerequisitesAr: [
      "الدرس السابق: BigQuery: مستودع تحليلي بلا خادم وتقسيم وتجميع وكلفة مسح وتجربة جافة.",
      "BigQuery وPub/Sub وSpark وAirflow مفاهيم.",
    ],
    prerequisitesEn: [
      "Previous lesson: BigQuery: serverless analytical warehouse, partitioning, clustering, scan cost, and dry runs.",
      "BigQuery, Pub/Sub, Spark, Airflow concepts.",
    ],
    objectivesAr: [
      "نموذج Beam: PCollection وتحويل ونافذة وعلامة.",
      "خط Dataflow دفعي من دلو إلى BigQuery.",
      "خط تدفقي Pub/Sub إلى BigQuery بنوافذ.",
      "Dataproc Spark عند حاجة منظومة Hadoop.",
      "Composer تنسيق مدار وكلفة خطوط.",
    ],
    objectivesEn: [
      "Beam model: PCollection, transform, window, watermark.",
      "Batch Dataflow pipeline bucket to BigQuery.",
      "Streaming Pub/Sub to BigQuery with windows.",
      "Dataproc Spark when Hadoop ecosystem needed.",
      "Composer managed orchestration and pipeline cost.",
    ],
    explanationAr: [
      "Apache Beam نموذج برمجة موحد دفعي وتدفقي: PCollection مجموعة بيانات موزعة، تحويلات (ParDo وGroupByKey) ونوافذ زمن حدث وعلامات مائية ومشغلات إصدار. Dataflow مشغل Beam مدار في Google Cloud يتوسع ويدير عمالًا وفشلًا.",
      "خط دفعي Dataflow يقرأ ملفات دلو وينظف ويكتب BigQuery بتوسع آلي وينتهي؛ تدفقي يقرأ Pub/Sub بنوافذ ويكتب باستمرار بكلفة دائمة. حداثة مطلوبة تحسم دفعيًا أو تدفقيًا لا إعجاب نموذج موحد.",
      "Dataproc عنقود Spark وHadoop مدار مؤقت أو دائم لشيفرات ومنظومة قائمة ومكتبات خاصة. إن بنيت جديدًا بBeam وDataflow أبسط تشغيلًا غالبًا؛ ترحيل Spark قائم Dataproc جسر عملي.",
      "Composer Airflow مدار ينسق خطوطًا وجدولة واعتماديات بلا إدارة منسق. تنسيق لا معالجة: يستدعي Dataflow وdbt وBigQuery ويراقب وينبه، بكلفة بيئة دائمة تحسب لفريق صغير.",
    ],
    explanationEn: [
      "Apache Beam is a unified batch/streaming programming model: PCollection distributed dataset, transforms (ParDo, GroupByKey), event-time windows, watermarks, emission triggers. Dataflow is Google Cloud's managed Beam runner scaling and managing workers and failure.",
      "Batch Dataflow reads bucket files, cleans, writes BigQuery with autoscaling, then ends; streaming reads Pub/Sub in windows writing continuously at standing cost. Required freshness decides batch or streaming, not admiration for the unified model.",
      "Dataproc is managed ephemeral or persistent Spark/Hadoop clusters for existing code and ecosystem and special libraries. Building new with Beam and Dataflow is usually simpler operations; migrating existing Spark, Dataproc is a practical bridge.",
      "Composer is managed Airflow orchestrating pipelines, schedules, dependencies without managing the orchestrator. Orchestration, not processing: it invokes Dataflow, dbt, BigQuery, monitors, alerts, at standing environment cost counted for a small team.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خط Beam دفعي صغير",
          en: "Start here: an easy example first—a small batch Beam pipeline",
        },
        paragraphs: {
          ar: [
            "اقرأ سطور مبيعات وحولها واكتب نتيجة. شكل Beam كله في خط صغير قبل سحابة ضخمة.",
            "شغّل محليًا أولًا بمشغل مباشر ثم Dataflow بنفس شيفرة تقريبًا.",
          ],
          en: [
            "Read sales lines, transform, write result. The whole Beam shape in a small pipeline before huge cloud scale.",
            "Run locally first with DirectRunner, then Dataflow with nearly the same code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import apache_beam as beam\nwith beam.Pipeline() as p:\n    (p | 'Read' >> beam.io.ReadFromText('gs://sanad-lake/sales.csv')\n       | 'Parse' >> beam.Map(parse_sale)\n       | 'FilterPaid' >> beam.Filter(lambda r: r['status'] == 'paid')\n       | 'Write' >> beam.io.WriteToText('gs://sanad-lake/clean/sales'))",
          explanation: {
            ar: "(1) مكتبة Beam. (2) خط بسياق يدير تنفيذًا. (3) قراءة ملف دلو PCollection سطور. (4) تحويل تحليل كل سطر. (5) ترشيح مدفوع فقط. (6) كتابة نظيف لدلو. أسماء مراحل توثق سلالة ومراقبة.",
            en: "(1) Beam library. (2) Pipeline context managing execution. (3) Read bucket file as line PCollection. (4) Parse each line transform. (5) Filter paid only. (6) Write clean to bucket. Stage names document lineage and monitoring.",
          },
          expectedOutput: "pipeline completed: clean sales written",
        },
        table: {
          title: {
            ar: "قرار: Dataflow أم Dataproc أم Composer؟",
            en: "Decision: Dataflow, Dataproc, or Composer?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خط جديد دفعي أو تدفقي موحد",
                "Dataflow Beam",
                "مدار توسع ونوافذ وعلامات",
              ],
              cellsEn: [
                "New unified batch/streaming pipeline",
                "Dataflow Beam",
                "Managed scaling, windows, watermarks",
              ],
            },
            {
              cellsAr: [
                "Spark وHadoop قائمان بمكتبات",
                "Dataproc مؤقت",
                "جسر منظومة بلا عنقود خامل",
              ],
              cellsEn: [
                "Existing Spark/Hadoop with libraries",
                "Ephemeral Dataproc",
                "Ecosystem bridge, no idle cluster",
              ],
            },
            {
              cellsAr: [
                "جدولة واعتماديات خطوط كثيرة",
                "Composer Airflow مدار",
                "تنسيق لا معالجة",
              ],
              cellsEn: [
                "Scheduling many pipeline dependencies",
                "Composer managed Airflow",
                "Orchestration, not processing",
              ],
            },
            {
              cellsAr: [
                "تحويل SQL داخل BigQuery",
                "dbt أو استعلام مجدول",
                "حساب عند بيانات بلا خط خارجي",
              ],
              cellsEn: [
                "SQL transform inside BigQuery",
                "dbt or scheduled query",
                "Compute at data, no external pipeline",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تدفقي Pub/Sub لنوافذ BigQuery",
          en: "Streaming Pub/Sub to BigQuery windows",
        },
        paragraphs: {
          ar: [
            "أحداث طلب بنافذة خمس دقائق وعلامة تأخر تكتب مجمعًا BigQuery. نفس تحويلات دفعي تقريبًا بمصدر ومشغل تدفقيين.",
            "كلفة تدفقي دائمة عمالًا؛ حداثة دقائق تبررها أو دفعي ساعي أرخص.",
          ],
          en: [
            "Order events in five-minute windows with late watermark write aggregates to BigQuery. Nearly same transforms as batch with streaming source and runner.",
            "Streaming cost is standing workers; minute freshness justifies it or hourly batch is cheaper.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "with beam.Pipeline(options=streaming_options) as p:\n    (p | 'ReadPubSub' >> beam.io.ReadFromPubSub(topic=TOPIC)\n       | 'Parse' >> beam.Map(parse_event)\n       | 'Window' >> beam.WindowInto(beam.window.FixedWindows(300))\n       | 'Sum' >> beam.CombinePerKey(sum)\n       | 'WriteBQ' >> beam.io.WriteToBigQuery(TABLE))",
          explanation: {
            ar: "(1) خط بخيارات تدفق ومشغل Dataflow. (2) قراءة موضوع Pub/Sub بلا نهاية. (3) تحليل حدث بمفتاح ومبلغ وزمن. (4) نافذة ثابتة 300 ثانية زمن حدث. (5) تجميع بمفتاح. (6) كتابة BigQuery مجمع نوافذ.",
            en: "(1) Pipeline with streaming options and Dataflow runner. (2) Read endless Pub/Sub topic. (3) Parse event key, amount, time. (4) Fixed 300-second event-time window. (5) Combine per key. (6) Write window aggregates to BigQuery.",
          },
          expectedOutput:
            "streaming job running: 5-min revenue windows to BigQuery",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تدفقي دائم وعنقود خامل كلفة صامتة",
            en: "Warning: standing streaming and idle clusters are silent cost",
          },
          body: {
            ar: "حداثة تبرر تدفقًا دائمًا أو دفعي مجدول أرخص؛ عنقود مؤقت وإيقاف خمول وميزانية تنبيه لكل خط سحابي.",
            en: "Freshness justifies standing streaming or scheduled batch is cheaper; ephemeral clusters, idle stop, and budget alerts for every cloud pipeline.",
          },
        },
      },
      {
        title: {
          ar: "Dataproc وComposer بموضعهما",
          en: "Dataproc and Composer in place",
        },
        paragraphs: {
          ar: [
            "وظيفة Spark قائمة تعمل Dataproc مؤقتًا ينتهي بعدها فلا عنقود خامل، وComposer يجدول خطوطًا يومية باعتماديات وتنبيه.",
            "عنقود دائم خامل فاتورة صامتة؛ مؤقت بوظيفة أو إيقاف آلي عادة كلفة.",
          ],
          en: [
            "Existing Spark job runs on ephemeral Dataproc ending after, no idle cluster; Composer schedules daily pipelines with dependencies and alerts.",
            "Persistent idle cluster is a silent bill; ephemeral per job or auto-stop is cost habit.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud dataproc clusters create sanad-spark --region=europe-west1 \\\n  --single-node --max-idle=30m\ngcloud composer environments list --locations=europe-west1",
          explanation: {
            ar: "(1-2) عنقود Spark صغير عقدة واحدة تعلمًا وإيقاف خمول ثلاثين دقيقة حماية كلفة. (3) بيئات Composer تنسيق مدار قائمة وكلفة بيئة دائمة تراجع.",
            en: "(1-2) Small single-node Spark cluster for learning, thirty-minute idle stop cost protection. (3) Composer managed orchestration environments listed; standing environment cost reviewed.",
          },
          expectedOutput:
            "dataproc cluster created with max-idle; composer environments listed",
        },
      },
      {
        title: {
          ar: "خط بيانات دفعي وتدفقي بخطوات قابلة إعادة",
          en: "Batch and streaming data pipeline with rerunnable steps",
        },
        paragraphs: {
          ar: [
            "خطوط بيانات سحابية تنقل وتحول بيانات بمصدر ووجهة وجدولة ومراقبة جودة. Dataflow بBeam لتدفق ودفعي مدارة بتوسع، وDataproc لSpark وHadoop قائمة، وComposer تنسيق مهام بجدولة واعتماديات. في الكود هيكل خط تدفقي بنافذة زمنية وتجميع؛ بيانات متأخرة ونوافذ وعلامات مائية مفاهيم تدفق تحدد اكتمال نتيجة. وخط دفعي قابل إعادة تشغيل بنفس مدخل ينتج نفس مخرج بلا تكرار.",
            "وجودة بيانات بفحوص مخطط وقيم وشمول قبل تحميل مستودع، وبيانات فاشلة لعزل وفحص لا إسقاط صامت. وكلفة خط بموارد وتوسع وجدولة خارج ذروة دفعي. وسرية وصلاحيات حساب خدمة لكل خط. اختيار أداة بحجم وتدفق ومهارة فريق؛ خط بسيط مجدول قد يكفي قبل منصة تدفق معقدة.",
          ],
          en: [
            "Cloud data pipelines move and transform data with source, destination, scheduling, and quality monitoring. Dataflow with Beam for managed streaming and batch with scaling, Dataproc for existing Spark and Hadoop, and Composer for task orchestration with scheduling and dependencies. The code shows a streaming pipeline structure with a time window and aggregation; late data, windows, and watermarks are streaming concepts determining result completeness. A rerunnable batch pipeline with the same input produces the same output without duplication.",
            "Data quality with schema, value, and completeness checks before warehouse loading, and failing data quarantined for inspection, not silently dropped. Pipeline cost by resources, scaling, and off-peak batch scheduling. Confidentiality and service-account permissions per pipeline. Tool choice by volume, streaming, and team skill; a simple scheduled pipeline may suffice before a complex streaming platform.",
          ],
        },
        code: {
          language: "python",
          snippet: "# Beam-style streaming sketch: window + aggregate\npipeline = [\n    \"read Pub/Sub orders\",\n    \"parse JSON, validate schema\",\n    \"window into 5-minute buckets\",\n    \"sum revenue per window\",\n    \"write to BigQuery (idempotent by window key)\",\n]\nfor step in pipeline:\n    print(\"->\", step)",
          explanation: {
            ar: "هيكل خط تدفقي من قراءة رسائل لنوافذ خمس دقائق وكتابة آمنة تكرار بمفتاح نافذة يوضح تدفقًا كاملًا.",
            en: "A streaming pipeline structure from reading messages to five-minute windows and retry-safe writing by window key clarifies a complete flow.",
          },
          expectedOutput: "-> read Pub/Sub orders\n-> parse JSON, validate schema\n-> window into 5-minute buckets\n-> sum revenue per window\n-> write to BigQuery (idempotent by window key)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدفقي لحداثة يومية",
          en: "Mistake: streaming for daily freshness",
        },
        body: {
          ar: "عمال دائمون بلا قرار دقائق؛ دفعي مجدول أبسط وأرخص كافٍ.",
          en: "Standing workers with no minute decision; scheduled batch simpler, cheaper, sufficient.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنقود Dataproc دائم خامل",
          en: "Mistake: persistent idle Dataproc cluster",
        },
        body: {
          ar: "فاتورة صامتة بين وظائف؛ مؤقت بوظيفة أو إيقاف خمول آلي.",
          en: "Silent bill between jobs; ephemeral per job or auto idle-stop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Composer يعالج بيانات ضخمة داخله",
          en: "Mistake: Composer processing huge data inside itself",
        },
        body: {
          ar: "منسق يختنق؛ محركات Dataflow وBigQuery تعالج وComposer ينسق.",
          en: "Orchestrator chokes; Dataflow and BigQuery engines process, Composer coordinates.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط Beam دفعي",
          en: "Exercise: batch Beam pipeline",
        },
        prompt: {
          ar: "ابنِ خطًا يقرأ CSV دلوًا ويرشح مدفوعًا ويجمع يوميًا ويكتب BigQuery أو ملفًا، محليًا ثم Dataflow تجريبيًا.",
          en: "Build a pipeline reading bucket CSV, filtering paid, aggregating daily, writing BigQuery or file—locally then trial Dataflow.",
        },
        requirements: {
          ar: ["مراحل مسماة وسجل عدّ.", "حذف أو إيقاف موارد تجربة."],
          en: [
            "Named stages and count logging.",
            "Delete or stop trial resources.",
          ],
        },
        hint: {
          ar: "DirectRunner محليًا قبل سحابة.",
          en: "DirectRunner locally before cloud.",
        },
        solution: {
          language: "python",
          code: "with beam.Pipeline() as p:\n    (p | beam.io.ReadFromText('sales.csv') | beam.Map(parse_sale) | beam.Filter(lambda r: r['status']=='paid'))",
          explanation: {
            ar: "نفس منطق محلي وسحابي قوة نموذج Beam الموحد.",
            en: "Same local and cloud logic is Beam unified model's strength.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار خط موثق",
          en: "Exercise: documented pipeline choice",
        },
        prompt: {
          ar: "وثق اختيار Dataflow أو Dataproc أو Composer أو dbt لأربعة سيناريوهات بحداثة وحجم وتشغيل وكلفة.",
          en: "Document Dataflow, Dataproc, Composer, or dbt choice for four scenarios by freshness, volume, operations, cost.",
        },
        requirements: {
          ar: ["مقايضة معلنة لكل اختيار.", "كلفة خمول معتبرة."],
          en: ["Declared trade-off per choice.", "Idle cost considered."],
        },
        hint: {
          ar: "ابدأ بحداثة ومصدر ووجهة.",
          en: "Start from freshness, source, destination.",
        },
        solution: {
          language: "text",
          code: "New streaming: Dataflow. Existing Spark: ephemeral Dataproc. Scheduling: Composer. SQL in BQ: dbt.",
          explanation: {
            ar: "أداة بموضعها لا منصة واحدة لكل شيء.",
            en: "Tool in its place, not one platform for everything.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Beam نموذج موحد وDataflow مشغله المدار.",
      "حداثة تحسم دفعيًا منتهيًا أو تدفقيًا دائمًا.",
      "Dataproc جسر Spark قائم مؤقت بلا خمول.",
      "Composer ينسق ولا يعالج بيانات ضخمة.",
      "نوافذ وعلامات زمن حدث في تدفقي صحيح.",
    ],
    takeawaysEn: [
      "Beam unified model; Dataflow its managed runner.",
      "Freshness decides ending batch or standing streaming.",
      "Dataproc bridges existing Spark, ephemeral without idle.",
      "Composer orchestrates; doesn't process huge data.",
      "Event-time windows and watermarks in correct streaming.",
    ],
    glossary: [
      {
        term: "Beam",
        termAr: "نموذج Beam",
        definition: {
          ar: "برمجة موحدة دفعية وتدفقية بنوافذ وعلامات.",
          en: "Unified batch/streaming programming with windows and watermarks.",
        },
      },
      {
        term: "Dataflow",
        termAr: "مشغل مدار",
        definition: {
          ar: "تنفيذ Beam سحابي بتوسع وعمال مدارين.",
          en: "Cloud Beam execution with managed scaling and workers.",
        },
      },
      {
        term: "PCollection",
        termAr: "مجموعة موزعة",
        definition: {
          ar: "بيانات خط Beam موزعة بلا حد أو محدودة.",
          en: "Beam pipeline distributed data, bounded or unbounded.",
        },
      },
      {
        term: "Dataproc",
        termAr: "Spark مدار",
        definition: {
          ar: "عناقيد Spark وHadoop مدارة مؤقتة أو دائمة.",
          en: "Managed ephemeral or persistent Spark/Hadoop clusters.",
        },
      },
      {
        term: "Composer",
        termAr: "Airflow مدار",
        definition: {
          ar: "تنسيق خطوط مجدول بلا إدارة منسق.",
          en: "Scheduled pipeline orchestration without managing orchestrator.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Beam pipeline\nimport apache_beam as beam\nwith beam.Pipeline() as p:\n    (p | beam.io.ReadFromText('gs://sanad-lake/sales.csv')\n       | beam.Map(parse_sale)\n       | beam.Filter(lambda r: r['status'] == 'paid'))",
    quiz: [
      {
        questionAr: "حداثة يومية وخط تدفقي دائم مقترح. التقييم؟",
        questionEn:
          "Daily freshness and standing streaming proposed. Assessment?",
        optionsAr: [
          "كلفة عمال دائمين بلا قرار دقائق؛ دفعي مجدول",
          "أفضل دائمًا",
          "أرخص خمولًا",
          "أبسط تشغيلًا حتمًا",
        ],
        optionsEn: [
          "Standing worker cost with no minute decision; scheduled batch",
          "Always better",
          "Cheaper idle",
          "Certainly simpler operations",
        ],
        answer: 0,
        explanationAr: "حداثة مطلوبة تحسم دفعيًا أو تدفقيًا.",
        explanationEn: "Required freshness decides batch or streaming.",
      },
      {
        questionAr: "شيفرة Spark قائمة بمكتبات Hadoop. جسر سحابي عملي؟",
        questionEn:
          "Existing Spark code with Hadoop libraries. Practical cloud bridge?",
        optionsAr: [
          "إعادة كتابة فورية كلها",
          "Dataproc مؤقت بوظيفة وإيقاف خمول",
          "Composer يعالجها داخله",
          "دالة قصيرة",
        ],
        optionsEn: [
          "Immediate full rewrite",
          "Ephemeral Dataproc per job with idle stop",
          "Composer processes it inside itself",
          "Short function",
        ],
        answer: 1,
        explanationAr: "منظومة قائمة تنقل بجسر مدار لا قفزة إعادة كتابة.",
        explanationEn:
          "Existing ecosystem migrates by managed bridge, not rewrite leap.",
      },
      {
        questionAr: "Composer يعالج TB داخل مهامه ويختنق. الإصلاح؟",
        questionEn: "Composer processes TB inside tasks and chokes. Fix?",
        optionsAr: [
          "بيئة Composer أكبر فقط",
          "مهام أقل بلا محرك",
          "Dataflow أو BigQuery يعالج وComposer ينسق",
          "جدولة أبطأ",
        ],
        optionsEn: [
          "Only bigger Composer environment",
          "Fewer tasks, no engine",
          "Dataflow or BigQuery processes; Composer coordinates",
          "Slower schedule",
        ],
        answer: 2,
        explanationAr: "تنسيق ومعالجة وظيفتان منفصلتان.",
        explanationEn: "Orchestration and processing are separate jobs.",
      },
      {
        questionAr: "نوافذ تدفق بزمن وصول لا حدث ومتأخر شبكة. الأثر؟",
        questionEn:
          "Stream windows by arrival not event time with network-late data. Effect?",
        optionsAr: [
          "دقة أعلى",
          "كلفة أقل حتمًا",
          "ترتيب شامل",
          "مجمعات ساعة مشوهة بظرف نقل لا حقيقة عمل",
        ],
        optionsEn: [
          "Higher accuracy",
          "Certainly lower cost",
          "Global order",
          "Hour aggregates distorted by transport circumstance, not business truth",
        ],
        answer: 3,
        explanationAr: "زمن حدث وعلامة أساس تجميع تدفقي صحيح.",
        explanationEn:
          "Event time and watermark ground correct streaming aggregation.",
      },
    ],
  },
  {
    slug: "load-balancing-cdn-dns-armor",
    titleAr:
      "حافة التطبيق: موازنة حمل (Load Balancing) وCloud CDN وDNS وCloud Armor وشهادات TLS",
    titleEn:
      "Application edge: load balancing, Cloud CDN, DNS, Cloud Armor, and TLS certificates",
    summaryAr:
      "تنشر متجر سند خلف حافة آمنة سريعة: موازن حمل عالمي وخدمات خلفية وفحوص صحة وCDN لأصول ثابتة وDNS وشهادة مدارة وCloud Armor ضد إساءة، بلا كشف أصل مباشر.",
    summaryEn:
      "You publish Sanad Store behind a fast secure edge: global load balancer, backend services, health checks, CDN for static assets, DNS, managed certificate, and Cloud Armor against abuse, without exposing origins directly.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/load-balancing/docs",
    prerequisitesAr: [
      "الدرس السابق: خطوط بيانات سحابية: Dataflow وBeam وDataproc وComposer باختيار دفعي وتدفقي مُدار.",
      "Cloud Run وGKE وVPC وتخزين أصول.",
    ],
    prerequisitesEn: [
      "Previous lesson: Cloud data pipelines: Dataflow, Beam, Dataproc, and Composer by managed batch and streaming choice.",
      "Cloud Run, GKE, VPC, asset storage.",
    ],
    objectivesAr: [
      "موازن حمل عالمي بخدمات خلفية وفحوص صحة.",
      "CDN أصول ثابتة بتخزين مؤقت وإبطال واعٍ.",
      "DNS نطاق وسجلات وشهادة TLS مدارة.",
      "Cloud Armor قواعد إساءة وحد معدل وحظر جغرافي عند حاجة.",
      "حماية أصل من تجاوز حافة مباشر.",
    ],
    objectivesEn: [
      "Global load balancer with backend services and health checks.",
      "CDN static assets with caching and conscious invalidation.",
      "Domain DNS records and managed TLS certificate.",
      "Cloud Armor abuse rules, rate limiting, geo-blocking when needed.",
      "Protect origins from direct edge bypass.",
    ],
    explanationAr: [
      "موازن حمل HTTP عالمي نقطة دخول واحدة بعنوان وشهادة، يوزع لخدمات خلفية (Cloud Run أو GKE أو VM) بحسب مسار ومضيف وصحة. فحص صحة (Health Check) يخرج نسخة مريضة من حركة حتى تتعافى.",
      "CDN يخزن أصولًا ثابتة (صور وCSS وJS) قرب زوار فيسرّع ويخفف أصلًا، بترويسات تخزين مؤقت وإبطال عند نشر إصدار. محتوى شخصي أو دفع لا يخزن مؤقتًا عامًا أبدًا.",
      "Cloud DNS يدير سجلات نطاق بتوافر عالٍ، وشهادة TLS مدارة تجدد آليًا لنطاقك عبر موازن حمل. HTTPS افتراضي لا خيار، وإعادة توجيه HTTP لآمن.",
      "Cloud Armor جدار تطبيقات ويب (WAF) عند حافة: قواعد حقن وXSS وحد معدل وحظر مصدر مسيء قبل وصول أصل. حماية حافة تخفف هجومًا لكنها لا تصلح تطبيقًا ثغريًا خلفها.",
    ],
    explanationEn: [
      "A global HTTP load balancer is one entry point with address and certificate, distributing to backend services (Cloud Run, GKE, VMs) by path, host, and health. Health checks remove sick replicas from traffic until recovery.",
      "CDN caches static assets (images, CSS, JS) near visitors, speeding and offloading origin, with cache headers and invalidation on version deploy. Personal or payment content is never publicly cached.",
      "Cloud DNS manages domain records with high availability; a managed TLS certificate auto-renews for your domain via the load balancer. HTTPS is default, not option, with HTTP redirecting to secure.",
      "Cloud Armor is a web application firewall at the edge: injection and XSS rules, rate limiting, abusive-source blocking before origin. Edge protection mitigates attack but doesn't fix a vulnerable app behind it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خريطة حافة في أسطر",
          en: "Start here: an easy example first—edge map in lines",
        },
        paragraphs: {
          ar: [
            "زائر لنطاق لموازن لخدمة خلفية صحية، وأصول ثابتة من CDN. صورة حافة كاملة قبل أوامر.",
            "لاحظ: أصل لا يستقبل عامًا مباشرة؛ حافة بوابة وحيدة مقصودة.",
          ],
          en: [
            "Visitor to domain to balancer to healthy backend; static assets from CDN. Complete edge picture before commands.",
            "Notice: origin takes no direct public traffic; edge is the intended sole gate.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "visitor -> DNS shop.example.com -> global HTTPS load balancer\n        -> Cloud Armor rules -> backend service (Cloud Run)\n        -> static assets via Cloud CDN cache\nhealth checks remove sick backends automatically",
          explanation: {
            ar: "(1) زائر يحل نطاقًا لموازن عالمي HTTPS. (2) Armor يفحص إساءة قبل خدمة خلفية Cloud Run. (3) أصول ثابتة من ذاكرة CDN قرب زائر. (4) فحوص صحة تخرج مريضًا من حركة آليًا.",
            en: "(1) Visitor resolves domain to global HTTPS balancer. (2) Armor checks abuse before Cloud Run backend. (3) Static assets from CDN cache near visitor. (4) Health checks auto-remove sick backends from traffic.",
          },
          expectedOutput:
            "edge map documented: DNS -> LB -> Armor -> backend; CDN for static",
        },
        table: {
          title: {
            ar: "قرار: حافة لأي محتوى وتهديد؟",
            en: "Decision: edge for which content and threat?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صور وCSS وJS ثابتة",
                "CDN تخزين مؤقت",
                "قرب زائر وتخفيف أصل",
              ],
              cellsEn: [
                "Static images, CSS, JS",
                "CDN caching",
                "Near visitor, origin offload",
              ],
            },
            {
              cellsAr: [
                "صفحة دفع شخصية",
                "بلا CDN عام وHTTPS وArmor",
                "لا تخزين شخصي عامًا",
              ],
              cellsEn: [
                "Personal checkout page",
                "No public CDN, HTTPS, Armor",
                "No public personal caching",
              ],
            },
            {
              cellsAr: [
                "هجوم طلبات دخول",
                "Armor حد معدل وحظر",
                "إساءة توقف عند حافة",
              ],
              cellsEn: [
                "Login request attack",
                "Armor rate limit and ban",
                "Abuse stopped at edge",
              ],
            },
            {
              cellsAr: [
                "نسخة خلفية مريضة",
                "فحص صحة يخرجها حركة",
                "تعافٍ بلا أخطاء زوار",
              ],
              cellsEn: [
                "Sick backend replica",
                "Health check removes from traffic",
                "Recovery without visitor errors",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "شهادة مدارة وDNS",
          en: "Managed certificate and DNS",
        },
        paragraphs: {
          ar: [
            "أنشئ منطقة DNS وسجل نطاق لموازن وشهادة مدارة تتحقق ملكية وتجدد آليًا. لا شهادة منتهية تنسى في إنتاج.",
            "TTL سجل واعٍ قبل نقل نطاق: قصير قبل تغيير وطويل استقرارًا.",
          ],
          en: [
            "Create DNS zone, domain record to balancer, managed certificate verifying ownership and auto-renewing. No forgotten expiring certificate in production.",
            "Conscious record TTL before domain migration: short before change, long when stable.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud dns managed-zones create sanad-zone --dns-name=example.com --description='Sanad Store'\ngcloud compute ssl-certificates create sanad-cert \\\n  --domains=shop.example.com --global",
          explanation: {
            ar: "(1) منطقة DNS مدارة لنطاق مثال استبدله بنطاقك. (2-3) شهادة TLS مدارة عالمية لنطاق متجر تجدد آليًا بعد تحقق ملكية بسجل DNS. HTTPS بلا تذكير انتهاء يدوي.",
            en: "(1) Managed DNS zone for example domain; replace with yours. (2-3) Global managed TLS certificate for shop domain auto-renewing after DNS ownership verification. HTTPS without manual expiry reminders.",
          },
          expectedOutput:
            "DNS zone and managed certificate provisioning for shop.example.com",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: أصل مكشوف يتجاوز حافة كاملة",
            en: "Security: exposed origin bypasses the whole edge",
          },
          body: {
            ar: "موازن وArmor وCDN لا يحمون أصلًا يقبل إنترنت مباشرة؛ جدار ومصادقة خدمة يجعلان حافة بوابة وحيدة فعلية.",
            en: "Balancer, Armor, CDN don't protect an origin accepting direct internet; firewall and service authentication make edge the actual sole gate.",
          },
        },
      },
      {
        title: {
          ar: "Armor حد معدل وحماية أصل",
          en: "Armor rate limiting and origin protection",
        },
        paragraphs: {
          ar: [
            "سياسة Armor بحد معدل لمسار دخول وحظر حقن واضح وتنبيه، وأصل يقبل موازنًا فقط بجدار أو مصادقة خدمة. تجاوز حافة يلغي حمايتها.",
            "قواعد Armor تراقب أولًا بوضع معاينة ثم تحظر حتى لا تحجب عملاء شرعيين بخطأ قاعدة.",
          ],
          en: [
            "Armor policy with rate limit on login path, clear injection blocking, alerting; origin accepts balancer only via firewall or service authentication. Bypassing edge nullifies its protection.",
            "Armor rules monitor in preview first, then block, so a rule mistake doesn't block legitimate customers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute security-policies create sanad-armor --description='Sanad Store edge'\ngcloud compute security-policies rules create 1000 \\\n  --security-policy=sanad-armor --action=rate-based-ban \\\n  --rate-limit-threshold-count=100 --rate-limit-threshold-interval-sec=60 \\\n  --conform-action=allow --exceed-action=deny-429",
          explanation: {
            ar: "(1) سياسة أمن حافة للمتجر. (2-5) قاعدة حد معدل: مئة طلب دقيقة لعنوان ثم حظر مؤقت 429 زائد. معاينة ومراقبة قبل حظر صارم إنتاجيًا.",
            en: "(1) Edge security policy for store. (2-5) Rate-limit rule: 100 requests/minute per address then temporary 429 ban on excess. Preview and monitor before strict production blocking.",
          },
          expectedOutput:
            "armor policy sanad-armor with rate-limit rule created",
        },
      },
      {
        title: {
          ar: "حافة تطبيق بتوزيع وتخزين وحماية وشهادة",
          en: "Application edge with distribution, caching, protection, and certificate",
        },
        paragraphs: {
          ar: [
            "حافة تطبيق طبقة استقبال عالمية: موازنة حمل توزع طلبات على خلفيات سليمة بفحص صحة، وCDN تخزن محتوى ثابتًا قرب مستخدمين، وDNS يوجه نطاقًا، وCloud Armor قواعد حماية وحد معدل ضد إساءة، وشهادة TLS مدارة تجدد آليًا. في الكود فحص خلفية وشهادة؛ كل طبقة بمسؤولية ومراقبة. وتخزين CDN بمفاتيح ومهل وإبطال مدروس حتى لا يقدم محتوى قديمًا حساسًا.",
            "وHTTPS افتراضي وتحويل HTTP، وترويسات أمن، وحماية أصل خلفي من تجاوز حافة بوصول مباشر. وقواعد Armor تختبر وضع معاينة قبل حظر حتى لا تحجب عملاء شرعيين. وزمن حافة يقاس من مناطق مستخدمين حقيقية. حافة مصممة سرعة وأمن وتوافر معًا، لا مجرد IP عام أمام خادم واحد.",
          ],
          en: [
            "The application edge is a global reception layer: load balancing distributes requests to healthy backends with health checks, CDN caches static content near users, DNS directs a domain, Cloud Armor provides protection rules and rate limiting against abuse, and a managed TLS certificate renews automatically. In the code, checking a backend and certificate; each layer with responsibility and monitoring. CDN caching with studied keys, TTLs, and invalidation so it does not serve sensitive stale content.",
            "HTTPS by default with HTTP redirect, security headers, and protecting the backend origin from edge bypass by direct access. Armor rules are tested in preview mode before blocking so they do not block legitimate customers. Edge latency is measured from real user regions. A designed edge is speed, security, and availability together, not just a public IP in front of one server.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud compute backend-services get-health store-backend --global\n# healthStatus: HEALTHY\ngcloud compute ssl-certificates list\n# store-cert  ACTIVE  domains: store.example.com\ncurl -I https://store.example.com\n# HTTP/2 200",
          explanation: {
            ar: "فحص صحة خلفية وشهادة نشطة وطلب HTTPS يثبت حافة موزعة محمية بشهادة مدارة.",
            en: "Checking backend health, an active certificate, and an HTTPS request proves a distributed edge protected by a managed certificate.",
          },
          expectedOutput: "HTTP/2 200",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين CDN لشخصي ودفع",
          en: "Mistake: CDN caching personal and checkout",
        },
        body: {
          ar: "بيانات عميل تخدم آخر؛ ثابت عام فقط وترويسات خاصة لشخصي.",
          en: "Customer data served to another; public static only, private headers for personal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أصل عام يتجاوز Armor",
          en: "Mistake: public origin bypassing Armor",
        },
        body: {
          ar: "مهاجم يخاطب أصلًا مباشرة؛ جدار ومصادقة موازن فقط.",
          en: "Attacker talks directly to origin; firewall and balancer-only authentication.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة يدوية منتهية منسية",
          en: "Mistake: forgotten expiring manual certificate",
        },
        body: {
          ar: "موقع آمن ينكسر فجأة؛ شهادة مدارة تجدد آليًا وتنبيه حالة.",
          en: "Secure site suddenly breaks; managed auto-renewing certificate and status alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة حافة وشهادة",
          en: "Exercise: edge map and certificate",
        },
        prompt: {
          ar: "وثق خريطة DNS وموازن وArmor وخلفية وCDN وشهادة مدارة لنطاق تدريب أو مثال بلا كشف أصل.",
          en: "Document DNS, balancer, Armor, backend, CDN, managed certificate map for a practice or example domain without origin exposure.",
        },
        requirements: {
          ar: ["أصل بلا عام مباشر.", "ثابت CDN وشخصي بلا تخزين عام."],
          en: [
            "Origin with no direct public access.",
            "Static via CDN, personal not publicly cached.",
          ],
        },
        hint: {
          ar: "ارسم مسار زائر ومسار أصل منفصلين.",
          en: "Draw visitor path and origin path separately.",
        },
        solution: {
          language: "text",
          code: "DNS -> global HTTPS LB -> Armor -> Cloud Run backend; CDN static only; origin accepts LB only.",
          explanation: {
            ar: "حافة بوابة وحيدة مقصودة لا زخرفة أمام أصل مكشوف.",
            en: "Edge as intended sole gate, not decoration before exposed origin.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاعدة Armor معاينة",
          en: "Exercise: Armor preview rule",
        },
        prompt: {
          ar: "أنشئ سياسة حد معدل بوضع معاينة وراقب أثرًا قبل حظر ووثق عتبة ببيانات حركة شرعية.",
          en: "Create a rate-limit policy in preview, monitor impact before blocking, document threshold from legitimate traffic data.",
        },
        requirements: {
          ar: ["معاينة قبل حظر إنتاجي.", "عتبة ببيانات لا تخمين."],
          en: [
            "Preview before production blocking.",
            "Threshold from data, not guessing.",
          ],
        },
        hint: {
          ar: "حركة دخول شرعية ذروة أساس عتبة.",
          en: "Legitimate login peak traffic grounds threshold.",
        },
        solution: {
          language: "bash",
          code: "gcloud compute security-policies describe sanad-armor",
          explanation: {
            ar: "قاعدة معاينة مراقبة تحمي بلا حجب عملاء بخطأ.",
            en: "Monitored preview rule protects without blocking customers by mistake.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موازن عالمي بوابة HTTPS وفحوص صحة.",
      "CDN ثابت عام فقط لا شخصي ودفع.",
      "DNS وشهادة مدارة تجدد آليًا.",
      "Armor حد معدل وحظر إساءة عند حافة بمعاينة أولًا.",
      "أصل يقبل حافة فقط لا إنترنت مباشرًا.",
    ],
    takeawaysEn: [
      "Global balancer: HTTPS gate and health checks.",
      "CDN public static only, never personal or checkout.",
      "DNS and auto-renewing managed certificate.",
      "Armor rate-limit and abuse blocking at edge, preview first.",
      "Origin accepts edge only, not direct internet.",
    ],
    glossary: [
      {
        term: "Load balancer",
        termAr: "موازن حمل",
        definition: {
          ar: "نقطة دخول توزع لخلفية صحية بمسار ومضيف.",
          en: "Entry point distributing to healthy backends by path/host.",
        },
      },
      {
        term: "CDN",
        termAr: "شبكة توصيل محتوى",
        definition: {
          ar: "ذاكرة أصول ثابتة قرب زوار عالميًا.",
          en: "Static asset cache near visitors globally.",
        },
      },
      {
        term: "Health check",
        termAr: "فحص صحة",
        definition: {
          ar: "يخرج نسخة مريضة من حركة حتى تعافي.",
          en: "Removes sick replica from traffic until recovery.",
        },
      },
      {
        term: "Cloud Armor",
        termAr: "جدار حافة",
        definition: {
          ar: "WAF قواعد إساءة وحد معدل قبل أصل.",
          en: "Edge WAF: abuse rules and rate limiting before origin.",
        },
      },
      {
        term: "Managed certificate",
        termAr: "شهادة مدارة",
        definition: {
          ar: "TLS تجدد آليًا بعد تحقق ملكية نطاق.",
          en: "TLS auto-renewing after domain ownership verification.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: edge map\n# DNS -> global HTTPS load balancer -> Cloud Armor -> Cloud Run backend\n# static assets via Cloud CDN; origin accepts load balancer only",
    quiz: [
      {
        questionAr:
          "صفحة دفع شخصية خزنت CDN عامًا فظهرت بيانات عميل لآخر. الخلل؟",
        questionEn:
          "Personal checkout cached in public CDN showing one customer's data to another. Flaw?",
        optionsAr: [
          "تخزين شخصي عام ممنوع؛ ثابت فقط CDN",
          "CDN بطيء",
          "شهادة منتهية",
          "DNS خاطئ",
        ],
        optionsEn: [
          "Public personal caching forbidden; CDN static only",
          "CDN slow",
          "Expired certificate",
          "Wrong DNS",
        ],
        answer: 0,
        explanationAr: "محتوى شخصي لا يشارك ذاكرة عامة أبدًا.",
        explanationEn: "Personal content never shares public cache.",
      },
      {
        questionAr: "مهاجم يخاطب أصلًا مباشرة متجاوزًا Armor. الإصلاح؟",
        questionEn: "Attacker talks directly to origin bypassing Armor. Fix?",
        optionsAr: [
          "قواعد Armor أكثر فقط",
          "جدار ومصادقة تجعل أصلًا يقبل موازنًا فقط",
          "CDN أسرع",
          "شهادة أطول",
        ],
        optionsEn: [
          "Only more Armor rules",
          "Firewall/auth making origin accept balancer only",
          "Faster CDN",
          "Longer certificate",
        ],
        answer: 1,
        explanationAr: "حافة لا تحمي بابًا خلفيًا مفتوحًا.",
        explanationEn: "Edge doesn't protect an open back door.",
      },
      {
        questionAr: "هجوم طلبات دخول من عناوين قليلة. أداة حافة؟",
        questionEn: "Login request attack from few addresses. Edge tool?",
        optionsAr: [
          "CDN تخزين دخول",
          "DNS أسرع",
          "Armor حد معدل وحظر مؤقت بمعاينة ومراقبة",
          "نسخ خلفية أكثر فقط",
        ],
        optionsEn: [
          "CDN caching login",
          "Faster DNS",
          "Armor rate limit and temporary ban with preview/monitoring",
          "Only more backend replicas",
        ],
        answer: 2,
        explanationAr: "إساءة توقف عند حافة قبل إرهاق أصل.",
        explanationEn: "Abuse stopped at edge before exhausting origin.",
      },
      {
        questionAr: "شهادة TLS يدوية انتهت فانكسر موقع. وقاية بنيوية؟",
        questionEn:
          "Manual TLS certificate expired breaking site. Structural prevention?",
        optionsAr: [
          "تذكير بشري فقط",
          "HTTP بلا تشفير",
          "شهادة أطول بلا تجديد",
          "شهادة مدارة تجدد آليًا وتنبيه حالة",
        ],
        optionsEn: [
          "Only human reminder",
          "Unencrypted HTTP",
          "Longer certificate without renewal",
          "Managed auto-renewing certificate and status alert",
        ],
        answer: 3,
        explanationAr: "أتمتة تجديد تلغي نسيانًا متوقعًا.",
        explanationEn: "Automated renewal eliminates predictable forgetting.",
      },
    ],
  },
  {
    slug: "terraform-iac-gcp",
    titleAr:
      "البنية ككود (Infrastructure as Code): Terraform وحالة وخطط ومراجعة وتدمير واعٍ",
    titleEn:
      "Infrastructure as code: Terraform, state, plans, review, and conscious destroy",
    summaryAr:
      "تدير موارد متجر سند في Google Cloud بـTerraform: مزود وموارد ومتغيرات وحالة بعيدة مقفلة وخطة مراجعة قبل تطبيق ووحدات قابلة إعادة، بلا نقر يدوي منسي وبلا سر بحالة مكشوفة.",
    summaryEn:
      "You manage Sanad Store Google Cloud resources with Terraform: provider, resources, variables, locked remote state, reviewed plan before apply, and reusable modules—no forgotten manual clicking, no secret in exposed state.",
    duration: "95 دقيقة",
    source: "https://developer.hashicorp.com/terraform/docs",
    prerequisitesAr: [
      "الدرس السابق: حافة التطبيق: موازنة حمل (Load Balancing) وCloud CDN وDNS وCloud Armor وشهادات TLS.",
      "مشروع وIAM وVPC ودلو وCloud Run مفاهيم.",
    ],
    prerequisitesEn: [
      "Previous lesson: Application edge: load balancing, Cloud CDN, DNS, Cloud Armor, and TLS certificates.",
      "Project, IAM, VPC, bucket, Cloud Run concepts.",
    ],
    objectivesAr: [
      "تعريف موارد Terraform بمزود Google ومتغيرات.",
      "حالة بعيدة بدلو مقفل ومشفر ومقيد وصول.",
      "خطة مراجعة قبل تطبيق وتدمير واعٍ.",
      "وحدات قابلة إعادة لبيئات متعددة.",
      "كشف انحراف بين كود وواقع وتصحيحه.",
    ],
    objectivesEn: [
      "Define Terraform resources with Google provider and variables.",
      "Remote state in locked, encrypted, access-restricted bucket.",
      "Reviewed plan before apply and conscious destroy.",
      "Reusable modules for multiple environments.",
      "Detect drift between code and reality and correct it.",
    ],
    explanationAr: [
      "بنية ككود (IaC) تعلن موارد مرغوبة بملفات تراجع بـGit وتطبق بأداة، بدل نقر وحدة تحكم منسي لا يعاد إنتاجه. Terraform يقارن معلنًا بحالة وواقع ويخطط فرقًا يراجع قبل تطبيق.",
      "حالة Terraform (State) خريطة موارد مدارة ومعرفاتها وقد تحوي قيمًا حساسة؛ بعيدة بدلو مقفل التزامن ومشفر ومقيد صلاحية ونسخ إصدارات. حالة محلية بفريق تعارض وتسريب وفقد.",
      "خطة (Plan) عرض تغيير قبل تنفيذ: إنشاء وتعديل وحذف يراجع بطلب دمج كشيفرة. تطبيق أعمى بلا خطة قد يحذف قاعدة إنتاج بتغيير سطر؛ حذف موارد حساسة بحماية منع تدمير ومراجعة خاصة.",
      "وحدات (Modules) تغلف نمطًا متكررًا كبيئة متجر بمتغيرات منطقة وحجم، فتطوير وإنتاج نفس شيفرة بقيم مختلفة. انحراف (Drift) تغيير يدوي خارج كود يكشفه تخطيط دوري ويصحح بإعادة تطبيق أو تحديث كود بقرار.",
    ],
    explanationEn: [
      "Infrastructure as code declares desired resources in Git-reviewed files applied by a tool, instead of forgotten console clicking that can't be reproduced. Terraform compares declared with state and reality, planning a diff reviewed before apply.",
      "Terraform state maps managed resources and IDs and may hold sensitive values; remote in a concurrency-locked, encrypted, access-restricted, versioned bucket. Local state with a team means conflicts, leaks, loss.",
      "A plan previews change before execution: create, update, delete reviewed in a merge request like code. Blind apply without plan can delete a production database by one line change; sensitive resources get destroy protection and special review.",
      "Modules encapsulate a repeated pattern like a store environment with region and size variables; dev and production share code with different values. Drift is manual change outside code, detected by periodic planning and corrected by reapplying or updating code by decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دلو بكود وخطة",
          en: "Start here: an easy example first—a bucket in code and plan",
        },
        paragraphs: {
          ar: [
            "عرّف دلوًا خاصًا بTerraform واعرض خطة قبل إنشاء. بنية معلنة تراجع قبل واقع.",
            "غيّر اسم دلو ولاحظ خطة حذف وإنشاء؛ مراجعة فرق تحمي من مفاجأة.",
          ],
          en: [
            "Define a private bucket in Terraform and show plan before creating. Declared infrastructure reviewed before reality.",
            "Change bucket name and notice destroy/create plan; diff review protects from surprise.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'resource "google_storage_bucket" "assets" {\n  name                        = "sanad-store-assets-demo"\n  location                    = "EUROPE-WEST1"\n  uniform_bucket_level_access = true\n  public_access_prevention    = "enforced"\n}',
          explanation: {
            ar: "(1) مورد دلو تخزين Google باسم منطقي assets. (2) اسم عالمي فريد. (3) منطقة أوروبية. (4-5) وصول موحد ومنع عام معلنان بكود يراجع. خطة تعرض إنشاء قبل تطبيق.",
            en: "(1) Google storage bucket resource, logical name assets. (2) Globally unique name. (3) European location. (4-5) Uniform access and public prevention declared in reviewed code. Plan shows creation before apply.",
          },
          expectedOutput: "Plan: 1 to add, 0 to change, 0 to destroy",
        },
        table: {
          title: {
            ar: "قرار: كود أم نقر يدوي؟",
            en: "Decision: code or manual clicking?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مورد إنتاج متكرر بيئات",
                "Terraform مراجع بـGit",
                "إعادة إنتاج ومراجعة وانحراف مكشوف",
              ],
              cellsEn: [
                "Repeated production resource across environments",
                "Git-reviewed Terraform",
                "Reproducible, reviewed, drift visible",
              ],
            },
            {
              cellsAr: [
                "تجربة دقيقة واحدة تعلم",
                "وحدة تحكم ثم حذف مؤكد",
                "سرعة بلا بنية دائمة",
              ],
              cellsEn: [
                "One-minute learning experiment",
                "Console then confirmed deletion",
                "Speed without permanent infrastructure",
              ],
            },
            {
              cellsAr: [
                "حذف قاعدة إنتاج محتمل بخطة",
                "مراجعة خاصة وحماية تدمير",
                "حذف لا يمر صدفة",
              ],
              cellsEn: [
                "Possible production database deletion in plan",
                "Special review and destroy protection",
                "Deletion never slips through",
              ],
            },
            {
              cellsAr: [
                "تغيير يدوي طارئ إنتاج",
                "توثيق ثم إدخال كود أو عكس",
                "انحراف لا يبقى صامتًا",
              ],
              cellsEn: [
                "Emergency manual production change",
                "Document, then codify or revert",
                "Drift doesn't stay silent",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حالة بعيدة مقفلة ومتغيرات بيئة",
          en: "Locked remote state and environment variables",
        },
        paragraphs: {
          ar: [
            "حالة بدلو GCS مقيد ومقفل تزامنًا، ومتغيرات مشروع ومنطقة وبيئة بملفات قيم منفصلة لا أسرار بكود. فريق يعمل بلا تعارض حالة.",
            "دلو حالة نفسه يحمى بصلاحية ضيقة وإصدارات وتشفير؛ حالة خريطة ملكوتك.",
          ],
          en: [
            "State in restricted GCS bucket with concurrency locking; project, region, environment variables in separate value files, no secrets in code. Team works without state conflicts.",
            "State bucket itself protected by narrow permission, versioning, encryption; state is your kingdom's map.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'terraform {\n  backend "gcs" {\n    bucket = "sanad-terraform-state"\n    prefix = "store/production"\n  }\n}\nvariable "project_id" { type = string }\nvariable "region" { type = string, default = "europe-west1" }',
          explanation: {
            ar: "(1-6) حالة بعيدة بدلو GCS وبادئة إنتاج منفصلة بيئات. (7) متغير مشروع بلا قيمة صلبة بكود. (8) منطقة افتراضية قابلة تجاوز بيئة. قفل حالة يمنع تطبيقين متزامنين متعارضين.",
            en: "(1-6) Remote state in GCS bucket with production prefix separating environments. (7) Project variable, no hard-coded value. (8) Default region overridable per environment. State locking prevents conflicting concurrent applies.",
          },
          expectedOutput: "backend gcs initialized; state locked during apply",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: حالة Terraform حساسة كخريطة ملكوت",
            en: "Security: Terraform state is sensitive like a kingdom map",
          },
          body: {
            ar: "حالة قد تحوي قيمًا حساسة ومعرفات موارد؛ دلو مقيد مشفر مقفل بإصدارات وصلاحية ضيقة، ولا حالة بGit عام.",
            en: "State may hold sensitive values and resource IDs; restricted encrypted locked versioned bucket with narrow permission, never state in public Git.",
          },
        },
      },
      {
        title: {
          ar: "خطة مراجعة وحماية حذف وانحراف",
          en: "Plan review, destroy protection, drift",
        },
        paragraphs: {
          ar: [
            "طلب دمج يعرض خطة آليًا ومراجع يوافق حذفًا حساسًا خصوصًا، وموارد قاعدة ودلاء مهمة بحماية منع تدمير. تخطيط دوري يكشف انحراف يدوي.",
            "تدمير بيئة تعلم بأمر واعٍ وخطة حذف مراجعة ونسخة بيانات إن لزم، لا زر غامض.",
          ],
          en: [
            "Merge request shows plan automatically; reviewer approves sensitive deletion especially; important database and bucket resources have destroy protection. Periodic planning detects manual drift.",
            "Destroying a learning environment by conscious command, reviewed destroy plan, data backup if needed—not a mysterious button.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform plan -out=tfplan\nterraform show tfplan\nterraform apply tfplan",
          explanation: {
            ar: "(1) خطة محفوظة بفرق دقيق. (2) عرض خطة مراجعة بشرية إنشاء وتعديل وحذف. (3) تطبيق نفس خطة مراجعة لا خطة جديدة مفاجئة. فصل تخطيط وتطبيق بوابة أمن تغيير.",
            en: "(1) Saved plan with exact diff. (2) Show plan for human review of create/update/delete. (3) Apply that same reviewed plan, not a surprising new one. Separating plan and apply gates change safety.",
          },
          expectedOutput: "Apply complete: resources created as planned",
        },
      },
      {
        title: {
          ar: "خطة Terraform تراجع قبل تطبيق وحالة محمية",
          en: "Terraform plan reviewed before apply and protected state",
        },
        paragraphs: {
          ar: [
            "Terraform بنية ككود تعلن موارد Google Cloud بملفات مرقمة إصدارات، وخطة تعرض إنشاء وتعديل وحذف قبل تطبيق، وحالة تحفظ ربط كود بموارد حقيقية. في الكود مورد دلو وخطة؛ حذف مورد إنتاجي في خطة إنذار مراجعة. وحالة بعيدة مقفلة في دلو محمي بصلاحيات ضيقة، لأن حالة تحوي بيانات حساسة وتضارب تطبيقين يفسد. ووحدات قابلة إعادة لبيئات بمتغيرات.",
            "ومراجعة كود بنية ككود تطبيق باختبار خطة في CI وتطبيق بموافقة إنتاج. وانحراف يدوي عن كود يكشف بخطة دورية ويعالج بإعادة كود أو تبني تغيير. وأسرار لا في ملفات Terraform بل مدير أسرار ومتغيرات آمنة. تدمير بيئة تجربة واعٍ ببيانات وحماية حذف إنتاج. بنية ككود قابلية إعادة وتدقيق، بشرط انضباط حالة ومراجعة.",
          ],
          en: [
            "Terraform is infrastructure as code declaring Google Cloud resources in versioned files, a plan showing create, modify, and delete before apply, and state keeping the link between code and real resources. In the code, a bucket resource and plan; deleting a production resource in a plan is a review alarm. Remote locked state in a protected bucket with narrow permissions, because state contains sensitive data and two concurrent applies corrupt. Reusable modules for environments with variables.",
            "Reviewing infrastructure code like application code with plan testing in CI and production apply approval. Manual drift from code is revealed by periodic plan and handled by restoring code or adopting the change. Secrets not in Terraform files but Secret Manager and safe variables. Destroying a trial environment consciously with data and production deletion protection. Infrastructure as code is reproducibility and audit, provided state and review discipline.",
          ],
        },
        code: {
          language: "hcl",
          snippet: "resource \"google_storage_bucket\" \"uploads\" {\n  name                        = \"my-store-uploads-prod\"\n  location                    = \"europe-west1\"\n  uniform_bucket_level_access = true\n  lifecycle_rule {\n    condition { age = 365 }\n    action { type = \"SetStorageClass\" storage_class = \"ARCHIVE\" }\n  }\n}\n# terraform plan  -> review create/update/delete\n# terraform apply -> only after approval",
          explanation: {
            ar: "مورد دلو بدورة حياة وخطة مراجعة قبل تطبيق يجعل بنية سحابية قابلة إعادة وتدقيق لا نقرات منسية.",
            en: "A bucket resource with lifecycle and a reviewed plan before apply makes cloud infrastructure reproducible and auditable, not forgotten clicks.",
          },
          expectedOutput: "terraform plan reviewed, then apply",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق بلا مراجعة خطة حذف",
          en: "Mistake: applying without reviewing destroy plan",
        },
        body: {
          ar: "سطر يغير اسمًا يحذف قاعدة؛ خطة مراجعة وحماية تدمير لحساس.",
          en: "One line renaming deletes a database; reviewed plan and destroy protection for sensitive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة محلية بفريق أو Git",
          en: "Mistake: local state with team or in Git",
        },
        body: {
          ar: "تعارض وتسريب وفقد خريطة موارد؛ حالة بعيدة مقفلة مقيدة.",
          en: "Conflicts, leaks, lost resource map; locked restricted remote state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقر إنتاج يدوي بلا كود",
          en: "Mistake: manual production clicking without code",
        },
        body: {
          ar: "انحراف منسي لا يعاد إنتاجه؛ كود مراجع أو توثيق طارئ يدخل كودًا.",
          en: "Forgotten irreproducible drift; reviewed code or emergency documented then codified.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دلو وشبكة بكود",
          en: "Exercise: bucket and network in code",
        },
        prompt: {
          ar: "عرّف دلوًا خاصًا وVPC بمتغيرات مشروع ومنطقة وحالة بعيدة وخطة مراجعة قبل تطبيق تعلم.",
          en: "Define private bucket and VPC with project/region variables, remote state, reviewed plan before learning apply.",
        },
        requirements: {
          ar: ["خطة قبل تطبيق موثقة.", "لا سر بكود أو حالة مكشوفة."],
          en: [
            "Documented plan before apply.",
            "No secret in code or exposed state.",
          ],
        },
        hint: {
          ar: "ابدأ بمورد واحد وخطة إضافة فقط.",
          en: "Start with one resource and add-only plan.",
        },
        solution: {
          language: "bash",
          code: "terraform init && terraform plan -out=tfplan && terraform show tfplan",
          explanation: {
            ar: "خطة مراجعة قبل واقع عادة بنية آمنة.",
            en: "Reviewed plan before reality is safe infrastructure habit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انحراف وتدمير واعٍ",
          en: "Exercise: drift and conscious destroy",
        },
        prompt: {
          ar: "غيّر مورد تعلم يدويًا واكشف انحرافًا بخطة وصححه، ثم دمّر بيئة تعلم بخطة حذف مراجعة.",
          en: "Manually change a learning resource, detect drift by plan, correct it; destroy learning environment by reviewed destroy plan.",
        },
        requirements: {
          ar: ["انحراف موثق وتصحيح بقرار.", "حذف خطة مراجعة لا مفاجأة."],
          en: [
            "Documented drift and decision correction.",
            "Destroy plan reviewed, no surprise.",
          ],
        },
        hint: {
          ar: "terraform plan بعد تغيير يدوي يكشف فرقًا.",
          en: "terraform plan after manual change reveals diff.",
        },
        solution: {
          language: "bash",
          code: "terraform plan\nterraform plan -destroy -out=destroy.tfplan && terraform show destroy.tfplan",
          explanation: {
            ar: "انحراف مرئي وتدمير واعٍ تحكم كامل ببنية.",
            en: "Visible drift and conscious destroy: full infrastructure control.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنية معلنة تراجع بـGit وتطبق بخطة.",
      "حالة بعيدة مقفلة مقيدة حساسة كخريطة ملكوت.",
      "خطة مراجعة قبل تطبيق وحماية حذف حساس.",
      "وحدات ومتغيرات بيئات نفس شيفرة قيم مختلفة.",
      "انحراف يدوي يكشف تخطيطًا ويصحح بقرار.",
    ],
    takeawaysEn: [
      "Declared infrastructure Git-reviewed, applied by plan.",
      "Locked restricted remote state, sensitive as kingdom map.",
      "Reviewed plan before apply; sensitive destroy protection.",
      "Modules and variables: same code, different environment values.",
      "Manual drift detected by planning, corrected by decision.",
    ],
    glossary: [
      {
        term: "IaC",
        termAr: "بنية ككود",
        definition: {
          ar: "موارد معلنة بملفات مراجعة تطبق بأداة.",
          en: "Declared resources in reviewed files applied by tool.",
        },
      },
      {
        term: "State",
        termAr: "حالة Terraform",
        definition: {
          ar: "خريطة موارد مدارة ومعرفات وقيم حساسة محتملة.",
          en: "Map of managed resources, IDs, possibly sensitive values.",
        },
      },
      {
        term: "Plan",
        termAr: "خطة تغيير",
        definition: {
          ar: "فرق إنشاء وتعديل وحذف قبل تنفيذ.",
          en: "Create/update/delete diff before execution.",
        },
      },
      {
        term: "Module",
        termAr: "وحدة Terraform",
        definition: {
          ar: "نمط موارد قابل إعادة بمتغيرات بيئة.",
          en: "Reusable resource pattern with environment variables.",
        },
      },
      {
        term: "Drift",
        termAr: "انحراف بنية",
        definition: {
          ar: "واقع يختلف كودًا بتغيير يدوي خارجي.",
          en: "Reality differing from code by outside manual change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Google Cloud demo: Terraform bucket\nresource "google_storage_bucket" "assets" {\n  name = "sanad-store-assets-demo"\n  location = "EUROPE-WEST1"\n  uniform_bucket_level_access = true\n  public_access_prevention = "enforced"\n}',
    quiz: [
      {
        questionAr: "خطة Terraform تحذف قاعدة إنتاج بتغيير اسم. بوابة حماية؟",
        questionEn:
          "Terraform plan deletes production database by rename. Protective gate?",
        optionsAr: [
          "مراجعة خطة خاصة وحماية تدمير قبل تطبيق",
          "تطبيق أسرع",
          "حالة محلية",
          "نقر يدوي",
        ],
        optionsEn: [
          "Special plan review and destroy protection before apply",
          "Faster apply",
          "Local state",
          "Manual clicking",
        ],
        answer: 0,
        explanationAr: "حذف حساس لا يمر ضمن فرق عادي صامت.",
        explanationEn:
          "Sensitive deletion never passes within ordinary silent diff.",
      },
      {
        questionAr: "حالة Terraform بGit عام. الخطر؟",
        questionEn: "Terraform state in public Git. Risk?",
        optionsAr: [
          "توثيق جيد",
          "قيم حساسة وخريطة موارد مكشوفة؛ دلو بعيد مقيد مقفل",
          "نسخ احتياطي مثالي",
          "سرعة فريق",
        ],
        optionsEn: [
          "Good documentation",
          "Sensitive values and resource map exposed; restricted locked remote bucket",
          "Perfect backup",
          "Team speed",
        ],
        answer: 1,
        explanationAr: "حالة حساسة تحمى كسر بنية.",
        explanationEn: "State is protected like infrastructure secret.",
      },
      {
        questionAr: "مهندس غيّر جدارًا يدويًا إنتاجًا ونسي. كشف وتصحيح؟",
        questionEn:
          "Engineer manually changed production firewall and forgot. Detect and correct?",
        optionsAr: [
          "لا أثر",
          "حذف حالة",
          "تخطيط دوري يكشف انحرافًا ويصحح بكود أو عكس بقرار",
          "تطبيق أعمى فورًا بلا مراجعة",
        ],
        optionsEn: [
          "No effect",
          "Delete state",
          "Periodic planning detects drift; correct by codifying or reverting by decision",
          "Blind immediate apply without review",
        ],
        answer: 2,
        explanationAr: "انحراف مرئي بقرار موثق لا صامت دائم.",
        explanationEn:
          "Visible drift with documented decision, not permanent silent.",
      },
      {
        questionAr: "بيئات تطوير وإنتاج بنفس نمط موارد. الأداة؟",
        questionEn: "Dev and production with same resource pattern. Tool?",
        optionsAr: [
          "نسخ ملفات وتعديل يدوي متفرق",
          "نقر كل بيئة من ذاكرة",
          "حالة واحدة مشتركة بلا قفل",
          "وحدة Terraform بمتغيرات قيم بيئة",
        ],
        optionsEn: [
          "Copy files and scattered manual edits",
          "Click each environment from memory",
          "One shared unlocked state",
          "Terraform module with environment value variables",
        ],
        answer: 3,
        explanationAr: "نمط واحد قيم مختلفة إعادة إنتاج آمنة.",
        explanationEn: "One pattern, different values: safe reproduction.",
      },
    ],
  },
];
