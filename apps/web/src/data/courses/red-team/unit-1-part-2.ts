import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "threat-modeling-adversary-profiles",
    titleAr:
      "نمذجة التهديد وملفات الخصوم (Threat Modeling & Adversary Profiles): من قد يهاجمنا ولماذا؟",
    titleEn:
      "Threat Modeling and Adversary Profiles: Who Might Attack Us and Why?",
    summaryAr:
      "قبل محاكاة أي خصم يجب معرفة من هو: نمذجة التهديد (Threat Modeling) تحدد الأصول والتهديدات، وملف الخصم (Adversary Profile) يصف دوافعه وقدراته وأساليبه من مصادر علنية موثوقة، لتكون المحاكاة واقعية لا مسرحية.",
    summaryEn:
      "Before emulating any adversary you must know who they are: threat modeling identifies assets and threats, and an adversary profile describes motives, capabilities, and methods from trusted public sources, so emulation is realistic, not theatrical.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/groups/",
    prerequisitesAr: ["التصريح وقواعد الاشتباك من الدرس السابق."],
    prerequisitesEn: ["Authorization and RoE from the previous lesson."],
    objectivesAr: [
      "تطبيق أسئلة نمذجة تهديد أساسية: ما الأصول؟ من يهددها؟ كيف؟ ما الأثر؟",
      "بناء ملف خصم من مصادر علنية: دافع وقدرة وأساليب معروفة وأهداف نموذجية.",
      "التمييز بين أنواع الخصوم: إجرامي، دولة، داخلي، ناشط، انتهازي.",
      "ربط ملف الخصم بهدف محاكاة قابل للقياس داخل النطاق المصرح.",
      "ترتيب التهديدات برمجيًا بدرجة خطر بسيطة موثقة الافتراضات.",
    ],
    objectivesEn: [
      "Apply core threat-modeling questions: what assets, who threatens them, how, what impact?",
      "Build an adversary profile from public sources: motive, capability, known methods, typical targets.",
      "Distinguish adversary types: criminal, state, insider, activist, opportunist.",
      "Tie an adversary profile to a measurable emulation objective inside authorized scope.",
      "Rank threats in code with a simple risk score and documented assumptions.",
    ],
    explanationAr: [
      "نمذجة التهديد (Threat Modeling) تفكير منظم قبل أي أداة: ما الذي نحميه (الأصول: بيانات عملاء، مال، سمعة، استمرارية خدمة)؟ من قد يريده ولماذا؟ ما الطرق المعروفة للوصول إليه؟ وما أثر النجاح؟ نموذج بسيط مشهور هو STRIDE الذي يصنف التهديدات: انتحال هوية (Spoofing)، عبث (Tampering)، إنكار (Repudiation)، كشف معلومات (Information Disclosure)، تعطيل خدمة (Denial of Service)، رفع صلاحية (Elevation of Privilege). لا تحتاج إتقان كل إطار؛ تحتاج أسئلة ثابتة تمنع المحاكاة العشوائية.",
      "ملف الخصم (Adversary Profile) وصف موثق لخصم حقيقي أو نموذجي: الدافع (مال، تجسس، تعطيل، شهرة)، والقدرة (موارد ومهارة وصبر)، والأهداف النموذجية، والأساليب المعروفة علنًا كما توثقها جهات مثل MITRE ATT&CK في صفحات المجموعات (Groups) وتقارير شركات الأمن والجهات الحكومية. المحاكاة الجيدة تختار خصمًا يتناسب مع قطاع المنظمة وحجمها؛ محاكاة خصم دولة متقدم ضد مخبز صغير مسرحية، ومحاكاة انتهازي بسيط ضد بنك تقصير. الواقعية هي ما يجعل النتيجة قابلة للتصديق والتمويل.",
      "من ملف الخصم يُشتق هدف المحاكاة (Emulation Objective): نتيجة واحدة قابلة للقياس داخل النطاق، مثل «الوصول إلى خادم البيانات الوهمي خلال الاشتباك دون اكتشاف قبل الاحتواء» أو «تنفيذ عشر تقنيات موثقة من ملف الخصم وقياس نسبة اكتشافها». الهدف الجيد يربط بعمل المنظمة لا بغرور الفريق: إثبات أثر على بيانات أو خدمة أو مال، ببيانات وهمية آمنة. وكل افتراض في النموذج يُكتب صراحة، لأن نموذج تهديد بلا افتراضات موثقة رأي متنكر في زي تحليل.",
    ],
    explanationEn: [
      "Threat modeling is structured thinking before any tool: what do we protect (assets: customer data, money, reputation, service continuity)? Who might want it and why? What known paths reach it? What is the impact of success? A famous simple model is STRIDE, classifying threats as spoofing, tampering, repudiation, information disclosure, denial of service, and elevation of privilege. You need not master every framework; you need fixed questions preventing random emulation.",
      "An adversary profile is a documented description of a real or archetypal adversary: motive (money, espionage, disruption, fame), capability (resources, skill, patience), typical targets, and publicly known methods as documented by sources such as MITRE ATT&CK group pages and reports from security firms and governments. Good emulation picks an adversary fitting the organization's sector and size; emulating an advanced state actor against a small bakery is theatre, and a simple opportunist against a bank is negligence. Realism is what makes results believable and fundable.",
      "From the profile derives the emulation objective: one measurable outcome inside scope, such as 'reach the dummy data server during the engagement without detection before containment' or 'execute ten documented techniques from the profile and measure detection rate'. A good objective ties to the organization's business, not team ego: demonstrating impact on data, service, or money, with safe dummy data. Every model assumption is written explicitly, because a threat model without documented assumptions is opinion disguised as analysis.",
    ],
    sections: [
      {
        title: {
          ar: "بناء ملف خصم من مصادر علنية موثوقة",
          en: "Building an adversary profile from trusted public sources",
        },
        paragraphs: {
          ar: [
            "ابدأ من صفحات مجموعات MITRE ATT&CK: لكل مجموعة موثقة وصف وأساليب مرتبطة بتقنيات مرقمة. أضف تقارير جهات حكومية كـCISA وشركات أمن معروفة، وقارن مصدرين على الأقل قبل اعتماد أي ادعاء. دوّن: الاسم أو النمط، القطاعات المستهدفة، الدافع، مستوى القدرة، أبرز التقنيات الموثقة، وتاريخ آخر نشاط معروف. تجنب المصادر المجهولة ومنشورات التواصل كمصدر وحيد.",
            "احذر فخ الإسناد (Attribution): نسبة هجوم لجهة بعينها عمل استخباري صعب، ومهمتك محاكاة أساليب موثقة لا اتهام أحد. اكتب «أساليب مشابهة لما وثقته المصادر عن مجموعة كذا» لا «هذه المجموعة ستهاجمكم».",
          ],
          en: [
            "Start from MITRE ATT&CK group pages: each documented group has a description and methods linked to numbered techniques. Add government reports such as CISA and known security firms, and compare at least two sources before accepting any claim. Record: name or archetype, targeted sectors, motive, capability level, notable documented techniques, and last known activity date. Avoid anonymous sources and social posts as sole evidence.",
            "Beware the attribution trap: blaming a specific actor is hard intelligence work; your job is emulating documented methods, not accusing anyone. Write 'methods similar to those sources document for group X', not 'this group will attack you'.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "من النموذج إلى هدف محاكاة قابل للقياس",
          en: "From model to measurable emulation objective",
        },
        paragraphs: {
          ar: [
            "مثال: شركة لوجستيات تخشى خصمًا إجراميًا يبتز بالتشفير (Ransomware). أصولها الحرجة: نظام تتبع الشحنات وبيانات العملاء. هدف محاكاة مناسب داخل مختبر أو نطاق مصرح: تنفيذ سلسلة تقنيات موثقة لهذا النمط وقياس هل يُكتشف قبل الوصول لخادم وهمي يمثل نظام التتبع، وما زمن الاحتواء. الهدف يقيس دفاعًا حقيقيًا ويرتبط بخسارة تشغيلية يفهمها المدير.",
            "قارن هدفًا ضعيفًا: «اختراق الشركة بأي طريقة». لا خصم محدد، لا أصل، لا مقياس، فيتحول النجاح لاستعراض والفشل لغموض. الهدف القابل للقياس يجعل التقرير قرارًا: استثمر هنا، لأن الاكتشاف تأخر بهذا القدر عن هذا الخصم الواقعي.",
          ],
          en: [
            "Example: a logistics firm fears a criminal ransomware adversary. Critical assets: shipment tracking and customer data. A fitting emulation objective in a lab or authorized scope: execute a documented technique chain for this archetype and measure whether it is detected before reaching a dummy server representing tracking, and the containment time. The objective measures real defense and ties to operational loss a manager understands.",
            "Contrast a weak objective: 'hack the company somehow'. No defined adversary, asset, or metric, so success becomes showmanship and failure ambiguity. A measurable objective makes the report a decision: invest here, because detection lagged this much against this realistic adversary.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: ترتيب تهديدات بدرجة خطر موثقة",
          en: "Safe hands-on lab: ranking threats with a documented risk score",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترتيب تهديدات: درجة خطر = احتمال × أثر (افتراضات مكتوبة، لا حقائق مطلقة)\nthreats = [\n    ("criminal-ransomware", 4, 5),  # احتمال 4 من 5، أثر 5 من 5\n    ("opportunist-scanning", 5, 2),\n    ("insider-misuse", 2, 4),\n    ("state-espionage", 1, 5),\n]\nranked = sorted(threats, key=lambda t: t[1] * t[2], reverse=True)\nfor name, likelihood, impact in ranked:\n    print(f"{name}: risk={likelihood*impact} (L={likelihood} I={impact})")\nprint("top priority:", ranked[0][0])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قائمة تهديدات باحتمال وأثر من 1 إلى 5، وهي تقديرات نموذج يجب توثيق مبررها. (2) فرز تنازلي بحاصل الضرب. (3-4) طباعة كل تهديد ودرجته ومكونيها حتى لا تخفي الدرجة افتراضاتها. (5) الأولوية القصوى هنا الابتزاز الإجرامي بدرجة 20. غيّر احتمال التجسس إلى 4 ولاحظ كيف يتغير الترتيب: النموذج حساس لافتراضاتك، فاكتبها.",
            en: "Line by line: (1) threats with likelihood and impact 1-5, model estimates whose justification must be documented. (2) sort descending by product. (3-4) print each threat, score, and components so the score never hides its assumptions. (5) top priority here is criminal ransomware at 20. Change espionage likelihood to 4 and watch ranking shift: the model is sensitive to your assumptions, so write them down.",
          },
          expectedOutput:
            "criminal-ransomware: risk=20 (L=4 I=5)\nopportunist-scanning: risk=10 (L=5 I=2)\ninsider-misuse: risk=8 (L=2 I=4)\nstate-espionage: risk=5 (L=1 I=5)\ntop priority: criminal-ransomware",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي خصم يناسب أي منظمة؟",
          en: "Decision table: which adversary fits which organization?",
        },
        headers: {
          ar: ["المنظمة", "خصم واقعي للمحاكاة", "لماذا"],
          en: ["Organization", "Realistic adversary to emulate", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "متجر إلكتروني صغير",
              "إجرامي انتهازي",
              "يستهدف الدفع والبيانات بجهد منخفض",
            ],
            cellsEn: [
              "Small online store",
              "Opportunistic criminal",
              "Targets payment and data with low effort",
            ],
          },
          {
            cellsAr: [
              "بنك أو شركة دفع",
              "إجرامي منظم",
              "مال مباشر وقدرة متوسطة إلى عالية",
            ],
            cellsEn: [
              "Bank or payment firm",
              "Organized criminal",
              "Direct money, medium-high capability",
            ],
          },
          {
            cellsAr: [
              "مقاول دفاعي",
              "خصم دولة موثق الأساليب",
              "تجسس طويل النفس على أسرار",
            ],
            cellsEn: [
              "Defense contractor",
              "State adversary, documented methods",
              "Patient espionage for secrets",
            ],
          },
          {
            cellsAr: ["مستشفى", "ابتزاز إجرامي", "تعطيل خدمة حرجة يضغط للدفع"],
            cellsEn: [
              "Hospital",
              "Criminal extortion",
              "Disrupting critical service pressures payment",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاكاة خصم غير واقعي لحجم المنظمة",
          en: "Emulating an unrealistic adversary for the organization's size",
        },
        body: {
          ar: "خصم دولة ضد مشروع صغير ينتج تقريرًا مخيفًا غير قابل للتمويل ويهدر الثقة. طابق القدرة والدافع مع قطاع المنظمة وحجمها.",
          en: "A state adversary against a small business yields a scary, unfundable report and wastes trust. Match capability and motive to sector and size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "درجات خطر بلا افتراضات موثقة",
          en: "Risk scores without documented assumptions",
        },
        body: {
          ar: "رقم بلا مبرر رأي متنكر. اكتب مصدر كل تقدير وتاريخه ومن راجعه، وراجع النموذج عند تغير العمل.",
          en: "A number without justification is disguised opinion. Write each estimate's source, date, and reviewer, and revisit the model as business changes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ملف خصم من مصدرين",
          en: "An adversary profile from two sources",
        },
        prompt: {
          ar: "اختر مجموعة موثقة في MITRE ATT&CK وقارنها بتقرير ثانٍ موثوق، واكتب ملفًا من فقرة: دافع وقدرة وأهداف وأساليب، دون اتهام إسنادي.",
          en: "Pick a documented MITRE ATT&CK group, compare with a second trusted report, and write a one-paragraph profile: motive, capability, targets, methods, without attribution claims.",
        },
        requirements: {
          ar: ["مصدران مذكوران بالاسم", "لا ادعاء إسناد قاطع"],
          en: ["Two named sources", "No definitive attribution claim"],
        },
        hint: {
          ar: "ابدأ من attack.mitre.org/groups ودوّن تاريخ الاطلاع.",
          en: "Start at attack.mitre.org/groups and note the access date.",
        },
        solution: {
          language: "text",
          code: "النمط: مجموعة إجرامية تستهدف الرعاية الصحية بدافع الابتزاز.\nالقدرة: متوسطة، صبر أسابيع. الأهداف: مستشفيات وشركات تأمين.\nالأساليب الموثقة: تصيد، أدوات إدارة عن بعد شرعية، تشفير بيانات.\nالمصادر: صفحة المجموعة في MITRE ATT&CK وتقرير CISA، اطُّلع عليهما اليوم.",
          explanation: {
            ar: "صياغة «أساليب موثقة» بدل اتهام جهة تحفظ المهنية والدقة.",
            en: "'Documented methods' wording instead of accusing an actor preserves professionalism and accuracy.",
          },
        },
      },
      {
        title: {
          ar: "حساسية النموذج",
          en: "Model sensitivity",
        },
        prompt: {
          ar: "عدّل شيفرة المختبر: ارفع احتمال خصم الدولة إلى 4 واطبع الترتيب الجديد وعلّق بجملة.",
          en: "Modify the lab code: raise state adversary likelihood to 4, print the new ranking, and comment in one sentence.",
        },
        requirements: {
          ar: ["ترتيب جديد مطبوع", "تعليق على تغير الأولوية"],
          en: ["New ranking printed", "A comment on priority change"],
        },
        hint: {
          ar: "غيّر رقمًا واحدًا فقط وقارن.",
          en: "Change exactly one number and compare.",
        },
        solution: {
          language: "python",
          code: "# حساسية الترتيب لافتراض واحد\nthreats = [('criminal-ransomware',4,5),('state-espionage',4,5),('insider-misuse',2,4)]\nfor name,l,i in sorted(threats,key=lambda t:t[1]*t[2],reverse=True):\n    print(name, l*i)",
          explanation: {
            ar: "يتعادل التهديدان عند 20؛ افتراض واحد غيّر الأولوية، لذلك توثق الافتراضات وتراجع.",
            en: "Both threats tie at 20; one assumption changed priority, which is why assumptions are documented and reviewed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمذجة التهديد تسأل: ما الأصول، من يهددها، كيف، وما الأثر؟",
      "ملف الخصم: دافع وقدرة وأهداف وأساليب موثقة من مصدرين موثوقين على الأقل.",
      "واقعية الخصم لحجم المنظمة وقطاعها شرط لتصديق النتيجة وتمويل المعالجة.",
      "هدف المحاكاة نتيجة واحدة قابلة للقياس مرتبطة بعمل المنظمة وبيانات وهمية آمنة.",
    ],
    takeawaysEn: [
      "Threat modeling asks: what assets, who threatens them, how, what impact?",
      "An adversary profile: motive, capability, targets, documented methods from at least two trusted sources.",
      "Adversary realism for the organization's size and sector is required for believable, fundable results.",
      "The emulation objective is one measurable outcome tied to the business, using safe dummy data.",
    ],
    glossary: [
      {
        term: "Threat Modeling",
        termAr: "نمذجة التهديد",
        definition: {
          ar: "تفكير منظم في الأصول والتهديدات والطرق والأثر قبل أي نشاط.",
          en: "Structured thinking about assets, threats, paths, and impact before any activity.",
        },
      },
      {
        term: "Adversary Profile",
        termAr: "ملف الخصم",
        definition: {
          ar: "وصف موثق لدافع خصم وقدرته وأهدافه وأساليبه المعروفة.",
          en: "A documented description of an adversary's motive, capability, targets, and known methods.",
        },
      },
      {
        term: "STRIDE",
        termAr: "نموذج STRIDE",
        definition: {
          ar: "تصنيف تهديدات: انتحال، عبث، إنكار، كشف، تعطيل، رفع صلاحية.",
          en: "Threat categories: spoofing, tampering, repudiation, disclosure, denial, elevation.",
        },
      },
      {
        term: "Attribution",
        termAr: "الإسناد",
        definition: {
          ar: "نسبة نشاط لجهة بعينها؛ عمل صعب لا تدعيه المحاكاة.",
          en: "Assigning activity to a specific actor; hard work emulation does not claim.",
        },
      },
      {
        term: "Emulation Objective",
        termAr: "هدف المحاكاة",
        definition: {
          ar: "نتيجة واحدة قابلة للقياس داخل النطاق تثبت أثرًا على العمل.",
          en: "One measurable in-scope outcome demonstrating business impact.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب تهديدات: درجة خطر = احتمال × أثر (افتراضات مكتوبة، لا حقائق مطلقة)\nthreats = [\n    ("criminal-ransomware", 4, 5),  # احتمال 4 من 5، أثر 5 من 5\n    ("opportunist-scanning", 5, 2),\n    ("insider-misuse", 2, 4),\n    ("state-espionage", 1, 5),\n]\nranked = sorted(threats, key=lambda t: t[1] * t[2], reverse=True)\nfor name, likelihood, impact in ranked:\n    print(f"{name}: risk={likelihood*impact} (L={likelihood} I={impact})")\nprint("top priority:", ranked[0][0])',
    quiz: [
      {
        questionAr: "ما أول سؤال في نمذجة التهديد؟",
        questionEn: "What is threat modeling's first question?",
        optionsAr: [
          "ما الأصول التي نحميها؟",
          "ما أحدث أداة هجوم؟، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "من أسرع مختبر؟، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "ما لون التقرير؟، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "What assets do we protect?",
          "What is the newest attack tool?, in all cases without any exception or later verification",
          "Who is the fastest tester?, with no need for documentation, review, measurement, or follow-up at all",
          "What color is the report?, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr: "الأصول أولًا؛ بلا معرفة ما تحميه لا معنى لأي تهديد.",
        explanationEn:
          "Assets first; without knowing what you protect, threats are meaningless.",
      },
      {
        questionAr: "ملف خصم جيد يعتمد على:",
        questionEn: "A good adversary profile relies on:",
        optionsAr: [
          "تخمين الفريق وخبرته فقط، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "مصادر موثوقة متقاطعة وموثقة",
          "عناوين أخبار مثيرة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "منشور تواصل واحد مجهول، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Team guessing and experience only, regardless of data source, detection state, or current response time",
          "Cross-checked documented trusted sources",
          "Sensational news headlines, in all cases without any exception or later verification",
          "One anonymous social post, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr:
          "مصدران موثوقان على الأقل مع توثيق الافتراضات وتاريخ الاطلاع.",
        explanationEn:
          "At least two trusted sources with documented assumptions and access dates.",
      },
      {
        questionAr: "هدف محاكاة ضعيف هو:",
        questionEn: "A weak emulation objective is:",
        optionsAr: [
          "قياس زمن الاحتواء ضد نمط موثق، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "الوصول لخادم وهمي وقياس الاكتشاف",
          "اختراق الشركة بأي طريقة ممكنة",
          "تنفيذ عشر تقنيات وقياس نسبة كشفها",
        ],
        optionsEn: [
          "Measuring containment time against a documented archetype, whatever the context, scope, or potential risk level to the organization",
          "Reaching a dummy server and measuring detection",
          "Hacking the company by any possible means",
          "Executing ten techniques and measuring detection rate",
        ],
        answer: 2,
        explanationAr: "بلا خصم وأصل ومقياس يتحول الهدف لاستعراض لا قرار.",
        explanationEn:
          "Without adversary, asset, and metric the objective becomes showmanship, not a decision.",
      },
      {
        questionAr: "لماذا نتجنب ادعاء الإسناد؟",
        questionEn: "Why avoid attribution claims?",
        optionsAr: [
          "لأنه ممنوع ذكر أسماء المجموعات",
          "لأن المصادر لا تذكر أساليب",
          "لأنه يبطئ كتابة التقرير",
          "لأنه عمل استخباري صعب خارج مهمتنا",
        ],
        optionsEn: [
          "Because naming groups is forbidden",
          "Because sources never mention methods",
          "Because it slows report writing",
          "Because it is hard intelligence work beyond our task",
        ],
        answer: 3,
        explanationAr: "نحاكي أساليب موثقة ولا نتهم جهة بعينها بأنها ستهاجم.",
        explanationEn:
          "We emulate documented methods; we do not accuse a specific actor of intending attack.",
      },
    ],
  },
  {
    slug: "mitre-attack-foundations",
    titleAr:
      "أساسيات MITRE ATT&CK (MITRE ATT&CK Foundations): لغة مشتركة لوصف سلوك الخصم",
    titleEn:
      "MITRE ATT&CK Foundations: A Shared Language for Adversary Behavior",
    summaryAr:
      "إطار MITRE ATT&CK قاعدة معرفة عالمية تصف تكتيكات الخصوم (Tactics) وتقنياتهم (Techniques) وإجراءاتهم، بأرقام ثابتة مثل T1566. تعلم قراءة المصفوفة (Matrix) واستخدامها في التخطيط والكشف والتقرير بلغة يفهمها الأحمر والأزرق والإدارة.",
    summaryEn:
      "MITRE ATT&CK is a global knowledge base describing adversary tactics, techniques, and procedures with stable IDs such as T1566. Learn to read the matrix and use it in planning, detection, and reporting in a language red, blue, and management all understand.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح الفرق بين التكتيك والتقنية والإجراء مع أمثلة مرقمة.",
      "قراءة مصفوفة ATT&CK للمؤسسات واختيار تقنيات تناسب ملف خصم.",
      "استخدام ATT&CK في تخطيط المحاكاة وقياس تغطية الكشف والتقرير.",
      "التمييز بين مصفوفات المؤسسات والسحابة والجوال والتحكم الصناعي.",
      "بناء طبقة ملاح (Navigator Layer) برمجيًا وتصديرها JSON صالحًا.",
    ],
    objectivesEn: [
      "Explain tactic vs technique vs procedure with numbered examples.",
      "Read the Enterprise ATT&CK matrix and select techniques fitting an adversary profile.",
      "Use ATT&CK in emulation planning, detection coverage measurement, and reporting.",
      "Distinguish Enterprise, Cloud, Mobile, and ICS matrices.",
      "Build a Navigator layer in code and export valid JSON.",
    ],
    explanationAr: [
      "MITRE منظمة بحثية غير ربحية، وإطارها ATT&CK — اختصار Adversarial Tactics, Techniques, and Common Knowledge أي تكتيكات الخصم وتقنياته والمعرفة المشتركة — قاعدة معرفة مفتوحة توثق سلوك خصوم حقيقيين رُصد في الواقع، لا نظريات. قيمته الكبرى لغة مشتركة: بدل أن يقول الأحمر «دخلنا برسالة» والأزرق «رأينا بريدًا غريبًا»، يقول الطرفان «تصيد (Phishing) T1566» فيتطابق الوصف والقياس والتقرير. كل تقنية لها صفحة: وصف، أمثلة إجراءات موثقة، مصادر بيانات للكشف (Data Sources)، ووسائل تخفيف (Mitigations).",
      "ثلاثة مستويات يجب ألا تخلط: التكتيك (Tactic) هو «لماذا» — هدف مرحلي للخصم مثل الوصول الأولي (Initial Access) أو الاستمرارية (Persistence) أو الحركة الجانبية (Lateral Movement). التقنية (Technique) هي «كيف» عمومًا — مثل التصيد T1566 لتحقيق الوصول الأولي، ولها تقنيات فرعية (Sub-techniques) كرسالة بمرفق ضار T1566.001. الإجراء (Procedure) هو «كيف بالضبط فعلتها مجموعة بعينها» في حادث موثق. المحاكاة الجيدة تنسخ تقنيات وإجراءات موثقة لملف خصمك، لا تخترع سلوكًا من خيالها ثم تسميه واقعيًا.",
      "المصفوفة (Matrix) جدول أعمدته التكتيكات مرتبة تقريبًا بترتيب رحلة الخصم، وخلاياه التقنيات. توجد مصفوفات للمؤسسات (Enterprise) تشمل Windows وLinux وmacOS والسحابة، وللجوال (Mobile)، ولأنظمة التحكم الصناعي (ICS). أداة ATT&CK Navigator تتيح تلوين التقنيات على المصفوفة: ما تستطيع محاكاته، ما تكشفه، ما رصدته في حادث — فتتحول المصفوفة من ملصق على حائط إلى خريطة قرار: أين فجواتنا الأكبر ضد خصمنا الواقعي؟ وتُحفظ الطبقات ملفات JSON قابلة للمشاركة والمقارنة عبر الزمن.",
    ],
    explanationEn: [
      "MITRE is a nonprofit research organization, and its ATT&CK framework — Adversarial Tactics, Techniques, and Common Knowledge — is an open knowledge base documenting real adversary behavior observed in the wild, not theory. Its greatest value is a shared language: instead of red saying 'we got in by email' and blue 'we saw odd mail', both say 'Phishing T1566' and description, measurement, and reporting align. Each technique has a page: description, documented procedure examples, data sources for detection, and mitigations.",
      "Three levels must not be confused: a tactic is the 'why' — an adversary's phase goal such as Initial Access, Persistence, or Lateral Movement. A technique is the general 'how' — such as Phishing T1566 for initial access, with sub-techniques like spearphishing attachment T1566.001. A procedure is 'exactly how a specific group did it' in a documented incident. Good emulation copies documented techniques and procedures of your adversary profile; it does not invent behavior from imagination and call it realistic.",
      "The matrix is a table whose columns are tactics roughly ordered by adversary journey, cells being techniques. Matrices exist for Enterprise (Windows, Linux, macOS, cloud), Mobile, and industrial control systems (ICS). The ATT&CK Navigator tool colors techniques on the matrix: what you can emulate, what you detect, what you observed in an incident — turning the matrix from a wall poster into a decision map: where are our biggest gaps against our realistic adversary? Layers are saved as JSON files, shareable and comparable over time.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة صفحة تقنية كالمحترفين",
          en: "Reading a technique page like a professional",
        },
        paragraphs: {
          ar: [
            "افتح صفحة T1566 التصيد (Phishing). ستجد: التكتيك (الوصول الأولي)، الوصف، تقنيات فرعية، أمثلة إجراءات لمجموعات موثقة، وسائل تخفيف كتدريب المستخدمين وتصفية البريد، وطرق كشف ومصادر بياناتها كسجلات بوابة البريد وتنفيذ المرفقات. عادة المحترف: لا تقرأ الوصف فقط؛ اقرأ الكشف والتخفيف، لأن هدف المحاكاة تحسين الدفاع لا جمع أسماء تقنيات.",
            "دوّن لكل تقنية تختارها: رقمها، لماذا تناسب ملف خصمك، مصدر البيانات الذي يجب أن يراها المدافع، وما النجاح القابل للقياس. هذه البطاقة الصغيرة تصبح لاحقًا سطرًا في خطة المحاكاة وصفًا في مصفوفة التغطية وفقرة في التقرير.",
          ],
          en: [
            "Open the T1566 Phishing page. You will find: tactic (Initial Access), description, sub-techniques, procedure examples from documented groups, mitigations such as user training and mail filtering, and detection methods with data sources such as mail gateway logs and attachment execution. The professional habit: do not read only the description; read detection and mitigation, because emulation's goal is improving defense, not collecting technique names.",
            "For each technique you select, record: its ID, why it fits your adversary profile, the data source defenders should see it in, and the measurable success. That small card later becomes a line in the emulation plan, a row in the coverage matrix, and a paragraph in the report.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "ATT&CK في التخطيط والكشف والتقرير",
          en: "ATT&CK in planning, detection, and reporting",
        },
        paragraphs: {
          ar: [
            "في التخطيط: اختر تقنيات ملف الخصم الموثقة ورتبها في سلسلة منطقية من الوصول الأولي حتى الهدف. في الكشف: لكل تقنية اسأل هل لدينا مصدر بيانات وقاعدة تنبيه واختبار يثبت عملها؟ في التقرير: اربط كل نتيجة برقم تقنية، فيستطيع المدافع تتبعها والمدير مقارنتها بقطاعه. هكذا يصبح الإطار خيطًا واحدًا يربط العمل كله بدل زخرفة في العروض.",
            "تحذير من فخ التغطية الوهمية: تلوين مئة تقنية على المصفوفة لا يعني كشفها؛ التغطية الحقيقية تقنية اختُبرت بمحاكاة آمنة ورُصدت بتنبيه وصل لمحلل في وقت مفيد. سنقيس ذلك بدقة في درس التحقق من الكشف.",
          ],
          en: [
            "In planning: select your profile's documented techniques and order them in a logical chain from initial access to objective. In detection: for each technique ask whether we have a data source, an alert rule, and a test proving it works. In reporting: tie each finding to a technique ID so defenders can track it and managers compare with their sector. The framework becomes one thread tying all work together instead of presentation decoration.",
            "Beware the illusory-coverage trap: coloring a hundred techniques on the matrix does not mean detecting them; real coverage is a technique tested by safe emulation and observed as an alert reaching an analyst in useful time. We measure that precisely in the detection-validation lesson.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: بناء طبقة ATT&CK Navigator وحفظها JSON",
          en: "Safe hands-on lab: building an ATT&CK Navigator layer as JSON",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بناء طبقة ملاح ATT&CK: تقنيات مخططة وحالة كشفها المتوقعة (بيانات تخطيط)\nimport json\nlayer = {\n    "name": "lab-emulation-plan",\n    "domain": "enterprise-attack",\n    "techniques": [\n        {"techniqueID": "T1566", "score": 1, "comment": "planned, detection unknown"},\n        {"techniqueID": "T1059", "score": 2, "comment": "planned, alert exists"},\n        {"techniqueID": "T1021", "score": 0, "comment": "planned, no detection yet"},\n    ],\n}\nprint(json.dumps(layer, indent=2))\nplanned = len(layer["techniques"])\nwith_alert = sum(1 for t in layer["techniques"] if t["score"] == 2)\nprint(f"planned={planned} with_alert={with_alert}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) استيراد مكتبة JSON. (2-9) طبقة ملاح مبسطة: اسم ونطاق وقائمة تقنيات بأرقامها ودرجة وتعليق؛ الدرجة هنا اتفاق داخلي: 2 تنبيه موجود، 1 مجهول، 0 لا كشف. (10) طباعة JSON منسقًا يمكن استيراده في Navigator. (11-13) عدّ المخطط وذات التنبيه. غيّر درجة T1021 إلى 2 وأعد التشغيل: هكذا تُتابع التغطية عبر الزمن بملفات قابلة للمقارنة.",
            en: "Line by line: (1) import the JSON library. (2-9) a simplified Navigator layer: name, domain, techniques with IDs, score, comment; score here is an internal convention: 2 alert exists, 1 unknown, 0 no detection. (10) print formatted JSON importable into Navigator. (11-13) count planned and those with alerts. Change T1021's score to 2 and rerun: that is how coverage is tracked over time with comparable files.",
          },
          expectedOutput:
            '{\n  "name": "lab-emulation-plan",\n  "domain": "enterprise-attack",\n  "techniques": [\n    {\n      "techniqueID": "T1566",\n      "score": 1,\n      "comment": "planned, detection unknown"\n    },\n    {\n      "techniqueID": "T1059",\n      "score": 2,\n      "comment": "planned, alert exists"\n    },\n    {\n      "techniqueID": "T1021",\n      "score": 0,\n      "comment": "planned, no detection yet"\n    }\n  ]\n}\nplanned=3 with_alert=1',
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: تكتيك أم تقنية أم إجراء؟",
          en: "Decision table: tactic, technique, or procedure?",
        },
        headers: {
          ar: ["المستوى", "السؤال", "مثال"],
          en: ["Level", "Question", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "تكتيك (Tactic)",
              "لماذا؟ ما الهدف المرحلي؟",
              "الوصول الأولي (Initial Access)",
            ],
            cellsEn: ["Tactic", "Why? What phase goal?", "Initial Access"],
          },
          {
            cellsAr: ["تقنية (Technique)", "كيف عمومًا؟", "التصيد T1566"],
            cellsEn: ["Technique", "How, generally?", "Phishing T1566"],
          },
          {
            cellsAr: ["تقنية فرعية", "كيف بدقة أكبر؟", "مرفق تصيد T1566.001"],
            cellsEn: [
              "Sub-technique",
              "How, more precisely?",
              "Spearphishing attachment T1566.001",
            ],
          },
          {
            cellsAr: [
              "إجراء (Procedure)",
              "كيف فعلتها مجموعة بعينها؟",
              "حملة موثقة لمجموعة محددة",
            ],
            cellsEn: [
              "Procedure",
              "How did a specific group do it?",
              "A documented campaign by a named group",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تلوين المصفوفة بدل اختبار الكشف",
          en: "Coloring the matrix instead of testing detection",
        },
        body: {
          ar: "طبقة جميلة بلا محاكاة آمنة تثبت كل لون وهم تغطية. كل تقنية ملونة تحتاج اختبارًا وتنبيهًا مرصودًا وتاريخ تحقق.",
          en: "A pretty layer without safe emulation proving each color is coverage illusion. Every colored technique needs a test, an observed alert, and a verification date.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختيار تقنيات لا تناسب ملف الخصم",
          en: "Selecting techniques unfit for the adversary profile",
        },
        body: {
          ar: "جمع تقنيات مشهورة عشوائيًا ينتج محاكاة لا تشبه أي خصم واقعي. ابدأ من ملف الخصم الموثق لا من قائمة المفضلة.",
          en: "Collecting famous techniques randomly yields emulation resembling no real adversary. Start from the documented profile, not a favorites list.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقة تقنية كاملة",
          en: "A complete technique card",
        },
        prompt: {
          ar: "اختر تقنية من ATT&CK واكتب بطاقتها: الرقم، التكتيك، لماذا تناسب خصمًا تختاره، مصدر بيانات الكشف، وسيلة تخفيف.",
          en: "Pick an ATT&CK technique and write its card: ID, tactic, why it fits an adversary you choose, detection data source, a mitigation.",
        },
        requirements: {
          ar: ["رقم وتكتيك صحيحان", "مصدر بيانات وتخفيف من الصفحة"],
          en: [
            "Correct ID and tactic",
            "Data source and mitigation from the page",
          ],
        },
        hint: {
          ar: "افتح attack.mitre.org واقرأ قسمي الكشف والتخفيف.",
          en: "Open attack.mitre.org and read the detection and mitigation sections.",
        },
        solution: {
          language: "text",
          code: "التقنية: T1566 تصيد، التكتيك: الوصول الأولي.\nيناسب خصمًا إجراميًا يستهدف موظفي مالية برسائل فواتير.\nمصدر الكشف: سجلات بوابة البريد وتنفيذ المرفقات على الطرفية.\nالتخفيف: تصفية بريد، تعطيل وحدات ماكرو، تدريب إبلاغ عن التصيد.",
          explanation: {
            ar: "بطاقة بهذا الشكل تدخل خطة المحاكاة ومصفوفة التغطية مباشرة.",
            en: "A card like this enters the emulation plan and coverage matrix directly.",
          },
        },
      },
      {
        title: {
          ar: "طبقة تغطية موسعة",
          en: "An expanded coverage layer",
        },
        prompt: {
          ar: "وسّع شيفرة المختبر بخمس تقنيات واحسب نسبة ذات التنبيه.",
          en: "Expand the lab code to five techniques and compute the percentage with alerts.",
        },
        requirements: {
          ar: ["خمس تقنيات بأرقام صحيحة الصيغة", "نسبة مئوية مطبوعة"],
          en: ["Five techniques with well-formed IDs", "A printed percentage"],
        },
        hint: {
          ar: "النسبة = ذات التنبيه مقسومة على الكل.",
          en: "Percentage = with-alert divided by total.",
        },
        solution: {
          language: "python",
          code: "# نسبة تغطية تنبيه في طبقة مخططة\ntechs = [('T1566',2),('T1059',2),('T1021',0),('T1071',1),('T1041',0)]\nwith_alert = sum(1 for _,s in techs if s==2)\nprint(f'coverage={with_alert}/{len(techs)} ({with_alert/len(techs):.0%})')",
          explanation: {
            ar: "المخرجات coverage=2/5 (40%)؛ رقم يلخص فجوة الكشف قبل أي محاكاة.",
            en: "Output coverage=2/5 (40%); a number summarizing the detection gap before any emulation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ATT&CK لغة مشتركة موثقة من سلوك خصوم حقيقيين، بأرقام تقنيات ثابتة.",
      "التكتيك لماذا، والتقنية كيف، والإجراء كيف فعلتها مجموعة بعينها.",
      "صفحة التقنية تقرأ كاملة: وصف وكشف وتخفيف ومصادر بيانات.",
      "التغطية الحقيقية اختبار مرصود لا تلوين مصفوفة.",
    ],
    takeawaysEn: [
      "ATT&CK is a shared language documented from real adversary behavior, with stable technique IDs.",
      "Tactic is why, technique is how, procedure is how a specific group did it.",
      "Read a technique page fully: description, detection, mitigation, data sources.",
      "Real coverage is an observed test, not matrix coloring.",
    ],
    glossary: [
      {
        term: "Tactic",
        termAr: "التكتيك",
        definition: {
          ar: "هدف مرحلي للخصم، أي لماذا يفعل ما يفعل.",
          en: "An adversary phase goal — why they do what they do.",
        },
      },
      {
        term: "Technique",
        termAr: "التقنية",
        definition: {
          ar: "طريقة عامة لتحقيق تكتيك، برقم ثابت مثل T1566.",
          en: "A general method to achieve a tactic, with a stable ID like T1566.",
        },
      },
      {
        term: "Procedure",
        termAr: "الإجراء",
        definition: {
          ar: "تنفيذ موثق بعينه لتقنية من مجموعة محددة.",
          en: "A specific documented implementation of a technique by a named group.",
        },
      },
      {
        term: "Navigator Layer",
        termAr: "طبقة الملاح",
        definition: {
          ar: "ملف JSON يلون تقنيات المصفوفة بحالات كالتخطيط أو الكشف.",
          en: "A JSON file coloring matrix techniques by states like planned or detected.",
        },
      },
      {
        term: "Data Source",
        termAr: "مصدر البيانات",
        definition: {
          ar: "سجل أو قياس يمكن أن يظهر فيه سلوك تقنية للمدافع.",
          en: "A log or measurement where a technique's behavior can appear to defenders.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بناء طبقة ملاح ATT&CK: تقنيات مخططة وحالة كشفها المتوقعة (بيانات تخطيط)\nimport json\nlayer = {\n    "name": "lab-emulation-plan",\n    "domain": "enterprise-attack",\n    "techniques": [\n        {"techniqueID": "T1566", "score": 1, "comment": "planned, detection unknown"},\n        {"techniqueID": "T1059", "score": 2, "comment": "planned, alert exists"},\n        {"techniqueID": "T1021", "score": 0, "comment": "planned, no detection yet"},\n    ],\n}\nprint(json.dumps(layer, indent=2))\nplanned = len(layer["techniques"])\nwith_alert = sum(1 for t in layer["techniques"] if t["score"] == 2)\nprint(f"planned={planned} with_alert={with_alert}")',
    quiz: [
      {
        questionAr: "التكتيك في ATT&CK يجيب عن:",
        questionEn: "An ATT&CK tactic answers:",
        optionsAr: [
          "لماذا؟ ما الهدف المرحلي؟",
          "من المجموعة؟",
          "متى حدث؟",
          "كيف بالضبط؟",
        ],
        optionsEn: [
          "Why? What phase goal?",
          "Which group?",
          "When did it happen?",
          "Exactly how?",
        ],
        answer: 0,
        explanationAr: "التكتيك هدف مرحلي كالوصول الأولي؛ التقنية هي الكيف.",
        explanationEn:
          "A tactic is a phase goal like initial access; technique is the how.",
      },
      {
        questionAr: "T1566.001 مثال على:",
        questionEn: "T1566.001 is an example of:",
        optionsAr: [
          "مصدر بيانات، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تقنية فرعية",
          "تكتيك، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "مصفوفة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "A data source, in all cases without any exception or later verification",
          "A sub-technique",
          "A tactic, whatever the context, scope, or potential risk level to the organization",
          "A matrix, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 1,
        explanationAr:
          "الرقم بعد النقطة تقنية فرعية أدق من التقنية الأم T1566.",
        explanationEn:
          "The number after the dot is a sub-technique finer than parent T1566.",
      },
      {
        questionAr: "تغطية كشف حقيقية تعني:",
        questionEn: "Real detection coverage means:",
        optionsAr: [
          "تقنية ملونة على المصفوفة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "تقنية مشهورة في الأخبار، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تقنية اختُبرت ورُصد تنبيهها",
          "تقنية في خطة العام القادم، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "A technique colored on the matrix, with no need for documentation, review, measurement, or follow-up at all",
          "A technique famous in the news, in all cases without any exception or later verification",
          "A technique tested with its alert observed",
          "A technique in next year's plan, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr:
          "الاختبار الآمن والتنبيه المرصود وتاريخ التحقق هي الدليل.",
        explanationEn:
          "Safe testing, an observed alert, and a verification date are the evidence.",
      },
      {
        questionAr: "أين تجد مصادر بيانات كشف تقنية؟",
        questionEn: "Where do you find a technique's detection data sources?",
        optionsAr: [
          "في عقد الاشتباك فقط، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "في عنوان التقرير، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "في شعار المنظمة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "في صفحة التقنية نفسها",
        ],
        optionsEn: [
          "Only in the engagement contract, whatever the context, scope, or potential risk level to the organization",
          "In the report title, with no need for documentation, review, measurement, or follow-up at all",
          "In the organization's logo, in all cases without any exception or later verification",
          "On the technique page itself",
        ],
        answer: 3,
        explanationAr: "صفحة كل تقنية توثق الكشف ومصادر بياناته والتخفيف.",
        explanationEn:
          "Each technique page documents detection, its data sources, and mitigation.",
      },
    ],
  },
  {
    slug: "kill-chain-vs-attack",
    titleAr:
      "سلسلة القتل مقابل ATT&CK (Kill Chain vs ATT&CK): نموذجان لرحلة الخصم",
    titleEn: "Kill Chain vs ATT&CK: Two Models of the Adversary Journey",
    summaryAr:
      "سلسلة القتل السيبرانية (Cyber Kill Chain) من Lockheed Martin تصف هجومًا في سبع مراحل خطية، وATT&CK يصف سلوكًا بتكتيكات وتقنيات مرنة. متى يصلح كل نموذج، وكيف تجمع بينهما في خطة محاكاة دون خلط؟",
    summaryEn:
      "Lockheed Martin's Cyber Kill Chain describes an attack in seven linear phases, while ATT&CK describes behavior with flexible tactics and techniques. When does each model fit, and how do you combine them in an emulation plan without confusion?",
    duration: "75 دقيقة",
    source:
      "https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "سرد مراحل سلسلة القتل السبع وهدف كل مرحلة دفاعيًا.",
      "مقارنة السلسلة الخطية بمصفوفة ATT&CK المرنة من حيث الغرض والحدود.",
      "اختيار النموذج المناسب لسرد تنفيذي أو تخطيط تقني أو قياس تغطية.",
      "رسم سلسلة محاكاة تجمع سردًا مرحليًا وتقنيات مرقمة.",
      "تمثيل مراحل وتقنيات برمجيًا والتحقق من اكتمال السلسلة.",
    ],
    objectivesEn: [
      "List the seven kill-chain phases and each phase's defensive purpose.",
      "Compare the linear chain with the flexible ATT&CK matrix in purpose and limits.",
      "Choose the right model for executive narrative, technical planning, or coverage measurement.",
      "Draw an emulation chain combining phase narrative with numbered techniques.",
      "Represent phases and techniques in code and verify chain completeness.",
    ],
    explanationAr: [
      "سلسلة القتل السيبرانية (Cyber Kill Chain) نموذج نشرته Lockheed Martin عام 2011 مستعيرًا مفهومًا عسكريًا: هجوم ناجح يمر بمراحل متتابعة، وقطع أي مرحلة يوقف الهجوم. المراحل السبع: الاستطلاع (Reconnaissance) جمع معلومات عن الهدف، التسليح (Weaponization) تجهيز وسيلة الهجوم، التسليم (Delivery) إيصالها كرسالة، الاستغلال (Exploitation) تشغيلها على ثغرة أو فعل مستخدم، التثبيت (Installation) ترسيخ وجود، القيادة والتحكم (Command and Control - C2) قناة تواصل مع الخصم، والأفعال على الهدف (Actions on Objectives) كسرقة بيانات أو تعطيل. قوتها سرد بسيط يفهمه مدير غير تقني ويرى فيه فرص إيقاف مبكرة.",
      "حدود السلسلة أنها خطية وتركز على اختراق من الخارج ببرمجية ضارة؛ خصم حديث قد يدخل بحساب مسروق شرعي بلا تسليح ولا استغلال، ويتحرك جانبيًا ويستمر بطرق لا ترتبها المراحل السبع بدقة. هنا يتفوق ATT&CK: تكتيكاته ليست خطوات إلزامية بترتيب واحد، وتقنياته موثقة من الواقع وتشمل سلوكًا داخل الشبكة بعد الدخول كالاستمرارية والحركة الجانبية وجمع البيانات وتسريبها (Exfiltration). ATT&CK أدق للتخطيط والكشف والقياس، وأثقل على قارئ تنفيذي أول مرة.",
      "الممارسة الناضجة تجمعهما بوعي: احكِ القصة للإدارة بلغة مراحل بسيطة — كيف دخل الخصم المحاكى، كيف ثبت، كيف تحرك، ما هدفه، وأين كان يمكن إيقافه — وخطط وقس تقنيًا بتقنيات ATT&CK مرقمة لكل خطوة. لا تخلط المصطلحات عشوائيًا في وثيقة واحدة دون تعريف؛ عرّف نموذجك في أول التقرير والتزم به. النماذج عدسات لا حقائق: كل عدسة تبرز شيئًا وتخفي آخر، والمحترف يعرف ماذا تخفي عدسته.",
    ],
    explanationEn: [
      "The Cyber Kill Chain, published by Lockheed Martin in 2011 borrowing a military concept, models a successful attack as sequential phases; breaking any phase stops the attack. The seven phases: Reconnaissance (gathering target information), Weaponization (preparing the attack means), Delivery (transmitting it, e.g. by message), Exploitation (triggering it via a flaw or user action), Installation (establishing presence), Command and Control (C2, a channel to the adversary), and Actions on Objectives (such as data theft or disruption). Its strength is a simple narrative a non-technical manager understands, showing early stopping opportunities.",
      "The chain's limits: it is linear and centers on external intrusion with malware; a modern adversary may enter with a stolen legitimate account — no weaponization or exploitation — then move laterally and persist in ways the seven phases do not order precisely. Here ATT&CK excels: its tactics are not mandatory steps in one order, and its documented techniques cover in-network behavior after entry such as persistence, lateral movement, collection, and exfiltration. ATT&CK is more precise for planning, detection, and measurement, and heavier for a first-time executive reader.",
      "Mature practice combines both consciously: tell management the story in simple phase language — how the emulated adversary entered, persisted, moved, what the objective was, and where it could have been stopped — and plan and measure technically with numbered ATT&CK techniques per step. Do not mix terms randomly in one document without definition; define your model at the report's start and stick to it. Models are lenses, not truths: each highlights something and hides another, and a professional knows what their lens hides.",
    ],
    sections: [
      {
        title: {
          ar: "أين تقطع السلسلة دفاعيًا؟",
          en: "Where do you break the chain defensively?",
        },
        paragraphs: {
          ar: [
            "كل مرحلة فرصة دفاع: الاستطلاع يُصعَّب بتقليل المعلومات العلنية، التسليم بتصفية البريد والويب، الاستغلال بالتحديث وتقليل الصلاحيات، التثبيت بمراقبة الطرفيات (Endpoint Detection and Response - EDR)، القيادة والتحكم بمراقبة خروج الشبكة وDNS، والأفعال على الهدف بتجزئة الشبكة (Network Segmentation) ونسخ احتياطي معزول. الإيقاف المبكر أرخص دائمًا من احتواء متأخر بعد تسريب.",
            "لكن لا تبنِ دفاعك على افتراض خطية الخصم؛ إن دخل بحساب شرعي تخطى مراحل كاملة. لذلك تقيس المحاكاة الحديثة الكشف في كل تكتيك ATT&CK محتمل لملف خصمك، لا مرحلة دخول واحدة.",
          ],
          en: [
            "Each phase is a defensive opportunity: reconnaissance is hindered by reducing public information, delivery by mail and web filtering, exploitation by patching and least privilege, installation by endpoint detection and response (EDR), command and control by egress and DNS monitoring, actions on objectives by network segmentation and isolated backups. Early stopping is always cheaper than late containment after exfiltration.",
            "But do not build defense assuming a linear adversary; entering with a legitimate account skips whole phases. Modern emulation therefore measures detection across every plausible ATT&CK tactic for your profile, not one entry phase.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "جمع النموذجين في خطة واحدة",
          en: "Combining both models in one plan",
        },
        paragraphs: {
          ar: [
            "خطة عملية: عنوان قصصي مرحلي لكل خطوة محاكاة — «الدخول، التثبيت، التحرك، الهدف» — وتحته تقنيات ATT&CK مرقمة ومصدر بيانات كشفها المتوقع. في التقرير التنفيذي تظهر المراحل والأثر، وفي الملحق التقني تظهر الأرقام والأدلة. هكذا يقرأ كل جمهور ما يحتاجه دون أن تتغير الحقيقة بين النسختين.",
            "اتفق مع العميل قبل الاشتباك على النموذج ولغة التقرير؛ مفاجأة الإدارة بمصفوفة من مئتي تقنية بلا سرد، أو إخفاء التفاصيل التقنية عن المدافعين بسرد قصصي فقط، كلاهما فشل تواصل لا فشل تقنية.",
          ],
          en: [
            "A practical plan: a phase-story heading per emulation step — 'entry, persistence, movement, objective' — with numbered ATT&CK techniques and expected detection data sources beneath. The executive report shows phases and impact; the technical appendix shows IDs and evidence. Each audience reads what it needs without truth changing between versions.",
            "Agree with the client before the engagement on model and report language; surprising management with a two-hundred-technique matrix without narrative, or hiding technical detail from defenders behind story only, are both communication failures, not technical ones.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: سلسلة محاكاة بمراحل وتقنيات والتحقق من اكتمالها",
          en: "Safe hands-on lab: an emulation chain with phases and techniques, verified complete",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سلسلة محاكاة تخطيطية: مرحلة قصصية + تقنية ATT&CK مرقمة لكل خطوة\nchain = [\n    ("entry", "T1566"),        # دخول: تصيد (مفهوم تخطيطي في مختبر)\n    ("execution", "T1059"),    # تنفيذ: مفسر أوامر\n    ("persistence", "T1547"),  # استمرارية: تشغيل تلقائي\n    ("movement", "T1021"),     # حركة جانبية: خدمات عن بعد\n    ("objective", "T1041"),    # هدف: تسريب عبر قناة التحكم (وهمي)\n]\nfor i, (phase, technique) in enumerate(chain, 1):\n    print(f"step {i}: {phase} -> {technique}")\nids = [t for _, t in chain]\nprint("steps=", len(chain), "unique_techniques=", len(set(ids)))\nprint("chain_complete=", chain[0][0] == "entry" and chain[-1][0] == "objective")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سلسلة تخطيطية من خمس خطوات، كل خطوة مرحلة قصصية وتقنية مرقمة. (2-3) طباعة مرقمة من واحد. (4) استخراج أرقام التقنيات. (5) عدد الخطوات والتقنيات الفريدة. (6) تحقق أن السلسلة تبدأ بدخول وتنتهي بهدف. هذه خطة على الورق داخل مختبرك؛ التنفيذ الفعلي لأي تقنية لا يكون إلا في مختبر معزول أو نطاق مصرح وبأدوات محاكاة آمنة كما في دروس لاحقة.",
            en: "Line by line: (1) a five-step planning chain, each step a story phase and numbered technique. (2-3) numbered printing from one. (4) extract technique IDs. (5) step and unique-technique counts. (6) verify the chain starts with entry and ends with objective. This is a paper plan in your lab; actually executing any technique belongs only in an isolated lab or authorized scope with safe emulation tools, as later lessons cover.",
          },
          expectedOutput:
            "step 1: entry -> T1566\nstep 2: execution -> T1059\nstep 3: persistence -> T1547\nstep 4: movement -> T1021\nstep 5: objective -> T1041\nsteps= 5 unique_techniques= 5\nchain_complete= True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي نموذج لأي غرض؟",
          en: "Decision table: which model for which purpose?",
        },
        headers: {
          ar: ["الغرض", "النموذج الأنسب", "لماذا"],
          en: ["Purpose", "Best-fit model", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "سرد تنفيذي أول مرة",
              "سلسلة القتل",
              "سبع مراحل بسيطة وفرص إيقاف واضحة",
            ],
            cellsEn: [
              "First executive narrative",
              "Kill chain",
              "Seven simple phases, clear stopping points",
            ],
          },
          {
            cellsAr: [
              "تخطيط محاكاة تقني",
              "ATT&CK",
              "تقنيات موثقة مرقمة تناسب ملف خصم",
            ],
            cellsEn: [
              "Technical emulation planning",
              "ATT&CK",
              "Documented numbered techniques fitting a profile",
            ],
          },
          {
            cellsAr: [
              "قياس تغطية كشف",
              "ATT&CK",
              "مصادر بيانات وكشف لكل تقنية",
            ],
            cellsEn: [
              "Measuring detection coverage",
              "ATT&CK",
              "Data sources and detection per technique",
            ],
          },
          {
            cellsAr: [
              "تدريب موظفين عام",
              "سلسلة القتل مبسطة",
              "قصة دخول وتسليم يفهمها غير التقني",
            ],
            cellsEn: [
              "General staff training",
              "Simplified kill chain",
              "An entry-and-delivery story non-technical staff grasp",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراض أن كل هجوم خطي",
          en: "Assuming every attack is linear",
        },
        body: {
          ar: "حساب مسروق شرعي يتخطى التسليح والاستغلال. خطط وقس عبر تكتيكات ATT&CK المحتملة لملف خصمك لا مرحلة واحدة.",
          en: "A stolen legitimate account skips weaponization and exploitation. Plan and measure across plausible ATT&CK tactics for your profile, not one phase.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خلط مصطلحات النموذجين بلا تعريف",
          en: "Mixing both models' terms undefined",
        },
        body: {
          ar: "تقرير يبدل بين مرحلة وتكتيك عشوائيًا يربك القارئ والقياس. عرّف نموذجك أولًا والتزم به، واربط السرد بالأرقام صراحة.",
          en: "A report randomly swapping phase and tactic confuses reader and measurement. Define your model first, stick to it, and link narrative to IDs explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ارسم سلسلتين وقارن",
          en: "Draw two chains and compare",
        },
        prompt: {
          ar: "لخصم إجرامي يبتز شركة لوجستيات، اكتب سلسلة قتل من سبع مراحل بجملة لكل مرحلة، ثم قابل كل مرحلة بتكتيك ATT&CK.",
          en: "For a criminal adversary extorting a logistics firm, write a seven-phase kill chain, one sentence per phase, then map each phase to an ATT&CK tactic.",
        },
        requirements: {
          ar: ["سبع مراحل مرتبة", "مقابلة تكتيك لكل مرحلة"],
          en: ["Seven ordered phases", "A tactic mapping per phase"],
        },
        hint: {
          ar: "الدخول يقابل الوصول الأولي، والتثبيت يقابل الاستمرارية.",
          en: "Entry maps to Initial Access; installation maps to Persistence.",
        },
        solution: {
          language: "text",
          code: "استطلاع (Reconnaissance) ← استطلاع ATT&CK\nتسليح/تسليم ← الوصول الأولي T1566\nاستغلال ← التنفيذ T1059\nتثبيت ← الاستمرارية T1547\nقيادة وتحكم ← C2 ‏T1071\nأفعال على الهدف ← الأثر T1486 (تشفير للابتزاز، مفهوميًا)",
          explanation: {
            ar: "المقابلة تقريبية لا تطابقًا كاملًا؛ إدراك ذلك جزء من فهم حدود النماذج.",
            en: "The mapping is approximate, not exact; recognizing that is part of understanding model limits.",
          },
        },
      },
      {
        title: {
          ar: "تحقق من سلسلة ناقصة",
          en: "Verify an incomplete chain",
        },
        prompt: {
          ar: "عدّل شيفرة المختبر لتكشف غياب خطوة الهدف وتطبع تحذيرًا.",
          en: "Modify the lab code to detect a missing objective step and print a warning.",
        },
        requirements: {
          ar: ["تحذير عند غياب الهدف", "لا تحذير عند الاكتمال"],
          en: ["Warning when objective missing", "No warning when complete"],
        },
        hint: {
          ar: "افحص آخر عنصر في القائمة.",
          en: "Check the list's last element.",
        },
        solution: {
          language: "python",
          code: "# كشف سلسلة بلا هدف\nchain = [('entry','T1566'),('movement','T1021')]\nif not chain or chain[-1][0] != 'objective':\n    print('WARNING: chain has no objective step')\nelse:\n    print('chain complete')",
          explanation: {
            ar: "المخرجات تحذير؛ سلسلة بلا هدف لا تقيس أثرًا على العمل.",
            en: "Output is the warning; a chain without an objective measures no business impact.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة القتل سبع مراحل خطية: سرد بسيط وفرص إيقاف مبكرة.",
      "ATT&CK تكتيكات وتقنيات موثقة مرنة: تخطيط وكشف وقياس أدق.",
      "اجمعهما بوعي: قصة مرحلية للإدارة وأرقام تقنية للمدافعين.",
      "النماذج عدسات؛ اعرف ما تخفيه عدستك.",
    ],
    takeawaysEn: [
      "The kill chain is seven linear phases: simple narrative, early stopping points.",
      "ATT&CK is flexible documented tactics and techniques: more precise planning, detection, measurement.",
      "Combine consciously: phase story for management, technique IDs for defenders.",
      "Models are lenses; know what yours hides.",
    ],
    glossary: [
      {
        term: "Cyber Kill Chain",
        termAr: "سلسلة القتل السيبرانية",
        definition: {
          ar: "نموذج سبع مراحل خطية لهجوم، قطع أي منها يوقفه.",
          en: "A seven-phase linear attack model; breaking any phase stops it.",
        },
      },
      {
        term: "Command and Control (C2)",
        termAr: "القيادة والتحكم",
        definition: {
          ar: "قناة تواصل الخصم مع وجوده داخل بيئة الهدف.",
          en: "The adversary's communication channel with their presence in the target environment.",
        },
      },
      {
        term: "Exfiltration",
        termAr: "تسريب البيانات",
        definition: {
          ar: "إخراج بيانات من بيئة الهدف إلى الخصم.",
          en: "Moving data out of the target environment to the adversary.",
        },
      },
      {
        term: "Network Segmentation",
        termAr: "تجزئة الشبكة",
        definition: {
          ar: "تقسيم الشبكة لأجزاء معزولة تحد انتشار الخصم وأثره.",
          en: "Dividing a network into isolated segments limiting adversary spread and impact.",
        },
      },
      {
        term: "EDR",
        termAr: "كشف الطرفيات والاستجابة",
        definition: {
          ar: "أداة تراقب سلوك الأجهزة الطرفية وتكشف نشاطًا ضارًا وتستجيب.",
          en: "A tool monitoring endpoint behavior to detect and respond to malicious activity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# سلسلة محاكاة تخطيطية: مرحلة قصصية + تقنية ATT&CK مرقمة لكل خطوة\nchain = [\n    ("entry", "T1566"),        # دخول: تصيد (مفهوم تخطيطي في مختبر)\n    ("execution", "T1059"),    # تنفيذ: مفسر أوامر\n    ("persistence", "T1547"),  # استمرارية: تشغيل تلقائي\n    ("movement", "T1021"),     # حركة جانبية: خدمات عن بعد\n    ("objective", "T1041"),    # هدف: تسريب عبر قناة التحكم (وهمي)\n]\nfor i, (phase, technique) in enumerate(chain, 1):\n    print(f"step {i}: {phase} -> {technique}")\nids = [t for _, t in chain]\nprint("steps=", len(chain), "unique_techniques=", len(set(ids)))\nprint("chain_complete=", chain[0][0] == "entry" and chain[-1][0] == "objective")',
    quiz: [
      {
        questionAr: "كم مرحلة في سلسلة القتل؟",
        questionEn: "How many phases in the kill chain?",
        optionsAr: ["سبع", "أربع عشرة", "خمس", "عشر"],
        optionsEn: ["Seven", "Fourteen", "Five", "Ten"],
        answer: 0,
        explanationAr:
          "سبع: استطلاع، تسليح، تسليم، استغلال، تثبيت، قيادة وتحكم، أفعال على الهدف.",
        explanationEn:
          "Seven: reconnaissance, weaponization, delivery, exploitation, installation, C2, actions on objectives.",
      },
      {
        questionAr: "أي نموذج أدق لقياس تغطية الكشف؟",
        questionEn:
          "Which model is more precise for measuring detection coverage?",
        optionsAr: ["سلسلة القتل", "ATT&CK", "شعار الشركة", "خريطة المبنى"],
        optionsEn: ["Kill chain", "ATT&CK", "Company logo", "Building map"],
        answer: 1,
        explanationAr: "ATT&CK يربط كل تقنية بمصادر بيانات وكشف قابل للاختبار.",
        explanationEn:
          "ATT&CK ties each technique to data sources and testable detection.",
      },
      {
        questionAr: "حساب مسروق شرعي يتخطى غالبًا:",
        questionEn: "A stolen legitimate account often skips:",
        optionsAr: [
          "الحركة داخل الشبكة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "أثر العمل، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "التسليح والاستغلال",
          "الهدف النهائي، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "In-network movement, in all cases without any exception or later verification",
          "Business impact, whatever the context, scope, or potential risk level to the organization",
          "Weaponization and exploitation",
          "The final objective, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 2,
        explanationAr:
          "الدخول الشرعي الظاهر يبطل افتراض الخطية الكاملة للسلسلة.",
        explanationEn:
          "Apparently legitimate entry breaks the chain's full linearity assumption.",
      },
      {
        questionAr: "أفضل جمع بين النموذجين:",
        questionEn: "The best combination of both models:",
        optionsAr: [
          "مصفوفة بلا سرد لأي جمهور، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "خلط المصطلحات عشوائيًا، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "إخفاء التفاصيل عن الجميع، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "قصة مرحلية وأرقام تقنية مرتبطة",
        ],
        optionsEn: [
          "Matrix without narrative for any audience, with no need for documentation, review, measurement, or follow-up at all",
          "Randomly mixing terms, regardless of data source, detection state, or current response time",
          "Hiding detail from everyone, whatever the context, scope, or potential risk level to the organization",
          "Phase story linked to technique IDs",
        ],
        answer: 3,
        explanationAr: "كل جمهور يقرأ ما يحتاجه والحقيقة واحدة مرتبطة صراحة.",
        explanationEn:
          "Each audience reads what it needs; the truth is one, explicitly linked.",
      },
    ],
  },
];
