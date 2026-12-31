import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "why-one-machine-fails-big-data",
    titleAr: "لماذا تفشل آلة واحدة؟ البيانات الضخمة (Big Data) من الصفر",
    titleEn: "Why One Machine Fails: Big Data from Zero",
    summaryAr:
      "تبدأ من سؤال بسيط: لماذا لا يكفي حاسوب قوي واحد؟ تتعلم خصائص البيانات الضخمة (الحجم والسرعة والتنوع)، وتحسب بيدك متى تنكسر الذاكرة والوقت، ثم ترى فكرة التوزيع (Distributed Computing) التي يقوم عليها Apache Spark كله.",
    summaryEn:
      "Start from a simple question: why is one powerful computer not enough? Learn the big-data characteristics (volume, velocity, variety), calculate by hand when memory and time break, then see the distributed-computing idea all of Apache Spark rests on.",
    duration: "70 دقيقة",
    source: "https://spark.apache.org/docs/latest/",
    prerequisitesAr: [
      "لا خلفية سابقة في البيانات الضخمة: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "أساسيات Python بسيطة (قوائم ودوال) تكفي؛ نراجعها عند الحاجة.",
    ],
    prerequisitesEn: [
      "No prior big-data background: every term is explained in Arabic and English at first use.",
      "Basic Python (lists and functions) is enough; we review it when needed.",
    ],
    objectivesAr: [
      "شرح خصائص البيانات الضخمة: الحجم (Volume) والسرعة (Velocity) والتنوع (Variety) بأمثلة محسوبة.",
      "حساب متى تتجاوز البيانات ذاكرة آلة واحدة ووقتها المقبول.",
      "التمييز بين التوسع العمودي (Scale Up) والتوسع الأفقي (Scale Out).",
      "وصف فكرة التقسيم (Partitioning): قطع البيانات ومعالجة كل قطعة بالتوازي.",
      "قراءة أول مثال موزع صغير وتوقع مخرجاته قبل تشغيله.",
    ],
    objectivesEn: [
      "Explain volume, velocity, and variety with calculated examples.",
      "Calculate when data exceeds one machine's memory and acceptable time.",
      "Distinguish scale up from scale out.",
      "Describe partitioning: splitting data and processing each piece in parallel.",
      "Read a first small distributed example and predict its output before running it.",
    ],
    explanationAr: [
      "تخيل متجرًا يسجل ألف طلب يوميًا؛ جدول صغير في Excel يكفي. الآن تخيل منصة فيها مئة مليون مستخدم، كل نقرة ومشاهدة وشراء حدث (Event) يُسجل: مليارات الصفوف يوميًا. البيانات الضخمة (Big Data) ليست رقمًا سحريًا، بل اللحظة التي تصبح فيها البيانات أكبر أو أسرع أو أكثر تنوعًا مما تستطيع آلة واحدة تخزينه ومعالجته في وقت مقبول. عندها لا تنفع ترقية بسيطة؛ نحتاج طريقة عمل مختلفة.",
      "الخصائص الثلاث المشهورة: الحجم (Volume) أي كمية البيانات (تيرابايت وبتيابايت)، والسرعة (Velocity) أي معدل وصولها (أحداث كل ثانية يجب معالجتها فورًا أو قريبًا)، والتنوع (Variety) أي أشكالها: جداول منظمة، ونصوص، وصور، وسجلات (Logs) شبه منظمة بصيغة JSON. يضاف أحيانًا الصدق (Veracity: جودة البيانات وموثوقيتها) والقيمة (Value: الفائدة المستخرجة). ليست كل مشكلة كبيرة «ضخمة»: ملف 5 غيغابايت على حاسوب حديث مشكلة عادية.",
      "الحل هو الحوسبة الموزعة (Distributed Computing): بدل آلة واحدة عملاقة (التوسع العمودي Scale Up: ذاكرة ومعالج أكبر، وله سقف وسعر يتصاعد بسرعة)، نستخدم آلات كثيرة عادية تعمل معًا (التوسع الأفقي Scale Out). تُقسَّم البيانات إلى أجزاء (Partitions)، كل آلة تعالج جزأها بالتوازي، ثم تُدمج النتائج الجزئية. Apache Spark هو محرك (Engine) ينظم هذا العمل: يوزع المهام، ويعيد محاولة ما فشل، ويخفي عنك معظم تعقيد الشبكة. هذا الكورس يبني فهمك من هذه الفكرة حتى خط أنابيب إنتاجي كامل.",
    ],
    explanationEn: [
      "Imagine a shop recording a thousand orders a day; a small spreadsheet suffices. Now imagine a platform with a hundred million users where every click, view, and purchase is a recorded event: billions of rows daily. Big data is not a magic number; it is the moment data becomes larger, faster, or more varied than one machine can store and process in acceptable time. Then a simple upgrade stops helping; we need a different way of working.",
      "The famous three characteristics: volume (how much data — terabytes and petabytes), velocity (how fast it arrives — events per second needing immediate or near-immediate processing), and variety (its shapes: structured tables, text, images, semi-structured JSON logs). Sometimes veracity (quality and trustworthiness) and value (the benefit extracted) are added. Not every large problem is 'big': a 5 GB file on a modern computer is an ordinary problem.",
      "The answer is distributed computing: instead of one giant machine (scale up: more memory and CPU, with a ceiling and steeply rising price), use many ordinary machines working together (scale out). Data is split into partitions, each machine processes its piece in parallel, and partial results are merged. Apache Spark is an engine that organizes this work: it distributes tasks, retries failures, and hides most network complexity. This course builds your understanding from this idea to a full production pipeline.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: احسب نقطة الانكسار بيدك",
          en: "From zero: calculate the breaking point by hand",
        },
        paragraphs: {
          ar: [
            "مثال سهل أولًا، سطرًا سطرًا: (1) نفترض صف طلب واحدًا حجمه 200 بايت. (2) مئة مليون صف تعني 20 غيغابايت. (3) مليار صف يعني 200 غيغابايت، أكبر من ذاكرة معظم الخوادم. (4) وحتى لو اتسعت الذاكرة، قراءة 200 غيغابايت من قرص بسرعة 500 ميغابايت/ثانية تستغرق 400 ثانية لمسح واحد فقط. جرّب تغيير عدد الصفوف ولاحظ متى تتجاوز ذاكرة جهازك.",
            "تجهيز الأدوات لهذا الكورس: ثبّت Python 3.10+ وJava 17 (يحتاجه Spark لأنه يعمل على آلة جافا الافتراضية JVM)، ثم pip install pyspark. تحقق بـ python3 --version وjava -version. ملحوظة صدق مهمة: المخرجات في أمثلة Spark هنا «مخرجات متوقعة موثقة» من سلوك Spark المعروف، وستتحقق منها بنفسك عند التشغيل؛ أما الحسابات العددية فهي Python خالصة تعمل في أي مكان.",
          ],
          en: [
            "An easy example first, line by line: (1) assume one order row is 200 bytes. (2) A hundred million rows mean 20 GB. (3) A billion rows mean 200 GB, more than most servers' memory. (4) Even if memory fit, reading 200 GB from disk at 500 MB/s takes 400 seconds for a single scan. Change the row count and watch when you pass your own machine's memory.",
            "Tooling for this course: install Python 3.10+ and Java 17 (Spark needs it because it runs on the Java Virtual Machine, JVM), then pip install pyspark. Verify with python3 --version and java -version. An honesty note: Spark outputs in these examples are documented expected outputs from Spark's known behavior, which you will verify when you run them; the numeric calculations are plain Python that runs anywhere.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب حجم البيانات ووقت مسحها على آلة واحدة\nrow_bytes = 200                 # حجم صف طلب واحد بالبايت\nfor rows in [1_000_000, 100_000_000, 1_000_000_000]:\n    gb = rows * row_bytes / 1e9\n    scan_s = gb * 1000 / 500    # قرص يقرأ 500 ميغابايت/ثانية\n    print(f"rows={rows:,} size={gb:.0f}GB scan={scan_s:.0f}s")',
          explanation: {
            ar: "سطرًا سطرًا: (1) حجم الصف الافتراضي. (2) حلقة على ثلاثة أحجام. (3) الحجم بالغيغابايت. (4) وقت مسح واحد. (5) الطباعة: لاحظ أن مليار صف يحتاج 400 ثانية لمجرد القراءة مرة واحدة، قبل أي حساب.",
            en: "Line by line: (1) assumed row size. (2) loop over three scales. (3) size in GB. (4) one scan's time. (5) print: notice a billion rows need 400 seconds just to read once, before any computation.",
          },
          expectedOutput:
            "rows=1,000,000 size=0GB scan=0s\nrows=100,000,000 size=20GB scan=40s\nrows=1,000,000,000 size=200GB scan=400s",
        },
      },
      {
        title: {
          ar: "فكرة التوزيع: قسّم، عالج بالتوازي، ادمج",
          en: "The distribution idea: split, process in parallel, merge",
        },
        paragraphs: {
          ar: [
            "لو قسمنا مليار صف على 20 آلة، كل آلة تقرأ 10 غيغابايت فقط، والمسح ينتهي في نحو 20 ثانية بدل 400. هذا هو قلب Spark: التقسيم (Partition) وحدة العمل، وكل قسم يُعالج بمهمة (Task) مستقلة. لكن التوزيع ليس مجانيًا: تنسيق الآلات، ونقل البيانات عبر الشبكة (Shuffle)، وفشل آلة في المنتصف، كلها مشكلات جديدة يجب أن يحلها المحرك — وستتعلم كيف يحلها Spark درسًا بعد درس.",
            "متى لا تحتاج Spark؟ إذا كانت بياناتك بضع غيغابايت وتُعالج في دقائق على آلة واحدة بأدوات مثل Python وSQL، فالتوزيع تعقيد بلا فائدة. القاعدة المهنية: ابدأ بالأبسط، وانتقل للتوزيع عندما يثبت القياس أن آلة واحدة لا تكفي حجمًا أو سرعة أو موثوقية.",
          ],
          en: [
            "Split a billion rows across 20 machines and each reads only 10 GB; the scan finishes in about 20 seconds instead of 400. This is Spark's heart: the partition is the unit of work, each processed by an independent task. But distribution is not free: coordinating machines, moving data over the network (shuffle), and a machine failing midway are new problems the engine must solve — and you will learn how Spark solves them, lesson by lesson.",
            "When do you not need Spark? If your data is a few gigabytes processed in minutes on one machine with Python and SQL, distribution is complexity without benefit. The professional rule: start simplest, move to distribution when measurement proves one machine is not enough in size, speed, or reliability.",
          ],
        },
        table: {
          title: {
            ar: "قرار: آلة واحدة أم توزيع؟",
            en: "Decision: one machine or distribution?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات 2 غيغابايت وتقرير يومي في دقيقة",
                "آلة واحدة + SQL/Python",
                "الأبسط يكفي؛ التوزيع كلفة تنسيق بلا عائد",
              ],
              cellsEn: [
                "2 GB data, daily report in a minute",
                "One machine + SQL/Python",
                "Simplest suffices; distribution adds coordination cost with no return",
              ],
            },
            {
              cellsAr: [
                "500 غيغابايت تنمو شهريًا ومهلة ساعة",
                "Spark موزع",
                "المسح وحده يتجاوز المهلة على آلة واحدة",
              ],
              cellsEn: [
                "500 GB growing monthly, one-hour deadline",
                "Distributed Spark",
                "The scan alone exceeds the deadline on one machine",
              ],
            },
            {
              cellsAr: [
                "أحداث لحظية بملايين في الثانية",
                "معالجة تدفقية موزعة",
                "السرعة نفسها تتطلب توازيًا وفشلًا محتملًا",
              ],
              cellsEn: [
                "Real-time events, millions per second",
                "Distributed streaming",
                "Velocity itself demands parallelism and fault tolerance",
              ],
            },
            {
              cellsAr: [
                "جدول إعدادات صغير يُقرأ مع كل وظيفة",
                "يبقى صغيرًا ويُبث (Broadcast)",
                "توزيعه يضيف نقلًا شبكيًا بلا فائدة",
              ],
              cellsEn: [
                "Small config table read by every job",
                "Keep small, broadcast it",
                "Distributing it adds network transfer for nothing",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أول لمحة Spark: نفس الفكرة بكود قصير",
          en: "First glimpse of Spark: the same idea in short code",
        },
        paragraphs: {
          ar: [
            "هذا كود PySpark (واجهة Python لـSpark) سنشرحه بالتفصيل لاحقًا؛ الآن اقرأه كقصة: أنشئ جلسة (SparkSession) هي باب الدخول، اصنع جدولًا صغيرًا من 4 طلبات، اجمع المبلغ حسب الدولة، واعرض النتيجة. لاحظ أنك لم تذكر أي آلة أو شبكة: Spark يقرر التوزيع. على بيانات ضخمة يبقى الكود نفسه تقريبًا، وهذا سر قوة التجريد (Abstraction).",
            "المخرجات أدناه متوقعة موثقة: مصر 120+80=200، والسعودية 200+50=250. تحقق حسابيًا بنفسك أولًا، ثم شغّل الكود بعد التثبيت وقارن. عادة «توقع ثم تحقق» سترافقك في كل درس.",
          ],
          en: [
            "This is PySpark (Spark's Python API), explained in detail later; read it now as a story: create a session (SparkSession, the entry point), make a small table of 4 orders, sum amount by country, show the result. Notice you named no machine or network: Spark decides distribution. On huge data the code stays nearly identical — that is the power of abstraction.",
            "The output below is documented expected output: Egypt 120+80=200, Saudi Arabia 200+50=250. Verify by hand first, then run the code after installing and compare. The 'predict, then verify' habit will accompany every lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession\nfrom pyspark.sql import functions as F\n\nspark = SparkSession.builder.appName("first-look").master("local[*]").getOrCreate()\norders = spark.createDataFrame(\n    [(1, "Sara", "EG", 120.0), (2, "Omar", "EG", 80.0),\n     (3, "Lina", "SA", 200.0), (4, "Karim", "SA", 50.0)],\n    ["id", "customer", "country", "amount"])\n# التجميع حسب الدولة: Spark يوزع العمل على الأقسام تلقائيًا\norders.groupBy("country").agg(F.sum("amount").alias("total")).show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) استيراد الجلسة ودوال التجميع. (3) إنشاء جلسة محلية بكل الأنوية. (4-7) جدول 4 طلبات بأعمدة مسماة. (8) تجميع حسب الدولة وعرض المجموع؛ ترتيب الصفوف غير مضمون دون sort.",
            en: "Line by line: (1-2) import session and aggregate functions. (3) create a local session using all cores. (4-7) a 4-order table with named columns. (8) group by country and show totals; row order is not guaranteed without sort.",
          },
          expectedOutput:
            "+-------+-----+\n|country|total|\n+-------+-----+\n|     EG|200.0|\n|     SA|250.0|\n+-------+-----+",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فكّر بالأقسام لا بالصفوف",
            en: "Tip: think in partitions, not rows",
          },
          body: {
            ar: "من اليوم، كلما رأيت جدولًا ضخمًا اسأل: كم قسمًا؟ وكيف موزعة؟ هذا السؤال يفسر معظم أداء Spark لاحقًا.",
            en: "From today, whenever you see a huge table ask: how many partitions, and how distributed? That question explains most Spark performance later.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسمية أي بيانات كبيرة «ضخمة» واستخدام Spark فورًا",
          en: "Mistake: calling any large data 'big' and reaching for Spark immediately",
        },
        body: {
          ar: "ملف بضع غيغابايت يُعالج أسرع وأبسط على آلة واحدة؛ Spark يضيف بدء تشغيل وتنسيقًا يبطئ الأعمال الصغيرة.",
          en: "A few-gigabyte file is faster and simpler on one machine; Spark adds startup and coordination that slow small jobs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الظن أن التوسع العمودي حل دائم",
          en: "Mistake: believing scale up is a permanent fix",
        },
        body: {
          ar: "للذاكرة والمعالج سقف فيزيائي وسعر يتصاعد، وآلة واحدة نقطة فشل واحدة؛ النمو المستمر يفرض التوسع الأفقي.",
          en: "Memory and CPU have physical ceilings and rising prices, and one machine is a single point of failure; sustained growth forces scale out.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان كلفة الشبكة في التوزيع",
          en: "Mistake: forgetting network cost in distribution",
        },
        body: {
          ar: "نقل البيانات بين الآلات (Shuffle) قد يكون أبطأ من الحساب نفسه؛ التوزيع الذكي يقلل ما يتحرك.",
          en: "Moving data between machines (shuffle) can be slower than the computation itself; smart distribution minimizes what moves.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب نقطة انكسارك",
          en: "Exercise: calculate your breaking point",
        },
        prompt: {
          ar: "سجلات تطبيقك: 50 مليون حدث يوميًا، كل حدث 500 بايت، وتحتفظ بـ90 يومًا. احسب الحجم الكلي ووقت مسح واحد على قرص 500 ميغابايت/ثانية، وقرر: آلة واحدة أم توزيع؟",
          en: "Your app logs: 50 million events daily, 500 bytes each, retained 90 days. Compute total size and one scan's time on a 500 MB/s disk, then decide: one machine or distribution?",
        },
        requirements: {
          ar: [
            "حساب مكتوب بخطوات لا رقم نهائي فقط.",
            "قرار مبرر بالحجم والوقت معًا.",
          ],
          en: [
            "Written step-by-step calculation, not just a final number.",
            "A decision justified by both size and time.",
          ],
        },
        hint: {
          ar: "اضرب اليومي في أيام الاحتفاظ أولًا، ثم اقسم على سرعة القرص.",
          en: "Multiply daily volume by retention days first, then divide by disk speed.",
        },
        solution: {
          language: "python",
          code: '# 50 مليون حدث × 500 بايت × 90 يومًا\ngb = 50e6 * 500 * 90 / 1e9\nprint(f"size={gb:.0f}GB scan_min={gb*1000/500/60:.0f}")',
          explanation: {
            ar: "الحجم 2250 غيغابايت والمسح الواحد 75 دقيقة: توزيع واضح، لأن أي تحليل يحتاج مسحات متكررة.",
            en: "Size is 2250 GB and one scan takes 75 minutes: clearly distribution, since any analysis needs repeated scans.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الخصائص",
          en: "Exercise: classify the characteristics",
        },
        prompt: {
          ar: "صنّف كل حالة إلى حجم أو سرعة أو تنوع: (1) أرشيف صور 2 بيتابايت. (2) حساسات ترسل قراءة كل 100 مللي ثانية ويجب التنبيه فورًا. (3) بيانات من جداول ونصوص وصور وسجلات JSON معًا.",
          en: "Classify each case as volume, velocity, or variety: (1) a 2-petabyte photo archive. (2) sensors sending a reading every 100 ms needing instant alerts. (3) tables, text, images, and JSON logs together.",
        },
        requirements: {
          ar: [
            "تصنيف لكل حالة مع تعليل بسطر.",
            "مثال إضافي من عندك لكل خاصية.",
          ],
          en: [
            "A classification per case with one-line reasoning.",
            "One extra example of your own per characteristic.",
          ],
        },
        hint: {
          ar: "اسأل: المشكلة في الكمية أم المعدل أم الشكل؟",
          en: "Ask: is the problem amount, rate, or shape?",
        },
        solution: {
          language: "bash",
          code: "cat > vs.txt <<'EOF'\n1 volume   -> sheer stored amount (2 PB)\n2 velocity -> arrival rate + instant reaction\n3 variety  -> many shapes needing one pipeline\nEOF\ncat vs.txt",
          explanation: {
            ar: "التصنيف الصحيح يختار الأداة: الحجم يحتاج تخزينًا موزعًا، والسرعة معالجة تدفقية، والتنوع مخططات مرنة.",
            en: "Correct classification picks the tool: volume needs distributed storage, velocity streaming, variety flexible schemas.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البيانات الضخمة لحظة انكسار آلة واحدة حجمًا أو سرعة أو تنوعًا، لا رقم ثابت.",
      "التوسع الأفقي بآلات كثيرة عادية يتجاوز سقف التوسع العمودي وكلفته.",
      "القسم (Partition) وحدة العمل في Spark، والمهام تعالج الأقسام بالتوازي.",
      "التوزيع له كلفة شبكة وتنسيق؛ لا تستخدمه قبل أن يثبت القياس الحاجة.",
      "Spark يخفي التوزيع خلف كود قصير يبقى نفسه مع نمو البيانات.",
    ],
    takeawaysEn: [
      "Big data is the moment one machine breaks on volume, velocity, or variety — not a fixed number.",
      "Scale out with many ordinary machines beats scale up's ceiling and cost.",
      "The partition is Spark's unit of work; tasks process partitions in parallel.",
      "Distribution costs network and coordination; do not use it before measurement proves the need.",
      "Spark hides distribution behind short code that stays the same as data grows.",
    ],
    glossary: [
      {
        term: "البيانات الضخمة (Big Data)",
        definition: {
          ar: "بيانات تتجاوز قدرة آلة واحدة حجمًا أو سرعة أو تنوعًا.",
          en: "Data exceeding one machine's capacity in volume, velocity, or variety.",
        },
      },
      {
        term: "الحوسبة الموزعة (Distributed Computing)",
        definition: {
          ar: "معالجة مشتركة على آلات كثيرة تعمل كمنظومة واحدة.",
          en: "Joint processing across many machines acting as one system.",
        },
      },
      {
        term: "القسم (Partition)",
        definition: {
          ar: "جزء من البيانات يُعالج بمهمة مستقلة بالتوازي.",
          en: "A chunk of data processed by an independent parallel task.",
        },
      },
      {
        term: "التوسع الأفقي (Scale Out)",
        definition: {
          ar: "إضافة آلات جديدة بدل تكبير آلة واحدة.",
          en: "Adding more machines instead of enlarging one.",
        },
      },
      {
        term: "الخلط (Shuffle)",
        definition: {
          ar: "نقل البيانات عبر الشبكة لإعادة تجميعها حسب مفتاح.",
          en: "Moving data over the network to regroup it by key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أول نظرة: تجميع حسب الدولة (مخرجات متوقعة موثقة)\nfrom pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("demo").getOrCreate()\ndf = spark.createDataFrame([(1,\'EG\',120.0),(2,\'EG\',80.0),(3,\'SA\',200.0),(4,\'SA\',50.0)],["id","country","amount"])\ndf.groupBy("country").agg(F.sum("amount").alias("total")).show()  # EG=200, SA=250',
    quiz: [
      {
        questionAr:
          "بياناتك 3 غيغابايت وتقريرك اليومي ينتهي في 40 ثانية على حاسوبك. ما القرار المهني؟",
        questionEn:
          "Your data is 3 GB and the daily report finishes in 40 seconds on your computer. The professional decision?",
        optionsAr: [
          "البقاء على آلة واحدة حتى يثبت القياس الحاجة للتوزيع",
          "الانتقال فورًا إلى عنقود Spark من عشر آلات احتياطًا للمستقبل البعيد",
          "حذف نصف البيانات لتسريع التقرير أكثر",
          "شراء خادم بذاكرة مضاعفة عشر مرات فورًا",
        ],
        optionsEn: [
          "Stay on one machine until measurement proves distribution is needed",
          "Move immediately to a ten-machine Spark cluster just in case",
          "Delete half the data to speed the report further",
          "Buy a server with ten times the memory right away",
        ],
        answer: 0,
        explanationAr:
          "التوزيع كلفة تنسيق؛ يُستخدم عند انكسار آلة واحدة فعليًا لا احتياطًا.",
        explanationEn:
          "Distribution costs coordination; use it when one machine actually breaks, not just in case.",
      },
      {
        questionAr:
          "حساسات ترسل مليون قراءة في الثانية ويجب التنبيه خلال ثانية. أي خاصية تقود التصميم؟",
        questionEn:
          "Sensors send a million readings per second and alerts must fire within a second. Which characteristic drives design?",
        optionsAr: [
          "التنوع (Variety)",
          "السرعة (Velocity)",
          "الحجم (Volume)",
          "القيمة (Value)",
        ],
        optionsEn: ["Variety", "Velocity", "Volume", "Value"],
        answer: 1,
        explanationAr:
          "معدل الوصول ومهلة رد الفعل هما السرعة؛ تحتاج معالجة تدفقية.",
        explanationEn:
          "Arrival rate and reaction deadline are velocity; you need streaming.",
      },
      {
        questionAr: "ما وحدة العمل التي تعالجها مهمة (Task) واحدة في Spark؟",
        questionEn: "What unit of work does one Spark task process?",
        optionsAr: [
          "صف واحد فقط في كل مرة",
          "الجدول كله دائمًا مهما كبر حجمه وتعددت أقسامه",
          "قسم واحد (Partition) من البيانات",
          "قاعدة البيانات بأكملها",
        ],
        optionsEn: [
          "Exactly one row at a time",
          "Always the whole table however large and partitioned",
          "One partition of the data",
          "The entire database",
        ],
        answer: 2,
        explanationAr:
          "كل مهمة تعالج قسمًا؛ التوازي يأتي من تعدد الأقسام والمهام.",
        explanationEn:
          "Each task processes one partition; parallelism comes from many partitions and tasks.",
      },
      {
        questionAr:
          "لماذا لا يكفي التوسع العمودي (Scale Up) وحده للنمو المستمر؟",
        questionEn: "Why is scale up alone not enough for sustained growth?",
        optionsAr: [
          "لأنه ممنوع في مراكز البيانات الحديثة، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "لأنه يجعل الكود أطول دائمًا",
          "لأنه يلغي الحاجة إلى الشبكة تمامًا",
          "لسقف الذاكرة والمعالج وتصاعد السعر ونقطة الفشل الواحدة",
        ],
        optionsEn: [
          "Because modern data centers forbid it, because the default setting alone always suffices without tuning or monitoring",
          "Because it always makes code longer",
          "Because it removes the network entirely",
          "Memory/CPU ceilings, rising price, and a single point of failure",
        ],
        answer: 3,
        explanationAr:
          "آلة واحدة مهما كبرت لها حد فيزيائي واقتصادي وتظل نقطة فشل.",
        explanationEn:
          "One machine, however large, has physical and economic limits and stays a failure point.",
      },
    ],
  },
  {
    slug: "hadoop-hdfs-mapreduce-history",
    titleAr: "قبل Spark: Hadoop وHDFS وMapReduce بمدخل عملي",
    titleEn: "Before Spark: Hadoop, HDFS, and MapReduce, Practically",
    summaryAr:
      "لفهم Spark افهم ما جاء قبله: كيف خزّن HDFS الملفات الضخمة على آلات عادية بنسخ مكررة، وكيف عالج MapReduce البيانات بخطوتين، ولماذا كان بطيئًا على القرص فجاء Spark بالذاكرة. تاريخ قصير لكنه يفسر قرارات ما زلت تراها اليوم.",
    summaryEn:
      "To understand Spark, understand what came before: how HDFS stored huge files on ordinary machines with replicas, how MapReduce processed data in two steps, and why disk-bound slowness led to Spark's in-memory design. Short history that explains decisions you still see today.",
    duration: "65 دقيقة",
    source: "https://hadoop.apache.org/docs/stable/",
    prerequisitesAr: [
      "الدرس السابق: لماذا تفشل آلة واحدة وفكرة الأقسام.",
      "معنى ملف وكتلة تخزين بشكل عام.",
    ],
    prerequisitesEn: [
      "Previous lesson: why one machine fails and the partition idea.",
      "What a file and a storage block mean, generally.",
    ],
    objectivesAr: [
      "شرح كيف يقسم HDFS ملفًا إلى كتل (Blocks) ويكررها على عقد (Nodes) مختلفة.",
      "وصف دور العقدة الاسمية (NameNode) وعقد البيانات (DataNodes) وكلفة فقدانها.",
      "تتبع مثال عدّ كلمات كامل عبر Map ثم Shuffle ثم Reduce.",
      "تفسير لماذا كان MapReduce بطيئًا للعمل التكراري والتفاعلي.",
      "ربط إرث Hadoop بما يستخدمه Spark اليوم: تخزين موزع وصيغ ملفات.",
    ],
    objectivesEn: [
      "Explain how HDFS splits a file into blocks and replicates them across nodes.",
      "Describe the NameNode and DataNodes and the cost of losing them.",
      "Trace a full word-count example through Map, Shuffle, and Reduce.",
      "Explain why MapReduce was slow for iterative and interactive work.",
      "Connect Hadoop's legacy to what Spark uses today: distributed storage and file formats.",
    ],
    explanationAr: [
      "في أوائل الألفينات واجهت شركات الويب مشكلة الدرس الأول: فهارس وصفحات لا تتسع لها آلة. نشرت Google أوراقًا عن نظام ملفات موزع (GFS) ونموذج معالجة (MapReduce)، فبنى المجتمع مفتوح المصدر Hadoop تطبيقًا لهما. Hadoop ليس أداة واحدة بل منظومة: HDFS للتخزين الموزع، وMapReduce للمعالجة، وYARN لاحقًا لإدارة الموارد. فهمه يفسر مصطلحات ما زالت في كل وثائق Spark.",
      "نظام ملفات Hadoop الموزع (HDFS) يقسم الملف إلى كتل (Blocks) كبيرة، افتراضيًا 128 ميغابايت، ويوزعها على عقد بيانات (DataNodes) مع نسخ مكررة (Replication) افتراضيًا 3 نسخ على آلات مختلفة. العقدة الاسمية (NameNode) تحفظ خريطة: أي كتلة على أي آلة، لكنها لا تحفظ البيانات نفسها. إذا ماتت آلة، بقيت نسختان أخريان، فيعيد النظام إنشاء النسخة الثالثة. الثمن: تخزين مضاعف ثلاث مرات، وNameNode نقطة حساسة تحتاج حماية خاصة.",
      "المعالجة بـMapReduce خطوتان: الخريطة (Map) تحول كل سجل إلى أزواج مفتاح-قيمة، ثم الخلط والفرز (Shuffle & Sort) يجمع قيم كل مفتاح معًا عبر الشبكة، ثم الاختزال (Reduce) يلخصها. النموذج بسيط وقابل للتوسع ومتسامح مع الفشل، لكن بين كل خطوتين تُكتب النتائج الوسيطة على القرص، فالخوارزميات التكرارية (تعلم آلة مثلًا) تدفع قراءة وكتابة في كل دورة، والاستعلام التفاعلي ينتظر دقائق. Spark وُلد ليعالج هذا بالذاكرة ورسم تنفيذ أذكى، مع بقاء HDFS وصيغ الملفات من إرث Hadoop حيًا حتى اليوم.",
    ],
    explanationEn: [
      "In the early 2000s web companies hit lesson one's problem: indexes and pages no machine could hold. Google published papers on a distributed file system (GFS) and a processing model (MapReduce), and the open-source community built Hadoop implementing both. Hadoop is not one tool but an ecosystem: HDFS for distributed storage, MapReduce for processing, and later YARN for resource management. Understanding it explains terms still present in every Spark document.",
      "HDFS splits a file into large blocks, 128 MB by default, and distributes them over DataNodes with replication, 3 copies by default on different machines. The NameNode keeps the map — which block lives where — but not the data itself. If a machine dies, two copies remain and the system recreates the third. The price: triple storage, and a NameNode that is a sensitive point needing special protection.",
      "MapReduce processing has two steps: Map turns each record into key-value pairs, Shuffle & Sort gathers each key's values together over the network, and Reduce summarizes them. The model is simple, scalable, and fault-tolerant, but intermediate results are written to disk between steps, so iterative algorithms (machine learning, say) pay read/write every round, and interactive queries wait minutes. Spark was born to fix this with memory and a smarter execution graph, while HDFS and file formats from Hadoop's legacy remain alive today.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: عدّ الكلمات بيدك عبر Map وReduce",
          en: "From zero: word count by hand through Map and Reduce",
        },
        paragraphs: {
          ar: [
            "المثال الكلاسيكي سهلًا سطرًا سطرًا بمحاكاة Python خالصة: (1) ثلاث جمل قصيرة كأنها ملفات على ثلاث آلات. (2) Map: كل كلمة تصبح زوجًا (كلمة، 1). (3) Shuffle: تجميع الواحدات حسب الكلمة. (4) Reduce: جمعها. لاحظ أن Spark لاحقًا سيفعل الفكرة نفسها بـgroupBy، لكن دون كتابة وسيطة على القرص بين كل خطوة.",
            "شغّل المحاكاة وغيّر جملة: أضف كلمة spark مرة رابعة وتوقع الناتج قبل التشغيل. هذه المحاكاة Python عادية تعمل الآن؛ كود Hadoop الحقيقي أطول بكثير (Java وملفات إعداد) ولا تحتاج تشغيله لفهم الفكرة.",
          ],
          en: [
            "The classic example, easy and line by line, as a plain-Python simulation: (1) three short sentences as if files on three machines. (2) Map: each word becomes a (word, 1) pair. (3) Shuffle: gather the ones by word. (4) Reduce: sum them. Notice Spark will later do the same idea with groupBy, but without intermediate disk writes between steps.",
            "Run the simulation and change a sentence: add the word spark a fourth time and predict the result before running. This simulation is ordinary Python that runs now; real Hadoop code is far longer (Java and config files) and you need not run it to grasp the idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة MapReduce لعدّ الكلمات بPython خالصة\nlines = ["spark is fast", "spark is big", "data is big"]\nmapped = [(w, 1) for line in lines for w in line.split()]  # Map\nshuffled = {}\nfor word, one in mapped:                                    # Shuffle\n    shuffled.setdefault(word, []).append(one)\nreduced = {w: sum(ones) for w, ones in shuffled.items()}    # Reduce\nprint(sorted(reduced.items()))',
          explanation: {
            ar: "سطرًا سطرًا: (1) ثلاث جمل. (2) Map ينتج زوجًا لكل كلمة. (3-5) Shuffle يجمع القيم حسب المفتاح. (6) Reduce يجمع. (7) طباعة مرتبة: spark مرتان وbig مرتان وis ثلاث وdata وfast مرة لكل منهما.",
            en: "Line by line: (1) three sentences. (2) Map emits a pair per word. (3-5) Shuffle groups values by key. (6) Reduce sums. (7) sorted print: spark twice, big twice, is three times, data and fast once each.",
          },
          expectedOutput:
            "[('big', 2), ('data', 1), ('fast', 1), ('is', 3), ('spark', 2)]",
        },
      },
      {
        title: {
          ar: "HDFS بالأرقام: كتل ونسخ وكلفة",
          en: "HDFS by the numbers: blocks, replicas, and cost",
        },
        paragraphs: {
          ar: [
            "ملف 1 تيرابايت بكتل 128 ميغابايت يعني نحو 8000 كتلة، وبنسخ ثلاثية يستهلك 3 تيرابايت فعليًا موزعة على العنقود. المقابل: فقدان أي آلة لا يفقد البيانات، وقراءة متوازية من آلات كثيرة. اليوم كثير من المنظومات تستبدل HDFS بتخزين كائنات سحابي (Object Storage مثل S3) مع بقاء فكرة الكتل والتقسيم، وسنقارن في درس صيغ الملفات.",
            "نقطة دقيقة: HDFS مصمم لملفات ضخمة تُكتب مرة وتُقرأ كثيرًا (Write Once, Read Many)، لا لتعديلات صغيرة عشوائية كقاعدة بيانات. اختيار التخزين حسب نمط الوصول درس يتكرر في هندسة البيانات كلها.",
          ],
          en: [
            "A 1 TB file with 128 MB blocks means about 8,000 blocks, and triple replication consumes 3 TB actually spread over the cluster. In return: losing any machine loses no data, and reads parallelize across many machines. Today many systems replace HDFS with cloud object storage (such as S3) while keeping the block/partition idea; we compare in the file-formats lesson.",
            "A precise point: HDFS is designed for huge files written once and read many times, not small random updates like a database. Choosing storage by access pattern is a lesson repeated across all data engineering.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أين تعيش البيانات الضخمة؟",
            en: "Decision: where does big data live?",
          },
          headers: {
            ar: ["الخيار", "يصلح عندما", "الحذر"],
            en: ["Option", "Fits when", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "HDFS على عنقودك",
                "ملفات ضخمة وقراءات مسحية متكررة قرب الحساب",
                "كلفة نسخ ثلاثية وإدارة NameNode",
              ],
              cellsEn: [
                "HDFS on your cluster",
                "Huge files, repeated scans near compute",
                "Triple-replication cost and NameNode care",
              ],
            },
            {
              cellsAr: [
                "تخزين كائنات سحابي S3",
                "فصل التخزين عن الحساب ومرونة توسع",
                "زمن وصول أعلى وطلبات مدفوعة",
              ],
              cellsEn: [
                "Cloud object storage (S3)",
                "Separating storage from compute, elastic scale",
                "Higher latency and per-request costs",
              ],
            },
            {
              cellsAr: [
                "قرص آلة واحدة",
                "بيانات صغيرة وتطوير محلي",
                "سقف حجم ونقطة فشل واحدة",
              ],
              cellsEn: [
                "One machine's disk",
                "Small data and local development",
                "Size ceiling and single failure point",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات علائقية",
                "معاملات وتعديلات صغيرة فورية",
                "مسح تحليلي ضخم يخنقها",
              ],
              cellsEn: [
                "Relational database",
                "Transactions and instant small updates",
                "Huge analytical scans choke it",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "لماذا جاء Spark؟ الذاكرة ورسم التنفيذ",
          en: "Why Spark came: memory and the execution graph",
        },
        paragraphs: {
          ar: [
            "في MapReduce كل وظيفة خطوتان وكتابة على القرص بينهما؛ خوارزمية تكرارية من 10 دورات تعني 10 وظائف وقراءات وكتابات كاملة. Spark يحتفظ بالبيانات الوسيطة في الذاكرة (In-Memory) متى أمكن، ويرسم خطة كاملة (DAG) قبل التنفيذ فيدمج خطوات كثيرة في مرور واحد. النتيجة العملية المشهورة: أسرع بعشرات المرات في أعمال تكرارية وتفاعلية، مع واجهات أبسط بـPython وSQL.",
            "لكن Spark لم يلغِ Hadoop: ما زال يقرأ من HDFS ويعمل فوق YARN في منظمات كثيرة، وصيغ مثل Parquet وُلدت في تلك المنظومة. التاريخ هنا ليس حنينًا؛ إنه خريطة للمصطلحات التي ستصادفها في الوثائق والوظائف.",
          ],
          en: [
            "In MapReduce every job is two steps with disk writes between; a 10-round iterative algorithm means 10 jobs and full reads/writes. Spark keeps intermediate data in memory when possible and draws a full plan (DAG) before executing, fusing many steps into one pass. The famous practical result: tens of times faster on iterative and interactive work, with simpler Python and SQL APIs.",
            "But Spark did not abolish Hadoop: it still reads from HDFS and runs on YARN in many organizations, and formats like Parquet were born in that ecosystem. History here is not nostalgia; it is a map of terms you will meet in documentation and job posts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نفس عدّ الكلمات بـSpark: خطوات مدمجة في خطة واحدة\nfrom pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("wc").getOrCreate()\ndf = spark.createDataFrame([("spark is fast",), ("spark is big",), ("data is big",)], ["line"])\nwords = df.select(F.explode(F.split("line", " ")).alias("word"))\nwords.groupBy("word").count().orderBy("word").show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة. (3) جدول الجمل الثلاث. (4) explode يفك كل جملة إلى صف لكل كلمة. (5) عدّ حسب الكلمة وترتيب وعرض: نفس ناتج المحاكاة لكن بخطة Spark.",
            en: "Line by line: (1-2) session. (3) table of the three sentences. (4) explode unpacks each sentence into one row per word. (5) count by word, order, show: same result as the simulation, via a Spark plan.",
          },
          expectedOutput:
            "+-----+-----+\n| word|count|\n+-----+-----+\n|  big|    2|\n| data|    1|\n| fast|    1|\n|   is|    3|\n|spark|    2|\n+-----+-----+",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملحوظة: المخرجات متوقعة موثقة",
            en: "Note: documented expected output",
          },
          body: {
            ar: "مخرجات Spark في هذا الكورس متوقعة من سلوكه الموثق؛ شغّلها بعد تثبيت Java وPySpark وقارن بنفسك.",
            en: "Spark outputs in this course are expected from its documented behavior; run them after installing Java and PySpark and compare yourself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار Hadoop وSpark بديلين متنافيين تمامًا",
          en: "Mistake: treating Hadoop and Spark as total rivals",
        },
        body: {
          ar: "Spark محرك معالجة قد يعمل فوق تخزين ومدير موارد من منظومة Hadoop؛ الطبقات مختلفة.",
          en: "Spark is a processing engine that may run over Hadoop-ecosystem storage and resource management; the layers differ.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الظن أن النسخ الثلاثية تعني ثلاث نسخ على الآلة نفسها",
          en: "Mistake: thinking triple replication means three copies on one machine",
        },
        body: {
          ar: "النسخ توزع على آلات مختلفة عمدًا؛ نسخ على آلة واحدة تموت معها كلها.",
          en: "Replicas deliberately spread across machines; copies on one machine all die with it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استخدام HDFS لتعديلات صغيرة متكررة",
          en: "Mistake: using HDFS for frequent small updates",
        },
        body: {
          ar: "HDFS للكتابة مرة والقراءة كثيرًا؛ التعديلات العشوائية تحتاج قاعدة بيانات أو صيغ جداول حديثة.",
          en: "HDFS is write-once/read-many; random updates need a database or modern table formats.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب كتل ملف ونسخه",
          en: "Exercise: compute a file's blocks and replicas",
        },
        prompt: {
          ar: "ملف سجلات 640 غيغابايت، كتلة 128 ميغابايت، نسخ 3. كم كتلة؟ وكم تخزينًا فعليًا يستهلك؟ وكم آلة على الأقل تحتاج حتى لا تجتمع نسختان من كتلة على آلة واحدة؟",
          en: "A 640 GB log file, 128 MB blocks, replication 3. How many blocks? How much actual storage? At least how many machines so no two replicas of a block share a machine?",
        },
        requirements: {
          ar: ["حساب بخطوات مع تحويل وحدات واضح.", "تعليل لعدد الآلات الأدنى."],
          en: [
            "Step-by-step calculation with clear unit conversion.",
            "Reasoning for the minimum machine count.",
          ],
        },
        hint: {
          ar: "حوّل الغيغابايت إلى ميغابايت أولًا (×1000 تقريبًا).",
          en: "Convert GB to MB first (roughly ×1000).",
        },
        solution: {
          language: "python",
          code: '# 640GB بكتل 128MB ونسخ ثلاثية\nblocks = 640_000 // 128\nprint(f"blocks={blocks} stored_gb={640*3} min_machines=3")',
          explanation: {
            ar: "5000 كتلة و1920 غيغابايت فعلية، و3 آلات على الأقل لتوزيع النسخ الثلاث.",
            en: "5,000 blocks and 1,920 GB actual, and at least 3 machines to spread the three replicas.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تتبع MapReduce يدويًا",
          en: "Exercise: trace MapReduce by hand",
        },
        prompt: {
          ar: "للجمل: «data data spark» و«spark data»: اكتب أزواج Map كلها، ثم تجميع Shuffle، ثم ناتج Reduce.",
          en: "For the sentences 'data data spark' and 'spark data': write all Map pairs, then the Shuffle grouping, then the Reduce result.",
        },
        requirements: {
          ar: ["المراحل الثلاث مكتوبة صراحة.", "ناتج نهائي مرتب أبجديًا."],
          en: [
            "All three stages written explicitly.",
            "Final result sorted alphabetically.",
          ],
        },
        hint: {
          ar: "كل ظهور كلمة زوج مستقل قبل التجميع.",
          en: "Each word occurrence is its own pair before grouping.",
        },
        solution: {
          language: "python",
          code: 'lines = ["data data spark", "spark data"]\nmapped = [(w, 1) for l in lines for w in l.split()]\nprint(mapped)\nfrom collections import Counter\nprint(sorted(Counter(w for w, _ in mapped).items()))',
          explanation: {
            ar: "Map خمسة أزواج، وReduce: data ثلاث وspark مرتان.",
            en: "Map gives five pairs; Reduce: data three, spark twice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "HDFS يقسم الملف كتلًا ويكررها على آلات مختلفة؛ NameNode يحفظ الخريطة.",
      "MapReduce: خريطة ثم خلط ثم اختزال، بسيط لكنه يكتب على القرص بين الخطوات.",
      "Spark جاء بالذاكرة ورسم تنفيذ كامل فسرّع العمل التكراري والتفاعلي.",
      "إرث Hadoop حي: تخزين موزع وYARN وصيغ ملفات يستخدمها Spark.",
      "اختر التخزين حسب نمط الوصول: مسح ضخم غير تعديل صغير فوري.",
    ],
    takeawaysEn: [
      "HDFS splits files into blocks replicated across machines; the NameNode keeps the map.",
      "MapReduce: map, shuffle, reduce — simple but disk-writing between steps.",
      "Spark brought memory and a full execution graph, speeding iterative and interactive work.",
      "Hadoop's legacy lives on: distributed storage, YARN, and file formats Spark uses.",
      "Choose storage by access pattern: huge scans differ from instant small updates.",
    ],
    glossary: [
      {
        term: "HDFS",
        definition: {
          ar: "نظام ملفات Hadoop الموزع: كتل مكررة على عقد كثيرة.",
          en: "Hadoop Distributed File System: replicated blocks over many nodes.",
        },
      },
      {
        term: "الكتلة (Block)",
        definition: {
          ar: "وحدة تقسيم الملف في HDFS، افتراضيًا 128 ميغابايت.",
          en: "HDFS file-splitting unit, 128 MB by default.",
        },
      },
      {
        term: "النسخ المكرر (Replication)",
        definition: {
          ar: "حفظ نسخ من كل كتلة على آلات مختلفة للنجاة من الفشل.",
          en: "Keeping copies of each block on different machines to survive failure.",
        },
      },
      {
        term: "العقدة الاسمية (NameNode)",
        definition: {
          ar: "خادم خريطة الكتل ومواقعها في HDFS.",
          en: "Server holding the map of blocks and their locations in HDFS.",
        },
      },
      {
        term: "MapReduce",
        definition: {
          ar: "نموذج معالجة: خريطة وخلط واختزال.",
          en: "Processing model: map, shuffle, reduce.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عدّ كلمات بمحاكاة MapReduce (Python خالصة)\nlines=["spark is fast","spark is big","data is big"]\nfrom collections import Counter\nprint(sorted(Counter(w for l in lines for w in l.split()).items()))',
    quiz: [
      {
        questionAr: "ماتت آلة تحمل كتل HDFS بنسخ ثلاثية. ماذا يحدث للبيانات؟",
        questionEn:
          "A machine holding HDFS blocks with triple replication dies. What happens to the data?",
        optionsAr: [
          "تبقى نسختان على آلتين أخريين ويعيد النظام إنشاء الثالثة",
          "تضيع البيانات نهائيًا لأن الآلة ماتت",
          "تتوقف كل القراءات حتى تعود الآلة نفسها",
          "تتحول البيانات تلقائيًا إلى قاعدة بيانات، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
        ],
        optionsEn: [
          "Two copies remain on other machines and the system recreates the third",
          "Data is lost forever because the machine died",
          "All reads stop until that exact machine returns",
          "Data automatically becomes a database, while ignoring skew, shuffle, and executor and driver memory limits",
        ],
        answer: 0,
        explanationAr: "النسخ على آلات مختلفة هي سبب نجاة البيانات من فشل آلة.",
        explanationEn:
          "Replicas on different machines are why data survives one machine's failure.",
      },
      {
        questionAr: "ما وظيفة NameNode الأساسية؟",
        questionEn: "What is the NameNode's core job?",
        optionsAr: [
          "تنفيذ حسابات MapReduce كلها بنفسه",
          "حفظ خريطة الكتل ومواقعها على العقد",
          "تخزين بيانات المستخدمين الفعلية كلها، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "ضغط الملفات قبل كتابتها",
        ],
        optionsEn: [
          "Running all MapReduce computation itself",
          "Keeping the map of blocks and their locations",
          "Storing all actual user data, in development, production, streaming, and batch alike, always",
          "Compressing files before writing",
        ],
        answer: 1,
        explanationAr:
          "NameNode للبيانات الوصفية والخريطة؛ البيانات على DataNodes.",
        explanationEn:
          "The NameNode holds metadata and the map; data lives on DataNodes.",
      },
      {
        questionAr: "لماذا كان MapReduce بطيئًا في تعلم الآلة التكراري؟",
        questionEn: "Why was MapReduce slow for iterative machine learning?",
        optionsAr: [
          "لأنه يعمل على آلة واحدة فقط دائمًا، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "لأنه لا يستطيع قراءة ملفات نصية",
          "لأنه يكتب النتائج الوسيطة على القرص بين كل دورة وأخرى",
          "لأنه يمنع استخدام Python نهائيًا",
        ],
        optionsEn: [
          "It always runs on exactly one machine, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "It cannot read text files",
          "It writes intermediate results to disk between every round",
          "It forbids Python entirely",
        ],
        answer: 2,
        explanationAr:
          "الكتابة والقراءة من القرص كل دورة هي الكلفة التي عالجها Spark بالذاكرة.",
        explanationEn:
          "Disk write/read every round is the cost Spark addressed with memory.",
      },
      {
        questionAr: "أي وصف أدق لعلاقة Spark بـHadoop؟",
        questionEn: "Which best describes Spark's relation to Hadoop?",
        optionsAr: [
          "Spark بديل كامل يلغي التخزين الموزع، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "Hadoop واجهة Python لـSpark",
          "Spark اسم آخر لـHDFS",
          "Spark محرك معالجة قد يعمل فوق تخزين ومدير موارد من منظومة Hadoop",
        ],
        optionsEn: [
          "Spark fully replaces distributed storage, however sources, schemas, table sizes, and key distributions change over time",
          "Hadoop is Spark's Python API",
          "Spark is another name for HDFS",
          "Spark is a processing engine that may run over Hadoop-ecosystem storage and resource management",
        ],
        answer: 3,
        explanationAr: "الطبقات مختلفة: معالجة فوق تخزين وإدارة موارد.",
        explanationEn:
          "Different layers: processing over storage and resource management.",
      },
    ],
  },
  {
    slug: "spark-architecture-driver-executors",
    titleAr: "معمارية Spark: السائق والمنفذون (Driver & Executors)",
    titleEn: "Spark Architecture: Driver and Executors",
    summaryAr:
      "من يقود ومن ينفذ؟ تتعلم أدوار السائق (Driver) والمنفذين (Executors) ومدير العنقود (Cluster Manager)، وكيف تتحول وظيفتك إلى مهام على أقسام، ولماذا جمع النتائج إلى السائق قد يقتل وظيفة سليمة.",
    summaryEn:
      "Who leads and who executes? Learn the roles of the driver, executors, and cluster manager, how your job becomes tasks over partitions, and why collecting results to the driver can kill a healthy job.",
    duration: "75 دقيقة",
    source: "https://spark.apache.org/docs/latest/cluster-overview.html",
    prerequisitesAr: [
      "الدرس الأول: الأقسام والتوازي.",
      "تشغيل مثال PySpark محلي أو قراءته بعناية.",
    ],
    prerequisitesEn: [
      "Lesson one: partitions and parallelism.",
      "Running a local PySpark example or reading it carefully.",
    ],
    objectivesAr: [
      "رسم معمارية Spark: سائق ومنفذون ومدير عنقود ومهام.",
      "شرح ما يفعله السائق: خطة وجدولة وتتبع، وما لا يجب أن يفعله.",
      "شرح حياة المنفذ (Executor): ذاكرة وأنوية ومهام متزامنة وذاكرة تخزين مؤقت.",
      "حساب عدد المهام من عدد الأقسام وتوقع التوازي الفعلي.",
      "تجنب collect على بيانات ضخمة واختيار بدائل آمنة.",
    ],
    objectivesEn: [
      "Draw Spark's architecture: driver, executors, cluster manager, tasks.",
      "Explain what the driver does — plan, schedule, track — and what it must not do.",
      "Explain an executor's life: memory, cores, concurrent tasks, cache.",
      "Compute task count from partition count and predict real parallelism.",
      "Avoid collect on huge data and choose safe alternatives.",
    ],
    explanationAr: [
      "كل تطبيق Spark له سائق (Driver): العملية التي تشغّل كودك الرئيسي، وتبني خطة التنفيذ، وتطلب موارد من مدير العنقود (Cluster Manager)، وتجدول المهام وتراقبها. السائق عقل العملية لا عضلاتها؛ ذاكرته محدودة نسبيًا، وموته يعني موت التطبيق كله. كودك الذي تكتبه في ملف Python يعمل على السائق، أما العمليات على الصفوف فتُرسل إلى المنفذين.",
      "المنفذون (Executors) عمليات على آلات العنقود، لكل منفذ ذاكرة وأنوية (Cores) محددة، ويشغّل مهام (Tasks) بالتوازي بعدد أنويته، ويحتفظ ببيانات مخزنة مؤقتًا (Cache) وبملفات الخلط. كل مهمة تعالج قسمًا واحدًا (Partition). فإذا كان جدولك 200 قسم ولديك 10 منفذين × 4 أنوية = 40 مهمة متزامنة، فالعمل يجري على دفعات: 200 مهمة في نحو 5 موجات. عدد الأقسام إذن قرار أداء أول.",
      "مدير العنقود يمنح الموارد ويراقب الآلات: قد يكون Spark Standalone أو YARN أو Kubernetes، ودرسنا التالي عنها. أما الخطر الأشهر للمبتدئ: collect() التي تسحب كل النتائج إلى ذاكرة السائق؛ على مليار صف ستنهار الذاكرة رغم أن العنقود سليم. البدائل: اكتب النتيجة إلى تخزين موزع، أو اعرض عينة بـshow، أو اجمع ملخصًا صغيرًا بعد تجميع. قاعدة: البيانات الضخمة تبقى موزعة، والسائق يستقبل ملخصات فقط.",
    ],
    explanationEn: [
      "Every Spark application has a driver: the process running your main code, building the execution plan, requesting resources from the cluster manager, and scheduling and monitoring tasks. The driver is the brain, not the muscle; its memory is relatively limited, and its death kills the whole application. The code in your Python file runs on the driver, while row operations are sent to executors.",
      "Executors are processes on cluster machines, each with defined memory and cores, running tasks in parallel up to its core count, holding cached data and shuffle files. Each task processes one partition. If your table has 200 partitions and you have 10 executors × 4 cores = 40 concurrent tasks, work runs in waves: 200 tasks in about 5 waves. Partition count is thus a first-order performance decision.",
      "The cluster manager grants resources and watches machines: Spark Standalone, YARN, or Kubernetes — our next lesson. The classic beginner danger: collect(), pulling all results into driver memory; on a billion rows memory collapses though the cluster is healthy. Alternatives: write results to distributed storage, show a sample, or collect a small summary after aggregation. Rule: big data stays distributed; the driver receives summaries only.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: من يعمل أين في كود قصير؟",
          en: "From zero: who works where in short code?",
        },
        paragraphs: {
          ar: [
            "اقرأ الكود سطرًا سطرًا وحدد مكان كل سطر: (1) إنشاء الجلسة على السائق. (2) تعريف الجدول خطة على السائق. (3) التجميع خطة أيضًا حتى الآن. (4) show فعل (Action) يطلق مهام على المنفذين ثم يعرض 20 صفًا كحد أقصى على السائق. التمييز بين «تعريف خطة» و«تنفيذ» هو درس الكسل القادم، لكن مكانه يبدأ هنا.",
            "على جهازك المحلي بـlocal[*] السائق والمنفذون في عملية واحدة تقريبًا، لكن الأدوار المنطقية نفسها. شغّل المثال إن ثبتّ Spark، أو تتبعه ذهنيًا؛ المخرجات متوقعة موثقة.",
          ],
          en: [
            "Read line by line and locate each: (1) session creation on the driver. (2) defining the table is a plan on the driver. (3) aggregation is still a plan. (4) show is an action launching tasks on executors, then displaying at most 20 rows on the driver. Distinguishing 'defining a plan' from 'executing' is the coming laziness lesson, but its place starts here.",
            "Locally with local[*], driver and executors are roughly one process, but logical roles are identical. Run it if you installed Spark, or trace mentally; output is documented expected output.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\n# السائق: ينشئ الجلسة ويبني الخطة\nspark = SparkSession.builder.master("local[*]").appName("arch").getOrCreate()\norders = spark.createDataFrame(\n    [(1, "EG", 120.0), (2, "EG", 80.0), (3, "SA", 200.0), (4, "SA", 50.0)],\n    ["id", "country", "amount"])\nsummary = orders.groupBy("country").agg(F.sum("amount").alias("total"))\n# الفعل: مهام على المنفذين، وعرض ملخص صغير على السائق\nsummary.show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة على السائق. (3-5) تعريف جدول وخطة تجميع دون تنفيذ. (6) show يطلق التنفيذ ويعرض صفين فقط. لاحظ أن الملخص صغير فآمن على السائق.",
            en: "Line by line: (1-2) session on driver. (3-5) table and aggregation plan, no execution. (6) show triggers execution and displays two rows. The summary is small, so safe on the driver.",
          },
          expectedOutput:
            "+-------+-----+\n|country|total|\n+-------+-----+\n|     EG|200.0|\n|     SA|250.0|\n+-------+-----+",
        },
      },
      {
        title: {
          ar: "حساب التوازي: أقسام ومهام وموجات",
          en: "Computing parallelism: partitions, tasks, and waves",
        },
        paragraphs: {
          ar: [
            "التوازي الفعلي = أصغر عددين: عدد الأقسام (المهام المتاحة) وعدد الأنوية الكلي (أماكن التنفيذ). 8 أقسام على 40 نواة يعني 32 نواة خاملة؛ و4000 قسم صغير على 40 نواة يعني عبء جدولة ومهام قصيرة كثيرة. الهدف العملي الشائع: مهام تستغرق ثواني إلى دقائق، وأقسام بعدد يملأ الأنوية موجات قليلة متوازنة.",
            "ذاكرة المنفذ تنقسم بين تنفيذ المهام وتخزين البيانات المؤقت؛ منفذ بذاكرة ضخمة وأنوية كثيرة قد يعاني جمع قمامة (Garbage Collection) طويلًا، ومنفذون صغار كثر يزيدون عبء التنسيق. ضبط الأحجام درس الأداء لاحقًا؛ الآن افهم المقايضة.",
          ],
          en: [
            "Real parallelism is the smaller of partition count (available tasks) and total cores (execution slots). 8 partitions on 40 cores leave 32 cores idle; 4,000 tiny partitions on 40 cores mean scheduling overhead and many short tasks. A common practical target: tasks lasting seconds to minutes, partitions filling cores in a few balanced waves.",
            "Executor memory splits between task execution and cached storage; a huge executor with many cores may suffer long garbage collection, while many tiny executors raise coordination overhead. Sizing is the later performance lesson; grasp the trade-off now.",
          ],
        },
        table: {
          title: {
            ar: "قرار: كم قسمًا ومنفذًا؟",
            en: "Decision: how many partitions and executors?",
          },
          headers: {
            ar: ["الحالة", "التشخيص", "التصرف"],
            en: ["Situation", "Diagnosis", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "8 أقسام و40 نواة وأغلب الوقت خامل",
                "توازٍ ناقص: مهام أقل من الأماكن",
                "زد الأقسام بإعادة تقسيم مدروسة",
              ],
              cellsEn: [
                "8 partitions, 40 cores, mostly idle",
                "Under-parallel: fewer tasks than slots",
                "Increase partitions with deliberate repartitioning",
              ],
            },
            {
              cellsAr: [
                "100 ألف قسم صغير ومهام بمللي ثانية",
                "عبء جدولة يبتلع العمل الحقيقي",
                "قلل الأقسام وادمج الملفات الصغيرة",
              ],
              cellsEn: [
                "100k tiny partitions, millisecond tasks",
                "Scheduling overhead swallows real work",
                "Reduce partitions, compact small files",
              ],
            },
            {
              cellsAr: [
                "مهمة واحدة تستغرق 90% من الوقت",
                "انحراف بيانات (Skew) في قسم واحد",
                "عالج المفتاح الساخن: ملح أو تقسيم",
              ],
              cellsEn: [
                "One task takes 90% of the time",
                "Data skew in one partition",
                "Handle the hot key: salting or splitting",
              ],
            },
            {
              cellsAr: [
                "collect تنهار بذاكرة السائق",
                "نتيجة ضخمة سُحبت للعقل لا العضلات",
                "اكتب موزعًا أو لخّص قبل الجمع",
              ],
              cellsEn: [
                "collect crashes driver memory",
                "Huge result pulled to brain, not muscle",
                "Write distributed or summarize before collecting",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فشل المنفذين والسائق: من ينجو؟",
          en: "Executor and driver failure: who survives?",
        },
        paragraphs: {
          ar: [
            "إذا مات منفذ أثناء مهمة، يعيد Spark جدولة مهامه على منفذين آخرين من خط النسب (Lineage) الذي يعرف كيف بُنيت البيانات؛ قد يضيع مخزون مؤقت فيُعاد حسابه. أما موت السائق فينهي التطبيق، لذلك في الإنتاج يُشغَّل السائق داخل العنقود (Cluster Mode) بمراقبة وإعادة تشغيل من مدير العنقود، لا على حاسوبك المحمول.",
            "هذه المرونة ليست سحرًا: إنها ثمرة أن الخطة والنسب عند السائق، والبيانات قابلة لإعادة الحساب من مصدرها. كلما طالت سلسلة إعادة الحساب، زادت كلفة الفشل؛ لذلك نقاط الحفظ (Checkpointing) في الوظائف الطويلة والتدفقية.",
          ],
          en: [
            "If an executor dies mid-task, Spark reschedules its tasks on other executors using lineage — knowing how data was built; cached data may be lost and recomputed. Driver death ends the application, so in production the driver runs inside the cluster (cluster mode) with monitoring and restart by the cluster manager, not on your laptop.",
            "This resilience is not magic: it follows from the plan and lineage living on the driver and data being recomputable from its source. Longer recomputation chains cost more on failure; hence checkpointing in long and streaming jobs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب موجات التنفيذ بPython خالصة\npartitions, executors, cores_each = 200, 10, 4\nslots = executors * cores_each\nwaves = -(-partitions // slots)  # قسمة بسقف\nprint(f"slots={slots} tasks={partitions} waves~{waves}")\n# أقسام أقل من الأنوية تعني خمولًا\nprint(f"idle_cores_with_8_partitions={slots - 8}")',
          explanation: {
            ar: "سطرًا سطرًا: (1) أرقام المثال. (2) أماكن تنفيذ متزامنة 40. (3) موجات بسقف القسمة = 5. (4-5) طباعة وإظهار أن 8 أقسام تترك 32 نواة خاملة.",
            en: "Line by line: (1) example numbers. (2) concurrent slots = 40. (3) waves via ceiling division = 5. (4-5) print, showing 8 partitions leave 32 cores idle.",
          },
          expectedOutput:
            "slots=40 tasks=200 waves~5\nidle_cores_with_8_partitions=32",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: collect على بيانات ضخمة",
            en: "Warning: collect on huge data",
          },
          body: {
            ar: "collect تسحب كل الصفوف لذاكرة السائق. استخدمها فقط بعد تجميع أو تحديد صغير معروف الحجم.",
            en: "collect pulls every row into driver memory. Use it only after aggregation or a known-small limit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتابة حلقة Python على الصفوف بعد collect لمعالجتها",
          en: "Mistake: looping in Python over rows after collect to process them",
        },
        body: {
          ar: "هذا يعيد العمل كله لآلة واحدة ويلغي التوزيع؛ عبّر عن العملية بتحويلات Spark.",
          en: "That pulls all work back to one machine and cancels distribution; express it as Spark transformations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض أن زيادة المنفذين تسرّع دائمًا",
          en: "Mistake: assuming more executors always speed things up",
        },
        body: {
          ar: "إن كانت الأقسام قليلة أو الخلط هو العنق، فمنفذون إضافيون خاملون أو يزيدون نقل الشبكة.",
          en: "If partitions are few or shuffle is the bottleneck, extra executors idle or add network transfer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل سائق إنتاجي من حاسوب محمول ينام وينقطع",
          en: "Mistake: running a production driver from a sleeping, disconnecting laptop",
        },
        body: {
          ar: "موت السائق موت التطبيق؛ الإنتاج يحتاج وضع عنقود ومراقبة وإعادة تشغيل.",
          en: "Driver death is application death; production needs cluster mode, monitoring, and restart.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب التوازي",
          en: "Exercise: compute the parallelism",
        },
        prompt: {
          ar: "جدول 96 قسمًا، و6 منفذين × 4 أنوية. كم مهمة متزامنة؟ وكم موجة تقريبًا؟ وماذا لو صارت الأقسام 12 فقط؟",
          en: "A table with 96 partitions, 6 executors × 4 cores. How many concurrent tasks? About how many waves? What if partitions drop to 12?",
        },
        requirements: {
          ar: ["حساب أماكن وموجات بخطوات.", "تعليل الخمول في الحالة الثانية."],
          en: [
            "Step-by-step slots and waves calculation.",
            "Explain idleness in the second case.",
          ],
        },
        hint: {
          ar: "الأماكن = منفذون × أنوية؛ الموجات = أقسام ÷ أماكن بسقف.",
          en: "Slots = executors × cores; waves = partitions ÷ slots, ceiling.",
        },
        solution: {
          language: "python",
          code: "slots = 6 * 4\nprint(slots, -(-96 // slots))   # 24 مكانًا و4 موجات\nprint('idle with 12 partitions:', slots - 12)",
          explanation: {
            ar: "24 مهمة متزامنة و4 موجات؛ وبـ12 قسمًا تبقى 12 نواة خاملة.",
            en: "24 concurrent tasks and 4 waves; with 12 partitions, 12 cores idle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح collect الخطرة",
          en: "Exercise: fix the dangerous collect",
        },
        prompt: {
          ar: "زميل كتب rows = df.collect() على جدول مليار صف ليحسب المجموع في Python. أعد كتابة الحل بتجميع Spark وجمع ملخص صغير فقط، واشرح الفرق.",
          en: "A colleague wrote rows = df.collect() on a billion-row table to sum in Python. Rewrite with Spark aggregation collecting only a small summary, and explain the difference.",
        },
        requirements: {
          ar: ["كود PySpark صحيح بالتجميع.", "شرح أين يحدث الحساب في كل نسخة."],
          en: [
            "Correct PySpark aggregation code.",
            "Explain where computation happens in each version.",
          ],
        },
        hint: {
          ar: "اجمع أولًا على المنفذين، ثم اجمع صفًا واحدًا.",
          en: "Aggregate first on executors, then collect one row.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\n# التجميع موزع على المنفذين، والسائق يستقبل صفًا واحدًا\ntotal = df.agg(F.sum("amount").alias("total")).collect()[0]["total"]\nprint(total)',
          explanation: {
            ar: "الحساب الثقيل موزع، والسائق يستقبل رقمًا واحدًا؛ لا انهيار ذاكرة.",
            en: "Heavy computation is distributed; the driver receives one number — no memory collapse.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السائق عقل: خطة وجدولة ومراقبة؛ المنفذون عضلات: مهام على أقسام.",
      "كل مهمة تعالج قسمًا؛ التوازي = الأصغر بين الأقسام والأنوية الكلية.",
      "موت منفذ يُعالج بإعادة جدولة من النسب؛ موت السائق ينهي التطبيق.",
      "collect على بيانات ضخمة تنهار بالسائق؛ لخّص أو اكتب موزعًا.",
      "مدير العنقود يمنح الموارد: Standalone أو YARN أو Kubernetes.",
    ],
    takeawaysEn: [
      "Driver is the brain: plan, schedule, monitor; executors are muscle: tasks over partitions.",
      "Each task processes one partition; parallelism is the smaller of partitions and total cores.",
      "Executor death is healed by rescheduling from lineage; driver death ends the app.",
      "collect on huge data crashes the driver; summarize or write distributed.",
      "The cluster manager grants resources: Standalone, YARN, or Kubernetes.",
    ],
    glossary: [
      {
        term: "السائق (Driver)",
        definition: {
          ar: "عملية كودك الرئيسي: خطة وجدولة ومراقبة.",
          en: "Your main-code process: plan, scheduling, monitoring.",
        },
      },
      {
        term: "المنفذ (Executor)",
        definition: {
          ar: "عملية على آلة عنقود تشغّل مهام بذاكرة وأنوية محددة.",
          en: "Cluster-machine process running tasks with defined memory and cores.",
        },
      },
      {
        term: "المهمة (Task)",
        definition: {
          ar: "وحدة تنفيذ تعالج قسمًا واحدًا.",
          en: "Execution unit processing one partition.",
        },
      },
      {
        term: "مدير العنقود (Cluster Manager)",
        definition: {
          ar: "يمنح الموارد ويراقب الآلات: YARN أو Kubernetes أو Standalone.",
          en: "Grants resources and watches machines: YARN, Kubernetes, or Standalone.",
        },
      },
      {
        term: "النسب (Lineage)",
        definition: {
          ar: "سجل كيف بُنيت البيانات لإعادة حسابها عند الفشل.",
          en: "Record of how data was built, to recompute it on failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# موجات تنفيذ: أقسام مقابل أنوية (Python خالصة)\npartitions, slots = 200, 10*4\nprint(f"tasks={partitions} slots={slots} waves~{-(-partitions//slots)}")',
    quiz: [
      {
        questionAr: "أين يعمل كودك الرئيسي الذي يبني الخطة ويجدول المهام؟",
        questionEn:
          "Where does your main code that builds the plan and schedules tasks run?",
        optionsAr: [
          "على السائق (Driver)",
          "على كل منفذ بالتساوي دائمًا",
          "داخل HDFS نفسه",
          "على آلة العميل الذي يقرأ النتيجة فقط",
        ],
        optionsEn: [
          "On the driver",
          "Equally on every executor, always",
          "Inside HDFS itself",
          "Only on the machine reading the result",
        ],
        answer: 0,
        explanationAr:
          "السائق يبني الخطة ويجدول؛ المنفذون ينفذون المهام على الأقسام.",
        explanationEn:
          "The driver builds the plan and schedules; executors run tasks over partitions.",
      },
      {
        questionAr: "جدول 8 أقسام وعنقود 40 نواة. ما المشكلة الأرجح؟",
        questionEn:
          "A table has 8 partitions and the cluster 40 cores. Most likely problem?",
        optionsAr: [
          "ذاكرة السائق ممتلئة حتمًا، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "32 نواة خاملة لقلة المهام المتاحة",
          "الخلط مستحيل رياضيًا",
          "المنفذون سيرفضون العمل",
        ],
        optionsEn: [
          "Driver memory is certainly full, even if that duplicates rows or publishes unreliable numbers to consumers",
          "32 cores idle for lack of available tasks",
          "Shuffle is mathematically impossible",
          "Executors will refuse to work",
        ],
        answer: 1,
        explanationAr: "المهام بعدد الأقسام؛ 8 مهام لا تملأ 40 مكان تنفيذ.",
        explanationEn:
          "Tasks equal partitions; 8 tasks cannot fill 40 execution slots.",
      },
      {
        questionAr: "مات منفذ في منتصف وظيفة. ماذا يفعل Spark غالبًا؟",
        questionEn: "An executor dies mid-job. What does Spark usually do?",
        optionsAr: [
          "ينقل كل البيانات إلى السائق ويكمل هناك",
          "ينهي التطبيق فورًا بلا أي محاولة إنقاذ",
          "يعيد جدولة مهامه على منفذين آخرين من النسب",
          "يحذف الجدول المصدر احتياطًا",
        ],
        optionsEn: [
          "Moves all data to the driver and continues there",
          "Ends the application immediately with no recovery attempt",
          "Reschedules its tasks on other executors from lineage",
          "Deletes the source table as a precaution",
        ],
        answer: 2,
        explanationAr:
          "إعادة الجدولة وإعادة الحساب من النسب هي تحمل الفشل الأساسي.",
        explanationEn:
          "Rescheduling and recomputation from lineage is core fault tolerance.",
      },
      {
        questionAr: "لماذا تنهار collect() على مليار صف رغم سلامة العنقود؟",
        questionEn:
          "Why does collect() collapse on a billion rows despite a healthy cluster?",
        optionsAr: [
          "لأن الشبكة تمنع أي نتيجة من العودة",
          "لأن المنفذين يرفضون إرسال الصفوف",
          "لأن Spark لا يعرف عدد الصفوف",
          "لأن كل الصفوف تُسحب إلى ذاكرة سائق واحدة محدودة",
        ],
        optionsEn: [
          "Because the network forbids any result returning",
          "Because executors refuse to send rows",
          "Because Spark does not know the row count",
          "Because every row is pulled into one limited driver memory",
        ],
        answer: 3,
        explanationAr: "العنقود موزع لكن وجهة collect آلة واحدة: السائق.",
        explanationEn:
          "The cluster is distributed but collect's destination is one machine: the driver.",
      },
    ],
  },
];
