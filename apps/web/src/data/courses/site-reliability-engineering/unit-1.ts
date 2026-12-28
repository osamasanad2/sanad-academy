import type { CourseLesson } from "@/data/course-types";

export const sreUnit1Lessons: CourseLesson[] = [
  {
    slug: "what-is-sre-toil-devops",
    titleAr:
      "ما هندسة موثوقية المواقع (SRE)؟ الموثوقية والعمل اليدوي المتكرر (Toil) وعلاقتها بـDevOps",
    titleEn: "What is SRE? Reliability, toil, and its relation to DevOps",
    summaryAr:
      "مدخل من الصفر: لماذا تتعطل الخدمات، وكيف تجعل SRE الموثوقية هندسة قابلة للقياس بدل بطولات ليلية، على خدمة متجر ترافقك طوال الكورس.",
    summaryEn:
      "From-zero entry: why services fail and how SRE makes reliability measurable engineering instead of night heroics, on a store service accompanying you throughout.",
    duration: "70 دقيقة",
    source: "https://sre.google/sre-book/introduction/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تعريف الموثوقية من منظور المستخدم لا الخادم.",
      "التمييز بين SRE وDevOps والعمليات التقليدية.",
      "قياس العمل اليدوي المتكرر Toil وتصنيفه.",
      "شرح لماذا 100% توافر هدف خاطئ اقتصاديًا.",
      "رسم خريطة خدمة متجر ومكوناتها ونقاط فشلها.",
    ],
    objectivesEn: [
      "Define reliability from the user perspective, not the server.",
      "Distinguish SRE, DevOps, and traditional operations.",
      "Measure and classify toil.",
      "Explain why 100% availability is an economically wrong target.",
      "Map a store service, its components, and failure points.",
    ],
    explanationAr: [
      "الموثوقية (Reliability) أن تعمل الخدمة كما يتوقع المستخدم حين يحتاجها: يفتح المتجر، يدفع، يصله تأكيد. خادم يعمل لكن الدفع يفشل يعني خدمة غير موثوقة مهما قال لوحة المراقبة.",
      "هندسة موثوقية المواقع (Site Reliability Engineering) وُلدت في Google: تطبيق هندسة البرمجيات على التشغيل. بدل فريق عمليات ينفذ يدويًا، مهندسون يبنون أنظمة تراقب وتصلح وتتوسع ذاتيًا قدر الإمكان.",
      "العمل اليدوي المتكرر (Toil) عمل تشغيلي يدوي متكرر قابل للأتمتة لا يضيف قيمة دائمة: إعادة تشغيل خدمة كل ليلة، نسخ تقارير، رفع حد يدويًا. قاعدة Google: لا يتجاوز 50% من وقت مهندس SRE، والباقي هندسة تزيله.",
      "DevOps ثقافة وممارسات تعاون وتسليم سريع؛ SRE تنفيذ محدد لها بأهداف موثوقية مقاسة وميزانية خطأ. و100% توافر مستحيل ومكلف بلا حدود، والمستخدم لا يلاحظ الفرق فوق حد معين، فنختار هدفًا كافيًا ونستثمر الباقي في المزايا.",
    ],
    explanationEn: [
      "Reliability means the service works as the user expects when needed: open store, pay, get confirmation. A running server with failing payments is unreliable whatever the dashboard says.",
      "SRE was born at Google: applying software engineering to operations. Instead of operators executing manually, engineers build systems that monitor, heal, and scale themselves as far as possible.",
      "Toil is manual, repetitive, automatable operational work with no lasting value: nightly restarts, copying reports, manual limit raises. Google's rule: at most 50% of an SRE's time; the rest is engineering that eliminates it.",
      "DevOps is culture and practices of collaboration and fast delivery; SRE is a concrete implementation with measured reliability targets and error budgets. 100% availability is impossible and unboundedly costly, and users stop noticing past a point, so we pick a sufficient target and invest the rest in features.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب نسبة نجاح طلبات المتجر اليوم بأربعة أسطر.",
            "(1) العدد الكلي للطلبات. (2) الطلبات الفاشلة. (3) الناجحة مقسومة على الكلي مضروبة في 100. (4) طباعة النسبة برقم عشري واحد.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute today's store request success rate in four lines.",
            "(1) Total requests. (2) Failed requests. (3) Successful divided by total times 100. (4) Print the percentage with one decimal.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'total = 1000\nfailed = 5\nsuccess = (total - failed) / total * 100\nprint(f"success={success:.1f}%")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "success=99.5%",
        },
      },
      {
        title: {
          ar: "خريطة الخدمة ونقاط الفشل",
          en: "Service map and failure points",
        },
        paragraphs: {
          ar: [
            "متجرنا: واجهة ويب، خدمة طلبات، خدمة دفع، قاعدة بيانات، طابور رسائل. كل مكوّن قد يفشل وحده أو يُسقط غيره. أول عمل SRE رسم هذه الخريطة ومعرفة ما يراه المستخدم عند فشل كل جزء: دفع معطّل أسوأ من توصيات معطلة.",
          ],
          en: [
            "Our store: web front end, orders service, payments service, database, message queue. Each can fail alone or drag others down. The first SRE job is mapping this and knowing what users see when each part fails: broken payments are worse than broken recommendations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'components = ["web", "orders", "payments", "database", "queue"]\nfor c in components:\n    print(c, "-> user impact if down")',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "web -> user impact if down\norders -> user impact if down\npayments -> user impact if down\ndatabase -> user impact if down\nqueue -> user impact if down",
        },
      },
      {
        title: {
          ar: "قياس Toil وتحويله لمشاريع",
          en: "Measuring toil and turning it into projects",
        },
        paragraphs: {
          ar: [
            "سجّل أسبوعًا: كل مهمة يدوية متكررة ومدتها. ما تكرر ثلاث مرات يستحق أتمتة أو إلغاء. الأتمتة الجيدة لها مالك واختبار وتنبيه عند فشلها، وإلا صارت Toil جديدًا أخطر لأنه صامت.",
          ],
          en: [
            "Log one week: every repetitive manual task and its duration. Anything repeated three times deserves automation or elimination. Good automation has an owner, tests, and an alert when it fails, otherwise it becomes new, silent, more dangerous toil.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tasks = {"restart": 30, "reports": 45, "limits": 15}\nprint("toil minutes/week:", sum(tasks.values()))',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "toil minutes/week: 90",
        },
        table: {
          title: {
            ar: "قرار: من يملك المشكلة؟",
            en: "Decision: who owns the problem?",
          },
          headers: {
            ar: ["الحالة", "المالك", "لماذا"],
            en: ["Situation", "Owner", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نشر بطيء يدوي",
                "DevOps + SRE",
                "أتمتة تسليم وموثوقية معًا",
              ],
              cellsEn: [
                "Slow manual deploys",
                "DevOps + SRE",
                "Delivery automation and reliability together",
              ],
            },
            {
              cellsAr: [
                "تعطل متكرر بلا قياس",
                "SRE",
                "أهداف وميزانية خطأ أولًا",
              ],
              cellsEn: [
                "Repeated outages, no measurement",
                "SRE",
                "Targets and error budget first",
              ],
            },
            {
              cellsAr: ["ميزة جديدة", "فريق المنتج", "SRE يراجع الجاهزية"],
              cellsEn: ["New feature", "Product team", "SRE reviews readiness"],
            },
            {
              cellsAr: ["مهمة يدوية أسبوعية", "أتمتة أو إلغاء", "Toil لا يبقى"],
              cellsEn: [
                "Weekly manual task",
                "Automate or eliminate",
                "Toil must not stay",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الموثوقية = الخادم يعمل",
          en: "Mistake: reliability = server up",
        },
        body: {
          ar: "المستخدم يقيس نجاح رحلته لا نبض الخادم.",
          en: "Users measure journey success, not server heartbeat.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هدف 100%",
          en: "Mistake: 100% target",
        },
        body: {
          ar: "يستهلك كل الموارد ويوقف المزايا بلا فائدة محسوسة.",
          en: "Consumes all resources and stops features with no felt benefit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بطولة بدل نظام",
          en: "Mistake: heroics instead of system",
        },
        body: {
          ar: "من يصلح ليلًا كل مرة يخفي عيبًا يجب هندسته.",
          en: "Repeated night fixes hide a defect that must be engineered away.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة متجرك",
          en: "Exercise: map your store",
        },
        prompt: {
          ar: "ارسم مكونات خدمة تعرفها وأثر فشل كل مكوّن على المستخدم مرتبًا بالأخطر.",
          en: "Draw components of a service you know and user impact of each failure, ranked worst first.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: 'parts = {"payments": 10, "search": 5, "recommendations": 2}\nfor name, impact in sorted(parts.items(), key=lambda x: -x[1]):\n    print(name, impact)',
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل Toil",
          en: "Exercise: toil log",
        },
        prompt: {
          ar: "احسب دقائق Toil أسبوعيًا ونسبتها من 40 ساعة وقرر أول أتمتة.",
          en: "Compute weekly toil minutes and its share of 40 hours; decide first automation.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: 'toil = 90\nprint(f"{toil / (40*60) * 100:.1f}%")',
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف الموثوقية من منظور المستخدم لا الخادم.",
      "التمييز بين SRE وDevOps والعمليات التقليدية.",
      "قياس العمل اليدوي المتكرر Toil وتصنيفه.",
      "شرح لماذا 100% توافر هدف خاطئ اقتصاديًا.",
      "رسم خريطة خدمة متجر ومكوناتها ونقاط فشلها.",
    ],
    takeawaysEn: [
      "Define reliability from the user perspective, not the server.",
      "Distinguish SRE, DevOps, and traditional operations.",
      "Measure and classify toil.",
      "Explain why 100% availability is an economically wrong target.",
      "Map a store service, its components, and failure points.",
    ],
    glossary: [
      {
        term: "Reliability",
        definition: {
          ar: "موثوقية: تعمل الخدمة كما يتوقع المستخدم.",
          en: "Service works as users expect.",
        },
      },
      {
        term: "Toil",
        definition: {
          ar: "عمل يدوي متكرر قابل للأتمتة.",
          en: "Manual repetitive automatable work.",
        },
      },
      {
        term: "SRE",
        definition: {
          ar: "هندسة موثوقية المواقع.",
          en: "Site reliability engineering.",
        },
      },
      {
        term: "DevOps",
        definition: {
          ar: "ثقافة تعاون وتسليم سريع.",
          en: "Collaboration and fast-delivery culture.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'tasks = {"restart": 30, "reports": 45, "limits": 15}\nprint("toil minutes/week:", sum(tasks.values()))',
    quiz: [
      {
        questionAr: "الخادم يعمل لكن الدفع يفشل لكل المستخدمين. الخدمة؟",
        questionEn: "Server up but payments fail for everyone. The service is?",
        optionsAr: [
          "غير موثوقة من منظور المستخدم",
          "موثوقة لأن الخادم يعمل",
          "موثوقة جزئيًا بلا قياس",
          "مشكلة تسويق",
        ],
        optionsEn: [
          "Unreliable from the user perspective",
          "Reliable because server is up",
          "Partly reliable, unmeasured",
          "A marketing problem",
        ],
        answer: 0,
        explanationAr: "الموثوقية رحلة المستخدم كاملة.",
        explanationEn: "Reliability is the whole user journey.",
      },
      {
        questionAr: "إعادة تشغيل يدوية كل ليلة 30 دقيقة. تصنيفها؟",
        questionEn: "Manual restart nightly for 30 minutes. Classification?",
        optionsAr: [
          "هندسة عميقة",
          "Toil يجب أتمتته أو إزالته سببه",
          "عمل منتج",
          "لا شيء",
        ],
        optionsEn: [
          "Deep engineering",
          "Toil to automate or remove its cause",
          "Product work",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "يدوي متكرر قابل للأتمتة = Toil.",
        explanationEn: "Manual repetitive automatable = toil.",
      },
      {
        questionAr: "لماذا لا نهدف 100% توافر؟",
        questionEn: "Why not target 100% availability?",
        optionsAr: [
          "لأنه ممنوع",
          "لأن القياس صعب فقط",
          "كلفة لا نهائية وفائدة لا يلاحظها المستخدم",
          "لأن المستخدم يكرهه",
        ],
        optionsEn: [
          "It is forbidden",
          "Only measurement is hard",
          "Unbounded cost, benefit users do not notice",
          "Users hate it",
        ],
        answer: 2,
        explanationAr: "نوازن الكلفة والفائدة المحسوسة.",
        explanationEn: "We balance cost against felt benefit.",
      },
      {
        questionAr: "الفرق الجوهري SRE عن عمليات تقليدية؟",
        questionEn: "Core difference of SRE from traditional ops?",
        optionsAr: [
          "أدوات أغلى",
          "مناوبات أطول",
          "خوادم أكثر",
          "هندسة برمجيات وأهداف مقاسة بدل تنفيذ يدوي",
        ],
        optionsEn: [
          "Pricier tools",
          "Longer shifts",
          "More servers",
          "Software engineering and measured targets instead of manual execution",
        ],
        answer: 3,
        explanationAr: "SRE يبني أنظمة لا ينفذ مهام فقط.",
        explanationEn: "SRE builds systems, not just executes tasks.",
      },
    ],
  },
  {
    slug: "availability-latency-percentiles",
    titleAr:
      "رياضيات الموثوقية: التوافر (Availability) وزمن الاستجابة والمئويات (Percentiles)",
    titleEn: "Reliability math: availability, latency, and percentiles",
    summaryAr:
      "تحويل «الموقع سريع ومتاح» لأرقام: تسعات التوافر، زمن التوقف المسموح، ولماذا المتوسط يكذب والمئوي 99 يصدق.",
    summaryEn:
      "Turning 'fast and available' into numbers: availability nines, allowed downtime, and why the average lies while p99 tells the truth.",
    duration: "80 دقيقة",
    source: "https://sre.google/sre-book/service-level-objectives/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "حساب التوافر من الناجح والكلي.",
      "تحويل التسعات لدقائق توقف مسموحة.",
      "شرح p50 وp95 وp99.",
      "كشف كذب المتوسط في زمن الاستجابة.",
      "ربط التأخير بتجربة المستخدم والدخل.",
    ],
    objectivesEn: [
      "Compute availability from successes and total.",
      "Convert nines to allowed downtime minutes.",
      "Explain p50, p95, p99.",
      "Expose the average's lie in latency.",
      "Link latency to user experience and revenue.",
    ],
    explanationAr: [
      "التوافر (Availability) نسبة الطلبات الناجحة أو زمن العمل. 99% تعني 7.3 ساعة توقف شهريًا، 99.9% تعني 43 دقيقة، 99.99% تعني 4.3 دقيقة. كل تسعة إضافية تكلف أضعافًا: نسخ، مناطق، مناوبة.",
      "زمن الاستجابة (Latency) مدة تنفيذ الطلب. المتوسط يخفي الذيل: 99 طلبًا في 10ms وطلب في 10 ثوانٍ متوسطه ~110ms يبدو جيدًا، لكن مستخدمًا من كل مئة يعاني.",
      "المئوي (Percentile) p99 يعني 99% من الطلبات أسرع من هذه القيمة و1% أبطأ. نقيس p50 للتجربة النموذجية وp95/p99 للذيل المؤلم، ونضع أهدافًا عليها لا على المتوسط.",
      "التأخير يقتل التحويل: دراسات التجارة تربط كل 100ms إضافية بانخفاض مبيعات. لذلك الموثوقية تشمل السرعة لا النجاح فقط: رد صحيح بعد 30 ثانية فشل عمليًا.",
    ],
    explanationEn: [
      "Availability is the share of successful requests or uptime. 99% allows 7.3h downtime/month, 99.9% allows 43 minutes, 99.99% allows 4.3 minutes. Each extra nine costs multiples: replicas, regions, on-call.",
      "Latency is request duration. The average hides the tail: 99 requests at 10ms and one at 10s average ~110ms, looking fine, while one user in a hundred suffers.",
      "p99 means 99% of requests are faster than this value and 1% slower. We track p50 for typical experience and p95/p99 for the painful tail, setting targets on them, not the average.",
      "Latency kills conversion: commerce studies link each extra 100ms to lower sales. Reliability includes speed, not just success: a correct reply after 30 seconds is practically a failure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب p95 من قائمة أزمنة صغيرة.",
            "(1) أزمنة بالملي ثانية فيها قيمة شاذة. (2) الترتيب تصاعديًا شرط المئويات. (3) عرض القائمة المرتبة. (4) اختيار عنصر قرب 95% من الترتيب.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute p95 from a small latency list.",
            "(1) Latencies in ms with one outlier. (2) Sorting is required for percentiles. (3) Show sorted list. (4) Pick element near 95% of order.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'lat = [10, 12, 11, 13, 200]\nlat.sort()\nprint(lat)\nprint("p95 approx:", lat[int(len(lat)*0.95)-1])',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "[10, 11, 12, 13, 200]\np95 approx: 13",
        },
      },
      {
        title: {
          ar: "التسعات ودقائق التوقف",
          en: "Nines and downtime minutes",
        },
        paragraphs: {
          ar: [
            "احسب ميزانيتك قبل وعد المستخدمين: هدف أعلى من قدرة معماريتك وعد كاذب. ابدأ بما تحققه فعلًا ثم ارفع تدريجيًا بمشاريع محددة.",
          ],
          en: [
            "Compute your budget before promising users: a target above your architecture's ability is a false promise. Start from what you actually achieve, then raise gradually with specific projects.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for nines in [99, 99.9, 99.99]:\n    print(nines, round((100-nines)/100*30*24*60,1), "min/month")',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "99 432.0 min/month\n99.9 43.2 min/month\n99.99 4.3 min/month",
        },
      },
      {
        title: {
          ar: "المتوسط مقابل المئوي",
          en: "Average vs percentile",
        },
        paragraphs: {
          ar: [
            "لوحة تعرض متوسطًا فقط تخفي معاناة الذيل. اعرض p50 وp95 وp99 معًا وعدد الطلبات، لأن مئويًا بلا حجم عينة مضلل عند حركة قليلة.",
          ],
          en: [
            "A dashboard showing only the average hides tail suffering. Show p50, p95, p99 together with request count, because a percentile without sample size misleads at low traffic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'lat=[10]*99+[10000]\nprint("avg",sum(lat)/len(lat))\nprint("p99",sorted(lat)[98])',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "avg 109.9\np99 10",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس؟",
            en: "Decision: which metric?",
          },
          headers: {
            ar: ["السؤال", "المقياس", "لماذا"],
            en: ["Question", "Metric", "Why"],
          },
          rows: [
            {
              cellsAr: ["تجربة نموذجية", "p50", "منتصف المستخدمين"],
              cellsEn: ["Typical experience", "p50", "Middle user"],
            },
            {
              cellsAr: ["معاناة الذيل", "p99", "أسوأ 1%"],
              cellsEn: ["Tail suffering", "p99", "Worst 1%"],
            },
            {
              cellsAr: ["وعد توافر", "نسبة نجاح", "طلبات لا زمن فقط"],
              cellsEn: [
                "Availability promise",
                "Success ratio",
                "Requests, not just time",
              ],
            },
            {
              cellsAr: ["سعة ذروة", "طلبات/ثانية", "حجم الحمل"],
              cellsEn: ["Peak capacity", "Requests/sec", "Load volume"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط فقط",
          en: "Mistake: average only",
        },
        body: {
          ar: "يخفي الذيل المؤلم.",
          en: "Hides painful tail.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسعات بلا حساب كلفة",
          en: "Mistake: nines without cost",
        },
        body: {
          ar: "كل تسعة أضعاف الكلفة.",
          en: "Each nine multiplies cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مئوي بعينة صغيرة",
          en: "Mistake: percentile, tiny sample",
        },
        body: {
          ar: "طلبان يجعلان p99 ضجيجًا.",
          en: "Two requests make p99 noise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ميزانية توقف",
          en: "Exercise: downtime budget",
        },
        prompt: {
          ar: "احسب دقائق التوقف لهدف 99.95% شهريًا.",
          en: "Compute downtime minutes for 99.95% monthly.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print((100-99.95)/100*30*24*60)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مئويات",
          en: "Exercise: percentiles",
        },
        prompt: {
          ar: "احسب p50 وp99 لقائمة أزمنة تولدها.",
          en: "Compute p50 and p99 for a latency list you generate.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "lat=sorted([5,9,7,20,8,6,100,9,10,11])\nprint(lat[4],lat[9])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حساب التوافر من الناجح والكلي.",
      "تحويل التسعات لدقائق توقف مسموحة.",
      "شرح p50 وp95 وp99.",
      "كشف كذب المتوسط في زمن الاستجابة.",
      "ربط التأخير بتجربة المستخدم والدخل.",
    ],
    takeawaysEn: [
      "Compute availability from successes and total.",
      "Convert nines to allowed downtime minutes.",
      "Explain p50, p95, p99.",
      "Expose the average's lie in latency.",
      "Link latency to user experience and revenue.",
    ],
    glossary: [
      {
        term: "Availability",
        definition: {
          ar: "توافر: نسبة النجاح أو العمل.",
          en: "Success or uptime ratio.",
        },
      },
      {
        term: "Latency",
        definition: {
          ar: "زمن استجابة الطلب.",
          en: "Request duration.",
        },
      },
      {
        term: "Percentile",
        definition: {
          ar: "مئوي: قيمة تحتها نسبة من الطلبات.",
          en: "Value below which a share of requests fall.",
        },
      },
      {
        term: "Tail latency",
        definition: {
          ar: "تأخير الذيل: أبطأ الطلبات.",
          en: "Slowest requests.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'lat=[10]*99+[10000]\nprint("avg",sum(lat)/len(lat))\nprint("p99",sorted(lat)[98])',
    quiz: [
      {
        questionAr: "99.9% شهريًا تسمح تقريبًا بـ؟",
        questionEn: "99.9% monthly allows about?",
        optionsAr: ["43 دقيقة توقف", "7 ساعات", "4 دقائق", "يوم"],
        optionsEn: ["43 minutes downtime", "7 hours", "4 minutes", "A day"],
        answer: 0,
        explanationAr: "0.1% من 43200 دقيقة.",
        explanationEn: "0.1% of 43200 minutes.",
      },
      {
        questionAr: "متوسط 110ms وp99 يساوي 10 ثوانٍ يعني؟",
        questionEn: "Average 110ms, p99 10s means?",
        optionsAr: [
          "الكل سريع",
          "1% يعانون تأخيرًا شديدًا يخفيه المتوسط",
          "القياس خاطئ حتمًا",
          "لا مستخدمين",
        ],
        optionsEn: [
          "All fast",
          "1% suffer severe latency hidden by average",
          "Measurement surely wrong",
          "No users",
        ],
        answer: 1,
        explanationAr: "الذيل مؤلم رغم متوسط جيد.",
        explanationEn: "Tail hurts despite good average.",
      },
      {
        questionAr: "p50 هو؟",
        questionEn: "p50 is?",
        optionsAr: [
          "أسرع طلب",
          "المتوسط دائمًا",
          "منتصف الطلبات أسرع منه",
          "أبطأ طلب",
        ],
        optionsEn: [
          "Fastest request",
          "Always the average",
          "Half of requests are faster",
          "Slowest request",
        ],
        answer: 2,
        explanationAr: "المئوي الخمسون وسيط.",
        explanationEn: "50th percentile is median.",
      },
      {
        questionAr: "رد صحيح بعد 30 ثانية لصفحة دفع؟",
        questionEn: "Correct reply after 30s for checkout?",
        optionsAr: [
          "نجاح كامل",
          "أفضل من السريع",
          "لا يقاس",
          "فشل عمليًا لتجربة المستخدم",
        ],
        optionsEn: [
          "Full success",
          "Better than fast",
          "Unmeasurable",
          "Practically a user-experience failure",
        ],
        answer: 3,
        explanationAr: "السرعة جزء من الموثوقية.",
        explanationEn: "Speed is part of reliability.",
      },
    ],
  },
  {
    slug: "sli-slo-sla-error-budget",
    titleAr:
      "مؤشرات وأهداف واتفاقيات مستوى الخدمة (SLI/SLO/SLA) وميزانية الخطأ (Error Budget)",
    titleEn: "SLI, SLO, SLA, and the error budget",
    summaryAr:
      "قلب SRE: قياس ما يهم المستخدم، هدف داخلي، وعد تعاقدي، وميزانية خطأ تحسم صراع السرعة والاستقرار بالأرقام.",
    summaryEn:
      "The heart of SRE: measure what matters to users, internal target, contractual promise, and an error budget settling speed-vs-stability with numbers.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/service-level-objectives/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تعريف SLI وSLO وSLA والفرق بينها.",
      "اختيار SLI من رحلة المستخدم.",
      "حساب ميزانية الخطأ واستهلاكها.",
      "استخدام الميزانية لقرارات إطلاق/تجميد.",
      "تجنب أهداف كثيرة أو غير قابلة للقياس.",
    ],
    objectivesEn: [
      "Define SLI, SLO, SLA and their differences.",
      "Choose SLIs from the user journey.",
      "Compute error budget and its consumption.",
      "Use budget for launch/freeze decisions.",
      "Avoid too many or unmeasurable targets.",
    ],
    explanationAr: [
      "مؤشر مستوى الخدمة (SLI) قياس: نسبة طلبات الدفع الناجحة خلال 28 يومًا. هدف مستوى الخدمة (SLO) قيمة مستهدفة: 99.9%. اتفاقية مستوى الخدمة (SLA) وعد تعاقدي بعقوبات، ويجب أن تكون أضعف من SLO ليبقى هامش أمان.",
      "ميزانية الخطأ (Error Budget) هي 100% ناقص SLO: عند 99.9% مسموح فشل 0.1%. هي عملة المخاطرة: تُنفق على إطلاقات وتجارب، فإذا نفدت توقف المزايا وتُصلح الموثوقية حتى تتجدد.",
      "SLI جيد من منظور المستخدم: نجاح، تأخير، حداثة بيانات، صحة نتيجة. قياس CPU ليس SLI لأنه لا يقول هل نجح المستخدم. ابدأ بمؤشرين أو ثلاثة لكل رحلة حرجة.",
      "سياسة الميزانية تُتفق مسبقًا كتابة: عند استهلاك 50% مراجعة، 100% تجميد مزايا. بلا اتفاق مسبق يتحول كل حادث لصراع آراء بدل تنفيذ سياسة.",
    ],
    explanationEn: [
      "An SLI is a measurement: share of successful payments over 28 days. An SLO is its target: 99.9%. An SLA is a contractual promise with penalties, and must be weaker than the SLO to keep a safety margin.",
      "The error budget is 100% minus SLO: at 99.9%, 0.1% failure is allowed. It is risk currency spent on launches and experiments; when exhausted, features stop and reliability is fixed until it refills.",
      "A good SLI is user-facing: success, latency, freshness, correctness. CPU is not an SLI; it does not say whether users succeeded. Start with two or three per critical journey.",
      "Budget policy is agreed in writing beforehand: at 50% consumed, review; at 100%, feature freeze. Without prior agreement every incident becomes an opinion fight instead of policy execution.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب ميزانية خطأ شهرية بعدد الطلبات.",
            "(1) طلبات الشهر. (2) الهدف 99.9%. (3) المسموح فشله = الكلي × 0.1%. (4) ألف فشل مسموح قبل كسر الهدف.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute monthly error budget in requests.",
            "(1) Monthly requests. (2) Target 99.9%. (3) Allowed failures = total × 0.1%. (4) One thousand failures allowed before breaking target.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'requests = 1_000_000\nslo = 99.9\nbudget = requests * (100 - slo) / 100\nprint("allowed failures:", round(budget))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "allowed failures: 1000",
        },
      },
      {
        title: {
          ar: "استهلاك الميزانية ومعدل الاحتراق",
          en: "Budget consumption and burn",
        },
        paragraphs: {
          ar: [
            "لا يكفي معرفة المتبقي؛ سرعة الاستهلاك تنذر: حرق 10% في ساعة يعني نفادًا في 10 ساعات. درس التنبيه يبني على معدل الاحتراق.",
          ],
          en: [
            "Remaining budget is not enough; consumption speed warns: burning 10% in an hour means exhaustion in 10 hours. The alerting lesson builds on burn rate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'budget=1000; used=250\nprint(f"used {used/budget*100:.0f}% remaining {budget-used}")',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "used 25% remaining 750",
        },
      },
      {
        title: {
          ar: "اختيار SLI لرحلة دفع",
          en: "Choosing SLIs for checkout",
        },
        paragraphs: {
          ar: [
            "نجاح الدفع، زمن تأكيد أقل من ثانيتين عند p95، وصحة المبلغ. ثلاثة مؤشرات تغطي الرحلة دون غرق في مئات القياسات.",
          ],
          en: [
            "Payment success, confirmation under two seconds at p95, and amount correctness. Three indicators cover the journey without drowning in hundreds of measurements.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'slis=["payment success","p95 confirm < 2s","amount correct"]\nprint("\\n".join(slis))',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "payment success\np95 confirm < 2s\namount correct",
        },
        table: {
          title: {
            ar: "قرار: SLI أم مقياس داخلي؟",
            en: "Decision: SLI or internal metric?",
          },
          headers: {
            ar: ["القياس", "النوع", "لماذا"],
            en: ["Measurement", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["نجاح الدفع", "SLI", "يراه المستخدم"],
              cellsEn: ["Payment success", "SLI", "User sees it"],
            },
            {
              cellsAr: ["CPU 80%", "داخلي", "سبب محتمل لا نتيجة"],
              cellsEn: ["CPU 80%", "Internal", "Possible cause, not outcome"],
            },
            {
              cellsAr: ["p95 تأكيد", "SLI", "سرعة محسوسة"],
              cellsEn: ["p95 confirmation", "SLI", "Felt speed"],
            },
            {
              cellsAr: ["عدد الحاويات", "داخلي", "تشغيل لا تجربة"],
              cellsEn: [
                "Container count",
                "Internal",
                "Operations, not experience",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SLA أقوى من SLO",
          en: "Mistake: SLA stronger than SLO",
        },
        body: {
          ar: "تدفع عقوبات قبل إنذارك الداخلي.",
          en: "You pay penalties before internal warning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عشرون SLO",
          en: "Mistake: twenty SLOs",
        },
        body: {
          ar: "لا أحد يملكها ولا تُحترم.",
          en: "Nobody owns them; none respected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميزانية بلا سياسة",
          en: "Mistake: budget without policy",
        },
        body: {
          ar: "رقم جميل لا يحسم قرارًا.",
          en: "A pretty number deciding nothing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ميزانية خدمتك",
          en: "Exercise: your budget",
        },
        prompt: {
          ar: "اختر SLO واحسب الفشل المسموح لحجم طلبات واقعي.",
          en: "Pick an SLO and compute allowed failures for realistic volume.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "req=500000; slo=99.95\nprint(int(req*(100-slo)/100))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة ميزانية",
          en: "Exercise: budget policy",
        },
        prompt: {
          ar: "اكتب سياسة عند 50% و75% و100% استهلاك.",
          en: "Write policy at 50%, 75%, 100% consumption.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "policy={50:'review',75:'slow launches',100:'freeze features'}\nprint(policy)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف SLI وSLO وSLA والفرق بينها.",
      "اختيار SLI من رحلة المستخدم.",
      "حساب ميزانية الخطأ واستهلاكها.",
      "استخدام الميزانية لقرارات إطلاق/تجميد.",
      "تجنب أهداف كثيرة أو غير قابلة للقياس.",
    ],
    takeawaysEn: [
      "Define SLI, SLO, SLA and their differences.",
      "Choose SLIs from the user journey.",
      "Compute error budget and its consumption.",
      "Use budget for launch/freeze decisions.",
      "Avoid too many or unmeasurable targets.",
    ],
    glossary: [
      {
        term: "SLI",
        definition: {
          ar: "مؤشر مستوى خدمة مقاس.",
          en: "Measured service level indicator.",
        },
      },
      {
        term: "SLO",
        definition: {
          ar: "هدف داخلي للمؤشر.",
          en: "Internal target for indicator.",
        },
      },
      {
        term: "SLA",
        definition: {
          ar: "وعد تعاقدي بعقوبات.",
          en: "Contractual promise with penalties.",
        },
      },
      {
        term: "Error budget",
        definition: {
          ar: "ميزانية خطأ مسموح.",
          en: "Allowed failure budget.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'slis=["payment success","p95 confirm < 2s","amount correct"]\nprint("\\n".join(slis))',
    quiz: [
      {
        questionAr: "SLI ناجح 99.85% وSLO 99.9% يعني؟",
        questionEn: "SLI 99.85%, SLO 99.9% means?",
        optionsAr: [
          "كسر الهدف ونفدت الميزانية",
          "تجاوز الهدف",
          "لا معنى",
          "SLA كُسر حتمًا",
        ],
        optionsEn: [
          "Target broken, budget exhausted",
          "Target exceeded",
          "Meaningless",
          "SLA surely broken",
        ],
        answer: 0,
        explanationAr: "أقل من الهدف يعني تجاوز المسموح.",
        explanationEn: "Below target means allowance exceeded.",
      },
      {
        questionAr: "أيها SLI صالح؟",
        questionEn: "Which is a valid SLI?",
        optionsAr: [
          "CPU",
          "نسبة تأكيدات دفع صحيحة",
          "عدد الخوادم",
          "حجم القرص",
        ],
        optionsEn: [
          "CPU",
          "Share of correct payment confirmations",
          "Server count",
          "Disk size",
        ],
        answer: 1,
        explanationAr: "SLI من تجربة المستخدم.",
        explanationEn: "SLI is user experience.",
      },
      {
        questionAr: "نفدت الميزانية قبل إطلاق كبير. السياسة السليمة؟",
        questionEn: "Budget exhausted before big launch. Sound policy?",
        optionsAr: [
          "إطلاق أسرع",
          "خفض SLO فورًا لإخفاء المشكلة",
          "تجميد مزايا وإصلاح موثوقية",
          "تجاهل",
        ],
        optionsEn: [
          "Launch faster",
          "Lower SLO to hide it",
          "Freeze features, fix reliability",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "الميزانية عملة مخاطرة نفدت.",
        explanationEn: "Risk currency is spent.",
      },
      {
        questionAr: "SLA يجب أن يكون؟",
        questionEn: "SLA should be?",
        optionsAr: [
          "أقوى من SLO",
          "مساويًا دائمًا",
          "سريًا",
          "أضعف من SLO بهامش أمان",
        ],
        optionsEn: [
          "Stronger than SLO",
          "Always equal",
          "Secret",
          "Weaker than SLO with safety margin",
        ],
        answer: 3,
        explanationAr: "تنذر داخليًا قبل العقوبة.",
        explanationEn: "Warn internally before penalty.",
      },
    ],
  },
  {
    slug: "golden-signals-red-use",
    titleAr: "المراقبة والإشارات الذهبية (Golden Signals) وRED وUSE",
    titleEn: "Monitoring, golden signals, RED and USE",
    summaryAr:
      "ماذا تراقب أولًا: تأخير وحركة وأخطاء وتشبع، وأطر RED للخدمات وUSE للموارد، بأدوات Prometheus وGrafana.",
    summaryEn:
      "What to monitor first: latency, traffic, errors, saturation; RED for services, USE for resources, with Prometheus and Grafana.",
    duration: "100 دقيقة",
    source: "https://sre.google/sre-book/monitoring-distributed-systems/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "شرح الإشارات الذهبية الأربع.",
      "تطبيق RED على خدمة وUSE على مورد.",
      "كتابة استعلام PromQL أساسي.",
      "التمييز بين مراقبة سبب ونتيجة.",
      "بناء لوحة خدمة واحدة مفيدة.",
    ],
    objectivesEn: [
      "Explain the four golden signals.",
      "Apply RED to a service, USE to a resource.",
      "Write a basic PromQL query.",
      "Distinguish cause vs symptom monitoring.",
      "Build one useful service dashboard.",
    ],
    explanationAr: [
      "الإشارات الذهبية: التأخير (Latency)، الحركة (Traffic)، الأخطاء (Errors)، التشبع (Saturation). إن راقبت أربعة أشياء فقط فهذه، لأنها تجيب: هل المستخدم يعاني؟ كم الحمل؟ ما يفشل؟ ما يقترب من الامتلاء؟",
      "RED للخدمات: معدل الطلبات (Rate)، الأخطاء (Errors)، المدة (Duration). USE للموارد: الاستخدام (Utilization)، التشبع (Saturation)، الأخطاء (Errors) لكل قرص ومعالج وطابور.",
      "Prometheus يجمع مقاييس (Metrics) بسحب دوري ويخزن سلاسل زمنية، وPromQL يستعلمها، وGrafana يعرضها لوحات. مقياس جيد له وسوم (Labels) محدودة العدد: خدمة ونقطة وحالة، لا معرف مستخدم.",
      "راقب النتيجة للمستخدم أولًا (أخطاء الدفع) ثم الأسباب (CPU قاعدة البيانات). تنبيه على كل سبب يغرقك؛ تنبيه على النتيجة يوقظك حين يهم.",
    ],
    explanationEn: [
      "Golden signals: latency, traffic, errors, saturation. If you monitor only four things, these: are users suffering? How much load? What fails? What nears full?",
      "RED for services: rate, errors, duration. USE for resources: utilization, saturation, errors per disk, CPU, queue.",
      "Prometheus scrapes metrics periodically into time series, PromQL queries them, Grafana dashboards them. Good metrics have bounded labels: service, endpoint, status—not user ID.",
      "Monitor user symptoms first (payment errors), then causes (database CPU). Alerting on every cause drowns you; alerting on symptoms wakes you when it matters.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب معدل أخطاء من عدّادات.",
            "(1) طلبات ناجحة. (2) طلبات خاطئة. (3) الخاطئة على الكلي. (4) معدل أخطاء 1%.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute error rate from counters.",
            "(1) Successful requests. (2) Failed requests. (3) Errors over total. (4) 1% error rate.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'ok = 990\nerr = 10\nrate = err / (ok + err) * 100\nprint(f"error rate={rate:.1f}%")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "error rate=1.0%",
        },
      },
      {
        title: {
          ar: "PromQL عملي",
          en: "Practical PromQL",
        },
        paragraphs: {
          ar: [
            "معدل أخطاء خمس دقائق ونسبة نجاح ومئوي تأخير من هيستوغرام. اكتب الاستعلام واختبره على بيانات حقيقية قبل جعله تنبيهًا.",
          ],
          en: [
            "Five-minute error rate, success ratio, and latency percentile from a histogram. Write and test queries on real data before alerting on them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'queries=["rate(http_requests_total{status=~\'5..\'}[5m])","histogram_quantile(0.99, rate(http_duration_bucket[5m]))"]\nprint("\\n".join(queries))',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "rate(http_requests_total{status=~'5..'}[5m])\nhistogram_quantile(0.99, rate(http_duration_bucket[5m]))",
        },
      },
      {
        title: {
          ar: "تشبع يسبق الانهيار",
          en: "Saturation precedes collapse",
        },
        paragraphs: {
          ar: [
            "طابور يكبر وذاكرة تقترب واتصالات تنفد: التشبع إنذار مبكر قبل الأخطاء. راقب طول الطابور وزمن الانتظار فيه لا حجمه فقط.",
          ],
          en: [
            "Growing queues, memory nearing limit, connections exhausting: saturation warns before errors. Monitor queue length and wait time, not just size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'queue=120; workers=4; per_sec=10\nprint("wait sec:", queue/(workers*per_sec))',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "wait sec: 3.0",
        },
        table: {
          title: {
            ar: "قرار: RED أم USE؟",
            en: "Decision: RED or USE?",
          },
          headers: {
            ar: ["الهدف", "الإطار", "مثال"],
            en: ["Target", "Frame", "Example"],
          },
          rows: [
            {
              cellsAr: ["خدمة طلبات", "RED", "معدل/أخطاء/مدة"],
              cellsEn: ["Orders service", "RED", "Rate/errors/duration"],
            },
            {
              cellsAr: ["قرص", "USE", "استخدام/تشبع/أخطاء"],
              cellsEn: ["Disk", "USE", "Utilization/saturation/errors"],
            },
            {
              cellsAr: ["طابور", "USE", "طول وانتظار"],
              cellsEn: ["Queue", "USE", "Length and wait"],
            },
            {
              cellsAr: ["واجهة API", "RED", "لكل نقطة نهاية"],
              cellsEn: ["API", "RED", "Per endpoint"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسوم بلا حدود",
          en: "Mistake: unbounded labels",
        },
        body: {
          ar: "معرف مستخدم وسمًا ينفجر بالسلاسل.",
          en: "User ID as label explodes series.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه على كل CPU",
          en: "Mistake: alert on every CPU",
        },
        body: {
          ar: "ضجيج يخفي النتيجة المهمة.",
          en: "Noise hides important symptom.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة بلا سؤال",
          en: "Mistake: dashboard without question",
        },
        body: {
          ar: "رسوم جميلة لا تقرر شيئًا.",
          en: "Pretty charts deciding nothing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لوحة خدمة",
          en: "Exercise: service dashboard",
        },
        prompt: {
          ar: "صمم لوحة RED لخدمة دفع بست لوحات كحد أقصى.",
          en: "Design a RED dashboard for payments, six panels max.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "panels=['rate','errors','p50','p99','queue','saturation']\nprint(panels)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: PromQL",
          en: "Exercise: PromQL",
        },
        prompt: {
          ar: "اكتب استعلام نسبة نجاح 5 دقائق.",
          en: "Write a 5-minute success-ratio query.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "q=\"sum(rate(req_total{status!~'5..'}[5m]))/sum(rate(req_total[5m]))\"\nprint(q)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح الإشارات الذهبية الأربع.",
      "تطبيق RED على خدمة وUSE على مورد.",
      "كتابة استعلام PromQL أساسي.",
      "التمييز بين مراقبة سبب ونتيجة.",
      "بناء لوحة خدمة واحدة مفيدة.",
    ],
    takeawaysEn: [
      "Explain the four golden signals.",
      "Apply RED to a service, USE to a resource.",
      "Write a basic PromQL query.",
      "Distinguish cause vs symptom monitoring.",
      "Build one useful service dashboard.",
    ],
    glossary: [
      {
        term: "Golden signals",
        definition: {
          ar: "إشارات ذهبية أربع.",
          en: "Four golden signals.",
        },
      },
      {
        term: "Saturation",
        definition: {
          ar: "تشبع مورد يقترب من حده.",
          en: "Resource nearing its limit.",
        },
      },
      {
        term: "PromQL",
        definition: {
          ar: "لغة استعلام Prometheus.",
          en: "Prometheus query language.",
        },
      },
      {
        term: "Label",
        definition: {
          ar: "وسم يميز سلسلة مقياس.",
          en: "Tag distinguishing a metric series.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'queue=120; workers=4; per_sec=10\nprint("wait sec:", queue/(workers*per_sec))',
    quiz: [
      {
        questionAr: "طابور يكبر بلا أخطاء بعد. الإشارة؟",
        questionEn: "Queue growing, no errors yet. Signal?",
        optionsAr: ["تشبع ينذر مبكرًا", "لا شيء", "نجاح كامل", "خطأ قياس"],
        optionsEn: [
          "Saturation warning early",
          "Nothing",
          "Full success",
          "Measurement error",
        ],
        answer: 0,
        explanationAr: "التشبع يسبق الانهيار.",
        explanationEn: "Saturation precedes collapse.",
      },
      {
        questionAr: "RED يناسب؟",
        questionEn: "RED fits?",
        optionsAr: ["قرصًا فقط", "خدمة طلبات", "ذاكرة فقط", "شبكة فقط"],
        optionsEn: [
          "Disk only",
          "A request service",
          "Memory only",
          "Network only",
        ],
        answer: 1,
        explanationAr: "RED للخدمات.",
        explanationEn: "RED is for services.",
      },
      {
        questionAr: "وسم معرف مستخدم في مقياس؟",
        questionEn: "User ID label on metric?",
        optionsAr: [
          "ممارسة ممتازة",
          "مطلوب دائمًا",
          "انفجار سلاسل زمنية",
          "بلا أثر",
        ],
        optionsEn: [
          "Excellent practice",
          "Always required",
          "Time-series explosion",
          "No effect",
        ],
        answer: 2,
        explanationAr: "الوسوم محدودة العدد.",
        explanationEn: "Labels must be bounded.",
      },
      {
        questionAr: "أول تنبيه توقظ له؟",
        questionEn: "First alert to wake for?",
        optionsAr: [
          "CPU 70%",
          "حاوية أعيدت",
          "قرص 60%",
          "أخطاء دفع للمستخدمين",
        ],
        optionsEn: [
          "CPU 70%",
          "Container restarted",
          "Disk 60%",
          "User payment errors",
        ],
        answer: 3,
        explanationAr: "النتيجة قبل السبب.",
        explanationEn: "Symptoms before causes.",
      },
    ],
  },
  {
    slug: "observability-logs-metrics-traces",
    titleAr:
      "قابلية الملاحظة (Observability): مقاييس وسجلات وتتبعات بـOpenTelemetry",
    titleEn: "Observability: metrics, logs, and traces with OpenTelemetry",
    summaryAr:
      "الفرق بين مراقبة وملاحظة، الركائز الثلاث، تتبع موزع يربط طلبًا عبر خدمات، وسجلات منظمة قابلة للبحث.",
    summaryEn:
      "Monitoring vs observability, the three pillars, distributed tracing across services, and structured searchable logs.",
    duration: "110 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/observability-primer/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "شرح الركائز الثلاث ومتى تستخدم كلًا.",
      "تتبع طلب عبر خدمات بمعرف تتبع.",
      "كتابة سجل منظم JSON بلا أسرار.",
      "استخدام OpenTelemetry مفاهيميًا.",
      "ربط مقياس بسجل بتتبع في تحقيق.",
    ],
    objectivesEn: [
      "Explain three pillars and when to use each.",
      "Trace a request across services with trace ID.",
      "Write structured JSON logs without secrets.",
      "Use OpenTelemetry concepts.",
      "Correlate metric, log, trace in investigation.",
    ],
    explanationAr: [
      "المراقبة تجيب أسئلة معروفة مسبقًا؛ قابلية الملاحظة (Observability) تتيح سؤال أسئلة جديدة عن نظام معقد من مخرجاته. الحوادث الحقيقية أسئلتها جديدة دائمًا تقريبًا.",
      "المقاييس (Metrics) أرقام مجمعة رخيصة للاتجاهات والتنبيه. السجلات (Logs) أحداث مفصلة للتحقيق. التتبعات (Traces) رحلة طلب واحد عبر خدمات بامتدادات (Spans) موقوتة.",
      "معرف التتبع (Trace ID) يمرر بين الخدمات في ترويسات، فيجمع كل امتداد وسجل لطلب واحد. بلا تمرير سياق تنقطع الرحلة عند أول خدمة.",
      "سجل منظم JSON بحقول ثابتة (زمن، مستوى، خدمة، معرف تتبع، رسالة) قابل للبحث والتصفية. لا أسرار ولا بيانات شخصية في السجلات أبدًا؛ ما يُسجل يُقرأ ويُسرّب.",
    ],
    explanationEn: [
      "Monitoring answers known questions; observability lets you ask new questions of a complex system from its outputs. Real incidents almost always ask new questions.",
      "Metrics are cheap aggregates for trends and alerts. Logs are detailed events for investigation. Traces follow one request across services with timed spans.",
      "Trace ID propagates between services in headers, joining every span and log of one request. Without context propagation the journey breaks at the first service.",
      "Structured JSON logs with fixed fields (time, level, service, trace ID, message) are searchable. Never secrets or personal data in logs; what is logged gets read and leaked.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "سجل منظم بسطرين.",
            "(1) استيراد مكتبة JSON. (2) طباعة قاموس كسجل JSON بحقول ثابتة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "A structured log in two lines.",
            "(1) Import JSON library. (2) Print dict as JSON log with fixed fields.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import json\nprint(json.dumps({"level":"error","service":"pay","trace_id":"abc","msg":"card declined"}))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput:
            '{"level": "error", "service": "pay", "trace_id": "abc", "msg": "card declined"}',
        },
      },
      {
        title: {
          ar: "رحلة تتبع عبر متجر",
          en: "Trace journey across store",
        },
        paragraphs: {
          ar: [
            "طلب دفع: واجهة 20ms، طلبات 50ms، دفع 800ms، قاعدة 30ms. التتبع يريك أن الدفع عنق الزجاجة لا تخمينًا.",
          ],
          en: [
            "Checkout: web 20ms, orders 50ms, payments 800ms, database 30ms. The trace shows payments is the bottleneck, no guessing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'spans={"web":20,"orders":50,"payments":800,"db":30}\nprint(max(spans,key=spans.get), max(spans.values()),"ms")',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "payments 800 ms",
        },
      },
      {
        title: {
          ar: "أخذ عينات وكلفة",
          en: "Sampling and cost",
        },
        paragraphs: {
          ar: [
            "تتبع كل طلب مكلف عند ملايين الطلبات؛ عيّن نسبة واحتفظ دائمًا بالأخطاء والبطيئة (Tail Sampling). المقاييس رخيصة فاجمعها كلها.",
          ],
          en: [
            "Tracing every request is costly at millions; sample a share and always keep errors and slow ones (tail sampling). Metrics are cheap—collect them all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'total=1_000_000; sample=0.01\nprint(int(total*sample),"traces kept")',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "10000 traces kept",
        },
        table: {
          title: {
            ar: "قرار: أي ركيزة؟",
            en: "Decision: which pillar?",
          },
          headers: {
            ar: ["السؤال", "الركيزة", "لماذا"],
            en: ["Question", "Pillar", "Why"],
          },
          rows: [
            {
              cellsAr: ["هل الأخطاء ترتفع؟", "مقاييس", "اتجاه مجمع"],
              cellsEn: ["Are errors rising?", "Metrics", "Aggregate trend"],
            },
            {
              cellsAr: ["لماذا فشل هذا الطلب؟", "سجلات+تتبع", "تفاصيل طلب"],
              cellsEn: [
                "Why did this request fail?",
                "Logs+trace",
                "Request detail",
              ],
            },
            {
              cellsAr: ["أين الوقت يضيع؟", "تتبع", "امتدادات موقوتة"],
              cellsEn: ["Where is time spent?", "Trace", "Timed spans"],
            },
            {
              cellsAr: ["تنبيه فوري", "مقاييس", "رخيص وسريع"],
              cellsEn: ["Immediate alert", "Metrics", "Cheap and fast"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في سجلات",
          en: "Mistake: secrets in logs",
        },
        body: {
          ar: "تتسرب لمن يقرأ السجلات.",
          en: "Leak to log readers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل نص حر فقط",
          en: "Mistake: free-text logs only",
        },
        body: {
          ar: "بحث وتصفية صعبان.",
          en: "Hard to search/filter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تتبع بلا تمرير سياق",
          en: "Mistake: tracing without propagation",
        },
        body: {
          ar: "رحلة مقطوعة عند أول خدمة.",
          en: "Journey breaks at first service.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل آمن",
          en: "Exercise: safe log",
        },
        prompt: {
          ar: "اكتب سجل خطأ منظمًا بلا بيانات بطاقة.",
          en: "Write structured error log with no card data.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "import json;print(json.dumps({'level':'error','service':'pay','code':'declined'}))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عنق زجاجة",
          en: "Exercise: bottleneck",
        },
        prompt: {
          ar: "من امتدادات معطاة حدد الأبطأ ونسبته.",
          en: "From given spans find slowest and its share.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "s={'web':20,'pay':800,'db':30};print(max(s.values())/sum(s.values()))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح الركائز الثلاث ومتى تستخدم كلًا.",
      "تتبع طلب عبر خدمات بمعرف تتبع.",
      "كتابة سجل منظم JSON بلا أسرار.",
      "استخدام OpenTelemetry مفاهيميًا.",
      "ربط مقياس بسجل بتتبع في تحقيق.",
    ],
    takeawaysEn: [
      "Explain three pillars and when to use each.",
      "Trace a request across services with trace ID.",
      "Write structured JSON logs without secrets.",
      "Use OpenTelemetry concepts.",
      "Correlate metric, log, trace in investigation.",
    ],
    glossary: [
      {
        term: "Observability",
        definition: {
          ar: "ملاحظة: أسئلة جديدة من المخرجات.",
          en: "New questions from outputs.",
        },
      },
      {
        term: "Trace",
        definition: {
          ar: "تتبع رحلة طلب.",
          en: "One request journey.",
        },
      },
      {
        term: "Span",
        definition: {
          ar: "امتداد موقوت داخل تتبع.",
          en: "Timed segment in trace.",
        },
      },
      {
        term: "Structured log",
        definition: {
          ar: "سجل JSON بحقول ثابتة.",
          en: "JSON log with fixed fields.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'total=1_000_000; sample=0.01\nprint(int(total*sample),"traces kept")',
    quiz: [
      {
        questionAr: "أخطاء ترتفع الآن، أول أداة؟",
        questionEn: "Errors rising now, first tool?",
        optionsAr: [
          "مقاييس للاتجاه والحجم",
          "سجل طلب واحد",
          "تتبع قديم",
          "لا شيء",
        ],
        optionsEn: [
          "Metrics for trend and volume",
          "One request log",
          "Old trace",
          "Nothing",
        ],
        answer: 0,
        explanationAr: "المجمع أولًا ثم التفاصيل.",
        explanationEn: "Aggregate first, details next.",
      },
      {
        questionAr: "طلب واحد بطيء عبر 5 خدمات؟",
        questionEn: "One slow request across 5 services?",
        optionsAr: ["متوسط CPU", "تتبع بامتداداته", "عدد خوادم", "حجم قرص"],
        optionsEn: [
          "CPU average",
          "Trace with its spans",
          "Server count",
          "Disk size",
        ],
        answer: 1,
        explanationAr: "التتبع يري أين الوقت.",
        explanationEn: "Trace shows where time went.",
      },
      {
        questionAr: "رقم بطاقة في سجل؟",
        questionEn: "Card number in log?",
        optionsAr: ["مفيد للتحقيق", "مشفر تلقائيًا", "ممنوع: سر يتسرب", "عادي"],
        optionsEn: [
          "Useful",
          "Auto-encrypted",
          "Forbidden: leaking secret",
          "Normal",
        ],
        answer: 2,
        explanationAr: "لا أسرار في السجلات.",
        explanationEn: "No secrets in logs.",
      },
      {
        questionAr: "بلا تمرير Trace ID؟",
        questionEn: "Without trace ID propagation?",
        optionsAr: [
          "أسرع وأفضل",
          "لا أثر",
          "تتضاعف الدقة",
          "تنقطع الرحلة بين الخدمات",
        ],
        optionsEn: [
          "Faster and better",
          "No effect",
          "Accuracy doubles",
          "Journey breaks between services",
        ],
        answer: 3,
        explanationAr: "السياق يربط الامتدادات.",
        explanationEn: "Context joins spans.",
      },
    ],
  },
  {
    slug: "alerting-burn-rate-oncall",
    titleAr:
      "التنبيه الذكي ومعدل احتراق الميزانية (Burn Rate) والمناوبة (On-call)",
    titleEn: "Smart alerting, error-budget burn rate, and on-call",
    summaryAr:
      "تنبيهات توقظ فقط حين يهم، نوافذ متعددة لمعدل الاحتراق، كتيب تشغيل لكل تنبيه، ومناوبة مستدامة بلا إرهاق.",
    summaryEn:
      "Alerts that wake only when it matters, multi-window burn rate, a runbook per alert, and sustainable on-call without burnout.",
    duration: "70 دقيقة",
    source: "https://sre.google/workbook/alerting-on-slos/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تصميم تنبيه على SLO لا على سبب.",
      "حساب معدل احتراق الميزانية.",
      "استخدام نوافذ سريعة وبطيئة معًا.",
      "كتابة كتيب تشغيل Runbook لتنبيه.",
      "تنظيم مناوبة عادلة ومستدامة.",
    ],
    objectivesEn: [
      "Design SLO-based alerts, not cause-based.",
      "Compute error-budget burn rate.",
      "Use fast and slow windows together.",
      "Write a runbook for an alert.",
      "Organize fair sustainable on-call.",
    ],
    explanationAr: [
      "تنبيه جيد: عاجل، قابل للتنفيذ، عن أثر مستخدم. ما لا يحتاج فعلًا فوريًا تذكرة لا إيقاظ. إرهاق التنبيهات (Alert Fatigue) يجعل المناوب يتجاهل الحقيقي.",
      "معدل الاحتراق (Burn Rate) سرعة استهلاك الميزانية: 1 يعني نفادًا بنهاية النافذة تمامًا، 10 يعني نفادًا في عُشر المدة. ننبه عند احتراق سريع بنافذة قصيرة وطويلة معًا لتقليل الإنذارات الكاذبة.",
      "كل تنبيه له كتيب تشغيل (Runbook): ماذا يعني، لوحات، خطوات أولى، تصعيد. تنبيه بلا كتيب سؤال امتحان في الثالثة فجرًا.",
      "المناوبة (On-call) عمل حقيقي يُحسب ويُعوّض ويدور بعدالة، مع تسليم مكتوب وحد لعدد الإيقاظات. مناوب مرهق يخطئ أكثر ويرحل أسرع.",
    ],
    explanationEn: [
      "A good alert is urgent, actionable, about user impact. What needs no immediate action is a ticket, not a wake-up. Alert fatigue makes on-call ignore the real one.",
      "Burn rate is budget consumption speed: 1 exhausts exactly at window end, 10 exhausts in a tenth. We alert on fast burn in short and long windows together to cut false alarms.",
      "Every alert has a runbook: meaning, dashboards, first steps, escalation. An alert without a runbook is an exam question at 3 a.m.",
      "On-call is real work, counted, compensated, fairly rotated, with written handover and wake-up limits. Exhausted on-call errs more and quits sooner.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب معدل احتراق بسيطًا.",
            "(1) ميزانية شهرية ألف فشل. (2) استهلاك ساعة واحدة. (3) معدل احتراق 3 يعني نفادًا في ثلث المدة إن استمر.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute a simple burn rate.",
            "(1) Monthly budget 1000 failures. (2) One hour consumption. (3) Burn 3 exhausts in a third of window if sustained.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'budget = 1000\nused_in_hour = 100\nprint("burn:", round(used_in_hour / budget * 30, 1))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "burn: 3.0",
        },
      },
      {
        title: {
          ar: "نوافذ متعددة",
          en: "Multi-window alerts",
        },
        paragraphs: {
          ar: [
            "احتراق 14.4 في ساعة و5 دقائق: إيقاظ فوري (نفاد 2% في ساعة). احتراق 1 في 3 أيام: تذكرة. السرعة تحدد الإلحاح.",
          ],
          en: [
            "Burn 14.4 over 1h and 5m: page now (2% budget in an hour). Burn 1 over 3 days: ticket. Speed sets urgency.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "alerts=[(14.4,'page'),(6,'page'),(1,'ticket')]\nfor b,a in alerts: print(b,a)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "14.4 page\n6 page\n1 ticket",
        },
      },
      {
        title: {
          ar: "كتيب تشغيل دفع",
          en: "Payments runbook",
        },
        paragraphs: {
          ar: [
            "تنبيه أخطاء دفع: تحقق لوحة RED، حالة مزود الدفع، آخر نشر، ثم ارجع بالنشر أو حوّل لمزود احتياطي، ووثق في قناة الحادثة.",
          ],
          en: [
            "Payment error alert: check RED dashboard, provider status, last deploy, then roll back or fail over to backup provider, documenting in incident channel.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "steps=['dashboard','provider status','last deploy','rollback or failover']\nprint(' -> '.join(steps))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "dashboard -> provider status -> last deploy -> rollback or failover",
        },
        table: {
          title: {
            ar: "قرار: إيقاظ أم تذكرة؟",
            en: "Decision: page or ticket?",
          },
          headers: {
            ar: ["الحالة", "الإجراء", "لماذا"],
            en: ["Situation", "Action", "Why"],
          },
          rows: [
            {
              cellsAr: ["احتراق سريع الآن", "إيقاظ", "ميزانية تنفد بساعات"],
              cellsEn: ["Fast burn now", "Page", "Budget gone in hours"],
            },
            {
              cellsAr: ["احتراق بطيء أيام", "تذكرة", "وقت للتحقيق نهارًا"],
              cellsEn: ["Slow burn days", "Ticket", "Daytime investigation"],
            },
            {
              cellsAr: ["CPU مرتفع بلا أثر", "لا تنبيه", "سبب بلا نتيجة"],
              cellsEn: [
                "High CPU, no impact",
                "No alert",
                "Cause without symptom",
              ],
            },
            {
              cellsAr: ["قرص يمتلئ بعد أسبوع", "تذكرة", "قابل للتخطيط"],
              cellsEn: ["Disk full in a week", "Ticket", "Plannable"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه على كل شيء",
          en: "Mistake: alert on everything",
        },
        body: {
          ar: "إرهاق وتجاهل الحقيقي.",
          en: "Fatigue, real ignored.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه بلا كتيب",
          en: "Mistake: alert without runbook",
        },
        body: {
          ar: "تخمين فجرًا.",
          en: "Guessing at dawn.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مناوبة بلا تعويض",
          en: "Mistake: uncompensated on-call",
        },
        body: {
          ar: "إرهاق ورحيل.",
          en: "Burnout and attrition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احتراق",
          en: "Exercise: burn rate",
        },
        prompt: {
          ar: "ميزانية 500 استُهلك 50 في 6 ساعات، احسب الاحتراق الشهري.",
          en: "Budget 500, 50 used in 6h; compute monthly burn.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(50/500*30*24/6)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كتيب",
          en: "Exercise: runbook",
        },
        prompt: {
          ar: "اكتب كتيب تنبيه من 5 خطوات لخدمة تختارها.",
          en: "Write a 5-step runbook for a service you choose.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['check','dashboard','recent change','mitigate','escalate'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم تنبيه على SLO لا على سبب.",
      "حساب معدل احتراق الميزانية.",
      "استخدام نوافذ سريعة وبطيئة معًا.",
      "كتابة كتيب تشغيل Runbook لتنبيه.",
      "تنظيم مناوبة عادلة ومستدامة.",
    ],
    takeawaysEn: [
      "Design SLO-based alerts, not cause-based.",
      "Compute error-budget burn rate.",
      "Use fast and slow windows together.",
      "Write a runbook for an alert.",
      "Organize fair sustainable on-call.",
    ],
    glossary: [
      {
        term: "Burn rate",
        definition: {
          ar: "معدل احتراق الميزانية.",
          en: "Budget consumption speed.",
        },
      },
      {
        term: "Runbook",
        definition: {
          ar: "كتيب خطوات تنبيه.",
          en: "Alert steps playbook.",
        },
      },
      {
        term: "On-call",
        definition: {
          ar: "مناوبة استجابة.",
          en: "Response duty rotation.",
        },
      },
      {
        term: "Alert fatigue",
        definition: {
          ar: "إرهاق من كثرة التنبيهات.",
          en: "Fatigue from excess alerts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "steps=['dashboard','provider status','last deploy','rollback or failover']\nprint(' -> '.join(steps))",
    quiz: [
      {
        questionAr: "احتراق 10 يعني؟",
        questionEn: "Burn rate 10 means?",
        optionsAr: [
          "نفاد الميزانية في عُشر المدة",
          "عشر أخطاء",
          "10% نجاح",
          "لا خطر",
        ],
        optionsEn: [
          "Budget exhausted in a tenth of window",
          "Ten errors",
          "10% success",
          "No risk",
        ],
        answer: 0,
        explanationAr: "السرعة عشرة أضعاف المخطط.",
        explanationEn: "Ten times planned speed.",
      },
      {
        questionAr: "CPU 90% والمستخدمون بخير؟",
        questionEn: "CPU 90%, users fine?",
        optionsAr: [
          "إيقاظ فوري",
          "تذكرة تحقيق لا إيقاظ",
          "إطفاء خادم",
          "تجاهل للأبد",
        ],
        optionsEn: [
          "Page now",
          "Investigation ticket, not page",
          "Shut server",
          "Ignore forever",
        ],
        answer: 1,
        explanationAr: "لا أثر مستخدم فلا إلحاح.",
        explanationEn: "No user impact, no urgency.",
      },
      {
        questionAr: "تنبيه بلا Runbook؟",
        questionEn: "Alert without runbook?",
        optionsAr: ["أسرع", "أدق", "عبء تخمين على المناوب", "مطلوب"],
        optionsEn: [
          "Faster",
          "More accurate",
          "Guessing burden on on-call",
          "Required",
        ],
        answer: 2,
        explanationAr: "الكتيب جزء من التنبيه.",
        explanationEn: "Runbook is part of alert.",
      },
      {
        questionAr: "نوافذ قصيرة وطويلة معًا؟",
        questionEn: "Short and long windows together?",
        optionsAr: [
          "تعقيد بلا فائدة",
          "إبطاء متعمد",
          "للزينة",
          "تأكيد سرعة واستمرار وتقليل كاذب",
        ],
        optionsEn: [
          "Useless complexity",
          "Deliberate delay",
          "Decoration",
          "Confirm speed and persistence, cut false alarms",
        ],
        answer: 3,
        explanationAr: "كلتاهما تحترق يعني حقيقي.",
        explanationEn: "Both burning means real.",
      },
    ],
  },
  {
    slug: "dashboards-slo-project-unit1",
    titleAr: "لوحات قيادة ومشروع وحدة: SLO كامل لخدمة متجر",
    titleEn: "Dashboards and unit project: complete SLO for a store service",
    summaryAr:
      "تجميع الوحدة: لوحة SLO واحدة تجيب هل نحن بخير، ومشروع تعريف مؤشرات وهدف وميزانية وتنبيهات لمتجر.",
    summaryEn:
      "Unit synthesis: one SLO dashboard answering are we okay, and a project defining indicators, target, budget, alerts for a store.",
    duration: "80 دقيقة",
    source: "https://sre.google/workbook/implementing-slos/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "بناء لوحة SLO بأسئلة واضحة.",
      "تعريف SLI/SLO لرحلتين حرجتين.",
      "حساب ميزانية وسياسة استهلاك.",
      "تصميم تنبيهي احتراق وكتيبيهما.",
      "عرض قرار إطلاق بميزانية متبقية.",
    ],
    objectivesEn: [
      "Build SLO dashboard with clear questions.",
      "Define SLI/SLO for two critical journeys.",
      "Compute budget and consumption policy.",
      "Design two burn alerts and runbooks.",
      "Present launch decision with remaining budget.",
    ],
    explanationAr: [
      "لوحة جيدة تبدأ بسؤال: هل المستخدمون بخير الآن؟ أعلى اللوحة حالة SLO والميزانية المتبقية، ثم RED، ثم أسباب محتملة. ترتيب من النتيجة للسبب كالتحقيق.",
      "مشروع الوحدة وثيقة SLO لمتجر: رحلة تصفح ورحلة دفع، مؤشر نجاح وتأخير لكل، نافذة 28 يومًا، هدف مبرر ببيانات حالية لا أمنية.",
      "هدف بلا بيانات أساس تخمين؛ قس أسبوعين أولًا ثم ضع هدفًا أعلى قليلًا من الحالي مع خطة مشاريع للوصول. SLO لا يُحقق أبدًا يُتجاهل، وسهل جدًا لا يحمي.",
      "العرض النهائي قرار: ميزانية متبقية 30% وإطلاق كبير غدًا؟ ناقش مخاطرة وتدرج إطلاق ومراقبة، ووثق القرار ومالكه.",
    ],
    explanationEn: [
      "A good dashboard starts with: are users okay now? Top shows SLO status and remaining budget, then RED, then possible causes—symptom to cause, like investigation.",
      "Unit project: SLO document for a store—browse and checkout journeys, success and latency indicator each, 28-day window, target justified by current data, not wishes.",
      "Target without baseline data is guessing; measure two weeks first, then set slightly above current with projects to reach it. Never-met SLOs get ignored; too-easy ones do not protect.",
      "Final presentation is a decision: 30% budget left, big launch tomorrow? Discuss risk, gradual rollout, monitoring; document decision and owner.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "حالة ميزانية بلون واحد.",
            "(1) نسبة ميزانية متبقية. (2) عتبة أمان 25%. (3) طباعة الحالة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Budget status in one line.",
            "(1) Remaining budget percent. (2) 25% safety threshold. (3) Print status.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'remaining = 30\nstatus = "ok" if remaining > 25 else "risk"\nprint(status)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "ok",
        },
      },
      {
        title: {
          ar: "وثيقة SLO نموذجية",
          en: "Sample SLO document",
        },
        paragraphs: {
          ar: [
            "دفع: نجاح 99.9% وp95 تأكيد <2s خلال 28 يومًا. تصفح: نجاح 99.5% وp95 <500ms. الدفع أشد لأنه مال وثقة.",
          ],
          en: [
            "Checkout: 99.9% success, p95 confirm <2s over 28 days. Browse: 99.5%, p95 <500ms. Checkout stricter: money and trust.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "slos={'checkout':99.9,'browse':99.5}\nfor k,v in slos.items(): print(k,v)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "checkout 99.9\nbrowse 99.5",
        },
      },
      {
        title: {
          ar: "قرار إطلاق بالميزانية",
          en: "Launch decision by budget",
        },
        paragraphs: {
          ar: [
            "ميزانية 30% وإطلاق تدريجي 5% ثم 25% ثم 100% مع إيقاف تلقائي عند احتراق سريع: مخاطرة محسوبة لا مقامرة.",
          ],
          en: [
            "30% budget and gradual rollout 5%, 25%, 100% with auto-stop on fast burn: calculated risk, not gambling.",
          ],
        },
        code: {
          language: "python",
          snippet: "for pct in [5,25,100]: print(f'rollout {pct}% watch burn')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "rollout 5% watch burn\nrollout 25% watch burn\nrollout 100% watch burn",
        },
        table: {
          title: {
            ar: "قرار: هدف أشد لمن؟",
            en: "Decision: stricter target for whom?",
          },
          headers: {
            ar: ["الرحلة", "الهدف", "لماذا"],
            en: ["Journey", "Target", "Why"],
          },
          rows: [
            {
              cellsAr: ["دفع", "99.9%", "مال وثقة"],
              cellsEn: ["Checkout", "99.9%", "Money and trust"],
            },
            {
              cellsAr: ["تصفح", "99.5%", "مهم أقل حساسية"],
              cellsEn: ["Browse", "99.5%", "Important, less sensitive"],
            },
            {
              cellsAr: ["توصيات", "99%", "تدهور مقبول"],
              cellsEn: ["Recommendations", "99%", "Degradation acceptable"],
            },
            {
              cellsAr: ["تقارير داخلية", "95%", "تأجيل مقبول"],
              cellsEn: ["Internal reports", "95%", "Delay acceptable"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: هدف من أمنية",
          en: "Mistake: wish-based target",
        },
        body: {
          ar: "بلا أساس قياس يُتجاهل.",
          en: "Without baseline, ignored.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة أسباب فقط",
          en: "Mistake: causes-only dashboard",
        },
        body: {
          ar: "لا تجيب هل المستخدم بخير.",
          en: "Does not answer user health.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق كامل بميزانية قليلة",
          en: "Mistake: full launch, low budget",
        },
        body: {
          ar: "مقامرة بلا تدرج.",
          en: "Gambling without rollout.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وثيقة SLO",
          en: "Exercise: SLO document",
        },
        prompt: {
          ar: "اكتب وثيقة SLO لرحلتين بميزانية وسياسة.",
          en: "Write SLO doc for two journeys with budget and policy.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'checkout':99.9,'browse':99.5,'window_days':28})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لوحة",
          en: "Exercise: dashboard",
        },
        prompt: {
          ar: "رتب 6 لوحات من نتيجة لسبب.",
          en: "Order six panels symptom to cause.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['SLO','budget','errors','latency','traffic','saturation'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء لوحة SLO بأسئلة واضحة.",
      "تعريف SLI/SLO لرحلتين حرجتين.",
      "حساب ميزانية وسياسة استهلاك.",
      "تصميم تنبيهي احتراق وكتيبيهما.",
      "عرض قرار إطلاق بميزانية متبقية.",
    ],
    takeawaysEn: [
      "Build SLO dashboard with clear questions.",
      "Define SLI/SLO for two critical journeys.",
      "Compute budget and consumption policy.",
      "Design two burn alerts and runbooks.",
      "Present launch decision with remaining budget.",
    ],
    glossary: [
      {
        term: "Dashboard",
        definition: {
          ar: "لوحة قيادة بأسئلة.",
          en: "Question-driven dashboard.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "قياس أساس قبل الهدف.",
          en: "Measurement before target.",
        },
      },
      {
        term: "Rollout",
        definition: {
          ar: "إطلاق تدريجي.",
          en: "Gradual release.",
        },
      },
      {
        term: "SLO document",
        definition: {
          ar: "وثيقة هدف وسياسة.",
          en: "Target and policy document.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for pct in [5,25,100]: print(f'rollout {pct}% watch burn')",
    quiz: [
      {
        questionAr: "أعلى لوحة SLO؟",
        questionEn: "Top of SLO dashboard?",
        optionsAr: [
          "حالة الهدف والميزانية المتبقية",
          "CPU",
          "عدد حاويات",
          "شعار",
        ],
        optionsEn: [
          "SLO status and remaining budget",
          "CPU",
          "Container count",
          "Logo",
        ],
        answer: 0,
        explanationAr: "النتيجة أولًا.",
        explanationEn: "Symptoms first.",
      },
      {
        questionAr: "هدف دفع أشد من تصفح لأن؟",
        questionEn: "Checkout target stricter because?",
        optionsAr: ["أسهل تقنيًا", "مال وثقة مستخدم", "أقل حركة", "عادة"],
        optionsEn: [
          "Technically easier",
          "Money and user trust",
          "Less traffic",
          "Habit",
        ],
        answer: 1,
        explanationAr: "الأثر يحدد الشدة.",
        explanationEn: "Impact sets strictness.",
      },
      {
        questionAr: "قبل وضع SLO؟",
        questionEn: "Before setting SLO?",
        optionsAr: ["وعد تسويقي", "شراء أداة", "قياس أساس أسبوعين", "تخمين"],
        optionsEn: [
          "Marketing promise",
          "Buy tool",
          "Two-week baseline measurement",
          "Guess",
        ],
        answer: 2,
        explanationAr: "بيانات قبل وعود.",
        explanationEn: "Data before promises.",
      },
      {
        questionAr: "ميزانية 30% وإطلاق كبير؟",
        questionEn: "30% budget, big launch?",
        optionsAr: [
          "إطلاق كامل فورًا",
          "إلغاء للأبد",
          "خفض SLO",
          "تدرج مع إيقاف عند احتراق سريع",
        ],
        optionsEn: [
          "Full launch now",
          "Cancel forever",
          "Lower SLO",
          "Gradual with stop on fast burn",
        ],
        answer: 3,
        explanationAr: "مخاطرة محسوبة.",
        explanationEn: "Calculated risk.",
      },
    ],
  },
];
