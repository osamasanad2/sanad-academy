import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "cluster-managers-deploy-modes",
    titleAr: "مديرو العنقود وأوضاع النشر: محلي وYARN وKubernetes",
    titleEn: "Cluster Managers and Deploy Modes: Local, YARN, Kubernetes",
    summaryAr:
      "أين يعيش السائق والمنفذون فعلًا؟ تقارن الوضع المحلي للتطوير، وYARN في منظومات Hadoop، وKubernetes الحديث، وأوضاع النشر Client وCluster، وتقرأ أمر spark-submit سطرًا سطرًا دون خوف.",
    summaryEn:
      "Where do driver and executors actually live? Compare local mode for development, YARN in Hadoop estates, and modern Kubernetes, plus client vs cluster deploy modes, and read a spark-submit command line by line without fear.",
    duration: "70 دقيقة",
    source: "https://spark.apache.org/docs/latest/running-on-yarn.html",
    prerequisitesAr: [
      "الدرس السابق: سائق ومنفذون ومدير عنقود.",
      "معنى حاوية (Container) بشكل عام يساعد ولا يُشترط.",
    ],
    prerequisitesEn: [
      "Previous lesson: driver, executors, cluster manager.",
      "A general idea of containers helps but is not required.",
    ],
    objectivesAr: [
      "التمييز بين مدير العنقود (من يمنح الموارد) ووضع النشر (أين يعيش السائق).",
      "اختيار local للتطوير وYARN أو Kubernetes للإنتاج بمعايير واضحة.",
      "قراءة spark-submit وتفسير كل خيار رئيسي فيه.",
      "شرح طلب الموارد: منفذون وأنوية وذاكرة، والتخصيص الديناميكي.",
      "تجنب أخطاء نشر شائعة: سائق على محمول وموارد مبالغ فيها.",
    ],
    objectivesEn: [
      "Distinguish cluster manager (who grants resources) from deploy mode (where the driver lives).",
      "Choose local for development and YARN or Kubernetes for production with clear criteria.",
      "Read spark-submit and explain each main option.",
      "Explain resource requests: executors, cores, memory, and dynamic allocation.",
      "Avoid common deployment mistakes: driver on a laptop, exaggerated resources.",
    ],
    explanationAr: [
      "مدير العنقود (Cluster Manager) هو من يملك الآلات ويمنح تطبيقك مواردها: ذاكرة وأنوية للسائق والمنفذين، ويراقب صحتها. Spark يدعم مديره المستقل (Standalone)، وYARN من منظومة Hadoop حيث تتقاسم وظائف كثيرة عنقودًا واحدًا بصفوف انتظار (Queues) وحصص، وKubernetes حيث يعيش كل منفذ في حاوية (Pod) وتُدار الموارد بأدوات المنظومة السحابية الحديثة. اختيار المدير غالبًا قرار منصة موجودة، لا ذوق شخصي.",
      "وضع النشر (Deploy Mode) سؤال مختلف: أين يعيش السائق؟ في وضع العميل (Client Mode) السائق على آلتك التي أطلقت الأمر، مناسب للتطوير والتفاعل لكنه يموت بانقطاعك. في وضع العنقود (Cluster Mode) السائق داخل العنقود تحت مراقبة المدير، مناسب للإنتاج والوظائف المجدولة. الخلط بين «المدير» و«الوضع» مصدر ارتباك شهير: يمكنك YARN مع Client أو Cluster، وكذلك Kubernetes.",
      "طلب الموارد عقد صريح: عدد المنفذين وأنوية كل منفذ وذاكرته وذاكرة السائق. طلب مبالغ فيه يحرم وظائف أخرى وقد لا يُمنح أصلًا؛ وطلب ضئيل يخنق وظيفتك. التخصيص الديناميكي (Dynamic Allocation) يضيف منفذين عند الحاجة ويحرر الخاملين، مفيد للأحمال المتغيرة. وتذكير عملي: إعدادات كثيرة تُضبط عند الإطلاق ولا تتغير بعده، فقراءة أمر الإطلاق مهارة إنتاجية أساسية.",
    ],
    explanationEn: [
      "The cluster manager owns the machines and grants your application their resources — memory and cores for driver and executors — and watches their health. Spark supports its own Standalone manager, YARN from the Hadoop ecosystem where many jobs share one cluster with queues and quotas, and Kubernetes where each executor lives in a container (pod) and resources are managed with modern cloud tooling. Manager choice is usually an existing-platform decision, not personal taste.",
      "Deploy mode is a different question: where does the driver live? In client mode the driver is on the machine that launched the command — good for development and interactivity, but it dies if you disconnect. In cluster mode the driver lives inside the cluster under the manager's supervision — right for production and scheduled jobs. Confusing 'manager' with 'mode' is a famous muddle: you can run YARN with client or cluster, and likewise Kubernetes.",
      "Resource requests are an explicit contract: executor count, cores and memory per executor, and driver memory. Asking too much starves other jobs and may never be granted; asking too little chokes your job. Dynamic allocation adds executors when needed and releases idle ones — useful for variable loads. Practical reminder: many settings are fixed at launch and cannot change after, so reading the launch command is a core production skill.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: local[*] على جهازك أولًا",
          en: "From zero: local[*] on your machine first",
        },
        paragraphs: {
          ar: [
            'أسهل بداية: master("local[*]") يعني شغّل كل شيء على هذا الجهاز بكل الأنوية، بلا عنقود. مثالي للتعلم والاختبار على عينات صغيرة. local[4] يحدد 4 خيوط تنفيذ. تذكر أن سلوك التوزيع الحقيقي (شبكة وفشل وخلط عبر آلات) لا يظهر كاملًا محليًا؛ اختبر منطقك محليًا وأداءك على عنقود أو عينة واقعية الحجم.',
            "شغّل المثال ولاحظ عدد الأقسام الافتراضي محليًا؛ غيّر local[2] وقارن. المخرجات متوقعة موثقة وقد يختلف عدد الأقسام بعدد أنوية جهازك.",
          ],
          en: [
            'The easiest start: master("local[*]") runs everything on this machine with all cores, no cluster. Ideal for learning and testing on small samples. local[4] caps at 4 execution threads. Remember real distribution behavior (network, failure, cross-machine shuffle) does not fully appear locally; test logic locally and performance on a cluster or realistic-sized sample.',
            "Run the example and note the default local partition count; try local[2] and compare. Output is documented expected output and partition count may vary with your machine's cores.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession\n# وضع محلي: كل الأدوار على هذا الجهاز، للتعلم والاختبار\nspark = SparkSession.builder.master("local[*]").appName("local-demo").getOrCreate()\ndf = spark.range(0, 1000)  # جدول أرقام من 0 إلى 999\nprint("partitions:", df.rdd.getNumPartitions())\nprint("count:", df.count())',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة محلية بكل الأنوية. (3) جدول ألف رقم. (4) طباعة عدد الأقسام (يرتبط بأنوية الجهاز). (5) عدّ الصفوف = 1000 حتمًا.",
            en: "Line by line: (1-2) local session with all cores. (3) table of a thousand numbers. (4) print partition count (tied to machine cores). (5) row count is certainly 1000.",
          },
          expectedOutput:
            "partitions: 8   (example; depends on your cores)\ncount: 1000",
        },
      },
      {
        title: {
          ar: "قراءة spark-submit سطرًا سطرًا",
          en: "Reading spark-submit line by line",
        },
        paragraphs: {
          ar: [
            "أمر الإطلاق الإنتاجي يعلن كل شيء: المدير، ووضع النشر، وموارد السائق والمنفذين، وملف التطبيق ووسائطه. اقرأه كعقد: --master yarn يعني مدير الموارد YARN، و--deploy-mode cluster يعني السائق داخل العنقود، و--num-executors 10 و--executor-cores 4 و--executor-memory 8g تعني 40 نواة تنفيذ و80 غيغابايت موزعة، و--driver-memory 4g لذاكرة العقل. أي رقم هنا قرار كلفة وأداء.",
            "على Kubernetes تتغير الأسماء (صورة حاوية ومساحة أسماء وحساب خدمة) ويبقى المنطق: موارد معلنة وسائق مراقب. لا تحفظ الأوامر؛ افهم الأسئلة الأربعة: من المدير؟ أين السائق؟ كم موردًا؟ أي كود ووسائط؟",
          ],
          en: [
            "The production launch command declares everything: manager, deploy mode, driver and executor resources, application file and arguments. Read it as a contract: --master yarn means YARN manages resources, --deploy-mode cluster puts the driver inside the cluster, --num-executors 10 with --executor-cores 4 and --executor-memory 8g means 40 execution cores and 80 GB distributed, and --driver-memory 4g is the brain's memory. Every number here is a cost and performance decision.",
            "On Kubernetes names change (container image, namespace, service account) but logic stays: declared resources and a supervised driver. Do not memorize commands; understand four questions: who manages? where is the driver? how much resource? which code and arguments?",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مدير وأي وضع نشر؟",
            en: "Decision: which manager and deploy mode?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تعلم واختبار منطق على عينة",
                "local[*] على جهازك",
                "صفر إعداد وتغذية راجعة فورية",
              ],
              cellsEn: [
                "Learning and logic-testing on a sample",
                "local[*] on your machine",
                "Zero setup and instant feedback",
              ],
            },
            {
              cellsAr: [
                "وظيفة ليلية مجدولة في منظومة Hadoop",
                "YARN + cluster mode",
                "سائق مراقب وحصص صفوف انتظار عادلة",
              ],
              cellsEn: [
                "Scheduled nightly job in a Hadoop estate",
                "YARN + cluster mode",
                "Supervised driver and fair queue quotas",
              ],
            },
            {
              cellsAr: [
                "منصة سحابية حديثة بحاويات",
                "Kubernetes + cluster mode",
                "عزل حاويات وأدوات منصة موحدة",
              ],
              cellsEn: [
                "Modern cloud platform with containers",
                "Kubernetes + cluster mode",
                "Container isolation and unified platform tooling",
              ],
            },
            {
              cellsAr: [
                "استكشاف تفاعلي من دفتر ملاحظات",
                "Client mode قربك",
                "ترى الأخطاء والمخرجات مباشرة أثناء التجريب",
              ],
              cellsEn: [
                "Interactive exploration from a notebook",
                "Client mode near you",
                "You see errors and output live while experimenting",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الموارد عقد: لا تطلب مدينة لقرية",
          en: "Resources are a contract: do not request a city for a village",
        },
        paragraphs: {
          ar: [
            "حساب سريع: 10 منفذين × 4 أنوية × 8 غيغابايت = 40 مهمة متزامنة و80 غيغابايت. إن كانت بياناتك 5 غيغابايت فأنت تحجز مدينة لقرية وتحرم زملاءك؛ وإن كانت 2 تيرابايت بمهلة ساعة فطلبك قد يكون ضئيلًا. ابدأ بتقدير حجم البيانات والمهلة، وراقب واجهة Spark (درس الأداء) ثم عدّل. التخصيص الديناميكي يخفف التخمين في الأحمال المتذبذبة لكنه لا يلغي الفهم.",
            "انتبه لإعدادات لا تتغير بعد بدء الجلسة مثل ذاكرة المنفذ؛ تغييرها يتطلب إعادة إطلاق. لذلك وثّق أمر الإطلاق مع الكود في مستودعك، لا في ذاكرة شخص واحد.",
          ],
          en: [
            "Quick math: 10 executors × 4 cores × 8 GB = 40 concurrent tasks and 80 GB. If your data is 5 GB you reserved a city for a village and starved colleagues; if it is 2 TB with a one-hour deadline your request may be too small. Start from data size and deadline, watch the Spark UI (performance lesson), then adjust. Dynamic allocation softens guessing for fluctuating loads but does not replace understanding.",
            "Note settings that cannot change after session start, like executor memory; changing them requires relaunch. So document the launch command with the code in your repository, not in one person's memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# عقد موارد: حساب الأنوية والذاكرة الكلية (Python خالصة)\nexecutors, cores, mem_gb = 10, 4, 8\nprint(f"concurrent_tasks={executors*cores}")\nprint(f"total_executor_memory_gb={executors*mem_gb}")\n# بيانات 5GB على 80GB ذاكرة: إفراط واضح\nprint(f"memory_to_data_ratio={executors*mem_gb/5:.0f}x")',
          explanation: {
            ar: "سطرًا سطرًا: (1) أرقام العقد. (2) مهام متزامنة 40. (3) ذاكرة كلية 80 غيغابايت. (4-5) نسبة الذاكرة للبيانات 16 ضعفًا: علامة إفراط تستحق المراجعة.",
            en: "Line by line: (1) contract numbers. (2) concurrent tasks 40. (3) total memory 80 GB. (4-5) memory-to-data ratio 16x: a sign of excess worth reviewing.",
          },
          expectedOutput:
            "concurrent_tasks=40\ntotal_executor_memory_gb=80\nmemory_to_data_ratio=16x",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق أمر الإطلاق مع الكود",
            en: "Tip: document the launch command with the code",
          },
          body: {
            ar: "أمر spark-submit جزء من التطبيق؛ احفظه في المستودع مع شرح كل رقم، ليعيد أي زميل الإطلاق نفسه.",
            en: "The spark-submit command is part of the application; keep it in the repo with each number explained, so any colleague can relaunch identically.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين مدير العنقود ووضع النشر",
          en: "Mistake: confusing cluster manager with deploy mode",
        },
        body: {
          ar: "المدير يمنح الموارد (YARN/Kubernetes) والوضع يحدد مكان السائق (Client/Cluster)؛ سؤالان مستقلان.",
          en: "The manager grants resources (YARN/Kubernetes); the mode sets driver location (client/cluster) — independent questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وظيفة إنتاجية بسائق على حاسوب محمول",
          en: "Mistake: a production job with the driver on a laptop",
        },
        body: {
          ar: "نوم الجهاز أو انقطاع الشبكة يقتل التطبيق؛ الإنتاج وضع عنقود مراقب.",
          en: "Sleep or network loss kills the application; production means supervised cluster mode.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلب موارد ضخمة احتياطًا دائمًا",
          en: "Mistake: always requesting huge resources just in case",
        },
        body: {
          ar: "تحرم وظائف أخرى وترفع الكلفة وقد لا يُمنح الطلب فينتظر عملك طويلًا.",
          en: "You starve other jobs, raise cost, and the request may never be granted, leaving your job waiting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فكك أمر إطلاق",
          en: "Exercise: dissect a launch command",
        },
        prompt: {
          ar: "فكك: spark-submit --master yarn --deploy-mode cluster --num-executors 20 --executor-cores 2 --executor-memory 4g --driver-memory 2g job.py 2026-01-01. اذكر المدير والوضع والمهام المتزامنة والذاكرة الكلية ووسيطة التطبيق.",
          en: "Dissect: spark-submit --master yarn --deploy-mode cluster --num-executors 20 --executor-cores 2 --executor-memory 4g --driver-memory 2g job.py 2026-01-01. State manager, mode, concurrent tasks, total memory, and the app argument.",
        },
        requirements: {
          ar: ["كل عنصر مذكور صراحة.", "حساب مهام وذاكرة بخطوات."],
          en: [
            "Every element stated explicitly.",
            "Tasks and memory computed step by step.",
          ],
        },
        hint: {
          ar: "المهام = منفذون × أنوية؛ الذاكرة = منفذون × ذاكرة المنفذ.",
          en: "Tasks = executors × cores; memory = executors × executor memory.",
        },
        solution: {
          language: "bash",
          code: "cat > dissect.txt <<'EOF'\nmanager=YARN mode=cluster(driver in cluster)\ntasks=20*2=40 executor_memory=20*4=80GB driver=2GB\napp=job.py argument=2026-01-01 (the run date)\nEOF\ncat dissect.txt",
          explanation: {
            ar: "قراءة العقد كاملة: من يدير وأين السائق وكم موردًا وأي كود بتاريخ تشغيله.",
            en: "Full contract reading: who manages, where the driver is, how much resource, which code with its run date.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر النشر لثلاث حالات",
          en: "Exercise: choose deployment for three cases",
        },
        prompt: {
          ar: "اختر مديرًا ووضعًا مع تعليل: (1) طالب يتعلم على عينة. (2) وظيفة فجرية يومية في بنك عنده Hadoop. (3) فريق سحابي كل خدماته حاويات Kubernetes.",
          en: "Choose manager and mode with reasoning: (1) a student learning on a sample. (2) a daily dawn job at a bank with Hadoop. (3) a cloud team whose services are all Kubernetes containers.",
        },
        requirements: {
          ar: ["اختيار وتعليل لكل حالة.", "ذكر مكان السائق في كل اختيار."],
          en: [
            "A choice and reasoning per case.",
            "State driver location in each choice.",
          ],
        },
        hint: {
          ar: "اسأل: أين المنصة الموجودة؟ وهل العمل تفاعلي أم مجدول؟",
          en: "Ask: what platform exists? Is the work interactive or scheduled?",
        },
        solution: {
          language: "bash",
          code: "cat > choices.txt <<'EOF'\n1 local[*] client   -> driver on student machine\n2 YARN cluster      -> driver supervised in cluster\n3 Kubernetes cluster-> driver pod in cluster\nEOF\ncat choices.txt",
          explanation: {
            ar: "المنصة الموجودة وطبيعة العمل يقرران، لا الموضة.",
            en: "Existing platform and work nature decide, not fashion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مدير العنقود يمنح الموارد؛ وضع النشر يحدد مكان السائق؛ سؤالان مستقلان.",
      "local[*] للتطوير، وYARN أو Kubernetes للإنتاج حسب المنصة الموجودة.",
      "وضع العنقود لسائق مراقب في الوظائف المجدولة والإنتاجية.",
      "الموارد عقد كلفة وأداء: منفذون وأنوية وذاكرة بأرقام مبررة.",
      "وثّق أمر الإطلاق مع الكود؛ إعدادات كثيرة لا تتغير بعد البدء.",
    ],
    takeawaysEn: [
      "Cluster manager grants resources; deploy mode sets driver location — independent questions.",
      "local[*] for development; YARN or Kubernetes for production per existing platform.",
      "Cluster mode for a supervised driver in scheduled production jobs.",
      "Resources are a cost/performance contract: executors, cores, memory with justified numbers.",
      "Document the launch command with code; many settings cannot change after start.",
    ],
    glossary: [
      {
        term: "مدير العنقود (Cluster Manager)",
        definition: {
          ar: "مالك الآلات وموزع مواردها على التطبيقات.",
          en: "Owner of machines distributing their resources to applications.",
        },
      },
      {
        term: "وضع العميل (Client Mode)",
        definition: {
          ar: "السائق على آلة الإطلاق؛ للتطوير والتفاعل.",
          en: "Driver on the launching machine; for development and interaction.",
        },
      },
      {
        term: "وضع العنقود (Cluster Mode)",
        definition: {
          ar: "السائق داخل العنقود مراقبًا؛ للإنتاج.",
          en: "Driver inside the cluster, supervised; for production.",
        },
      },
      {
        term: "YARN",
        definition: {
          ar: "مدير موارد منظومة Hadoop بصفوف وحصص.",
          en: "Hadoop ecosystem resource manager with queues and quotas.",
        },
      },
      {
        term: "التخصيص الديناميكي (Dynamic Allocation)",
        definition: {
          ar: "إضافة منفذين عند الحاجة وتحرير الخاملين.",
          en: "Adding executors when needed and releasing idle ones.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عقد موارد إطلاق (Python خالصة)\nexecutors,cores,mem=10,4,8\nprint(f"tasks={executors*cores} memory_gb={executors*mem}")',
    quiz: [
      {
        questionAr:
          "وظيفة ليلية مجدولة يجب أن تنجو من إغلاق حاسوبك. أي وضع نشر؟",
        questionEn:
          "A scheduled nightly job must survive your laptop closing. Which deploy mode?",
        optionsAr: [
          "وضع العنقود: السائق داخل العنقود مراقبًا",
          "الوضع المحلي local[*] على الحاسوب نفسه",
          "وضع العميل لأن السائق قربك دائمًا",
          "لا وضع؛ Spark يقرر وحده كل ليلة",
        ],
        optionsEn: [
          "Cluster mode: driver inside the cluster, supervised",
          "Local mode local[*] on the laptop itself",
          "Client mode because the driver stays near you",
          "No mode; Spark decides alone nightly",
        ],
        answer: 0,
        explanationAr: "سائق داخل العنقود لا يموت بانقطاع جهازك.",
        explanationEn:
          "A driver inside the cluster does not die when your machine disconnects.",
      },
      {
        questionAr: "ما الفرق الجوهري بين YARN ووضع Cluster؟",
        questionEn:
          "What is the essential difference between YARN and cluster mode?",
        optionsAr: [
          "هما اسمان لشيء واحد تمامًا في كل المنصات، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "YARN مدير موارد يمنح الذاكرة والأنوية، ووضع Cluster يحدد مكان السائق",
          "YARN وضع نشر وCluster مدير موارد",
          "لا علاقة لأي منهما بSpark",
        ],
        optionsEn: [
          "They are two names for exactly the same thing everywhere, because the default setting alone always suffices without tuning or monitoring",
          "YARN is a resource manager granting memory/cores; cluster mode sets driver location",
          "YARN is a deploy mode and cluster is a resource manager",
          "Neither relates to Spark",
        ],
        answer: 1,
        explanationAr: "مدير مقابل وضع: سؤالا «من يمنح؟» و«أين السائق؟».",
        explanationEn:
          "Manager vs mode: 'who grants?' versus 'where is the driver?'.",
      },
      {
        questionAr:
          "طلبت 100 منفذ لبيانات 2 غيغابايت في عنقود مزدحم. النتيجة الأرجح؟",
        questionEn:
          "You requested 100 executors for 2 GB in a busy cluster. Most likely result?",
        optionsAr: [
          "سرعة مضاعفة مئة مرة حتمًا، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
          "حذف البيانات تلقائيًا",
          "انتظار طويل أو حرمان آخرين وكلفة بلا عائد يذكر",
          "تحول الوظيفة إلى تدفقية",
        ],
        optionsEn: [
          "Certainly a hundredfold speedup, while ignoring skew, shuffle, and executor and driver memory limits",
          "Automatic data deletion",
          "Long waiting or starving others, cost with little return",
          "The job becomes streaming",
        ],
        answer: 2,
        explanationAr: "موارد مبالغ فيها لا تسرّع عملًا صغيرًا وتضر المنظومة.",
        explanationEn:
          "Excess resources do not speed small work and harm the ecosystem.",
      },
      {
        questionAr: "متى يكون local[*] الاختيار الصحيح؟",
        questionEn: "When is local[*] the right choice?",
        optionsAr: [
          "وظيفة إنتاجية على تيرابايتات يوميًا، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "عندما لا يوجد أي كود لتشغيله",
          "بديلًا عن النسخ الاحتياطي للبيانات",
          "تعلم واختبار منطق على عينات صغيرة بجهازك",
        ],
        optionsEn: [
          "A production job over terabytes daily, in development, production, streaming, and batch alike, always",
          "When there is no code to run",
          "As a substitute for data backups",
          "Learning and logic-testing on small samples on your machine",
        ],
        answer: 3,
        explanationAr: "المحلي للتطوير والتعلم؛ الإنتاج الضخم يحتاج عنقودًا.",
        explanationEn:
          "Local is for development and learning; huge production needs a cluster.",
      },
    ],
  },
  {
    slug: "rdd-vs-dataframe-dataset",
    titleAr: "RDD مقابل DataFrame وDataset: أي واجهة تختار؟",
    titleEn: "RDD vs DataFrame vs Dataset: Which API to Choose?",
    summaryAr:
      "ثلاث واجهات لبيانات موزعة: RDD الأصلية المرنة، وDataFrame الجدولية ذات المخطط والمحسّن، وDataset المكتوبة الأنواع في Scala/Java. تتعلم متى تصلح كل واحدة ولماذا DataFrame هي الافتراضية في PySpark الحديث.",
    summaryEn:
      "Three APIs for distributed data: the original flexible RDD, the tabular DataFrame with schema and optimizer, and typed Dataset in Scala/Java. Learn when each fits and why DataFrame is the default in modern PySpark.",
    duration: "70 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-programming-guide.html",
    prerequisitesAr: [
      "معمارية السائق والمنفذين والأقسام.",
      "معنى جدول بأعمدة وأنواع بيانات.",
    ],
    prerequisitesEn: [
      "Driver/executor/partition architecture.",
      "What a table with columns and data types means.",
    ],
    objectivesAr: [
      "تعريف RDD وDataFrame وDataset والفرق الجوهري بينها.",
      "شرح قيمة المخطط (Schema) للمحسّن ولاكتشاف الأخطاء مبكرًا.",
      "تحويل مثال من RDD إلى DataFrame وقراءة الفرق في الوضوح.",
      "اختيار الواجهة حسب الحالة: جدولية أم غير منظمة أم مكتوبة الأنواع.",
      "تجنب RDD في PySpark إلا لسبب محدد تعرفه.",
    ],
    objectivesEn: [
      "Define RDD, DataFrame, and Dataset and their essential difference.",
      "Explain schema value for the optimizer and early error detection.",
      "Convert an RDD example to DataFrame and read the clarity difference.",
      "Choose the API by case: tabular, unstructured, or typed.",
      "Avoid RDD in PySpark except for a specific reason you can name.",
    ],
    explanationAr: [
      "مجموعة البيانات الموزعة المرنة (RDD: Resilient Distributed Dataset) هي الواجهة الأصلية: مجموعة عناصر موزعة على أقسام، تطبق عليها دوال مثل map وfilter وreduceByKey. مرنة جدًا وتناسب بيانات غير منظمة (نصوص حرة، سجلات خام)، لكن Spark لا يعرف بنية عناصرك الداخلية، فلا يستطيع تحسين خطتك بعمق، وأخطاء الأنواع تظهر وقت التنفيذ لا قبله. في PySpark تحديدًا، دوال RDD بلغة Python تكلف تسلسلًا (Serialization) إضافيًا بين JVM وPython.",
      "إطار البيانات (DataFrame) جدول موزع بأعمدة مسماة وأنواع معروفة: مخطط (Schema) صريح. لأن Spark يفهم الأعمدة والعمليات، يستطيع محرك SQL ومحسّن Catalyst إعادة ترتيب خطتك وتقليل البيانات المنقولة وتوليد كود فعال (درس قادم). تكتب بعمليات جدولية مألوفة: select وfilter وgroupBy وjoin، أو بـSQL مباشرة، والنتيجة واحدة. لهذا DataFrame هي الافتراضية لكل عمل جدولي حديث.",
      "مجموعة البيانات المكتوبة (Dataset) تجمع مخطط DataFrame مع أنواع قوية وقت الترجمة في Scala وJava: كائنات مكتوبة الأنواع يكشف المترجم أخطاءها مبكرًا. في PySpark لا توجد Dataset حقيقية منفصلة؛ DataFrame هي الواجهة. القاعدة العملية: ابدأ DataFrame دائمًا، وانتقل إلى RDD فقط لبيانات غير منظمة حقًا أو تحكم دقيق بالأقسام لا توفره الواجهة الجدولية، ووثّق السبب.",
    ],
    explanationEn: [
      "The Resilient Distributed Dataset (RDD) is the original API: a collection of elements distributed over partitions, transformed with functions like map, filter, and reduceByKey. Very flexible and suited to unstructured data (free text, raw logs), but Spark does not know your elements' internal structure, so it cannot deeply optimize your plan, and type errors surface at runtime. In PySpark specifically, Python RDD functions cost extra serialization between the JVM and Python.",
      "A DataFrame is a distributed table with named columns and known types: an explicit schema. Because Spark understands columns and operations, the SQL engine and Catalyst optimizer can reorder your plan, reduce data moved, and generate efficient code (a coming lesson). You write familiar tabular operations — select, filter, groupBy, join — or plain SQL, with the same result. That is why DataFrame is the default for all modern tabular work.",
      "Dataset combines DataFrame's schema with strong compile-time types in Scala and Java: typed objects whose errors the compiler catches early. In PySpark there is no separate true Dataset; DataFrame is the API. Practical rule: always start with DataFrame, move to RDD only for truly unstructured data or fine partition control the tabular API lacks, and document the reason.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: نفس التجميع بواجهتين",
          en: "From zero: the same aggregation in two APIs",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: أولًا RDD: أزواج (دولة، مبلغ) ثم reduceByKey يجمع. ثانيًا DataFrame: جدول بأعمدة ثم groupBy. الناتج واحد (EG=200 وSA=250) لكن الثاني يعلن الأعمدة والأنواع فيفهمه المحسّن، ويقرأه زميلك كجدول لا كألغاز أزواج. غيّر مبلغًا وتوقع الناتجين قبل التشغيل.",
            "المخرجات متوقعة موثقة. لاحظ أن كود RDD أقصر هنا صدفة صغر المثال؛ مع شروط وربط وأعمدة كثيرة تتفوق DataFrame وضوحًا وتحسينًا.",
          ],
          en: [
            "An easy example line by line: first RDD — (country, amount) pairs then reduceByKey sums. Second DataFrame — a table with columns then groupBy. Same result (EG=200, SA=250) but the second declares columns and types so the optimizer understands it, and your colleague reads a table, not pair puzzles. Change an amount and predict both outputs before running.",
            "Output is documented expected output. RDD code is shorter here only because the example is tiny; with conditions, joins, and many columns, DataFrame wins in clarity and optimization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("apis").getOrCreate()\n# واجهة RDD: أزواج مفتاح-قيمة ودوال\nrdd = spark.sparkContext.parallelize([("EG",120.0),("EG",80.0),("SA",200.0),("SA",50.0)])\nprint(sorted(rdd.reduceByKey(lambda a,b: a+b).collect()))\n# واجهة DataFrame: جدول بمخطط معلن\ndf = spark.createDataFrame([(1,"EG",120.0),(2,"EG",80.0),(3,"SA",200.0),(4,"SA",50.0)],["id","country","amount"])\ndf.groupBy("country").agg(F.sum("amount").alias("total")).show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة. (3-4) RDD أزواج وتجميع بالمفتاح وجمع ملخص صغير. (5-6) DataFrame بمخطط وتجميع جدولي. قارن: أين تعرف Spark أن العمود الثاني مبلغ رقمي؟ في DataFrame فقط.",
            en: "Line by line: (1-2) session. (3-4) RDD pairs, reduce by key, collect small summary. (5-6) DataFrame with schema and tabular aggregation. Compare: where does Spark know column two is a numeric amount? Only in DataFrame.",
          },
          expectedOutput:
            "[('EG', 200.0), ('SA', 250.0)]\n+-------+-----+\n|country|total|\n+-------+-----+\n|     EG|200.0|\n|     SA|250.0|\n+-------+-----+",
        },
      },
      {
        title: {
          ar: "المخطط عقد: أخطاء مبكرة وتحسين أعمق",
          en: "Schema is a contract: earlier errors, deeper optimization",
        },
        paragraphs: {
          ar: [
            "المخطط (Schema) يعلن اسم كل عمود ونوعه وقابليته للفراغ. به يكتشف Spark خطأ كتابة اسم عمود قبل مسح تيرابايتات، ويختار تمثيلًا ذاكريًا فعالًا، ويدفع المرشحات (Predicate Pushdown) إلى مصدر البيانات فلا يقرأ ما لا يحتاجه. دون مخطط، كل صف صندوق أسود يفسره كودك وحده.",
            "استنتاج المخطط تلقائيًا من JSON أو CSV مريح للاستكشاف لكنه مسح إضافي وقد يخطئ الأنواع (أرقام كنصوص). في الإنتاج عرّف المخطط صراحة؛ عقد واضح أرخص من مفاجآت منتصف الليل.",
          ],
          en: [
            "A schema declares each column's name, type, and nullability. With it, Spark catches a misspelled column before scanning terabytes, chooses efficient memory representation, and pushes filters down to the data source so it never reads what it does not need. Without a schema, each row is a black box only your code interprets.",
            "Inferring schema automatically from JSON or CSV is convenient for exploration but costs an extra scan and may mistype values (numbers as text). In production define the schema explicitly; a clear contract is cheaper than midnight surprises.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي واجهة لهذه الحالة؟",
            en: "Decision: which API for this case?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "جداول مبيعات بربط وتجميع وتقارير",
                "DataFrame / Spark SQL",
                "مخطط ومحسّن ووضوح جدولي كامل",
              ],
              cellsEn: [
                "Sales tables with joins, aggregation, reports",
                "DataFrame / Spark SQL",
                "Schema, optimizer, full tabular clarity",
              ],
            },
            {
              cellsAr: [
                "سجلات نصية خام غير منظمة تحتاج تحليلًا حرًا",
                "RDD أو قراءة نص ثم DataFrame",
                "مرونة قبل أن تستقر البنية",
              ],
              cellsEn: [
                "Raw unstructured text logs needing free parsing",
                "RDD, or read text then DataFrame",
                "Flexibility before structure settles",
              ],
            },
            {
              cellsAr: [
                "Scala إنتاجي يريد أخطاء أنواع وقت الترجمة",
                "Dataset مكتوبة الأنواع",
                "المترجم يكشف الأخطاء مبكرًا",
              ],
              cellsEn: [
                "Production Scala wanting compile-time type errors",
                "Typed Dataset",
                "Compiler catches errors early",
              ],
            },
            {
              cellsAr: [
                "PySpark جدولي عادي بلا سبب خاص",
                "DataFrame دائمًا",
                "RDD في Python أبطأ تسلسلًا وأقل تحسينًا",
              ],
              cellsEn: [
                "Ordinary tabular PySpark, no special reason",
                "DataFrame always",
                "Python RDD is slower to serialize and less optimized",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من RDD إلى DataFrame: طريق الهجرة",
          en: "From RDD to DataFrame: the migration path",
        },
        paragraphs: {
          ar: [
            "كود قديم بـRDD لا يُرمى دفعة واحدة: حوّل عند الحدود بـtoDF بأسماء أعمدة، ثم أعد كتابة العمليات الجدولية تدريجيًا، وقارن النتائج باختبارات (درس الاختبار لاحقًا). كل عملية تنتقل للمحسّن تربح وضوحًا وأداءً محتملًا. والعكس ممكن بـdf.rdd عند حاجة حقيقية، لكنه خروج من عالم التحسين فاجعله استثناء موثقًا.",
            "تذكر أن الواجهتين تشتركان في الأساس: أقسام ومهام وخلط وفشل يُعاد حسابه. الفرق في ما يعرفه Spark عن بياناتك، ومعرفته هي وقود التحسين.",
          ],
          en: [
            "Legacy RDD code is not thrown away at once: convert at the boundary with toDF and column names, then rewrite tabular operations gradually, comparing results with tests (testing lesson later). Every operation moving to the optimizer gains clarity and potential performance. The reverse, df.rdd, is possible when truly needed, but it exits the optimization world — make it a documented exception.",
            "Remember both APIs share the foundation: partitions, tasks, shuffle, recomputed failure. The difference is what Spark knows about your data, and that knowledge fuels optimization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مخطط صريح: عقد الأعمدة والأنواع (مخرجات متوقعة موثقة)\nfrom pyspark.sql.types import StructType, StructField, LongType, StringType, DoubleType\nschema = StructType([\n    StructField("id", LongType(), False),\n    StructField("country", StringType(), True),\n    StructField("amount", DoubleType(), True)])\ndf = spark.createDataFrame([(1,"EG",120.0),(2,"SA",200.0)], schema)\ndf.printSchema()',
          explanation: {
            ar: "سطرًا سطرًا: (1) استيراد أنواع المخطط. (2-5) تعريف ثلاثة أعمدة بأنواعها وقابلية الفراغ. (6) إنشاء الجدول بالعقد. (7) طباعة المخطط للتحقق البصري.",
            en: "Line by line: (1) import schema types. (2-5) define three columns with types and nullability. (6) create the table under the contract. (7) print schema for visual verification.",
          },
          expectedOutput:
            "root\n |-- id: long (nullable = false)\n |-- country: string (nullable = true)\n |-- amount: double (nullable = true)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: DataFrame افتراضيًا، وRDD استثناء موثق",
            en: "Tip: DataFrame by default, RDD as documented exception",
          },
          body: {
            ar: "إن اخترت RDD اكتب تعليقًا بسببك المحدد؛ إن لم تجد سببًا، فالاختيار الصحيح DataFrame.",
            en: "If you choose RDD, comment your specific reason; if you cannot find one, DataFrame is the right choice.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استخدام RDD في PySpark عادةً من أمثلة قديمة",
          en: "Mistake: using RDD in PySpark out of habit from old examples",
        },
        body: {
          ar: "أمثلة كثيرة قديمة؛ الحديث جدولي بمحسّن، وRDD Python يدفع تسلسلًا إضافيًا.",
          en: "Many examples are old; modern work is tabular with an optimizer, and Python RDD pays extra serialization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استنتاج المخطط في إنتاج حساس",
          en: "Mistake: inferring schema in sensitive production",
        },
        body: {
          ar: "مسح إضافي وأنواع قد تنقلب بتغير البيانات؛ عرّف المخطط صراحة كعقد.",
          en: "Extra scan and types that may flip as data changes; define schema explicitly as a contract.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الظن أن Dataset واجهة PySpark منفصلة",
          en: "Mistake: thinking Dataset is a separate PySpark API",
        },
        body: {
          ar: "Dataset المكتوبة لScala/Java؛ في Python الواجهة الجدولية هي DataFrame.",
          en: "Typed Dataset is for Scala/Java; in Python the tabular API is DataFrame.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حوّل RDD إلى DataFrame",
          en: "Exercise: convert RDD to DataFrame",
        },
        prompt: {
          ar: "حوّل: rdd = parallelize([('EG',120),('SA',200),('EG',80)]) مع reduceByKey، إلى DataFrame بأعمدة country وamount وتجميع مكافئ. تحقق أن الناتج EG=200 وSA=200.",
          en: "Convert rdd = parallelize([('EG',120),('SA',200),('EG',80)]) with reduceByKey into a DataFrame with country and amount columns and equivalent aggregation. Verify EG=200 and SA=200.",
        },
        requirements: {
          ar: [
            "كود DataFrame كامل بمخطط أسماء.",
            "ناتج متوقع مكتوب قبل التشغيل.",
          ],
          en: [
            "Complete DataFrame code with named schema.",
            "Expected output written before running.",
          ],
        },
        hint: {
          ar: "createDataFrame بصفوف وأسماء أعمدة ثم groupBy.",
          en: "createDataFrame with rows and column names, then groupBy.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\ndf = spark.createDataFrame([("EG",120.0),("SA",200.0),("EG",80.0)],["country","amount"])\ndf.groupBy("country").agg(F.sum("amount").alias("total")).show()  # EG=200 SA=200',
          explanation: {
            ar: "نفس الناتج بواجهة جدولية يفهمها المحسّن ويقرأها الفريق.",
            en: "Same result through a tabular API the optimizer understands and the team reads.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر الواجهة وبرر",
          en: "Exercise: choose the API and justify",
        },
        prompt: {
          ar: "اختر وبرر بسطر: (1) ربط طلبات بعملاء وتقرير شهري. (2) تحليل سجلات خادم نصية حرة الشكل. (3) خدمة Scala تريد أخطاء أنواع عند الترجمة.",
          en: "Choose and justify in one line: (1) joining orders to customers for a monthly report. (2) parsing free-form server text logs. (3) a Scala service wanting compile-time type errors.",
        },
        requirements: {
          ar: [
            "اختيار وتعليل لكل حالة.",
            "ذكر دور المخطط في تعليل واحد على الأقل.",
          ],
          en: [
            "Choice and justification per case.",
            "Mention schema's role in at least one justification.",
          ],
        },
        hint: {
          ar: "جدولي منظم؟ غير منظم؟ أنواع مترجمة؟",
          en: "Structured tabular? Unstructured? Compile-time types?",
        },
        solution: {
          language: "bash",
          code: "cat > apis.txt <<'EOF'\n1 DataFrame -> schema + optimizer for joins/reports\n2 RDD/text  -> flexibility before structure settles\n3 Dataset   -> typed objects, compiler checks\nEOF\ncat apis.txt",
          explanation: {
            ar: "الاختيار حسب بنية البيانات ولغة العمل لا حسب العادة.",
            en: "Choice follows data structure and working language, not habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RDD مرنة لغير المنظم لكن Spark لا يفهم بنيتها فلا يحسّنها بعمق.",
      "DataFrame جدول بمخطط: محسّن Catalyst ووضوح وSQL مكافئ.",
      "Dataset أنواع قوية في Scala/Java؛ PySpark واجهته DataFrame.",
      "المخطط الصريح عقد إنتاجي: أخطاء مبكرة ودفع مرشحات للمصدر.",
      "ابدأ DataFrame دائمًا واجعل RDD استثناء بسبب موثق.",
    ],
    takeawaysEn: [
      "RDD is flexible for unstructured data but Spark cannot deeply optimize what it does not understand.",
      "DataFrame is a table with schema: Catalyst optimizer, clarity, equivalent SQL.",
      "Dataset is strong typing in Scala/Java; PySpark's API is DataFrame.",
      "Explicit schema is a production contract: early errors and filter pushdown.",
      "Always start with DataFrame; make RDD a documented exception.",
    ],
    glossary: [
      {
        term: "RDD",
        definition: {
          ar: "مجموعة عناصر موزعة مرنة بلا مخطط معلن.",
          en: "Flexible distributed element collection with no declared schema.",
        },
      },
      {
        term: "DataFrame",
        definition: {
          ar: "جدول موزع بأعمدة وأنواع ومخطط صريح.",
          en: "Distributed table with columns, types, and explicit schema.",
        },
      },
      {
        term: "Dataset",
        definition: {
          ar: "DataFrame بأنواع قوية وقت الترجمة في Scala/Java.",
          en: "DataFrame with strong compile-time types in Scala/Java.",
        },
      },
      {
        term: "المخطط (Schema)",
        definition: {
          ar: "عقد أسماء الأعمدة وأنواعها وقابلية فراغها.",
          en: "Contract of column names, types, and nullability.",
        },
      },
      {
        term: "التسلسل (Serialization)",
        definition: {
          ar: "تحويل الكائنات لبايتات للنقل أو التخزين.",
          en: "Converting objects to bytes for transfer or storage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# DataFrame افتراضيًا (مخرجات متوقعة موثقة)\nfrom pyspark.sql import functions as F\ndf=spark.createDataFrame([(1,\'EG\',120.0),(2,\'EG\',80.0),(3,\'SA\',200.0)],["id","country","amount"])\ndf.groupBy("country").agg(F.sum("amount").alias("total")).show()',
    quiz: [
      {
        questionAr: "لماذا تحسّن DataFrame أفضل من RDD في العمل الجدولي؟",
        questionEn:
          "Why does DataFrame optimize better than RDD for tabular work?",
        optionsAr: [
          "لأن مخططها وعملياتها المعلنة تتيح للمحسّن إعادة ترتيب الخطة وتقليل النقل",
          "لأنها تعمل على آلة واحدة أسرع دائمًا، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "لأنها تلغي الأقسام والمهام نهائيًا",
          "لأنها تخزن كل شيء على السائق",
        ],
        optionsEn: [
          "Because its declared schema and operations let the optimizer reorder the plan and reduce transfer",
          "Because it always runs faster on one machine, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "Because it abolishes partitions and tasks entirely",
          "Because it stores everything on the driver",
        ],
        answer: 0,
        explanationAr: "معرفة Spark بالبنية هي وقود التحسين.",
        explanationEn: "Spark's knowledge of structure fuels optimization.",
      },
      {
        questionAr: "أي حالة تبرر RDD فعلًا؟",
        questionEn: "Which case genuinely justifies RDD?",
        optionsAr: [
          "تقرير مبيعات شهري بربط جداول منظمة، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "بيانات نصية غير منظمة تحتاج معالجة حرة قبل استقرار بنيتها",
          "عدّ صفوف جدول معروف المخطط",
          "أي كود Python جديد بلا سبب محدد",
        ],
        optionsEn: [
          "Monthly sales report joining structured tables, however sources, schemas, table sizes, and key distributions change over time",
          "Unstructured text needing free processing before its structure settles",
          "Counting rows of a known-schema table",
          "Any new Python code with no specific reason",
        ],
        answer: 1,
        explanationAr: "مرونة RDD لغير المنظم؛ الجدولي مكانه DataFrame.",
        explanationEn:
          "RDD flexibility is for the unstructured; tabular belongs to DataFrame.",
      },
      {
        questionAr: "ما خطر استنتاج المخطط تلقائيًا في الإنتاج؟",
        questionEn:
          "What is the risk of automatic schema inference in production?",
        optionsAr: [
          "يمنع استخدام SQL نهائيًا",
          "يجعل الكود أقصر من اللازم، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
          "مسح إضافي وأنواع قد تتغير بتغير البيانات فتنكسر الوظيفة فجأة",
          "يحول الأعمدة إلى صور",
        ],
        optionsEn: [
          "It forbids SQL entirely",
          "It makes code too short, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
          "Extra scan and types that may shift with data, breaking the job suddenly",
          "It turns columns into images",
        ],
        answer: 2,
        explanationAr: "عقد صريح ثابت أأمن من تخمين متغير.",
        explanationEn:
          "A fixed explicit contract is safer than shifting guesses.",
      },
      {
        questionAr: "أين توجد Dataset المكتوبة الأنواع عمليًا؟",
        questionEn: "Where does typed Dataset practically exist?",
        optionsAr: [
          "في PySpark كواجهة منفصلة إلزامية، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "في Excel فقط",
          "داخل HDFS كصيغة ملف",
          "في Scala وJava بأنواع وقت الترجمة",
        ],
        optionsEn: [
          "In PySpark as a mandatory separate API, even if that duplicates rows or publishes unreliable numbers to consumers",
          "Only in Excel",
          "Inside HDFS as a file format",
          "In Scala and Java with compile-time types",
        ],
        answer: 3,
        explanationAr: "Python واجهته DataFrame؛ الأنواع المترجمة لScala/Java.",
        explanationEn:
          "Python's API is DataFrame; compile-time types belong to Scala/Java.",
      },
    ],
  },
];
