import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "lazy-evaluation-dag-jobs-stages-tasks",
    titleAr: "التقييم الكسول ورسم التنفيذ: وظائف ومراحل ومهام",
    titleEn: "Lazy Evaluation and the DAG: Jobs, Stages, and Tasks",
    summaryAr:
      "لماذا لا يحدث شيء عندما تكتب filter؟ التقييم الكسول (Lazy Evaluation) يبني رسمًا موجهًا (DAG) ثم ينفذ عند فعل، مقسمًا العمل إلى وظائف ومراحل تفصلها حدود خلط ومهام على أقسام. فهم هذا يفسر الأداء والأخطاء معًا.",
    summaryEn:
      "Why does nothing happen when you write filter? Lazy evaluation builds a directed acyclic graph (DAG) and executes on an action, splitting work into jobs, stages separated by shuffle boundaries, and tasks over partitions. Understanding this explains both performance and errors.",
    duration: "75 دقيقة",
    source: "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
    prerequisitesAr: [
      "الواجهات: DataFrame وRDD.",
      "السائق والمنفذون والأقسام والخلط كمفهوم أولي.",
    ],
    prerequisitesEn: [
      "APIs: DataFrame and RDD.",
      "Driver, executors, partitions, and shuffle as an initial concept.",
    ],
    objectivesAr: [
      "التمييز بين تحويل (Transformation) كسول وفعل (Action) منفذ.",
      "قراءة رسم DAG وتحديد حدود الخلط بين المراحل.",
      "شرح التسلسل: فعل يطلق وظيفة، ومراحل، ومهام بعدد الأقسام.",
      "تفسير لماذا تظهر أخطاء البيانات عند الفعل لا عند كتابة التحويل.",
      "استخدام explain لقراءة خطة قبل تنفيذها على بيانات ضخمة.",
    ],
    objectivesEn: [
      "Distinguish lazy transformations from executing actions.",
      "Read a DAG and locate shuffle boundaries between stages.",
      "Explain the chain: action launches a job, stages, and tasks per partition.",
      "Explain why data errors surface at the action, not when writing transformations.",
      "Use explain to read a plan before running it on huge data.",
    ],
    explanationAr: [
      "التقييم الكسول (Lazy Evaluation) يعني أن التحويلات (Transformations) مثل filter وselect وgroupBy لا تنفذ فورًا؛ إنها تسجل خطة فقط. التنفيذ يبدأ عند فعل (Action) مثل show أو count أو write. الكسل ليس تأجيلًا عبثيًا: برؤية الخطة كاملة يستطيع Spark دمج خطوات، وحذف أعمدة لا تحتاجها، ودفع المرشحات للمصدر، واختيار ترتيب ربط أذكى. لو نفذ كل سطر فورًا لضاعت هذه الفرص.",
      "الخطة رسم موجه بلا دورات (DAG: Directed Acyclic Graph): عقد للعمليات وأسهم لاعتماديات البيانات. عند فعل، يتحول الرسم إلى وظيفة (Job)، وتنقسم الوظيفة إلى مراحل (Stages) تفصلها حدود خلط (Shuffle Boundaries) حيث يجب إعادة توزيع البيانات حسب مفتاح، وكل مرحلة تنقسم إلى مهام (Tasks) بعدد أقسامها تعمل بالتوازي على المنفذين. مرحلة لا تبدأ قبل اكتمال ما تعتمد عليه من خلط.",
      "نتيجتان عمليتان: أولًا، خطأ في البيانات أو اسم عمود قد لا يظهر حتى أول فعل، فاختبر بفعل صغير مبكرًا. ثانيًا، كل فعل يعيد تنفيذ الخطة من مصدرها ما لم تخزن مؤقتًا (Cache) نتيجة وسيطة يعاد استخدامها؛ فعلان على خطة مكلفة يعني دفع الكلفة مرتين. قراءة الخطة بـexplain قبل الإطلاق عادة المحترفين: ترى الخلط والمسح والربط قبل أن تدفع ثمنها.",
    ],
    explanationEn: [
      "Lazy evaluation means transformations like filter, select, and groupBy do not execute immediately; they only record a plan. Execution starts at an action like show, count, or write. Laziness is not pointless delay: seeing the whole plan lets Spark fuse steps, drop unneeded columns, push filters to the source, and choose smarter join order. Executing each line immediately would waste these chances.",
      "The plan is a directed acyclic graph (DAG): nodes for operations, arrows for data dependencies. At an action, the graph becomes a job; the job splits into stages separated by shuffle boundaries where data must be redistributed by key; each stage splits into tasks, one per partition, running in parallel on executors. A stage cannot start before the shuffle it depends on completes.",
      "Two practical consequences: first, a data or column-name error may not appear until the first action, so test with a small action early. Second, every action re-executes the plan from its source unless you cache an intermediate result for reuse; two actions on an expensive plan pay the cost twice. Reading the plan with explain before launching is a professional habit: see shuffle, scan, and joins before paying for them.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: كسل تراه بعينك",
          en: "From zero: laziness you can see",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا مع توقيت: (1) تعريف جدول. (2) filter تحويل: لا تنفيذ. (3) groupBy تحويل: لا تنفيذ. (4) count فعل: هنا يحدث العمل كله. قس الزمن حول كل سطر وسترى القفزة عند الفعل. غيّر شرط المرشح وتوقع العدد: مبالغ فوق 60 هي 120 و80 و200 أي 3 صفوف، ودولها EG وSA.",
            "المخرجات متوقعة موثقة والزمن يختلف بجهازك. جرّب فعلًا ثانيًا count مجددًا ولاحظ إعادة التنفيذ؛ هذا بذرة درس التخزين المؤقت.",
          ],
          en: [
            "An easy example line by line with timing: (1) define table. (2) filter transformation: no execution. (3) groupBy transformation: no execution. (4) count action: all work happens here. Time each line and see the jump at the action. Change the filter and predict: amounts over 60 are 120, 80, 200 — 3 rows, countries EG and SA.",
            "Output is documented expected output; timing varies by machine. Try a second count action and notice re-execution; that seeds the caching lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import time\nfrom pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("lazy").getOrCreate()\ndf = spark.createDataFrame([(1,"EG",120.0),(2,"EG",80.0),(3,"SA",200.0),(4,"SA",50.0)],["id","country","amount"])\nt0=time.time(); big = df.filter(F.col("amount") > 60); print("after filter", round(time.time()-t0,3))\nt0=time.time(); grouped = big.groupBy("country").count(); print("after groupBy", round(time.time()-t0,3))\nt0=time.time(); print("rows:", grouped.count(), "action_s", round(time.time()-t0,3))',
          explanation: {
            ar: "سطرًا سطرًا: (1-3) جلسة وجدول. (4) مرشح كسول زمنه شبه صفر. (5) تجميع كسول. (6) count فعل ينفذ الخطة كلها ويعيد 2 (دولتان). الأزمنة تقريبية بجهازك.",
            en: "Line by line: (1-3) session and table. (4) lazy filter, near-zero time. (5) lazy aggregation. (6) count action executes the whole plan, returning 2 (two countries). Timings are approximate on your machine.",
          },
          expectedOutput:
            "after filter 0.00x\nafter groupBy 0.00x\nrows: 2 action_s 0.xx",
        },
      },
      {
        title: {
          ar: "حدود الخلط تقسم المراحل",
          en: "Shuffle boundaries split stages",
        },
        paragraphs: {
          ar: [
            "عمليات ضيقة (Narrow) مثل filter وselect تعالج كل قسم وحده بلا نقل شبكي، فتندمج في مرحلة واحدة. عمليات واسعة (Wide) مثل groupBy وjoin وorderBy تحتاج تجميع مفاتيح متشابهة من أقسام مختلفة: خلط عبر الشبكة وحد مرحلة. عدد المراحل إذن مؤشر كلفة: كل مرحلة إضافية انتظار ونقل وكتابة وسيطة محتملة.",
            "في واجهة Spark ترى الوظائف ومراحلها ومهامها وأزمنتها؛ درس الأداء يقرأها بعمق. الآن اربط: فعل واحد قد يطلق وظيفة بمراحل عدة، ومرحلة بمهام بعدد الأقسام.",
          ],
          en: [
            "Narrow operations like filter and select process each partition alone with no network transfer, fusing into one stage. Wide operations like groupBy, join, and orderBy must gather similar keys from different partitions: network shuffle and a stage boundary. Stage count is thus a cost signal: each extra stage means waiting, transfer, and possible intermediate writes.",
            "In the Spark UI you see jobs, their stages, tasks, and timings; the performance lesson reads it deeply. For now connect: one action may launch a job of several stages, each stage with tasks equal to its partitions.",
          ],
        },
        table: {
          title: {
            ar: "قرار: تحويل أم فعل؟ ضيق أم واسع؟",
            en: "Decision: transformation or action? Narrow or wide?",
          },
          headers: {
            ar: ["العملية", "النوع", "الأثر"],
            en: ["Operation", "Type", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "filter / select / withColumn",
                "تحويل ضيق كسول",
                "يندمج في المرحلة بلا خلط",
              ],
              cellsEn: [
                "filter / select / withColumn",
                "Lazy narrow transformation",
                "Fuses into the stage, no shuffle",
              ],
            },
            {
              cellsAr: [
                "groupBy / join / orderBy",
                "تحويل واسع كسول",
                "خلط وحد مرحلة جديد",
              ],
              cellsEn: [
                "groupBy / join / orderBy",
                "Lazy wide transformation",
                "Shuffle and a new stage boundary",
              ],
            },
            {
              cellsAr: [
                "count / show / collect",
                "فعل منفذ",
                "يطلق وظيفة وينفذ الخطة كلها",
              ],
              cellsEn: [
                "count / show / collect",
                "Executing action",
                "Launches a job, runs the whole plan",
              ],
            },
            {
              cellsAr: [
                "write إلى Parquet",
                "فعل منفذ",
                "وظيفة كاملة تنتهي بملفات موزعة",
              ],
              cellsEn: [
                "write to Parquet",
                "Executing action",
                "Full job ending in distributed files",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اقرأ الخطة قبل أن تدفع: explain",
          en: "Read the plan before paying: explain",
        },
        paragraphs: {
          ar: [
            "explain تعرض خطة التنفيذ الفيزيائية: مسح المصدر، والمرشحات المدفوعة، ونوع الربط، وتبادلات الخلط (Exchange). قراءتها على عينة قبل إطلاق تيرابايتات تكشف خلطًا غير مقصود أو مسحًا كاملًا أو ربطًا بترتيب سيئ. ليست زينة نظرية؛ إنها فاتورة متوقعة قبل الشراء.",
            "جرّب explain على تجميع المثال وابحث عن Exchange: علامة الخلط. ثم جرّب filter وحده ولاحظ غيابها. هذا التمرين البصري يبني حدس المراحل أسرع من أي تعريف.",
          ],
          en: [
            "explain shows the physical execution plan: source scan, pushed filters, join type, and shuffle exchanges. Reading it on a sample before launching terabytes reveals unintended shuffle, full scans, or bad join order. Not theoretical decoration; it is the expected bill before purchase.",
            "Try explain on the example aggregation and find Exchange: the shuffle marker. Then try filter alone and note its absence. This visual exercise builds stage intuition faster than any definition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قراءة الخطة: ابحث عن Exchange علامة الخلط\nplan_df = df.filter(F.col("amount") > 60).groupBy("country").agg(F.sum("amount"))\nplan_df.explain()  # خطة فيزيائية قبل أي تنفيذ فعلي للبيانات',
          explanation: {
            ar: "سطرًا سطرًا: (1) خطة مرشح ثم تجميع. (2) explain تطبع الخطة دون حساب النتيجة؛ وجود Exchange يعني خلطًا وحد مرحلة عند التنفيذ.",
            en: "Line by line: (1) filter-then-aggregate plan. (2) explain prints the plan without computing the result; Exchange means shuffle and a stage boundary at execution.",
          },
          expectedOutput:
            "== Physical Plan ==\n*(2) HashAggregate(keys=[country], functions=[sum(amount)])\n+- Exchange hashpartitioning(country, 200), ENSURE_REQUIREMENTS\n   +- *(1) HashAggregate(keys=[country], functions=[partial_sum(amount)])\n      +- *(1) Filter (amount > 60.0)\n         +- Scan ... (documented expected shape; details vary by version)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فعلان يعنيان تنفيذين",
            en: "Warning: two actions mean two executions",
          },
          body: {
            ar: "count ثم show على خطة مكلفة يدفعان الكلفة مرتين ما لم تخزن النتيجة الوسيطة مؤقتًا.",
            en: "count then show on an expensive plan pay twice unless you cache the intermediate result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع تنفيذ فوري عند كتابة filter",
          en: "Mistake: expecting immediate execution when writing filter",
        },
        body: {
          ar: "التحويلات خطط كسولة؛ لا عمل ولا أخطاء بيانات حتى أول فعل.",
          en: "Transformations are lazy plans; no work and no data errors until the first action.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أفعال متكررة على خطة مكلفة بلا تخزين مؤقت",
          en: "Mistake: repeated actions on an expensive plan without caching",
        },
        body: {
          ar: "كل فعل يعيد الحساب من المصدر؛ خزّن الوسيط المعاد استخدامه أو أعد هيكلة العمل.",
          en: "Each action recomputes from source; cache reused intermediates or restructure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل explain ثم مفاجأة خلط ضخم في الإنتاج",
          en: "Mistake: ignoring explain, then a huge shuffle surprise in production",
        },
        body: {
          ar: "الخطة متاحة قبل الدفع؛ اقرأ Exchange والمسح ونوع الربط على عينة أولًا.",
          en: "The plan is available before paying; read Exchange, scans, and join type on a sample first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف العمليات",
          en: "Exercise: classify operations",
        },
        prompt: {
          ar: "صنّف: select، count، groupBy، write، filter، orderBy، show، join — إلى تحويل ضيق أو واسع أو فعل، واذكر أيها يسبب خلطًا.",
          en: "Classify select, count, groupBy, write, filter, orderBy, show, join as narrow transformation, wide transformation, or action, and say which cause shuffle.",
        },
        requirements: {
          ar: ["تصنيف كامل للثمانية.", "تحديد مسببات الخلط صراحة."],
          en: [
            "Complete classification of all eight.",
            "Explicitly identify shuffle causes.",
          ],
        },
        hint: {
          ar: "اسأل: هل ينفذ الآن؟ وهل يحتاج مفاتيح من أقسام أخرى؟",
          en: "Ask: does it execute now? Does it need keys from other partitions?",
        },
        solution: {
          language: "bash",
          code: "cat > ops.txt <<'EOF'\nnarrow lazy : select, filter\nwide lazy   : groupBy, orderBy, join  (shuffle)\nactions     : count, write, show\nEOF\ncat ops.txt",
          explanation: {
            ar: "التصنيف يتنبأ بالمراحل والكلفة قبل التشغيل.",
            en: "Classification predicts stages and cost before running.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ارسم مراحل وظيفة",
          en: "Exercise: draw a job's stages",
        },
        prompt: {
          ar: "وظيفة: قراءة طلبات، filter، groupBy دولة، orderBy مجموع، show. ارسم المراحل وحدود الخلط، واذكر عدد مهام مرحلة التجميع إن كانت الأقسام 200.",
          en: "Job: read orders, filter, groupBy country, orderBy total, show. Draw stages and shuffle boundaries; state aggregation-stage task count if partitions are 200.",
        },
        requirements: {
          ar: ["رسم أو وصف مراحل متسلسل.", "عدد مهام مع تعليل الأقسام."],
          en: [
            "A drawing or sequential stage description.",
            "Task count with partition reasoning.",
          ],
        },
        hint: {
          ar: "كل عملية واسعة حد مرحلة؛ المهام بعدد الأقسام.",
          en: "Each wide operation is a stage boundary; tasks equal partitions.",
        },
        solution: {
          language: "bash",
          code: "cat > stages.txt <<'EOF'\nstage1: scan+filter+partial-agg -> shuffle by country\nstage2: final-agg -> shuffle for global order\nstage3: sort+show (action)\nagg tasks = 200 (one per partition)\nEOF\ncat stages.txt",
          explanation: {
            ar: "مراحل تفصلها خلطات، ومهام المرحلة بعدد أقسامها.",
            en: "Stages separated by shuffles; stage tasks equal its partitions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحويلات كسولة تبني DAG؛ الأفعال تنفذ وتطلق وظائف.",
      "الكسل يتيح دمج الخطوات ودفع المرشحات وتحسين الخطة كاملة.",
      "الوظيفة مراحل تفصلها حدود خلط، والمرحلة مهام بعدد الأقسام.",
      "العمليات الضيقة بلا شبكة؛ الواسعة تخلط وتكلف انتظارًا ونقلًا.",
      "كل فعل يعيد التنفيذ ما لم تخزن؛ وexplain فاتورة قبل الدفع.",
    ],
    takeawaysEn: [
      "Transformations are lazy and build a DAG; actions execute and launch jobs.",
      "Laziness enables step fusion, filter pushdown, and whole-plan optimization.",
      "A job is stages split by shuffle boundaries; a stage is tasks per partition.",
      "Narrow operations avoid the network; wide ones shuffle and cost waiting and transfer.",
      "Each action re-executes unless cached; explain is the bill before paying.",
    ],
    glossary: [
      {
        term: "التقييم الكسول (Lazy Evaluation)",
        definition: {
          ar: "تأجيل التنفيذ حتى فعل، لبناء خطة كاملة محسّنة.",
          en: "Delaying execution until an action, to build a full optimized plan.",
        },
      },
      {
        term: "DAG",
        definition: {
          ar: "رسم موجه بلا دورات لعمليات الخطة واعتمادياتها.",
          en: "Directed acyclic graph of plan operations and dependencies.",
        },
      },
      {
        term: "الوظيفة (Job)",
        definition: {
          ar: "تنفيذ يطلقه فعل واحد.",
          en: "Execution launched by one action.",
        },
      },
      {
        term: "المرحلة (Stage)",
        definition: {
          ar: "جزء وظيفة بين حدي خلط.",
          en: "Part of a job between shuffle boundaries.",
        },
      },
      {
        term: "عملية واسعة (Wide Transformation)",
        definition: {
          ar: "تحتاج بيانات من أقسام أخرى فتخلط عبر الشبكة.",
          en: "Needs data from other partitions, shuffling over the network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# كسل: تحويلات ثم فعل واحد (مخرجات متوقعة موثقة)\nbig=df.filter(F.col('amount')>60)\ngrouped=big.groupBy('country').count()\nprint(grouped.count())  # 2: EG وSA، والعمل كله هنا",
    quiz: [
      {
        questionAr:
          "كتبت df.filter(...) ولم يحدث شيء ولم يظهر خطأ بيانات. لماذا؟",
        questionEn:
          "You wrote df.filter(...) and nothing happened, no data error. Why?",
        optionsAr: [
          "لأن التحويل كسول: خطة فقط حتى أول فعل",
          "لأن filter معطلة في PySpark",
          "لأن البيانات فارغة حتمًا",
          "لأن السائق نائم ويحتاج إيقاظًا",
        ],
        optionsEn: [
          "Because transformations are lazy: plan only until first action",
          "Because filter is broken in PySpark",
          "Because the data is certainly empty",
          "Because the driver sleeps and needs waking",
        ],
        answer: 0,
        explanationAr: "الكسل يؤجل التنفيذ والأخطاء حتى فعل مثل count أو show.",
        explanationEn:
          "Laziness defers execution and errors until an action like count or show.",
      },
      {
        questionAr: "أي عملية تسبب خلطًا وحد مرحلة غالبًا؟",
        questionEn:
          "Which operation typically causes shuffle and a stage boundary?",
        optionsAr: [
          "select لعمودين",
          "groupBy حسب مفتاح",
          "filter بشرط بسيط",
          "withColumn لحساب محلي",
        ],
        optionsEn: [
          "select of two columns",
          "groupBy by a key",
          "filter with a simple condition",
          "withColumn local computation",
        ],
        answer: 1,
        explanationAr:
          "تجميع المفاتيح من أقسام مختلفة يتطلب إعادة توزيع شبكية.",
        explanationEn:
          "Gathering keys from different partitions requires network redistribution.",
      },
      {
        questionAr: "مرحلة فيها 200 قسم. كم مهمة تقريبًا؟",
        questionEn: "A stage has 200 partitions. About how many tasks?",
        optionsAr: [
          "عدد المنفذين فقط مهما تعددت الأقسام",
          "مهمة واحدة للمرحلة كلها دائمًا",
          "200 مهمة، واحدة لكل قسم",
          "صفر حتى فعل ثانٍ",
        ],
        optionsEn: [
          "Only the executor count regardless of partitions",
          "Always one task for the whole stage",
          "200 tasks, one per partition",
          "Zero until a second action",
        ],
        answer: 2,
        explanationAr: "المهمة تعالج قسمًا؛ عدد المهام بعدد الأقسام.",
        explanationEn:
          "A task processes one partition; task count equals partition count.",
      },
      {
        questionAr:
          "فعلان count ثم show على خطة قراءة وتجميع مكلفة بلا تخزين. ماذا يحدث؟",
        questionEn:
          "Two actions, count then show, on an expensive read-aggregate plan with no cache. What happens?",
        optionsAr: [
          "الثاني مجاني لأن الأول حسب كل شيء، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "Spark يرفض الفعل الثاني",
          "تتحول الخطة إلى RDD تلقائيًا",
          "تُنفذ الخطة مرتين وتدفع الكلفة مرتين",
        ],
        optionsEn: [
          "The second is free because the first computed everything, because the default setting alone always suffices without tuning or monitoring",
          "Spark refuses the second action",
          "The plan automatically becomes an RDD",
          "The plan executes twice and you pay twice",
        ],
        answer: 3,
        explanationAr: "بلا تخزين مؤقت كل فعل يعيد الحساب من المصدر.",
        explanationEn: "Without caching, each action recomputes from source.",
      },
    ],
  },
  {
    slug: "transformations-actions-first-pyspark-project",
    titleAr: "التحويلات والأفعال وأول مشروع PySpark كامل",
    titleEn: "Transformations, Actions, and Your First Full PySpark Project",
    summaryAr:
      "تجمع الوحدة الأولى في مشروع: قراءة طلبات، وتنظيف، واشتقاق أعمدة، وتجميع، وكتابة نتيجة، مع قائمة تحويلات وأفعال أساسية تستعملها يوميًا. هذا مشروع الوحدة الأولى ومعيار إتقانها.",
    summaryEn:
      "Unit one comes together in a project: read orders, clean, derive columns, aggregate, and write results, with the core transformations and actions you will use daily. This is unit one's project and mastery bar.",
    duration: "90 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html",
    prerequisitesAr: [
      "كل دروس الوحدة الأولى: أقسام وواجهات وكسل ومراحل.",
      "Python أساسية وقراءة CSV كمفهوم.",
    ],
    prerequisitesEn: [
      "All unit-one lessons: partitions, APIs, laziness, stages.",
      "Basic Python and the CSV concept.",
    ],
    objectivesAr: [
      "استخدام تحويلات أساسية: select وfilter وwithColumn وgroupBy وorderBy.",
      "استخدام أفعال آمنة: show وcount وwrite وتجنب collect الضخمة.",
      "بناء خط مشروع كامل من قراءة إلى كتابة بمخطط صريح.",
      "التحقق من النتائج بأرقام محسوبة يدويًا قبل الثقة بالمخرجات.",
      "توثيق المشروع: مدخلات ومخرجات وافتراضات وحدود.",
    ],
    objectivesEn: [
      "Use core transformations: select, filter, withColumn, groupBy, orderBy.",
      "Use safe actions: show, count, write; avoid huge collect.",
      "Build a full project pipeline from read to write with explicit schema.",
      "Verify results with hand-computed numbers before trusting output.",
      "Document the project: inputs, outputs, assumptions, limits.",
    ],
    explanationAr: [
      "التحويلات اليومية حفنة صغيرة تتقنها بعمق: select لاختيار الأعمدة، وfilter لتصفية الصفوف، وwithColumn لاشتقاق عمود جديد، وdrop لحذف عمود، وgroupBy مع agg للتجميع، وorderBy للترتيب، وjoin للربط (درس قادم بعمق)، وdistinct وdropDuplicates للتمييز. كلها كسولة تبني خطة؛ ترتيب كتابتها يقرأ كقصة بيانات من الخام إلى الجاهز.",
      "الأفعال اليومية: show لعرض عينة، وcount للعد، وcollect لجمع ملخص صغير فقط، وwrite لكتابة نتيجة موزعة بصيغة مثل Parquet، وforeach للآثار الجانبية بحذر. اختيار الفعل قرار أمان: ما حجمه؟ أين سيعيش؟ show تعرض 20 صفًا افتراضيًا، وwrite تبقي البيانات موزعة، وcollect تسحب كل شيء للسائق فلا تصلح إلا لصغير معروف.",
      "مشروع الوحدة: متجر بطلبات فيها دولة ومبلغ وحالة. المطلوب تقرير إيراد الطلبات المكتملة حسب الدولة مع عددها ومتوسطها، مرتبًا تنازليًا، مكتوبًا Parquet. ستبنيه بمخطط صريح، وتنظف المبالغ السالبة والفارغة، وتشتق عمودًا، وتتحقق يدويًا: طلبات مكتملة EG: 120 و80 مجموع 200 وعدد 2 ومتوسط 100؛ SA: 200 فقط بعد استبعاد ملغي 50، مجموع 200 وعدد 1. أرقام تعرفها قبل التشغيل هي بوصلتك.",
    ],
    explanationEn: [
      "Daily transformations are a small handful to master deeply: select for columns, filter for rows, withColumn to derive a new column, drop to remove one, groupBy with agg to aggregate, orderBy to sort, join to combine (deep lesson coming), distinct and dropDuplicates for uniqueness. All lazy, building a plan; their written order reads as a data story from raw to ready.",
      "Daily actions: show for a sample, count to count, collect only for a small summary, write for distributed results in a format like Parquet, and foreach for side effects with care. Choosing an action is a safety decision: how big is it, where will it live? show displays 20 rows by default, write keeps data distributed, and collect pulls everything to the driver — fit only for known-small results.",
      "Unit project: a store with orders having country, amount, and status. Required: completed-order revenue by country with count and average, sorted descending, written as Parquet. You will build it with explicit schema, clean negative and null amounts, derive a column, and verify by hand: completed EG orders 120 and 80, total 200, count 2, average 100; SA: only 200 after excluding cancelled 50, total 200, count 1. Numbers you know before running are your compass.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خط المشروع كاملًا سطرًا سطرًا",
          en: "From zero: the full project pipeline line by line",
        },
        paragraphs: {
          ar: [
            "اقرأ الخط كقصة: (1) جلسة. (2) بيانات بمخطط أسماء. (3) تنظيف: مكتملة فقط ومبلغ موجب غير فارغ. (4) اشتقاق عمود مبلغ بضريبة افتراضية 10% للتدريب. (5) تجميع حسب الدولة بمجموع وعدد ومتوسط. (6) ترتيب تنازلي. (7) عرض للتحقق ثم كتابة Parquet. كل خطوة قبل العرض كسولة.",
            "المخرجات متوقعة موثقة وتحققها يدويًا في الشرح. غيّر حالة طلب وتوقع التقرير الجديد قبل إعادة التشغيل؛ إن طابق توقعك فأنت تقود الخطة لا تتبعها.",
          ],
          en: [
            "Read the pipeline as a story: (1) session. (2) data with named schema. (3) clean: completed only, positive non-null amount. (4) derive a taxed-amount column at a practice 10%. (5) aggregate by country with total, count, average. (6) sort descending. (7) show to verify, then write Parquet. Every step before show is lazy.",
            "Output is documented expected output, hand-verified in the explanation. Change an order's status and predict the new report before rerunning; if prediction matches, you lead the plan rather than follow it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("unit1-project").getOrCreate()\norders = spark.createDataFrame([\n    (1,"EG",120.0,"completed"),(2,"EG",80.0,"completed"),\n    (3,"SA",200.0,"completed"),(4,"SA",50.0,"cancelled"),\n    (5,"EG",-10.0,"completed")], ["id","country","amount","status"])\nclean = orders.filter((F.col("status")=="completed") & (F.col("amount")>0))\nreport = (clean.withColumn("amount_taxed", F.round(F.col("amount")*1.10,2))\n    .groupBy("country")\n    .agg(F.sum("amount").alias("revenue"), F.count("*").alias("orders"),\n         F.avg("amount").alias("avg_amount"))\n    .orderBy(F.desc("revenue")))\nreport.show()\nreport.write.mode("overwrite").parquet("out/revenue_by_country")',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة. (3-6) خمسة طلبات منها ملغي وسالب للتنظيف. (7) مرشح مكتملة وموجبة يستبعد صفين. (8-12) عمود مشتق وتجميع وترتيب. (13) عرض تحقق. (14) كتابة Parquet موزعة؛ التعادل 200 و200 يجعل ترتيب الدولتين غير حاسم.",
            en: "Line by line: (1-2) session. (3-6) five orders including cancelled and negative for cleaning. (7) completed-and-positive filter excludes two rows. (8-12) derived column, aggregation, sort. (13) verification show. (14) distributed Parquet write; the 200/200 tie makes country order non-decisive.",
          },
          expectedOutput:
            "+-------+-------+------+----------+\n|country|revenue|orders|avg_amount|\n+-------+-------+------+----------+\n|     EG|  200.0|     2|     100.0|\n|     SA|  200.0|     1|     200.0|\n+-------+-------+------+----------+",
        },
      },
      {
        title: {
          ar: "التحقق اليدوي قبل الثقة: عادة المشروع كله",
          en: "Hand verification before trust: the whole project's habit",
        },
        paragraphs: {
          ar: [
            "قبل أي تشغيل اكتب المتوقع: صفوف داخلة 5، بعد التنظيف 3، إيراد EG يساوي 200 من طلبين، وSA يساوي 200 من طلب. إن اختلف الناتج فالخلل في فهمك أو كودك أو افتراضك عن البيانات، وكلها اكتشافات قيمة. المشاريع الحقيقية تضيف اختبارات آلية (درس لاحق) لكن عادة التوقع اليدوي على عينة صغيرة تبقى أسرع كاشف أخطاء منطق.",
            "وثّق افتراضاتك: العملة موحدة، والملغي مستبعد، والسالب خطأ بيانات لا استرجاع. إن كان السالب استرجاعًا شرعيًا تغير التقرير كله؛ الافتراض الموثق قرار قابل للنقاش، والافتراض الصامت قنبلة.",
          ],
          en: [
            "Before any run write the expected: 5 rows in, 3 after cleaning, EG revenue 200 from two orders, SA 200 from one. If output differs, the flaw is in your understanding, code, or data assumption — all valuable discoveries. Real projects add automated tests (later lesson) but hand-prediction on a small sample remains the fastest logic-error detector.",
            "Document assumptions: single currency, cancelled excluded, negative is data error not refund. If negative were a legitimate refund the whole report changes; a documented assumption is debatable, a silent one is a bomb.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي فعل آمن لهذه النتيجة؟",
            en: "Decision: which action is safe for this result?",
          },
          headers: {
            ar: ["النتيجة", "الفعل", "لماذا"],
            en: ["Result", "Action", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عينة فحص أثناء التطوير",
                "show(20)",
                "عرض محدود لا يسحب البيانات كلها",
              ],
              cellsEn: [
                "Inspection sample during development",
                "show(20)",
                "Bounded display, does not pull all data",
              ],
            },
            {
              cellsAr: [
                "تقرير نهائي ضخم للاستهلاك اللاحق",
                "write Parquet موزع",
                "يبقى موزعًا بلا مرور بالسائق",
              ],
              cellsEn: [
                "Huge final report for later consumption",
                "Distributed Parquet write",
                "Stays distributed, never passes through driver",
              ],
            },
            {
              cellsAr: [
                "ملخص صف واحد لرقم في واجهة",
                "collect بعد تجميع",
                "حجم صغير معروف آمن على السائق",
              ],
              cellsEn: [
                "One-row summary for a UI number",
                "collect after aggregation",
                "Known-small size, safe on driver",
              ],
            },
            {
              cellsAr: [
                "كل الصفوف الخام لمعالجة Python محلية",
                "لا تفعل: أعد الصياغة تحويلات",
                "يسحب الضخم لآلة واحدة ويلغي التوزيع",
              ],
              cellsEn: [
                "All raw rows for local Python processing",
                "Do not: rephrase as transformations",
                "Pulls huge data to one machine, cancelling distribution",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "معيار إتقان الوحدة الأولى وتسليم المشروع",
          en: "Unit-one mastery bar and project delivery",
        },
        paragraphs: {
          ar: [
            "تسليمك: ملف PySpark يعمل محليًا، وتقرير Parquet، وملف توثيق قصير فيه المدخلات والافتراضات والمتوقع اليدوي والناتج الفعلي. معيار الإتقان: تشرح بلا تردد أين يعمل كل سطر (سائق/منفذون)، وأي الأسطر كسولة، وأين الخلط، ولماذا لم تستخدم collect. إن تعثر شرح، فذلك درسك للمراجعة قبل الوحدة الثانية.",
            "الوحدة الثانية تعمق الجداول: DataFrame API وSpark SQL والمحسّن، والتقسيم والخلط، والربط والانحراف، وصيغ الملفات والتخزين المؤقت. مشروعك هذا سيكبر معها بدل أن يُستبدل.",
          ],
          en: [
            "Your delivery: a PySpark file running locally, a Parquet report, and a short doc with inputs, assumptions, hand-expected, and actual output. Mastery bar: explain without hesitation where each line runs (driver/executors), which lines are lazy, where shuffle occurs, and why you avoided collect. If explanation stumbles, that is your review lesson before unit two.",
            "Unit two deepens tables: DataFrame API and Spark SQL with the optimizer, partitioning and shuffle, joins and skew, file formats and caching. This project will grow with it rather than be replaced.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تحقق عددي بمحاكاة Python خالصة لنفس منطق المشروع\norders=[(1,'EG',120,'completed'),(2,'EG',80,'completed'),(3,'SA',200,'completed'),(4,'SA',50,'cancelled'),(5,'EG',-10,'completed')]\nclean=[o for o in orders if o[3]=='completed' and o[2]>0]\nfrom collections import defaultdict\nagg=defaultdict(list)\nfor _,c,a,_ in clean: agg[c].append(a)\nfor c in sorted(agg): print(c, sum(agg[c]), len(agg[c]), sum(agg[c])/len(agg[c]))",
          explanation: {
            ar: "سطرًا سطرًا: (1) نفس الطلبات الخمسة. (2) نفس مرشح التنظيف. (3-5) تجميع محلي. (6) طباعة: EG مجموع 200 وعدد 2 ومتوسط 100، وSA مجموع 200 وعدد 1 ومتوسط 200؛ يطابق متوقع Spark.",
            en: "Line by line: (1) same five orders. (2) same cleaning filter. (3-5) local aggregation. (6) print: EG total 200 count 2 avg 100; SA total 200 count 1 avg 200 — matching Spark's expected output.",
          },
          expectedOutput: "EG 200 2 100.0\nSA 200 1 200.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقع مكتوب قبل كل تشغيل",
            en: "Tip: written prediction before every run",
          },
          body: {
            ar: "اكتب الناتج المتوقع في تعليق قبل التشغيل؛ مطابقة التوقع مهارة، واختلافه درس مجاني.",
            en: "Write expected output in a comment before running; matching prediction is skill, mismatch is a free lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتابة النتيجة CSV واحدًا ضخمًا بـcoalesce(1) عادة",
          en: "Mistake: habitually writing one huge CSV with coalesce(1)",
        },
        body: {
          ar: "يجمع كل البيانات في مهمة واحدة بطيئة؛ اكتب موزعًا وادمج فقط عند حاجة مستهلك صغير محددة.",
          en: "It funnels all data into one slow task; write distributed and merge only for a specific small consumer need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف صامت بلا توثيق افتراضات",
          en: "Mistake: silent cleaning with no documented assumptions",
        },
        body: {
          ar: "استبعاد السالب والملغي قرارات عمل؛ وثّقها ليناقشها أصحاب البيانات لا ليكتشفوها صدفة.",
          en: "Excluding negatives and cancelled rows are business decisions; document them for data owners to debate, not discover by accident.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الثقة بمخرجات لم تتحقق منها يدويًا على عينة",
          en: "Mistake: trusting output never hand-verified on a sample",
        },
        body: {
          ar: "كود يعمل لا يعني منطقًا صحيحًا؛ عينة صغيرة محسوبة يدويًا تكشف أخطاء الشروط والتجميع.",
          en: "Running code does not mean correct logic; a hand-computed small sample exposes condition and aggregation errors.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين مشروع: وسّع التقرير",
          en: "Project exercise: extend the report",
        },
        prompt: {
          ar: "أضف للتقرير: أكبر طلب لكل دولة (max) ونسبة إيراد الدولة من الكلي. احسب المتوقع يدويًا أولًا: الكلي 400، فكل دولة 50%، وأكبر EG هو 120 وSA هو 200.",
          en: "Extend the report: max order per country and each country's revenue share of total. Hand-compute first: total 400, each country 50%, max EG 120 and SA 200.",
        },
        requirements: {
          ar: ["كود تجميع محدث بـmax وحصة.", "متوقع يدوي مكتوب ومطابق للناتج."],
          en: [
            "Updated aggregation code with max and share.",
            "Written hand-expected matching output.",
          ],
        },
        hint: {
          ar: "الحصة = إيراد الدولة ÷ مجموع الإيرادات؛ احسب الكلي من التقرير الصغير.",
          en: "Share = country revenue ÷ total revenue; compute total from the small report.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\nreport2 = clean.groupBy("country").agg(\n    F.sum("amount").alias("revenue"), F.max("amount").alias("max_order"))\ntotal = report2.agg(F.sum("revenue")).collect()[0][0]  # ملخص صغير آمن\nreport2.withColumn("share", F.col("revenue")/total).show()  # 0.5 لكل دولة',
          explanation: {
            ar: "تجميع موزع وcollect لرقم كلي واحد فقط؛ الحصة 50% لكل دولة كما توقعت.",
            en: "Distributed aggregation and collect for one total number only; share 50% each as predicted.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اشرح خطك سطرًا سطرًا",
          en: "Exercise: explain your pipeline line by line",
        },
        prompt: {
          ar: "اكتب شرحًا من 8 أسطر لمشروعك: أين يعمل كل جزء، وأي الأسطر كسولة، وأين الخلط، ولماذا الفعل الأخير آمن. هذا شرحك لزميل جديد في الفريق.",
          en: "Write an 8-line explanation of your project: where each part runs, which lines are lazy, where shuffle is, and why the final action is safe. This is your briefing for a new teammate.",
        },
        requirements: {
          ar: [
            "تغطية السائق والمنفذين والكسل والخلط والأمان.",
            "لغة بسيطة بلا مصطلح غير مشروح.",
          ],
          en: [
            "Cover driver, executors, laziness, shuffle, safety.",
            "Simple language, no unexplained term.",
          ],
        },
        hint: {
          ar: "تتبع البيانات من القراءة إلى الكتابة واسأل عند كل خطوة: أين ومتى؟",
          en: "Follow data from read to write asking at each step: where and when?",
        },
        solution: {
          language: "bash",
          code: "cat > explain.txt <<'EOF'\ndriver builds plan; filter/withColumn are lazy narrow steps\ngroupBy shuffles by country (stage boundary, tasks per partition)\norderBy shuffles again for global sort; show/write are actions\nwrite keeps result distributed; no collect of raw rows\nEOF\ncat explain.txt",
          explanation: {
            ar: "شرح يربط الكود بالمعمارية هو دليل إتقان الوحدة لا حفظها.",
            en: "Explanation linking code to architecture proves unit mastery, not memorization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حفنة تحويلات يومية تتقنها بعمق خير من قائمة طويلة سطحية.",
      "اختيار الفعل قرار أمان حجم ومكان: show وwrite وcollect الصغيرة.",
      "مشروع كامل: مخطط وتنظيف موثق وتجميع وكتابة موزعة.",
      "توقع يدوي مكتوب قبل التشغيل بوصلتك ضد أخطاء المنطق.",
      "إتقان الوحدة: شرح أين يعمل كل سطر وأين الخلط ولماذا.",
    ],
    takeawaysEn: [
      "A handful of daily transformations mastered deeply beats a long shallow list.",
      "Action choice is a size-and-place safety decision: show, write, small collect.",
      "Full project: schema, documented cleaning, aggregation, distributed write.",
      "Written hand-prediction before running is your compass against logic errors.",
      "Unit mastery: explain where each line runs, where shuffle is, and why.",
    ],
    glossary: [
      {
        term: "التحويل (Transformation)",
        definition: {
          ar: "عملية كسولة تبني خطة جديدة من بيانات.",
          en: "Lazy operation building a new plan from data.",
        },
      },
      {
        term: "الفعل (Action)",
        definition: {
          ar: "عملية تنفذ الخطة وتعيد نتيجة أو تكتبها.",
          en: "Operation executing the plan, returning or writing a result.",
        },
      },
      {
        term: "withColumn",
        definition: {
          ar: "اشتقاق عمود جديد أو استبداله بتعبير.",
          en: "Deriving or replacing a column with an expression.",
        },
      },
      {
        term: "Parquet",
        definition: {
          ar: "صيغة ملفات عمودية مضغوطة للتحليل الموزع.",
          en: "Columnar compressed file format for distributed analytics.",
        },
      },
      {
        term: "التنظيف (Data Cleaning)",
        definition: {
          ar: "معالجة القيم الفارغة والخاطئة بقواعد موثقة.",
          en: "Handling null and erroneous values with documented rules.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مشروع الوحدة: إيراد مكتمل حسب الدولة (متوقع موثق)\nclean=orders.filter((F.col('status')=='completed')&(F.col('amount')>0))\nclean.groupBy('country').agg(F.sum('amount').alias('revenue')).show()  # EG=200 SA=200",
    quiz: [
      {
        questionAr: "أي سطر في خط المشروع فعل منفذ لا تحويل كسول؟",
        questionEn:
          "Which line in the project pipeline is an executing action, not a lazy transformation?",
        optionsAr: [
          "write لكتابة Parquet",
          "withColumn لعمود الضريبة",
          "groupBy حسب الدولة",
          "filter لاستبعاد الملغي",
        ],
        optionsEn: [
          "write to Parquet",
          "withColumn for the tax column",
          "groupBy by country",
          "filter excluding cancelled",
        ],
        answer: 0,
        explanationAr: "الكتابة تنفذ الخطة كلها؛ الباقي يبنيها فقط.",
        explanationEn:
          "Writing executes the whole plan; the rest only build it.",
      },
      {
        questionAr: "لماذا استُبعد الطلب ذو المبلغ ‎-10‎ في المشروع؟",
        questionEn: "Why was the -10 amount order excluded in the project?",
        optionsAr: [
          "لأنه من دولة غير معروفة",
          "لأن قاعدة التنظيف الموثقة تعتبر السالب خطأ بيانات",
          "لأن Spark يحذف السالب تلقائيًا دائمًا، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "لأنه أقدم طلب في الجدول",
        ],
        optionsEn: [
          "Because its country is unknown",
          "Because the documented cleaning rule treats negative as data error",
          "Because Spark always deletes negatives automatically, in development, production, streaming, and batch alike, always",
          "Because it is the oldest order",
        ],
        answer: 1,
        explanationAr:
          "قرار عمل موثق في مرشح التنظيف، لا سلوك تلقائي في Spark.",
        explanationEn:
          "A documented business decision in the cleaning filter, not automatic Spark behavior.",
      },
      {
        questionAr: "أي فعل آمن لعرض فحص سريع أثناء التطوير؟",
        questionEn: "Which action is safe for a quick development inspection?",
        optionsAr: [
          "collect لكل الصفوف الخام، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "coalesce(1) ثم collect",
          "show(20) لعينة محدودة",
          "foreach بطباعة كل صف",
        ],
        optionsEn: [
          "collect of all raw rows, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "coalesce(1) then collect",
          "show(20) for a bounded sample",
          "foreach printing every row",
        ],
        answer: 2,
        explanationAr: "عرض محدود لا يسحب البيانات الضخمة للسائق.",
        explanationEn: "Bounded display does not pull huge data to the driver.",
      },
      {
        questionAr: "متوقعك اليدوي اختلف عن ناتج التشغيل. أول خطوة مهنية؟",
        questionEn:
          "Your hand prediction differs from run output. First professional step?",
        optionsAr: [
          "تغيير المتوقع ليوافق الناتج فورًا بلا فحص، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "حذف المشروع والبدء من الصفر",
          "زيادة المنفذين حتى يتغير الناتج",
          "فحص الافتراضات والشروط على العينة الصغيرة لاكتشاف أيها خاطئ",
        ],
        optionsEn: [
          "Change the prediction to match output immediately without checking, however sources, schemas, table sizes, and key distributions change over time",
          "Delete the project and start over",
          "Add executors until output changes",
          "Inspect assumptions and conditions on the small sample to find which is wrong",
        ],
        answer: 3,
        explanationAr:
          "الاختلاف اكتشاف: فهم أو كود أو افتراض يحتاج تصحيحًا موثقًا.",
        explanationEn:
          "Mismatch is a discovery: understanding, code, or assumption needs documented correction.",
      },
    ],
  },
];
