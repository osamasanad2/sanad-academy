import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Big Data and Apache Spark lessons. */
export const bigDataSparkLessonInteractives: Record<string, LessonInteractive> =
  {
    "big-data-spark/why-one-machine-fails-big-data": {
      title: {
        ar: "محاكاة: من آلة واحدة إلى توزيع (One Machine to Distribution)",
        en: "Simulation: from one machine to distribution",
      },
      intro: {
        ar: "تابع مليار صف ينكسر على آلة واحدة ثم يتوزع أقسامًا على منفذين ويُدمج ملخصًا صغيرًا.",
        en: "Follow a billion rows breaking one machine, then splitting into partitions across executors and merging a small summary.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "بيانات ضخمة (Big Data)",
            en: "Big data",
          },
          role: {
            ar: "مليار صف، 200 غيغابايت",
            en: "A billion rows, 200 GB",
          },
          detail: {
            ar: "الحجم وحده يتجاوز ذاكرة آلة ووقت مسحها المقبول.",
            en: "Volume alone exceeds one machine's memory and acceptable scan time.",
          },
          examples: ["1B rows", "200GB"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "تقسيم (Partitioning)",
            en: "Partitioning",
          },
          role: {
            ar: "قطع متوازنة للعمل",
            en: "Balanced work chunks",
          },
          detail: {
            ar: "تُقطع البيانات أقسامًا، كل قسم وحدة مهمة مستقلة.",
            en: "Data is cut into partitions, each an independent task unit.",
          },
          examples: ["200 partitions"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "منفذون (Executors)",
            en: "Executors",
          },
          role: {
            ar: "معالجة متوازية",
            en: "Parallel processing",
          },
          detail: {
            ar: "منفذون كثر يعالجون أقسامًا معًا في موجات مهام.",
            en: "Many executors process partitions together in task waves.",
          },
          examples: ["40 cores", "tasks"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "خلط (Shuffle)",
            en: "Shuffle",
          },
          role: {
            ar: "تجميع حسب مفتاح",
            en: "Regroup by key",
          },
          detail: {
            ar: "عند التجميع تتحرك بيانات عبر الشبكة حسب الدولة؛ أغلى خطوة.",
            en: "On aggregation data moves over the network by country; the costliest step.",
          },
          examples: ["groupBy", "network"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "ملخص صغير (Summary)",
            en: "Summary",
          },
          role: {
            ar: "نتيجة للسائق",
            en: "Result to driver",
          },
          detail: {
            ar: "السائق يستقبل ملخصًا صغيرًا فقط، والبيانات الضخمة تبقى موزعة.",
            en: "The driver receives only a small summary; big data stays distributed.",
          },
          examples: ["EG=200", "SA=250"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · بيانات ضخمة (Big Data)",
            en: "1 · Big data",
          },
          body: {
            ar: "الحجم وحده يتجاوز ذاكرة آلة ووقت مسحها المقبول.",
            en: "Volume alone exceeds one machine's memory and acceptable scan time.",
          },
          nodeIndex: 0,
          payload: "1B rows",
        },
        {
          title: {
            ar: "2 · تقسيم (Partitioning)",
            en: "2 · Partitioning",
          },
          body: {
            ar: "تُقطع البيانات أقسامًا، كل قسم وحدة مهمة مستقلة.",
            en: "Data is cut into partitions, each an independent task unit.",
          },
          nodeIndex: 1,
          payload: "200 partitions",
        },
        {
          title: {
            ar: "3 · منفذون (Executors)",
            en: "3 · Executors",
          },
          body: {
            ar: "منفذون كثر يعالجون أقسامًا معًا في موجات مهام.",
            en: "Many executors process partitions together in task waves.",
          },
          nodeIndex: 2,
          payload: "40 cores",
        },
        {
          title: {
            ar: "4 · خلط (Shuffle)",
            en: "4 · Shuffle",
          },
          body: {
            ar: "عند التجميع تتحرك بيانات عبر الشبكة حسب الدولة؛ أغلى خطوة.",
            en: "On aggregation data moves over the network by country; the costliest step.",
          },
          nodeIndex: 3,
          payload: "groupBy",
        },
        {
          title: {
            ar: "5 · ملخص صغير (Summary)",
            en: "5 · Summary",
          },
          body: {
            ar: "السائق يستقبل ملخصًا صغيرًا فقط، والبيانات الضخمة تبقى موزعة.",
            en: "The driver receives only a small summary; big data stays distributed.",
          },
          nodeIndex: 4,
          payload: "EG=200",
        },
      ],
    },
    "big-data-spark/spark-architecture-driver-executors": {
      title: {
        ar: "محاكاة: سائق ومنفذون ومهام (Driver, Executors, Tasks)",
        en: "Simulation: driver, executors, and tasks",
      },
      intro: {
        ar: "من خطة على السائق إلى موارد مدير عنقود ومهام أقسام على منفذين ثم ملخص عائد.",
        en: "From a plan on the driver to cluster-manager resources, partition tasks on executors, and a returning summary.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "السائق (Driver)",
            en: "Driver",
          },
          role: {
            ar: "خطة وجدولة ومراقبة",
            en: "Plan, schedule, monitor",
          },
          detail: {
            ar: "كودك الرئيسي يبني خطة ويطلب موارد ويتابع مهام.",
            en: "Your main code builds the plan, requests resources, tracks tasks.",
          },
          examples: ["SparkSession", "DAG"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "مدير العنقود (Cluster Manager)",
            en: "Cluster manager",
          },
          role: {
            ar: "يمنح ذاكرة وأنوية",
            en: "Grants memory and cores",
          },
          detail: {
            ar: "YARN أو Kubernetes يخصص منفذين ويراقب آلات.",
            en: "YARN or Kubernetes allocates executors and watches machines.",
          },
          examples: ["YARN", "K8s"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "منفذون (Executors)",
            en: "Executors",
          },
          role: {
            ar: "عضلات التنفيذ",
            en: "Execution muscle",
          },
          detail: {
            ar: "كل منفذ بذاكرة وأنوية يشغل مهام متزامنة.",
            en: "Each executor with memory and cores runs concurrent tasks.",
          },
          examples: ["10 x 4 cores"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "مهام الأقسام (Tasks)",
            en: "Partition tasks",
          },
          role: {
            ar: "مهمة لكل قسم",
            en: "One task per partition",
          },
          detail: {
            ar: "200 قسم على 40 مكانًا يعني نحو 5 موجات تنفيذ.",
            en: "200 partitions on 40 slots means about 5 execution waves.",
          },
          examples: ["200 tasks", "5 waves"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "نتيجة آمنة (Safe Result)",
            en: "Safe result",
          },
          role: {
            ar: "ملخص لا كل الصفوف",
            en: "Summary, not all rows",
          },
          detail: {
            ar: "collect لملخص صغير فقط؛ الضخم يكتب موزعًا.",
            en: "collect only a small summary; huge results write distributed.",
          },
          examples: ["show", "write"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · السائق (Driver)",
            en: "1 · Driver",
          },
          body: {
            ar: "كودك الرئيسي يبني خطة ويطلب موارد ويتابع مهام.",
            en: "Your main code builds the plan, requests resources, tracks tasks.",
          },
          nodeIndex: 0,
          payload: "SparkSession",
        },
        {
          title: {
            ar: "2 · مدير العنقود (Cluster Manager)",
            en: "2 · Cluster manager",
          },
          body: {
            ar: "YARN أو Kubernetes يخصص منفذين ويراقب آلات.",
            en: "YARN or Kubernetes allocates executors and watches machines.",
          },
          nodeIndex: 1,
          payload: "YARN",
        },
        {
          title: {
            ar: "3 · منفذون (Executors)",
            en: "3 · Executors",
          },
          body: {
            ar: "كل منفذ بذاكرة وأنوية يشغل مهام متزامنة.",
            en: "Each executor with memory and cores runs concurrent tasks.",
          },
          nodeIndex: 2,
          payload: "10 x 4 cores",
        },
        {
          title: {
            ar: "4 · مهام الأقسام (Tasks)",
            en: "4 · Partition tasks",
          },
          body: {
            ar: "200 قسم على 40 مكانًا يعني نحو 5 موجات تنفيذ.",
            en: "200 partitions on 40 slots means about 5 execution waves.",
          },
          nodeIndex: 3,
          payload: "200 tasks",
        },
        {
          title: {
            ar: "5 · نتيجة آمنة (Safe Result)",
            en: "5 · Safe result",
          },
          body: {
            ar: "collect لملخص صغير فقط؛ الضخم يكتب موزعًا.",
            en: "collect only a small summary; huge results write distributed.",
          },
          nodeIndex: 4,
          payload: "show",
        },
      ],
    },
    "big-data-spark/lazy-evaluation-dag-jobs-stages-tasks": {
      title: {
        ar: "محاكاة: كسل ورسم تنفيذ ومراحل (Lazy DAG and Stages)",
        en: "Simulation: lazy DAG and stages",
      },
      intro: {
        ar: "تحويلات تبني خطة بصمت، وفعل يطلق وظيفة تنقسم مراحل بحدود خلط ومهام أقسام.",
        en: "Transformations silently build a plan; an action launches a job split into stages by shuffle boundaries and partition tasks.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "تحويلات كسولة (Transformations)",
            en: "Lazy transformations",
          },
          role: {
            ar: "filter وgroupBy خطة فقط",
            en: "filter/groupBy are plan only",
          },
          detail: {
            ar: "لا تنفيذ ولا أخطاء بيانات حتى فعل.",
            en: "No execution and no data errors until an action.",
          },
          examples: ["filter", "groupBy"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "رسم DAG",
            en: "DAG",
          },
          role: {
            ar: "خطة عمليات واعتماديات",
            en: "Operations and dependencies",
          },
          detail: {
            ar: "المحسّن يرى الخطة كاملة فيدمج ويدفع مرشحات.",
            en: "The optimizer sees the whole plan, fusing and pushing filters.",
          },
          examples: ["Catalyst", "explain"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "فعل (Action)",
            en: "Action",
          },
          role: {
            ar: "count يطلق وظيفة",
            en: "count launches a job",
          },
          detail: {
            ar: "الفعل يحول الخطة تنفيذًا فعليًا على منفذين.",
            en: "The action turns the plan into real execution on executors.",
          },
          examples: ["count", "show", "write"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "مراحل وخلط (Stages)",
            en: "Stages and shuffle",
          },
          role: {
            ar: "حدود إعادة توزيع",
            en: "Redistribution boundaries",
          },
          detail: {
            ar: "عمليات واسعة تخلط وتفصل مراحل تنتظر اكتمالها.",
            en: "Wide operations shuffle and separate stages awaiting completion.",
          },
          examples: ["Exchange", "shuffle"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "مهام (Tasks)",
            en: "Tasks",
          },
          role: {
            ar: "مهمة لكل قسم",
            en: "One task per partition",
          },
          detail: {
            ar: "كل مرحلة مهام متوازنة بعدد أقسامها.",
            en: "Each stage has balanced tasks equal to its partitions.",
          },
          examples: ["partitions", "parallel"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · تحويلات كسولة (Transformations)",
            en: "1 · Lazy transformations",
          },
          body: {
            ar: "لا تنفيذ ولا أخطاء بيانات حتى فعل.",
            en: "No execution and no data errors until an action.",
          },
          nodeIndex: 0,
          payload: "filter",
        },
        {
          title: {
            ar: "2 · رسم DAG",
            en: "2 · DAG",
          },
          body: {
            ar: "المحسّن يرى الخطة كاملة فيدمج ويدفع مرشحات.",
            en: "The optimizer sees the whole plan, fusing and pushing filters.",
          },
          nodeIndex: 1,
          payload: "Catalyst",
        },
        {
          title: {
            ar: "3 · فعل (Action)",
            en: "3 · Action",
          },
          body: {
            ar: "الفعل يحول الخطة تنفيذًا فعليًا على منفذين.",
            en: "The action turns the plan into real execution on executors.",
          },
          nodeIndex: 2,
          payload: "count",
        },
        {
          title: {
            ar: "4 · مراحل وخلط (Stages)",
            en: "4 · Stages and shuffle",
          },
          body: {
            ar: "عمليات واسعة تخلط وتفصل مراحل تنتظر اكتمالها.",
            en: "Wide operations shuffle and separate stages awaiting completion.",
          },
          nodeIndex: 3,
          payload: "Exchange",
        },
        {
          title: {
            ar: "5 · مهام (Tasks)",
            en: "5 · Tasks",
          },
          body: {
            ar: "كل مرحلة مهام متوازنة بعدد أقسامها.",
            en: "Each stage has balanced tasks equal to its partitions.",
          },
          nodeIndex: 4,
          payload: "partitions",
        },
      ],
    },
    "big-data-spark/partitioning-and-shuffle": {
      title: {
        ar: "محاكاة: أقسام وخلط وتوازن (Partitions and Shuffle)",
        en: "Simulation: partitions, shuffle, and balance",
      },
      intro: {
        ar: "أقسام عملاقة تخنق، ومفتتة تثقل جدولة، ومتوازنة تملأ أنوية بخلط محسوب.",
        en: "Giant partitions choke, fragmented ones burden scheduling, balanced ones fill cores with calculated shuffle.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "أقسام عملاقة (Giant)",
            en: "Giant partitions",
          },
          role: {
            ar: "أنوية خاملة ومهام طويلة",
            en: "Idle cores, long tasks",
          },
          detail: {
            ar: "8 أقسام على 40 نواة تترك 32 نواة بلا عمل.",
            en: "8 partitions on 40 cores leave 32 cores without work.",
          },
          examples: ["8 partitions"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "إعادة تقسيم (Repartition)",
            en: "Repartition",
          },
          role: {
            ar: "خلط كامل لتوازن",
            en: "Full shuffle for balance",
          },
          detail: {
            ar: "repartition يدفع خلطًا ليشتري توازيًا وتوازن حجم.",
            en: "repartition pays shuffle to buy parallelism and size balance.",
          },
          examples: ["repartition(320)"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "خلط مفتاح (Key Shuffle)",
            en: "Key shuffle",
          },
          role: {
            ar: "بيانات تعبر شبكة",
            en: "Data crosses network",
          },
          detail: {
            ar: "تجميع وربط يعيدان توزيعًا حسب مفتاح؛ قلل أعمدة وصفوفًا قبله.",
            en: "Aggregation and joins redistribute by key; trim columns and rows first.",
          },
          examples: ["groupBy", "join"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "مهام متوازنة (Balanced Tasks)",
            en: "Balanced tasks",
          },
          role: {
            ar: "ثوانٍ إلى دقائق",
            en: "Seconds to minutes",
          },
          detail: {
            ar: "وسيط وأقصى متقاربان علامة توازن صحي.",
            en: "Close median and maximum signal healthy balance.",
          },
          examples: ["median~max"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "دمج رخيص (Coalesce)",
            en: "Coalesce",
          },
          role: {
            ar: "تقليل ملفات صغيرة",
            en: "Reduce small files",
          },
          detail: {
            ar: "coalesce يدمج أقسامًا قبل كتابة بلا خلط كامل.",
            en: "coalesce merges partitions before writing without full shuffle.",
          },
          examples: ["coalesce(2)"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · أقسام عملاقة (Giant)",
            en: "1 · Giant partitions",
          },
          body: {
            ar: "8 أقسام على 40 نواة تترك 32 نواة بلا عمل.",
            en: "8 partitions on 40 cores leave 32 cores without work.",
          },
          nodeIndex: 0,
          payload: "8 partitions",
        },
        {
          title: {
            ar: "2 · إعادة تقسيم (Repartition)",
            en: "2 · Repartition",
          },
          body: {
            ar: "repartition يدفع خلطًا ليشتري توازيًا وتوازن حجم.",
            en: "repartition pays shuffle to buy parallelism and size balance.",
          },
          nodeIndex: 1,
          payload: "repartition(320)",
        },
        {
          title: {
            ar: "3 · خلط مفتاح (Key Shuffle)",
            en: "3 · Key shuffle",
          },
          body: {
            ar: "تجميع وربط يعيدان توزيعًا حسب مفتاح؛ قلل أعمدة وصفوفًا قبله.",
            en: "Aggregation and joins redistribute by key; trim columns and rows first.",
          },
          nodeIndex: 2,
          payload: "groupBy",
        },
        {
          title: {
            ar: "4 · مهام متوازنة (Balanced Tasks)",
            en: "4 · Balanced tasks",
          },
          body: {
            ar: "وسيط وأقصى متقاربان علامة توازن صحي.",
            en: "Close median and maximum signal healthy balance.",
          },
          nodeIndex: 3,
          payload: "median~max",
        },
        {
          title: {
            ar: "5 · دمج رخيص (Coalesce)",
            en: "5 · Coalesce",
          },
          body: {
            ar: "coalesce يدمج أقسامًا قبل كتابة بلا خلط كامل.",
            en: "coalesce merges partitions before writing without full shuffle.",
          },
          nodeIndex: 4,
          payload: "coalesce(2)",
        },
      ],
    },
    "big-data-spark/joins-broadcast-sort-merge-skew": {
      title: {
        ar: "محاكاة: بث ودمج وانحراف ربط (Broadcast, Merge, Skew)",
        en: "Simulation: broadcast, merge, and join skew",
      },
      intro: {
        ar: "بعد صغير يبث بلا خلط وقائع، وكبيران يدمجان مرتبين، ومفتاح ساخن يملّح.",
        en: "A small dimension broadcasts with no facts shuffle, two large sides sort-merge, and a hot key gets salted.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "وقائع ضخمة (Facts)",
            en: "Huge facts",
          },
          role: {
            ar: "جدول كبير لا يخلط عبثًا",
            en: "Large table, avoid needless shuffle",
          },
          detail: {
            ar: "خلط الوقائع أغلى قرار؛ ابحث عن بث صغير أولًا.",
            en: "Shuffling facts is the costliest decision; look for small broadcast first.",
          },
          examples: ["2TB orders"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "بعد صغير (Dimension)",
            en: "Small dimension",
          },
          role: {
            ar: "200 صف منتجات",
            en: "200 product rows",
          },
          detail: {
            ar: "جدول صغير مقاس وفرادة مفتاحه مفحوصة قبل ربط.",
            en: "Measured-small table with key uniqueness checked before joining.",
          },
          examples: ["200 rows", "unique"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "بث (Broadcast)",
            en: "Broadcast",
          },
          role: {
            ar: "نسخة لكل منفذ",
            en: "Copy to every executor",
          },
          detail: {
            ar: "ربط محلي لكل قسم وقائع بلا خلطها عبر شبكة.",
            en: "Local join per facts partition without shuffling them over network.",
          },
          examples: ["broadcast()"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "دمج مرتب (Sort-Merge)",
            en: "Sort-merge",
          },
          role: {
            ar: "طرفان كبيران",
            en: "Two large sides",
          },
          detail: {
            ar: "خلط وفرز الطرفين بمفتاح يتسع لضخم متوازن.",
            en: "Shuffle and sort both sides by key, scaling for balanced huge data.",
          },
          examples: ["shuffle+sort"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "مفتاح ساخن (Hot Key)",
            en: "Hot key",
          },
          role: {
            ar: "عميل 40% من طلبات",
            en: "Customer with 40% of orders",
          },
          detail: {
            ar: "تمليح أو عزل أو AQE يقسم عبء مهمة عملاقة.",
            en: "Salting, isolation, or AQE splits the giant task load.",
          },
          examples: ["salting", "AQE"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · وقائع ضخمة (Facts)",
            en: "1 · Huge facts",
          },
          body: {
            ar: "خلط الوقائع أغلى قرار؛ ابحث عن بث صغير أولًا.",
            en: "Shuffling facts is the costliest decision; look for small broadcast first.",
          },
          nodeIndex: 0,
          payload: "2TB orders",
        },
        {
          title: {
            ar: "2 · بعد صغير (Dimension)",
            en: "2 · Small dimension",
          },
          body: {
            ar: "جدول صغير مقاس وفرادة مفتاحه مفحوصة قبل ربط.",
            en: "Measured-small table with key uniqueness checked before joining.",
          },
          nodeIndex: 1,
          payload: "200 rows",
        },
        {
          title: {
            ar: "3 · بث (Broadcast)",
            en: "3 · Broadcast",
          },
          body: {
            ar: "ربط محلي لكل قسم وقائع بلا خلطها عبر شبكة.",
            en: "Local join per facts partition without shuffling them over network.",
          },
          nodeIndex: 2,
          payload: "broadcast()",
        },
        {
          title: {
            ar: "4 · دمج مرتب (Sort-Merge)",
            en: "4 · Sort-merge",
          },
          body: {
            ar: "خلط وفرز الطرفين بمفتاح يتسع لضخم متوازن.",
            en: "Shuffle and sort both sides by key, scaling for balanced huge data.",
          },
          nodeIndex: 3,
          payload: "shuffle+sort",
        },
        {
          title: {
            ar: "5 · مفتاح ساخن (Hot Key)",
            en: "5 · Hot key",
          },
          body: {
            ar: "تمليح أو عزل أو AQE يقسم عبء مهمة عملاقة.",
            en: "Salting, isolation, or AQE splits the giant task load.",
          },
          nodeIndex: 4,
          payload: "salting",
        },
      ],
    },
    "big-data-spark/file-formats-parquet-delta-iceberg": {
      title: {
        ar: "محاكاة: قص أقسام وجدول بحيرة (Partition Pruning, Lakehouse)",
        en: "Simulation: partition pruning and lakehouse tables",
      },
      intro: {
        ar: "مرشح تاريخ يقص مجلدات، وParquet يقرأ أعمدة لازمة، وطبقة جدول تمنح لقطة ذرية.",
        en: "A date filter prunes folders, Parquet reads needed columns, and a table layer grants an atomic snapshot.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "استعلام مرشح (Query)",
            en: "Filtered query",
          },
          role: {
            ar: "تاريخ واحد ودولتان",
            en: "One date, two countries",
          },
          detail: {
            ar: "المستهلك يطلب يومًا واحدًا لا تاريخ الجدول كله.",
            en: "Consumer asks for one day, not the table's whole history.",
          },
          examples: ["date=2026-01-01"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "قص أقسام (Pruning)",
            en: "Partition pruning",
          },
          role: {
            ar: "تخطي مجلدات أخرى",
            en: "Skip other folders",
          },
          detail: {
            ar: "مجلدات تواريخ أخرى لا تفتح أصلًا بمرشح تقسيم.",
            en: "Other date folders never open under a partition filter.",
          },
          examples: ["partitionBy(date)"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "Parquet عمودي",
            en: "Columnar Parquet",
          },
          role: {
            ar: "أعمدة لازمة فقط",
            en: "Needed columns only",
          },
          detail: {
            ar: "قص أعمدة وضغط وإحصاءات تتخطى مجموعات غير مطابقة.",
            en: "Column pruning, compression, and statistics skip non-matching groups.",
          },
          examples: ["column pruning"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "طبقة جدول (Table Layer)",
            en: "Table layer",
          },
          role: {
            ar: "Delta أو Iceberg",
            en: "Delta or Iceberg",
          },
          detail: {
            ar: "سجل معاملات أو لقطات يمنح ذرية وسفرًا زمنيًا.",
            en: "Transaction log or snapshots grant atomicity and time travel.",
          },
          examples: ["ACID", "snapshot"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "نتيجة موثوقة (Trusted)",
            en: "Trusted result",
          },
          role: {
            ar: "نسخة كاملة لا خليط",
            en: "Complete version, no mixture",
          },
          detail: {
            ar: "قارئ يرى لقطة كاملة قديمة أو جديدة لا كتابة نصف مكتملة.",
            en: "Reader sees a complete old or new snapshot, never half-written data.",
          },
          examples: ["time travel"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · استعلام مرشح (Query)",
            en: "1 · Filtered query",
          },
          body: {
            ar: "المستهلك يطلب يومًا واحدًا لا تاريخ الجدول كله.",
            en: "Consumer asks for one day, not the table's whole history.",
          },
          nodeIndex: 0,
          payload: "date=2026-01-01",
        },
        {
          title: {
            ar: "2 · قص أقسام (Pruning)",
            en: "2 · Partition pruning",
          },
          body: {
            ar: "مجلدات تواريخ أخرى لا تفتح أصلًا بمرشح تقسيم.",
            en: "Other date folders never open under a partition filter.",
          },
          nodeIndex: 1,
          payload: "partitionBy(date)",
        },
        {
          title: {
            ar: "3 · Parquet عمودي",
            en: "3 · Columnar Parquet",
          },
          body: {
            ar: "قص أعمدة وضغط وإحصاءات تتخطى مجموعات غير مطابقة.",
            en: "Column pruning, compression, and statistics skip non-matching groups.",
          },
          nodeIndex: 2,
          payload: "column pruning",
        },
        {
          title: {
            ar: "4 · طبقة جدول (Table Layer)",
            en: "4 · Table layer",
          },
          body: {
            ar: "سجل معاملات أو لقطات يمنح ذرية وسفرًا زمنيًا.",
            en: "Transaction log or snapshots grant atomicity and time travel.",
          },
          nodeIndex: 3,
          payload: "ACID",
        },
        {
          title: {
            ar: "5 · نتيجة موثوقة (Trusted)",
            en: "5 · Trusted result",
          },
          body: {
            ar: "قارئ يرى لقطة كاملة قديمة أو جديدة لا كتابة نصف مكتملة.",
            en: "Reader sees a complete old or new snapshot, never half-written data.",
          },
          nodeIndex: 4,
          payload: "time travel",
        },
      ],
    },
    "big-data-spark/structured-streaming-overview": {
      title: {
        ar: "محاكاة: تدفق ونافذة وعلامة مائية (Stream, Window, Watermark)",
        en: "Simulation: stream, window, and watermark",
      },
      intro: {
        ar: "أحداث تصل، ونوافذ زمن حدث تجمع، وعلامة مائية تغلق وتحرر حالة، ونقطة حفظ تستأنف.",
        en: "Events arrive, event-time windows aggregate, a watermark closes and frees state, and a checkpoint resumes.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "أحداث واردة (Events)",
            en: "Incoming events",
          },
          role: {
            ar: "مصدر لا ينتهي",
            en: "Never-ending source",
          },
          detail: {
            ar: "Kafka أو ملفات تباعًا بزمن حدث فعلي لكل حدث.",
            en: "Kafka or arriving files, each event with real event time.",
          },
          examples: ["Kafka", "event_time"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "نافذة زمنية (Window)",
            en: "Time window",
          },
          role: {
            ar: "إيراد كل 10 دقائق",
            en: "Revenue per 10 minutes",
          },
          detail: {
            ar: "تجميع حدثي لا بزمن وصول مضطرب.",
            en: "Event-time aggregation, not jittery arrival time.",
          },
          examples: ["10 min"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "بيانات متأخرة (Late Data)",
            en: "Late data",
          },
          role: {
            ar: "حدث بعد إغلاق متوقع",
            en: "Event after expected close",
          },
          detail: {
            ar: "تأخر شبكة ومصادر حقيقة تصمم لها لا تفاجأ بها.",
            en: "Network and source lateness is a reality to design for, not surprise.",
          },
          examples: ["late 25m"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "علامة مائية (Watermark)",
            en: "Watermark",
          },
          role: {
            ar: "حد تأخر 30 دقيقة",
            en: "30-minute lateness bound",
          },
          detail: {
            ar: "تقبل حتى حد، ثم تغلق نافذة وتحرر حالتها.",
            en: "Accepts up to the bound, then closes window and frees state.",
          },
          examples: ["30 minutes"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "نقطة حفظ (Checkpoint)",
            en: "Checkpoint",
          },
          role: {
            ar: "استئناف بلا فقد",
            en: "Resume without loss",
          },
          detail: {
            ar: "تقدم وحالة محفوظة يعيدان تشغيلًا آمنًا ضمن ضمانات منظومة.",
            en: "Saved progress and state enable safe restart within system guarantees.",
          },
          examples: ["exactly-once system"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · أحداث واردة (Events)",
            en: "1 · Incoming events",
          },
          body: {
            ar: "Kafka أو ملفات تباعًا بزمن حدث فعلي لكل حدث.",
            en: "Kafka or arriving files, each event with real event time.",
          },
          nodeIndex: 0,
          payload: "Kafka",
        },
        {
          title: {
            ar: "2 · نافذة زمنية (Window)",
            en: "2 · Time window",
          },
          body: {
            ar: "تجميع حدثي لا بزمن وصول مضطرب.",
            en: "Event-time aggregation, not jittery arrival time.",
          },
          nodeIndex: 1,
          payload: "10 min",
        },
        {
          title: {
            ar: "3 · بيانات متأخرة (Late Data)",
            en: "3 · Late data",
          },
          body: {
            ar: "تأخر شبكة ومصادر حقيقة تصمم لها لا تفاجأ بها.",
            en: "Network and source lateness is a reality to design for, not surprise.",
          },
          nodeIndex: 2,
          payload: "late 25m",
        },
        {
          title: {
            ar: "4 · علامة مائية (Watermark)",
            en: "4 · Watermark",
          },
          body: {
            ar: "تقبل حتى حد، ثم تغلق نافذة وتحرر حالتها.",
            en: "Accepts up to the bound, then closes window and frees state.",
          },
          nodeIndex: 3,
          payload: "30 minutes",
        },
        {
          title: {
            ar: "5 · نقطة حفظ (Checkpoint)",
            en: "5 · Checkpoint",
          },
          body: {
            ar: "تقدم وحالة محفوظة يعيدان تشغيلًا آمنًا ضمن ضمانات منظومة.",
            en: "Saved progress and state enable safe restart within system guarantees.",
          },
          nodeIndex: 4,
          payload: "exactly-once system",
        },
      ],
    },
    "big-data-spark/performance-tuning-and-spark-ui": {
      title: {
        ar: "محاكاة: تشخيص واجهة Spark (Spark UI Diagnosis)",
        en: "Simulation: Spark UI diagnosis",
      },
      intro: {
        ar: "أطول مرحلة وتوزيع مهامها وخلط وانسكاب يقودون علاجًا مقاسًا لا شراء أعمى.",
        en: "Longest stage, its task distribution, shuffle, and spill lead to measured treatment, not blind buying.",
      },
      layout: "flow",
      nodes: [
        {
          id: "node-1",
          label: {
            ar: "أطول مرحلة (Longest Stage)",
            en: "Longest stage",
          },
          role: {
            ar: "24 من 30 دقيقة",
            en: "24 of 30 minutes",
          },
          detail: {
            ar: "ابدأ حيث يضيع الوقت فعلًا لا حيث يسهل التخمين.",
            en: "Start where time actually goes, not where guessing is easy.",
          },
          examples: ["join stage"],
          hue: 265,
        },
        {
          id: "node-2",
          label: {
            ar: "توزيع مهام (Task Spread)",
            en: "Task distribution",
          },
          role: {
            ar: "وسيط 1 وأقصى 20",
            en: "Median 1, maximum 20",
          },
          detail: {
            ar: "فجوة أزمنة تشتبه انحراف مفتاح أو قسم عملاق.",
            en: "Time gap suspects key skew or a giant partition.",
          },
          examples: ["median vs max"],
          hue: 215,
        },
        {
          id: "node-3",
          label: {
            ar: "خلط وانسكاب (Shuffle/Spill)",
            en: "Shuffle and spill",
          },
          role: {
            ar: "شبكة وقرص مضغوطان",
            en: "Network and disk pressured",
          },
          detail: {
            ar: "خلط ضخم وانسكاب مهمة قصوى يؤكدان عبء توزيع وذاكرة.",
            en: "Huge shuffle and max-task spill confirm distribution and memory load.",
          },
          examples: ["80GB", "spill"],
          hue: 190,
        },
        {
          id: "node-4",
          label: {
            ar: "علاج سبب (Treat Cause)",
            en: "Treat the cause",
          },
          role: {
            ar: "تمليح أو بث أو تقسيم",
            en: "Salt, broadcast, or partition",
          },
          detail: {
            ar: "عالج مفتاحًا ساخنًا أو خلطًا قبل زيادة منفذين.",
            en: "Treat hot key or shuffle before adding executors.",
          },
          examples: ["one change"],
          hue: 160,
        },
        {
          id: "node-5",
          label: {
            ar: "قياس بعد (Remeasure)",
            en: "Remeasure",
          },
          role: {
            ar: "نفس بيانات وجودة",
            en: "Same data and quality",
          },
          detail: {
            ar: "تحسين مثبت بنسب وخط أساس لا انطباع سرعة.",
            en: "Improvement proven by ratios and baseline, not speed impression.",
          },
          examples: ["before/after"],
          hue: 130,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · أطول مرحلة (Longest Stage)",
            en: "1 · Longest stage",
          },
          body: {
            ar: "ابدأ حيث يضيع الوقت فعلًا لا حيث يسهل التخمين.",
            en: "Start where time actually goes, not where guessing is easy.",
          },
          nodeIndex: 0,
          payload: "join stage",
        },
        {
          title: {
            ar: "2 · توزيع مهام (Task Spread)",
            en: "2 · Task distribution",
          },
          body: {
            ar: "فجوة أزمنة تشتبه انحراف مفتاح أو قسم عملاق.",
            en: "Time gap suspects key skew or a giant partition.",
          },
          nodeIndex: 1,
          payload: "median vs max",
        },
        {
          title: {
            ar: "3 · خلط وانسكاب (Shuffle/Spill)",
            en: "3 · Shuffle and spill",
          },
          body: {
            ar: "خلط ضخم وانسكاب مهمة قصوى يؤكدان عبء توزيع وذاكرة.",
            en: "Huge shuffle and max-task spill confirm distribution and memory load.",
          },
          nodeIndex: 2,
          payload: "80GB",
        },
        {
          title: {
            ar: "4 · علاج سبب (Treat Cause)",
            en: "4 · Treat the cause",
          },
          body: {
            ar: "عالج مفتاحًا ساخنًا أو خلطًا قبل زيادة منفذين.",
            en: "Treat hot key or shuffle before adding executors.",
          },
          nodeIndex: 3,
          payload: "one change",
        },
        {
          title: {
            ar: "5 · قياس بعد (Remeasure)",
            en: "5 · Remeasure",
          },
          body: {
            ar: "تحسين مثبت بنسب وخط أساس لا انطباع سرعة.",
            en: "Improvement proven by ratios and baseline, not speed impression.",
          },
          nodeIndex: 4,
          payload: "before/after",
        },
      ],
    },
  };
