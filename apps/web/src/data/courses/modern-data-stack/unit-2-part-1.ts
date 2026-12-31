import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "dbt-from-zero-sources-models-refs",
    titleAr: "dbt من الصفر: المصادر والنماذج والمراجع (Sources, Models & Refs)",
    titleEn: "dbt from Zero: Sources, Models, and Refs",
    summaryAr:
      "ما dbt ولماذا غيّر مهنة مهندس التحليلات؟ من الصفر: مشروع dbt، تعريف مصدر (Source)، كتابة نموذج (Model) بـSQL، وربط النماذج بمرجع ref لبناء رسم اعتماديات (DAG) يُبنى بترتيب صحيح تلقائيًا، مع مخرجات تشغيل موثقة الشكل.",
    summaryEn:
      "What is dbt and why did it change the analytics-engineering profession? From zero: a dbt project, defining a source, writing a SQL model, and linking models with ref to build a dependency graph (DAG) built in correct order automatically, with documented-shape run output.",
    duration: "80 دقيقة",
    source: "https://docs.getdbt.com/docs/build/projects",
    prerequisitesAr: [
      "وحدة أولى كاملة: خام موثوق في مستودع وعقود وفحوص قبول.",
      "SQL أساسي: SELECT وWHERE وGROUP BY.",
    ],
    prerequisitesEn: [
      "Complete unit one: trusted raw in a warehouse, contracts, acceptance checks.",
      "Basic SQL: SELECT, WHERE, GROUP BY.",
    ],
    objectivesAr: [
      "شرح ما يفعله dbt وما لا يفعله في المنظومة.",
      "تعريف مصدر بحداثة ومالك في YAML.",
      "كتابة نموذج SQL وتجسيده جدولًا أو عرضًا بقرار.",
      "ربط نماذج بـref وبناء DAG وترتيب بناء صحيح.",
      "قراءة مخرجات dbt run وتشخيص فشل نموذج.",
    ],
    objectivesEn: [
      "Explain what dbt does and does not do in the stack.",
      "Define a source with freshness and owner in YAML.",
      "Write a SQL model and materialize it as table or view by decision.",
      "Link models with ref, building a DAG and correct build order.",
      "Read dbt run output and diagnose a model failure.",
    ],
    explanationAr: [
      "dbt أداة تحويل (Transformation) داخل المستودع: تكتب نماذج (Models) كل منها استعلام SELECT واحد، فيحوّلها dbt إلى جداول أو عروض (Views) في المستودع بترتيب اعتمادياتها، مع اختبارات وتوثيق ونسب تلقائي. ما لا يفعله dbt مهم بقدر ما يفعله: لا يستخرج من المصادر (ذلك الإدخال)، ولا يخزن بيانات بنفسه (ذلك المستودع)، ولا يعرض لوحات (ذلك BI). موقعه الدقيق في خريطة الدرس الأول هو طبقة التحويل، وعبقريته أنه جلب ممارسات هندسة البرمجيات — إدارة إصدارات Git، مراجعة كود، اختبارات آلية، توثيق بجانب الكود — إلى عالم SQL التحليلي الذي كان ملفات استعلامات متناثرة بلا مالك. من هنا وُلد دور مهندس التحليلات.",
      "مفاهيم البداية ثلاثة. المصدر (Source) تعريف YAML لجدول خام وصله الإدخال: اسمه ومخططه ومالكه وحداثته المتوقعة، فيعرف dbt أصل بياناتك ويختبر تأخرها. النموذج (Model) ملف SQL باسم يصف ناتجه مثل stg_orders أو fct_orders، يحتوي SELECT فقط؛ dbt يلفّه بأمر إنشاء جدول أو عرض حسب التجسيد (Materialization) الذي تختاره. المرجع (Ref) دالة داخل SQL تشير لنموذج آخر بدل كتابة اسم جدوله يدويًا، وبها يبني dbt رسم الاعتماديات الموجه بلا دورات (DAG: Directed Acyclic Graph) فيعرف أن التنظيف قبل التجميع قبل المقياس، ويبني بالترتيب ويعيد بناء المتأثر فقط عند التغيير.",
      "تجسيد النموذج قرار كلفة وحداثة: العرض (View) لا يخزن بيانات ويحسب عند كل قراءة — رخيص تخزينًا بطيء قراءةً ومناسب لطبقات خفيفة؛ الجدول (Table) يخزن الناتج فيقرأ سريعًا ويُبنى دوريًا — مناسب لنماذج تقرأها لوحات كثيرة. ابدأ بالعروض للتنظيف والجداول للمقاييس النهائية غالبًا، وقس قبل أن تعقد. وتذكر أن dbt يشغّل SQL داخل مستودعك بصلاحيات حسابك؛ أمان النماذج أمان SQL نفسه، ومراجعة الكود قبل الدمج هي بوابتك، وسنبني عليها في درس Git وCI لاحقًا.",
    ],
    explanationEn: [
      "dbt is a transformation tool inside the warehouse: you write models, each one SELECT query, and dbt turns them into tables or views in dependency order, with tests, documentation, and automatic lineage. What dbt does not do matters as much: it does not extract from sources (ingestion does), does not store data itself (the warehouse does), does not render dashboards (BI does). Its exact place on lesson one's map is the transformation layer, and its genius was bringing software-engineering practices — Git version control, code review, automated tests, docs beside code — to analytical SQL that had been scattered query files with no owner. Hence the analytics-engineer role was born.",
      "Three starting concepts. A source is a YAML definition of a raw table ingestion delivered: name, schema, owner, expected freshness, so dbt knows your data's origin and tests its delay. A model is a SQL file named for its output, like stg_orders or fct_orders, containing only a SELECT; dbt wraps it in a create-table or create-view command per the materialization you choose. Ref is a function inside SQL pointing to another model instead of hand-writing its table name; from refs dbt builds the directed acyclic graph (DAG) of dependencies, knowing cleaning precedes aggregation precedes metric, building in order and rebuilding only what a change affects.",
      "Materialization is a cost/freshness decision: a view stores nothing and computes at each read — cheap storage, slower reads, fit for light layers; a table stores output for fast reads, rebuilt periodically — fit for models many dashboards read. Start with views for staging and tables for final metrics, generally, and measure before complicating. Remember dbt runs SQL inside your warehouse with your account's permissions; model security is SQL security, and code review before merge is your gate — built upon in the later Git/CI lesson.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — أول نموذج تنظيف طلبات",
          en: "From zero: an easy example first — a first orders staging model",
        },
        paragraphs: {
          ar: [
            "مثال سهل أولًا: نموذج تنظيف (Staging Model) اسمه stg_orders يقرأ مصدر raw_orders، يزيل التكرار محتفظًا بأحدث نسخة، ويعيد تسمية الأعمدة بأسماء نظيفة موحدة. لاحظ أن الملف SELECT فقط؛ dbt يضيف أمر الإنشاء. والدالة source تخبر dbt أن هذا جدول خام خارجي بمالك وحداثة معرفين في YAML.",
            "تجهيز: dbt يعمل محليًا بسطر أوامر أو سحابيًا بخدمة مُدارة؛ للتعلم يكفي فهم الملفات وتشغيل SQL المكافئ في محاكاتنا. أسماء النماذج اتفاقية فرق شائعة: stg_ للتنظيف، int_ للوسيط، fct_ لجداول حقائق، dim_ لأبعاد — سنفصلها في درس النمذجة. الاسم الجيد وثيقة بحد ذاته.",
          ],
          en: [
            "Easy example first: a staging model named stg_orders reading the raw_orders source, deduplicating to the newest copy, and renaming columns to clean unified names. The file is only a SELECT; dbt adds the create command. The source function tells dbt this is an external raw table with owner and freshness defined in YAML.",
            "Setup: dbt runs locally via command line or as a managed cloud service; for learning, understanding files and running equivalent SQL in our simulation suffices. Model names follow a common team convention: stg_ staging, int_ intermediate, fct_ facts, dim_ dimensions — detailed in the modelling lesson. A good name is documentation itself.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- نموذج stg_orders: تنظيف خام الطلبات (dbt)\nwith source as (\n    select * from {{ source('store', 'raw_orders') }}\n),\ndeduped as (\n    select *, row_number() over (\n        partition by order_id order by _loaded_at desc) as rn\n    from source\n)\nselect order_id, customer_id, status, amount, ordered_at\nfrom deduped where rn = 1",
          explanation: {
            ar: "المصدر يُقرأ بـsource، والتكرار يُزال بالمفتاح وأحدث تحميل، والناتج خمسة طلبات نظيفة بأعمدة مسماة. هذا النموذج عقد عزل: بقية النماذج تقرأ stg_orders لا الخام مباشرة.",
            en: "Source read via source, duplication removed by key and latest load, output five clean orders with named columns. This model is an isolation contract: downstream models read stg_orders, never raw directly.",
          },
          expectedOutput: "stg_orders: 5 rows (deduped from 6 raw)",
        },
      },
      {
        title: {
          ar: "المراجع ورسم الاعتماديات DAG",
          en: "Refs and the dependency DAG",
        },
        paragraphs: {
          ar: [
            "نموذج ثانٍ fct_orders يقرأ stg_orders بـref ويصفّي المكتمل ويحسب إيرادًا لكل طلب، ونموذج ثالث يجمع الإيراد اليومي منه. كل ref سهم اعتماد في الرسم: خام ثم تنظيف ثم حقائق ثم مقياس. عند تغيير منطق التنظيف يعرف dbt أن يعيد بناء ما بعده فقط، وعند فشل نموذج يعرف ما تعطل تبعًا له. كتابة أسماء جداول يدويًا بدل ref تكسر الرسم وتعيدك لعالم الاستعلامات المتناثرة.",
            "مخرجات dbt run موثقة الشكل أدناه بأرقام مثالنا: نماذج تُبنى بترتيب الاعتماد، كل بنجاح وعدد صفوف وزمن. قراءة هذه المخرجات مهارة يومية: أي نموذج فشل؟ ما رسالته؟ ما الذي لم يُبنَ تبعًا له؟ لا تتجاهل تحذيراتها بحجة أن التشغيل نجح إجمالًا.",
          ],
          en: [
            "A second model fct_orders reads stg_orders via ref, filters completed, and computes per-order revenue; a third aggregates daily revenue from it. Each ref is a dependency arrow: raw, staging, facts, metric. When staging logic changes dbt knows to rebuild only downstream; when a model fails it knows what is blocked. Hand-writing table names instead of ref breaks the graph and returns you to scattered queries.",
            "Documented-shape dbt run output below with our example's numbers: models built in dependency order, each with success, row count, and time. Reading this output is a daily skill: which model failed? Its message? What was skipped downstream? Never ignore its warnings because the run broadly succeeded.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: قرارات dbt الأولى",
            en: "Decision table: First dbt decisions",
          },
          headers: {
            ar: ["القرار", "الخيار الشائع", "المبرر"],
            en: ["Decision", "Common choice", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "تجسيد التنظيف",
                "عرض View",
                "خفيف، يحسب عند القراءة، بلا تخزين مكرر",
              ],
              cellsEn: [
                "Staging materialization",
                "View",
                "Light, computes on read, no duplicate storage",
              ],
            },
            {
              cellsAr: [
                "تجسيد مقياس نهائي تقرأه لوحات",
                "جدول Table",
                "قراءة سريعة متكررة تبرر التخزين",
              ],
              cellsEn: [
                "Final metric read by dashboards",
                "Table",
                "Fast repeated reads justify storage",
              ],
            },
            {
              cellsAr: [
                "الإشارة لنموذج آخر",
                "ref دائمًا",
                "يبني DAG ويعيد بناء المتأثر فقط",
              ],
              cellsEn: [
                "Referencing another model",
                "Always ref",
                "Builds DAG, rebuilds only affected",
              ],
            },
            {
              cellsAr: [
                "قراءة خام مباشرة في مقياس",
                "ممنوع؛ عبر staging",
                "عزل تغييرات المصدر في طبقة واحدة",
              ],
              cellsEn: [
                "Reading raw directly in a metric",
                "Forbidden; via staging",
                "Isolate source changes in one layer",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تشغيل وبناء بترتيب الاعتماد",
          en: "Running and building in dependency order",
        },
        paragraphs: {
          ar: [
            "أمر dbt run يبني النماذج، وdbt test يشغّل اختباراتها، وdbt build يجمعهما بترتيب الاعتماد فيختبر كل نموذج بعد بنائه قبل بناء ما يعتمد عليه — فلا يبني مقياسًا فوق تنظيف فاشل الاختبار. هذا الترتيب هو الفرق بين خط يفشل مبكرًا بصوت عالٍ وخط ينشر أرقامًا مكسورة بثقة. سنفصل الاختبارات في الدرس التالي؛ هنا ازرع عادة build لا run وحده.",
            "استعلام المقياس النهائي على نموذجنا يعطي إيراد 400 المعروف، لكن الآن برقم له نسب كامل: مصدر معرّف، تنظيف موثق، حقائق، مقياس. الرقم نفسه لم يتغير؛ ما تغير هو قدرتك على الدفاع عنه وإعادة بنائه واختباره. هذه هي قيمة dbt الحقيقية لا اختصار كتابة SQL.",
          ],
          en: [
            "dbt run builds models, dbt test runs their tests, and dbt build combines both in dependency order, testing each model after building it before building dependents — never building a metric over test-failing staging. This ordering is the difference between failing early loudly and publishing broken numbers confidently. Tests get the next lesson; here plant the build habit, not run alone.",
            "The final metric query over our model gives the known revenue 400, but now with full lineage: defined source, documented staging, facts, metric. The number did not change; your ability to defend, rebuild, and test it did. That is dbt's real value, not SQL-writing shortcuts.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مخرجات dbt build موثقة الشكل (أرقام مثال نور)\n# 1 of 3 OK created view stg_orders ...... [5 rows]\n# 2 of 3 OK created table fct_orders ..... [3 rows]\n# 3 of 3 OK created table revenue_daily .. [2 rows]\n# Done. PASS=3 WARN=0 ERROR=0",
          explanation: {
            ar: "ثلاثة نماذج بترتيب الاعتماد: تنظيف خمسة صفوف، حقائق ثلاثة مكتملة، إيراد يومي صفان. أي فشل كان سيوقف ما يعتمد عليه بدل نشر رقم مكسور.",
            en: "Three models in dependency order: staging five rows, facts three completed, daily revenue two rows. Any failure would stop dependents instead of publishing a broken number.",
          },
          expectedOutput: "Done. PASS=3 WARN=0 ERROR=0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: لا خام إلا عبر مصدر وتنظيف",
            en: "Rule: raw only via source and staging",
          },
          body: {
            ar: "كل نموذج أعمال يقرأ staging بـref، وstaging وحده يقرأ المصدر. تغيير اسم في المصدر يُصلح في مكان واحد لا في كل النماذج.",
            en: "Every business model reads staging via ref; staging alone reads the source. A source rename is fixed in one place, not every model.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء جداول يدوية بدل ref",
          en: "Mistake: hand-written table names instead of ref",
        },
        body: {
          ar: "رسم اعتماديات مكسور وبناء بترتيب خاطئ أو ناقص. ref دائمًا بين النماذج.",
          en: "Broken dependency graph, wrong or incomplete build order. Always ref between models.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق أعمال داخل staging",
          en: "Mistake: business logic inside staging",
        },
        body: {
          ar: "التنظيف يعزل ويعيد تسمية فقط؛ منطق الإيراد في نماذج حقائق ومقاييس موثقة.",
          en: "Staging isolates and renames only; revenue logic lives in documented fact/metric models.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: dbt run دون اختبارات",
          en: "Mistake: dbt run without tests",
        },
        body: {
          ar: "بناء ناجح فوق بيانات مكسورة. build يختبر كل نموذج قبل ما يعتمد عليه.",
          en: "Successful build over broken data. build tests each model before dependents.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عرّف مصدرًا ونموذج تنظيف",
          en: "Exercise: define a source and staging model",
        },
        prompt: {
          ar: "عرّف مصدر raw_customers بمالك وحداثة، واكتب stg_customers يعيد تسمية الأعمدة ويزيل تكرار العميل بأحدث تحديث.",
          en: "Define raw_customers source with owner/freshness, write stg_customers renaming columns and deduping customers by latest update.",
        },
        requirements: {
          ar: [
            "YAML مصدر بمالك وحداثة صريحين.",
            "SQL نموذج SELECT فقط بمفتاح إزالة تكرار.",
          ],
          en: [
            "Source YAML with explicit owner and freshness.",
            "Model SQL as SELECT only with dedup key.",
          ],
        },
        hint: {
          ar: "انسخ نمط stg_orders وبدّل المفتاح والجدول.",
          en: "Copy the stg_orders pattern, swap key and table.",
        },
        solution: {
          language: "yaml",
          code: "# مصدر عملاء ونموذج تنظيفهم (تمرين محلول)\nsources:\n  - name: store\n    tables:\n      - name: raw_customers\n        config:\n          meta: {owner: store-platform-team}\n        freshness: {warn_after: {count: 2, period: hour}}\n# stg_customers.sql: select customer_id, email, city\n# from deduped by customer_id, latest updated_at",
          explanation: {
            ar: "مصدر موثق ونموذج عزل يجعلان العملاء جاهزين لربط آمن لاحقًا.",
            en: "A documented source and isolation model make customers ready for safe joining later.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ارسم DAG لثلاثة نماذج",
          en: "Exercise: draw a three-model DAG",
        },
        prompt: {
          ar: "ارسم اعتماديات: stg_orders ثم fct_orders ثم revenue_daily وcustomer_ltv، واذكر ما يعاد بناؤه عند تغيير stg_orders.",
          en: "Draw dependencies: stg_orders, then fct_orders, then revenue_daily and customer_ltv; state what rebuilds when stg_orders changes.",
        },
        requirements: {
          ar: ["أسهم اعتماد صحيحة الاتجاه.", "إعادة بناء المتأثر فقط مذكورة."],
          en: [
            "Dependency arrows in correct direction.",
            "Rebuilding only affected models stated.",
          ],
        },
        hint: {
          ar: "كل ref سهم من المعتمد عليه إلى المعتمد.",
          en: "Each ref is an arrow from dependency to dependent.",
        },
        solution: {
          language: "bash",
          code: "cat > dag.txt <<'EOF'\nraw_orders(source) -> stg_orders -> fct_orders -> revenue_daily\n                                            \\-> customer_ltv\nchange stg_orders: rebuild fct_orders + both metrics\nEOF\ncat dag.txt",
          explanation: {
            ar: "رسم صغير كهذا يتنبأ بأثر أي تغيير قبل تنفيذه.",
            en: "A small graph like this predicts any change's impact before executing it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "dbt يحوّل داخل المستودع بنماذج SELECT واختبارات وتوثيق ونسب.",
      "المصدر يعرّف الخام بمالك وحداثة، والنموذج SELECT واحد مسمى.",
      "ref يبني DAG فيبني dbt بالترتيب ويعيد بناء المتأثر فقط.",
      "عرض للتنظيف الخفيف وجدول للمقاييس كثيرة القراءة غالبًا.",
      "dbt build يختبر كل نموذج قبل بناء ما يعتمد عليه.",
    ],
    takeawaysEn: [
      "dbt transforms in-warehouse with SELECT models, tests, docs, lineage.",
      "Source defines raw with owner/freshness; a model is one named SELECT.",
      "ref builds the DAG so dbt builds in order and rebuilds only affected.",
      "Views for light staging, tables for frequently read metrics, generally.",
      "dbt build tests each model before building its dependents.",
    ],
    glossary: [
      {
        term: "النموذج (Model)",
        definition: {
          ar: "ملف SQL بـSELECT واحد يحوّله dbt جدولًا أو عرضًا.",
          en: "A SQL file with one SELECT dbt turns into a table or view.",
        },
      },
      {
        term: "المصدر (Source)",
        definition: {
          ar: "تعريف YAML لجدول خام بمالك وحداثة متوقعة.",
          en: "YAML definition of a raw table with owner and expected freshness.",
        },
      },
      {
        term: "المرجع (Ref)",
        definition: {
          ar: "دالة تشير لنموذج آخر وتبني رسم الاعتماديات.",
          en: "A function referencing another model, building the dependency graph.",
        },
      },
      {
        term: "رسم الاعتماديات (DAG)",
        definition: {
          ar: "خريطة موجهة بلا دورات لترتيب بناء النماذج.",
          en: "A directed acyclic map of model build order.",
        },
      },
      {
        term: "التجسيد (Materialization)",
        definition: {
          ar: "كيف يُخزن ناتج النموذج: عرض أو جدول أو تزايدي.",
          en: "How model output is stored: view, table, or incremental.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- stg_orders من مصدر خام، ثم fct عبر ref\nselect * from {{ ref('stg_orders') }} where status='completed'",
    quiz: [
      {
        questionAr:
          "نموذج مقياس يقرأ raw_orders مباشرة باسم جدول يدوي. المشكلتان؟",
        questionEn:
          "A metric model reads raw_orders directly by hand-written table name. Two problems?",
        optionsAr: [
          "كسر DAG وتجاوز عزل staging",
          "لون محرر الكود لا يميز اسم الجدول عن بقية الاستعلام بوضوح كافٍ",
          "الاستعلام أطول بسطر واحد مما يجب أن يكون عليه استعلام مثالي قصير",
          "المستودع يرفض أي اسم جدول مكتوب يدويًا رفضًا تقنيًا مطلقًا دائمًا",
        ],
        optionsEn: [
          "Broken DAG and bypassed staging isolation",
          "Editor colour does not distinguish the table name clearly enough",
          "The query is one line longer than an ideal short query should be",
          "The warehouse technically rejects any hand-written table name always",
        ],
        answer: 0,
        explanationAr:
          "ref يبني الاعتماديات وstaging يعزل تغييرات المصدر في مكان واحد.",
        explanationEn:
          "ref builds dependencies and staging isolates source changes in one place.",
      },
      {
        questionAr: "ماذا لا يفعله dbt في المنظومة؟",
        questionEn: "What does dbt not do in the stack?",
        optionsAr: [
          "لا يكتب SQL إطلاقًا ويعتمد على سحب وإفلات بصري في كل النماذج",
          "لا يستخرج من المصادر ولا يعرض لوحات",
          "لا يعرف ترتيب بناء النماذج ويبنيها عشوائيًا في كل تشغيل جديد",
          "لا يدعم أي اختبار أو توثيق بجانب الكود في أي إصدار معروف",
        ],
        optionsEn: [
          "It never writes SQL, relying on visual drag-and-drop for all models",
          "It neither extracts from sources nor renders dashboards",
          "It does not know build order and builds randomly every run",
          "It supports no tests or docs beside code in any known version",
        ],
        answer: 1,
        explanationAr:
          "dbt طبقة تحويل فقط؛ الإدخال قبله والعرض بعده بأدواتهما.",
        explanationEn:
          "dbt is the transformation layer only; ingestion before it, BI after, with their tools.",
      },
      {
        questionAr: "نموذج تنظيف خفيف يقرأه نموذج واحد. التجسيد الشائع؟",
        questionEn:
          "A light staging model read by one model. Common materialization?",
        optionsAr: [
          "جدول ضخم مكرر التخزين يُعاد بناؤه كل دقيقة بلا سبب تشغيلي",
          "ملف ورقي مطبوع يوزع على المحللين كل صباح قبل بدء العمل",
          "عرض View يحسب عند القراءة",
          "نسخة في متصفح كل مستخدم تُحدَّث يدويًا عند الحاجة فقط",
        ],
        optionsEn: [
          "A huge duplicated-storage table rebuilt every minute without reason",
          "A printed paper file distributed to analysts each morning",
          "A view computing on read",
          "A copy in each user's browser updated manually when needed",
        ],
        answer: 2,
        explanationAr: "الخفيف قليل القراءة لا يبرر تخزينًا؛ العرض أبسط وأرخص.",
        explanationEn:
          "Light, rarely read models do not justify storage; views are simpler and cheaper.",
      },
      {
        questionAr: "غيّرت منطق stg_orders. ماذا يعيد dbt بناءه بفضل ref؟",
        questionEn:
          "You changed stg_orders logic. What does dbt rebuild thanks to ref?",
        optionsAr: [
          "كل جداول الشركة بما فيها أنظمة لا علاقة لها بالمشروع أصلًا",
          "لا شيء أبدًا لأن dbt لا يتتبع أي اعتماديات بين النماذج المكتوبة",
          "قاعدة بيانات التطبيق الإنتاجية نفسها من الصفر دون إشعار فريقها",
          "النماذج المعتمدة عليه فقط بترتيبها",
        ],
        optionsEn: [
          "Every company table including systems unrelated to the project",
          "Nothing ever, because dbt tracks no dependencies between models",
          "The production app database itself from zero without notifying its team",
          "Only its dependent models, in their order",
        ],
        answer: 3,
        explanationAr: "رسم الاعتماديات يجعل أثر التغيير محسوبًا لا مفاجئًا.",
        explanationEn:
          "The dependency graph makes change impact computed, not surprising.",
      },
    ],
  },
  {
    slug: "dbt-tests-docs-freshness",
    titleAr: "اختبارات dbt والتوثيق والحداثة (Tests, Docs & Freshness)",
    titleEn: "dbt Tests, Documentation, and Freshness",
    summaryAr:
      "نموذج بلا اختبار رأي لا حقيقة. تتعلم اختبارات dbt العامة (Generic Tests): فريد وغير فارغ وقيم مقبولة وعلاقات، واختبارات مفردة (Singular Tests) لمنطق أعمالك، وحداثة المصادر، وتوليد توثيق ونسب يقرأه فريقك فعلًا.",
    summaryEn:
      "A model without tests is an opinion, not a fact. You learn dbt generic tests — unique, not-null, accepted values, relationships — singular tests for your business logic, source freshness, and generating docs and lineage your team actually reads.",
    duration: "75 دقيقة",
    source: "https://docs.getdbt.com/docs/build/data-tests",
    prerequisitesAr: [
      "درس dbt من الصفر: مصادر ونماذج ومراجع.",
      "عقد بيانات جدول طلبات من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "dbt from zero: sources, models, refs.",
      "The orders-table data contract from unit one.",
    ],
    objectivesAr: [
      "كتابة اختبارات عامة أربعة على نموذج طلبات.",
      "كتابة اختبار مفرد لمنطق إيراد لا تعبر عنه الاختبارات العامة.",
      "ضبط حداثة مصدر بتحذير وخطأ وقراءة نتيجتها.",
      "توليد توثيق dbt وقراءة نسب نموذج منه.",
      "تصميم سياسة فشل اختبار: إيقاف نشر أم تحذير، بمعايير.",
    ],
    objectivesEn: [
      "Write four generic tests on an orders model.",
      "Write a singular test for revenue logic generic tests cannot express.",
      "Configure source freshness with warn/error and read its result.",
      "Generate dbt docs and read a model's lineage from them.",
      "Design a test-failure policy: block publishing or warn, by criteria.",
    ],
    explanationAr: [
      "اختبار بيانات في dbt استعلام يبحث عن صفوف مخالفة: إن وجد صفرًا نجح، وإن وجد صفًا فشل وأظهره لك. الفكرة مقلوبة عن اختبارات البرمجيات المعتادة لكنها عبقرية لبساطتها: اكتب ما يجب ألا يوجد أبدًا. الاختبارات العامة (Generic Tests) أربعة جاهزة تغطي معظم عقودك: فريد (Unique) لمفاتيح لا تتكرر، غير فارغ (Not Null) لأعمدة إلزامية، قيم مقبولة (Accepted Values) لقوائم مغلقة كحالة الطلب، وعلاقات (Relationships) لمفاتيح خارجية تشير لموجود فعلًا كعميل كل طلب. تعرّفها في YAML بجانب النموذج فتصبح العقد المكتوب في الوحدة الأولى تنفيذًا آليًا عند كل بناء.",
      "ما لا تعبر عنه العامة تكتبه اختبارًا مفردًا (Singular Test): ملف SQL واحد بسؤال أعمال محدد، مثل «إيراد يوم لا يتجاوز مجموع طلباته» أو «لا طلب مكتمل بمبلغ صفر أو سالب» أو «مجموع قيمة العملاء يساوي الإيراد الكلي». اختبارات المفردة هي مكان منطقك الخاص وفحوص تطابقك (Reconciliation) التي مارستها يدويًا؛ أتمتها تعني أن كل بناء مستقبلي يعيد إثباتها. احذر اختبارًا يفشل دائمًا لسبب معروف فيتعلم الفريق تجاهله؛ اختبار متجاهَل أسوأ من غائب لأنه يمنح ثقة كاذبة. أصلح السبب أو عدّل الاختبار بتوثيق، ولا تترك أحمر دائمًا.",
      "الحداثة (Freshness) اختبار زمني للمصدر: أحدث صف محمّل قبل كم؟ تضبط تحذيرًا عند ساعتين وخطأ عند ست مثلًا، فيعرف الفريق أن اللوحة قديمة قبل أن يسأل مدير. والتوثيق (Docs) يولّده dbt من أوصاف YAML وكود النماذج إلى موقع قابل للتصفح فيه نسب كل نموذج وأعمدته واختباراته. توثيق بلا أوصاف مكتوبة هيكل فارغ؛ اكتب وصفًا بجملة لكل نموذج وعمود مهم، خاصة دلالات المقاييس، فيصبح التوثيق كتالوج فريقك الأول قبل شراء أي منصة كتالوج.",
    ],
    explanationEn: [
      "A dbt data test is a query hunting violating rows: zero found passes, any found fails and shows them to you. Inverted versus usual software tests but brilliant in simplicity: write what must never exist. Four ready generic tests cover most contracts: unique for keys that must not repeat, not-null for mandatory columns, accepted-values for closed lists like order status, and relationships for foreign keys pointing at things that exist, like each order's customer. Define them in YAML beside the model and unit one's written contract becomes automated execution at every build.",
      "What generics cannot express becomes a singular test: one SQL file with a specific business question, like 'a day's revenue never exceeds its orders' sum', 'no completed order with zero or negative amount', or 'customer-value sum equals total revenue'. Singular tests house your specific logic and reconciliation checks you practised manually; automating them means every future build re-proves them. Beware a test failing always for a known reason until the team learns to ignore it; an ignored test is worse than none because it grants false confidence. Fix the cause or amend the test with documentation; never leave permanent red.",
      "Freshness is a time test on the source: how old is the latest loaded row? Set warn at two hours, error at six, say, so the team knows dashboards are stale before a manager asks. Docs are generated by dbt from YAML descriptions and model code into a browsable site with each model's lineage, columns, and tests. Docs without written descriptions are an empty skeleton; write a one-sentence description per model and important column, especially metric semantics, and docs become your team's first catalog before buying any catalog platform.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — أربعة اختبارات عامة على الطلبات",
          en: "From zero: an easy example first — four generic tests on orders",
        },
        paragraphs: {
          ar: [
            "مثال سهل: YAML اختبارات نموذج stg_orders. معرّف الطلب فريد وغير فارغ، الحالة من قائمة مغلقة، وعميل كل طلب موجود في stg_customers باختبار علاقات. هذه الأسطر القليلة تنفذ عقد الوحدة الأولى آليًا: قيم حالة جديدة أو مفتاح مكرر أو عميل شبح كلها تفشل البناء بصوت عالٍ.",
            "لاحظ أن اختبار العلاقات يحمي ربطك المستقبلي من انفجار أو فقد صامت: طلب لعميل غير موجود سيختفي من ربط داخلي أو يظهر بمدينة فارغة، وكلا النتيجتين قرار يجب أن يكون واعيًا لا حادثًا مكتشفًا في لوحة إدارة.",
          ],
          en: [
            "Easy example: test YAML for stg_orders. Order id unique and not-null, status from a closed list, and each order's customer existing in stg_customers via relationships. These few lines execute unit one's contract automatically: new status values, duplicated keys, or ghost customers all fail the build loudly.",
            "Note relationships protects future joins from explosion or silent loss: an order for a nonexistent customer vanishes from an inner join or appears with empty city — either outcome must be a conscious decision, not an accident discovered on an executive dashboard.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# اختبارات عامة على stg_orders (dbt)\nmodels:\n  - name: stg_orders\n    columns:\n      - name: order_id\n        data_tests: [unique, not_null]\n      - name: status\n        data_tests:\n          - accepted_values:\n              values: ['completed', 'pending', 'refunded']\n      - name: customer_id\n        data_tests:\n          - relationships:\n              to: ref('stg_customers')\n              field: customer_id",
          explanation: {
            ar: "أربعة اختبارات بعقد واضح: مفتاح فريد موجود، حالة مغلقة القائمة، وعميل حقيقي لكل طلب. أي كسر يظهر صفوفه المخالفة لتصلح السبب لا الرقم.",
            en: "Four tests with a clear contract: unique present key, closed status list, real customer per order. Any break shows violating rows so you fix cause, not number.",
          },
          expectedOutput:
            "tests: unique not_null accepted_values relationships",
        },
      },
      {
        title: {
          ar: "اختبار مفرد لمنطق الإيراد",
          en: "A singular test for revenue logic",
        },
        paragraphs: {
          ar: [
            "منطق لا تعبر عنه العامة: لا طلب مكتمل بمبلغ صفر أو سالب، لأن إيرادنا سيتشوه صامتًا. اختبار مفرد ملف SQL يرجع الطلبات المخالفة؛ صفر صفوف نجاح. على بيانات نور النتيجة صفر لأن المكتمل 120 و80 و200 كلها موجبة. أضف اختبار تطابق: مجموع قيمة العملاء يساوي إيراد الحقائق، فيمسك انفجار ربط أو تكرارًا تسلل من أي طبقة.",
            "سياسة فشل الاختبار قرار منتج: اختبار مفتاح مكرر أو إيراد سالب يوقف النشر لأنه يكذب الأرقام، بينما تحذير حداثة ساعتين قد ينشر مع شارة قدم مرئية. الجدول التالي معايير تصنيف؛ القاعدة أن ما يكذب الرقم يوقف، وما يؤخره يحذر بشفافية، ولا شيء يمر صامتًا.",
          ],
          en: [
            "Logic generics cannot express: no completed order with zero or negative amount, because revenue would silently distort. A singular test is a SQL file returning violating orders; zero rows pass. On Noor's data the result is zero since completed 120, 80, 200 are all positive. Add a reconciliation test: customer-value sum equals facts revenue, catching join explosion or duplication slipped from any layer.",
            "Test-failure policy is a product decision: duplicated-key or negative-revenue tests block publishing because they falsify numbers, while a two-hour freshness warning may publish with a visible staleness badge. The table gives classification criteria; the rule is what falsifies numbers blocks, what delays them warns transparently, and nothing passes silently.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: فشل اختبار: إيقاف أم تحذير؟",
            en: "Decision table: Test failure: block or warn?",
          },
          headers: {
            ar: ["الفشل", "السياسة", "المبرر"],
            en: ["Failure", "Policy", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "مفتاح مكرر أو مبلغ مكتمل سالب",
                "إيقاف نشر",
                "الرقم كاذب؛ نشره ضرر مؤكد",
              ],
              cellsEn: [
                "Duplicated key or negative completed amount",
                "Block publishing",
                "Number is false; publishing is certain harm",
              ],
            },
            {
              cellsAr: [
                "حالة جديدة خارج العقد",
                "إيقاف حتى تحديث عقد",
                "دلالة مجهولة قد تستبعد أو تشمل خطأً",
              ],
              cellsEn: [
                "New status outside contract",
                "Block until contract update",
                "Unknown semantics may wrongly exclude/include",
              ],
            },
            {
              cellsAr: [
                "حداثة تأخرت ساعتين",
                "تحذير وشارة قدم",
                "رقم صحيح لكنه قديم؛ الشفافية تكفي مؤقتًا",
              ],
              cellsEn: [
                "Freshness delayed two hours",
                "Warn with staleness badge",
                "Number correct but old; transparency suffices temporarily",
              ],
            },
            {
              cellsAr: [
                "وصف توثيق ناقص لعمود",
                "تحذير مراجعة كود",
                "دين توثيق لا كذب رقم فوري",
              ],
              cellsEn: [
                "Missing column description",
                "Code-review warning",
                "Documentation debt, not immediate false number",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حداثة وتوثيق يقرأه الفريق",
          en: "Freshness and docs the team reads",
        },
        paragraphs: {
          ar: [
            "ضبط حداثة مصدر الطلبات: تحذير بعد ساعتين وخطأ بعد ست من أحدث _loaded_at. أمر dbt source freshness يفحص ويبلغ. مع بيانات مثالنا أحدث تحميل 2026-01-04؛ في تشغيل حقيقي يقارن بالآن فيكشف توقف إدخال قبل شكوى لوحة. اربط نتيجة الحداثة بتنبيه مالك المصدر وشارة قدم في اللوحات المهمة.",
            "ولّد التوثيق وتصفح نموذج fct_orders: وصفه وأعمدته واختباراته ونسبه من المصدر إلى المقاييس. إن لم يستطع محلل جديد فهم دلالة الإيراد من صفحة التوثيق وحدها فالتوثيق ناقص مهما نجح توليده تقنيًا. اكتب الوصف لزميل مستقبلي لا لنفسك اليوم.",
          ],
          en: [
            "Configure orders-source freshness: warn after two hours, error after six, from latest _loaded_at. dbt source freshness checks and reports. With our example latest load 2026-01-04; in real runs it compares to now, revealing ingestion stalls before dashboard complaints. Wire freshness results to the source owner's alert and staleness badges on important dashboards.",
            "Generate docs and browse fct_orders: description, columns, tests, lineage from source to metrics. If a new analyst cannot understand revenue semantics from the docs page alone, documentation is incomplete however successfully generated technically. Write descriptions for a future colleague, not yourself today.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- اختبار مفرد: مكتمل بمبلغ غير موجب (محاكاة)\n-- صفر صفوف = نجاح الاختبار\nSELECT order_id, amount\nFROM stg_orders\nWHERE status = 'completed' AND amount <= 0;",
          explanation: {
            ar: "على بيانات نور لا صفوف مخالفة لأن المكتمل كله موجب، فينجح الاختبار. ظهور صف واحد مستقبلًا يوقف النشر قبل تشويه الإيراد.",
            en: "On Noor's data no violating rows since all completed are positive, so the test passes. One future row blocks publishing before revenue distortion.",
          },
          expectedOutput: "(0 rows) -- test passes",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: اختبار أحمر دائمًا يُتجاهل",
            en: "Warning: a permanently red test gets ignored",
          },
          body: {
            ar: "فريق تعلم تجاهل فشل معروف سيتجاهل فشلًا جديدًا خطيرًا في الضجيج نفسه. أصلح السبب أو عدّل الاختبار موثقًا؛ لا أحمر دائمًا أبدًا.",
            en: "A team trained to ignore a known failure will ignore a new dangerous one in the same noise. Fix the cause or amend the test documented; never permanent red.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نماذج بلا اختبارات مفتاح وحالة",
          en: "Mistake: models without key/status tests",
        },
        body: {
          ar: "تكرار وحالات مجهولة تتسلل للمقاييس صامتًا. أربعة اختبارات عامة حد أدنى.",
          en: "Duplication and unknown statuses slip silently into metrics. Four generic tests are a minimum.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توثيق مولّد بلا أوصاف مكتوبة",
          en: "Mistake: generated docs with no written descriptions",
        },
        body: {
          ar: "هيكل فارغ لا يشرح دلالة مقياس لأحد. جملة وصف لكل نموذج وعمود مهم.",
          en: "An empty skeleton explaining metric semantics to nobody. One description sentence per model and key column.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حداثة بلا تنبيه مالك",
          en: "Mistake: freshness with no owner alert",
        },
        body: {
          ar: "معرفة التأخر دون مسؤول يصلحه معلومة حزينة. تنبيه وشارة قدم معًا.",
          en: "Knowing delay without a fixer is sad information. Alert plus staleness badge together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبارات نموذج عملاء",
          en: "Exercise: customer model tests",
        },
        prompt: {
          ar: "اكتب اختبارات stg_customers: مفتاح فريد غير فارغ، بريد غير فارغ، ومدينة من قائمة مدن تخدمها الشركة.",
          en: "Write stg_customers tests: unique not-null key, not-null email, city from the company's served-city list.",
        },
        requirements: {
          ar: [
            "ثلاثة اختبارات عامة صحيحة الصيغة.",
            "قائمة مدن مغلقة مذكورة صراحة.",
          ],
          en: [
            "Three correctly formed generic tests.",
            "Closed city list stated explicitly.",
          ],
        },
        hint: {
          ar: "انسخ نمط اختبارات الطلبات وبدّل الأعمدة.",
          en: "Copy the orders test pattern, swap columns.",
        },
        solution: {
          language: "yaml",
          code: "# اختبارات stg_customers (تمرين محلول)\nmodels:\n  - name: stg_customers\n    columns:\n      - name: customer_id\n        data_tests: [unique, not_null]\n      - name: email\n        data_tests: [not_null]\n      - name: city\n        data_tests:\n          - accepted_values:\n              values: ['Cairo', 'Riyadh', 'Dubai']",
          explanation: {
            ar: "عقد عملاء منفذ آليًا عند كل بناء لا وثيقة منسية.",
            en: "A customer contract executed automatically at every build, not a forgotten document.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار تطابق مفرد",
          en: "Exercise: singular reconciliation test",
        },
        prompt: {
          ar: "اكتب اختبارًا مفردًا يفشل إن اختلف مجموع قيمة العملاء عن إيراد fct_orders بأكثر من قرش.",
          en: "Write a singular test failing if customer-value sum differs from fct_orders revenue by more than a cent.",
        },
        requirements: {
          ar: ["SQL يرجع صفًا عند الاختلاف فقط.", "سماحية قرش للتقريب مذكورة."],
          en: [
            "SQL returning a row only on difference.",
            "Cent tolerance for rounding stated.",
          ],
        },
        hint: {
          ar: "قارن مجموعين بفرق مطلق وعتبة صغيرة.",
          en: "Compare two sums with absolute difference and small threshold.",
        },
        solution: {
          language: "sql",
          code: "-- اختبار تطابق: قيمة عملاء مقابل إيراد حقائق\nSELECT 'revenue_mismatch' AS issue\nWHERE ABS((SELECT SUM(ltv) FROM customer_ltv)\n        - (SELECT SUM(amount) FROM fct_orders)) > 0.01;",
          explanation: {
            ar: "تطابق آلي يمسك انفجار ربط أو تكرارًا من أي طبقة قبل اللوحة.",
            en: "Automated reconciliation catches join explosion or duplication from any layer before dashboards.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار dbt استعلام عن صفوف مخالفة؛ صفر يعني نجاحًا.",
      "العامة الأربعة: فريد وغير فارغ وقيم مقبولة وعلاقات.",
      "المفردة لمنطق أعمالك وفحوص التطابق الخاصة.",
      "الحداثة تحذر من قدم البيانات قبل شكوى المستخدمين.",
      "ما يكذب الرقم يوقف النشر، وما يؤخره يحذر بشفافية.",
    ],
    takeawaysEn: [
      "A dbt test queries violating rows; zero means pass.",
      "Four generics: unique, not-null, accepted-values, relationships.",
      "Singular tests for your business logic and reconciliation checks.",
      "Freshness warns of stale data before user complaints.",
      "What falsifies numbers blocks publishing; what delays warns transparently.",
    ],
    glossary: [
      {
        term: "الاختبار العام (Generic Test)",
        definition: {
          ar: "اختبار جاهز قابل لإعادة الاستخدام على أعمدة كثيرة.",
          en: "A ready reusable test applicable to many columns.",
        },
      },
      {
        term: "الاختبار المفرد (Singular Test)",
        definition: {
          ar: "ملف SQL واحد بسؤال أعمال محدد يرجع المخالفات.",
          en: "One SQL file with a specific business question returning violations.",
        },
      },
      {
        term: "الحداثة (Freshness)",
        definition: {
          ar: "عمر أحدث بيانات محملة مقارنة بحد مقبول.",
          en: "Age of latest loaded data versus an acceptable limit.",
        },
      },
      {
        term: "التوثيق (Docs)",
        definition: {
          ar: "موقع مولّد من أوصاف وكود فيه نسب واختبارات.",
          en: "Generated site from descriptions and code with lineage and tests.",
        },
      },
      {
        term: "فحص التطابق (Reconciliation)",
        definition: {
          ar: "مقارنة مجموعين يجب تساويهما لكشف تسلل خطأ.",
          en: "Comparing two sums that must match to reveal slipped errors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# dbt build: نماذج + اختبارات بترتيب الاعتماد\n# unique/not_null/accepted_values/relationships + singular",
    quiz: [
      {
        questionAr: "اختبار dbt أرجع ثلاثة صفوف مخالفة. معناه؟",
        questionEn: "A dbt test returned three violating rows. Meaning?",
        optionsAr: [
          "فشل الاختبار؛ الصفوف هي الدليل للإصلاح",
          "نجح الاختبار لأن إرجاع صفوف يعني أن الاستعلام عمل تقنيًا دون خطأ",
          "المستودع يحتاج إعادة تشغيل فورية قبل قراءة أي صف من الصفوف الثلاثة",
          "الصفوف الثلاثة عملاء جدد يجب إضافتهم إلى لوحة التسويق فورًا",
        ],
        optionsEn: [
          "Test failed; the rows are evidence for fixing",
          "Test passed because returning rows means the query ran technically fine",
          "The warehouse needs immediate restart before reading any of the three rows",
          "The three rows are new customers to add to the marketing dashboard now",
        ],
        answer: 0,
        explanationAr:
          "اختبار البيانات يبحث عن الممنوع؛ وجوده فشل موثق بالصفوف.",
        explanationEn:
          "Data tests hunt the forbidden; its presence is failure documented by rows.",
      },
      {
        questionAr: "طلب لعميل غير موجود في جدول العملاء. الاختبار الكاشف؟",
        questionEn:
          "An order for a customer absent from customers table. Revealing test?",
        optionsAr: [
          "فريد Unique على مبلغ الطلب لأن المبالغ يجب ألا تتكرر أبدًا بين العملاء",
          "علاقات Relationships على customer_id",
          "حداثة المصدر لأن العميل الغائب يعني تأخر تحميل الجدول حتمًا دائمًا",
          "توثيق النموذج لأن الوصف الجيد يمنع ظهور عملاء أشباح في البيانات",
        ],
        optionsEn: [
          "Unique on order amount because amounts must never repeat across customers",
          "Relationships test on customer_id",
          "Source freshness because a missing customer always means load delay",
          "Model documentation because good descriptions prevent ghost customers",
        ],
        answer: 1,
        explanationAr: "العلاقات تتحقق أن كل مفتاح خارجي يشير لموجود فعلًا.",
        explanationEn:
          "Relationships verifies every foreign key points at something real.",
      },
      {
        questionAr: "إيراد سالب لطلب مكتمل ظهر في اختبار مفرد. السياسة؟",
        questionEn:
          "Negative completed-order revenue appears in a singular test. Policy?",
        optionsAr: [
          "النشر مع شارة قدم لأن الرقم صحيح لكنه متأخر قليلًا عن موعده",
          "تجاهل الفشل لأنه ظهر مرة واحدة فقط حتى الآن في هذا الأسبوع",
          "إيقاف النشر حتى إصلاح السبب",
          "تغيير لون اللوحة حتى لا يلفت الرقم السالب انتباه الإدارة العليا",
        ],
        optionsEn: [
          "Publish with a staleness badge because the number is correct but late",
          "Ignore the failure because it appeared only once this week so far",
          "Block publishing until the cause is fixed",
          "Recolour the dashboard so the negative number avoids executive attention",
        ],
        answer: 2,
        explanationAr: "ما يكذب الرقم يوقف؛ الشارة لما يؤخر الرقم الصحيح فقط.",
        explanationEn:
          "What falsifies numbers blocks; badges are for delaying correct numbers only.",
      },
      {
        questionAr: "اختبار يفشل منذ شهر لسبب معروف والفريق يتجاهله. الخطر؟",
        questionEn:
          "A test has failed for a month for a known reason and the team ignores it. Danger?",
        optionsAr: [
          "لا خطر إطلاقًا لأن الفشل المعروف يحمي تلقائيًا من كل فشل آخر ممكن",
          "المستودع سيصلح الاختبار بنفسه مع مرور الوقت دون أي تدخل بشري",
          "اللوحات تصبح أسرع لأن الاختبارات الفاشلة تخفف حمل الحساب اليومي",
          "سيتجاهلون فشلًا جديدًا خطيرًا في الضجيج",
        ],
        optionsEn: [
          "No danger because a known failure automatically protects from all others",
          "The warehouse will fix the test itself over time unaided",
          "Dashboards get faster because failing tests lighten daily compute load",
          "They will ignore a new dangerous failure in the noise",
        ],
        answer: 3,
        explanationAr: "أحمر دائم يدرب الفريق على العمى؛ أصلح أو عدّل موثقًا.",
        explanationEn:
          "Permanent red trains team blindness; fix or amend documented.",
      },
    ],
  },
];
