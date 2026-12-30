import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "structured-streaming-overview",
    titleAr: "المعالجة التدفقية المنظمة: جداول لا تنتهي",
    titleEn: "Structured Streaming: Tables That Never End",
    summaryAr:
      "بيانات تصل باستمرار لا ملف ينتهي: Structured Streaming يعامل التدفق جدولًا ينمو، بمشغلات (Triggers) وعلامات مائية (Watermarks) ونقاط حفظ وحالة. نظرة عملية منضبطة بحدودها.",
    summaryEn:
      "Data arriving continuously, not a file that ends: Structured Streaming treats a stream as a growing table, with triggers, watermarks, checkpoints, and state. A disciplined practical overview with its limits.",
    duration: "80 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html",
    prerequisitesAr: [
      "DataFrame وتجميع ونوافذ زمنية كمفهوم.",
      "فرق معالجة دفعية ولحظية من درس البيانات الضخمة.",
    ],
    prerequisitesEn: [
      "DataFrame, aggregation, and time windows as concepts.",
      "Batch vs real-time difference from the big-data lesson.",
    ],
    objectivesAr: [
      "شرح نموذج جدول ينمو ومشغل يعالج دفعات صغيرة متتابعة.",
      "استخدام نوافذ زمن حدث وعلامة مائية لبيانات متأخرة بوعي.",
      "شرح نقطة حفظ التدفق وضمانات معالجة عند إعادة التشغيل.",
      "اختيار وضع إخراج ومشغل حسب زمن استجابة وكلفة.",
      "تحديد متى تكفي دفعات مجدولة ومتى يلزم تدفق فعلي.",
    ],
    objectivesEn: [
      "Explain the growing-table model and triggers processing successive micro-batches.",
      "Use event-time windows and watermarks for late data consciously.",
      "Explain stream checkpointing and processing guarantees on restart.",
      "Choose output mode and trigger by latency and cost.",
      "Decide when scheduled batches suffice and when true streaming is needed.",
    ],
    explanationAr: [
      "المعالجة التدفقية المنظمة (Structured Streaming) تبني على محرك Spark SQL نفسه: تعرّف استعلام DataFrame على مصدر تدفقي (Kafka أو ملفات تصل تباعًا أو مقبس للتجريب)، فيعامله Spark جدولًا غير محدود ينمو، وينفذ الاستعلام على دفعات صغيرة متتابعة (Micro-Batches) كل مشغل (Trigger): كل ثوانٍ أو باستمرار أو مرة واحدة لمعالجة ما تراكم. كودك يشبه الدفعي؛ الفرق مصدر لا ينتهي وحالة محفوظة.",
      "زمن الحدث (Event Time) وقت وقوع الحدث فعليًا لا وصوله؛ نوافذ زمنية تجمع إيراد كل 10 دقائق حدثيًا. بيانات متأخرة تصل بعد إغلاق نافذتها مشكلة حقيقية: العلامة المائية (Watermark) تعلن حد تأخر مقبولًا، فتُقبل بيانات حتى ذلك الحد وتُسقط أو تُعالج جانبيًا ما بعده، وتُحرر حالة النوافذ القديمة من الذاكرة. بلا علامة مائية تنمو الحالة بلا حد وتخنق الوظيفة الطويلة.",
      "نقطة حفظ التدفق (Checkpoint) تسجل تقدم القراءة وحالة التجميع في تخزين موثوق، فإعادة التشغيل بعد فشل تستأنف دون فقد أو تكرار ضمن ضمانات مصدر ومصب يدعمانها؛ الادعاء الشهير «مرة واحدة بالضبط» (Exactly-Once) منظومة كاملة: مصدر قابل لإعادة القراءة، وحالة محفوظة، ومصب معاملاتي أو مفتاح إزالة تكرار. وضع الإخراج (Output Mode) يحدد ما يكتب كل دفعة: جديد فقط أو محدّث أو كامل، واختياره يرتبط بنوع التجميع والمصب.",
    ],
    explanationEn: [
      "Structured Streaming builds on the same Spark SQL engine: define a DataFrame query over a streaming source (Kafka, arriving files, or a socket for experiments), and Spark treats it as an unbounded growing table, executing the query in successive micro-batches per trigger: every few seconds, continuously, or once to process what accumulated. Your code resembles batch; the difference is a never-ending source and maintained state.",
      "Event time is when an event actually occurred, not when it arrived; time windows aggregate revenue per 10 event-minutes. Late data arriving after its window closes is a real problem: the watermark declares an acceptable lateness bound, accepting data up to it, dropping or side-handling later arrivals, and freeing old window state from memory. Without a watermark, state grows unboundedly and chokes long-running jobs.",
      "Stream checkpointing records read progress and aggregation state in reliable storage, so restart after failure resumes without loss or duplication within source/sink guarantees that support it; the famous exactly-once claim is a whole system: replayable source, checkpointed state, transactional sink or deduplication key. Output mode defines what each batch writes — append, update, or complete — tied to aggregation type and sink.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: استعلام تدفقي يقرأ كدفعي",
          en: "From zero: a streaming query that reads like batch",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا بمصدر معدل تجريبي: (1) مصدر rate يولد صفوفًا بمعدل ثابت للتعلم. (2) تجميع عدّ حسب نافذة دقيقة زمنية. (3) كتابة تدفقية لوحدة تحكم تجريبية بمشغل 10 ثوانٍ ونقطة حفظ. (4) بدء وانتظار إنهاء. لاحظ أن التجميع نفسه دفعي الشكل؛ التدفق في المصدر والكتابة والحالة.",
            "المخرجات متوقعة موثقة الشكل وتتغير بالأزمنة الفعلية. لا تستخدم مصدر مقبس أو وحدة تحكم إنتاجيًا؛ هما للتجريب، والإنتاج Kafka وملفات ومصاب معاملاتية.",
          ],
          en: [
            "An easy example line by line with an experimental rate source: (1) rate source generates rows at fixed rate for learning. (2) count aggregation by one-minute time window. (3) streaming write to experimental console with 10-second trigger and checkpoint. (4) start and await termination. Notice aggregation itself is batch-shaped; streaming lives in source, write, and state.",
            "Output is documented expected shape and varies with real timing. Never use socket source or console sink in production; they are for experiments — production is Kafka, files, and transactional sinks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("stream").getOrCreate()\n# مصدر تجريبي: صفوف تولد بمعدل ثابت للتعلم فقط\nstream = spark.readStream.format("rate").option("rowsPerSecond", 5).load()\nwindowed = stream.groupBy(F.window("timestamp", "1 minute")).count()\nquery = (windowed.writeStream.outputMode("complete")\n    .format("console").trigger(processingTime="10 seconds")\n    .option("checkpointLocation", "out/stream-checkpoint").start())\nquery.awaitTermination(30)  # تجريب قصير ثم إيقاف',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة ومصدر معدل تجريبي 5 صفوف/ثانية. (3) عدّ بنوافذ دقيقة. (4-6) كتابة تدفقية كاملة لمشغل 10 ثوانٍ ونقطة حفظ. (7) انتظار 30 ثانية تجريبيًا؛ العدّات تقريبية بزمن التشغيل.",
            en: "Line by line: (1-2) session and experimental rate source at 5 rows/second. (3) count by minute windows. (4-6) complete streaming write, 10-second trigger, checkpoint. (7) await 30 experimental seconds; counts approximate by runtime.",
          },
          expectedOutput:
            "Batch: 0\n-------------------------------------------\n|window|count|  (shape illustrative; counts vary by timing)",
        },
      },
      {
        title: {
          ar: "علامة مائية وبيانات متأخرة: قرار لا إعداد",
          en: "Watermark and late data: a decision, not a setting",
        },
        paragraphs: {
          ar: [
            "علامة مائية بساعة تعني: نافذة تنتهي 10:00 تُغلق وتُحرر حالتها عندما يتجاوز أحدث زمن حدث مرئي 11:00، وحدث 10:30 واصلًا بعدها متأخرًا مرفوض من التجميع. تأخر أكبر يقبل بيانات أكثر لكنه يحتفظ بحالة أطول ويؤخر نهائية النتائج. اسأل العمل: ما أقصى تأخر يغير قرارًا؟ ووثق ما يحدث للمرفوض: إسقاط موثق أم مسار جانبي للمراجعة؟",
            "وضع إخراج append مع تجميع نافذي وعلامة مائية يكتب النافذة عند إغلاقها فقط؛ update يكتب تغيرات كل دفعة؛ complete يعيد كتابة النتيجة كلها. اختيار خاطئ قد يرفضه Spark أو يضخم كتابة المصب.",
          ],
          en: [
            "A one-hour watermark means a window ending 10:00 closes and frees state when latest seen event time passes 11:00; a 10:30 event arriving after is too late for the aggregation. Larger lateness accepts more data but retains state longer and delays result finality. Ask the business: what maximum lateness changes a decision? Document what happens to rejects: documented drop or side path for review?",
            "Append output mode with windowed aggregation and watermark writes a window only when it closes; update writes each batch's changes; complete rewrites the whole result. Wrong choice may be rejected by Spark or inflate sink writes.",
          ],
        },
        table: {
          title: {
            ar: "قرار: دفعات مجدولة أم تدفق؟",
            en: "Decision: scheduled batches or streaming?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقرير كل ساعة بمهلة دقائق",
                "دفعات مجدولة",
                "بساطة وكلفة أقل بلا حالة دائمة",
              ],
              cellsEn: [
                "Hourly report with minutes of slack",
                "Scheduled batches",
                "Simplicity and lower cost, no permanent state",
              ],
            },
            {
              cellsAr: [
                "تنبيه احتيال خلال ثوانٍ من الحدث",
                "تدفق فعلي",
                "زمن الاستجابة نفسه هو المنتج",
              ],
              cellsEn: [
                "Fraud alert within seconds of event",
                "True streaming",
                "Latency itself is the product",
              ],
            },
            {
              cellsAr: [
                "لوحة مؤشرات تحدث كل 5 دقائق",
                "تدفق بمشغل دقائق أو دفعات قصيرة",
                "قارن كلفة تشغيل دائم بجدولة متكررة",
              ],
              cellsEn: [
                "Dashboard updating every 5 minutes",
                "Streaming with minute trigger or short batches",
                "Compare always-on cost vs frequent scheduling",
              ],
            },
            {
              cellsAr: [
                "مصدر لا يدعم إعادة قراءة ومصب بلا معاملات",
                "أصلح المنظومة قبل ادعاء مرة واحدة",
                "الضمان منظومة مصدر وحالة ومصب معًا",
              ],
              cellsEn: [
                "Source without replay, sink without transactions",
                "Fix the system before claiming exactly-once",
                "Guarantee is source, state, and sink together",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حالة التدفق وكلفتها التشغيلية",
          en: "Stream state and its operational cost",
        },
        paragraphs: {
          ar: [
            "تجميع تدفقي يحتفظ بحالة لكل مفتاح ونافذة مفتوحة؛ مفاتيح بملايين ونوافذ طويلة بلا علامة مائية ذاكرة تنمو حتى الانهيار. راقب حجم الحالة وزمن كل دفعة صغيرة مقابل فترة المشغل: دفعة تستغرق أطول من فترتها تعني تراكم تأخر متزايد (Lag) لا يلحق بالمصدر. الحل موارد أو تبسيط استعلام أو فترة أطول أو تقسيم مفاتيح، بقياس لا أمنيات.",
            "إعادة تشغيل تدفق بتغيير مخطط أو منطق حالة قد لا تتوافق مع نقطة حفظ قديمة؛ خطط ترقية التدفقات كتغيير إنتاجي مختبر لا تعديل عابر.",
          ],
          en: [
            "Streaming aggregation keeps state per key and open window; millions of keys and long windows without watermark grow memory to collapse. Monitor state size and each micro-batch duration versus trigger interval: a batch taking longer than its interval means growing lag that never catches the source. Cure is resources, simpler query, longer interval, or key partitioning — by measurement, not wishes.",
            "Restarting a stream with changed schema or state logic may be incompatible with an old checkpoint; plan stream upgrades as tested production changes, not casual edits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نافذة زمن حدث مع علامة مائية ساعة (هيكل موثق)\nwindowed = (events.withWatermark("event_time", "1 hour")\n    .groupBy(F.window("event_time", "10 minutes"), "country")\n    .agg(F.sum("amount").alias("revenue")))\n# إخراج append يكتب النوافذ عند إغلاقها بالعلامة المائية',
          explanation: {
            ar: "سطرًا سطرًا: (1) علامة مائية ساعة على زمن الحدث. (2-3) تجميع نوافذ 10 دقائق ودولة بمجموع إيراد. (4) تعليق وضع الإخراج ونهائية النوافذ المغلقة.",
            en: "Line by line: (1) one-hour watermark on event time. (2-3) aggregate 10-minute windows and country by revenue sum. (4) output-mode comment and closed-window finality.",
          },
          expectedOutput:
            "(documented structure; rows appear as windows close)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بلا علامة مائية تنمو الحالة بلا حد",
            en: "Warning: without a watermark, state grows unboundedly",
          },
          body: {
            ar: "تجميع تدفقي مفتوح النوافذ يحتفظ بحالة أبدية. حدد تأخرًا مقبولًا موثقًا وحرر القديم.",
            en: "Open-window streaming aggregation keeps eternal state. Set a documented acceptable lateness and free the old.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدفق فعلي لحاجة دفعات ساعية",
          en: "Mistake: true streaming for an hourly-batch need",
        },
        body: {
          ar: "حالة وتشغيل دائم وكلفة مراقبة بلا عائد زمني؛ جدولة دفعات أبسط وأرخص.",
          en: "Permanent state, always-on running, monitoring cost with no latency return; scheduled batches are simpler and cheaper.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء مرة واحدة بالضبط بمصب غير معاملاتي",
          en: "Mistake: claiming exactly-once with a non-transactional sink",
        },
        body: {
          ar: "الضمان منظومة مصدر قابل لإعادة قراءة وحالة محفوظة ومصب معاملاتي أو إزالة تكرار.",
          en: "The guarantee is replayable source, checkpointed state, and transactional sink or deduplication together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل زمن دفعة يتجاوز فترة المشغل",
          en: "Mistake: ignoring batch duration exceeding trigger interval",
        },
        body: {
          ar: "تأخر متراكم لا يلحق بالمصدر أبدًا؛ راقب وعالج موارد أو استعلامًا أو فترة.",
          en: "Accumulating lag never catches the source; monitor and fix resources, query, or interval.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر مشغلًا ووضع إخراج",
          en: "Exercise: choose trigger and output mode",
        },
        prompt: {
          ar: "تنبيه إيراد كل 10 دقائق حدثيًا بعلامة مائية 30 دقيقة، والمصب جدول Delta. اختر مشغلًا ووضع إخراج وبرر نهائية النوافذ وتأخرها.",
          en: "Revenue alert every 10 event-minutes with 30-minute watermark, sink is a Delta table. Choose trigger and output mode; justify window finality and delay.",
        },
        requirements: {
          ar: [
            "مشغل ووضع مبرران بزمن استجابة ونهائية.",
            "ذكر متى تظهر نافذة مغلقة فعليًا.",
          ],
          en: [
            "Trigger and mode justified by latency and finality.",
            "State when a closed window actually appears.",
          ],
        },
        hint: {
          ar: "append مع علامة مائية يكتب عند الإغلاق؛ مشغل أقصر من النافذة للتنبيه.",
          en: "Append with watermark writes at close; trigger shorter than window for alerting.",
        },
        solution: {
          language: "bash",
          code: "cat > stream-choice.txt <<'EOF'\ntrigger 1 minute, output append with 30m watermark\nwindow 10:00-10:10 final when event time passes 10:40\ntrade-off: completeness vs alert delay, documented\nEOF\ncat stream-choice.txt",
          explanation: {
            ar: "نهائية متأخرة بالعلامة المائية ثمن اكتمال بيانات متأخرة.",
            en: "Watermark-delayed finality is the price of late-data completeness.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص تأخر تدفق",
          en: "Exercise: diagnose stream lag",
        },
        prompt: {
          ar: "مشغل كل 10 ثوانٍ ودفعات تستغرق 25 ثانية وحالة تنمو. شخّص وقدم ثلاث معالجات مرتبة بالأثر والكلفة.",
          en: "Trigger every 10 seconds, batches taking 25 seconds, state growing. Diagnose and give three treatments ordered by impact and cost.",
        },
        requirements: {
          ar: [
            "تشخيص تأخر متراكم صريح.",
            "معالجات: تبسيط/موارد/فترة/علامة مائية بترتيب مبرر.",
          ],
          en: [
            "Explicit accumulating-lag diagnosis.",
            "Treatments: simplify/resources/interval/watermark in justified order.",
          ],
        },
        hint: {
          ar: "دفعة أطول من فترتها لا تلحق أبدًا؛ حالة بلا تحرير تنمو.",
          en: "A batch longer than its interval never catches up; unreleased state grows.",
        },
        solution: {
          language: "bash",
          code: "cat > lag.txt <<'EOF'\ndiagnosis: processing slower than arrival, lag compounds\n1 simplify query / trim state keys, add watermark\n2 more resources / better partitioning\n3 longer trigger interval if latency budget allows\nEOF\ncat lag.txt",
          explanation: {
            ar: "معالجة سبب البطء والحالة قبل إطالة الفترة وحدها.",
            en: "Treat slowness and state causes before merely lengthening interval.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Structured Streaming جدول ينمو بمحرك SQL ودفعات صغيرة بمشغلات.",
      "زمن حدث ونوافذ وعلامة مائية قرار اكتمال مقابل نهائية وذاكرة حالة.",
      "نقطة حفظ وضمان مرة واحدة منظومة مصدر وحالة ومصب معًا.",
      "وضع إخراج يرتبط بتجميع ومصب؛ اختيار خاطئ يضخم كتابة أو يُرفض.",
      "دفعات مجدولة تكفي غالبًا؛ التدفق عندما يكون الزمن هو المنتج.",
    ],
    takeawaysEn: [
      "Structured Streaming is a growing table on the SQL engine, micro-batches by triggers.",
      "Event time, windows, and watermark trade completeness vs finality and state memory.",
      "Checkpoint and exactly-once are a source-state-sink system together.",
      "Output mode ties to aggregation and sink; wrong choice inflates writes or is rejected.",
      "Scheduled batches often suffice; streaming when latency is the product.",
    ],
    glossary: [
      {
        term: "Structured Streaming",
        definition: {
          ar: "تدفق كجدول ينمو بمحرك Spark SQL.",
          en: "Streaming as a growing table on the Spark SQL engine.",
        },
      },
      {
        term: "المشغل (Trigger)",
        definition: {
          ar: "متى تنفذ دفعة صغيرة تدفقية.",
          en: "When a streaming micro-batch executes.",
        },
      },
      {
        term: "العلامة المائية (Watermark)",
        definition: {
          ar: "حد تأخر مقبول يغلق نوافذ ويحرر حالة.",
          en: "Acceptable lateness bound closing windows and freeing state.",
        },
      },
      {
        term: "زمن الحدث (Event Time)",
        definition: {
          ar: "وقت وقوع الحدث فعليًا لا وصوله.",
          en: "When the event actually occurred, not arrived.",
        },
      },
      {
        term: "مرة واحدة بالضبط (Exactly-Once)",
        definition: {
          ar: "ضمان منظومة مصدر وحالة ومصب لا خاصية وحيدة.",
          en: "System guarantee of source, state, and sink, not a lone feature.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تدفق تجريبي بمشغل ونقطة حفظ (شكل موثق)\nq=windowed.writeStream.outputMode('complete').format('console').trigger(processingTime='10 seconds').option('checkpointLocation','out/ckpt').start()",
    quiz: [
      {
        questionAr:
          "نافذة تنتهي 10:10 وعلامة مائية 30 دقيقة وإخراج append. متى تُكتب نهائيًا؟",
        questionEn:
          "Window ends 10:10, watermark 30 minutes, append output. When written finally?",
        optionsAr: [
          "عندما يتجاوز زمن الحدث المرئي 10:40 فيغلقها حد التأخر",
          "فور انتهاء النافذة 10:10 دائمًا، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "عند إعادة تشغيل الوظيفة فقط",
          "لا تُكتب أبدًا مع append",
        ],
        optionsEn: [
          "When seen event time passes 10:40, closing it by lateness bound",
          "Immediately at window end 10:10 always, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "Only on job restart",
          "Never with append",
        ],
        answer: 0,
        explanationAr: "append يكتب عند إغلاق العلامة المائية للنافذة.",
        explanationEn: "Append writes when the watermark closes the window.",
      },
      {
        questionAr: "دفعات تدفق 25 ثانية بمشغل 10 ثوانٍ تعني؟",
        questionEn:
          "Streaming batches of 25 seconds with a 10-second trigger mean?",
        optionsAr: [
          "أداء ممتازًا لأن الدفعة أكبر، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "تأخرًا متراكمًا لا يلحق بالمصدر ما لم يعالج السبب",
          "حالة محررة تلقائيًا",
          "ضمان مرة واحدة بالضبط",
        ],
        optionsEn: [
          "Excellent performance because batches are larger, however sources, schemas, table sizes, and key distributions change over time",
          "Accumulating lag never catching the source unless the cause is fixed",
          "Automatically freed state",
          "Exactly-once guarantee",
        ],
        answer: 1,
        explanationAr: "معالجة أبطأ من وصول تعني تراكمًا متزايدًا.",
        explanationEn:
          "Processing slower than arrival means compounding backlog.",
      },
      {
        questionAr: "أي منظومة تبرر ادعاء مرة واحدة بالضبط؟",
        questionEn: "Which system justifies an exactly-once claim?",
        optionsAr: [
          "مصدر مقبس ومصب وحدة تحكم",
          "أي كود تدفقي بلا نقطة حفظ، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
          "مصدر قابل لإعادة قراءة وحالة نقطة حفظ ومصب معاملاتي أو إزالة تكرار",
          "مشغل سريع جدًا فقط",
        ],
        optionsEn: [
          "Socket source and console sink",
          "Any streaming code without checkpoint, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
          "Replayable source, checkpointed state, transactional sink or deduplication",
          "A very fast trigger only",
        ],
        answer: 2,
        explanationAr: "الضمان خاصية منظومة كاملة لا سطر كود.",
        explanationEn:
          "The guarantee is a whole-system property, not a code line.",
      },
      {
        questionAr: "تقرير ساعي بمهلة دقائق. الاختيار الأبسط مهنيًا؟",
        questionEn:
          "Hourly report with minutes of slack. Simplest professional choice?",
        optionsAr: [
          "تدفق دائم بحالة مفتوحة",
          "نافذة بلا علامة مائية",
          "مصدر مقبس إنتاجي",
          "دفعات مجدولة كل ساعة",
        ],
        optionsEn: [
          "Always-on streaming with open state",
          "Window without watermark",
          "Production socket source",
          "Scheduled hourly batches",
        ],
        answer: 3,
        explanationAr: "لا عائد زمنيًا يستحق كلفة حالة وتشغيل دائم.",
        explanationEn:
          "No latency return justifies permanent state and running cost.",
      },
    ],
  },
  {
    slug: "performance-tuning-and-spark-ui",
    titleAr: "ضبط الأداء وواجهة Spark: تشخيص قبل دواء",
    titleEn: "Performance Tuning and the Spark UI: Diagnosis Before Medicine",
    summaryAr:
      "وظيفة بطيئة ليست لغزًا: واجهة Spark تعرض وظائف ومراحل ومهام وخلطًا وانسكابًا وجمع قمامة. تتعلم منهج تشخيص مرتبًا وضبط موارد وتقسيم وربط بقياس قبل وبعد.",
    summaryEn:
      "A slow job is not a mystery: the Spark UI shows jobs, stages, tasks, shuffle, spill, and garbage collection. Learn an ordered diagnostic method and tuning resources, partitioning, and joins with before/after measurement.",
    duration: "85 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    prerequisitesAr: [
      "تقسيم وخلط وربط وانحراف وتخزين مؤقت.",
      "قراءة explain أساسية.",
    ],
    prerequisitesEn: [
      "Partitioning, shuffle, joins, skew, caching.",
      "Basic explain reading.",
    ],
    objectivesAr: [
      "قراءة واجهة Spark: وظائف ومراحل ومهام وتوزيع أزمنة وخلط وانسكاب.",
      "تشخيص عنق زجاجة بترتيب: انحراف، خلط، تقسيم، ذاكرة، موارد، كود.",
      "ضبط منفذين وأنوية وذاكرة بلا إفراط أو خنق وبقياس أثر.",
      "استخدام AQE وتلميحات بحذر موثق ومراجعة دورية.",
      "إثبات تحسين بخط أساس ومقارنة نفس بيانات وظروف.",
    ],
    objectivesEn: [
      "Read the Spark UI: jobs, stages, tasks, time distribution, shuffle, spill.",
      "Diagnose bottlenecks in order: skew, shuffle, partitioning, memory, resources, code.",
      "Tune executors, cores, and memory without excess or choking, measuring impact.",
      "Use AQE and hints with documented caution and periodic review.",
      "Prove improvement with baseline and same-data, same-conditions comparison.",
    ],
    explanationAr: [
      "واجهة Spark (Spark UI) سجل تنفيذك الحي والتاريخي: وظائف (Jobs) أطلقتها أفعال، ومراحلها (Stages) ومهامها (Tasks)، ولكل مهمة زمن ومدخل وخلط مقروء ومكتوب وانسكاب (Spill) وزمن جمع قمامة (GC Time)، وصفحة SQL لخطط الاستعلامات، وبيئة الإعدادات، ومنفذون بذاكرة وتخزين. ابدأ من أطول مرحلة، ثم توزيع مهامها: وسيط مقابل أقصى يكشف انحرافًا، وبطء عام يكشف حجمًا أو خلطًا أو موارد.",
      "منهج التشخيص مرتب من الأرخص كشفًا: أولًا هل الخطة كما قصدت (explain: ربط وخلط ومسح)؟ ثانيًا انحراف مهمة عملاقة؟ ثالثًا خلط ضخم يمكن تقليله بمرشح وأعمدة وبث؟ رابعًا تقسيم مفتت أو عملاق؟ خامسًا انسكاب وجمع قمامة يدلان ضغط ذاكرة؟ سادسًا موارد غير كافية فعلًا؟ أخيرًا كود UDF غامض أو collect أو حلقات سائق. زيادة المنفذين قبل هذا الترتيب شراء أعمى.",
      "ضبط الموارد مقايضات: أنوية منفذ كثيرة توازٍ أعلى لكن ذاكرة لكل مهمة أقل وجمع قمامة أثقل؛ منفذون صغار كثر عزل أفضل وعبء تنسيق وبث مكرر. ذاكرة تنفيذ وتخزين تتقاسمان منفذًا؛ cache مفرط يخنق تنفيذًا. AQE يدمج أقسام خلط ويبدل ربطًا ويقسم انحرافًا أثناء التشغيل بإحصاءات فعلية، ففعّله وراقب قراراته. وكل ضبط تجربة: فرضية وخط أساس وتغيير واحد وقياس بنفس بيانات.",
    ],
    explanationEn: [
      "The Spark UI is your live and historical execution record: jobs launched by actions, their stages and tasks, each task's time, input, shuffle read/write, spill, and GC time, an SQL page for query plans, environment settings, and executors with memory and storage. Start from the longest stage, then its task distribution: median versus maximum reveals skew; uniform slowness reveals volume, shuffle, or resources.",
      "Diagnostic method ordered by cheapest detection: first, is the plan as intended (explain: joins, shuffle, scans)? Second, a giant skewed task? Third, huge shuffle reducible by filters, columns, broadcast? Fourth, fragmented or giant partitioning? Fifth, spill and GC signaling memory pressure? Sixth, genuinely insufficient resources? Last, opaque UDF code, collect, or driver loops. Adding executors before this order is blind buying.",
      "Resource tuning is trade-offs: many cores per executor raise parallelism but lower memory per task and heavier GC; many small executors isolate better with coordination and repeated broadcast overhead. Execution and storage memory share an executor; excessive cache chokes execution. AQE merges shuffle partitions, switches joins, and splits skew at runtime with real statistics — enable it and watch its decisions. Every tuning is an experiment: hypothesis, baseline, one change, same-data measurement.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اقرأ أطول مرحلة أولًا",
          en: "From zero: read the longest stage first",
        },
        paragraphs: {
          ar: [
            "تمرين قراءة بلا عنقود: وظيفة 30 دقيقة، مرحلة ربط 24 دقيقة، مهامها وسيط دقيقة وأقصى 20 دقيقة، خلط مقروء 80 غيغابايت، انسكاب عالٍ في المهمة القصوى. التشخيص: انحراف مفتاح ربط يخنق مهمة وذاكرتها، لا نقص منفذين عام. العلاج: قياس مفاتيح وتمليح أو عزل أو AQE انحراف، ثم إعادة قياس بنفس بيانات.",
            "غيّر الأرقام ذهنيًا: وسيط وأقصى متقاربان وكل المهام بطيئة وانسكاب عام؛ التشخيص ينتقل لحجم وخلط وذاكرة وموارد. توزيع الأزمنة بوصلة التشخيص الأولى.",
          ],
          en: [
            "A reading exercise without a cluster: 30-minute job, join stage 24 minutes, its tasks median 1 minute and maximum 20 minutes, shuffle read 80 GB, high spill in the maximum task. Diagnosis: join-key skew choking one task and its memory, not general executor shortage. Treatment: measure keys, salt or isolate or AQE skew handling, then remeasure on same data.",
            "Change numbers mentally: median and maximum close, all tasks slow, general spill; diagnosis shifts to volume, shuffle, memory, resources. Time distribution is the first diagnostic compass.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تشخيص توزيع أزمنة مهام بمحاكاة Python خالصة\ntask_minutes = [1,1,1,2,1,20,1,1]  # وسيط صغير وأقصى عملاق\nimport statistics\nprint("median", statistics.median(task_minutes), "max", max(task_minutes))\nprint("skew suspected:", max(task_minutes) > 5 * statistics.median(task_minutes))',
          explanation: {
            ar: "سطرًا سطرًا: (1) أزمنة مهام مرحلة. (2) استيراد إحصاء. (3) وسيط 1 وأقصى 20. (4) فجوة أكثر من خمسة أضعاف تشتبه انحرافًا يستحق قياس مفاتيح.",
            en: "Line by line: (1) stage task times. (2) import statistics. (3) median 1, maximum 20. (4) gap over fivefold suspects skew deserving key measurement.",
          },
          expectedOutput: "median 1.0 max 20\nskew suspected: True",
        },
      },
      {
        title: {
          ar: "ذاكرة المنفذ: تنفيذ وتخزين وجمع قمامة",
          en: "Executor memory: execution, storage, and garbage collection",
        },
        paragraphs: {
          ar: [
            "ذاكرة منفذ تتقاسمها مهام تنفيذ (خلط وتجميع وفرز) وبيانات مخزنة (cache وبث). انسكاب متكرر يعني أقسامًا أو تجميعات أكبر من حصة مهمة؛ جمع قمامة طويل يعني كائنات كثيرة وضغط كومة JVM. علاجات مرتبة: قلل حجم قسم بزيادة أقسام متوازنة، وقلل أعمدة وصفوف بمرشح مبكر، وحرر cache زائدًا، ثم زد ذاكرة منفذ أو قلل أنويته لترفع حصة مهمة، وقس كل تغيير.",
            "خطأ نفاد ذاكرة منفذ (OOM) قد يكون انحرافًا لا نقص ذاكرة عامًا؛ مهمة عملاقة وحدها تنهار بينما البقية مرتاحة. شخّص التوزيع قبل شراء ذاكرة للجميع.",
          ],
          en: [
            "Executor memory is shared by execution tasks (shuffle, aggregation, sort) and stored data (cache, broadcast). Repeated spill means partitions or aggregations larger than a task's share; long garbage collection means many objects and JVM heap pressure. Ordered cures: shrink partition size with more balanced partitions, trim columns and rows with early filters, release excess cache, then raise executor memory or lower its cores to raise per-task share — measuring each change.",
            "An executor out-of-memory error may be skew, not general memory shortage; one giant task collapses while others are comfortable. Diagnose distribution before buying memory for everyone.",
          ],
        },
        table: {
          title: {
            ar: "قرار: عرض في الواجهة وعلاجه الأول",
            en: "Decision: UI symptom and first treatment",
          },
          headers: {
            ar: ["العرض", "التشخيص الأرجح", "العلاج الأول"],
            en: ["Symptom", "Likely diagnosis", "First treatment"],
          },
          rows: [
            {
              cellsAr: [
                "أقصى مهمة أضعاف الوسيط",
                "انحراف مفتاح أو قسم عملاق",
                "قس مفاتيح وملّح أو اعزل أو AQE",
              ],
              cellsEn: [
                "Maximum task multiples of median",
                "Key skew or giant partition",
                "Measure keys; salt, isolate, or AQE",
              ],
            },
            {
              cellsAr: [
                "آلاف مهام بمللي ثانية",
                "تفتيت أقسام مفرط",
                "قلل أقسام خلط أو ادمج بـAQE/coalesce",
              ],
              cellsEn: [
                "Thousands of millisecond tasks",
                "Excessive partition fragmentation",
                "Reduce shuffle partitions or merge via AQE/coalesce",
              ],
            },
            {
              cellsAr: [
                "انسكاب عام وجمع قمامة طويل",
                "ضغط ذاكرة مهمة",
                "أقسام أصغر وأعمدة أقل وcache أقل ثم ذاكرة",
              ],
              cellsEn: [
                "General spill and long GC",
                "Task memory pressure",
                "Smaller partitions, fewer columns/cache, then memory",
              ],
            },
            {
              cellsAr: [
                "كل مهام بطيئة متوازنة وخلط ضخم",
                "حجم وخلط وموارد فعلية",
                "قلل خلطًا بمرشح وبث ثم موارد مقاسة",
              ],
              cellsEn: [
                "All tasks uniformly slow, huge shuffle",
                "Real volume, shuffle, resources",
                "Reduce shuffle via filters/broadcast, then measured resources",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجربة ضبط منضبطة: فرضية وتغيير واحد",
          en: "Disciplined tuning experiment: hypothesis and one change",
        },
        paragraphs: {
          ar: [
            "اكتب فرضية قابلة للدحض: «بث بعد المنتجات يلغي خلط وقائع 60 غيغابايت فينقص زمن مرحلة الربط». خط أساس بنفس بيانات وإعدادات، تغيير واحد، قياس زمن وخطة وخلط وانسكاب، قرار إبقاء أو تراجع موثق. تغيير خمسة إعدادات دفعة يجعل النجاح والفشل بلا سبب معروف ويزرع خرافات فريق.",
            "تلميحات ربط وتقسيم أدوات جراحية بمراجعة دورية؛ بيانات تنمو قد تجعل تلميح أمس خطأ اليوم. وثّق سبب التلميح وتاريخ مراجعته في الكود.",
          ],
          en: [
            "Write a falsifiable hypothesis: 'broadcasting the product dimension eliminates 60 GB facts shuffle, cutting join-stage time.' Baseline on same data and settings, one change, measure time, plan, shuffle, spill, documented keep-or-revert decision. Changing five settings at once leaves success and failure causeless and plants team myths.",
            "Join and partitioning hints are surgical tools needing periodic review; growing data can make yesterday's hint today's error. Document hint reason and review date in code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل تجربة ضبط: خط أساس وتغيير واحد وقياس (قالب)\nexperiment = {"hypothesis": "broadcast products cuts join shuffle",\n  "baseline_min": None, "after_min": None,\n  "baseline_shuffle_gb": None, "after_shuffle_gb": None,\n  "decision": "pending measurement on same data"}\nprint(experiment)',
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق قالب. (2-5) فرضية وقياسات قبل وبعد وقرار معلق بالقياس. املأ من واجهة Spark وتشغيلين بنفس بيانات.",
            en: "Line by line: (1) template comment. (2-5) hypothesis, before/after measurements, decision pending measurement. Fill from Spark UI and two same-data runs.",
          },
          expectedOutput:
            "{'hypothesis': 'broadcast products cuts join shuffle', ... 'decision': 'pending measurement on same data'}",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: زيادة منفذين قبل التشخيص شراء أعمى",
            en: "Warning: adding executors before diagnosis is blind buying",
          },
          body: {
            ar: "انحراف وخلط وتفتيت لا تعالجها موارد إضافية غالبًا؛ شخّص من الواجهة ثم اشترِ ما يعالج السبب.",
            en: "Skew, shuffle, and fragmentation are rarely cured by more resources; diagnose from the UI, then buy what treats the cause.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير إعدادات كثيرة دفعة واحدة",
          en: "Mistake: changing many settings at once",
        },
        body: {
          ar: "لا سبب معروف لنجاح أو فشل؛ فرضية وتغيير واحد وقياس بنفس بيانات.",
          en: "No known cause for success or failure; hypothesis, one change, same-data measurement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تلميحات أبدية بلا مراجعة نمو بيانات",
          en: "Mistake: eternal hints without data-growth review",
        },
        body: {
          ar: "بث صغير أمس قد يخنق اليوم؛ وثّق سببًا وتاريخ مراجعة وراقب أحجامًا.",
          en: "Yesterday's small broadcast may choke today; document reason and review date, monitor sizes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: علاج OOM منفذ بذاكرة للجميع قبل فحص انحراف",
          en: "Mistake: treating executor OOM with memory for all before checking skew",
        },
        body: {
          ar: "مهمة عملاقة وحدها قد تنهار؛ توزيع مهام ومفاتيح أولًا.",
          en: "One giant task alone may collapse; task and key distribution first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص مرحلة",
          en: "Exercise: diagnose a stage",
        },
        prompt: {
          ar: "مرحلة تجميع: 200 مهمة وسيطها 30 ثانية وأقصاها 35 ثانية، خلط 120 غيغابايت، انسكاب عام، أعمدة مدخلة 80 والمستخدم 5. شخّص وقدم علاجين مرتبين.",
          en: "Aggregation stage: 200 tasks median 30s max 35s, shuffle 120 GB, general spill, 80 input columns with 5 used. Diagnose and give two ordered treatments.",
        },
        requirements: {
          ar: [
            "تشخيص بلا انحراف: بطء عام وخلط وأعمدة زائدة.",
            "علاج تقليل أعمدة ومرشح ثم أقسام/ذاكرة بقياس.",
          ],
          en: [
            "Diagnosis without skew: uniform slowness, shuffle, excess columns.",
            "Treatment: trim columns/filter, then partitions/memory measured.",
          ],
        },
        hint: {
          ar: "تقارب وسيط وأقصى ينفي الانحراف غالبًا.",
          en: "Close median and maximum usually rules out skew.",
        },
        solution: {
          language: "bash",
          code: "cat > stage.txt <<'EOF'\nno skew: median~max, uniform spill, huge shuffle\n1 select 5 needed columns + early filter before shuffle\n2 rebalance partitions / executor memory, remeasure same data\nEOF\ncat stage.txt",
          explanation: {
            ar: "تقليل ما يعبر الخلط قبل شراء موارد لعبوره.",
            en: "Reduce what crosses shuffle before buying resources to cross it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم تجربة ضبط",
          en: "Exercise: design a tuning experiment",
        },
        prompt: {
          ar: "صمم تجربة لفرضية: رفع أقسام الخلط من 200 إلى 800 يقلل انسكاب تجميع 400 غيغابايت. اذكر خط أساس وتغييرًا وحيدًا ومقاييس وقرار إبقاء/تراجع.",
          en: "Design an experiment for the hypothesis: raising shuffle partitions 200 to 800 reduces spill in a 400 GB aggregation. State baseline, single change, metrics, keep/revert decision.",
        },
        requirements: {
          ar: [
            "فرضية قابلة للدحض ومقاييس زمن وانسكاب وخلط.",
            "نفس بيانات وظروف في التشغيلين.",
          ],
          en: [
            "Falsifiable hypothesis and time/spill/shuffle metrics.",
            "Same data and conditions in both runs.",
          ],
        },
        hint: {
          ar: "تغيير واحد فقط بين تشغيلين وإلا ضاع السبب.",
          en: "One change only between runs or causality is lost.",
        },
        solution: {
          language: "bash",
          code: "cat > exp.txt <<'EOF'\nbaseline: 200 partitions, record time/spill/shuffle/task median-max\nchange: only shuffle.partitions=800, same data/resources\nkeep if time+spill improve without task fragmentation harm\nEOF\ncat exp.txt",
          explanation: {
            ar: "تجربة منضبطة تحول ضبطًا من خرافة إلى معرفة فريق.",
            en: "Disciplined experiment turns tuning from myth into team knowledge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ابدأ أطول مرحلة وتوزيع مهامها: وسيط مقابل أقصى بوصلة انحراف.",
      "تشخيص مرتب: خطة وانحراف وخلط وتقسيم وذاكرة وموارد وكود.",
      "انسكاب وجمع قمامة ضغط ذاكرة؛ مهمة عملاقة قد تكون انحرافًا لا نقصًا عامًا.",
      "AQE وتلميحات أدوات بمراقبة ومراجعة نمو بيانات دورية.",
      "كل ضبط تجربة: فرضية وخط أساس وتغيير واحد وقياس بنفس بيانات.",
    ],
    takeawaysEn: [
      "Start with longest stage and task distribution: median vs maximum is the skew compass.",
      "Ordered diagnosis: plan, skew, shuffle, partitioning, memory, resources, code.",
      "Spill and GC signal memory pressure; a giant task may be skew, not general shortage.",
      "AQE and hints are tools needing monitoring and periodic data-growth review.",
      "Every tuning is an experiment: hypothesis, baseline, one change, same-data measurement.",
    ],
    glossary: [
      {
        term: "واجهة Spark (Spark UI)",
        definition: {
          ar: "سجل وظائف ومراحل ومهام وخلط وانسكاب التنفيذ.",
          en: "Record of jobs, stages, tasks, shuffle, and spill in execution.",
        },
      },
      {
        term: "الانسكاب (Spill)",
        definition: {
          ar: "كتابة وسيطة للقرص عند ضيق ذاكرة مهمة.",
          en: "Intermediate disk writing under task-memory pressure.",
        },
      },
      {
        term: "جمع القمامة (Garbage Collection)",
        definition: {
          ar: "استرداد ذاكرة كائنات JVM وكلفته زمنًا.",
          en: "Reclaiming JVM object memory at time cost.",
        },
      },
      {
        term: "AQE",
        definition: {
          ar: "تنفيذ تكيفي يعدل خطة أثناء تشغيل بإحصاءات فعلية.",
          en: "Adaptive execution adjusting plan at runtime with real statistics.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس قبل تغيير لمقارنة عادلة.",
          en: "Pre-change measurement for fair comparison.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فجوة وسيط وأقصى تشتبه انحرافًا (Python خالصة)\nimport statistics\nt=[1,1,2,20,1]\nprint(statistics.median(t), max(t))",
    quiz: [
      {
        questionAr: "أطول مرحلة مهامها وسيط دقيقة وأقصى 20 دقيقة. أول تشخيص؟",
        questionEn:
          "Longest stage tasks median 1 minute, maximum 20 minutes. First diagnosis?",
        optionsAr: [
          "انحراف مفتاح أو قسم عملاق يخنق مهمة",
          "منفذون قليلون عمومًا حتمًا",
          "SQL أبطأ من API",
          "ذاكرة سائق فقط",
        ],
        optionsEn: [
          "Key skew or giant partition choking one task",
          "Certainly too few executors generally",
          "SQL slower than API",
          "Driver memory only",
        ],
        answer: 0,
        explanationAr: "فجوة توزيع الأزمنة علامة عدم توازن لا نقص عام.",
        explanationEn:
          "Time-distribution gap signals imbalance, not general shortage.",
      },
      {
        questionAr: "أي ترتيب تشخيص مهني لوظيفة بطيئة؟",
        questionEn: "Which diagnostic order is professional for a slow job?",
        optionsAr: [
          "منفذون أكثر ثم ذاكرة ثم تفكير",
          "خطة وانحراف وخلط وتقسيم وذاكرة ثم موارد وكود",
          "حذف cache دائمًا أولًا",
          "تلميحات عشوائية حتى تسرع",
        ],
        optionsEn: [
          "More executors, then memory, then thinking",
          "Plan, skew, shuffle, partitioning, memory, then resources and code",
          "Always delete cache first",
          "Random hints until it speeds up",
        ],
        answer: 1,
        explanationAr: "أرخص كشف وأعمق سبب قبل شراء موارد.",
        explanationEn:
          "Cheapest detection and deepest cause before buying resources.",
      },
      {
        questionAr: "انسكاب عام وجمع قمامة طويل ومهام متوازنة بطيئة. الأرجح؟",
        questionEn: "General spill, long GC, balanced slow tasks. Most likely?",
        optionsAr: [
          "انحراف مفتاح واحد فقط",
          "اسم وظيفة طويل",
          "ضغط ذاكرة مهمة وحجم خلط/أقسام يحتاج تقليلًا أو إعادة توازن",
          "عرض مؤقت مفقود",
        ],
        optionsEn: [
          "Single-key skew only",
          "Long job name",
          "Task memory pressure and shuffle/partition size needing reduction or rebalance",
          "Missing temporary view",
        ],
        answer: 2,
        explanationAr:
          "بطء عام متوازن مع انسكاب يعني ذاكرة وحجمًا لا مهمة شاذة.",
        explanationEn:
          "Uniform balanced slowness with spill means memory and volume, not an outlier task.",
      },
      {
        questionAr: "غيّرت خمسة إعدادات فتسارعت الوظيفة. مشكلة منهجية؟",
        questionEn:
          "You changed five settings and the job sped up. Methodological problem?",
        optionsAr: [
          "لا مشكلة ما دامت أسرع، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "AQE سيعكس كل شيء",
          "الواجهة ستحذف السجل",
          "لا تعرف أي تغيير سبب التحسين أو يضر لاحقًا",
        ],
        optionsEn: [
          "No problem while faster, because the default setting alone always suffices without tuning or monitoring",
          "AQE will reverse everything",
          "The UI will delete the record",
          "You do not know which change caused improvement or may harm later",
        ],
        answer: 3,
        explanationAr: "تغيير واحد وخط أساس يصنعان معرفة قابلة للصيانة.",
        explanationEn:
          "One change and a baseline create maintainable knowledge.",
      },
    ],
  },
  {
    slug: "data-quality-and-schema-evolution",
    titleAr: "جودة البيانات وتطور المخطط: خطوط لا تنشر قمامة",
    titleEn:
      "Data Quality and Schema Evolution: Pipelines That Do Not Publish Garbage",
    summaryAr:
      "خط سريع ينشر أرقامًا خاطئة أخطر من خط بطيء: عقود بيانات وفحوص جودة وحجر صفوف فاشلة وتطور مخطط مضبوط. تتعلم بوابات جودة قبل النشر لا اعتذارات بعده.",
    summaryEn:
      "A fast pipeline publishing wrong numbers is more dangerous than a slow one: data contracts, quality checks, quarantining failed rows, and controlled schema evolution. Learn quality gates before publishing, not apologies after.",
    duration: "80 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-data-sources.html",
    prerequisitesAr: [
      "مخطط صريح وفراغات وتنظيف موثق.",
      "كتابة مقسمة وطبقات جداول Delta/Iceberg كمفهوم.",
    ],
    prerequisitesEn: [
      "Explicit schema, nulls, documented cleaning.",
      "Partitioned writes and Delta/Iceberg table layers as concepts.",
    ],
    objectivesAr: [
      "تعريف عقد بيانات: مخطط وقواعد قيم وفرادة وحداثة ومالك.",
      "بناء فحوص جودة: اكتمال وصلاحية واتساق وفرادة وحدود توزيع.",
      "حجر صفوف فاشلة بمسار مراجعة بدل حذف صامت أو نشر فاسد.",
      "إدارة تطور مخطط: إضافة عمود وتغيير نوع وكسر توافق بوعي.",
      "وضع بوابة نشر توقف خطًا فاشل الجودة وتنبه مالكًا مسؤولًا.",
    ],
    objectivesEn: [
      "Define a data contract: schema, value rules, uniqueness, freshness, owner.",
      "Build quality checks: completeness, validity, consistency, uniqueness, distribution bounds.",
      "Quarantine failed rows with a review path instead of silent deletion or corrupt publishing.",
      "Manage schema evolution: adding columns, type changes, breaking compatibility consciously.",
      "Place a publishing gate stopping quality-failed pipelines and alerting a responsible owner.",
    ],
    explanationAr: [
      "عقد البيانات (Data Contract) اتفاق منتج ومستهلك: مخطط بأعمدة وأنواع، وقواعد قيم (مبلغ موجب وحالة من قائمة)، وفرادة مفتاح، وحداثة وصول، ومالك مسؤول عن كسر العقد. بلا عقد، كل تغيير مصدر مفاجأة تنكسر بها تقارير. الجودة ليست شعورًا؛ إنها قواعد قابلة للفحص الآلي بحدود قبول معلنة: نسبة فراغ قصوى، وصفوف مكررة صفر، وإيراد ضمن نطاق تاريخي معقول.",
      "فحوص الجودة أبعاد: اكتمال (Completeness: فراغات وصفوف مفقودة)، وصلاحية (Validity: أنواع وقيم مسموحة)، واتساق (Consistency: مجاميع قبل وبعد وعلاقات مفاتيح)، وفرادة (Uniqueness: لا تكرار مفتاح)، وحداثة (Freshness: أحدث بيانات ضمن مهلة)، وتوزيع (Distribution: انحراف مفاجئ عن نمط تاريخي). صفوف فاشلة تُحجر (Quarantine) بجدول جانبي بسبب فشل ووقت ومصدر، فينشر السليم ويُراجع الفاسد بدل حذف صامت يخفي مرض مصدر.",
      "تطور المخطط (Schema Evolution) حتمي: عمود جديد إضافة متوافقة غالبًا، وحذف عمود أو تغيير نوعه كسر يحتاج نسخة عقد ومهلة مستهلكين. طبقات Delta/Iceberg تدعم إضافة أعمدة بقواعد، لكن الحوكمة قرار فريق: من يوافق؟ وكيف يُعلن؟ ومتى تُحذف نسخة قديمة؟ بوابة نشر (Quality Gate) توقف خطًا تجاوز حدود فشل معلنة وتنبه مالكًا؛ نشر جزئي موثق خير من نشر فاسد كامل واثق.",
    ],
    explanationEn: [
      "A data contract is a producer-consumer agreement: schema with columns and types, value rules (positive amount, status from a list), key uniqueness, arrival freshness, and an owner responsible for contract breaks. Without a contract, every source change is a surprise breaking reports. Quality is not a feeling; it is automatically checkable rules with declared acceptance bounds: maximum null ratio, zero duplicate rows, revenue within a reasonable historical range.",
      "Quality checks have dimensions: completeness (nulls, missing rows), validity (types, allowed values), consistency (sums before/after, key relations), uniqueness (no key duplication), freshness (latest data within deadline), and distribution (sudden deviation from historical pattern). Failed rows are quarantined in a side table with failure reason, time, and source, so sound data publishes and corrupt data is reviewed instead of silent deletion hiding source disease.",
      "Schema evolution is inevitable: a new column is usually a compatible addition; dropping a column or changing its type is a break needing contract version and consumer grace period. Delta/Iceberg layers support column addition by rules, but governance is a team decision: who approves, how announced, when is an old version retired? A quality gate stops a pipeline exceeding declared failure bounds and alerts an owner; documented partial publishing beats confident fully-corrupt publishing.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحص وحجر في خط واحد",
          en: "From zero: check and quarantine in one pipeline",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) طلبات فيها سليم وسالب وحالة غريبة وفراغ مبلغ. (2) عمود سبب فشل بقواعد معلنة. (3) سليم بلا سبب ينشر. (4) فاشل بسبب يحجر. (5) عدّ كل مسار ونسبة فشل. توقع: سليم صفان وفاشل ثلاثة من خمسة، نسبة فشل 60% توقف بوابة نشر بحد 5% وتستدعي مالك مصدر.",
            "المخرجات متوقعة موثقة. غيّر حد البوابة وفكر: حد صفر مطلق قد يوقف عملًا لصف تافه، وحد متساهل ينشر مرضًا؛ الحد قرار مخاطر موثق بمالك.",
          ],
          en: [
            "An easy example line by line: (1) orders with sound, negative, strange-status, and null-amount rows. (2) failure-reason column by declared rules. (3) sound rows with no reason publish. (4) failed rows with reason quarantine. (5) count each path and failure ratio. Predict: 2 sound and 3 failed of 5; 60% failure stops a 5%-bound publishing gate and summons the source owner.",
            "Output is documented expected output. Change the gate bound and think: absolute zero may stop work for a trivial row; lax bound publishes disease; the bound is a documented risk decision with an owner.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("quality").getOrCreate()\ndf = spark.createDataFrame([\n    (1,"EG",120.0,"completed"),(2,"EG",-5.0,"completed"),\n    (3,"SA",200.0,"completed"),(4,"SA",50.0,"weird"),\n    (5,"EG",None,"completed")], ["id","country","amount","status"])\nchecked = df.withColumn("fail_reason",\n    F.when(F.col("amount").isNull(), "null_amount")\n     .when(F.col("amount") <= 0, "non_positive_amount")\n     .when(~F.col("status").isin("completed","cancelled","pending"), "bad_status"))\ngood = checked.filter(F.col("fail_reason").isNull())\nbad = checked.filter(F.col("fail_reason").isNotNull())\nprint("good", good.count(), "bad", bad.count())\nbad.select("id","fail_reason").show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-4) خمسة طلبات بثلاثة عيوب مقصودة. (5-8) سبب فشل بقواعد فراغ وسالب وحالة. (9-10) فصل سليم وفاشل. (11-12) عدّ وعرض حجر: سليم 2 وفاشل 3 بأسباب صريحة.",
            en: "Line by line: (1-4) five orders with three deliberate defects. (5-8) failure reason by null/negative/status rules. (9-10) split sound and failed. (11-12) count and quarantine show: 2 sound, 3 failed with explicit reasons.",
          },
          expectedOutput:
            "good 2 bad 3\n+---+-------------------+\n| id|        fail_reason|\n+---+-------------------+\n|  2|non_positive_amount|\n|  4|         bad_status|\n|  5|        null_amount|\n+---+-------------------+",
        },
      },
      {
        title: {
          ar: "فحوص توزيع واتساق: ما لا تراه قواعد الصف",
          en: "Distribution and consistency checks: what row rules miss",
        },
        paragraphs: {
          ar: [
            "كل صف سليم شكليًا لكن إيراد اليوم عُشر المعتاد: مصدر ناقص أو مرشح خاطئ أو عطلة حقيقية؟ فحص توزيع يقارن حجمًا ومجاميع ونسب حالات بنافذة تاريخية وينبه بانحراف يتجاوز حدًا. وفحص اتساق يقارن مجاميع قبل تحويل وبعده وعدد مفاتيح يتيمة بعد ربط. هذه فحوص منظومة تكشف أخطاء منطق لا عيوب صفوف فردية.",
            "حدود انحراف تحتاج موسمية واعية: إيراد عطلة منخفض طبيعيًا؛ حد أعمى ينبه كذبًا حتى يتجاهله الفريق، وتنبيه متجاهل أسوأ من غائب.",
          ],
          en: [
            "Every row formally sound but today's revenue is a tenth of usual: incomplete source, wrong filter, or real holiday? A distribution check compares volume, sums, and status ratios against a historical window and alerts beyond a bound. A consistency check compares sums before/after transformation and orphan-key counts after joins. These system checks catch logic errors, not individual row defects.",
            "Deviation bounds need seasonality awareness: holiday revenue is naturally low; a blind bound false-alerts until the team ignores it, and an ignored alert is worse than none.",
          ],
        },
        table: {
          title: {
            ar: "قرار: فحص جودة لهذا الخطر؟",
            en: "Decision: quality check for this risk?",
          },
          headers: {
            ar: ["الخطر", "الفحص", "التصرف عند فشل"],
            en: ["Risk", "Check", "Action on failure"],
          },
          rows: [
            {
              cellsAr: [
                "مبالغ فارغة أو سالبة تنشر",
                "صلاحية واكتمال صفوف",
                "حجر فاشل وبوابة نسبة فشل",
              ],
              cellsEn: [
                "Null or negative amounts publishing",
                "Row validity and completeness",
                "Quarantine failures, failure-ratio gate",
              ],
            },
            {
              cellsAr: [
                "مفتاح مكرر يضخم ربطًا",
                "فرادة مفتاح بعد",
                "أوقف نشرًا واصلح مصدرًا قبل ربط",
              ],
              cellsEn: [
                "Duplicated key inflating a join",
                "Dimension-key uniqueness",
                "Stop publishing, fix source before join",
              ],
            },
            {
              cellsAr: [
                "مصدر تأخر فتقرير قديم يبدو جديدًا",
                "حداثة أحدث طابع زمني",
                "تنبيه مالك ووسم تقرير بقدمه",
              ],
              cellsEn: [
                "Source delayed, stale report looks new",
                "Freshness of latest timestamp",
                "Alert owner, label report staleness",
              ],
            },
            {
              cellsAr: [
                "إيراد انهار لعُشر المعتاد بلا سبب",
                "توزيع مقابل تاريخ موسمي",
                "حقق قبل نشر ووثق سببًا حقيقيًا إن وجد",
              ],
              cellsEn: [
                "Revenue collapsed to a tenth unexplained",
                "Distribution vs seasonal history",
                "Investigate before publishing, document real cause if any",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تطور مخطط بلا كسر مستهلكين",
          en: "Schema evolution without breaking consumers",
        },
        paragraphs: {
          ar: [
            "إضافة عمود اختياري في النهاية توافقية غالبًا؛ إعادة تسمية أو حذف أو تضييق نوع كسر صريح. عملية آمنة: نسخة عقد جديدة، وإعلان مستهلكين ومهلة، وكتابة مزدوجة أو عرض توافق انتقالي، وفحص قراء قدامى، ثم إيقاف قديم بتاريخ معلن. طبقة جدول تدعم آلية التغيير لكنها لا تدير إعلانًا ومهلة ومسؤولية؛ الحوكمة بشرية.",
            "استنتاج مخطط تلقائي من مصدر متغير قد يبتلع كسرًا صامتًا بأنواع منقلبة؛ مخطط صريح بعقد يجعل الكسر صاخبًا مبكرًا وهو المطلوب.",
          ],
          en: [
            "Adding an optional column at the end is usually compatible; renaming, dropping, or narrowing a type is an explicit break. Safe process: new contract version, consumer announcement and grace period, dual writing or transitional compatibility view, old-reader checks, then retiring the old on a declared date. A table layer supports change mechanics but does not manage announcement, grace, and responsibility; governance is human.",
            "Automatic schema inference from a changing source may silently swallow a break with flipped types; an explicit contract schema makes the break loud and early — which is the point.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بوابة نشر: نسبة فشل فوق حد معلن توقف الخط (منطق موثق)\ngood_n, bad_n, gate = 2, 3, 0.05\nratio = bad_n / (good_n + bad_n)\nprint(f"fail_ratio={ratio:.0%} gate={gate:.0%} publish={ratio <= gate}")\n# False هنا: حجر وتنبيه مالك بدل نشر فاسد واثق',
          explanation: {
            ar: "سطرًا سطرًا: (1) أعداد المثال وحد بوابة 5%. (2) نسبة فشل 60%. (3) طباعة قرار نشر False. (4) تعليق التصرف: حجر وتنبيه لا نشر.",
            en: "Line by line: (1) example counts and 5% gate bound. (2) failure ratio 60%. (3) print publish decision False. (4) action comment: quarantine and alert, not publish.",
          },
          expectedOutput: "fail_ratio=60% gate=5% publish=False",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف فاشل صامت يخفي مرض مصدر",
            en: "Warning: silently deleting failures hides source disease",
          },
          body: {
            ar: "احجر بسبب وعدّ ونبّه مالكًا؛ حذف صامت يجعل تقارير نظيفة وبيانات مريضة تتفاقم.",
            en: "Quarantine with reason, count, and alert an owner; silent deletion makes clean reports while sick data worsens.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر قبل فحص جودة ثم إصلاح تقارير لاحقًا",
          en: "Mistake: publishing before quality checks, fixing reports later",
        },
        body: {
          ar: "أرقام خاطئة تقود قرارات وثقة تنكسر؛ بوابة قبل نشر أرخص من اعتذار بعد.",
          en: "Wrong numbers drive decisions and break trust; a pre-publish gate is cheaper than a later apology.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود انحراف عمياء بلا موسمية",
          en: "Mistake: blind deviation bounds without seasonality",
        },
        body: {
          ar: "تنبيهات كاذبة تعلّم الفريق التجاهل؛ حدود واعية بتاريخ وموسم ومالك يستجيب.",
          en: "False alerts teach the team to ignore; bounds aware of history and season with a responding owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف عمود أو تغيير نوعه بلا نسخة عقد ومهلة",
          en: "Mistake: dropping or retyping a column without contract version and grace",
        },
        body: {
          ar: "مستهلكون ينكسرون صامتًا أو صاخبًا في إنتاج؛ تغيير كاسر عملية معلنة مجدولة.",
          en: "Consumers break silently or loudly in production; breaking change is an announced scheduled process.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم عقد بيانات",
          en: "Exercise: design a data contract",
        },
        prompt: {
          ar: "عقد جدول طلبات: اكتب مخططًا وقواعد قيم وفرادة وحداثة ومالكًا وحد بوابة فشل، في 8 بنود قابلة فحص آلي.",
          en: "Orders-table contract: write schema, value rules, uniqueness, freshness, owner, and failure-gate bound in 8 automatically checkable items.",
        },
        requirements: {
          ar: ["بنود قابلة فحص لا عبارات إنشائية.", "مالك وحد بوابة معلنان."],
          en: [
            "Checkable items, not essay statements.",
            "Declared owner and gate bound.",
          ],
        },
        hint: {
          ar: "كل بند يجب أن يتحول لاستعلام أو عدّ أو مقارنة زمن.",
          en: "Every item must become a query, count, or time comparison.",
        },
        solution: {
          language: "bash",
          code: "cat > contract.txt <<'EOF'\nschema: id long, country string, amount double, status string, ts timestamp\nrules: amount>0, status in list, country not null\nunique: id; freshness: max(ts) within 2h; owner: orders-team\ngate: fail ratio >1% stops publish, quarantine with reason\nEOF\ncat contract.txt",
          explanation: {
            ar: "عقد قابل فحص آلي ومسؤولية واضحة عند كسره.",
            en: "Automatically checkable contract with clear responsibility on break.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطط تطور مخطط كاسر",
          en: "Exercise: plan a breaking schema evolution",
        },
        prompt: {
          ar: "تريد تغيير amount من نص إلى double وحذف عمود legacy. خطط نسخة عقد وإعلانًا ومهلة وتوافقًا انتقاليًا وإيقافًا، بترتيب زمني.",
          en: "You want to change amount from text to double and drop a legacy column. Plan contract version, announcement, grace, transitional compatibility, and retirement in time order.",
        },
        requirements: {
          ar: [
            "خطوات مرتبة بمهلة مستهلكين.",
            "تمييز إضافة توافقية من كسر صريح.",
          ],
          en: [
            "Ordered steps with consumer grace period.",
            "Distinguish compatible addition from explicit break.",
          ],
        },
        hint: {
          ar: "جديد بجانب قديم أولًا، إيقاف قديم أخيرًا بتاريخ معلن.",
          en: "New beside old first, retire old last on a declared date.",
        },
        solution: {
          language: "bash",
          code: "cat > evolve.txt <<'EOF'\nv2 contract announced; amount_num double added beside amount text\nconsumers migrate in grace period; compatibility view provided\nchecks on old readers; legacy dropped on declared date after v2 adoption\nEOF\ncat evolve.txt",
          explanation: {
            ar: "كسر مخطط عملية مجدولة معلنة لا مفاجأة نشر.",
            en: "Schema break as announced scheduled process, not publishing surprise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عقد بيانات بمخطط وقواعد وفرادة وحداثة ومالك أساس الجودة.",
      "فحوص اكتمال وصلاحية واتساق وفرادة وحداثة وتوزيع بأبعاد كاملة.",
      "حجر فاشل بسبب وعدّ وتنبيه بدل حذف صامت أو نشر فاسد.",
      "بوابة نشر بحد فشل موثق توقف خطًا وتنبه مسؤولًا.",
      "تطور مخطط كاسر نسخة عقد ومهلة وتوافق انتقالي وإيقاف معلن.",
    ],
    takeawaysEn: [
      "A data contract with schema, rules, uniqueness, freshness, and owner is quality's foundation.",
      "Completeness, validity, consistency, uniqueness, freshness, and distribution checks in full dimensions.",
      "Quarantine failures with reason, count, and alert instead of silent deletion or corrupt publishing.",
      "A publishing gate with documented failure bound stops pipelines and alerts an owner.",
      "Breaking schema evolution means contract version, grace, transitional compatibility, declared retirement.",
    ],
    glossary: [
      {
        term: "عقد البيانات (Data Contract)",
        definition: {
          ar: "اتفاق مخطط وقواعد وحداثة ومالك بين منتج ومستهلك.",
          en: "Schema, rules, freshness, and owner agreement between producer and consumer.",
        },
      },
      {
        term: "الحجر (Quarantine)",
        definition: {
          ar: "عزل صفوف فاشلة بسبب للمراجعة بدل نشرها أو حذفها صامتًا.",
          en: "Isolating failed rows with reason for review instead of publishing or silently deleting.",
        },
      },
      {
        term: "بوابة الجودة (Quality Gate)",
        definition: {
          ar: "حد فشل معلن يوقف نشرًا وينبه مالكًا.",
          en: "Declared failure bound stopping publishing and alerting an owner.",
        },
      },
      {
        term: "الحداثة (Freshness)",
        definition: {
          ar: "مدى قرب أحدث بيانات من وقتها المتوقع.",
          en: "How close latest data is to its expected time.",
        },
      },
      {
        term: "تطور المخطط (Schema Evolution)",
        definition: {
          ar: "تغيير مخطط مضبوط بتوافق ونسخ ومهلة.",
          en: "Controlled schema change with compatibility, versions, and grace.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# حجر فاشل بسبب صريح (متوقع موثق)\nchecked=df.withColumn('fail_reason',F.when(F.col('amount').isNull(),'null_amount').when(F.col('amount')<=0,'non_positive'))\nbad=checked.filter(F.col('fail_reason').isNotNull())",
    quiz: [
      {
        questionAr: "صفوف فاشلة جودة في خط إنتاج. التصرف المهني؟",
        questionEn:
          "Quality-failed rows in a production pipeline. Professional action?",
        optionsAr: [
          "حجرها بسبب وعدّها وبوابة نسبة وتنبيه مالك",
          "نشرها كلها حفاظًا على الحجم",
          "حذفها صامتًا ونشر الباقي بلا أثر، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
          "تغيير قواعد الجودة لتطابق الفاسد",
        ],
        optionsEn: [
          "Quarantine with reason, count them, ratio gate, alert owner",
          "Publish all to preserve volume",
          "Delete silently and publish the rest without trace, while ignoring skew, shuffle, and executor and driver memory limits",
          "Change quality rules to match corrupt data",
        ],
        answer: 0,
        explanationAr: "حجر موثق ينشر السليم ويكشف مرض المصدر للعلاج.",
        explanationEn:
          "Documented quarantine publishes sound data and exposes source disease for cure.",
      },
      {
        questionAr: "كل صف سليم لكن إيراد اليوم عُشر المعتاد. أي فحص يكشفه؟",
        questionEn:
          "Every row sound but today's revenue a tenth of usual. Which check catches it?",
        optionsAr: [
          "صلاحية صف فردي فقط، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "توزيع مقابل تاريخ موسمي واتساق مجاميع",
          "فرادة مفتاح فقط",
          "نوع عمود فقط",
        ],
        optionsEn: [
          "Individual row validity only, in development, production, streaming, and batch alike, always",
          "Distribution vs seasonal history and sum consistency",
          "Key uniqueness only",
          "Column type only",
        ],
        answer: 1,
        explanationAr: "خطأ منظومة ومصدر ناقص تراه مقارنات توزيع لا قواعد صف.",
        explanationEn:
          "System error and incomplete source are seen by distribution comparison, not row rules.",
      },
      {
        questionAr: "إضافة عمود اختياري جديد في نهاية مخطط غالبًا؟",
        questionEn: "Adding a new optional column at schema end is usually?",
        optionsAr: [
          "كسرًا يحتاج إيقاف كل مستهلك، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "ممنوعًا في طبقات جداول",
          "تغييرًا متوافقًا مع إعلان وفحص قراء",
          "حذفًا ضمنيًا لعمود آخر",
        ],
        optionsEn: [
          "A break requiring stopping every consumer, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "Forbidden in table layers",
          "A compatible change with announcement and reader checks",
          "Implicit deletion of another column",
        ],
        answer: 2,
        explanationAr:
          "إضافة اختيارية توافقية؛ الحذف وإعادة التسمية وتضييق النوع كسر.",
        explanationEn:
          "Optional addition is compatible; dropping, renaming, narrowing type break.",
      },
      {
        questionAr: "بوابة فشل 1% ونسبة فشل اليوم 60%. قرار النشر؟",
        questionEn:
          "Failure gate 1% and today's failure ratio 60%. Publishing decision?",
        optionsAr: [
          "انشر كاملًا لأن الحجم مهم",
          "احذف الفاشل صامتًا وانشر بلا تنبيه",
          "اخفض الحد في الكود فورًا لتمرير اليوم، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "أوقف نشرًا واحجر ونبّه مالك مصدر وحقق",
        ],
        optionsEn: [
          "Publish fully because volume matters",
          "Silently delete failures and publish without alert",
          "Lower the bound in code immediately to pass today, however sources, schemas, table sizes, and key distributions change over time",
          "Stop publishing, quarantine, alert source owner, investigate",
        ],
        answer: 3,
        explanationAr: "بوابة معلنة تحمي مستهلكين من نشر فاسد واثق.",
        explanationEn:
          "A declared gate protects consumers from confident corrupt publishing.",
      },
    ],
  },
];
