import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "mds-map-elt-vs-etl-first-pipeline",
    titleAr:
      "خريطة منظومة البيانات الحديثة (Modern Data Stack) وELT مقابل ETL: أول خط أنابيب من الصفر",
    titleEn:
      "The Modern Data Stack Map and ELT vs ETL: Your First Pipeline from Zero",
    summaryAr:
      "من الصفر المطلق: ما منظومة البيانات الحديثة (Modern Data Stack)؟ ترسم خريطتها الكاملة من المصادر إلى التفعيل، وتميز الاستخراج والتحميل ثم التحويل (ELT) عن التحويل قبل التحميل (ETL)، وتبني أول خط أنابيب (Pipeline) لمتجر خيالي وتقرأ مخرجاته حرفيًا.",
    summaryEn:
      "From absolute zero: what is the modern data stack? You map it end to end from sources to activation, distinguish extract-load-transform (ELT) from extract-transform-load (ETL), and build a first pipeline for a fictional store, reading its literal output.",
    duration: "75 دقيقة",
    source: "https://docs.getdbt.com/docs/introduction",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "متصفح فقط؛ الأمثلة تعمل ذهنيًا أو بـPython مع مكتبة sqlite3 المدمجة.",
    ],
    prerequisitesEn: [
      "No prior background at all: every term is explained in Arabic and English at first use.",
      "Just a browser; examples run mentally or with Python's built-in sqlite3.",
    ],
    objectivesAr: [
      "رسم خريطة منظومة البيانات الحديثة بطبقاتها الخمس وتسمية أداة حقيقية لكل طبقة.",
      "التمييز بين ELT وETL ومتى يصلح كل منهما بقرار مبرر.",
      "شرح لماذا غيّر المستودع السحابي الرخيص الحوسبة ترتيب الخطوات.",
      "بناء خط أنابيب صغير: خام ثم تنظيف ثم مقياس، وقراءة مخرجاته.",
      "تسمية أدوار مهندس التحليلات (Analytics Engineer) ومهندس البيانات والمحلل.",
    ],
    objectivesEn: [
      "Map the modern data stack's five layers and name a real tool per layer.",
      "Distinguish ELT from ETL and justify when each fits.",
      "Explain why cheap cloud-warehouse compute reordered the steps.",
      "Build a miniature pipeline: raw, clean, metric — and read its output.",
      "Name the roles of analytics engineer, data engineer, and analyst.",
    ],
    explanationAr: [
      "تخيل متجرًا إلكترونيًا خياليًا اسمه «نور» يبيع عبر موقع، ويعلن على منصات، ويقبض عبر بوابة دفع، ويدير مخزونه في نظام آخر. كل نظام يحتفظ بجزء من الحقيقة بلغته الخاصة، وسؤال بسيط مثل «ما إيراد أمس من عملاء جدد؟» يحتاج جمع أجزاء من ثلاثة أنظمة. منظومة البيانات الحديثة (Modern Data Stack) هي مجموعة أدوات سحابية متخصصة، كل أداة تفعل طبقة واحدة جيدًا وتتكلم مع جاراتها بمعايير مفتوحة، بدل منصة عملاقة واحدة تفعل كل شيء بصعوبة. طبقاتها الخمس: الإدخال (Ingestion) ينقل البيانات من المصادر، والمستودع السحابي (Cloud Data Warehouse) يخزنها ويحسب فوقها، والتحويل (Transformation) ينظفها وينمذجها بـSQL غالبًا، وذكاء الأعمال (Business Intelligence, BI) يعرضها لوحات، والتفعيل (Activation) يعيدها إلى أدوات العمل كإرسال جمهور إلى نظام علاقات العملاء. حول هذه الطبقات تدور طبقة سادسة حاكمة: التنسيق (Orchestration) الذي يجدول ويعيد المحاولة، والجودة والمراقبة اللتان تحرسان الثقة.",
      "الفكرة المحورية التي قلبت الترتيب هي ELT: الاستخراج (Extract) ثم التحميل (Load) ثم التحويل (Transform). في النمط القديم ETL كان التحويل يحدث قبل التحميل على خادم وسيط محدود، لأن المستودع القديم كان غاليًا وبطيئًا فلا نريد إدخال بيانات خام إليه. المستودعات السحابية الحديثة مثل Snowflake وBigQuery فصلت التخزين عن الحوسبة وجعلت حساب SQL على مليارات الصفوف رخيصًا نسبيًا وقابلًا للتوسع عند الطلب، فأصبح الأذكى أن نحمّل الخام كما هو أولًا — نحتفظ بالأصل دائمًا — ثم نحوّل داخل المستودع بـSQL قابل للاختبار وإعادة التشغيل. ميزة حاسمة: إذا اكتشفت خطأ في منطق التحويل بعد شهر، تعيد التحويل من الخام المحفوظ دون العودة للمصدر؛ وفي ETL القديم قد يكون الأصل ضاع. لكن ELT ليس قانونًا: بيانات شديدة الحساسية قد تحتاج إخفاء قبل التحميل، ومصدر بلا قدرة استخراج جيدة قد يحتاج معالجة وسيطة، وسنفصل القرار في جدول هذا الدرس.",
      "الأدوار أيضًا تغيرت مع الأدوات. مهندس البيانات (Data Engineer) يبني الإدخال والبنية والموثوقية، ومهندس التحليلات (Analytics Engineer) — دور وُلد مع dbt — يكتب التحويلات بـSQL بمعايير هندسة البرمجيات: اختبارات وتوثيق ومراجعة كود، والمحلل (Analyst) يبني المقاييس واللوحات ويجيب أسئلة العمل. متجر «نور» سيكون مثالنا الجاري طوال الكورس: طلبات وعملاء ومنتجات وإعلانات، من أول جدول خام حتى مشروع التخرج. قاعدة ترافقك: كل رقم في لوحة يجب أن تستطيع تتبعه عكسيًا إلى صف خام ومصدره ووقت تحميله؛ إن انقطع التتبع انقطعت الثقة، والثقة هي منتج المنظومة الحقيقي لا الرسوم الملونة.",
    ],
    explanationEn: [
      "Imagine a fictional online store, Noor, selling through a website, advertising on platforms, collecting via a payment gateway, and managing inventory in another system. Each system holds part of the truth in its own language, and a simple question like 'yesterday's revenue from new customers?' needs pieces from three systems. The modern data stack is a set of specialized cloud tools, each doing one layer well and speaking open standards to its neighbours, instead of one giant platform doing everything painfully. Its five layers: ingestion moves data from sources, the cloud data warehouse stores and computes over it, transformation cleans and models it mostly in SQL, business intelligence (BI) presents it as dashboards, and activation pushes it back into operational tools such as sending an audience to a CRM. Around them sits a governing sixth concern: orchestration that schedules and retries, plus quality and observability that guard trust.",
      "The pivotal idea that flipped the order is ELT: extract, load, then transform. In the older ETL pattern, transformation happened before loading on a limited middle server, because the old warehouse was expensive and slow, so raw data was kept out. Modern cloud warehouses such as Snowflake and BigQuery separated storage from compute and made SQL over billions of rows relatively cheap and elastically scalable, so the smarter move became loading raw data as-is first — always keeping the original — then transforming inside the warehouse with testable, rerunnable SQL. A decisive advantage: if you find a logic bug a month later, you re-transform from preserved raw without returning to the source; in old ETL the original may be gone. But ELT is not a law: highly sensitive data may need masking before load, and a source with poor extraction may need intermediate processing — the decision table in this lesson spells this out.",
      "Roles changed with the tools. The data engineer builds ingestion, infrastructure, and reliability; the analytics engineer — a role born with dbt — writes SQL transformations to software-engineering standards: tests, documentation, code review; the analyst builds metrics and dashboards and answers business questions. Noor the store is our running example all course long: orders, customers, products, ads, from the first raw table to the capstone. A rule to carry: every dashboard number must be traceable backwards to a raw row, its source, and its load time; break the trace and you break trust, and trust — not colourful charts — is the stack's real product.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — طلبات خام تتحول إلى إيراد موثوق",
          en: "From zero: an easy example first — raw orders become trusted revenue",
        },
        paragraphs: {
          ar: [
            "ابدأ بأسهل مثال ممكن قبل أي أداة مدفوعة. عندنا جدول طلبات خام (Raw Orders) كما وصل من المتجر: ستة صفوف فيها طلب مكرر لأن المزامنة أعيدت، وطلب مسترد، وطلب قيد الانتظار. خط الأنابيب الصغير ثلاث خطوات: (1) حمّل الخام كما هو مع وقت التحميل، (2) أزل التكرار محتفظًا بأحدث نسخة لكل طلب، (3) احسب الإيراد من المكتمل فقط. لاحظ أننا لم نحذف الخام ولم نعدّله؛ التحويل قراءة منه لا كتابة فوقه، وهذا جوهر ELT في صورة صغيرة.",
            "شغّل المثال ذهنيًا أو بـPython: sqlite3 مكتبة مدمجة تحاكي مستودعًا صغيرًا على جهازك، وSQL هنا هو نفسه منطق ما ستكتبه لاحقًا في Snowflake أو BigQuery أو DuckDB مع فروق لهجات بسيطة. غيّر حالة الطلب الخامس إلى مكتمل وأعد التشغيل: سيصبح الإيراد 460 وعدد الطلبات 4؛ تجربة تغيير قيمة وملاحظة الأثر هي عادة التعلم في هذا الكورس كله.",
          ],
          en: [
            "Start with the easiest possible example before any paid tool. We have a raw orders table exactly as it arrived from the store: six rows containing a duplicated order because a sync reran, a refunded order, and a pending one. The miniature pipeline has three steps: (1) load raw as-is with load time, (2) deduplicate keeping the newest version per order, (3) compute revenue from completed orders only. Notice we never deleted or edited raw; transformation reads from it rather than writing over it — that is ELT in miniature.",
            "Run it mentally or with Python: sqlite3 is a built-in library simulating a small warehouse on your machine, and the SQL logic is the same you will later write in Snowflake, BigQuery, or DuckDB modulo dialect details. Change order 5's status to completed and rerun: revenue becomes 460 over 4 orders. Changing one value and observing the effect is this course's learning habit throughout.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- خط أنابيب صغير: خام -> إزالة تكرار -> إيراد (محاكاة sqlite3)\n-- الطلب 2 مكرر بسبب إعادة مزامنة؛ نحتفظ بأحدث _loaded_at\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY _loaded_at DESC) AS rn\n  FROM raw_orders\n)\nSELECT COUNT(*) AS orders, SUM(amount) AS revenue\nFROM deduped\nWHERE rn = 1 AND status = 'completed';",
          explanation: {
            ar: "سطرًا سطرًا: WITH تعرّف خطوة وسيطة اسمها deduped. ROW_NUMBER يرقّم نسخ كل طلب من الأحدث. الشرط rn=1 يبقي نسخة واحدة. status='completed' يستبعد المسترد والمنتظر. الناتج 3 طلبات وإيراد 400، وهو رقم تستطيع الدفاع عنه صفًا صفًا: 120+80+200.",
            en: "Line by line: WITH defines an intermediate step named deduped. ROW_NUMBER ranks each order's copies newest-first. rn=1 keeps one copy. status='completed' excludes refunded and pending. Result: 3 orders, revenue 400 — a number you can defend row by row: 120+80+200.",
          },
          expectedOutput: "orders | revenue\n3      | 400.0",
        },
      },
      {
        title: {
          ar: "الطبقات الخمس وأدواتها الحقيقية",
          en: "The five layers and their real tools",
        },
        paragraphs: {
          ar: [
            "كل طبقة سوق أدوات تنافسي، ومهمتك فهم الوظيفة لا حفظ الشعارات. الإدخال: Fivetran خدمة مُدارة بموصلات جاهزة كثيرة، وAirbyte مفتوح المصدر قابل للاستضافة الذاتية. المستودع: Snowflake وBigQuery سحابيان كبيران، وDuckDB محرك تحليلي خفيف يعمل داخل عملية واحدة ممتاز للتعلم والبيانات المتوسطة. التحويل: dbt هو المعيار الشائع. التنسيق: Airflow وDagster. الجودة: Great Expectations واختبارات dbt. العرض: Metabase وLooker. التفعيل العكسي: Census وHightouch. أسماء تتغير وأسعار وميزات تتغير أسرع؛ تحقق دائمًا من الوثائق الرسمية قبل أي قرار شراء، فهذا الدرس يعلّم المفاهيم الثابتة لا قوائم الأسعار.",
            "سؤال القرار الأهم في هذا الدرس: أين يحدث التحويل؟ قبل التحميل (ETL) أم بعده داخل المستودع (ELT)؟ الجدول التالي يعطيك معايير عملية. لاحظ أن كثيرًا من الفرق تمزج: إخفاء حقول حساسة قبل التحميل، وبقية التحويل داخل المستودع. النضج أن تبرر اختيارك لكل مصدر لا أن تتعصب لنمط.",
          ],
          en: [
            "Each layer is a competitive tool market; your job is understanding function, not memorizing logos. Ingestion: Fivetran is a managed service with many ready connectors; Airbyte is open source and self-hostable. Warehouse: Snowflake and BigQuery are large cloud systems; DuckDB is a lightweight analytical engine running in one process, excellent for learning and medium data. Transformation: dbt is the common standard. Orchestration: Airflow and Dagster. Quality: Great Expectations and dbt tests. BI: Metabase and Looker. Reverse ETL activation: Census and Hightouch. Names change, and prices and features change faster; always verify against official docs before any purchase decision — this course teaches durable concepts, not price lists.",
            "The key decision in this lesson: where does transformation happen — before load (ETL) or after, inside the warehouse (ELT)? The table gives practical criteria. Note many teams mix: mask sensitive fields before load, do the rest inside the warehouse. Maturity is justifying your choice per source, not fanaticism for one pattern.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: ELT أم ETL لمصدر جديد؟",
            en: "Decision table: ELT or ETL for a new source?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مصدر SaaS قياسي ومستودع سحابي",
                "ELT",
                "موصل جاهز يحمّل الخام، والتحويل SQL قابل لإعادة التشغيل",
              ],
              cellsEn: [
                "Standard SaaS source, cloud warehouse",
                "ELT",
                "Ready connector loads raw; SQL transform is rerunnable",
              ],
            },
            {
              cellsAr: [
                "حقول شديدة الحساسية لا يجب أن تصل الخام",
                "ETL جزئي: إخفاء قبل التحميل",
                "الامتثال يسبق الراحة؛ ما لا يدخل لا يتسرب",
              ],
              cellsEn: [
                "Highly sensitive fields must never land raw",
                "Partial ETL: mask pre-load",
                "Compliance before convenience; what never lands cannot leak",
              ],
            },
            {
              cellsAr: [
                "منطق تحويل يتغير أسبوعيًا",
                "ELT",
                "إعادة التحويل من الخام المحفوظ دون إعادة استخراج",
              ],
              cellsEn: [
                "Transform logic changes weekly",
                "ELT",
                "Re-transform from preserved raw without re-extracting",
              ],
            },
            {
              cellsAr: [
                "مصدر ضخم بلا تصفية وكلفة نقل عالية",
                "ETL: تصفية وتجميع عند المصدر",
                "لا تدفع نقل وتخزين ما سترميه فورًا",
              ],
              cellsEn: [
                "Huge source, costly transfer, no filtering",
                "ETL: filter/aggregate at source",
                "Do not pay to move and store what you will discard",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الخريطة إلى أول تشغيل كامل",
          en: "From map to a first full run",
        },
        paragraphs: {
          ar: [
            "الآن وسّع المثال: من الخام نفسه احسب إيراد كل عميل (قيمة العميل مدى الحياة، Customer Lifetime Value) مرتبًا تنازليًا. هذا مقياس سيغذّي لاحقًا لوحة BI وجماهير التفعيل العكسي، وسترى الرقم نفسه ينتقل عبر الطبقات دون أن يتغير تعريفه. التعريف الواحد الموثق للمقياس هو ما تسميه الفرق الناضجة مصدر الحقيقة الواحد (Single Source of Truth).",
            "لاحظ ترتيب التعلم في الكورس: وحدة أولى للإدخال والمستودع، وثانية للتحويل بـdbt والنمذجة والتنسيق، وثالثة للجودة والعرض والتفعيل والحوكمة ومشروع ختامي. كل درس يضيف طبقة فوق متجر «نور» نفسه حتى تملك منظومة كاملة تفهم كل وصلة فيها، لا جولة سياحية في شعارات الأدوات.",
          ],
          en: [
            "Now extend the example: from the same raw data compute each customer's lifetime value, sorted descending. This metric will later feed a BI dashboard and reverse-ETL audiences, and you will see the same number travel across layers without its definition changing. One documented metric definition is what mature teams call a single source of truth.",
            "Note the course order: unit one for ingestion and warehouse, unit two for dbt transformation, modelling, and orchestration, unit three for quality, BI, activation, governance, and a capstone. Each lesson adds a layer over the same Noor store until you own a complete stack whose every joint you understand — not a sightseeing tour of tool logos.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- قيمة العميل من الخام بعد إزالة التكرار (محاكاة sqlite3)\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY _loaded_at DESC) AS rn\n  FROM raw_orders\n)\nSELECT customer_id, COUNT(*) AS orders, SUM(amount) AS ltv\nFROM deduped\nWHERE rn = 1 AND status = 'completed'\nGROUP BY customer_id\nORDER BY ltv DESC;",
          explanation: {
            ar: "نفس خطوة إزالة التكرار، ثم تجميع حسب العميل. العميل 12 أول بقيمة 200 من طلب واحد، ثم 10 بقيمة 120، ثم 11 بقيمة 80. مجموع القيم 400 يطابق إيراد المثال الأول: فحص تطابق بسيط كهذا سيصبح اختبار جودة آليًا لاحقًا.",
            en: "Same dedup step, then group by customer. Customer 12 leads with 200 from one order, then 10 with 120, then 11 with 80. The values sum to 400, matching the first example's revenue: a simple reconciliation like this becomes an automated quality test later.",
          },
          expectedOutput:
            "customer_id | orders | ltv\n12          | 1      | 200.0\n10          | 1      | 120.0\n11          | 1      | 80.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: الخام لا يُمس",
            en: "Rule: raw is never touched",
          },
          body: {
            ar: "عامل جداول الخام كأرشيف قانوني: تُكتب مرة من أداة الإدخال وتُقرأ فقط. كل تنظيف في طبقات لاحقة، فتستطيع دائمًا إعادة البناء والتدقيق.",
            en: "Treat raw tables as a legal archive: written once by ingestion, read-only afterwards. All cleaning happens in later layers, so you can always rebuild and audit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء أدوات قبل رسم الخريطة",
          en: "Mistake: buying tools before mapping",
        },
        body: {
          ar: "فريق يشتري لوحات جميلة فوق بيانات لا يثق بها أحد، فتموت اللوحات. ارسم الطبقات والأسئلة أولًا ثم اختر أداة لكل طبقة.",
          en: "A team buys pretty dashboards over data nobody trusts, and the dashboards die. Map layers and questions first, then pick a tool per layer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل الخام يدويًا لإصلاح رقم",
          en: "Mistake: hand-editing raw to fix a number",
        },
        body: {
          ar: "إصلاح يدوي يختفي عند المزامنة التالية ويدمر قابلية التدقيق. أصلح منطق التحويل وأعد التشغيل من الخام.",
          en: "A manual fix vanishes at the next sync and destroys auditability. Fix transform logic and rerun from raw.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعريف الإيراد مختلفًا في كل لوحة",
          en: "Mistake: defining revenue differently per dashboard",
        },
        body: {
          ar: "ثلاث لوحات بثلاثة أرقام إيراد تقتل الثقة أسرع من أي عطل. تعريف واحد موثق ومختبَر يغذّي الجميع.",
          en: "Three dashboards with three revenue numbers kill trust faster than any outage. One documented, tested definition feeds everyone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم خريطة منظومة لشركة تعرفها",
          en: "Exercise: map a stack for a company you know",
        },
        prompt: {
          ar: "اختر شركة أو مشروعًا تعرفه وارسم طبقاته الخمس: مصادر، إدخال، مستودع، تحويل، عرض/تفعيل، مع أداة مقترحة لكل طبقة وسؤال عمل واحد تجيبه المنظومة.",
          en: "Pick a company or project you know and map its five layers: sources, ingestion, warehouse, transformation, BI/activation, with a proposed tool per layer and one business question the stack answers.",
        },
        requirements: {
          ar: [
            "خمس طبقات كاملة بأدوات حقيقية لا أسماء عامة.",
            "سؤال عمل محدد قابل للقياس برقم.",
          ],
          en: [
            "Five complete layers with real tools, not generic names.",
            "One specific, measurable business question.",
          ],
        },
        hint: {
          ar: "ابدأ من سؤال العمل وارجع عكسيًا إلى المصادر.",
          en: "Start from the business question and work backwards to sources.",
        },
        solution: {
          language: "bash",
          code: "cat > stack-map.txt <<'EOF'\nsources: store DB, ads API, payment gateway\ningestion: Airbyte (self-hosted) or Fivetran (managed)\nwarehouse: BigQuery or Snowflake; DuckDB for local dev\ntransform: dbt (SQL models + tests + docs)\nbi/activation: Metabase dashboards; Hightouch to CRM\nquestion: weekly revenue by acquisition channel?\nEOF\ncat stack-map.txt",
          explanation: {
            ar: "خريطة بهذا الشكل هي وثيقة قرار: كل أداة لها وظيفة وسؤال يبرر وجودها.",
            en: "A map like this is a decision document: every tool has a function and a question justifying it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرر ELT أم ETL لثلاثة مصادر",
          en: "Exercise: decide ELT or ETL for three sources",
        },
        prompt: {
          ar: "قرر وبرر: (1) بيانات إعلانات يومية، (2) سجلات دفع فيها أرقام بطاقات، (3) منطق تسعير يتغير أسبوعيًا.",
          en: "Decide and justify: (1) daily ads data, (2) payment logs containing card numbers, (3) pricing logic changing weekly.",
        },
        requirements: {
          ar: [
            "قرار لكل مصدر مع سبب من جدول الدرس.",
            "حالة واحدة على الأقل مختلطة (إخفاء ثم ELT).",
          ],
          en: [
            "A decision per source with a reason from the lesson table.",
            "At least one mixed case (mask, then ELT).",
          ],
        },
        hint: {
          ar: "اسأل: حساسية؟ تغير منطق؟ كلفة نقل؟",
          en: "Ask: sensitivity? logic churn? transfer cost?",
        },
        solution: {
          language: "bash",
          code: "cat > elt-decisions.txt <<'EOF'\nads daily        -> ELT: standard connector, raw preserved\npayment logs     -> mask card fields pre-load, then ELT\npricing logic    -> ELT: re-transform from raw weekly\nEOF\ncat elt-decisions.txt",
          explanation: {
            ar: "القرار لكل مصدر على حدة هو النضج؛ النمط الواحد للجميع كسل مقنّع.",
            en: "Per-source decisions are maturity; one pattern for everything is disguised laziness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنظومة الحديثة طبقات متخصصة: إدخال، مستودع، تحويل، عرض، تفعيل، يحرسها تنسيق وجودة.",
      "ELT يحمّل الخام أولًا ثم يحوّل داخل المستودع، فيحتفظ بالأصل وقابلية إعادة البناء.",
      "المستودع السحابي الرخيص الحوسبة هو ما جعل ELT ممكنًا واقتصاديًا.",
      "الخام لا يُمس؛ كل تنظيف في طبقات لاحقة موثقة ومختبَرة.",
      "الثقة والتتبع من الرقم إلى الصف الخام هما منتج المنظومة الحقيقي.",
    ],
    takeawaysEn: [
      "The modern stack is specialized layers: ingestion, warehouse, transform, BI, activation, guarded by orchestration and quality.",
      "ELT loads raw first, then transforms in-warehouse, preserving the original and rebuildability.",
      "Cheap cloud-warehouse compute is what made ELT possible and economical.",
      "Raw is never touched; all cleaning lives in documented, tested later layers.",
      "Trust and traceability from number to raw row are the stack's real product.",
    ],
    glossary: [
      {
        term: "منظومة البيانات الحديثة (Modern Data Stack)",
        definition: {
          ar: "أدوات سحابية متخصصة بطبقات متكاملة من المصدر إلى التفعيل.",
          en: "Specialized cloud tools in integrated layers from source to activation.",
        },
      },
      {
        term: "ELT",
        definition: {
          ar: "استخراج ثم تحميل الخام ثم تحويل داخل المستودع.",
          en: "Extract, load raw, then transform inside the warehouse.",
        },
      },
      {
        term: "ETL",
        definition: {
          ar: "استخراج ثم تحويل وسيط ثم تحميل الناتج.",
          en: "Extract, transform in the middle, then load the result.",
        },
      },
      {
        term: "خط الأنابيب (Pipeline)",
        definition: {
          ar: "سلسلة خطوات آلية تنقل البيانات وتحولها من مصدر إلى وجهة.",
          en: "An automated chain moving and transforming data from source to destination.",
        },
      },
      {
        term: "مهندس التحليلات (Analytics Engineer)",
        definition: {
          ar: "يبني تحويلات SQL بمعايير هندسة البرمجيات: اختبار وتوثيق ومراجعة.",
          en: "Builds SQL transformations to software standards: tests, docs, review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- إيراد متجر نور من الخام (محاكاة)\nSELECT COUNT(*) AS orders, SUM(amount) AS revenue\nFROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY _loaded_at DESC) rn FROM raw_orders)\nWHERE rn = 1 AND status = 'completed'; -- 3 | 400.0",
    quiz: [
      {
        questionAr:
          "لوحة تعرض إيرادًا لا تستطيع تتبعه إلى صفوف خام. ما المشكلة الجوهرية؟",
        questionEn:
          "A dashboard shows revenue you cannot trace to raw rows. The core problem?",
        optionsAr: [
          "انقطع التتبع فانهارت الثقة بالرقم",
          "اللوحة تحتاج ألوانًا أجمل ورسومًا متحركة أكثر لتبدو احترافية أمام الإدارة",
          "المستودع صغير ويحتاج ترقية فورية قبل أي سؤال آخر عن الأرقام",
          "المحلل يحتاج شاشة أكبر ليرى الأعمدة كلها دفعة واحدة بوضوح",
        ],
        optionsEn: [
          "Traceability broke, so trust in the number collapses",
          "The dashboard needs prettier colours and more animated charts to look professional to management",
          "The warehouse is small and needs an immediate upgrade before any other question about numbers",
          "The analyst needs a bigger monitor to see all columns at once clearly",
        ],
        answer: 0,
        explanationAr: "الثقة تأتي من تتبع الرقم إلى مصدره الخام ووقت تحميله.",
        explanationEn:
          "Trust comes from tracing a number to its raw source and load time.",
      },
      {
        questionAr: "لماذا أصبح ELT ممكنًا اقتصاديًا؟",
        questionEn: "Why did ELT become economically possible?",
        optionsAr: [
          "لأن SQL اختفت وحلّت محلها لغات أحدث في كل المستودعات الحديثة تقريبًا",
          "حوسبة المستودع السحابي رخيصة وقابلة للتوسع",
          "لأن المصادر توقفت عن تغيير مخططاتها نهائيًا منذ سنوات طويلة مضت",
          "لأن التخزين أصبح مجانيًا تمامًا في كل السحابات بلا استثناء يذكر",
        ],
        optionsEn: [
          "Because SQL disappeared and newer languages replaced it in nearly all modern warehouses",
          "Cloud warehouse compute became cheap and elastic",
          "Because sources permanently stopped changing their schemas many years ago",
          "Because storage became completely free in every cloud without exception",
        ],
        answer: 1,
        explanationAr:
          "فصل التخزين عن الحوسبة جعل التحويل داخل المستودع رخيصًا.",
        explanationEn:
          "Separating storage from compute made in-warehouse transformation cheap.",
      },
      {
        questionAr: "مصدر فيه أرقام بطاقات كاملة. القرار الصحيح؟",
        questionEn: "A source contains full card numbers. Correct decision?",
        optionsAr: [
          "تحميل كل شيء خامًا كما هو لأن الخام لا يُمس أبدًا مهما احتوى من أسرار",
          "حذف المصدر كليًا وعدم تحليل بيانات الدفع في أي لوحة مستقبلية",
          "إخفاء الحقول الحساسة قبل التحميل ثم ELT",
          "إرسال الملف بالبريد للمحللين ليتعاملوا معه يدويًا كل أسبوع بهدوء",
        ],
        optionsEn: [
          "Load everything raw as-is because raw is never touched whatever secrets it contains",
          "Delete the source entirely and never analyse payment data in any future dashboard",
          "Mask sensitive fields before load, then ELT",
          "Email the file to analysts to handle manually every week quietly",
        ],
        answer: 2,
        explanationAr: "الامتثال يسبق قاعدة الخام؛ ما لا يدخل لا يتسرب.",
        explanationEn:
          "Compliance precedes the raw rule; what never lands cannot leak.",
      },
      {
        questionAr: "اكتشفت خطأ منطق تحويل بعد شهر. ميزة ELT الحاسمة؟",
        questionEn:
          "You find a transform logic bug after a month. ELT's decisive advantage?",
        optionsAr: [
          "إعادة كتابة اللوحات كلها من الصفر بأداة عرض مختلفة تمامًا عن السابق",
          "طلب البيانات من العملاء مجددًا عبر استبيان طويل وممل للجميع",
          "تجاهل الخطأ لأن الأرقام القديمة أصبحت تاريخًا لا يهم أحدًا اليوم",
          "إعادة التحويل من الخام المحفوظ دون إعادة استخراج",
        ],
        optionsEn: [
          "Rewrite all dashboards from scratch in a completely different BI tool",
          "Ask customers for the data again through a long tedious survey",
          "Ignore the bug because old numbers are history nobody cares about",
          "Re-transform from preserved raw without re-extracting",
        ],
        answer: 3,
        explanationAr: "حفظ الأصل يجعل كل تحويل قابلًا للإعادة والتدقيق.",
        explanationEn:
          "Preserving the original makes every transform rerunnable and auditable.",
      },
    ],
  },
  {
    slug: "ingestion-connectors-fivetran-airbyte",
    titleAr:
      "الإدخال والموصلات (Ingestion & Connectors): Fivetran وAirbyte من الصفر",
    titleEn: "Ingestion and Connectors: Fivetran and Airbyte from Zero",
    summaryAr:
      "كيف تصل البيانات من متجر وإعلانات وبوابة دفع إلى المستودع دون كتابة كود نقل هش؟ تتعلم تشريح الموصل (Connector)، والمزامنة الكاملة مقابل التزايدية، وتقارن Fivetran المُدار بـAirbyte مفتوح المصدر بقرار عملي، مع فحص مخرجات مزامنة حرفيًا.",
    summaryEn:
      "How does data get from store, ads, and payment gateway into the warehouse without fragile hand-written transfer code? You learn connector anatomy, full versus incremental sync, and compare managed Fivetran with open-source Airbyte in a practical decision, inspecting literal sync output.",
    duration: "70 دقيقة",
    source: "https://docs.airbyte.com/",
    prerequisitesAr: [
      "درس خريطة المنظومة وELT مقابل ETL.",
      "فهم أساسي أن المصدر نظام خارجي له واجهة برمجة (API) أو قاعدة بيانات.",
    ],
    prerequisitesEn: [
      "The stack-map and ELT vs ETL lesson.",
      "Basic idea that a source is an external system with an API or database.",
    ],
    objectivesAr: [
      "تشريح موصل: مصدر ووجهة ومزامنة وجدول حالة.",
      "التمييز بين المزامنة الكاملة والتزايدية ومتى تنهار كل منهما.",
      "مقارنة Fivetran وAirbyte بمعايير كلفة وتشغيل وموصلات.",
      "قراءة سجل مزامنة وتشخيص فشل شائع من رسالته.",
      "تصميم إعداد إدخال لمتجر نور بثلاثة مصادر وترددات مناسبة.",
    ],
    objectivesEn: [
      "Dissect a connector: source, destination, sync, state.",
      "Distinguish full from incremental sync and when each breaks.",
      "Compare Fivetran and Airbyte on cost, operations, connectors.",
      "Read a sync log and diagnose a common failure from its message.",
      "Design ingestion for Noor with three sources and sane frequencies.",
    ],
    explanationAr: [
      "الإدخال (Ingestion) هو نقل البيانات من أنظمة المصدر — قاعدة متجر، واجهة إعلانات، بوابة دفع — إلى المستودع بجدول منتظم وموثوق. كتابة هذا النقل يدويًا تبدو سهلة أول أسبوع ثم تنهار أمام واقع الواجهات: حدود معدل (Rate Limits) ترفض طلباتك إن أسرعت، وترقيم صفحات (Pagination) يخفي بقية النتائج، وتجديد رموز وصول منتهية، وتغير مخطط (Schema Change) يضيف عمودًا فجأة، وإعادة محاولة دون تكرار الصفوف. الموصل (Connector) هو مكوّن جاهز يعرف كل هذه التفاصيل لمصدر بعينه: كيف يصادق، وكيف يقرأ تزايديًا، وكيف يتعامل مع الحذف والتعديل. مهمتك كمهندس تنتقل من كتابة كود نقل إلى اختيار موصلات وضبطها ومراقبتها — وهذا تحول مهني حقيقي: القيمة في النمذجة والثقة لا في إعادة اختراع قراءة واجهة إعلانات.",
      "أداتان تمثلان فلسفتين. Fivetran خدمة مُدارة (Managed SaaS): تربط حساباتك وتختار الجداول، وهي تشغّل وتراقب وتصلح الموصلات، مقابل اشتراك يعتمد عادة على حجم الصفوف النشطة شهريًا — تحقق من نموذج التسعير الحالي في وثائقهم قبل أي تقدير، فالأسعار والميزات تتغير. Airbyte مفتوح المصدر: تستضيفه بنفسك أو تستخدم سحابته، وموصلاته مفتوحة قابلة للتعديل والمساهمة، مقابل مسؤوليتك عن التشغيل والترقيات والمراقبة إن استضفته ذاتيًا. لا فائز مطلقًا: فريق صغير بلا مهندس بنية يميل للمُدار، وفريق بقيود إقامة بيانات أو موصلات غريبة يحتاج تعديلها يميل للمفتوح. القرار جدول في هذا الدرس بمعايير صريحة لا انطباعات.",
      "قلب الموصل هو المزامنة (Sync) وحالتها. المزامنة الكاملة (Full Refresh) تعيد قراءة الجدول كله كل مرة: بسيطة وصحيحة دائمًا لكنها مكلفة وبطيئة مع النمو. المزامنة التزايدية (Incremental Sync) تقرأ فقط ما تغير منذ آخر مرة اعتمادًا على مؤشر (Cursor) مثل عمود updated_at أو سجل تغييرات قاعدة البيانات، وتحفظ أين وصلت في حالة (State) تُستأنف منها. الخطر الخفي: صف يُعدَّل دون أن يتغير مؤشره يختفي عن التزايدية إلى الأبد، وحذف لا يظهر كصف جديد فيبقى شبحًا في المستودع ما لم يدعم الموصل التقاط الحذف. لذلك فرق ناضجة تجدول مزامنة كاملة دورية للمصالحة (Reconciliation) حتى مع التزايدية اليومية، وتفحص أعداد الصفوف بين المصدر والمستودع كاختبار قبول لا كرفاهية.",
    ],
    explanationEn: [
      "Ingestion moves data from source systems — store database, ads API, payment gateway — into the warehouse on a regular, reliable schedule. Hand-writing this transfer looks easy in week one, then collapses against API reality: rate limits reject you if you go too fast, pagination hides the rest of the results, access tokens expire and need refresh, schema changes suddenly add a column, and retries must not duplicate rows. A connector is a ready component that knows all these details for one specific source: how to authenticate, how to read incrementally, how to handle deletes and updates. Your job shifts from writing transfer code to choosing, configuring, and monitoring connectors — a real professional shift: value lies in modelling and trust, not reinventing how to read an ads API.",
      "Two tools represent two philosophies. Fivetran is a managed SaaS: you connect accounts and pick tables, and it runs, monitors, and repairs connectors, for a subscription usually based on monthly active rows — verify the current pricing model in their docs before any estimate, as prices and features change. Airbyte is open source: self-host it or use its cloud, with open connectors you can modify and contribute to, in exchange for owning operations, upgrades, and monitoring if self-hosted. No absolute winner: a small team with no infrastructure engineer leans managed; a team with data-residency constraints or odd connectors needing modification leans open. The decision is a table in this lesson with explicit criteria, not impressions.",
      "A connector's heart is the sync and its state. Full refresh rereads the whole table every time: simple and always correct, but costly and slow as data grows. Incremental sync reads only what changed since last time, using a cursor such as an updated_at column or the database change log, and stores where it reached in state to resume from. The hidden danger: a row updated without its cursor changing vanishes from incremental sync forever, and a delete never appears as a new row, leaving a ghost in the warehouse unless the connector captures deletes. Mature teams therefore schedule periodic full-refresh reconciliation even with daily incremental syncs, and check row counts between source and warehouse as an acceptance test, not a luxury.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — أول مزامنة لجدول طلبات",
          en: "From zero: an easy example first — a first sync of an orders table",
        },
        paragraphs: {
          ar: [
            "مثال سهل أولًا: موصل قاعدة بيانات متجر نور يزامن جدول الطلبات إلى المستودع كل ساعة. الإعداد المفاهيمي أربع قطع: مصدر (بيانات اتصال قراءة فقط)، وجهة (مستودعنا)، جداول مختارة (orders, customers, products)، وتردد (كل ساعة). أول مزامنة كاملة تحمل التاريخ كله؛ بعدها تزايدية بالمؤشر updated_at. السجل أدناه مخرجات موثقة الشكل من أدوات إدخال — الأرقام لمتجرنا الخيالي، والصيغة توضيحية لا حرفية من منتج بعينه.",
            "اقرأ السجل كمهندس: كم صفًا قُرئ وكُتب؟ هل حدثت إعادة محاولة؟ ما آخر مؤشر حُفظ؟ هذه الأسئلة الثلاثة تشخص معظم حوادث الإدخال. ولاحظ عمودي _loaded_at و_source اللذين تضيفهما أدوات كثيرة: بدونهما لا تعرف متى وصل الصف ولا من أين، فينكسر التتبع الذي وعدنا به في الدرس الأول.",
          ],
          en: [
            "Easy example first: a connector for Noor's store database syncs the orders table to the warehouse hourly. Conceptually four pieces: source (read-only connection), destination (our warehouse), selected tables (orders, customers, products), and frequency (hourly). The first sync is a full historical load; afterwards incremental by the updated_at cursor. The log below is documented-shape ingestion output — numbers are our fictional store's, format illustrative rather than literal from one product.",
            "Read the log like an engineer: how many rows read and written? Any retries? What cursor was last saved? Those three questions diagnose most ingestion incidents. Note the _loaded_at and _source columns many tools add: without them you cannot tell when a row arrived or from where, breaking the traceability promised in lesson one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجل مزامنة توضيحي الشكل (أرقام متجر نور الخيالي)\n# sync orders: mode=incremental cursor=updated_at\n# read=128 written=128 retries=1 (rate limit, waited 30s)\n# state saved: updated_at <= 2026-01-04T10:00:00Z\n# duration=42s status=success",
          explanation: {
            ar: "قرأ 128 صفًا متغيرًا وكتبها كلها، وأعاد محاولة واحدة بعد حد معدل فانتظر 30 ثانية — سلوك موصل ناضج لا فشل. الحالة المحفوظة تعني أن المزامنة التالية تبدأ بعد العاشرة صباحًا لا من الصفر.",
            en: "It read 128 changed rows and wrote them all, retrying once after a rate limit with a 30s wait — mature connector behaviour, not failure. Saved state means the next sync starts after 10:00, not from zero.",
          },
          expectedOutput:
            "sync orders: read=128 written=128 retries=1 status=success",
        },
      },
      {
        title: {
          ar: "Fivetran أم Airbyte؟ قرار بمعايير",
          en: "Fivetran or Airbyte? A criteria-based decision",
        },
        paragraphs: {
          ar: [
            "قارن بمعايير تشغيلية لا بشعارات. من يشغّل ويراقب ويصلح الموصل عند تغير واجهة المصدر ليلًا؟ أين تقيم البيانات قانونيًا؟ هل موصلاتك قياسية أم غريبة تحتاج تعديل كود؟ ما نموذج الكلفة مع نمو الصفوف؟ فريق من شخصين يبني أول منظومة يختلف قراره عن بنك بقيود إقامة صارمة، وكلاهما قد يكون صائبًا.",
            "تنبيه منهجي: أسعار وميزات أدوات SaaS تتغير باستمرار، وأي رقم تسمعه في كورس قد يقدُم. تعلم نموذج التسعير — على ماذا تُحاسَب: صفوف نشطة، حجم، مقاعد؟ — وتحقق من الصفحة الرسمية بتاريخ قرارك. هذا الدرس يذكر النماذج لا الأرقام عمدًا.",
          ],
          en: [
            "Compare on operational criteria, not logos. Who runs, monitors, and repairs the connector when a source API changes at night? Where must data legally reside? Are your connectors standard or odd ones needing code changes? What is the cost model as rows grow? A two-person team building its first stack decides differently from a bank with strict residency rules, and both can be right.",
            "A methodological warning: SaaS prices and features change constantly, and any number heard in a course may age. Learn the pricing model — what are you billed on: active rows, volume, seats? — and verify on the official page at decision time. This lesson names models, not numbers, deliberately.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار أداة الإدخال",
            en: "Decision table: Choosing an ingestion tool",
          },
          headers: {
            ar: [
              "المعيار",
              "يميل إلى Fivetran المُدار",
              "يميل إلى Airbyte المفتوح",
            ],
            en: [
              "Criterion",
              "Leans Fivetran (managed)",
              "Leans Airbyte (open)",
            ],
          },
          rows: [
            {
              cellsAr: [
                "فريق بلا مهندس بنية",
                "نعم: تشغيل ومراقبة وإصلاح عليهم",
                "لا: الاستضافة الذاتية مسؤوليتك",
              ],
              cellsEn: [
                "No infrastructure engineer",
                "Yes: they run, monitor, repair",
                "No: self-hosting is your burden",
              ],
            },
            {
              cellsAr: [
                "قيود إقامة بيانات صارمة",
                "حسب مناطق الخدمة المتاحة",
                "نعم: شغّله داخل حدودك",
              ],
              cellsEn: [
                "Strict data residency",
                "Depends on available regions",
                "Yes: run it inside your boundary",
              ],
            },
            {
              cellsAr: [
                "موصل غريب يحتاج تعديلًا",
                "محدود بما يوفرونه",
                "نعم: الكود مفتوح قابل للتعديل",
              ],
              cellsEn: [
                "Odd connector needing changes",
                "Limited to what they offer",
                "Yes: open code you can modify",
              ],
            },
            {
              cellsAr: [
                "كلفة متوقعة بلا مفاجآت تشغيل",
                "اشتراك واضح، راقب نمو الصفوف",
                "بنية أرخص ظاهريًا، كلفة وقت فريق",
              ],
              cellsEn: [
                "Predictable cost, no ops surprises",
                "Clear subscription; watch row growth",
                "Cheaper infra, but team-time cost",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فحص القبول بعد كل مزامنة",
          en: "Acceptance checks after every sync",
        },
        paragraphs: {
          ar: [
            "مزامنة ناجحة في السجل لا تعني بيانات صحيحة في المستودع. فحص قبول بسيط: قارن عدد صفوف الخام وحداثته بما تتوقعه. في مثالنا الخام ستة صفوف فيها مكرر واحد وأحدث تحميل 2026-01-04. الاستعلام أدناه — محاكاة sqlite3 على بيانات الدرس الأول — هو بذرة اختبارات الحداثة (Freshness) التي سنبنيها رسميًا مع dbt لاحقًا.",
            "عادة ذهبية: لكل مصدر اكتب عقد توقعات صغيرًا — كم صفًا تقريبًا يوميًا، ما أقصى تأخر مقبول، من المالك عند الفشل — وراجعه عند كل حادث. الإدخال بلا توقعات مكتوبة يفشل بصمت، والصمت في البيانات أخطر من الخطأ الصريح لأن اللوحات تستمر في عرض أرقام قديمة بثقة.",
          ],
          en: [
            "A successful sync log does not mean correct data in the warehouse. A simple acceptance check: compare raw row count and freshness against expectation. In our example raw has six rows including one duplicate, latest load 2026-01-04. The query below — sqlite3 simulation on lesson one's data — is the seed of freshness tests we will formalize with dbt later.",
            "A golden habit: for each source write a small expectation contract — roughly how many rows daily, maximum acceptable delay, who owns failures — and review it at every incident. Ingestion without written expectations fails silently, and silence in data is more dangerous than loud error because dashboards keep showing stale numbers confidently.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- فحص قبول الخام: عدد وحداثة وتكرار (محاكاة sqlite3)\nSELECT COUNT(*) AS raw_rows,\n       COUNT(DISTINCT order_id) AS distinct_orders,\n       MAX(_loaded_at) AS latest_load\nFROM raw_orders;",
          explanation: {
            ar: "ستة صفوف خام لخمسة طلبات مميزة تعني تكرارًا واحدًا معروفًا سيعالجه التحويل، وأحدث تحميل يخبرك بحداثة البيانات قبل أن تثق بأي لوحة فوقها.",
            en: "Six raw rows for five distinct orders means one known duplicate for transformation to handle, and latest load tells you data freshness before trusting any dashboard above it.",
          },
          expectedOutput:
            "raw_rows | distinct_orders | latest_load\n6        | 5               | 2026-01-04",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمان: حساب قراءة فقط",
            en: "Security: read-only accounts",
          },
          body: {
            ar: "امنح الموصل حساب مصدر بصلاحية قراءة فقط ومقيدًا بالجداول اللازمة. موصل مخترق بصلاحيات كتابة كارثة؛ بقراءة فقط ضرره محدود وقابل للاحتواء.",
            en: "Give the connector a read-only source account restricted to needed tables. A compromised connector with write access is a disaster; read-only limits and contains the damage.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزامنة كل جداول المصدر احتياطًا",
          en: "Mistake: syncing every source table just in case",
        },
        body: {
          ar: "تنقل بيانات حساسة لا تحتاجها وتدفع كلفتها وتوسع سطح الخطر. اختر جداول وأعمدة بسؤال عمل يبررها.",
          en: "You move sensitive data you do not need, pay for it, and widen the risk surface. Select tables and columns justified by a business question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤشر تزايدي لا يتغير عند التعديل",
          en: "Mistake: an incremental cursor that never changes on update",
        },
        body: {
          ar: "تعديلات تختفي بصمت إلى الأبد. تحقق أن updated_at يُحدَّث فعلًا أو استخدم التقاط تغييرات قاعدة البيانات.",
          en: "Updates vanish silently forever. Verify updated_at truly updates, or use database change capture.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لا مالك ولا تنبيه عند فشل المزامنة",
          en: "Mistake: no owner or alert on sync failure",
        },
        body: {
          ar: "لوحات تعرض أمس على أنه اليوم. تنبيه فشل ومالك مسمى لكل مصدر من اليوم الأول.",
          en: "Dashboards present yesterday as today. Failure alerts and a named owner per source from day one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم إدخال متجر نور",
          en: "Exercise: design Noor's ingestion",
        },
        prompt: {
          ar: "صمم إدخال ثلاثة مصادر: قاعدة متجر، إعلانات، بوابة دفع. لكل: جداول، تردد، نمط مزامنة، مالك فشل.",
          en: "Design ingestion for three sources: store DB, ads, payment gateway. For each: tables, frequency, sync mode, failure owner.",
        },
        requirements: {
          ar: [
            "تردد مبرر بحاجة القرار لا بأسرع ممكن.",
            "حساب قراءة فقط مذكور صراحة.",
          ],
          en: [
            "Frequency justified by decision need, not fastest possible.",
            "Read-only account stated explicitly.",
          ],
        },
        hint: {
          ar: "الإعلانات يومية غالبًا؛ الطلبات أسرع إن غذّت قرارات يومية.",
          en: "Ads are usually daily; orders faster if they feed daily decisions.",
        },
        solution: {
          language: "bash",
          code: "cat > ingestion-plan.txt <<'EOF'\nstore DB  orders/customers/products  hourly incremental (updated_at)  owner: data-eng\nads API   campaigns/daily_spend      daily full refresh              owner: marketing-ops\npayments  charges/refunds            hourly incremental, masked      owner: data-eng\nall sources: read-only accounts, failure alerts on\nEOF\ncat ingestion-plan.txt",
          explanation: {
            ar: "خطة بهذا الشكل قابلة للتنفيذ والمراجعة والمساءلة عند أول فشل.",
            en: "A plan like this is executable, reviewable, and accountable at the first failure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص سجل مزامنة فاشلة",
          en: "Exercise: diagnose a failed sync log",
        },
        prompt: {
          ar: "سجل يقول: read=0 written=0 error=401 unauthorized منذ أمس، واللوحات تعرض أرقامًا قديمة بلا تنبيه. شخّص وأصلح وامنع التكرار.",
          en: "A log says read=0 written=0 error=401 unauthorized since yesterday, dashboards showing stale numbers with no alert. Diagnose, fix, prevent recurrence.",
        },
        requirements: {
          ar: [
            "سبب جذري محدد لا تخمين عام.",
            "إجراء منع: تنبيه وحداثة مرئية في اللوحة.",
          ],
          en: [
            "A specific root cause, not a vague guess.",
            "Prevention: alerting plus visible freshness on the dashboard.",
          ],
        },
        hint: {
          ar: "401 تعني مصادقة: رمز منتهٍ أو صلاحية سُحبت.",
          en: "401 means authentication: expired token or revoked permission.",
        },
        solution: {
          language: "bash",
          code: "cat > incident.txt <<'EOF'\ncause: API token expired; connector unauthenticated since yesterday\nfix: rotate token, rerun sync, verify row counts vs source\nprevent: failure alert to owner + freshness badge on dashboard\nEOF\ncat incident.txt",
          explanation: {
            ar: "التشخيص الجيد يربط الرسالة بالسبب والإصلاح والمنع في وثيقة واحدة.",
            en: "Good diagnosis links message, cause, fix, and prevention in one document.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الموصل يعرف تفاصيل واجهة المصدر: مصادقة وحدود معدل وترقيم وإعادة محاولة.",
      "Fivetran مُدار يريحك تشغيليًا؛ Airbyte مفتوح يمنحك تحكمًا بكلفة تشغيل.",
      "المزامنة التزايدية سريعة لكنها تعتمد على مؤشر صادق والتقاط حذف.",
      "فحص قبول بعد المزامنة: أعداد وحداثة وتكرار قبل الثقة.",
      "حساب قراءة فقط وتنبيه فشل ومالك مسمى لكل مصدر.",
    ],
    takeawaysEn: [
      "A connector knows source-API details: auth, rate limits, pagination, retries.",
      "Fivetran managed relieves operations; Airbyte open gives control at ops cost.",
      "Incremental sync is fast but depends on an honest cursor and delete capture.",
      "Acceptance checks after sync: counts, freshness, duplicates before trust.",
      "Read-only account, failure alert, and named owner per source.",
    ],
    glossary: [
      {
        term: "الإدخال (Ingestion)",
        definition: {
          ar: "نقل البيانات من المصادر إلى المستودع بجدول موثوق.",
          en: "Moving data from sources into the warehouse on a reliable schedule.",
        },
      },
      {
        term: "الموصل (Connector)",
        definition: {
          ar: "مكوّن جاهز يعرف مصادقة مصدر وقراءته التزايدية.",
          en: "A ready component knowing a source's auth and incremental reads.",
        },
      },
      {
        term: "المؤشر (Cursor)",
        definition: {
          ar: "عمود أو موضع يحدد ما تغير منذ آخر مزامنة.",
          en: "A column or position marking what changed since last sync.",
        },
      },
      {
        term: "المزامنة الكاملة (Full Refresh)",
        definition: {
          ar: "إعادة قراءة الجدول كله في كل مزامنة.",
          en: "Rereading the whole table on every sync.",
        },
      },
      {
        term: "حد المعدل (Rate Limit)",
        definition: {
          ar: "سقف طلبات الواجهة في زمن معين يفرضه المصدر.",
          en: "A source-imposed cap on API requests per time window.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مزامنة طلبات متجر نور (توضيحي)\n# mode=incremental cursor=updated_at read=128 written=128 status=success",
    quiz: [
      {
        questionAr:
          "مزامنة تزايدية تعمل لكن تعديلات قديمة لا تظهر أبدًا. السبب الأرجح؟",
        questionEn:
          "Incremental sync runs but old updates never appear. Likeliest cause?",
        optionsAr: [
          "المؤشر لا يتغير عند تعديل الصف",
          "المستودع ممتلئ تمامًا ولا يقبل أي صف جديد منذ أسابيع طويلة",
          "اللوحة تعرض لونًا خاطئًا في الرسم البياني الرئيسي للصفحة",
          "المحلل لم يحدّث متصفحه منذ بداية الأسبوع الحالي كله",
        ],
        optionsEn: [
          "The cursor does not change when rows update",
          "The warehouse is completely full and accepts no new rows for weeks",
          "The dashboard shows a wrong colour in its main chart",
          "The analyst has not refreshed their browser all week",
        ],
        answer: 0,
        explanationAr:
          "التزايدية ترى فقط ما تجاوز المؤشر؛ مؤشر جامد يعني تعديلات خفية.",
        explanationEn:
          "Incremental sees only what passed the cursor; a frozen cursor hides updates.",
      },
      {
        questionAr: "فريق شخصين بلا مهندس بنية يبني أول منظومة. الميل الطبيعي؟",
        questionEn:
          "A two-person team with no infra engineer builds its first stack. Natural lean?",
        optionsAr: [
          "استضافة ذاتية معقدة بمراقبة يدوية على مدار الساعة طوال الأسبوع",
          "أداة إدخال مُدارة كـFivetran",
          "كتابة موصلات يدوية لكل واجهة من الصفر دون أي مكتبات جاهزة",
          "تأجيل الإدخال سنة كاملة حتى يكتمل الفريق تمامًا بلا نقص",
        ],
        optionsEn: [
          "Complex self-hosting with manual round-the-clock monitoring all week",
          "A managed ingestion tool like Fivetran",
          "Hand-writing connectors for every API from scratch with no libraries",
          "Postponing ingestion a full year until the team is complete",
        ],
        answer: 1,
        explanationAr: "التشغيل عبء حقيقي؛ المُدار يشتري وقت الفريق الصغير.",
        explanationEn:
          "Operations are a real burden; managed buys a small team's time.",
      },
      {
        questionAr: "سجل مزامنة ناجح لكن اللوحة قديمة. أول فحص؟",
        questionEn: "Sync log succeeds but dashboard is stale. First check?",
        optionsAr: [
          "تغيير ألوان اللوحة وإعادة نشرها فورًا دون فحص البيانات نفسها",
          "ترقية المستودع إلى خطة أعلى قبل النظر في أي سجل مزامنة",
          "حداثة الخام وأعداد الصفوف مقابل التوقع",
          "سؤال العملاء إن كانوا لاحظوا شيئًا غريبًا في أرقامهم اليوم",
        ],
        optionsEn: [
          "Recolour the dashboard and republish without checking the data",
          "Upgrade the warehouse plan before looking at any sync log",
          "Raw freshness and row counts versus expectation",
          "Ask customers whether they noticed anything odd in today's numbers",
        ],
        answer: 2,
        explanationAr:
          "نجاح السجل لا يضمن صحة البيانات؛ فحص القبول يفصل بينهما.",
        explanationEn:
          "Log success does not guarantee data correctness; acceptance checks separate them.",
      },
      {
        questionAr: "لماذا حساب مصدر بقراءة فقط للموصل؟",
        questionEn: "Why a read-only source account for the connector?",
        optionsAr: [
          "لأن القراءة فقط أسرع دائمًا بضعفين في كل قواعد البيانات المعروفة",
          "لأن أدوات الإدخال ترفض أي حساب آخر رفضًا تقنيًا مطلقًا دائمًا",
          "لتقليل عدد الجداول الظاهرة في واجهة الإعداد فقط لا غير ذلك",
          "احتواء الضرر إن اختُرق الموصل أو أخطأ",
        ],
        optionsEn: [
          "Because read-only is always twice as fast in every known database",
          "Because ingestion tools technically reject any other account always",
          "Only to reduce tables shown in the setup interface, nothing else",
          "Contain damage if the connector is compromised or errs",
        ],
        answer: 3,
        explanationAr: "أقل صلاحية ممكنة مبدأ أمني أساسي في كل طبقة.",
        explanationEn:
          "Least privilege is a core security principle in every layer.",
      },
    ],
  },
];
