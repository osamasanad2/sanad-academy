import type { CourseLesson } from "@/data/course-types";

export const platformEngineeringUnit1Lessons: CourseLesson[] = [
  {
    slug: "what-is-platform-engineering",
    titleAr: "ما هندسة المنصات؟ (Platform Engineering): من الصفر المطلق",
    titleEn: "What Is Platform Engineering? From Absolute Zero",
    summaryAr:
      "من الصفر: ما المنصة (Platform) وما DevOps وما Kubernetes أصلًا، ثم لماذا ظهرت هندسة المنصات (Platform Engineering) لتخفيف العبء المعرفي عن المطورين بمنتج داخلي له مستخدمون وقياسات، وكيف تختلف عن DevOps وعن هندسة موثوقية المواقع (SRE).",
    summaryEn:
      "From zero: what a platform, DevOps, and Kubernetes actually are, then why platform engineering emerged to cut developers' cognitive load with an internal product that has users and metrics, and how it differs from DevOps and SRE.",
    duration: "70 دقيقة",
    source: "https://platformengineering.org/blog/what-is-platform-engineering",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "فضول فقط: ستقرأ ملف YAML صغيرًا مشروحًا سطرًا سطرًا.",
    ],
    prerequisitesEn: [
      "No prior background at all: every term is explained in Arabic and English at first use.",
      "Just curiosity: you will read a small YAML file explained line by line.",
    ],
    objectivesAr: [
      "تعريف المنصة (Platform) وهندسة المنصات (Platform Engineering) بلغة بسيطة.",
      "التمييز بين DevOps وSRE وهندسة المنصات: من يخدم من، وما الناتج؟",
      "شرح العبء المعرفي (Cognitive Load) ولماذا يقتل سرعة الفرق.",
      "قراءة وصف خدمة بسيط وتحديد مالكها ومسارها الذهبي.",
    ],
    objectivesEn: [
      "Define a platform and platform engineering in plain language.",
      "Distinguish DevOps, SRE, and platform engineering: who serves whom, what is the output?",
      "Explain cognitive load and why it kills team speed.",
      "Read a simple service descriptor and identify its owner and golden path.",
    ],
    explanationAr: [
      "ابدأ من الصفر المطلق. التطبيق (Application) هو البرنامج الذي يستخدمه الناس، مثل متجر إلكتروني. ليعمل التطبيق يحتاج خوادم (Servers) وشبكة وقاعدة بيانات وطريقة نشر (Deployment) أي إيصال نسخة جديدة للمستخدمين. المنصة (Platform) هي مجموعة الأدوات والخدمات الجاهزة التي تقف تحت التطبيقات وتجعل تشغيلها أسهل، مثل أساس المبنى والكهرباء والماء: ساكن الشقة لا يبني محطة كهرباء كل مرة. هندسة المنصات (Platform Engineering) هي بناء هذا الأساس كمنتج داخلي يخدم المطورين داخل الشركة، لا كومة أدوات عشوائية.",
      "قبل المنصات جاءت حركة DevOps، وهي ثقافة وممارسات تجمع التطوير (Development) والعمليات (Operations) لتسليم البرمجيات بسرعة وأمان بدل رمي الكود فوق الجدار لفريق آخر. نجحت DevOps، لكنها تركت كل فريق تطبيق مسؤولًا عن كل شيء: حاويات (Containers) وهي تغليف التطبيق مع مكتباته، وKubernetes وهو نظام يدير تشغيل الحاويات على خوادم كثيرة ويعيد تشغيلها عند الفشل، وشبكات وأمن ومراقبة. هذا هو العبء المعرفي (Cognitive Load): كمية ما يجب أن يعرفه الإنسان لينجز عمله، وحين يتجاوز حدّه يبطؤ كل شيء وتكثر الأخطاء.",
      "هنا تدخل هندسة المنصات: فريق صغير متخصص يبني منصة مطور داخلية (Internal Developer Platform, IDP) فيها طرق معبدة جاهزة تسمى المسارات الذهبية (Golden Paths): قالب خدمة جديد، نشر بضغطة، قاعدة بيانات بطلب واحد، وكلها بضوابط أمن مدمجة. أما هندسة موثوقية المواقع (Site Reliability Engineering, SRE) فتركز على موثوقية الخدمات للمستخدم النهائي: أهداف مستوى الخدمة (SLO) والحوادث. الفروق ليست حدودًا صارمة؛ الشركات الصغيرة تدمج الأدوار، لكن السؤال المميز لهندسة المنصات هو: كيف نجعل الطريق الصحيح هو الطريق الأسهل لكل فرق التطوير؟",
      "طبّق هذا على خدمة دفع جديدة في متجر إلكتروني: لو غيّرت قالب الخدمة الذهبي دون قياس، قد تظهر النتيجة في زمن إنشاء خدمة جديدة حتى أول نشر متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو كل فريق يخترع نشرًا مختلفًا فتتعطل التحديثات الأمنية؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "Start from absolute zero. An application is the program people use, such as an online store. To run, it needs servers, a network, a database, and deployment — delivering a new version to users. A platform is the set of ready tools and services beneath applications that makes running them easier, like a building's foundation, electricity, and water: a tenant does not build a power station each time. Platform engineering is building that foundation as an internal product serving the company's developers, not a random pile of tools.",
      "Before platforms came DevOps, a culture and set of practices joining development and operations to ship software fast and safely instead of throwing code over the wall. DevOps succeeded, but left every application team responsible for everything: containers (packaging an app with its libraries), Kubernetes (a system that runs containers across many servers and restarts them on failure), networking, security, and monitoring. That is cognitive load — how much a person must know to get work done — and past a limit everything slows and errors multiply.",
      "Platform engineering answers this: a small specialist team builds an internal developer platform (IDP) with paved roads called golden paths: a new-service template, one-click deployment, a database on request, all with security guardrails built in. Site reliability engineering (SRE) instead focuses on reliability for the end user: service-level objectives (SLOs) and incidents. Boundaries are not rigid — small companies merge roles — but platform engineering's distinguishing question is: how do we make the right way the easiest way for every development team?",
      "Apply this to a new payment service in an online store: changing the golden service template without measurement may surface in time from new service to first deployment late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is every team invents different deployment so security updates stall; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: خدمة بلا منصة وخدمة بمنصة",
          en: "Easy example first: a service without and with a platform",
        },
        paragraphs: {
          ar: [
            "تخيل مطورة تريد إطلاق خدمة دفع. بلا منصة: تطلب خادمًا، تثبت أدوات، تكتب إعدادات Kubernetes من ذاكرتها، تنتظر مراجعة أمن، وتصلح أخطاء شبكة؛ أسبوعان قبل أول سطر منطق دفع. بمنصة: تختار قالب «خدمة ويب» من الكتالوج، تملأ الاسم والمالك، فتُولد المستودعات وخط البناء والنشر والمراقبة تلقائيًا؛ ساعة واحدة. الفرق ليس ذكاء المطورة بل كمية العبء الذي حمله النظام عنها.",
            "لاحظ أن المنصة لم تلغِ Kubernetes أو الأمن؛ أخفتهما خلف واجهة بسيطة مع قيم افتراضية آمنة، وبقي باب الخروج للخبراء عند الحاجة الحقيقية. هذا مبدأ ذهبي: التجريد (Abstraction) يخفي التعقيد الشائع ولا يحبس المحتاج للتحكم العميق. وصف الخدمة التالي هو ما تكتبه المطورة فعلًا: اسم ومالك وقالب، لا مئات الأسطر.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — قالب الخدمة الذهبي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Imagine a developer launching a payment service. Without a platform: request a server, install tools, write Kubernetes configuration from memory, wait for security review, debug networking — two weeks before the first line of payment logic. With a platform: pick the 'web service' template from the catalog, fill name and owner, and repositories, build pipeline, deployment, and monitoring are generated — one hour. The difference is not the developer's talent but how much load the system carried for her.",
            "Notice the platform did not remove Kubernetes or security; it hid them behind a simple interface with safe defaults, keeping an escape hatch for experts with a real need. This is a golden principle: abstraction hides common complexity without imprisoning those who need deep control. The descriptor below is what the developer actually writes: a name, an owner, a template — not hundreds of lines.",
            "Try it yourself now: change one value in the example above — the golden service template — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# وصف خدمة بسيط: هذا كل ما يكتبه المطور\napiVersion: platform.example.io/v1   # نسخة مخطط المنصة\nkind: Service                        # نوع المورد: خدمة\nmetadata:\n  name: payments                     # اسم الخدمة\n  owner: team-checkout               # الفريق المالك المسؤول\nspec:\n  template: web-service              # المسار الذهبي المختار\n  tier: critical                     # أهمية الخدمة للمراقبة والدعم\n  database: postgres-small           # قاعدة بيانات جاهزة الحجم",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "kind=Service name=payments owner=team-checkout template=web-service (مخرجات تحقق YAML محليًا؛ موثقة كإخراج تحليل لا عنقود)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "المنصة منتج لا مشروع جانبي",
            en: "A platform is a product, not a side project",
          },
          body: {
            ar: "عامل المطورين كمستخدمين: لهم احتياجات ورضا وقياسات، وإلا بنيت أدوات لا يستخدمها أحد.",
            en: "Treat developers as users: they have needs, satisfaction, and metrics, or you build tools nobody uses.",
          },
        },
      },
      {
        title: {
          ar: "من يفعل ماذا: DevOps وSRE والمنصات",
          en: "Who does what: DevOps, SRE, and platforms",
        },
        paragraphs: {
          ar: [
            "DevOps سؤالها: كيف تتعاون فرق التطوير والعمليات لتسليم أسرع؟ ناتجها ممارسات وثقافة وأتمتة مشتركة. SRE سؤالها: كم الموثوقية الكافية وكيف نحققها؟ ناتجها أهداف SLO وميزانيات خطأ واستجابة حوادث. هندسة المنصات سؤالها: ما المنتج الداخلي الذي يجعل الفرق مستقلة وآمنة؟ ناتجها IDP ومسارات ذهبية وكتالوج خدمات. في شركة من عشرين مهندسًا قد يكون الثلاثة شخصًا واحدًا؛ في شركة من ألفين هم فرق منفصلة تتعاون.",
            "الخطأ الشائع تسمية فريق العمليات القديم «فريق منصة» دون تغيير طريقة العمل: تذاكر وانتظار وموافقات يدوية. المنصة الحقيقية خدمة ذاتية (Self-Service): المطور يطلب فيحصل فورًا ضمن ضوابط، والفريق يقيس زمن الانتظار ويقلله كما يقيس أي منتج رضا مستخدميه. الكود التالي يحسب وفورات زمن الإعداد كمثال عددي بسيط تراه بعينك.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — قالب الخدمة الذهبي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "DevOps asks: how do development and operations collaborate to ship faster? Its output is practices, culture, and shared automation. SRE asks: how much reliability is enough and how do we achieve it? Its output is SLOs, error budgets, and incident response. Platform engineering asks: what internal product makes teams autonomous and safe? Its output is an IDP, golden paths, and a service catalog. In a twenty-engineer company all three may be one person; in a two-thousand-engineer company they are separate collaborating teams.",
            "A common mistake is renaming the old operations team 'platform team' without changing how work flows: tickets, waiting, manual approvals. A real platform is self-service: the developer requests and receives immediately within guardrails, and the team measures waiting time and shrinks it like any product measures user satisfaction. The code below computes setup-time savings as a simple numeric example you can see.",
            "Try it yourself now: change one value in the example above — the golden service template — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب وفورات زمن إعداد خدمة: قبل المنصة وبعدها\nbefore_days, after_hours, services_per_year = 10, 1, 40\nsaved_hours = (before_days * 8 - after_hours) * services_per_year\nprint(f"saved={saved_hours}h/year")  # ساعات موفرة سنويًا',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "saved=3160h/year",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ابدأ بألم واحد متكرر",
            en: "Start with one repeated pain",
          },
          body: {
            ar: "أفضل أول مسار ذهبي هو أكثر مهمة مؤلمة متكررة، لا أكبر رؤية معمارية.",
            en: "The best first golden path is the most repeated painful task, not the biggest architectural vision.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي دور تحتاجه الآن؟",
          en: "Decision table: which role do you need now?",
        },
        headers: {
          ar: ["الحالة", "الدور الأنسب", "أول خطوة"],
          en: ["Situation", "Best-fit role", "First step"],
        },
        rows: [
          {
            cellsAr: [
              "فرق تتصارع عند كل إصدار",
              "DevOps",
              "أتمتة بناء ونشر مشتركة",
            ],
            cellsEn: [
              "Teams fight at every release",
              "DevOps",
              "Shared build and deploy automation",
            ],
          },
          {
            cellsAr: ["انقطاعات متكررة بلا أهداف", "SRE", "تعريف SLO وقياسه"],
            cellsEn: [
              "Repeated outages, no targets",
              "SRE",
              "Define and measure an SLO",
            ],
          },
          {
            cellsAr: [
              "كل فريق يعيد اختراع النشر",
              "هندسة منصات",
              "مسار ذهبي واحد لخدمة ويب",
            ],
            cellsEn: [
              "Every team reinvents deployment",
              "Platform engineering",
              "One golden path for web services",
            ],
          },
          {
            cellsAr: [
              "شركة صغيرة جدًا",
              "أدوار مدمجة",
              "منصة خفيفة بقوالب بسيطة",
            ],
            cellsEn: [
              "Very small company",
              "Merged roles",
              "A light platform of simple templates",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منصة بلا مستخدمين",
          en: "Mistake: a platform with no users",
        },
        body: {
          ar: "بناء أدوات لأنها ممتعة تقنيًا لا لأن فرقًا طلبتها؛ ابدأ بمقابلات وآلام حقيقية.",
          en: "Building tools because they are fun, not because teams asked; start with interviews and real pains.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجريد يحبس الجميع",
          en: "Mistake: abstraction that imprisons everyone",
        },
        body: {
          ar: "إن لم يستطع خبير الخروج عن القالب عند حاجة مشروعة، سيبني نظامًا موازيًا.",
          en: "If an expert cannot leave the template for a legitimate need, they will build a parallel system.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس الأدوات لا النتائج",
          en: "Mistake: measuring tools, not outcomes",
        },
        body: {
          ar: "عدد الأدوات المنشورة ليس نجاحًا؛ زمن التسليم ورضا المطورين هو النجاح.",
          en: "Tools shipped is not success; delivery time and developer satisfaction are.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب العبء المعرفي",
          en: "Exercise: estimate cognitive load",
        },
        prompt: {
          ar: "فريق تطبيق يتعامل مع 9 أدوات نشر ومراقبة وأمن، يقضي 30% من أسبوعه في أعمال بنية. احسب ساعات فريق من 6 مطورين شهريًا (4 أسابيع، 40 ساعة أسبوعيًا) تذهب للبنية، واقترح مسارًا ذهبيًا يخفضها للنصف.",
          en: "An app team juggles 9 deploy/monitoring/security tools and spends 30% of its week on infrastructure. Compute monthly hours (6 developers, 4 weeks, 40h/week) spent on infrastructure, and propose a golden path halving it.",
        },
        requirements: {
          ar: ["الحساب بالأرقام خطوة خطوة", "اقتراح مسار ذهبي محدد"],
          en: ["Step-by-step arithmetic", "A concrete golden-path proposal"],
        },
        hint: {
          ar: "اضرب عدد المطورين في الساعات ثم النسبة.",
          en: "Multiply developers by hours, then the ratio.",
        },
        solution: {
          language: "python",
          code: '# ساعات البنية شهريًا لفريق من ستة\nhours = 6 * 40 * 4 * 0.30\nprint(f"infra_hours={hours:.0f} halved_saves={hours/2:.0f}")',
          explanation: {
            ar: "الناتج 288 ساعة، وخفضها للنصف يوفر 144 ساعة شهريًا تذهب لميزات المستخدمين.",
            en: "Output is 288 hours; halving saves 144 hours monthly for user features.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الأسئلة",
          en: "Exercise: classify the questions",
        },
        prompt: {
          ar: "صنّف كل سؤال: DevOps أم SRE أم منصات؟ (1) لماذا تتعطل الموافقات بين الفريقين؟ (2) ما نسبة نجاح الطلبات المقبولة؟ (3) كيف ينشئ فريق جديد خدمة آمنة في ساعة؟ (4) من يستجيب لحادثة منتصف الليل؟",
          en: "Classify each question as DevOps, SRE, or platform: (1) Why do approvals stall between teams? (2) What request success ratio is acceptable? (3) How does a new team create a safe service in an hour? (4) Who responds to a midnight incident?",
        },
        requirements: {
          ar: ["تصنيف الأربعة مع تعليل سطر"],
          en: ["Classify all four with one-line reasons"],
        },
        hint: {
          ar: "اسأل: من المستفيد وما الناتج؟",
          en: "Ask: who benefits and what is the output?",
        },
        solution: {
          language: "text",
          code: "1 DevOps: تعاون وتسليم\n2 SRE: هدف موثوقية SLO\n3 منصات: منتج ذاتي الخدمة\n4 SRE: استجابة حوادث",
          explanation: {
            ar: "التصنيف يتبع الناتج: ممارسات، موثوقية، منتج داخلي، حوادث.",
            en: "Classification follows output: practices, reliability, internal product, incidents.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنصة أساس جاهز تحت التطبيقات، وهندستها بناء هذا الأساس كمنتج داخلي.",
      "DevOps ثقافة تسليم، وSRE موثوقية للمستخدم، والمنصات منتج للمطورين.",
      "العبء المعرفي الزائد يبطئ الفرق؛ المسارات الذهبية تخفضه بقيم آمنة.",
      "الخدمة الذاتية بضوابط هي قلب المنصة، لا التذاكر والانتظار.",
      "قِس زمن التسليم ورضا المطورين، لا عدد الأدوات.",
    ],
    takeawaysEn: [
      "A platform is a ready foundation under applications; engineering it means building it as an internal product.",
      "DevOps is delivery culture, SRE is user reliability, platforms are a product for developers.",
      "Excess cognitive load slows teams; golden paths cut it with safe defaults.",
      "Self-service with guardrails is the platform's heart, not tickets and waiting.",
      "Measure delivery time and developer satisfaction, not tool count.",
    ],
    glossary: [
      {
        term: "هندسة المنصات (Platform Engineering)",
        definition: {
          ar: "بناء منصة داخلية كمنتج يخدم فرق التطوير.",
          en: "Building an internal platform as a product serving development teams.",
        },
      },
      {
        term: "منصة المطور الداخلية (Internal Developer Platform, IDP)",
        definition: {
          ar: "الأدوات والخدمات الذاتية التي يستخدمها المطورون يوميًا.",
          en: "The self-service tools and services developers use daily.",
        },
      },
      {
        term: "المسار الذهبي (Golden Path)",
        definition: {
          ar: "طريق معبد مدعوم لإنجاز مهمة شائعة بأمان وسرعة.",
          en: "A paved, supported way to do a common task safely and fast.",
        },
      },
      {
        term: "العبء المعرفي (Cognitive Load)",
        definition: {
          ar: "كمية ما يجب معرفته لإنجاز العمل.",
          en: "How much one must know to get work done.",
        },
      },
      {
        term: "الخدمة الذاتية (Self-Service)",
        definition: {
          ar: "حصول المطور على ما يحتاجه فورًا دون تذكرة وانتظار.",
          en: "Developers get what they need immediately, without tickets and waiting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مقارنة زمن إعداد خدمة قبل المنصة وبعدها\nbefore, after = 80, 1  # ساعات\nprint(f"before={before}h after={after}h speedup={before//after}x")',
    quiz: [
      {
        questionAr:
          "مطورة تنتظر أسبوعين لإعداد خدمة جديدة كل مرة. ما التشخيص الأقرب؟",
        questionEn:
          "A developer waits two weeks to set up each new service. Closest diagnosis?",
        optionsAr: [
          "ضعف لغة البرمجة التي تستخدمها في عملها اليومي المعتاد",
          "عبء معرفي وغياب مسار ذهبي ذاتي الخدمة",
          "حاجة لاجتماعات أكثر بين الفرق المختلفة أسبوعيًا",
          "بطء حاسوبها الشخصي في تشغيل المحرر والأدوات",
        ],
        optionsEn: [
          "Weakness in the programming language she uses daily",
          "Cognitive load and no self-service golden path",
          "Need for more weekly meetings between different teams",
          "Her personal computer is slow running editor and tools",
        ],
        answer: 0,
        explanationAr:
          "الانتظار المتكرر وإعادة الاختراع علامة غياب منصة، لا ضعف فرد.",
        explanationEn:
          "Repeated waiting and reinvention signal a missing platform, not individual weakness.",
      },
      {
        questionAr: "ما سؤال هندسة المنصات المميز؟",
        questionEn: "What is platform engineering's distinguishing question?",
        optionsAr: [
          "كم نسبة نجاح الطلبات التي نعد بها المستخدمين؟",
          "كيف نجعل الطريق الصحيح هو الأسهل لكل الفرق؟",
          "من يستجيب لحادثة منتصف الليل وكيف يتصرف؟",
          "أي لغة برمجة نعتمدها في كل المشاريع القادمة؟",
        ],
        optionsEn: [
          "How much request success do we promise users?",
          "How do we make the right way easiest for all teams?",
          "Who responds to a midnight incident and how?",
          "Which programming language do we adopt for all projects?",
        ],
        answer: 1,
        explanationAr: "المنصة منتج يجعل الصحيح سهلًا؛ الموثوقية سؤال SRE.",
        explanationEn:
          "The platform makes the right way easy; reliability is SRE's question.",
      },
      {
        questionAr: "أي وصف أدق لKubernetes للمبتدئ؟",
        questionEn:
          "Which description of Kubernetes is most accurate for a beginner?",
        optionsAr: [
          "لغة برمجة جديدة لبناء واجهات المستخدم التفاعلية",
          "قاعدة بيانات لتخزين سجلات العملاء وطلباتهم اليومية",
          "نظام يدير تشغيل الحاويات ويعيد تشغيلها عند الفشل",
          "أداة تصميم رسومية لصنع شعارات الشركات الناشئة",
        ],
        optionsEn: [
          "A new programming language for interactive user interfaces",
          "A database storing customer records and daily orders",
          "A system running containers and restarting them on failure",
          "A graphic design tool for startup company logos",
        ],
        answer: 2,
        explanationAr: "Kubernetes منسق حاويات (Container Orchestrator).",
        explanationEn: "Kubernetes is a container orchestrator.",
      },
      {
        questionAr:
          "فريق منصة يقيس نجاحه بعدد الأدوات المنشورة فقط. ما المشكلة؟",
        questionEn:
          "A platform team measures success only by tools shipped. The problem?",
        optionsAr: [
          "الأدوات كثيرة العدد دائمًا أفضل من القليلة المركزة",
          "يجب قياس عدد الاجتماعات بدلًا من الأدوات المنشورة",
          "النجاح يُقاس بلون واجهة الأدوات وشكلها الخارجي",
          "لا قياس لأثرها في زمن التسليم أو رضا المطورين",
        ],
        optionsEn: [
          "Tools are always better when more numerous than focused few in all cases without any exception",
          "Count meetings instead of shipped tools for success",
          "Success is measured by tool interface color and shape",
          "No measurement of delivery-time or developer-satisfaction impact",
        ],
        answer: 3,
        explanationAr: "المنتج يُقاس بنتائج مستخدميه لا بمخرجاته.",
        explanationEn: "A product is measured by user outcomes, not outputs.",
      },
    ],
  },
  {
    slug: "idp-golden-paths-service-catalog",
    titleAr: "منصة المطور الداخلية والمسارات الذهبية (IDP & Golden Paths)",
    titleEn: "The Internal Developer Platform and Golden Paths",
    summaryAr:
      "تشريح منصة المطور الداخلية (IDP): كتالوج خدمات (Service Catalog) وقوالب (Templates) ومسارات ذهبية (Golden Paths) وبوابات هروب (Escape Hatches)، وكيف تصمم أول مسار ذهبي لخدمة ويب من الطلب حتى النشر والمراقبة.",
    summaryEn:
      "Anatomy of an internal developer platform (IDP): service catalog, templates, golden paths, and escape hatches, and how to design your first golden path for a web service from request to deployment and monitoring.",
    duration: "75 دقيقة",
    source: "https://backstage.io/docs/overview/what-is-backstage",
    prerequisitesAr: [
      "الدرس السابق: معنى المنصة والمسار الذهبي.",
      "فكرة عامة عن مستودع Git: مكان حفظ الكود وتاريخه.",
    ],
    prerequisitesEn: [
      "Previous lesson: platform and golden path meanings.",
      "A general idea of a Git repository: where code and history live.",
    ],
    objectivesAr: [
      "تسمية مكونات IDP الأربعة ووظيفة كل منها.",
      "تصميم مسار ذهبي كامل لخدمة ويب بخطواته وضوابطه.",
      "التمييز بين قالب بداية ومسار ذهبي مستمر الدعم.",
      "وضع سياسة بوابة هروب عادلة لا تكسر الضوابط.",
    ],
    objectivesEn: [
      "Name the four IDP components and each one's job.",
      "Design a complete golden path for a web service with steps and guardrails.",
      "Distinguish a starter template from a continuously supported golden path.",
      "Set a fair escape-hatch policy that does not break guardrails.",
    ],
    explanationAr: [
      "منصة المطور الداخلية (Internal Developer Platform, IDP) ليست أداة واحدة تشتريها، بل تجربة متكاملة من أربع طبقات. الأولى الكتالوج (Service Catalog): سجل حي بكل خدمة ومالكها وحالتها وروابطها، يجيب «من يملك هذه الخدمة؟» في ثوانٍ بدل مطاردة الناس. الثانية القوالب (Templates) أو السقالات (Scaffolding): توليد مشروع جديد بكل ملفاته الصحيحة. الثالثة المسارات الذهبية (Golden Paths): الطرق المدعومة المستمرة للنشر والبيانات والمراقبة. الرابعة الضوابط (Guardrails): سياسات أمن وكلفة تعمل تلقائيًا في الخلفية.",
      "الفرق الدقيق الذي يغيب عن كثيرين: القالب لحظة بداية، أما المسار الذهبي فالتزام مستمر. قالب يولد كودًا ثم يترك الفريق وحده بعد شهر حين تتغير معايير الأمن؛ مسار ذهبي يعني أن فريق المنصة يحدّث القوالب وخطوط البناء والصور الأساسية، وتصل التحديثات للفرق بلا جهد تقريبًا. لهذا المسار الذهبي منتج له إصدارات ودعم وقياس تبنٍّ (Adoption)، لا ملف نسخ ولصق.",
      "كل مسار ذهبي ناجح له بوابة هروب (Escape Hatch): طريقة مشروعة موثقة للخروج عن الطريق المعبد عند حاجة حقيقية، مثل خدمة تحتاج شبكة خاصة أو أداءً استثنائيًا. بلا بوابة، يبني الخبراء أنظمة ظل (Shadow Systems) خارج الرؤية؛ وببوابة مفتوحة بلا شروط، يصبح المسار الذهبي مجرد اقتراح. التوازن: خروج موثق بمالك وسبب وتاريخ مراجعة، وتبقى ضوابط الأمن الأساسية غير قابلة للتجاوز.",
      "في مثال مسار خدمة ويب من الكتالوج حتى أول نشر اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما نسبة الخدمات على المسار الذهبي الذي سيتحرك، وما أسوأ فشل محتمل مثل قالب قديم يوزع ثغرة على كل خدمة جديدة؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير حجم قاعدة البيانات الافتراضي في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "An internal developer platform (IDP) is not one tool you buy but an integrated experience of four layers. First, the service catalog: a living registry of every service, owner, health, and links, answering 'who owns this service?' in seconds instead of chasing people. Second, templates or scaffolding: generating a new project with all the right files. Third, golden paths: the continuously supported roads for deployment, data, and monitoring. Fourth, guardrails: security and cost policies running automatically in the background.",
      "The subtle difference many miss: a template is a starting moment, a golden path is an ongoing commitment. A template generates code then abandons the team a month later when security standards change; a golden path means the platform team updates templates, pipelines, and base images, and updates reach teams with almost no effort. That is why a golden path is a product with versions, support, and adoption measurement, not a copy-paste file.",
      "Every successful golden path has an escape hatch: a legitimate, documented way off the paved road for a real need, such as a service needing special networking or exceptional performance. Without one, experts build shadow systems outside visibility; with an unconditional one, the golden path becomes a mere suggestion. The balance: a documented exit with owner, reason, and review date, while core security guardrails stay non-negotiable.",
      "In the example of a web-service path from catalog to first deployment, ask three questions before any decision: who benefits, which share of services on the golden path will move, and what is the worst plausible failure such as a stale template spreads a vulnerability to every new service? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing the default database size in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح مسار ذهبي لخدمة ويب خطوة خطوة",
          en: "Anatomy of a web-service golden path, step by step",
        },
        paragraphs: {
          ar: [
            "يبدأ المطور من الكتالوج: يختار «خدمة ويب جديدة»، يملأ الاسم والمالك واللغة. تولّد السقالات مستودعًا فيه كود بداية واختبارات وملف بناء حاوية وخط تكامل مستمر (CI) يفحص الكود، وملف نشر GitOps، ولوحات مراقبة وتنبيهات، ووثائق تشغيل (Runbook). كل ذلك بقيم آمنة: مستخدم غير جذري، حدود موارد، فحص ثغرات. أول نشر يحدث قبل أن يكتب المطور منطق عمله، فيتعلم الطريق وهو فارغ آمن.",
            "الوصف التالي بصيغة YAML يمثل تعريف قالب في كتالوج: خطواته ومدخلاته. اقرأه كوصفة: مدخلات قليلة من الإنسان، وخطوات كثيرة تنفذها الآلة بنفس الترتيب كل مرة. هذا هو جوهر الخدمة الذاتية: تقليل القرارات البشرية المتكررة إلى مدخلات ذات معنى فقط.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — حجم قاعدة البيانات الافتراضي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The developer starts in the catalog: chooses 'new web service', fills name, owner, language. Scaffolding generates a repository with starter code, tests, a container build file, a continuous integration (CI) pipeline that checks code, a GitOps deployment file, monitoring dashboards and alerts, and a runbook. All with safe values: non-root user, resource limits, vulnerability scanning. The first deployment happens before the developer writes business logic, so they learn the road while it is empty and safe.",
            "The YAML below represents a catalog template definition: its inputs and steps. Read it as a recipe: few inputs from the human, many steps the machine runs in the same order every time. That is the essence of self-service: shrinking repeated human decisions to only meaningful inputs.",
            "Try it yourself now: change one value in the example above — the default database size — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# تعريف قالب خدمة ويب في الكتالوج\napiVersion: scaffolder.backstage.io/v1beta3\nkind: Template\nmetadata:\n  name: web-service          # اسم القالب في الكتالوج\n  title: خدمة ويب جديدة\nspec:\n  owner: platform-team       # مالك القالب المسؤول عن تحديثه\n  parameters:                # مدخلات الإنسان القليلة\n    - title: بيانات الخدمة\n      properties:\n        name: {type: string}       # اسم الخدمة\n        owner: {type: string}      # الفريق المالك\n  steps:                     # خطوات الآلة المتكررة\n    - id: fetch\n      action: fetch:template       # جلب ملفات القالب\n    - id: publish\n      action: publish:github       # إنشاء المستودع\n    - id: register\n      action: catalog:register     # تسجيل الخدمة في الكتالوج",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "kind=Template name=web-service steps=3 (تحقق YAML محلي؛ موثق كتحليل لا تنفيذ كتالوج)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "القالب بداية والمسار التزام",
            en: "Template is a start, path is a commitment",
          },
          body: {
            ar: "من يملك تحديث القالب بعد ستة أشهر؟ إن لم توجد إجابة، فهو قالب لا مسار ذهبي.",
            en: "Who updates the template in six months? With no answer, it is a template, not a golden path.",
          },
        },
      },
      {
        title: {
          ar: "بوابات الهروب وأنظمة الظل",
          en: "Escape hatches and shadow systems",
        },
        paragraphs: {
          ar: [
            "حين يحتاج فريق خروجًا مشروعًا، يوثق: الخدمة، السبب التقني، ما الذي سيخرج عن المعيار، من يتحمل صيانته، ومتى نراجع القرار. فريق المنصة لا يعاقب الخروج؛ يتعلم منه: إن خرجت خمسة فرق لنفس السبب، فالمسار الذهبي ناقص ويجب توسيعه. هكذا تتحول الاستثناءات إلى خريطة طريق للمنصة بدل أن تكون فوضى مخفية.",
            "القياس يغلق الحلقة: نسبة الخدمات على المسار الذهبي، زمن إنشاء خدمة، وعدد الاستثناءات وأسبابها. مسار يستخدمه 20% فقط إما صعب أو لا يحل ألمًا حقيقيًا؛ والعلاج بحث مستخدمين لا إجبار. الكود التالي يحسب نسبة التبني من أرقام بسيطة.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — حجم قاعدة البيانات الافتراضي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "When a team needs a legitimate exit, it documents: the service, the technical reason, what leaves the standard, who maintains it, and when to review. The platform team does not punish exits; it learns from them: if five teams exit for the same reason, the golden path is incomplete and must widen. Exceptions thus become the platform's roadmap instead of hidden chaos.",
            "Measurement closes the loop: share of services on the golden path, service creation time, and exception count with reasons. A path used by only 20% is either hard or solves no real pain; the cure is user research, not coercion. The code below computes adoption from simple numbers.",
            "Try it yourself now: change one value in the example above — the default database size — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نسبة تبني المسار الذهبي\non_path, total = 64, 80\nprint(f"adoption={on_path/total:.0%} exceptions={total-on_path}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "adoption=80% exceptions=16",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تجبر قبل أن تُسهّل",
            en: "Do not mandate before you simplify",
          },
          body: {
            ar: "الإجبار على مسار صعب يصنع أنظمة ظل؛ اجعل المعبد أسرع من البري أولًا.",
            en: "Mandating a hard path creates shadow systems; make the paved road faster than the wild first.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: قالب أم مسار ذهبي أم خروج؟",
          en: "Decision table: template, golden path, or exit?",
        },
        headers: {
          ar: ["الحاجة", "الاختيار", "السبب"],
          en: ["Need", "Choice", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "خدمة ويب عادية جديدة",
              "مسار ذهبي كامل",
              "دعم وتحديثات مستمرة",
            ],
            cellsEn: [
              "Ordinary new web service",
              "Full golden path",
              "Continuous support and updates",
            ],
          },
          {
            cellsAr: ["تجربة سريعة مؤقتة", "قالب خفيف", "سرعة بلا التزام طويل"],
            cellsEn: [
              "Quick temporary experiment",
              "Light template",
              "Speed without long commitment",
            ],
          },
          {
            cellsAr: [
              "أداء شبكي استثنائي",
              "بوابة هروب موثقة",
              "حاجة حقيقية بمالك ومراجعة",
            ],
            cellsEn: [
              "Exceptional network performance",
              "Documented escape hatch",
              "Real need with owner and review",
            ],
          },
          {
            cellsAr: [
              "خمسة فرق تخرج لنفس السبب",
              "توسيع المسار الذهبي",
              "الاستثناء يكشف نقص المنتج",
            ],
            cellsEn: [
              "Five teams exit for same reason",
              "Widen the golden path",
              "Exceptions reveal product gaps",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتالوج يموت بعد الإطلاق",
          en: "Mistake: a catalog that dies after launch",
        },
        body: {
          ar: "سجل يُحدّث يدويًا يصبح كذبًا؛ اربطه بمصادر آلية كالمستودعات والنشر.",
          en: "A hand-updated registry becomes fiction; bind it to automated sources like repos and deployments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قالب واحد لكل شيء",
          en: "Mistake: one template for everything",
        },
        body: {
          ar: "خدمة ويب ومهمة مجدولة وعامل خلفي احتياجات مختلفة؛ مسارات قليلة مركزة أفضل.",
          en: "Web service, scheduled job, and background worker differ; few focused paths beat one bloated template.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضوابط بلا شرح",
          en: "Mistake: guardrails without explanation",
        },
        body: {
          ar: "رفض غامض يعلّم المطورين الالتفاف؛ كل رفض برسالة تشرح البديل الصحيح.",
          en: "Cryptic denials teach workarounds; every denial should explain the correct alternative.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مدخلات قالب",
          en: "Exercise: design template inputs",
        },
        prompt: {
          ar: "صمم قالب «عامل خلفي (Background Worker)» يعالج مهام من قائمة انتظار. حدد مدخلات الإنسان (5 كحد أقصى) وما تولده الآلة تلقائيًا (6 عناصر)، وبرر كل مدخل بسطر.",
          en: "Design a 'background worker' template processing queue jobs. Define human inputs (max 5) and what the machine generates (6 items), justifying each input in one line.",
        },
        requirements: {
          ar: ["مدخلات قليلة ذات معنى", "عناصر مولدة تشمل مراقبة وأمنًا"],
          en: [
            "Few meaningful inputs",
            "Generated items include monitoring and security",
          ],
        },
        hint: {
          ar: "اسأل عن كل مدخل: هل يحتاج قرارًا بشريًا فعلًا؟",
          en: "For each input ask: does it truly need a human decision?",
        },
        solution: {
          language: "text",
          code: "مدخلات: الاسم، المالك، اسم قائمة الانتظار، عدد النسخ\nمولّد: مستودع، خط CI، نشر GitOps، تنبيه تراكم مهام،\nلوحة مراقبة، حدود موارد وفحص ثغرات",
          explanation: {
            ar: "أربعة مدخلات بشرية وستة عناصر آلية بضوابط مدمجة.",
            en: "Four human inputs, six automated items with guardrails built in.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب التبني وقرر",
          en: "Exercise: compute adoption and decide",
        },
        prompt: {
          ar: "لديك 120 خدمة، 54 على المسار الذهبي، و30 استثناءً سببها «لا دعم لقواعد بيانات كبيرة». احسب نسبة التبني، وقرر الخطوة التالية مع تعليل.",
          en: "You have 120 services, 54 on the golden path, and 30 exceptions citing 'no large-database support'. Compute adoption and decide the next step with reasoning.",
        },
        requirements: {
          ar: ["نسبة صحيحة", "قرار مبني على سبب الاستثناء"],
          en: ["Correct ratio", "Decision based on exception reason"],
        },
        hint: {
          ar: "الاستثناء المتكرر خريطة طريق.",
          en: "Repeated exceptions are a roadmap.",
        },
        solution: {
          language: "python",
          code: '# نسبة التبني وحصة سبب الاستثناء\nprint(f"adoption={54/120:.0%} db_share={30/66:.0%}")',
          explanation: {
            ar: "التبني 45%، وسبب قاعدة البيانات 45% من الاستثناءات: أضف خيار قاعدة كبيرة للمسار.",
            en: "Adoption 45%; the database reason is 45% of exceptions: add a large-database option to the path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "IDP أربع طبقات: كتالوج وقوالب ومسارات ذهبية وضوابط.",
      "القالب لحظة بداية؛ المسار الذهبي التزام دعم وتحديث مستمر.",
      "بوابة الهروب الموثقة تمنع أنظمة الظل وتغذي خريطة الطريق.",
      "الكتالوج الحي يُبنى آليًا لا يدويًا.",
      "قِس التبني والاستثناءات، ووسّع المسار بدل إجبار الناس.",
    ],
    takeawaysEn: [
      "An IDP has four layers: catalog, templates, golden paths, guardrails.",
      "A template is a start; a golden path is ongoing support and updates.",
      "Documented escape hatches prevent shadow systems and feed the roadmap.",
      "A living catalog is built automatically, not by hand.",
      "Measure adoption and exceptions; widen the path instead of forcing people.",
    ],
    glossary: [
      {
        term: "كتالوج الخدمات (Service Catalog)",
        definition: {
          ar: "سجل حي بالخدمات ومالكيها وحالتها وروابطها.",
          en: "A living registry of services, owners, health, and links.",
        },
      },
      {
        term: "السقالات (Scaffolding)",
        definition: {
          ar: "توليد مشروع جديد بملفاته الصحيحة تلقائيًا.",
          en: "Automatically generating a new project with the right files.",
        },
      },
      {
        term: "الضوابط (Guardrails)",
        definition: {
          ar: "سياسات أمن وكلفة تعمل تلقائيًا في الخلفية.",
          en: "Security and cost policies running automatically in the background.",
        },
      },
      {
        term: "بوابة الهروب (Escape Hatch)",
        definition: {
          ar: "خروج مشروع موثق عن المسار المعبد عند حاجة حقيقية.",
          en: "A legitimate documented exit from the paved road for a real need.",
        },
      },
      {
        term: "التبني (Adoption)",
        definition: {
          ar: "نسبة الفرق أو الخدمات المستخدمة للمسار الذهبي.",
          en: "Share of teams or services using the golden path.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تبني المسار الذهبي عبر أربعة أرباع\nfor q, pct in enumerate([35, 52, 68, 80], 1):\n    print(f"Q{q} adoption={pct}%")',
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين قالب ومسار ذهبي؟",
        questionEn:
          "What is the essential difference between a template and a golden path?",
        optionsAr: [
          "القالب أجمل لونًا من المسار الذهبي في الواجهة",
          "المسار التزام دعم وتحديث مستمر، القالب بداية فقط",
          "القالب يستخدم YAML والمسار يستخدم لغة أخرى تمامًا",
          "لا فرق بينهما إطلاقًا في أي سياق عملي معروف",
        ],
        optionsEn: [
          "A template is prettier than a golden path in the interface in all cases without any exception",
          "A path is ongoing support and updates; a template is only a start",
          "Templates use YAML and paths use a completely different language",
          "There is no difference at all in any known practical context",
        ],
        answer: 1,
        explanationAr: "الاستمرارية والدعم هما الفرق.",
        explanationEn: "Continuity and support are the difference.",
      },
      {
        questionAr: "خمسة فرق خرجت عن المسار لنفس السبب. الاستنتاج الأصح؟",
        questionEn:
          "Five teams exited the path for the same reason. Best conclusion?",
        optionsAr: [
          "معاقبة الفرق الخمسة فورًا دون سماع أسبابها التقنية",
          "إلغاء المسار الذهبي كليًا والعودة للفوضى السابقة",
          "المسار ناقص ويحتاج توسيعًا يغطي هذه الحاجة",
          "تجاهل الأمر لأن الاستثناءات لا تعني شيئًا أبدًا",
        ],
        optionsEn: [
          "Punish the five teams immediately without hearing technical reasons",
          "Cancel the golden path entirely and return to prior chaos",
          "The path is incomplete and needs widening for this need",
          "Ignore it because exceptions never mean anything at all",
        ],
        answer: 2,
        explanationAr: "الاستثناء المتكرر إشارة منتج.",
        explanationEn: "Repeated exceptions are a product signal.",
      },
      {
        questionAr: "كتالوج خدمات يُحدّث يدويًا بجدول شهري. الخطر الأكبر؟",
        questionEn: "A service catalog updated by hand monthly. Biggest risk?",
        optionsAr: [
          "يصبح سريعًا أكثر من اللازم على المستخدمين الجدد",
          "تزداد ألوانه جمالًا مع مرور الوقت والاستخدام",
          "يستهلك ذاكرة الحواسيب الشخصية للمطورين جميعًا",
          "يتحول لبيانات قديمة لا يثق بها أحد فيُهجر",
        ],
        optionsEn: [
          "It becomes too fast for new users of the catalog in all cases without any exception",
          "Its colors grow more beautiful with time and use",
          "It consumes memory on all developers' personal computers",
          "It turns into stale data nobody trusts, so it is abandoned",
        ],
        answer: 3,
        explanationAr: "البيانات القديمة تقتل الثقة والاستخدام.",
        explanationEn: "Stale data kills trust and usage.",
      },
      {
        questionAr: "أي مدخل قالب يمثل قرارًا بشريًا ذا معنى؟",
        questionEn: "Which template input is a meaningful human decision?",
        optionsAr: [
          "اسم الخدمة والفريق المالك المسؤول عن تشغيلها",
          "لون زر النشر في واجهة الكتالوج الداخلية للفريق",
          "رقم إصدار كل مكتبة صغيرة داخل المشروع الجديد",
          "ترتيب الملفات الأبجدي داخل المستودع المولّد آليًا",
        ],
        optionsEn: [
          "Service name and the team owning and running it",
          "Color of the deploy button in the team's internal catalog UI",
          "Version number of every small library in the new project",
          "Alphabetical file order inside the generated repository",
        ],
        answer: 0,
        explanationAr: "الاسم والمالك قرارات بشرية؛ الباقي آلي.",
        explanationEn:
          "Name and owner are human decisions; the rest is automated.",
      },
    ],
  },
  {
    slug: "backstage-catalog-software-templates",
    titleAr:
      "Backstage: الكتالوج وقوالب البرمجيات (Backstage Catalog & Templates)",
    titleEn: "Backstage: Catalog and Software Templates",
    summaryAr:
      "Backstage من Spotify: بوابة مطور (Developer Portal) مفتوحة المصدر تجمع كتالوج الخدمات وقوالب البرمجيات (Software Templates) والإضافات (Plugins) والتوثيق، مع ملف catalog-info.yaml وخطوات قالب حقيقية ومتى لا تحتاج Backstage أصلًا.",
    summaryEn:
      "Backstage from Spotify: an open-source developer portal combining a service catalog, software templates, plugins, and documentation, with catalog-info.yaml, real template steps, and when you do not need Backstage at all.",
    duration: "80 دقيقة",
    source: "https://backstage.io/docs/overview/what-is-backstage",
    prerequisitesAr: [
      "مكونات IDP والمسارات الذهبية من الدرس السابق.",
      "قراءة YAML بسيطة.",
    ],
    prerequisitesEn: [
      "IDP components and golden paths from the previous lesson.",
      "Reading simple YAML.",
    ],
    objectivesAr: [
      "شرح ما يقدمه Backstage وما لا يقدمه.",
      "كتابة ملف catalog-info.yaml لخدمة بمالك وروابط.",
      "قراءة قالب برمجيات بخطواته ومدخلاته.",
      "الحكم متى يكفي كتالوج بسيط ومتى يبرر Backstage كلفته.",
    ],
    objectivesEn: [
      "Explain what Backstage provides and what it does not.",
      "Write a catalog-info.yaml for a service with owner and links.",
      "Read a software template with its steps and inputs.",
      "Judge when a simple catalog suffices and when Backstage earns its cost.",
    ],
    explanationAr: [
      "Backstage بوابة مطور (Developer Portal) مفتوحة المصدر أطلقتها Spotify ثم تبرعت بها لمؤسسة CNCF. فكرتها: واجهة واحدة يرى فيها المطور كل خدماته ومالكيها وحالتها ووثائقها، وينشئ خدمة جديدة من قالب. هي ليست منصة نشر ولا بديلًا عن Kubernetes أو GitOps؛ هي الطبقة الأمامية (Front Door) التي تجمع ما تحتها وتعرضه ببساطة. الخلط بين البوابة والمنصة كلها خطأ شائع مكلف.",
      "قلب Backstage كتالوج البرمجيات (Software Catalog) المبني على ملفات وصف صغيرة اسمها catalog-info.yaml تعيش داخل مستودع كل خدمة بجانب كودها. هذا قرار تصميمي ذكي: الوصف بجانب الكود يُراجع معه ويتحدث معه، لا في قاعدة بيانات منسية. يجمع Backstage هذه الملفات من كل المستودعات ويبني صورة حية: خدمة يملكها فريق، تعتمد على واجهة برمجية (API)، لها لوحة مراقبة ووثائق تشغيل.",
      "القطعة الثانية قوالب البرمجيات (Software Templates) بمحرك سقالات (Scaffolder) ينفذ خطوات: جلب ملفات، تعبئة متغيرات، نشر مستودع، تسجيل في الكتالوج. والثالثة الإضافات (Plugins) التي تصل أدواتك الحالية: حالة النشر من Argo CD، التكلفة، الحوادث. لكن Backstage مشروع يحتاج فريقًا يصونه ويحدّثه؛ شركة بعشرة مطورين قد يكفيها ملف كتالوج بسيط وقوالب مستودعات، وشركة بمئات الخدمات تربح من البوابة الموحدة.",
      "الخلاصة العملية من خدمة مدفوعات مسجلة في الكتالوج بمالكها وروابطها أن رابط لوحة المراقبة في الوصف ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في زمن العثور على مالك خدمة وفي ثقة الفرق وفي كلفة الحوادث. احذر وصف بلا مالك فتضيع المسؤولية عند الحادثة بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "Backstage is an open-source developer portal released by Spotify and donated to the CNCF. Its idea: one interface where a developer sees all services, owners, health, and docs, and creates a new service from a template. It is not a deployment platform nor a Kubernetes or GitOps replacement; it is the front door that gathers what lies beneath and presents it simply. Confusing the portal with the whole platform is a common, costly mistake.",
      "Backstage's heart is the software catalog, built from small descriptor files named catalog-info.yaml living inside each service's repository beside its code. This is a smart design choice: the descriptor beside the code is reviewed and updated with it, not forgotten in a database. Backstage harvests these files from all repositories into a living picture: a service owned by a team, depending on an API, with a dashboard and runbook.",
      "The second piece is software templates with a scaffolder engine running steps: fetch files, fill variables, publish a repository, register in the catalog. The third is plugins connecting your existing tools: deployment status from Argo CD, cost, incidents. But Backstage is a project needing a team to maintain and upgrade it; a ten-developer company may do fine with a simple catalog file and repository templates, while a company with hundreds of services profits from the unified portal.",
      "The practical summary from a payments service registered in the catalog with owner and links is that the dashboard link in the descriptor is not a technical detail but a product and operations decision together: it affects time to find a service owner, team trust, and incident cost. Guard against a descriptor with no owner so accountability vanishes in an incident with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "ملف وصف خدمة سطرًا سطرًا",
          en: "A service descriptor, line by line",
        },
        paragraphs: {
          ar: [
            "الملف التالي يعيش في جذر مستودع خدمة الدفع. لاحظ أنه يجيب الأسئلة التشغيلية الأربعة: ما هذا؟ من يملكه؟ أين أرى صحته؟ أين وثائقه؟ حقل lifecycle يفرق خدمة إنتاج حقيقية عن تجربة، وحقل system يربطها بنظام أكبر هو «التجارة». حين تتغير الملكية يعدّل الفريق هذا الملف في طلب دمج (Pull Request) يراجعه المالك الجديد، فتبقى الحقيقة موثقة.",
            "الروابط (links) وصفات صغيرة تصنع فرقًا يوميًا: لوحة مراقبة، سجلات، وثائق تشغيل. مطور مناوب في الثالثة فجرًا لا يبحث في محادثات قديمة؛ يفتح صفحة الخدمة فيجد كل شيء. هذه هي قيمة الكتالوج الحقيقية: تقليل زمن العثور على الحقيقة أثناء الضغط.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — رابط لوحة المراقبة في الوصف — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The file below lives at the root of the payments repository. Notice it answers four operational questions: what is this, who owns it, where do I see its health, where are its docs? The lifecycle field separates a real production service from an experiment, and system links it to a larger system, 'commerce'. When ownership changes, the team edits this file in a pull request reviewed by the new owner, keeping truth documented.",
            "Links are small details making a daily difference: dashboard, logs, runbook. An on-call developer at 3 a.m. does not search old chats; they open the service page and find everything. That is the catalog's real value: shrinking time-to-truth under pressure.",
            "Try it yourself now: change one value in the example above — the dashboard link in the descriptor — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# ملف وصف خدمة في كتالوج Backstage\napiVersion: backstage.io/v1alpha1\nkind: Component                 # مكوّن برمجي: خدمة\nmetadata:\n  name: payments                # اسم فريد في الكتالوج\n  description: خدمة معالجة المدفوعات\n  links:\n    - url: https://grafana.example.io/d/payments\n      title: لوحة المراقبة      # رابط الصحة المباشر\n    - url: https://docs.example.io/runbooks/payments\n      title: وثائق التشغيل\nspec:\n  type: service                 # نوع المكوّن\n  lifecycle: production         # إنتاج فعلي لا تجربة\n  owner: team-checkout          # المالك المسؤول\n  system: commerce              # النظام الأكبر المنتمي إليه",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "kind=Component name=payments owner=team-checkout lifecycle=production (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الوصف بجانب الكود",
            en: "Descriptor beside the code",
          },
          body: {
            ar: "ملف في المستودع يُراجع مع الكود؛ قاعدة بيانات منفصلة تُنسى.",
            en: "A file in the repository is reviewed with code; a separate database is forgotten.",
          },
        },
      },
      {
        title: {
          ar: "قالب برمجيات من المدخلات إلى التسجيل",
          en: "A software template from inputs to registration",
        },
        paragraphs: {
          ar: [
            "قالب Backstage وصفة خطوات بإجراءات جاهزة: fetch:template يجلب ملفات القالب ويعبئ المتغيرات، publish:github ينشئ المستودع، catalog:register يسجل الخدمة الجديدة فورًا فتظهر في الكتالوج بمالكها. المدخلات تُعرض كنموذج ودي بتحقق من الصيغة، فيستحيل تقريبًا إنشاء خدمة بلا مالك أو باسم مكرر.",
            "القالب الجيد يولد أيضًا ملف catalog-info.yaml نفسه وملف نشر GitOps ولوحة مراقبة، فتولد الخدمة كاملة الأعضاء. والقالب نفسه له مالك وإصدارات واختبارات: تغييره يمر بمراجعة كأي كود إنتاج، لأن خطأ فيه يتكاثر في كل خدمة جديدة. عامل القوالب كمنتجات لا كملفات مساعدة.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — رابط لوحة المراقبة في الوصف — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A Backstage template is a step recipe with ready actions: fetch:template grabs template files and fills variables, publish:github creates the repository, catalog:register immediately registers the new service so it appears in the catalog with its owner. Inputs render as a friendly validated form, making it nearly impossible to create a service without an owner or with a duplicate name.",
            "A good template also generates the catalog-info.yaml itself, a GitOps deployment file, and a dashboard, so the service is born complete. The template itself has an owner, versions, and tests: changing it goes through review like production code, because a flaw in it multiplies into every new service. Treat templates as products, not helper files.",
            "Try it yourself now: change one value in the example above — the dashboard link in the descriptor — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# قالب إنشاء خدمة: مدخلات قليلة وخطوات آلية\napiVersion: scaffolder.backstage.io/v1beta3\nkind: Template\nmetadata:\n  name: nodejs-service\n  title: خدمة Node.js جديدة\nspec:\n  owner: platform-team\n  parameters:\n    - title: بيانات الخدمة\n      required: [name, owner]     # لا خدمة بلا اسم ومالك\n      properties:\n        name: {type: string, pattern: '^[a-z][a-z0-9-]*$'}\n        owner: {type: string}\n  steps:\n    - id: fetch\n      action: fetch:template\n      input: {url: ./skeleton, values: {name: '${{ parameters.name }}'}}\n    - id: publish\n      action: publish:github\n      input: {repoUrl: 'github.com?owner=example&repo=${{ parameters.name }}'}\n    - id: register\n      action: catalog:register\n      input: {catalogInfoUrl: '${{ steps.publish.output.repoContentsUrl }}/catalog-info.yaml'}",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "kind=Template name=nodejs-service steps=3 required=[name, owner] (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "Backstage يحتاج صيانة",
            en: "Backstage needs maintenance",
          },
          body: {
            ar: "بوابة بلا فريق يحدّثها تتحول عبئًا؛ احسب كلفة التشغيل قبل التبني.",
            en: "A portal with no team updating it becomes a burden; count operating cost before adopting.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: Backstage أم بديل أخف؟",
          en: "Decision table: Backstage or a lighter alternative?",
        },
        headers: {
          ar: ["الوضع", "الاختيار", "السبب"],
          en: ["Situation", "Choice", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "10 مطورين و8 خدمات",
              "كتالوج بسيط وقوالب مستودعات",
              "كلفة البوابة لا تبرر بعد",
            ],
            cellsEn: [
              "10 developers, 8 services",
              "Simple catalog and repo templates",
              "Portal cost not yet justified",
            ],
          },
          {
            cellsAr: [
              "200 خدمة وفرق كثيرة",
              "Backstage بفريق منصة",
              "العثور على المالكين ألم يومي",
            ],
            cellsEn: [
              "200 services, many teams",
              "Backstage with a platform team",
              "Finding owners is a daily pain",
            ],
          },
          {
            cellsAr: [
              "أدوات متفرقة بلا واجهة موحدة",
              "Backstage وإضافات",
              "تجميع الحالة في مكان واحد",
            ],
            cellsEn: [
              "Scattered tools, no unified view",
              "Backstage with plugins",
              "Gather state in one place",
            ],
          },
          {
            cellsAr: [
              "لا أحد يصون البوابة",
              "تأجيل Backstage",
              "بوابة مهملة أسوأ من لا بوابة",
            ],
            cellsEn: [
              "Nobody maintains the portal",
              "Postpone Backstage",
              "A neglected portal is worse than none",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Backstage بديل عن GitOps",
          en: "Mistake: Backstage as a GitOps replacement",
        },
        body: {
          ar: "البوابة تعرض وتنشئ؛ النشر والمصالحة وظيفة Argo CD أو Flux تحتها.",
          en: "The portal displays and creates; deployment and reconciliation belong to Argo CD or Flux beneath it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتالوج بلا مالكين",
          en: "Mistake: a catalog without owners",
        },
        body: {
          ar: "خدمة بلا مالك في الكتالوج خدمة يتيمة عند الحادثة؛ اجعل المالك حقلًا إلزاميًا.",
          en: "An ownerless catalog service is an orphan in an incident; make owner mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافات لكل شيء",
          en: "Mistake: plugins for everything",
        },
        body: {
          ar: "كل إضافة كلفة صيانة وترقية؛ أضف ما يستخدمه المطورون فعلًا أسبوعيًا.",
          en: "Every plugin costs maintenance and upgrades; add only what developers truly use weekly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب وصف خدمة",
          en: "Exercise: write a service descriptor",
        },
        prompt: {
          ar: "اكتب catalog-info.yaml لخدمة «إشعارات (notifications)» يملكها فريق التواصل، إنتاجية، ضمن نظام «التجارة»، مع رابطي لوحة مراقبة ووثائق تشغيل.",
          en: "Write catalog-info.yaml for a 'notifications' service owned by the comms team, production, in the 'commerce' system, with dashboard and runbook links.",
        },
        requirements: {
          ar: ["مالك ودورة حياة ونظام", "رابطان مفيدان"],
          en: ["Owner, lifecycle, and system", "Two useful links"],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وغيّر القيم.",
          en: "Copy the lesson example's structure and change values.",
        },
        solution: {
          language: "yaml",
          code: "apiVersion: backstage.io/v1alpha1\nkind: Component\nmetadata:\n  name: notifications\n  links:\n    - {url: https://grafana.example.io/d/notifications, title: لوحة المراقبة}\n    - {url: https://docs.example.io/runbooks/notifications, title: وثائق التشغيل}\nspec:\n  type: service\n  lifecycle: production\n  owner: team-comms\n  system: commerce",
          explanation: {
            ar: "وصف كامل بمالك وروابط يصلح للتسجيل في الكتالوج.",
            en: "A complete descriptor with owner and links, ready to register.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرر التبني بالأرقام",
          en: "Exercise: decide adoption with numbers",
        },
        prompt: {
          ar: "شركة 15 مطورًا و12 خدمة تفكر في Backstage يحتاج نصف مهندس صيانة. قرر مع تعليل، واذكر عتبة تعيد عندها النظر.",
          en: "A 15-developer, 12-service company considers Backstage needing half an engineer to maintain. Decide with reasoning and name a threshold to revisit.",
        },
        requirements: {
          ar: ["قرار واضح معلل", "عتبة مراجعة رقمية"],
          en: ["Clear reasoned decision", "A numeric revisit threshold"],
        },
        hint: {
          ar: "قارن ألم العثور على المالكين بكلفة الصيانة.",
          en: "Compare owner-finding pain with maintenance cost.",
        },
        solution: {
          language: "text",
          code: "القرار: تأجيل Backstage؛ كتالوج بسيط وقوالب مستودعات\nإعادة نظر عند: 50+ خدمة أو 5+ فرق أو ألم مالكين أسبوعي",
          explanation: {
            ar: "كلفة نصف مهندس لا تبررها 12 خدمة يعرف الجميع مالكيها.",
            en: "Half an engineer is not justified by 12 services whose owners everyone knows.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Backstage بوابة مطور أمامية، لا منصة نشر ولا بديل GitOps.",
      "الكتالوج يُبنى من catalog-info.yaml بجانب كود كل خدمة.",
      "قوالب البرمجيات تولد خدمة كاملة وتسجلها فورًا.",
      "الإضافات تجمع أدواتك الحالية في واجهة واحدة.",
      "التبني قرار كلفة: بوابة بلا صيانة عبء لا منتج.",
    ],
    takeawaysEn: [
      "Backstage is a front-door developer portal, not a deployment platform or GitOps replacement.",
      "The catalog is built from catalog-info.yaml beside each service's code.",
      "Software templates generate a complete service and register it immediately.",
      "Plugins gather your existing tools into one interface.",
      "Adoption is a cost decision: an unmaintained portal is a burden, not a product.",
    ],
    glossary: [
      {
        term: "بوابة المطور (Developer Portal)",
        definition: {
          ar: "واجهة واحدة لخدمات المطور ووثائقه وأدواته.",
          en: "One interface for a developer's services, docs, and tools.",
        },
      },
      {
        term: "كتالوج البرمجيات (Software Catalog)",
        definition: {
          ar: "سجل الخدمات ومالكيها وعلاقاتها في Backstage.",
          en: "Registry of services, owners, and relations in Backstage.",
        },
      },
      {
        term: "محرك السقالات (Scaffolder)",
        definition: {
          ar: "منفذ خطوات قوالب البرمجيات في Backstage.",
          en: "The engine running software template steps in Backstage.",
        },
      },
      {
        term: "الإضافة (Plugin)",
        definition: {
          ar: "وحدة تصل أداة خارجية بواجهة Backstage.",
          en: "A module connecting an external tool into Backstage's interface.",
        },
      },
      {
        term: "دورة الحياة (Lifecycle)",
        definition: {
          ar: "مرحلة الخدمة: تجريبية أم إنتاجية أم متقاعدة.",
          en: "A service's stage: experimental, production, or deprecated.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# زمن العثور على مالك خدمة قبل الكتالوج وبعده\nbefore_min, after_sec = 45, 20\nprint(f"before={before_min}m after={after_sec}s")',
    quiz: [
      {
        questionAr: "ما الدور الأدق لBackstage في المنصة؟",
        questionEn: "What is Backstage's most accurate role in a platform?",
        optionsAr: [
          "بديل كامل عن Kubernetes في تشغيل الحاويات كلها",
          "قاعدة بيانات لتخزين طلبات العملاء ومدفوعاتهم",
          "بوابة أمامية تجمع الكتالوج والقوالب والأدوات",
          "لغة برمجة لكتابة خدمات الخلفية عالية الأداء",
        ],
        optionsEn: [
          "A complete replacement for Kubernetes running all containers",
          "A database storing customer orders and their payments",
          "A front door gathering catalog, templates, and tools",
          "A programming language for high-performance backend services",
        ],
        answer: 2,
        explanationAr: "بوابة تعرض وتنشئ، لا تنشر ولا تشغّل.",
        explanationEn:
          "A portal that displays and creates; it does not deploy or run.",
      },
      {
        questionAr: "لماذا يعيش catalog-info.yaml داخل مستودع الخدمة؟",
        questionEn:
          "Why does catalog-info.yaml live in the service repository?",
        optionsAr: [
          "لأنه أجمل شكلًا بجانب ملفات الكود الأخرى كلها",
          "لأن قواعد البيانات ممنوعة في الشركات الحديثة",
          "ليصعب على المطورين العثور عليه وتعديله لاحقًا",
          "ليُراجع ويتحدث مع الكود فيبقى الوصف صادقًا",
        ],
        optionsEn: [
          "Because it looks prettier beside all the other code files in all cases without any exception",
          "Because databases are forbidden in modern companies",
          "To make it hard for developers to find and edit later",
          "So it is reviewed and updated with code, keeping description honest",
        ],
        answer: 3,
        explanationAr: "الوصف بجانب الكود يبقى حيًا.",
        explanationEn: "Descriptor beside code stays alive.",
      },
      {
        questionAr: "شركة 8 خدمات بلا فريق منصة. القرار الأرشد غالبًا؟",
        questionEn:
          "An 8-service company with no platform team. Wisest decision usually?",
        optionsAr: [
          "كتالوج بسيط وقوالب خفيفة حتى يكبر الألم فعلًا",
          "تبني Backstage فورًا بكل الإضافات المتاحة مجانًا",
          "شراء أدوات أكثر لتعويض غياب فريق المنصة كليًا",
          "إلغاء توثيق المالكين حتى إشعار آخر من الإدارة",
        ],
        optionsEn: [
          "A simple catalog and light templates until pain truly grows",
          "Adopt Backstage immediately with every available plugin free",
          "Buy more tools to compensate for no platform team",
          "Cancel documenting owners until further management notice",
        ],
        answer: 0,
        explanationAr: "الكلفة يجب أن تبررها الحاجة.",
        explanationEn: "Cost must be justified by need.",
      },
      {
        questionAr: "خطوة catalog:register في القالب تفعل ماذا؟",
        questionEn: "What does the catalog:register template step do?",
        optionsAr: [
          "تحذف الخدمة القديمة من كل الأنظمة والخوادم",
          "تسجل الخدمة الجديدة في الكتالوج بمالكها فورًا",
          "ترسل بريدًا تسويقيًا لكل عملاء الشركة الحاليين",
          "تغلق المستودع وتمنع أي تعديلات مستقبلية عليه",
        ],
        optionsEn: [
          "Deletes the old service from all systems and servers in all cases without any exception",
          "Registers the new service in the catalog with its owner immediately",
          "Sends a marketing email to all current company customers",
          "Closes the repository and prevents any future edits",
        ],
        answer: 1,
        explanationAr: "التسجيل الفوري يجعل الخدمة مرئية من لحظة ولادتها.",
        explanationEn:
          "Immediate registration makes the service visible from birth.",
      },
    ],
  },
  {
    slug: "developer-experience-product-mindset",
    titleAr:
      "تجربة المطور وعقلية المنتج (Developer Experience & Product Mindset)",
    titleEn: "Developer Experience and the Product Mindset",
    summaryAr:
      "تجربة المطور (Developer Experience, DevEx) بوصفها منتجًا: بحث مستخدمين، رحلة مطور (Developer Journey)، احتكاك (Friction) يقاس ويزال، خارطة طريق منصة، وتسويق داخلي وتبنٍّ طوعي بدل الفرض.",
    summaryEn:
      "Developer experience (DevEx) as a product: user research, the developer journey, friction measured and removed, a platform roadmap, and internal marketing with voluntary adoption instead of mandates.",
    duration: "70 دقيقة",
    source: "https://queue.acm.org/detail.cfm?id=3595878",
    prerequisitesAr: [
      "معنى IDP والمسار الذهبي والكتالوج.",
      "لا أدوات مطلوبة: هذا درس تفكير وقياس.",
    ],
    prerequisitesEn: [
      "IDP, golden path, and catalog meanings.",
      "No tools required: this is a thinking and measurement lesson.",
    ],
    objectivesAr: [
      "تعريف DevEx بمكوناتها: تدفق وعبء وتغذية راجعة.",
      "رسم رحلة مطور وتحديد نقاط الاحتكاك الكبرى.",
      "إجراء بحث مستخدمين خفيف: مقابلات واستبيان قصير.",
      "بناء خارطة طريق منصة من آلام مقاسة لا أذواق.",
    ],
    objectivesEn: [
      "Define DevEx by its parts: flow, load, and feedback.",
      "Map a developer journey and find the biggest friction points.",
      "Run lightweight user research: interviews and a short survey.",
      "Build a platform roadmap from measured pains, not tastes.",
    ],
    explanationAr: [
      "تجربة المطور (Developer Experience, DevEx) هي شعور المطور وفاعليته أثناء إنجاز عمله اليومي: هل يتدفق (Flow) بلا مقاطعات؟ كم العبء المعرفي عليه؟ كم سرعة التغذية الراجعة (Feedback) حين يبني ويختبر وينشر؟ أبحاث DevEx الحديثة تربط هذه الثلاثة بأداء الفرق ورضاها. المنصة التي تتجاهل التجربة وتركز على الأدوات فقط تبني جسورًا لا يعبرها أحد.",
      "عقلية المنتج (Product Mindset) تعني أن فريق المنصة يدير منتجًا له مستخدمون ومنافسون — نعم منافسون: الحلول اليدوية وأنظمة الظل وأدوات سحابية جاهزة — وخارطة طريق (Roadmap) ودعم وتسويق داخلي. أول أدواته بحث المستخدمين (User Research): مقابلات قصيرة تسأل «ما آخر مرة تعطلت فيها؟» لا «ما الأداة التي تريدها؟»، لأن الناس يصفون الحلول لا الآلام، والآلام هي الذهب.",
      "رحلة المطور (Developer Journey) خريطة لخطوات مهمة من البداية للنهاية: إنشاء خدمة، أول نشر، إضافة قاعدة بيانات، تشخيص عطل. كل خطوة لها زمن وانتظار واحتكاك (Friction). حين ترسم الرحلة بالأرقام تكتشف أن المشكلة ليست النشر نفسه بل موافقة تستغرق ثلاثة أيام. إزالة احتكاك واحد كبير خير من عشر ميزات صغيرة، والقياس قبل وبعد يثبت القيمة للإدارة والمستخدمين معًا.",
      "طبّق هذا على رحلة إنشاء خدمة من الطلب لأول نشر: لو غيّرت خطوة الموافقة اليدوية دون قياس، قد تظهر النتيجة في زمن الانتظار في رحلة المطور متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو منصة جميلة لا يستخدمها أحد لأنها لا تحل ألمًا؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "Developer experience (DevEx) is how a developer feels and performs during daily work: do they flow without interruptions? How much cognitive load do they carry? How fast is feedback when they build, test, and deploy? Modern DevEx research links these three to team performance and satisfaction. A platform ignoring experience and focusing only on tools builds bridges nobody crosses.",
      "The product mindset means the platform team runs a product with users and competitors — yes, competitors: manual workarounds, shadow systems, ready cloud tools — plus a roadmap, support, and internal marketing. Its first tool is user research: short interviews asking 'when did you last get stuck?' not 'which tool do you want?', because people describe solutions, not pains, and pains are gold.",
      "A developer journey maps a task's steps end to end: create a service, first deployment, add a database, diagnose a failure. Each step has time, waiting, and friction. Drawing the journey with numbers reveals the problem is not deployment itself but an approval taking three days. Removing one big friction beats ten small features, and measuring before and after proves value to management and users alike.",
      "Apply this to the create-a-service journey from request to first deployment: changing the manual approval step without measurement may surface in waiting time in the developer journey late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is a beautiful platform nobody uses because it solves no pain; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "رسم رحلة مطور بالأرقام",
          en: "Mapping a developer journey with numbers",
        },
        paragraphs: {
          ar: [
            "خذ مهمة «خدمة جديدة حتى أول نشر» واسأل ثلاثة مطورين فعلوها مؤخرًا عن كل خطوة وانتظارها. ستحصل على جدول مثل: طلب مستودع يوم، موافقة أمن ثلاثة أيام، إعداد نشر نصف يوم، مراقبة يوم. المجموع أسبوع أغلبه انتظار لا عمل. الاحتكاك الأكبر واضح، وخارطة الطريق تولد من الأرقام لا من الاجتماعات.",
            "الوصف التالي بصيغة YAML يوثق رحلة كنقاط احتكاك قابلة للقياس والتتبع عبر الزمن، كأنها بيانات منتج. كل نقطة لها مالك وهدف خفض. حين تنخفض الأرقام، أعلنها للمستخدمين: التسويق الداخلي الصادق يبني الثقة والتبني الطوعي.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — خطوة الموافقة اليدوية — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Take the task 'new service to first deployment' and ask three developers who did it recently about each step and its wait. You get a table like: repository request one day, security approval three days, deployment setup half a day, monitoring one day. Total a week, mostly waiting, not work. The biggest friction is obvious, and the roadmap is born from numbers, not meetings.",
            "The YAML below documents a journey as measurable friction points tracked over time, like product data. Each point has an owner and a reduction target. When numbers fall, announce it to users: honest internal marketing builds trust and voluntary adoption.",
            "Try it yourself now: change one value in the example above — the manual approval step — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# رحلة مطور موثقة كنقاط احتكاك قابلة للقياس\njourney: new-service-to-first-deploy\nowner: platform-team\nsteps:\n  - name: طلب مستودع\n    wait_hours: 24\n    target_hours: 1        # هدف الخفض بالأتمتة\n  - name: موافقة أمن\n    wait_hours: 72\n    target_hours: 0        # ضوابط آلية بدل موافقة يدوية\n  - name: إعداد نشر\n    wait_hours: 4\n    target_hours: 1\n  - name: إعداد مراقبة\n    wait_hours: 24\n    target_hours: 0        # تولد مع القالب تلقائيًا",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "journey=new-service-to-first-deploy steps=4 wait_total=124h (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اسأل عن آخر تعطل لا عن الأداة",
            en: "Ask about the last blockage, not the tool",
          },
          body: {
            ar: "«ما آخر مرة تعطلت؟» تكشف ألمًا حقيقيًا؛ «ما الأداة التي تريد؟» تجمع أمنيات.",
            en: "'When did you last get stuck?' reveals real pain; 'which tool do you want?' collects wishes.",
          },
        },
      },
      {
        title: {
          ar: "استبيان DevEx قصير يقرأ بالأرقام",
          en: "A short DevEx survey read with numbers",
        },
        paragraphs: {
          ar: [
            "استبيان ربع سنوي من خمسة أسئلة بمقياس 1 إلى 5: سهولة إنشاء خدمة، سرعة النشر، وضوح الأخطاء، جودة الوثائق، رضا عام. أضف سؤالًا مفتوحًا واحدًا: «ما أكثر ما يعطلك؟». تتبع المتوسطات عبر الأرباع واربطها بقياسات موضوعية كزمن النشر؛ إن تحسن الرقم الموضوعي وبقي الرضا منخفضًا، فالمشكلة تواصل أو ثقة لا تقنية.",
            "احذر استبيانًا طويلًا لا يقرأه أحد ونتائج لا تُنشر. انشر النتائج والخطة بصراحة، حتى الأرقام المحرجة؛ الشفافية هي عملة فريق المنصة. الكود التالي يحسب متوسطات استبيان صغير.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — خطوة الموافقة اليدوية — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A quarterly five-question survey on a 1–5 scale: ease of creating a service, deployment speed, error clarity, documentation quality, overall satisfaction. Add one open question: 'what blocks you most?' Track averages across quarters and pair them with objective measures like deployment time; if the objective number improves but satisfaction stays low, the problem is communication or trust, not technology.",
            "Beware a long survey nobody reads and results nobody publishes. Publish results and the plan honestly, even embarrassing numbers; transparency is the platform team's currency. The code below computes a small survey's averages.",
            "Try it yourself now: change one value in the example above — the manual approval step — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# متوسطات استبيان تجربة مطور\nscores = {"create": [2, 3, 2, 4], "deploy": [3, 3, 4, 3], "docs": [2, 2, 3, 2]}\nfor k, v in scores.items():\n    print(f"{k}={sum(v)/len(v):.2f}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "create=2.75\ndeploy=3.25\ndocs=2.25",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الرضا والرقم الموضوعي معًا",
            en: "Satisfaction and objective numbers together",
          },
          body: {
            ar: "أحدهما وحده يكذب: رضا بلا أرقام انطباع، وأرقام بلا رضا عمى.",
            en: "Either alone lies: satisfaction without numbers is impression, numbers without satisfaction are blindness.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أين تستثمر جهد المنصة؟",
          en: "Decision table: where to invest platform effort?",
        },
        headers: {
          ar: ["الإشارة", "التفسير", "الاستثمار"],
          en: ["Signal", "Interpretation", "Investment"],
        },
        rows: [
          {
            cellsAr: [
              "انتظار موافقات أيامًا",
              "احتكاك عملية لا تقنية",
              "ضوابط آلية ذاتية الخدمة",
            ],
            cellsEn: [
              "Approvals wait days",
              "Process friction, not technical",
              "Automated self-service guardrails",
            ],
          },
          {
            cellsAr: [
              "رضا منخفض وأرقام جيدة",
              "مشكلة ثقة وتواصل",
              "بحث مستخدمين وتسويق داخلي",
            ],
            cellsEn: [
              "Low satisfaction, good numbers",
              "Trust and communication problem",
              "User research and internal marketing",
            ],
          },
          {
            cellsAr: [
              "تبنٍّ منخفض لمسار جديد",
              "لا يحل ألمًا أو صعب",
              "مقابلات وتجربة مع فريق صديق",
            ],
            cellsEn: [
              "Low adoption of a new path",
              "Solves no pain or is hard",
              "Interviews and a friendly-team pilot",
            ],
          },
          {
            cellsAr: [
              "أسئلة دعم متكررة",
              "وثائق أو رسائل خطأ ضعيفة",
              "تحسين الوثائق ورسائل الرفض",
            ],
            cellsEn: [
              "Repeated support questions",
              "Weak docs or error messages",
              "Improve docs and denial messages",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء ما طلبه أعلى صوت",
          en: "Mistake: building what the loudest voice asked",
        },
        body: {
          ar: "طلبات الأدوات ليست آلامًا؛ تحقق بالمقابلات والأرقام قبل البناء.",
          en: "Tool requests are not pains; verify with interviews and numbers before building.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق كبير بلا تجربة",
          en: "Mistake: a big launch with no pilot",
        },
        body: {
          ar: "جرّب مع فريق صديق واحد، أصلح الاحتكاك، ثم وسّع بثقة.",
          en: "Pilot with one friendly team, fix friction, then expand with confidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرض التبني بالأوامر",
          en: "Mistake: mandating adoption by decree",
        },
        body: {
          ar: "الفرض قبل الإسهال يصنع مقاومة وأنظمة ظل؛ اجعل المعبد أسرع أولًا.",
          en: "Mandates before simplification breed resistance and shadow systems; make the paved road faster first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم رحلة واحسب الانتظار",
          en: "Exercise: map a journey and compute waiting",
        },
        prompt: {
          ar: "رحلة إضافة قاعدة بيانات: طلب 2 يوم، موافقة 3 أيام، إعداد 4 ساعات، اختبار اتصال يوم. احسب إجمالي الانتظار بالساعات (اليوم 24 ساعة) وحدد أكبر احتكاك وحلًا ذاتي الخدمة له.",
          en: "Add-a-database journey: request 2 days, approval 3 days, setup 4 hours, connection test 1 day. Compute total waiting in hours (day = 24h) and name the biggest friction with a self-service fix.",
        },
        requirements: {
          ar: ["مجموع صحيح", "حل يعالج الأكبر لا الأصغر"],
          en: ["Correct total", "Fix addresses the biggest, not smallest"],
        },
        hint: {
          ar: "حوّل الأيام لساعات أولًا.",
          en: "Convert days to hours first.",
        },
        solution: {
          language: "python",
          code: '# إجمالي انتظار رحلة قاعدة البيانات\ntotal = 2*24 + 3*24 + 4 + 24\nprint(f"wait_hours={total} biggest=approval")',
          explanation: {
            ar: "المجموع 148 ساعة وأكبرها الموافقة 72 ساعة: ضوابط آلية بطلب ذاتي.",
            en: "Total 148 hours, biggest is approval at 72: automated guardrails with self-service request.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أسئلة مقابلة جيدة",
          en: "Exercise: good interview questions",
        },
        prompt: {
          ar: "اكتب 4 أسئلة مقابلة بحث مستخدمين لفريق منصة، تتجنب سؤال «ما الأداة التي تريدها؟» وتركز على آلام حديثة محددة.",
          en: "Write 4 user-research interview questions for a platform team, avoiding 'which tool do you want?' and focusing on specific recent pains.",
        },
        requirements: {
          ar: ["أسئلة عن أحداث ماضية محددة", "لا أسئلة أمنيات أدوات"],
          en: [
            "Questions about specific past events",
            "No tool-wishlist questions",
          ],
        },
        hint: {
          ar: "ابدأ بـ«حدثني عن آخر مرة...».",
          en: "Start with 'tell me about the last time...'.",
        },
        solution: {
          language: "text",
          code: "1 حدثني عن آخر مرة تعطلت فيها أثناء النشر\n2 ما أطول انتظار واجهته هذا الشهر ولماذا\n3 ما المهمة التي تتجنبها لأنها مؤلمة\n4 حين يفشل نشر، أين تبحث أولًا عن السبب",
          explanation: {
            ar: "أسئلة أحداث ماضية تكشف آلامًا قابلة للقياس والإصلاح.",
            en: "Past-event questions reveal measurable, fixable pains.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DevEx تدفق وعبء معرفي وسرعة تغذية راجعة.",
      "فريق المنصة يدير منتجًا له مستخدمون ومنافسون وخارطة طريق.",
      "بحث المستخدمين يسأل عن آخر تعطل لا عن الأداة المطلوبة.",
      "رحلة المطور بالأرقام تكشف الاحتكاك الأكبر الحقيقي.",
      "التبني الطوعي ثمرة إسهال وتسويق داخلي صادق.",
    ],
    takeawaysEn: [
      "DevEx is flow, cognitive load, and feedback speed.",
      "The platform team runs a product with users, competitors, and a roadmap.",
      "User research asks about the last blockage, not the desired tool.",
      "A developer journey in numbers reveals the true biggest friction.",
      "Voluntary adoption follows simplification and honest internal marketing.",
    ],
    glossary: [
      {
        term: "تجربة المطور (Developer Experience, DevEx)",
        definition: {
          ar: "فاعلية المطور وشعوره أثناء عمله اليومي.",
          en: "A developer's effectiveness and feeling during daily work.",
        },
      },
      {
        term: "الاحتكاك (Friction)",
        definition: {
          ar: "كل انتظار أو خطوة زائدة تعيق إنجاز مهمة.",
          en: "Any waiting or extra step hindering a task.",
        },
      },
      {
        term: "رحلة المطور (Developer Journey)",
        definition: {
          ar: "خريطة خطوات مهمة من البداية للنهاية بأزمنتها.",
          en: "A map of a task's steps end to end with their times.",
        },
      },
      {
        term: "بحث المستخدمين (User Research)",
        definition: {
          ar: "مقابلات واستبيانات لفهم آلام المستخدمين الحقيقية.",
          en: "Interviews and surveys to understand users' real pains.",
        },
      },
      {
        term: "خارطة الطريق (Roadmap)",
        definition: {
          ar: "خطة منتج مرتبة بالأولويات عبر الزمن.",
          en: "A product plan ordered by priorities over time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# انتظار رحلة قبل إزالة الاحتكاك وبعدها\nbefore, after = 124, 2\nprint(f"wait {before}h -> {after}h")',
    quiz: [
      {
        questionAr: "أي سؤال بحث مستخدمين أفضل؟",
        questionEn: "Which user-research question is best?",
        optionsAr: [
          "ما الأداة الجديدة التي تتمنى شراءها هذا العام؟",
          "هل تحب ألوان واجهة المنصة الحالية أم لا؟",
          "كم اجتماعًا تفضل أسبوعيًا مع فريق المنصة؟",
          "حدثني عن آخر مرة تعطلت فيها أثناء النشر",
        ],
        optionsEn: [
          "Which new tool do you wish to buy this year?",
          "Do you like the current platform interface colors or not?",
          "How many weekly meetings do you prefer with platform team?",
          "Tell me about the last time you got stuck deploying",
        ],
        answer: 3,
        explanationAr: "الأحداث الماضية تكشف آلامًا حقيقية.",
        explanationEn: "Past events reveal real pains.",
      },
      {
        questionAr: "أرقام النشر تحسنت والرضا ما زال منخفضًا. الاحتمال الأقرب؟",
        questionEn:
          "Deployment numbers improved but satisfaction stays low. Closest possibility?",
        optionsAr: [
          "مشكلة ثقة أو تواصل أو احتكاك آخر غير مقاس",
          "المطورون لا يفهمون الأرقام ويجب تجاهل رضاهم",
          "الأرقام الجيدة تعني دائمًا رضا مرتفعًا حتمًا",
          "الاستبيانات لا قيمة لها ويجب إلغاؤها نهائيًا",
        ],
        optionsEn: [
          "A trust or communication problem, or other unmeasured friction",
          "Developers do not understand numbers; ignore their satisfaction",
          "Good numbers always necessarily mean high satisfaction",
          "Surveys have no value and must be cancelled permanently",
        ],
        answer: 0,
        explanationAr: "الرضا والرقم معًا يرسمان الصورة.",
        explanationEn: "Satisfaction plus numbers draw the picture.",
      },
      {
        questionAr: "ما منافس فريق المنصة الحقيقي؟",
        questionEn: "What is the platform team's real competitor?",
        optionsAr: [
          "فرق التطوير نفسها التي يخدمها الفريق يوميًا",
          "الحلول اليدوية وأنظمة الظل والأدوات الجاهزة",
          "إدارة الشركة التي تمول الفريق ورواتبه الشهرية",
          "المستخدمون النهائيون لمنتجات الشركة التجارية",
        ],
        optionsEn: [
          "The development teams themselves served daily by the team",
          "Manual workarounds, shadow systems, and ready tools",
          "Company management funding the team and monthly salaries",
          "End users of the company's commercial products",
        ],
        answer: 1,
        explanationAr: "إن كان اليدوي أسرع، لن يستخدم أحد المنصة.",
        explanationEn: "If manual is faster, nobody uses the platform.",
      },
      {
        questionAr: "رحلة مطور أغلبها انتظار موافقات. أول استثمار؟",
        questionEn:
          "A developer journey is mostly approval waiting. First investment?",
        optionsAr: [
          "واجهة أجمل لصفحة طلب الموافقة اليدوية نفسها",
          "اجتماعات أكثر لتسريع الموافقات بين المديرين",
          "ضوابط آلية ذاتية الخدمة تلغي الانتظار بأمان",
          "أدوات نشر أسرع رغم أن النشر ليس المشكلة",
        ],
        optionsEn: [
          "A prettier interface for the same manual approval request page",
          "More meetings to speed approvals between managers",
          "Automated self-service guardrails safely eliminating waiting",
          "Faster deployment tools although deployment is not the problem",
        ],
        answer: 2,
        explanationAr: "عالج الاحتكاك الأكبر لا الأجمل.",
        explanationEn: "Fix the biggest friction, not the prettiest.",
      },
    ],
  },
  {
    slug: "gitops-principles-reconciliation-loop",
    titleAr: "مبادئ GitOps وحلقة المصالحة (GitOps Principles & Reconciliation)",
    titleEn: "GitOps Principles and the Reconciliation Loop",
    summaryAr:
      "GitOps من الصفر: الحالة المرغوبة (Desired State) في Git مصدرًا وحيدًا للحقيقة، ووكيل داخل العنقود يصالح (Reconcile) الواقع معها باستمرار، وانحراف (Drift) يُكتشف ويُصلح، وتراجع (Rollback) بعودة Git للخلف.",
    summaryEn:
      "GitOps from zero: desired state in Git as the single source of truth, an in-cluster agent continuously reconciling reality with it, drift detected and healed, and rollback by reverting Git.",
    duration: "80 دقيقة",
    source: "https://opengitops.dev/",
    prerequisitesAr: [
      "Git مستودع كود وتاريخ تغييرات.",
      "Kubernetes يدير حاويات؛ تفاصيله ليست شرطًا هنا.",
    ],
    prerequisitesEn: [
      "Git is a code repository with change history.",
      "Kubernetes runs containers; its details are not required here.",
    ],
    objectivesAr: [
      "تعريف GitOps بمبادئه الأربعة الرسمية.",
      "شرح حلقة المصالحة: راقب، قارن، صحح، كرر.",
      "التمييز بين نموذج الدفع والسحب في النشر.",
      "تفسير الانحراف والتراجع عبر Git عمليًا.",
    ],
    objectivesEn: [
      "Define GitOps by its four official principles.",
      "Explain the reconciliation loop: observe, compare, correct, repeat.",
      "Distinguish push and pull deployment models.",
      "Explain drift and rollback through Git in practice.",
    ],
    explanationAr: [
      "تخيل لوحة تحكم منظم حرارة: تضبط 22 درجة، والجهاز يقيس ويصحح باستمرار حتى يستقر الواقع على المطلوب. GitOps هو منظم حرارة للبنية: تكتب الحالة المرغوبة (Desired State) — ما تريد تشغيله بالضبط — في مستودع Git، ووكيل (Agent) داخل العنقود (Cluster) أي مجموعة الخوادم المدارة، يراقب الواقع ويقارنه بالمكتوب ويصحح أي فرق، مرارًا وتكرارًا. هذه الحلقة اسمها المصالحة (Reconciliation).",
      "مبادئ GitOps الأربعة كما عرفتها مبادرة OpenGitOps: النظام موصوف تصريحيًا (Declarative) أي تصف النتيجة لا الخطوات؛ الوصف محفوظ بإصدارات في Git مصدرًا وحيدًا للحقيقة (Single Source of Truth)؛ وكيل آلي يسحب (Pull) الحالة المرغوبة ويطبقها؛ وكلاء يراقبون باستمرار ويصالحون أي انحراف (Drift) بين المرغوب والواقع. النشر يصبح دمج تغيير في Git، والتراجع (Rollback) عودة ذلك التغيير للخلف، وكلاهما موثق بمن ومتى ولماذا.",
      "قارن بنموذج الدفع (Push) القديم: خط بناء خارجي يدفع الأوامر للعنقود بمفاتيح قوية، فإذا عدل أحدهم يدويًا داخل العنقود لا يعلم أحد، وإذا فشل الدفع جزئيًا بقي الواقع نصف مطبق. في السحب (Pull) الوكيل داخل العنقود يقرأ Git بنفسه، لا مفاتيح خارجية قوية، والمصالحة المستمرة تعيد الواقع للمكتوب حتى لو عبثت يد بشرية. الثمن: تغييرات أبطأ قليلًا وانضباط Git صارم، وهو ثمن يستحق في الإنتاج.",
      "في مثال خدمة دفع بثلاث نسخ مكتوبة في Git اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما زمن اكتشاف الانحراف وإصلاحه الذي سيتحرك، وما أسوأ فشل محتمل مثل تعديل يدوي داخل العنقود يختفي عند المصالحة التالية؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير عدد النسخ في ملف النشر في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "Imagine a thermostat: you set 22 degrees, and the device measures and corrects continuously until reality matches the target. GitOps is a thermostat for infrastructure: you write the desired state — exactly what should run — in a Git repository, and an agent inside the cluster (the managed group of servers) watches reality, compares it with what is written, and corrects any difference, again and again. This loop is reconciliation.",
      "GitOps' four principles as defined by the OpenGitOps initiative: the system is described declaratively (describe the result, not the steps); the description is versioned in Git as the single source of truth; an automated agent pulls the desired state and applies it; agents continuously observe and reconcile any drift between desired and actual. Deployment becomes merging a Git change, rollback is reverting that change, and both are documented with who, when, and why.",
      "Compare the old push model: an external pipeline pushes commands into the cluster with powerful keys; if someone edits manually inside the cluster nobody knows, and a partially failed push leaves reality half-applied. In pull, the in-cluster agent reads Git itself, no powerful external keys, and continuous reconciliation restores reality to what is written even after human tampering. The price: slightly slower changes and strict Git discipline — a price worth paying in production.",
      "In the example of a payment service with three replicas written in Git, ask three questions before any decision: who benefits, which time to detect and heal drift will move, and what is the worst plausible failure such as a manual in-cluster edit vanishing at the next reconciliation? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing the replica count in the deployment file in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "الحالة المرغوبة مكتوبة: نشر خدمة",
          en: "Desired state written: a service deployment",
        },
        paragraphs: {
          ar: [
            "الملف التالي يصف خدمة دفع بثلاث نسخ وصورة محددة الإصدار. لاحظ التصريحية: لا يقول «شغّل ثم راقب ثم أعد التشغيل»، بل «أريد ثلاث نسخ من هذه الصورة». Kubernetes ووكيل GitOps معًا يحققان النتيجة ويحافظان عليها: ماتت نسخة؟ تولد أخرى. حذفت يدٌ نسخة؟ تعود. هذا هو الفرق بين أوامر عابرة وحالة دائمة موصوفة.",
            "تغيير الإصدار يصبح تعديل سطر الصورة في طلب دمج يراجعه زميل، ثم يدمج، فيسحب الوكيل التغيير ويطبقه تدريجيًا. لا أحد يتصل بالعنقود يدويًا، ولا مفاتيح إنتاج على حواسيب المطورين. سجل Git هو سجل النشر الكامل القابل للتدقيق (Audit).",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — عدد النسخ في ملف النشر — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The file below describes a payment service with three replicas and a pinned image version. Notice the declarativeness: it does not say 'start, then watch, then restart', but 'I want three replicas of this image'. Kubernetes and the GitOps agent together achieve and maintain the result: a replica dies? Another is born. A hand deletes one? It returns. That is the difference between fleeting commands and a described lasting state.",
            "Changing the version becomes editing the image line in a pull request a colleague reviews, then merging; the agent pulls and applies gradually. Nobody connects to the cluster by hand, and no production keys sit on developer laptops. Git history is the complete auditable deployment record.",
            "Try it yourself now: change one value in the example above — the replica count in the deployment file — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# الحالة المرغوبة لخدمة دفع: تصف النتيجة لا الخطوات\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: payments\n  namespace: production\nspec:\n  replicas: 3                    # ثلاث نسخ دائمًا\n  selector:\n    matchLabels: {app: payments}\n  template:\n    metadata:\n      labels: {app: payments}\n    spec:\n      containers:\n        - name: payments\n          image: registry.example.io/payments:1.4.2  # إصدار مثبت\n          ports: [{containerPort: 8080}]",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "kind=Deployment name=payments replicas=3 image=payments:1.4.2 (تحقق YAML محلي؛ حالة عنقود موثقة لا منفذة هنا)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "Git هو سجل النشر",
            en: "Git is the deployment record",
          },
          body: {
            ar: "من نشر ماذا ومتى ولماذا؟ إجابة في تاريخ Git لا في ذاكرة الناس.",
            en: "Who deployed what, when, and why? The answer is in Git history, not people's memory.",
          },
        },
      },
      {
        title: {
          ar: "الانحراف والمصالحة والتراجع",
          en: "Drift, reconciliation, and rollback",
        },
        paragraphs: {
          ar: [
            "الانحراف (Drift) أي فرق بين المكتوب والواقع: عدل مهندس عدد النسخ يدويًا وقت حادثة، أو فشل تطبيق جزئي. وكيل GitOps يكتشفه في دورته التالية — دقائق عادة — ويعيد الواقع للمكتوب، أو ينبه فقط إن ضبطته على التنبيه دون إصلاح ذاتي (Self-Heal). في الإنتاج الإصلاح الذاتي هو الأصل، مع استثناءات موثقة لعمليات صيانة مخططة.",
            "التراجع يصبح عملية Git هادئة: إصدار 1.4.2 سبب أخطاء، فتعيد الالتزام (Commit) الذي جلبه، فيعود المكتوب إلى 1.4.1 ويصالح الوكيل الواقع عليه. لا ذعر ولا أوامر يدوية منسية. المحاكاة التالية بلغة Python تجسد حلقة المصالحة بأرقام تراها: واقع ينحرف ثم يعود.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — عدد النسخ في ملف النشر — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Drift is any difference between written and actual: an engineer hand-edited replicas during an incident, or a partial apply failed. The GitOps agent detects it next cycle — usually minutes — and restores reality to the written state, or only alerts if configured without self-heal. In production self-heal is the default, with documented exceptions for planned maintenance.",
            "Rollback becomes a calm Git operation: version 1.4.2 caused errors, so you revert the commit that brought it, written state returns to 1.4.1, and the agent reconciles reality onto it. No panic, no forgotten manual commands. The Python simulation below embodies the reconciliation loop in numbers you can see: reality drifts, then returns.",
            "Try it yourself now: change one value in the example above — the replica count in the deployment file — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة حلقة مصالحة: مرغوب 3 وواقع ينحرف ثم يعود\ndesired, actual = 3, 3\nactual = 1  # عبث يدوي أو فشل جزئي\nprint(f"drift detected: desired={desired} actual={actual}")\nactual = desired  # المصالحة تصحح\nprint(f"reconciled: actual={actual}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "drift detected: desired=3 actual=1\nreconciled: actual=3",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تعدل العنقود يدويًا في GitOps",
            en: "Do not hand-edit the cluster in GitOps",
          },
          body: {
            ar: "تعديلك اليدوي سيختفي عند المصالحة؛ غيّر Git إن أردت تغييرًا يدوم.",
            en: "Your manual edit will vanish at reconciliation; change Git if you want a lasting change.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: دفع أم سحب؟",
          en: "Decision table: push or pull?",
        },
        headers: {
          ar: ["الوجه", "الدفع (Push)", "السحب GitOps (Pull)"],
          en: ["Aspect", "Push", "GitOps pull"],
        },
        rows: [
          {
            cellsAr: [
              "من يتصل بالعنقود؟",
              "خط خارجي بمفاتيح قوية",
              "وكيل داخلي يقرأ Git",
            ],
            cellsEn: [
              "Who connects to cluster?",
              "External pipeline, powerful keys",
              "Internal agent reads Git",
            ],
          },
          {
            cellsAr: [
              "تعديل يدوي داخل العنقود",
              "يبقى خفيًا حتى يفاجئك",
              "يُكتشف ويُصالح تلقائيًا",
            ],
            cellsEn: [
              "Manual in-cluster edit",
              "Stays hidden until it surprises",
              "Detected and reconciled automatically",
            ],
          },
          {
            cellsAr: [
              "التراجع",
              "أوامر عكسية يدوية غالبًا",
              "عودة التزام Git للخلف",
            ],
            cellsEn: [
              "Rollback",
              "Usually manual reverse commands",
              "Revert the Git commit",
            ],
          },
          {
            cellsAr: [
              "سجل التدقيق",
              "سجلات خط بناء متفرقة",
              "تاريخ Git واحد كامل",
            ],
            cellsEn: [
              "Audit record",
              "Scattered pipeline logs",
              "One complete Git history",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: GitOps بلا حماية فروع",
          en: "Mistake: GitOps without branch protection",
        },
        body: {
          ar: "من يستطيع الدمج للإنتاج بلا مراجعة يملك الإنتاج؛ احمِ الفرع وراجع كل تغيير.",
          en: "Whoever merges to production without review owns production; protect the branch and review every change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار داخل Git",
          en: "Mistake: secrets inside Git",
        },
        body: {
          ar: "Git مصدر حقيقة للإعدادات لا للأسرار؛ الأسرار بأدوات مخصصة درسها قادم.",
          en: "Git is the truth for configuration, not secrets; secrets belong in dedicated tools, a coming lesson.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح ذاتي بلا استثناء صيانة",
          en: "Mistake: self-heal with no maintenance exception",
        },
        body: {
          ar: "صيانة مخططة يقاومها الوكيل؛ وثّق نافذة إيقاف مؤقت للمصالحة.",
          en: "Planned maintenance fought by the agent; document a temporary reconciliation pause window.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع انحرافًا",
          en: "Exercise: trace a drift",
        },
        prompt: {
          ar: "المكتوب في Git: نسخ 3 وصورة 1.4.2. الواقع الآن: نسخ 5 وصورة 1.4.2 بعد تعديل يدوي. ماذا يفعل وكيل بإصلاح ذاتي؟ وماذا لو أراد الفريق 5 فعلًا بصفة دائمة؟",
          en: "Written in Git: 3 replicas, image 1.4.2. Reality now: 5 replicas, image 1.4.2 after a manual edit. What does a self-healing agent do? What if the team truly wants 5 permanently?",
        },
        requirements: {
          ar: ["سلوك الوكيل", "الطريق الصحيح للتغيير الدائم"],
          en: ["Agent behavior", "Correct path for permanent change"],
        },
        hint: {
          ar: "المكتوب يفوز دائمًا في GitOps.",
          en: "The written state always wins in GitOps.",
        },
        solution: {
          language: "text",
          code: "الوكيل يعيد النسخ إلى 3 عند المصالحة التالية\nالتغيير الدائم: تعديل replicas إلى 5 في طلب دمج",
          explanation: {
            ar: "اليدوي يختفي والمكتوب يدوم؛ غيّر Git لا العنقود.",
            en: "Manual vanishes, written lasts; change Git, not the cluster.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة تراجع",
          en: "Exercise: simulate a rollback",
        },
        prompt: {
          ar: "اكتب محاكاة Python: إصدار مرغوب 2.0 سبب أخطاء 8%، فتراجع إلى 1.9 فهبطت الأخطاء إلى 0.2%. اطبع الحالتين.",
          en: "Write a Python simulation: desired version 2.0 caused 8% errors, rollback to 1.9 dropped errors to 0.2%. Print both states.",
        },
        requirements: {
          ar: ["طباعة قبل وبعد", "أرقام مطابقة للمطلوب"],
          en: ["Print before and after", "Numbers matching the prompt"],
        },
        hint: {
          ar: "متغيران للإصدار ونسبة الأخطاء.",
          en: "Two variables for version and error rate.",
        },
        solution: {
          language: "python",
          code: '# محاكاة تراجع عبر Git\nversion, errors = "2.0", 8.0\nprint(f"v{version} errors={errors}%")\nversion, errors = "1.9", 0.2  # عودة التزام Git\nprint(f"v{version} errors={errors}%")',
          explanation: {
            ar: "تراجع هادئ موثق بدل أوامر يدوية وقت ذعر.",
            en: "A calm documented rollback instead of manual commands in panic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GitOps: حالة مرغوبة تصريحية في Git مصدرًا وحيدًا للحقيقة.",
      "وكيل داخل العنقود يسحب ويصالح الواقع مع المكتوب باستمرار.",
      "الانحراف يُكتشف ويُصلح ذاتيًا؛ اليدوي لا يدوم.",
      "النشر دمج في Git والتراجع عودة التزام للخلف.",
      "السحب يلغي مفاتيح الإنتاج الخارجية القوية.",
    ],
    takeawaysEn: [
      "GitOps: declarative desired state in Git as single source of truth.",
      "An in-cluster agent pulls and continuously reconciles reality with the written state.",
      "Drift is detected and self-healed; manual edits do not last.",
      "Deployment is a Git merge; rollback is reverting a commit.",
      "Pull eliminates powerful external production keys.",
    ],
    glossary: [
      {
        term: "الحالة المرغوبة (Desired State)",
        definition: {
          ar: "وصف ما يجب أن يعمل بالضبط، لا خطوات تحقيقه.",
          en: "Description of exactly what should run, not steps to achieve it.",
        },
      },
      {
        term: "المصالحة (Reconciliation)",
        definition: {
          ar: "حلقة مراقبة ومقارنة وتصحيح مستمرة نحو المرغوب.",
          en: "A continuous observe-compare-correct loop toward desired.",
        },
      },
      {
        term: "الانحراف (Drift)",
        definition: {
          ar: "فرق بين الحالة المكتوبة والواقع الفعلي.",
          en: "Difference between written state and actual reality.",
        },
      },
      {
        term: "التصريحي (Declarative)",
        definition: {
          ar: "وصف النتيجة المطلوبة لا خطوات تنفيذها.",
          en: "Describing the wanted result, not execution steps.",
        },
      },
      {
        term: "الإصلاح الذاتي (Self-Heal)",
        definition: {
          ar: "إعادة الواقع للمرغوب تلقائيًا عند الانحراف.",
          en: "Automatically restoring reality to desired on drift.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حلقة مصالحة موجزة: ثلاث دورات\ndesired = 3\nfor cycle, actual in enumerate([3, 1, 3], 1):\n    state = "ok" if actual == desired else "drift->heal"\n    print(f"cycle{cycle} actual={actual} {state}")',
    quiz: [
      {
        questionAr: "مهندس عدل النسخ يدويًا في العنقود فعادت بعد دقائق. لماذا؟",
        questionEn:
          "An engineer hand-edited replicas in the cluster and they reverted minutes later. Why?",
        optionsAr: [
          "وكيل GitOps صالح الواقع مع المكتوب في Git",
          "العنقود معطوب ويحتاج إعادة تشغيل كاملة فورية",
          "المتصفح لم يحدّث الصفحة فبدت القيم قديمة",
          "عدد النسخ لا يمكن تغييره أبدًا في Kubernetes",
        ],
        optionsEn: [
          "The GitOps agent reconciled reality with Git's written state",
          "The cluster is broken and needs immediate full restart in all cases without any exception",
          "The browser did not refresh so values looked old",
          "Replica count can never be changed in Kubernetes",
        ],
        answer: 0,
        explanationAr: "المصالحة تعيد الواقع للمكتوب.",
        explanationEn: "Reconciliation restores reality to the written state.",
      },
      {
        questionAr: "ما مصدر الحقيقة الوحيد في GitOps؟",
        questionEn: "What is the single source of truth in GitOps?",
        optionsAr: [
          "ذاكرة المهندس المناوب وخبرته الطويلة بالمشروع",
          "مستودع Git بوصف الحالة المرغوبة وإصداراتها",
          "محادثات الفريق اليومية في أداة المراسلة الداخلية",
          "لوحة مراقبة الرسوم الملونة في غرفة العمليات",
        ],
        optionsEn: [
          "The on-call engineer's memory and long project experience in all cases without any exception",
          "The Git repository with versioned desired-state description",
          "Daily team chats in the internal messaging tool",
          "The colorful monitoring dashboard in the operations room",
        ],
        answer: 1,
        explanationAr: "Git موثق بإصدارات ومراجعات.",
        explanationEn: "Git is versioned and reviewed.",
      },
      {
        questionAr: "إصدار جديد سبب أخطاء في GitOps. التراجع الصحيح؟",
        questionEn: "A new release caused errors in GitOps. Correct rollback?",
        optionsAr: [
          "الاتصال بالعنقود وحذف كل شيء يدويًا بسرعة",
          "انتظار أن تصلح الأخطاء نفسها مع مرور الوقت",
          "عودة التزام Git الذي جلب الإصدار للخلف",
          "إطفاء وكيل GitOps نهائيًا عن كل الخدمات",
        ],
        optionsEn: [
          "Connect to the cluster and delete everything manually fast",
          "Wait for errors to fix themselves over time",
          "Revert the Git commit that brought the release",
          "Turn off the GitOps agent permanently for all services",
        ],
        answer: 2,
        explanationAr: "التراجع عملية Git هادئة موثقة.",
        explanationEn: "Rollback is a calm documented Git operation.",
      },
      {
        questionAr: "ميزة نموذج السحب الأمنية الأبرز؟",
        questionEn: "Pull model's most notable security advantage?",
        optionsAr: [
          "سرعة نشر مضاعفة في كل الحالات والظروف دائمًا",
          "إلغاء الحاجة لمراجعة الكود قبل الدمج للإنتاج",
          "تشفير تلقائي لكل البيانات دون أي إعداد مسبق",
          "لا مفاتيح إنتاج قوية خارج العنقود لدى الخطوط",
        ],
        optionsEn: [
          "Doubled deployment speed in all cases and circumstances always",
          "Eliminating code review before merging to production",
          "Automatic encryption of all data with no prior setup",
          "No powerful production keys outside the cluster with pipelines",
        ],
        answer: 3,
        explanationAr: "الوكيل الداخلي يقرأ Git؛ لا مفاتيح خارجية قوية.",
        explanationEn:
          "The internal agent reads Git; no powerful external keys.",
      },
    ],
  },
  {
    slug: "argocd-applications-app-of-apps",
    titleAr: "Argo CD: التطبيقات ونمط تطبيق التطبيقات (Argo CD & App of Apps)",
    titleEn: "Argo CD: Applications and the App of Apps Pattern",
    summaryAr:
      "Argo CD عمليًا: مورد Application يربط مستودع Git بعنقود ووجهة، مزامنة (Sync) تلقائية وإصلاح ذاتي وتقليم (Prune)، مشاريع (Projects) بحدود، ونمط تطبيق التطبيقات (App of Apps) وApplicationSet لإدارة عشرات الخدمات.",
    summaryEn:
      "Argo CD in practice: the Application resource binding a Git repo to a cluster destination, automated sync with self-heal and prune, Projects with boundaries, and the App of Apps pattern plus ApplicationSet for dozens of services.",
    duration: "85 دقيقة",
    source: "https://argo-cd.readthedocs.io/en/stable/",
    prerequisitesAr: [
      "مبادئ GitOps وحلقة المصالحة.",
      "قراءة YAML ووصف Deployment بسيط.",
    ],
    prerequisitesEn: [
      "GitOps principles and the reconciliation loop.",
      "Reading YAML and a simple Deployment descriptor.",
    ],
    objectivesAr: [
      "كتابة Application كامل بمصدر ووجهة وسياسة مزامنة.",
      "شرح Sync وPrune وSelf-Heal ومتى يعطل كل منها.",
      "استخدام Projects لحدود الفرق والمستودعات.",
      "تطبيق نمط App of Apps وApplicationSet على نطاق واسع.",
    ],
    objectivesEn: [
      "Write a complete Application with source, destination, and sync policy.",
      "Explain Sync, Prune, and Self-Heal and when to disable each.",
      "Use Projects for team and repository boundaries.",
      "Apply App of Apps and ApplicationSet at scale.",
    ],
    explanationAr: [
      "Argo CD وكيل GitOps الأشهر لKubernetes، مشروع CNCF متخرج. وحدته الأساسية التطبيق (Application): مورد يربط مصدرًا (Source) في Git — مستودع ومسار وإصدار — بوجهة (Destination) عنقود ومساحة أسماء (Namespace) أي قسم منطقي داخل العنقود. يراقب Argo CD المصدر، يقارن المكتوب بالواقع، ويعرض الحالة: متزامن (Synced) أو خارج التزامن (OutOfSync)، وسليم (Healthy) أو متدهور. واجهته البصرية شجرة موارد حية تجعل التشخيص سريعًا حتى لغير الخبراء.",
      "سياسة المزامنة (Sync Policy) قلب التشغيل الآمن: مزامنة تلقائية (Automated) تطبق كل دمج في Git دون يد بشرية؛ التقليم (Prune) يحذف من العنقود ما حُذف من Git فلا تبقى موارد يتيمة؛ الإصلاح الذاتي (Self-Heal) يعيد أي تعديل يدوي. ثلاثتها معًا هي GitOps الكامل، لكن تفعيل التقليم في إنتاج حساس يستحق حذرًا ومراجعات Git صارمة، لأن حذف ملف بالخطأ يحذف موردًا حقيقيًا.",
      "حين تكبر الخدمات لعشرات، يأتي نمط تطبيق التطبيقات (App of Apps): تطبيق أب يشير لمجلد فيه تعريفات تطبيقات الأبناء، فيولدها ويديرها كلها من Git واحد. والأحدث ApplicationSet مولد (Generator) يصنع تطبيقات من قائمة أو مجلدات أو عناقيد بقالب واحد: خدمة جديدة مجلد جديد فتطبيق جديد تلقائيًا. ومشاريع Argo CD (Projects) ترسم حدودًا: أي فرق تنشر أي مستودعات لأي وجهات، فلا ينشر فريق تجريبي في إنتاج غيره.",
      "الخلاصة العملية من تطبيق مدفوعات يزامن من مجلد production أن تفعيل التقليم Prune ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في زمن من دمج Git حتى التزامن السليم وفي ثقة الفرق وفي كلفة الحوادث. احذر حذف ملف بالخطأ فيحذف التقليم مورد إنتاج بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "Argo CD is the most popular GitOps agent for Kubernetes, a graduated CNCF project. Its core unit is the Application: a resource binding a Git source — repository, path, revision — to a destination cluster and namespace (a logical partition inside the cluster). Argo CD watches the source, compares written with actual, and shows status: Synced or OutOfSync, Healthy or Degraded. Its visual resource tree makes diagnosis fast even for non-experts.",
      "The sync policy is the heart of safe operation: automated sync applies every Git merge without a human hand; prune deletes from the cluster what was deleted from Git so no orphan resources remain; self-heal reverts any manual edit. Together they are full GitOps, but enabling prune in sensitive production deserves caution and strict Git reviews, because deleting a file by mistake deletes a real resource.",
      "When services grow to dozens, the App of Apps pattern arrives: a parent application points at a folder of child application definitions, generating and managing them all from one Git. Newer ApplicationSet is a generator creating applications from a list, folders, or clusters with one template: a new service folder means a new application automatically. Argo CD Projects draw boundaries: which teams deploy which repositories to which destinations, so an experimental team cannot deploy into another's production.",
      "The practical summary from a payments application syncing from a production folder is that enabling prune is not a technical detail but a product and operations decision together: it affects time from Git merge to healthy sync, team trust, and incident cost. Guard against deleting a file by mistake so prune deletes a production resource with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "Application كامل سطرًا سطرًا",
          en: "A complete Application, line by line",
        },
        paragraphs: {
          ar: [
            "اقرأ التعريف التالي كعقد: المصدر مستودع GitOps مجلد مدفوعات إنتاج، الوجهة العنقود الحالي مساحة أسماء الإنتاج، والسياسة تلقائية بتقليم وإصلاح ذاتي. لاحظ targetRevision: main يعني تتبع أحدث دمج؛ في بيئات أشد تحفظًا تثبت وسمًا (Tag) أو التزامًا محددًا وتروّجه بوعي بين البيئات، وهو درس الترويج القادم.",
            "خيارات المزامنة (syncOptions) تضبط تفاصيل: CreateNamespace ينشئ مساحة الأسماء إن غابت. كل خيار قرار تشغيلي موثق في Git يراجعه الفريق، لا نقرة منسية في واجهة. هكذا حتى إعدادات أداة GitOps نفسها تدار بGitOps.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — تفعيل التقليم Prune — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Read the definition below as a contract: source is the GitOps repository's payments production folder, destination is the current cluster's production namespace, policy is automated with prune and self-heal. Note targetRevision: main means tracking the latest merge; in more conservative environments you pin a tag or commit and promote it deliberately between environments — the coming promotion lesson.",
            "Sync options tune details: CreateNamespace creates the namespace if missing. Every option is an operational decision documented in Git and team-reviewed, not a forgotten UI click. Even the GitOps tool's own settings are thus managed by GitOps.",
            "Try it yourself now: change one value in the example above — enabling prune — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# تطبيق Argo CD: عقد بين Git والعنقود\napiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: payments\n  namespace: argocd            # يعيش تعريف التطبيق هنا\nspec:\n  project: commerce            # حدود المشروع والصلاحيات\n  source:\n    repoURL: https://github.com/example/gitops.git\n    targetRevision: main       # تتبع أحدث دمج\n    path: apps/payments/production\n  destination:\n    server: https://kubernetes.default.svc  # العنقود الحالي\n    namespace: production\n  syncPolicy:\n    automated:\n      prune: true              # حذف ما حُذف من Git\n      selfHeal: true           # إصلاح التعديل اليدوي\n    syncOptions:\n      - CreateNamespace=true   # إنشاء مساحة الأسماء إن غابت",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "application=payments sync=Automated prune=true selfHeal=true (تحقق YAML محلي؛ حالة عنقود موثقة)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "التقليم سيف ذو حدين",
            en: "Prune is double-edged",
          },
          body: {
            ar: "يحذف اليتيم ويحذف الخطأ البشري أيضًا؛ مراجعات Git صارمة معه.",
            en: "It deletes orphans and human mistakes alike; strict Git reviews accompany it.",
          },
        },
      },
      {
        title: {
          ar: "App of Apps وApplicationSet على نطاق واسع",
          en: "App of Apps and ApplicationSet at scale",
        },
        paragraphs: {
          ar: [
            "تطبيق أب واحد يشير لمجلد applications/ فيه تعريف لكل خدمة؛ إضافة خدمة ملف جديد في طلب دمج، فيولد Argo CD تطبيقها وينشرها. حذف ملف يحذف التطبيق وموارده إن ضبطت التقليم. هكذا يدير ملفان في Git أسطولًا كاملًا بمراجعة وتدقيق، بدل نقر واجهة خمسين مرة بلا أثر.",
            "ApplicationSet يذهب أبعد: مولد مجلدات (Git Directory Generator) يصنع تطبيقًا لكل مجلد خدمة بقالب موحد، أو مولد عناقيد ينشر نفس الخدمة لعناقيد مناطق متعددة. القاعدة: لا تكرر تعريفًا بيدك إن استطاع مولد صنعه من مصدر حقيقة واحد. المثال التالي مولد قائمة بسيط لثلاث بيئات.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — تفعيل التقليم Prune — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "One parent application points at an applications/ folder holding a definition per service; adding a service is a new file in a pull request, and Argo CD generates its application and deploys it. Deleting a file deletes the application and its resources if prune is set. Two Git files thus manage a whole fleet with review and audit, instead of fifty UI clicks leaving no trace.",
            "ApplicationSet goes further: a Git directory generator creates an application per service folder from one template, or a cluster generator deploys the same service to multi-region clusters. The rule: never hand-repeat a definition a generator can make from one source of truth. The example below is a simple list generator for three environments.",
            "Try it yourself now: change one value in the example above — enabling prune — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# ApplicationSet: تطبيق لكل بيئة من قالب واحد\napiVersion: argoproj.io/v1alpha1\nkind: ApplicationSet\nmetadata:\n  name: payments-envs\n  namespace: argocd\nspec:\n  generators:\n    - list:                    # قائمة البيئات مصدر الحقيقة\n        elements:\n          - {env: dev}\n          - {env: staging}\n          - {env: production}\n  template:\n    metadata:\n      name: 'payments-{{env}}'   # اسم مولد لكل بيئة\n    spec:\n      project: commerce\n      source:\n        repoURL: https://github.com/example/gitops.git\n        targetRevision: main\n        path: 'apps/payments/{{env}}'\n      destination:\n        server: https://kubernetes.default.svc\n        namespace: '{{env}}'\n      syncPolicy:\n        automated: {prune: true, selfHeal: true}",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "applicationset=payments-envs generated=3 (تحقق YAML محلي؛ توليد عنقود موثق)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لا تكرر تعريفًا بيدك",
            en: "Never hand-repeat a definition",
          },
          body: {
            ar: "إن تكرر التعريف ثلاث مرات، فهو قالب مولد ينتظر أن يولد.",
            en: "If a definition repeats three times, it is a generator template waiting to be born.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: خيارات المزامنة",
          en: "Decision table: sync options",
        },
        headers: {
          ar: ["الخيار", "فعّله متى", "احذر متى"],
          en: ["Option", "Enable when", "Beware when"],
        },
        rows: [
          {
            cellsAr: [
              "مزامنة تلقائية",
              "دمج Git مراجع وموثوق",
              "بيئة تتطلب موافقة نشر يدوية",
            ],
            cellsEn: [
              "Automated sync",
              "Git merges are reviewed and trusted",
              "Environment requires manual deploy approval",
            ],
          },
          {
            cellsAr: [
              "تقليم Prune",
              "تريد لا موارد يتيمة أبدًا",
              "حذف ملف بالخطأ يحذف إنتاجًا",
            ],
            cellsEn: [
              "Prune",
              "You want zero orphan resources",
              "Accidental file deletion deletes production",
            ],
          },
          {
            cellsAr: [
              "إصلاح ذاتي",
              "Git مصدر حقيقة صارم",
              "صيانة يدوية مخططة متكررة",
            ],
            cellsEn: [
              "Self-heal",
              "Git is strict source of truth",
              "Frequent planned manual maintenance",
            ],
          },
          {
            cellsAr: [
              "تثبيت إصدار بوسم",
              "ترويج واعٍ بين البيئات",
              "تريد سرعة تتبع main في تطوير",
            ],
            cellsEn: [
              "Pin revision by tag",
              "Deliberate promotion between environments",
              "You want main-tracking speed in dev",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق واحد عملاق لكل شيء",
          en: "Mistake: one giant application for everything",
        },
        body: {
          ar: "فشل مزامنة واحد يعطل الكل؛ قسم التطبيقات بحدود خدمات وفرق.",
          en: "One sync failure blocks all; split applications by service and team boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع افتراضي بلا حدود",
          en: "Mistake: the default project with no boundaries",
        },
        body: {
          ar: "كل فريق ينشر لأي وجهة؛ المشاريع حدود أمن لا زخرفة إدارية.",
          en: "Every team deploys anywhere; Projects are security boundaries, not administrative decoration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة Argo CD مصدر تغييرات",
          en: "Mistake: Argo CD UI as a change source",
        },
        body: {
          ar: "نقرات الواجهة بلا مراجعة تكسر GitOps؛ الواجهة للرؤية والتشخيص.",
          en: "Unreviewed UI clicks break GitOps; the UI is for visibility and diagnosis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب Application لخدمة بحث",
          en: "Exercise: write an Application for search",
        },
        prompt: {
          ar: "اكتب Application لخدمة search من مستودع gitops مجلد apps/search/production لوجهة production، بمزامنة تلقائية وإصلاح ذاتي دون تقليم، وبرر غياب التقليم بسطر.",
          en: "Write an Application for a search service from the gitops repo path apps/search/production to the production namespace, automated sync and self-heal without prune, justifying no prune in one line.",
        },
        requirements: {
          ar: ["مصدر ووجهة وسياسة كاملة", "تعليل غياب التقليم"],
          en: [
            "Complete source, destination, policy",
            "Justification for no prune",
          ],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وعدّل.",
          en: "Copy the lesson structure and adapt.",
        },
        solution: {
          language: "yaml",
          code: "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata: {name: search, namespace: argocd}\nspec:\n  project: commerce\n  source:\n    repoURL: https://github.com/example/gitops.git\n    targetRevision: main\n    path: apps/search/production\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: production\n  syncPolicy:\n    automated: {prune: false, selfHeal: true}\n# بلا تقليم حتى تنضج مراجعات Git للفريق",
          explanation: {
            ar: "تطبيق كامل بحذر تقليم معلل بمرحلة نضج الفريق.",
            en: "A complete application with prune caution justified by team maturity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب تطبيقات مولدة",
          en: "Exercise: count generated applications",
        },
        prompt: {
          ar: "ApplicationSet بمولد قائمة فيه 12 خدمة و3 بيئات بضرب كامل (Matrix). كم تطبيقًا يولد؟ وما خطر هذا العدد على مراجعة التغييرات؟",
          en: "An ApplicationSet matrix-generates 12 services × 3 environments. How many applications? What risk does that count pose to change review?",
        },
        requirements: {
          ar: ["عدد صحيح", "خطر واقعي وعلاج"],
          en: ["Correct count", "Realistic risk and cure"],
        },
        hint: {
          ar: "اضرب الخدمات في البيئات.",
          en: "Multiply services by environments.",
        },
        solution: {
          language: "python",
          code: '# تطبيقات مولدة من مصفوفة خدمات وبيئات\nprint(f"applications={12*3}")',
          explanation: {
            ar: "36 تطبيقًا؛ الخطر تغيير قالب واحد يمس الكل دفعة: روّج تدريجيًا ببيئات.",
            en: "36 applications; risk is one template change touching all at once: promote gradually by environment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Application عقد بين مصدر Git ووجهة عنقود وسياسة مزامنة.",
      "المزامنة التلقائية والتقليم والإصلاح الذاتي GitOps الكامل.",
      "التقليم قوي وخطير: مراجعات Git صارمة رفيقه الإلزامي.",
      "App of Apps وApplicationSet يديران الأسطول من Git واحد.",
      "Projects حدود أمن بين الفرق والمستودعات والوجهات.",
    ],
    takeawaysEn: [
      "An Application is a contract between Git source, cluster destination, and sync policy.",
      "Automated sync, prune, and self-heal together are full GitOps.",
      "Prune is powerful and dangerous: strict Git reviews are its mandatory companion.",
      "App of Apps and ApplicationSet manage the fleet from one Git.",
      "Projects are security boundaries between teams, repositories, and destinations.",
    ],
    glossary: [
      {
        term: "التطبيق (Application)",
        definition: {
          ar: "مورد Argo CD يربط مصدر Git بوجهة عنقود.",
          en: "Argo CD resource binding a Git source to a cluster destination.",
        },
      },
      {
        term: "المزامنة (Sync)",
        definition: {
          ar: "تطبيق الحالة المكتوبة على العنقود فعليًا.",
          en: "Applying the written state onto the cluster.",
        },
      },
      {
        term: "التقليم (Prune)",
        definition: {
          ar: "حذف موارد العنقود المحذوفة من Git.",
          en: "Deleting cluster resources removed from Git.",
        },
      },
      {
        term: "تطبيق التطبيقات (App of Apps)",
        definition: {
          ar: "تطبيق أب يولد ويدير تطبيقات أبناء من Git.",
          en: "A parent application generating and managing child applications from Git.",
        },
      },
      {
        term: "مساحة الأسماء (Namespace)",
        definition: {
          ar: "قسم منطقي داخل العنقود يعزل الموارد.",
          en: "A logical partition inside the cluster isolating resources.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حالة تطبيقات أسطول صغير\napps = {"payments": "Synced/Healthy", "search": "Synced/Healthy", "billing": "OutOfSync"}\nfor name, state in apps.items():\n    print(f"{name}: {state}")',
    quiz: [
      {
        questionAr: "حذفت ملف خدمة من Git فاختفت من العنقود. أي خيار فعلها؟",
        questionEn:
          "You deleted a service file from Git and it vanished from the cluster. Which option did that?",
        optionsAr: [
          "الإصلاح الذاتي وحده دون أي خيارات أخرى مفعلة",
          "التقليم Prune مع المزامنة التلقائية معًا",
          "إنشاء مساحة الأسماء تلقائيًا عند غيابها فقط",
          "تثبيت إصدار المصدر على وسم محدد في Git",
        ],
        optionsEn: [
          "Self-heal alone with no other options enabled",
          "Prune together with automated sync",
          "Automatic namespace creation when missing only",
          "Pinning source revision to a specific Git tag",
        ],
        answer: 1,
        explanationAr: "التقليم يحذف ما حُذف من Git.",
        explanationEn: "Prune deletes what Git deleted.",
      },
      {
        questionAr: "فريق تجريبي نشر في إنتاج فريق آخر. أي حد غاب؟",
        questionEn:
          "An experimental team deployed into another's production. Which boundary was missing?",
        optionsAr: [
          "ألوان واجهة Argo CD وشكل شجرة الموارد فيها",
          "عدد نسخ الخدمة التجريبية في ملف النشر الخاص",
          "حدود مشاريع Argo CD بين الفرق والوجهات",
          "اسم مساحة الأسماء وطول حروفها في التعريف",
        ],
        optionsEn: [
          "Argo CD interface colors and resource-tree shape",
          "Experimental service replica count in its deployment file",
          "Argo CD Project boundaries between teams and destinations",
          "Namespace name and its full letter count in definition",
        ],
        answer: 2,
        explanationAr: "Projects ترسم حدود النشر.",
        explanationEn: "Projects draw deployment boundaries.",
      },
      {
        questionAr: "متى تفضل App of Apps على إنشاء تطبيقات يدويًا؟",
        questionEn:
          "When do you prefer App of Apps over creating applications manually?",
        optionsAr: [
          "خدمة واحدة ثابتة لا تتغير أبدًا عبر السنين",
          "حين لا يوجد مستودع Git أصلًا في الشركة كلها",
          "لإخفاء التطبيقات عن فرق التشغيل والمراقبة",
          "عشرات الخدمات تدار وتراجع كلها من Git واحد",
        ],
        optionsEn: [
          "One stable service never changing across the years",
          "When no Git repository exists in the company at all",
          "To hide applications from operations and monitoring teams",
          "Dozens of services managed and reviewed from one Git",
        ],
        answer: 3,
        explanationAr: "الأسطول يدار ككود مراجع.",
        explanationEn: "The fleet is managed as reviewed code.",
      },
      {
        questionAr: "تطبيق OutOfSync لكنه Healthy. التفسير الأقرب؟",
        questionEn:
          "An application is OutOfSync but Healthy. Closest interpretation?",
        optionsAr: [
          "الواقع يعمل لكنه يختلف عن المكتوب في Git",
          "العنقود انهار كليًا ويحتاج إعادة بناء فورية",
          "Git حذف كل ملفاته فجأة دون أي سبب معروف",
          "الواجهة الرسومية معطوبة وتعرض ألوانًا خاطئة",
        ],
        optionsEn: [
          "Reality runs but differs from what Git writes",
          "The cluster collapsed entirely and needs immediate rebuild",
          "Git suddenly deleted all its files for no known reason",
          "The graphical interface is broken showing wrong colors",
        ],
        answer: 0,
        explanationAr: "يعمل، لكنه ليس ما كتبته.",
        explanationEn: "It runs, but it is not what you wrote.",
      },
    ],
  },
  {
    slug: "unit-1-project-golden-path-argocd",
    titleAr: "مشروع الوحدة 1: مسار ذهبي وGitOps لخدمة واحدة (Unit 1 Project)",
    titleEn: "Unit 1 Project: A Golden Path and GitOps for One Service",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة: صمم مسارًا ذهبيًا لخدمة ويب، اكتب وصف كتالوج وقالبًا وتعريف نشر وحالة Argo CD، ووثق بوابة هروب وقياسات نجاح، بمعايير تقييم واضحة من 100 نقطة.",
    summaryEn:
      "An applied project combining the unit: design a golden path for a web service, write a catalog descriptor, template, deployment, and Argo CD application, and document an escape hatch and success metrics, with a clear 100-point rubric.",
    duration: "120 دقيقة",
    source:
      "https://argo-cd.readthedocs.io/en/stable/operator-manual/declarative-setup/",
    prerequisitesAr: [
      "دروس الوحدة 1 كلها: منصة وIDP وBackstage وDevEx وGitOps وArgo CD.",
      "محرر نصوص لكتابة ملفات YAML.",
    ],
    prerequisitesEn: [
      "All Unit 1 lessons: platform, IDP, Backstage, DevEx, GitOps, Argo CD.",
      "A text editor for writing YAML files.",
    ],
    objectivesAr: [
      "تجميع مسار ذهبي كامل من الكتالوج حتى المزامنة.",
      "كتابة أربعة ملفات مترابطة بأسماء ومالك متسقين.",
      "توثيق بوابة هروب وقياسات تبنٍّ وزمن إعداد.",
      "تقييم عملك بمعايير 100 نقطة قبل التسليم.",
    ],
    objectivesEn: [
      "Assemble a complete golden path from catalog to sync.",
      "Write four connected files with consistent names and owner.",
      "Document an escape hatch and adoption and setup-time metrics.",
      "Score your work against a 100-point rubric before delivery.",
    ],
    explanationAr: [
      "هذا مشروع الوحدة الأولى، وهدفه إثبات أن القطع تتصل: مطور يختار قالبًا من كتالوج، فيولد مستودعًا بوصف كتالوج وملف نشر، ويسجل Argo CD تطبيقًا يزامن من Git، ويرى الفريق الخدمة ومالكها وصحتها في مكان واحد. اختر خدمة خيالية بسيطة — حجوزات، إشعارات، بحث — وخدمة ويب واحدة فقط؛ العمق في الاتساق لا في عدد الخدمات.",
      "الاتساق هو بطل المشروع: اسم الخدمة واحد في كل ملف، المالك واحد، مساحة الأسماء واحدة، الإصدار مثبت. أغلب أعطال المنصات الحقيقية ليست تقنيات غامضة بل أسماء متضاربة ومالكين غائبين وملفات تنسى. عامل ملفاتك الأربعة كعقد واحد يراجعه زميل غريب فيفهم الخدمة كلها في عشر دقائق.",
      "أخيرًا وثق ما حول التقنية: بوابة هروب بخطواتها، وقياسا نجاح برقمين قبل وبعد مستهدفين، وخطة تبنٍّ لفريق صديق أول. منصة بلا هذه الوثائق نصف منتج. معايير التقييم في نهاية الدرس من 100 نقطة؛ قيّم نفسك بصدق قبل اعتبار المشروع منجزًا، واكتب أضعف بند وخطوة تحسينه.",
      "طبّق هذا على خدمة حجوزات خيالية بمسار ذهبي كامل: لو غيّرت اسم الخدمة المتسق عبر الملفات دون قياس، قد تظهر النتيجة في زمن إعداد الخدمة من اختيار القالب لأول مزامنة متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو اسم مختلف في ملف فينكسر الربط بين الكتالوج والنشر؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "This is the Unit 1 project, proving the pieces connect: a developer picks a template from a catalog, generating a repository with a catalog descriptor and deployment file, Argo CD registers an application syncing from Git, and the team sees the service, owner, and health in one place. Choose a simple fictional service — bookings, notifications, search — one web service only; depth is in consistency, not service count.",
      "Consistency is the project's hero: one service name in every file, one owner, one namespace, a pinned version. Most real platform failures are not exotic technologies but conflicting names, absent owners, and forgotten files. Treat your four files as one contract a stranger reviews and understands the whole service in ten minutes.",
      "Finally document what surrounds the technology: an escape hatch with steps, two success metrics with before and target numbers, and an adoption plan starting with a friendly team. A platform without these documents is half a product. The rubric at the lesson's end totals 100 points; score yourself honestly before calling the project done, and write your weakest item and its improvement step.",
      "Apply this to a fictional bookings service with a complete golden path: changing the consistent service name across files without measurement may surface in setup time from template choice to first sync late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is a different name in one file breaking catalog-to-deployment linkage; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل المشروع وملفاته الأربعة",
          en: "Project structure and its four files",
        },
        paragraphs: {
          ar: [
            "نظم عملك كمستودعين مفاهيميًا: مستودع خدمة فيه catalog-info.yaml وملف نشر Kubernetes، ومستودع GitOps فيه تعريف Application وقالب الكتالوج. في المشروع التعليمي يكفي مجلد واحد بأربعة ملفات ووثيقة README تشرح الرحلة. الهيكل التالي بصيغة YAML يوثق خطة الملفات ومسؤولية كل ملف، وهو نفسه تمرين تصميم قبل الكتابة.",
            "ابدأ بوصف الكتالوج لأنه يثبت الاسم والمالك، ثم ملف النشر بثلاث نسخ وحدود موارد، ثم Application بمزامنة تلقائية وإصلاح ذاتي وتقليم مدروس، ثم القالب بمدخلات قليلة. راجع الاتساق أخيرًا بقراءة الملفات الأربعة متتالية كأنك زميل جديد.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — اسم الخدمة المتسق عبر الملفات — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Organize conceptually as two repositories: a service repo with catalog-info.yaml and a Kubernetes deployment file, and a GitOps repo with the Application definition and catalog template. For this learning project one folder with four files and a README explaining the journey suffices. The YAML below documents the file plan and each file's responsibility — itself a design exercise before writing.",
            "Start with the catalog descriptor because it fixes name and owner, then the deployment with three replicas and resource limits, then the Application with automated sync, self-heal, and considered prune, then the template with few inputs. Finally review consistency by reading all four files in sequence as a new colleague.",
            "Try it yourself now: change one value in the example above — the consistent service name across files — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# خطة ملفات مشروع الوحدة الأولى\nproject: golden-path-one-service\nservice: bookings\nowner: team-bookings\nfiles:\n  - path: catalog-info.yaml\n    role: "وصف الكتالوج: اسم ومالك وروابط"\n  - path: deployment.yaml\n    role: "الحالة المرغوبة: نسخ وصورة وحدود موارد"\n  - path: application.yaml\n    role: عقد Argo CD بين Git والعنقود\n  - path: template.yaml\n    role: قالب توليد الخدمة بمدخلات قليلة\n  - path: README.md\n    role: رحلة المطور وبوابة الهروب والقياسات',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "project=golden-path-one-service files=5 owner=team-bookings (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الاتساق بطل المشروع",
            en: "Consistency is the hero",
          },
          body: {
            ar: "اسم واحد ومالك واحد في كل ملف؛ التضارب أصل أغلب الأعطال.",
            en: "One name and one owner in every file; conflict is the root of most failures.",
          },
        },
      },
      {
        title: {
          ar: "معايير التقييم من 100 نقطة",
          en: "The 100-point rubric",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك بهذه المعايير: وصف كتالوج كامل بمالك وروابط 20 نقطة؛ ملف نشر بحدود موارد وإصدار مثبت 20؛ Application بمصدر ووجهة وسياسة معللة 25؛ قالب بمدخلات قليلة وخطوات كاملة 20؛ وثائق بوابة هروب وقياسات وخطة تبنٍّ 15. المجموع 100. دون 70 أعد العمل على أضعف بندين؛ فوق 85 مشروع يصلح عرضًا لفريق حقيقي.",
            "الكود التالي يحسب مجموع درجات مثال ويطبع الحكم، لتستخدمه نموذجًا لتقييمك الذاتي الصادق. لاحظ أن الوثائق والقياسات 15 نقطة كاملة: المنصة منتج، والمنتج بلا قياس رأي.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — اسم الخدمة المتسق عبر الملفات — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Score your project with this rubric: complete catalog descriptor with owner and links 20 points; deployment with resource limits and pinned version 20; Application with source, destination, and justified policy 25; template with few inputs and complete steps 20; escape-hatch, metrics, and adoption documentation 15. Total 100. Below 70 redo the two weakest items; above 85 the project is fit to show a real team.",
            "The code below totals example scores and prints a verdict, as a model for your honest self-assessment. Note documentation and metrics carry a full 15 points: a platform is a product, and a product without measurement is an opinion.",
            "Try it yourself now: change one value in the example above — the consistent service name across files — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم مشروع الوحدة من 100 نقطة\nscores = {"catalog": 18, "deployment": 16, "application": 22, "template": 17, "docs": 12}\ntotal = sum(scores.values())\nprint(f"total={total}/100 verdict={\'ready\' if total >= 85 else \'improve\'}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "total=85/100 verdict=ready",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قيّم بصدق قبل الإعلان",
            en: "Score honestly before announcing",
          },
          body: {
            ar: "أضعف بند مكتوب بخطوة تحسين أثمن من درجة منتفخة.",
            en: "Your weakest item written with an improvement step is worth more than an inflated score.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أولويات إصلاح المشروع",
          en: "Decision table: project fix priorities",
        },
        headers: {
          ar: ["الملاحظة", "الإصلاح الأول", "لماذا"],
          en: ["Observation", "First fix", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مالك غائب في ملف",
              "إضافة مالك متسق في كل ملف",
              "المسؤولية أصل التشغيل",
            ],
            cellsEn: [
              "Owner missing in a file",
              "Add a consistent owner everywhere",
              "Accountability is operations' root",
            ],
          },
          {
            cellsAr: [
              "صورة بلا إصدار مثبت",
              "تثبيت وسم إصدار محدد",
              "قابلية إعادة وتراجع",
            ],
            cellsEn: [
              "Unpinned image",
              "Pin a specific version tag",
              "Reproducibility and rollback",
            ],
          },
          {
            cellsAr: [
              "تقليم بلا تعليل",
              "تعليل أو تعطيل مؤقت",
              "حذف الإنتاج لا يحتمل صدفة",
            ],
            cellsEn: [
              "Unjustified prune",
              "Justify or temporarily disable",
              "Production deletion tolerates no accidents",
            ],
          },
          {
            cellsAr: [
              "لا قياسات نجاح",
              "رقمان قبل وهدف",
              "المنتج بلا قياس رأي",
            ],
            cellsEn: [
              "No success metrics",
              "Two numbers: before and target",
              "A product without measurement is opinion",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمتان نصف مكتملتين",
          en: "Mistake: two half-finished services",
        },
        body: {
          ar: "خدمة واحدة كاملة متسقة تعلم أكثر من أسطول مرقع.",
          en: "One complete consistent service teaches more than a patched fleet.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ أمثلة بأسماء متضاربة",
          en: "Mistake: copying examples with conflicting names",
        },
        body: {
          ar: "غيّر كل اسم ومالك لخدمتك؛ التضارب يكسر الربط صامتًا.",
          en: "Change every name and owner to your service; conflicts break linkage silently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وثائق في النهاية إن بقي وقت",
          en: "Mistake: docs at the end if time remains",
        },
        body: {
          ar: "بوابة الهروب والقياسات جزء من المنتج لا زينة أخيرة.",
          en: "Escape hatch and metrics are part of the product, not final decoration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الأساسي",
          en: "Core project exercise",
        },
        prompt: {
          ar: "نفذ الملفات الأربعة لخدمة خيالية من اختيارك باتساق اسم ومالك، مع README فيه رحلة مطور وبوابة هروب وقياسا نجاح. سلّم تقييمك الذاتي من 100 مع أضعف بند.",
          en: "Implement the four files for a fictional service of your choice with consistent name and owner, plus a README with developer journey, escape hatch, and two success metrics. Submit your self-score out of 100 with the weakest item.",
        },
        requirements: {
          ar: ["أربعة ملفات متسقة", "README ببوابة وقياسات", "تقييم ذاتي صادق"],
          en: [
            "Four consistent files",
            "README with hatch and metrics",
            "Honest self-score",
          ],
        },
        hint: {
          ar: "ابدأ بوصف الكتالوج لتثبيت الاسم والمالك.",
          en: "Start with the catalog descriptor to fix name and owner.",
        },
        solution: {
          language: "yaml",
          code: "# نموذج بداية: وصف كتالوج خدمة حجوزات\napiVersion: backstage.io/v1alpha1\nkind: Component\nmetadata:\n  name: bookings\n  links:\n    - {url: https://grafana.example.io/d/bookings, title: لوحة المراقبة}\nspec:\n  type: service\n  lifecycle: production\n  owner: team-bookings\n  system: commerce",
          explanation: {
            ar: "بداية متسقة تثبت الاسم والمالك لبقية الملفات.",
            en: "A consistent start fixing name and owner for the remaining files.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة زميل غريب",
          en: "Exercise: stranger review",
        },
        prompt: {
          ar: "تبادل مشروعك مع زميل أو تخيله غريبًا: هل يجد المالك ولوحة المراقبة وطريقة التراجع في عشر دقائق من الملفات وحدها؟ وثق ثلاث ملاحظات وأصلح واحدة فورًا.",
          en: "Swap projects with a colleague or imagine a stranger: can they find the owner, dashboard, and rollback method in ten minutes from files alone? Document three observations and fix one immediately.",
        },
        requirements: {
          ar: ["ثلاث ملاحظات محددة", "إصلاح واحد منفذ"],
          en: ["Three specific observations", "One fix implemented"],
        },
        hint: {
          ar: "اقرأ كغريب لا ككاتب يعرف النية.",
          en: "Read as a stranger, not as the author who knows intent.",
        },
        solution: {
          language: "text",
          code: "ملاحظات: رابط وثائق التشغيل غائب، تعليل التقليم ناقص،\nقياس زمن الإعداد بلا رقم قبل\nإصلاح فوري: إضافة رابط وثائق التشغيل للوصف",
          explanation: {
            ar: "مراجعة الغريب تكشف ما تخفيه ألفة الكاتب.",
            en: "Stranger review reveals what author familiarity hides.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع يصل الكتالوج والقالب والنشر وArgo CD في رحلة واحدة.",
      "الاتساق في الاسم والمالك والوجهة بطل الجودة الحقيقي.",
      "بوابة الهروب والقياسات وخطة التبني جزء من المنتج.",
      "معايير 100 نقطة تجعل التقييم الذاتي صادقًا قابلًا للتحسين.",
      "خدمة واحدة كاملة خير من أسطول نصف مكتمل.",
    ],
    takeawaysEn: [
      "The project connects catalog, template, deployment, and Argo CD in one journey.",
      "Consistency of name, owner, and destination is the true quality hero.",
      "Escape hatch, metrics, and adoption plan are part of the product.",
      "A 100-point rubric makes self-assessment honest and improvable.",
      "One complete service beats a half-finished fleet.",
    ],
    glossary: [
      {
        term: "معايير التقييم (Rubric)",
        definition: {
          ar: "بنود درجات واضحة لتقييم عمل بموضوعية.",
          en: "Clear scored items for objectively assessing work.",
        },
      },
      {
        term: "الاتساق (Consistency)",
        definition: {
          ar: "تطابق الأسماء والمالكين والقيم عبر الملفات.",
          en: "Names, owners, and values matching across files.",
        },
      },
      {
        term: "حدود الموارد (Resource Limits)",
        definition: {
          ar: "سقف معالج وذاكرة لا تتجاوزه الحاوية.",
          en: "CPU and memory ceilings a container must not exceed.",
        },
      },
      {
        term: "الإصدار المثبت (Pinned Version)",
        definition: {
          ar: "وسم صورة محدد لا يتحرك تلقائيًا.",
          en: "A specific image tag that does not move automatically.",
        },
      },
      {
        term: "خطة التبني (Adoption Plan)",
        definition: {
          ar: "خطوات إدخال فرق حقيقية للمسار تدريجيًا.",
          en: "Steps to bring real teams onto the path gradually.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# درجات مشروع مثال\nparts = [18, 16, 22, 17, 12]\nprint(f"total={sum(parts)}/100")',
    quiz: [
      {
        questionAr: "ما بطل جودة مشروع الوحدة الأول؟",
        questionEn: "What is the Unit 1 project's quality hero?",
        optionsAr: [
          "عدد الخدمات الكبير في الملفات المقدمة كلها",
          "جمال ألوان الوثائق وتنسيق عناوينها الفرعية",
          "اتساق الاسم والمالك والوجهة عبر الملفات",
          "طول ملف README وعدد فقراته المكتوبة فيه",
        ],
        optionsEn: [
          "Number of large services in all submitted files",
          "Beauty of documentation colors and subheading formatting",
          "Consistency of name, owner, and destination across files",
          "README file length and its written paragraph count",
        ],
        answer: 2,
        explanationAr: "الاتساق يربط القطع ويمنع أعطالًا صامتة.",
        explanationEn:
          "Consistency connects pieces and prevents silent failures.",
      },
      {
        questionAr: "مشروع درجته 62 من 100. الخطوة الأرشد؟",
        questionEn: "A project scores 62/100. Wisest step?",
        optionsAr: [
          "إعلانه جاهزًا للإنتاج فورًا دون أي تحسين",
          "حذف معايير التقييم حتى تختفي الدرجة المنخفضة",
          "إضافة خدمة ثانية لتعويض نقص الأولى بسرعة",
          "إعادة العمل على أضعف بندين ثم إعادة التقييم",
        ],
        optionsEn: [
          "Announce it production-ready immediately with no improvement",
          "Delete the rubric so the low score disappears",
          "Add a second service to compensate for the first quickly",
          "Redo the two weakest items then re-score the project",
        ],
        answer: 3,
        explanationAr: "المعايير خريطة تحسين لا حكم إعدام.",
        explanationEn:
          "The rubric is an improvement map, not a death sentence.",
      },
      {
        questionAr: "لماذا الوثائق والقياسات 15 نقطة كاملة؟",
        questionEn: "Why do docs and metrics carry a full 15 points?",
        optionsAr: [
          "المنصة منتج، والمنتج بلا قياس وتوثيق ناقص",
          "لأن الكتابة أطول من البرمجة دائمًا في المشاريع",
          "لملء مجموع الدرجات حتى يصل إلى مئة فقط",
          "لأن الملفات التقنية لا قيمة لها دون وثائق",
        ],
        optionsEn: [
          "A platform is a product; without measurement and docs it is incomplete",
          "Because writing is always longer than programming in projects in all cases without any exception",
          "Only to fill total score until it reaches one hundred",
          "Because technical files have no value without documentation",
        ],
        answer: 0,
        explanationAr: "منتج بلا قياس رأي.",
        explanationEn: "A product without measurement is opinion.",
      },
      {
        questionAr: "زميل غريب لم يجد مالك الخدمة في عشر دقائق. العيب في؟",
        questionEn:
          "A stranger could not find the service owner in ten minutes. The flaw is in?",
        optionsAr: [
          "ذكاء الزميل وخبرته السابقة بالمشاريع المشابهة",
          "وصف الكتالوج ووثائق المشروع المقدمة إليه",
          "سرعة حاسوب الزميل واتصاله بالشبكة المحلية",
          "لغة كتابة الوثائق وحدها دون أي عامل آخر",
        ],
        optionsEn: [
          "The colleague's intelligence and prior similar-project experience",
          "The catalog descriptor and project documentation given to them",
          "The colleague's computer speed and local network connection",
          "Documentation language alone with no other factor at all",
        ],
        answer: 1,
        explanationAr: "الملفات يجب أن تجيب الغريب بنفسها.",
        explanationEn: "Files must answer the stranger by themselves.",
      },
    ],
  },
];
