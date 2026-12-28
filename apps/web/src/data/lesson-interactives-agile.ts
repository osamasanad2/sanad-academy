import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for the Agile and Software Project Management course, one per lesson. */
export const agileInteractives: Record<string, LessonInteractive> = {
  "agile/agile-mindset-manifesto-values": {
    title: {
      ar: "محاكاة عقلية Agile وقيم البيان (Agile Mindset and Manifesto Values Simulation)",
      en: "Agile Mindset and Manifesto Values simulation",
    },
    intro: {
      ar: "استكشف عناصر عقلية Agile وقيم البيان بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of agile mindset and manifesto values by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "uncertainty",
        label: {
          ar: "عدم اليقين (Uncertainty)",
          en: "Uncertainty",
        },
        role: {
          ar: "unknown checkout behavior",
          en: "unknown checkout behavior",
        },
        detail: {
          ar: "عندما لا نعرف ما يحتاجه المستخدم أو كيف نبنيه، تصبح الخطة المفصلة افتراضًا يحتاج اختبارًا سريعًا لا وعدًا مقدسًا.",
          en: "When we do not know what users need or how to build it, a detailed plan is an assumption needing a fast test, not a sacred promise.",
        },
        examples: ["Uncertainty", "unknown checkout behavior"],
        hue: 265,
      },
      {
        id: "incremental-delivery",
        label: {
          ar: "التسليم التزايدي (Incremental Delivery)",
          en: "Incremental Delivery",
        },
        role: {
          ar: "login -> browse -> pay",
          en: "login -> browse -> pay",
        },
        detail: {
          ar: "نبني شريحة صالحة للاستخدام ثم نضيف إليها، فيحصل المستخدم على قيمة مبكرة ونحصل على تغذية راجعة حقيقية.",
          en: "We build a usable slice and add to it, so users get early value and we get real feedback.",
        },
        examples: ["Incremental Delivery", "login -> browse -> pay"],
        hue: 205,
      },
      {
        id: "iterative-development",
        label: {
          ar: "التطوير التكراري (Iterative Development)",
          en: "Iterative Development",
        },
        role: {
          ar: "prototype v1 -> v2",
          en: "prototype v1 -> v2",
        },
        detail: {
          ar: "نعيد زيارة الحل نفسه في دورات قصيرة لتحسين الفهم والجودة بناء على ما تعلمناه من النسخة السابقة.",
          en: "We revisit the same solution in short cycles to improve understanding and quality from what the previous version taught us.",
        },
        examples: ["Iterative Development", "prototype v1 -> v2"],
        hue: 160,
      },
      {
        id: "individuals-and-interactions",
        label: {
          ar: "الأفراد والتفاعلات (Individuals and Interactions)",
          en: "Individuals and Interactions",
        },
        role: {
          ar: "15-minute decision call",
          en: "15-minute decision call",
        },
        detail: {
          ar: "العمليات والأدوات تخدم التعاون ولا تستبدله؛ محادثة قصيرة مع صاحب القرار قد تختصر وثائق متضاربة.",
          en: "Processes and tools serve collaboration rather than replace it; a short conversation with the decision-maker can cut through conflicting documents.",
        },
        examples: ["Individuals and Interactions", "15-minute decision call"],
        hue: 35,
      },
      {
        id: "working-software",
        label: {
          ar: "برمجية عاملة (Working Software)",
          en: "Working Software",
        },
        role: {
          ar: "deployed staging increment",
          en: "deployed staging increment",
        },
        detail: {
          ar: "البرمجية القابلة للتجربة دليل أقوى من نسبة إنجاز أو عرض تقديمي، لأنها تكشف التكامل والأداء وتجربة الاستخدام.",
          en: "Software that can be tried is stronger evidence than percent-complete or slides because it exposes integration, performance, and user experience.",
        },
        examples: ["Working Software", "deployed staging increment"],
        hue: 10,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · افتراض (Assumption)",
          en: "1 · Assumption",
        },
        body: {
          ar: "نصوغ ما نعتقده عن المستخدم والمشكلة.",
          en: "State what we believe about user and problem.",
        },
        nodeIndex: 0,
        payload: "hypothesis",
      },
      {
        title: {
          ar: "2 · شريحة (Slice)",
          en: "2 · Slice",
        },
        body: {
          ar: "نبني أصغر زيادة قابلة للاستخدام.",
          en: "Build the smallest usable increment.",
        },
        nodeIndex: 1,
        payload: "increment",
      },
      {
        title: {
          ar: "3 · دليل (Evidence)",
          en: "3 · Evidence",
        },
        body: {
          ar: "نلاحظ سلوكًا حقيقيًا لا آراء فقط.",
          en: "Observe real behavior, not opinions only.",
        },
        nodeIndex: 4,
        payload: "feedback",
      },
      {
        title: {
          ar: "4 · تكيّف (Adapt)",
          en: "4 · Adapt",
        },
        body: {
          ar: "نغيّر الأولوية أو الحل بناء على الدليل.",
          en: "Change priority or solution from evidence.",
        },
        nodeIndex: 5,
        payload: "new plan",
      },
    ],
  },
  "agile/product-vision-outcomes-roadmap": {
    title: {
      ar: "محاكاة رؤية المنتج والنتائج وخارطة الطريق (Product Vision, Outcomes, and Roadmap Simulation)",
      en: "Product Vision, Outcomes, and Roadmap simulation",
    },
    intro: {
      ar: "استكشف عناصر رؤية المنتج والنتائج وخارطة الطريق بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of product vision, outcomes, and roadmap by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "stack",
    nodes: [
      {
        id: "product-vision",
        label: {
          ar: "رؤية المنتج (Product Vision)",
          en: "Product Vision",
        },
        role: {
          ar: "care without waiting rooms",
          en: "care without waiting rooms",
        },
        detail: {
          ar: "صورة مستقبلية واضحة لمن نخدم وما التغيير الذي نصنعه، تلهم القرارات ولا تعد بميزات محددة.",
          en: "A clear future picture of whom we serve and what change we create; it inspires decisions without promising specific features.",
        },
        examples: ["Product Vision", "care without waiting rooms"],
        hue: 205,
      },
      {
        id: "outputs",
        label: {
          ar: "المخرجات (Outputs)",
          en: "Outputs",
        },
        role: {
          ar: "reminder feature shipped",
          en: "reminder feature shipped",
        },
        detail: {
          ar: "الميزات والتقارير والإصدارات التي ننتجها؛ ضرورية لكنها لا تثبت أن حياة المستخدم تحسنت.",
          en: "Features, reports, and releases we produce; necessary, but they do not prove users lives improved.",
        },
        examples: ["Outputs", "reminder feature shipped"],
        hue: 160,
      },
      {
        id: "outcomes",
        label: {
          ar: "النتائج (Outcomes)",
          en: "Outcomes",
        },
        role: {
          ar: "no-show rate -20%",
          en: "no-show rate -20%",
        },
        detail: {
          ar: "تغيّر قابل للقياس في سلوك المستخدم أو العمل، مثل إكمال الحجز أو تقليل زمن الانتظار.",
          en: "A measurable change in user or business behavior, such as completed bookings or reduced waiting time.",
        },
        examples: ["Outcomes", "no-show rate -20%"],
        hue: 35,
      },
      {
        id: "objectives-and-key-results",
        label: {
          ar: "الأهداف والنتائج الرئيسة (Objectives and Key Results)",
          en: "Objectives and Key Results",
        },
        role: {
          ar: "OKR: activate clinics",
          en: "OKR: activate clinics",
        },
        detail: {
          ar: "هدف نوعي ملهم تقيسه نتائج رئيسة كمية قليلة، مع مراجعة دورية لا ربط عقابي بالأداء الفردي.",
          en: "An inspiring qualitative objective measured by a few quantitative key results, reviewed periodically and not tied punitively to individual performance.",
        },
        examples: ["Objectives and Key Results", "OKR: activate clinics"],
        hue: 10,
      },
      {
        id: "now-next-later-roadmap",
        label: {
          ar: "خارطة الآن التالي لاحقًا (Now Next Later Roadmap)",
          en: "Now Next Later Roadmap",
        },
        role: {
          ar: "Now/Next/Later",
          en: "Now/Next/Later",
        },
        detail: {
          ar: "ترتيب بحسب القرب والثقة: الآن مفصل، التالي اتجاهي، لاحقًا استكشافي، دون تواريخ وهمية بعيدة.",
          en: "Ordering by proximity and confidence: Now detailed, Next directional, Later exploratory, without fake far-off dates.",
        },
        examples: ["Now Next Later Roadmap", "Now/Next/Later"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رؤية (Vision)",
          en: "1 · Vision",
        },
        body: {
          ar: "نحدد المستخدم والتغيير المستقبلي.",
          en: "Define user and future change.",
        },
        nodeIndex: 0,
        payload: "vision",
      },
      {
        title: {
          ar: "2 · نتيجة (Outcome)",
          en: "2 · Outcome",
        },
        body: {
          ar: "نختار سلوكًا قابلًا للقياس.",
          en: "Choose measurable behavior.",
        },
        nodeIndex: 2,
        payload: "outcome",
      },
      {
        title: {
          ar: "3 · افتراض (Assumption)",
          en: "3 · Assumption",
        },
        body: {
          ar: "نكشف ما يجب أن يصح لتنجح الخطة.",
          en: "Surface what must be true.",
        },
        nodeIndex: 5,
        payload: "assumption",
      },
      {
        title: {
          ar: "4 · خارطة (Roadmap)",
          en: "4 · Roadmap",
        },
        body: {
          ar: "نرتب الآن والتالي ولاحقًا بالثقة.",
          en: "Order Now, Next, Later by confidence.",
        },
        nodeIndex: 4,
        payload: "roadmap",
      },
    ],
  },
  "agile/product-discovery-user-research": {
    title: {
      ar: "محاكاة اكتشاف المنتج وبحث المستخدم (Product Discovery and User Research Simulation)",
      en: "Product Discovery and User Research simulation",
    },
    intro: {
      ar: "استكشف عناصر اكتشاف المنتج وبحث المستخدم بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of product discovery and user research by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "tree",
    nodes: [
      {
        id: "product-discovery",
        label: {
          ar: "اكتشاف المنتج (Product Discovery)",
          en: "Product Discovery",
        },
        role: {
          ar: "weekly discovery",
          en: "weekly discovery",
        },
        detail: {
          ar: "عمل مستمر لفهم المشكلة واختبار الحلول قبل الالتزام ببناء مكلف، لا مرحلة تنتهي قبل التطوير.",
          en: "Continuous work to understand the problem and test solutions before committing to expensive building, not a phase ending before development.",
        },
        examples: ["Product Discovery", "weekly discovery"],
        hue: 160,
      },
      {
        id: "jobs-to-be-done",
        label: {
          ar: "المهمة المراد إنجازها (Jobs to Be Done)",
          en: "Jobs to Be Done",
        },
        role: {
          ar: "book care after work",
          en: "book care after work",
        },
        detail: {
          ar: "الناس يوظفون المنتج لتقدم في ظرف معين؛ فهم الظرف والدافع أفضل من قائمة خصائص ديموغرافية.",
          en: "People hire a product to make progress in a situation; understanding situation and motivation beats demographic lists.",
        },
        examples: ["Jobs to Be Done", "book care after work"],
        hue: 35,
      },
      {
        id: "behavioral-interview",
        label: {
          ar: "مقابلة سلوكية (Behavioral Interview)",
          en: "Behavioral Interview",
        },
        role: {
          ar: "tell me about last time",
          en: "tell me about last time",
        },
        detail: {
          ar: "نسأل عن آخر مرة حدثت المشكلة فعلًا وما فعله الشخص، لا عن رأيه في ميزة مستقبلية متخيلة.",
          en: "Ask about the last time the problem actually happened and what the person did, not opinions about an imagined future feature.",
        },
        examples: ["Behavioral Interview", "tell me about last time"],
        hue: 10,
      },
      {
        id: "opportunity-solution-tree",
        label: {
          ar: "شجرة الفرص والحلول (Opportunity Solution Tree)",
          en: "Opportunity Solution Tree",
        },
        role: {
          ar: "outcome -> opportunity -> test",
          en: "outcome -> opportunity -> test",
        },
        detail: {
          ar: "تربط النتيجة بفرص مستخدم ثم حلول ثم تجارب، فتمنع القفز من هدف إلى ميزة مفضلة.",
          en: "Links outcome to user opportunities, then solutions, then experiments, preventing a jump from goal to favorite feature.",
        },
        examples: [
          "Opportunity Solution Tree",
          "outcome -> opportunity -> test",
        ],
        hue: 300,
      },
      {
        id: "assumption-test",
        label: {
          ar: "تجربة افتراض (Assumption Test)",
          en: "Assumption Test",
        },
        role: {
          ar: "fake door with ethics",
          en: "fake door with ethics",
        },
        detail: {
          ar: "اختبار صغير مصمم لدحض أخطر افتراض بسرعة، بمعيار نجاح مكتوب قبل رؤية النتائج.",
          en: "A small test designed to falsify the riskiest assumption quickly, with success criteria written before seeing results.",
        },
        examples: ["Assumption Test", "fake door with ethics"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نتيجة (Outcome)",
          en: "1 · Outcome",
        },
        body: {
          ar: "نبدأ بالنتيجة المستهدفة.",
          en: "Start with target outcome.",
        },
        nodeIndex: 0,
        payload: "outcome",
      },
      {
        title: {
          ar: "2 · فرصة (Opportunity)",
          en: "2 · Opportunity",
        },
        body: {
          ar: "نستخرج حاجات من قصص حقيقية.",
          en: "Extract needs from real stories.",
        },
        nodeIndex: 3,
        payload: "opportunity",
      },
      {
        title: {
          ar: "3 · حل (Solution)",
          en: "3 · Solution",
        },
        body: {
          ar: "نقترح أكثر من حل.",
          en: "Propose more than one solution.",
        },
        nodeIndex: 1,
        payload: "solutions",
      },
      {
        title: {
          ar: "4 · تجربة (Experiment)",
          en: "4 · Experiment",
        },
        body: {
          ar: "نختبر أخطر افتراض بمعيار مسبق.",
          en: "Test riskiest assumption with prior criteria.",
        },
        nodeIndex: 4,
        payload: "evidence",
      },
    ],
  },
  "agile/user-stories-acceptance-criteria": {
    title: {
      ar: "محاكاة قصص المستخدم ومعايير القبول (User Stories and Acceptance Criteria Simulation)",
      en: "User Stories and Acceptance Criteria simulation",
    },
    intro: {
      ar: "استكشف عناصر قصص المستخدم ومعايير القبول بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of user stories and acceptance criteria by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "branch",
    nodes: [
      {
        id: "user-story",
        label: {
          ar: "قصة المستخدم (User Story)",
          en: "User Story",
        },
        role: {
          ar: "As a patient, I can...",
          en: "As a patient, I can...",
        },
        detail: {
          ar: "وعد بمحادثة عن قيمة لمستخدم في ظرف ما، لا مواصفة كاملة ولا مهمة تقنية معزولة.",
          en: "A promise of a conversation about value for a user in a situation, not a complete specification or isolated technical task.",
        },
        examples: ["User Story", "As a patient, I can..."],
        hue: 35,
      },
      {
        id: "invest-criteria",
        label: {
          ar: "معايير INVEST (INVEST Criteria)",
          en: "INVEST Criteria",
        },
        role: {
          ar: "INVEST check",
          en: "INVEST check",
        },
        detail: {
          ar: "القصة المستقلة والقابلة للتفاوض وذات القيمة والقابلة للتقدير والصغيرة والقابلة للاختبار أسهل في التدفق.",
          en: "Independent, negotiable, valuable, estimable, small, and testable stories flow more easily.",
        },
        examples: ["INVEST Criteria", "INVEST check"],
        hue: 10,
      },
      {
        id: "story-splitting",
        label: {
          ar: "تقسيم القصص (Story Splitting)",
          en: "Story Splitting",
        },
        role: {
          ar: "happy path first",
          en: "happy path first",
        },
        detail: {
          ar: "نقسم بحسب خطوات الرحلة أو قواعد العمل أو أنواع البيانات مع بقاء كل شريحة ذات معنى للمستخدم.",
          en: "Split by journey steps, business rules, or data types while keeping each slice meaningful to the user.",
        },
        examples: ["Story Splitting", "happy path first"],
        hue: 300,
      },
      {
        id: "acceptance-criteria",
        label: {
          ar: "معايير القبول (Acceptance Criteria)",
          en: "Acceptance Criteria",
        },
        role: {
          ar: "Given/When/Then",
          en: "Given/When/Then",
        },
        detail: {
          ar: "شروط قابلة للملاحظة تحدد نجاح القصة وحدودها وحالات الخطأ المهمة قبل بدء العمل.",
          en: "Observable conditions defining story success, boundaries, and important error cases before work starts.",
        },
        examples: ["Acceptance Criteria", "Given/When/Then"],
        hue: 265,
      },
      {
        id: "definition-of-done",
        label: {
          ar: "تعريف الإنجاز (Definition of Done)",
          en: "Definition of Done",
        },
        role: {
          ar: "reviewed + tested + deployed",
          en: "reviewed + tested + deployed",
        },
        detail: {
          ar: "معيار جودة مشترك لكل عمل: مراجعة واختبار وتوثيق ونشر ومراقبة بحسب سياق المنتج.",
          en: "A shared quality standard for all work: review, tests, documentation, release, and monitoring as context requires.",
        },
        examples: ["Definition of Done", "reviewed + tested + deployed"],
        hue: 205,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ملحمية (Epic)",
          en: "1 · Epic",
        },
        body: {
          ar: "نبدأ برحلة كبيرة ذات قيمة.",
          en: "Start with a large valuable journey.",
        },
        nodeIndex: 0,
        payload: "epic",
      },
      {
        title: {
          ar: "2 · تقسيم (Split)",
          en: "2 · Split",
        },
        body: {
          ar: "نقسم عموديًا شرائح مستخدم.",
          en: "Split vertically into user slices.",
        },
        nodeIndex: 2,
        payload: "stories",
      },
      {
        title: {
          ar: "3 · معايير (Criteria)",
          en: "3 · Criteria",
        },
        body: {
          ar: "نكتب نجاحًا وحدودًا وأخطاء.",
          en: "Write success, boundaries, errors.",
        },
        nodeIndex: 3,
        payload: "acceptance",
      },
      {
        title: {
          ar: "4 · إنجاز (Done)",
          en: "4 · Done",
        },
        body: {
          ar: "نطبق جودة ونشرًا ومراقبة.",
          en: "Apply quality, release, monitoring.",
        },
        nodeIndex: 4,
        payload: "done",
      },
    ],
  },
  "agile/backlog-refinement-prioritization": {
    title: {
      ar: "محاكاة قائمة المنتج والتنقيح والأولويات (Product Backlog, Refinement, and Prioritization Simulation)",
      en: "Product Backlog, Refinement, and Prioritization simulation",
    },
    intro: {
      ar: "استكشف عناصر قائمة المنتج والتنقيح والأولويات بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of product backlog, refinement, and prioritization by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "product-backlog",
        label: {
          ar: "قائمة المنتج (Product Backlog)",
          en: "Product Backlog",
        },
        role: {
          ar: "single ordered backlog",
          en: "single ordered backlog",
        },
        detail: {
          ar: "قائمة ناشئة مرتبة لكل ما قد يحسن المنتج، يملك ترتيبها مالك المنتج ويغذيها الفريق وأصحاب المصلحة.",
          en: "An emergent ordered list of everything that might improve the product, ordered by the Product Owner and fed by team and stakeholders.",
        },
        examples: ["Product Backlog", "single ordered backlog"],
        hue: 10,
      },
      {
        id: "backlog-refinement",
        label: {
          ar: "تنقيح القائمة (Backlog Refinement)",
          en: "Backlog Refinement",
        },
        role: {
          ar: "refine near horizon",
          en: "refine near horizon",
        },
        detail: {
          ar: "عمل مستمر لتوضيح العناصر القريبة وتقسيمها وتقديرها بقدر يكفي للقرار لا لإنتاج مواصفات بعيدة.",
          en: "Ongoing work to clarify, split, and size near items enough for decisions, not to produce distant specifications.",
        },
        examples: ["Backlog Refinement", "refine near horizon"],
        hue: 300,
      },
      {
        id: "cost-of-delay",
        label: {
          ar: "كلفة التأخير (Cost of Delay)",
          en: "Cost of Delay",
        },
        role: {
          ar: "delay costs 8k/week",
          en: "delay costs 8k/week",
        },
        detail: {
          ar: "قيمة نخسرها كل أسبوع تأجيل، وتشمل إيرادًا وثقة وفرصة سوق ومخاطر متزايدة.",
          en: "Value lost per week of delay, including revenue, trust, market opportunity, and growing risk.",
        },
        examples: ["Cost of Delay", "delay costs 8k/week"],
        hue: 265,
      },
      {
        id: "enabler-work",
        label: {
          ar: "العمل الممكّن (Enabler Work)",
          en: "Enabler Work",
        },
        role: {
          ar: "payment sandbox",
          en: "payment sandbox",
        },
        detail: {
          ar: "بنية أو بحث أو أداة لا يراها المستخدم مباشرة لكنها تفتح قيمة مستقبلية أو تخفض خطرًا.",
          en: "Architecture, research, or tooling users do not see directly but that unlocks future value or reduces risk.",
        },
        examples: ["Enabler Work", "payment sandbox"],
        hue: 205,
      },
      {
        id: "technical-debt",
        label: {
          ar: "الدين التقني (Technical Debt)",
          en: "Technical Debt",
        },
        role: {
          ar: "slow fragile module",
          en: "slow fragile module",
        },
        detail: {
          ar: "اختصارات سابقة ترفع كلفة التغيير والمخاطر؛ يدار كاستثمار بفوائد مرئية لا كشكوى عامة.",
          en: "Past shortcuts raising change cost and risk; managed as investment with visible interest, not general complaint.",
        },
        examples: ["Technical Debt", "slow fragile module"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مدخلات (Inputs)",
          en: "1 · Inputs",
        },
        body: {
          ar: "تجمع طلبات وديون وتمكينات.",
          en: "Collect requests, debt, enablers.",
        },
        nodeIndex: 0,
        payload: "backlog",
      },
      {
        title: {
          ar: "2 · تنقيح (Refine)",
          en: "2 · Refine",
        },
        body: {
          ar: "توضح القريب وتقسم الكبير.",
          en: "Clarify near items, split large ones.",
        },
        nodeIndex: 1,
        payload: "ready items",
      },
      {
        title: {
          ar: "3 · ترتيب (Order)",
          en: "3 · Order",
        },
        body: {
          ar: "توازن قيمة وخطر وتعلم.",
          en: "Balance value, risk, learning.",
        },
        nodeIndex: 2,
        payload: "ordered list",
      },
      {
        title: {
          ar: "4 · تعلم (Learn)",
          en: "4 · Learn",
        },
        body: {
          ar: "تحدث الترتيب بعد كل نتيجة.",
          en: "Update ordering after each result.",
        },
        nodeIndex: 5,
        payload: "new evidence",
      },
    ],
  },
  "agile/agile-team-roles-health": {
    title: {
      ar: "محاكاة أدوار الفريق وصحته (Agile Team Roles and Health Simulation)",
      en: "Agile Team Roles and Health simulation",
    },
    intro: {
      ar: "استكشف عناصر أدوار الفريق وصحته بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of agile team roles and health by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "stack",
    nodes: [
      {
        id: "product-owner",
        label: {
          ar: "مالك المنتج (Product Owner)",
          en: "Product Owner",
        },
        role: {
          ar: "owns product goal",
          en: "owns product goal",
        },
        detail: {
          ar: "مسؤول عن تعظيم قيمة المنتج وترتيب القائمة ووضوح الهدف، لا كاتب تذاكر ولا وسيط طلبات.",
          en: "Accountable for maximizing product value, backlog ordering, and goal clarity, not a ticket writer or request relay.",
        },
        examples: ["Product Owner", "owns product goal"],
        hue: 300,
      },
      {
        id: "scrum-master",
        label: {
          ar: "Scrum Master (Scrum Master)",
          en: "Scrum Master",
        },
        role: {
          ar: "removes impediments",
          en: "removes impediments",
        },
        detail: {
          ar: "قائد خادم يساعد الفريق والمنظمة على فهم Scrum وإزالة العوائق وتحسين الفعالية، لا مدير مهام.",
          en: "A servant leader helping team and organization understand Scrum, remove impediments, and improve effectiveness, not a task manager.",
        },
        examples: ["Scrum Master", "removes impediments"],
        hue: 265,
      },
      {
        id: "developers",
        label: {
          ar: "المطورون (Developers)",
          en: "Developers",
        },
        role: {
          ar: "own sprint backlog",
          en: "own sprint backlog",
        },
        detail: {
          ar: "كل من يبني الزيادة ويملك خطة السبرنت والجودة، بمهارات متنوعة لا تقسيمات جامدة.",
          en: "Everyone building the increment and owning sprint plan and quality, with varied skills rather than rigid divisions.",
        },
        examples: ["Developers", "own sprint backlog"],
        hue: 205,
      },
      {
        id: "cross-functional-team",
        label: {
          ar: "الفريق متعدد المهارات (Cross-Functional Team)",
          en: "Cross-Functional Team",
        },
        role: {
          ar: "design+code+test+data",
          en: "design+code+test+data",
        },
        detail: {
          ar: "يمتلك المهارات اللازمة لتسليم قيمة دون انتظار تسليمات خارجية لكل خطوة.",
          en: "Has skills needed to deliver value without waiting for external handoffs at every step.",
        },
        examples: ["Cross-Functional Team", "design+code+test+data"],
        hue: 160,
      },
      {
        id: "psychological-safety",
        label: {
          ar: "الأمان النفسي (Psychological Safety)",
          en: "Psychological Safety",
        },
        role: {
          ar: "safe to dissent",
          en: "safe to dissent",
        },
        detail: {
          ar: "اعتقاد مشترك أن طرح سؤال أو خطأ أو اعتراض لن يقابل بعقاب أو إحراج، وهو شرط التعلم الصادق.",
          en: "Shared belief that questions, mistakes, or dissent will not be punished or humiliated; a condition for honest learning.",
        },
        examples: ["Psychological Safety", "safe to dissent"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف (Goal)",
          en: "1 · Goal",
        },
        body: {
          ar: "مالك المنتج يوضح القيمة.",
          en: "Product Owner clarifies value.",
        },
        nodeIndex: 0,
        payload: "product goal",
      },
      {
        title: {
          ar: "2 · خطة (Plan)",
          en: "2 · Plan",
        },
        body: {
          ar: "المطورون يملكون خطة السبرنت.",
          en: "Developers own sprint plan.",
        },
        nodeIndex: 2,
        payload: "sprint backlog",
      },
      {
        title: {
          ar: "3 · عائق (Impediment)",
          en: "3 · Impediment",
        },
        body: {
          ar: "يُرفع مبكرًا بأمان.",
          en: "Raised early and safely.",
        },
        nodeIndex: 4,
        payload: "blocker",
      },
      {
        title: {
          ar: "4 · تحسين (Improve)",
          en: "4 · Improve",
        },
        body: {
          ar: "Scrum Master يساعد إزالة السبب.",
          en: "Scrum Master helps remove cause.",
        },
        nodeIndex: 1,
        payload: "better flow",
      },
    ],
  },
  "agile/scrum-framework-sprint-cycle": {
    title: {
      ar: "محاكاة إطار Scrum ودورة السبرنت (Scrum Framework and Sprint Cycle Simulation)",
      en: "Scrum Framework and Sprint Cycle simulation",
    },
    intro: {
      ar: "استكشف عناصر إطار Scrum ودورة السبرنت بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of scrum framework and sprint cycle by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "tree",
    nodes: [
      {
        id: "empiricism",
        label: {
          ar: "التجريبية (Empiricism)",
          en: "Empiricism",
        },
        role: {
          ar: "inspect and adapt",
          en: "inspect and adapt",
        },
        detail: {
          ar: "المعرفة تأتي من التجربة واتخاذ القرار بناء على الملاحظة، عبر شفافية وفحص وتكيّف.",
          en: "Knowledge comes from experience and decisions from observation, through transparency, inspection, and adaptation.",
        },
        examples: ["Empiricism", "inspect and adapt"],
        hue: 265,
      },
      {
        id: "sprint",
        label: {
          ar: "السبرنت (Sprint)",
          en: "Sprint",
        },
        role: {
          ar: "2-week sprint",
          en: "2-week sprint",
        },
        detail: {
          ar: "حاوية زمنية ثابتة شهر أو أقل تنتج زيادة قيمة وتحدّ المخاطر وتخلق إيقاع تعلم.",
          en: "A fixed timebox of a month or less producing a valuable increment, limiting risk and creating learning rhythm.",
        },
        examples: ["Sprint", "2-week sprint"],
        hue: 205,
      },
      {
        id: "product-goal",
        label: {
          ar: "هدف المنتج (Product Goal)",
          en: "Product Goal",
        },
        role: {
          ar: "clinics self-onboard",
          en: "clinics self-onboard",
        },
        detail: {
          ar: "هدف مستقبلي طويل يصف حالة المنتج المرغوبة ويوجه ترتيب القائمة وقياس التقدم.",
          en: "A long-term future objective describing desired product state, guiding backlog order and progress.",
        },
        examples: ["Product Goal", "clinics self-onboard"],
        hue: 160,
      },
      {
        id: "sprint-backlog",
        label: {
          ar: "قائمة السبرنت (Sprint Backlog)",
          en: "Sprint Backlog",
        },
        role: {
          ar: "goal + items + plan",
          en: "goal + items + plan",
        },
        detail: {
          ar: "هدف السبرنت والعناصر المختارة وخطة تسليمها، يملكها المطورون وتتحدث أثناء العمل.",
          en: "Sprint Goal, selected items, and delivery plan, owned by Developers and updated during work.",
        },
        examples: ["Sprint Backlog", "goal + items + plan"],
        hue: 35,
      },
      {
        id: "increment",
        label: {
          ar: "الزيادة (Increment)",
          en: "Increment",
        },
        role: {
          ar: "working increment",
          en: "working increment",
        },
        detail: {
          ar: "خطوة ملموسة نحو هدف المنتج تستوفي تعريف الإنجاز وقابلة للاستخدام أو الإصدار.",
          en: "A concrete step toward the Product Goal meeting Definition of Done and usable or releasable.",
        },
        examples: ["Increment", "working increment"],
        hue: 10,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف منتج (Product Goal)",
          en: "1 · Product Goal",
        },
        body: {
          ar: "اتجاه طويل واضح.",
          en: "Clear long direction.",
        },
        nodeIndex: 2,
        payload: "product goal",
      },
      {
        title: {
          ar: "2 · تخطيط (Planning)",
          en: "2 · Planning",
        },
        body: {
          ar: "هدف سبرنت وخطة.",
          en: "Sprint Goal and plan.",
        },
        nodeIndex: 5,
        payload: "sprint goal",
      },
      {
        title: {
          ar: "3 · زيادة (Increment)",
          en: "3 · Increment",
        },
        body: {
          ar: "عمل مستوفٍ للإنجاز.",
          en: "Work meeting Done.",
        },
        nodeIndex: 4,
        payload: "increment",
      },
      {
        title: {
          ar: "4 · فحص وتكيّف (Inspect and Adapt)",
          en: "4 · Inspect and Adapt",
        },
        body: {
          ar: "مراجعة وريترو يغيران التالي.",
          en: "Review and retro change what is next.",
        },
        nodeIndex: 0,
        payload: "adapt",
      },
    ],
  },
  "agile/sprint-planning-forecasting-capacity": {
    title: {
      ar: "محاكاة تخطيط السبرنت والتنبؤ والسعة (Sprint Planning, Forecasting, and Capacity Simulation)",
      en: "Sprint Planning, Forecasting, and Capacity simulation",
    },
    intro: {
      ar: "استكشف عناصر تخطيط السبرنت والتنبؤ والسعة بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of sprint planning, forecasting, and capacity by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "branch",
    nodes: [
      {
        id: "sprint-planning",
        label: {
          ar: "تخطيط السبرنت (Sprint Planning)",
          en: "Sprint Planning",
        },
        role: {
          ar: "why/what/how",
          en: "why/what/how",
        },
        detail: {
          ar: "حدث يجيب لماذا هذا السبرنت قيم، وماذا يمكن إنجازه، وكيف سيُسلّم العمل المختار.",
          en: "An event answering why this Sprint is valuable, what can be done, and how chosen work will be delivered.",
        },
        examples: ["Sprint Planning", "why/what/how"],
        hue: 205,
      },
      {
        id: "capacity",
        label: {
          ar: "السعة (Capacity)",
          en: "Capacity",
        },
        role: {
          ar: "focus factor 65%",
          en: "focus factor 65%",
        },
        detail: {
          ar: "الوقت والمهارات المتاحة فعلًا بعد الإجازات والدعم والاجتماعات والعمل غير المخطط.",
          en: "Time and skills actually available after leave, support, meetings, and unplanned work.",
        },
        examples: ["Capacity", "focus factor 65%"],
        hue: 160,
      },
      {
        id: "velocity",
        label: {
          ar: "السرعة (Velocity)",
          en: "Velocity",
        },
        role: {
          ar: "last 5 sprints",
          en: "last 5 sprints",
        },
        detail: {
          ar: "كمية عمل منجز تاريخيًا بوحدة الفريق نفسها، أداة تنبؤ داخلية لا مقارنة بين فرق.",
          en: "Historical completed work in the team own unit, an internal forecasting aid, not cross-team comparison.",
        },
        examples: ["Velocity", "last 5 sprints"],
        hue: 35,
      },
      {
        id: "probabilistic-forecast",
        label: {
          ar: "التنبؤ الاحتمالي (Probabilistic Forecast)",
          en: "Probabilistic Forecast",
        },
        role: {
          ar: "70% by June",
          en: "70% by June",
        },
        detail: {
          ar: "مدى نتائج باحتمالات بدل رقم واحد وهمي، مبني على بيانات إنجاز سابقة.",
          en: "A range of outcomes with probabilities instead of one fake number, based on past completion data.",
        },
        examples: ["Probabilistic Forecast", "70% by June"],
        hue: 10,
      },
      {
        id: "slack",
        label: {
          ar: "هامش الأمان (Slack)",
          en: "Slack",
        },
        role: {
          ar: "20% buffer",
          en: "20% buffer",
        },
        detail: {
          ar: "سعة غير مخصصة تمتص المفاجآت وتحسن التدفق والجودة، وليست كسلًا.",
          en: "Unallocated capacity absorbing surprises and improving flow and quality; it is not laziness.",
        },
        examples: ["Slack", "20% buffer"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف (Goal)",
          en: "1 · Goal",
        },
        body: {
          ar: "لماذا هذا السبرنت؟",
          en: "Why this Sprint?",
        },
        nodeIndex: 0,
        payload: "why",
      },
      {
        title: {
          ar: "2 · سعة (Capacity)",
          en: "2 · Capacity",
        },
        body: {
          ar: "من متاح فعلًا؟",
          en: "Who is really available?",
        },
        nodeIndex: 1,
        payload: "capacity",
      },
      {
        title: {
          ar: "3 · اختيار (Select)",
          en: "3 · Select",
        },
        body: {
          ar: "عناصر تخدم الهدف.",
          en: "Items serving goal.",
        },
        nodeIndex: 5,
        payload: "sprint backlog",
      },
      {
        title: {
          ar: "4 · تنبؤ (Forecast)",
          en: "4 · Forecast",
        },
        body: {
          ar: "مدى احتمالي لا وعد.",
          en: "Probabilistic range, not promise.",
        },
        nodeIndex: 3,
        payload: "forecast",
      },
    ],
  },
  "agile/daily-scrum-impediments-board": {
    title: {
      ar: "محاكاة الاجتماع اليومي والعوائق واللوحة (Daily Scrum, Impediments, and Board Simulation)",
      en: "Daily Scrum, Impediments, and Board simulation",
    },
    intro: {
      ar: "استكشف عناصر الاجتماع اليومي والعوائق واللوحة بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of daily scrum, impediments, and board by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "daily-scrum",
        label: {
          ar: "الاجتماع اليومي (Daily Scrum)",
          en: "Daily Scrum",
        },
        role: {
          ar: "15 minutes",
          en: "15 minutes",
        },
        detail: {
          ar: "حدث 15 دقيقة للمطورين لفحص التقدم نحو هدف السبرنت وتكييف خطة اليوم.",
          en: "A 15-minute Developers event to inspect progress toward Sprint Goal and adapt today plan.",
        },
        examples: ["Daily Scrum", "15 minutes"],
        hue: 160,
      },
      {
        id: "daily-focus-on-sprint-goal",
        label: {
          ar: "هدف السبرنت اليومي (Daily Focus on Sprint Goal)",
          en: "Daily Focus on Sprint Goal",
        },
        role: {
          ar: "walk the board",
          en: "walk the board",
        },
        detail: {
          ar: "النقاش حول العمل والهدف لا حول نشاط كل فرد، فيظهر التعثر مبكرًا.",
          en: "Discussion centers on work and goal, not each person activity, exposing stuck work early.",
        },
        examples: ["Daily Focus on Sprint Goal", "walk the board"],
        hue: 35,
      },
      {
        id: "impediment",
        label: {
          ar: "العائق (Impediment)",
          en: "Impediment",
        },
        role: {
          ar: "waiting approval",
          en: "waiting approval",
        },
        detail: {
          ar: "أي شيء يبطئ الفريق ولا يستطيع إزالته وحده بسرعة، يحتاج مالكًا وتصعيدًا واضحًا.",
          en: "Anything slowing the team it cannot quickly remove alone, needing an owner and clear escalation.",
        },
        examples: ["Impediment", "waiting approval"],
        hue: 10,
      },
      {
        id: "work-board",
        label: {
          ar: "لوحة العمل (Work Board)",
          en: "Work Board",
        },
        role: {
          ar: "blocked column",
          en: "blocked column",
        },
        detail: {
          ar: "تصور مرئي لحالة العمل والانتظار والتعثر، قيمته في صدقه وتحديثه لا جماله.",
          en: "Visual representation of work state, waiting, and blockage; value lies in truth and freshness, not beauty.",
        },
        examples: ["Work Board", "blocked column"],
        hue: 300,
      },
      {
        id: "work-in-progress",
        label: {
          ar: "العمل الجاري (Work in Progress)",
          en: "Work in Progress",
        },
        role: {
          ar: "WIP = 7",
          en: "WIP = 7",
        },
        detail: {
          ar: "عدد العناصر المبدوءة غير المنتهية؛ زيادته تطيل زمن الإنجاز وتخفي التعثر.",
          en: "Started but unfinished items; increasing it lengthens lead time and hides blockage.",
        },
        examples: ["Work in Progress", "WIP = 7"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف (Goal)",
          en: "1 · Goal",
        },
        body: {
          ar: "هل ما زلنا على الطريق؟",
          en: "Are we still on track?",
        },
        nodeIndex: 1,
        payload: "goal health",
      },
      {
        title: {
          ar: "2 · عالق (Blocked)",
          en: "2 · Blocked",
        },
        body: {
          ar: "ما الذي ينتظر ولماذا؟",
          en: "What waits and why?",
        },
        nodeIndex: 2,
        payload: "blocker",
      },
      {
        title: {
          ar: "3 · مساعدة (Help)",
          en: "3 · Help",
        },
        body: {
          ar: "من يساعد على الإنهاء؟",
          en: "Who helps finish?",
        },
        nodeIndex: 4,
        payload: "swarm",
      },
      {
        title: {
          ar: "4 · خطة اليوم (Today Plan)",
          en: "4 · Today Plan",
        },
        body: {
          ar: "قرارات ومالكون واضحون.",
          en: "Clear decisions and owners.",
        },
        nodeIndex: 0,
        payload: "adapted plan",
      },
    ],
  },
  "agile/sprint-review-retrospective": {
    title: {
      ar: "محاكاة مراجعة السبرنت والريتروسبكتيف (Sprint Review and Retrospective Simulation)",
      en: "Sprint Review and Retrospective simulation",
    },
    intro: {
      ar: "استكشف عناصر مراجعة السبرنت والريتروسبكتيف بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of sprint review and retrospective by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "stack",
    nodes: [
      {
        id: "sprint-review",
        label: {
          ar: "مراجعة السبرنت (Sprint Review)",
          en: "Sprint Review",
        },
        role: {
          ar: "inspect increment",
          en: "inspect increment",
        },
        detail: {
          ar: "جلسة عمل لفحص نتيجة السبرنت مع أصحاب المصلحة وتكييف قائمة المنتج بناء على التعلم.",
          en: "Working session inspecting Sprint outcome with stakeholders and adapting backlog from learning.",
        },
        examples: ["Sprint Review", "inspect increment"],
        hue: 35,
      },
      {
        id: "stakeholders",
        label: {
          ar: "أصحاب المصلحة (Stakeholders)",
          en: "Stakeholders",
        },
        role: {
          ar: "users + ops + sales",
          en: "users + ops + sales",
        },
        detail: {
          ar: "من يتأثر بالمنتج أو يملك معرفة وقرارًا، حضورهم يقلل مفاجآت القبول المتأخرة.",
          en: "Those affected by product or holding knowledge and decisions; presence reduces late acceptance surprises.",
        },
        examples: ["Stakeholders", "users + ops + sales"],
        hue: 10,
      },
      {
        id: "backlog-adaptation",
        label: {
          ar: "تكييف القائمة (Backlog Adaptation)",
          en: "Backlog Adaptation",
        },
        role: {
          ar: "reorder backlog",
          en: "reorder backlog",
        },
        detail: {
          ar: "التغذية الراجعة تغير الترتيب أو النطاق أو الهدف، وإلا كانت المراجعة عرضًا بلا أثر.",
          en: "Feedback changes ordering, scope, or goal, otherwise Review is a show without effect.",
        },
        examples: ["Backlog Adaptation", "reorder backlog"],
        hue: 300,
      },
      {
        id: "retrospective",
        label: {
          ar: "الريتروسبكتيف (Retrospective)",
          en: "Retrospective",
        },
        role: {
          ar: "inspect way of working",
          en: "inspect way of working",
        },
        detail: {
          ar: "فحص الأفراد والتفاعلات والعمليات والأدوات لتحسين الجودة والفعالية في السبرنت التالي.",
          en: "Inspecting individuals, interactions, processes, and tools to improve quality and effectiveness next Sprint.",
        },
        examples: ["Retrospective", "inspect way of working"],
        hue: 265,
      },
      {
        id: "improvement-experiment",
        label: {
          ar: "تجربة تحسين (Improvement Experiment)",
          en: "Improvement Experiment",
        },
        role: {
          ar: "WIP limit trial",
          en: "WIP limit trial",
        },
        detail: {
          ar: "تغيير صغير بفرضية ومالك وقياس وموعد مراجعة، بدل قائمة أمنيات طويلة.",
          en: "Small change with hypothesis, owner, measure, and review date instead of long wish list.",
        },
        examples: ["Improvement Experiment", "WIP limit trial"],
        hue: 205,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · زيادة (Increment)",
          en: "1 · Increment",
        },
        body: {
          ar: "نعرض عملًا حقيقيًا.",
          en: "Show real work.",
        },
        nodeIndex: 0,
        payload: "increment",
      },
      {
        title: {
          ar: "2 · تغذية (Feedback)",
          en: "2 · Feedback",
        },
        body: {
          ar: "أصحاب مصلحة يفحصون.",
          en: "Stakeholders inspect.",
        },
        nodeIndex: 1,
        payload: "feedback",
      },
      {
        title: {
          ar: "3 · قرار (Decision)",
          en: "3 · Decision",
        },
        body: {
          ar: "القائمة تتكيف.",
          en: "Backlog adapts.",
        },
        nodeIndex: 2,
        payload: "new order",
      },
      {
        title: {
          ar: "4 · تحسين (Improve)",
          en: "4 · Improve",
        },
        body: {
          ar: "ريترو يختار تجربة.",
          en: "Retro chooses experiment.",
        },
        nodeIndex: 4,
        payload: "experiment",
      },
    ],
  },
  "agile/kanban-flow-wip-limits": {
    title: {
      ar: "محاكاة Kanban والتدفق وحدود العمل الجاري (Kanban, Flow, and WIP Limits Simulation)",
      en: "Kanban, Flow, and WIP Limits simulation",
    },
    intro: {
      ar: "استكشف عناصر Kanban والتدفق وحدود العمل الجاري بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of kanban, flow, and wip limits by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "tree",
    nodes: [
      {
        id: "visualize-work",
        label: {
          ar: "تصور العمل (Visualize Work)",
          en: "Visualize Work",
        },
        role: {
          ar: "see all work",
          en: "see all work",
        },
        detail: {
          ar: "لوحة تظهر كل العمل والانتظار والتعثر، بما فيه العمل الخفي الذي يسرق السعة.",
          en: "Board showing all work, waiting, and blockage, including hidden work stealing capacity.",
        },
        examples: ["Visualize Work", "see all work"],
        hue: 10,
      },
      {
        id: "explicit-policies",
        label: {
          ar: "سياسات صريحة (Explicit Policies)",
          en: "Explicit Policies",
        },
        role: {
          ar: "ready means criteria",
          en: "ready means criteria",
        },
        detail: {
          ar: "قواعد دخول وخروج كل عمود مكتوبة ومتفق عليها، تقلل النزاع والانتظار الغامض.",
          en: "Written agreed entry and exit rules per column, reducing disputes and ambiguous waiting.",
        },
        examples: ["Explicit Policies", "ready means criteria"],
        hue: 300,
      },
      {
        id: "wip-limit",
        label: {
          ar: "حد العمل الجاري (WIP Limit)",
          en: "WIP Limit",
        },
        role: {
          ar: "Doing max 3",
          en: "Doing max 3",
        },
        detail: {
          ar: "سقف عناصر في مرحلة أو نظام، يجبر على إنهاء ومساعدة العالق بدل بدء جديد.",
          en: "Cap on items in a stage or system, forcing finishing and helping blocked work instead of starting new.",
        },
        examples: ["WIP Limit", "Doing max 3"],
        hue: 265,
      },
      {
        id: "pull-system",
        label: {
          ar: "نظام السحب (Pull System)",
          en: "Pull System",
        },
        role: {
          ar: "pull when slot free",
          en: "pull when slot free",
        },
        detail: {
          ar: "يبدأ العمل عند توفر سعة وإشارة طلب، لا بدفع مهام على فريق ممتلئ.",
          en: "Work starts when capacity and demand signal exist, not by pushing tasks onto a full team.",
        },
        examples: ["Pull System", "pull when slot free"],
        hue: 205,
      },
      {
        id: "cycle-time",
        label: {
          ar: "زمن الدورة (Cycle Time)",
          en: "Cycle Time",
        },
        role: {
          ar: "85th percentile 6d",
          en: "85th percentile 6d",
        },
        detail: {
          ar: "الزمن من بدء عنصر إلى إنهائه، توزيعه أهم من متوسطه للتنبؤ الصادق.",
          en: "Time from starting an item to finishing it; distribution matters more than average for honest forecasting.",
        },
        examples: ["Cycle Time", "85th percentile 6d"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب (Demand)",
          en: "1 · Demand",
        },
        body: {
          ar: "عمل يصل للوحة.",
          en: "Work arrives to board.",
        },
        nodeIndex: 0,
        payload: "demand",
      },
      {
        title: {
          ar: "2 · سحب (Pull)",
          en: "2 · Pull",
        },
        body: {
          ar: "سعة فارغة تسحب.",
          en: "Free capacity pulls.",
        },
        nodeIndex: 3,
        payload: "pull",
      },
      {
        title: {
          ar: "3 · حد (Limit)",
          en: "3 · Limit",
        },
        body: {
          ar: "WIP يكشف اختناقًا.",
          en: "WIP reveals bottleneck.",
        },
        nodeIndex: 2,
        payload: "WIP limit",
      },
      {
        title: {
          ar: "4 · إنهاء (Finish)",
          en: "4 · Finish",
        },
        body: {
          ar: "زمن دورة يقاس ويحسن.",
          en: "Cycle time measured and improved.",
        },
        nodeIndex: 4,
        payload: "done",
      },
    ],
  },
  "agile/xp-engineering-practices-quality": {
    title: {
      ar: "محاكاة ممارسات XP والجودة الهندسية (XP Engineering Practices and Quality Simulation)",
      en: "XP Engineering Practices and Quality simulation",
    },
    intro: {
      ar: "استكشف عناصر ممارسات XP والجودة الهندسية بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of xp engineering practices and quality by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "branch",
    nodes: [
      {
        id: "test-driven-development",
        label: {
          ar: "التطوير المدفوع بالاختبار (Test-Driven Development)",
          en: "Test-Driven Development",
        },
        role: {
          ar: "red-green-refactor",
          en: "red-green-refactor",
        },
        detail: {
          ar: "نكتب اختبارًا فاشلًا ثم أقل كود ينجحه ثم نحسن التصميم، فيقود السلوك المطلوب البناء.",
          en: "Write a failing test, then minimal code to pass, then improve design, so required behavior drives building.",
        },
        examples: ["Test-Driven Development", "red-green-refactor"],
        hue: 300,
      },
      {
        id: "continuous-integration",
        label: {
          ar: "التكامل المستمر (Continuous Integration)",
          en: "Continuous Integration",
        },
        role: {
          ar: "CI on every push",
          en: "CI on every push",
        },
        detail: {
          ar: "دمج متكرر لخط رئيسي مع بناء واختبار آلي، يكشف التعارض مبكرًا ويصغر الدفعات.",
          en: "Frequent integration to mainline with automated build and tests, exposing conflict early and shrinking batches.",
        },
        examples: ["Continuous Integration", "CI on every push"],
        hue: 265,
      },
      {
        id: "refactoring",
        label: {
          ar: "إعادة الهيكلة (Refactoring)",
          en: "Refactoring",
        },
        role: {
          ar: "extract function",
          en: "extract function",
        },
        detail: {
          ar: "تحسين بنية الكود دون تغيير سلوكه الخارجي، مدعومًا باختبارات، لدفع فائدة الدين.",
          en: "Improving code structure without changing external behavior, backed by tests, to pay debt interest.",
        },
        examples: ["Refactoring", "extract function"],
        hue: 205,
      },
      {
        id: "pair-programming",
        label: {
          ar: "البرمجة الثنائية (Pair Programming)",
          en: "Pair Programming",
        },
        role: {
          ar: "driver/navigator",
          en: "driver/navigator",
        },
        detail: {
          ar: "مطوران على مشكلة واحدة يتبادلان القيادة والملاحظة، مفيدة للتعقيد ونقل المعرفة.",
          en: "Two developers on one problem swapping driver and navigator, useful for complexity and knowledge sharing.",
        },
        examples: ["Pair Programming", "driver/navigator"],
        hue: 160,
      },
      {
        id: "collective-code-ownership",
        label: {
          ar: "الملكية الجماعية (Collective Code Ownership)",
          en: "Collective Code Ownership",
        },
        role: {
          ar: "no code silos",
          en: "no code silos",
        },
        detail: {
          ar: "أي عضو يستطيع تحسين أي جزء بمسؤولية ومراجعة، فلا توجد جزر معرفة خطيرة.",
          en: "Any member can improve any part responsibly with review, avoiding dangerous knowledge islands.",
        },
        examples: ["Collective Code Ownership", "no code silos"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اختبار (Test)",
          en: "1 · Test",
        },
        body: {
          ar: "سلوك مطلوب يفشل أولًا.",
          en: "Required behavior fails first.",
        },
        nodeIndex: 0,
        payload: "red",
      },
      {
        title: {
          ar: "2 · كود (Code)",
          en: "2 · Code",
        },
        body: {
          ar: "أقل تنفيذ ينجح.",
          en: "Minimal implementation passes.",
        },
        nodeIndex: 5,
        payload: "green",
      },
      {
        title: {
          ar: "3 · تكامل (Integrate)",
          en: "3 · Integrate",
        },
        body: {
          ar: "CI يفحص الخط الرئيسي.",
          en: "CI checks mainline.",
        },
        nodeIndex: 1,
        payload: "CI",
      },
      {
        title: {
          ar: "4 · تحسين (Refactor)",
          en: "4 · Refactor",
        },
        body: {
          ar: "بنية أفضل بسلوك ثابت.",
          en: "Better structure, same behavior.",
        },
        nodeIndex: 2,
        payload: "refactor",
      },
    ],
  },
  "agile/estimation-relative-sizing": {
    title: {
      ar: "محاكاة التقدير والحجم النسبي (Estimation and Relative Sizing Simulation)",
      en: "Estimation and Relative Sizing simulation",
    },
    intro: {
      ar: "استكشف عناصر التقدير والحجم النسبي بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of estimation and relative sizing by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "story-points",
        label: {
          ar: "نقاط القصة (Story Points)",
          en: "Story Points",
        },
        role: {
          ar: "5 points",
          en: "5 points",
        },
        detail: {
          ar: "وحدة نسبية لحجم العمل وتعقيده ومخاطره داخل فريق واحد، لا ساعات متنكرة.",
          en: "Relative unit of work size, complexity, and risk within one team, not disguised hours.",
        },
        examples: ["Story Points", "5 points"],
        hue: 265,
      },
      {
        id: "planning-poker",
        label: {
          ar: "بوكر التخطيط (Planning Poker)",
          en: "Planning Poker",
        },
        role: {
          ar: "reveal together",
          en: "reveal together",
        },
        detail: {
          ar: "تقدير متزامن يكشف اختلاف الفهم ويناقش الأطراف المتطرفة قبل الاتفاق.",
          en: "Simultaneous estimation revealing understanding differences and discussing extremes before agreement.",
        },
        examples: ["Planning Poker", "reveal together"],
        hue: 205,
      },
      {
        id: "reference-story",
        label: {
          ar: "قصة مرجعية (Reference Story)",
          en: "Reference Story",
        },
        role: {
          ar: "login = 3",
          en: "login = 3",
        },
        detail: {
          ar: "مثال متفق عليه لحجم معروف يقارن به الفريق القصص الجديدة باتساق.",
          en: "Agreed example of known size against which team compares new stories consistently.",
        },
        examples: ["Reference Story", "login = 3"],
        hue: 160,
      },
      {
        id: "cone-of-uncertainty",
        label: {
          ar: "مخروط عدم اليقين (Cone of Uncertainty)",
          en: "Cone of Uncertainty",
        },
        role: {
          ar: "early range wide",
          en: "early range wide",
        },
        detail: {
          ar: "التقدير المبكر واسع الخطأ ويضيق مع التعلم والتنفيذ الفعلي.",
          en: "Early estimates have wide error and narrow with learning and actual delivery.",
        },
        examples: ["Cone of Uncertainty", "early range wide"],
        hue: 35,
      },
      {
        id: "item-counting",
        label: {
          ar: "عد العناصر (Item Counting)",
          en: "Item Counting",
        },
        role: {
          ar: "throughput forecast",
          en: "throughput forecast",
        },
        detail: {
          ar: "إذا كانت العناصر صغيرة متشابهة، عدّها وإنتاجيتها قد يكفيان للتنبؤ دون نقاط.",
          en: "If items are small and similar, counting them and throughput may suffice to forecast without points.",
        },
        examples: ["Item Counting", "throughput forecast"],
        hue: 10,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مرجع (Reference)",
          en: "1 · Reference",
        },
        body: {
          ar: "قصة معروفة للمقارنة.",
          en: "Known story for comparison.",
        },
        nodeIndex: 2,
        payload: "reference",
      },
      {
        title: {
          ar: "2 · تقدير (Estimate)",
          en: "2 · Estimate",
        },
        body: {
          ar: "كشف متزامن وحوار.",
          en: "Simultaneous reveal and conversation.",
        },
        nodeIndex: 1,
        payload: "poker",
      },
      {
        title: {
          ar: "3 · تنبؤ (Forecast)",
          en: "3 · Forecast",
        },
        body: {
          ar: "مدى من بيانات فعلية.",
          en: "Range from actual data.",
        },
        nodeIndex: 4,
        payload: "forecast",
      },
      {
        title: {
          ar: "4 · تعلم (Learn)",
          en: "4 · Learn",
        },
        body: {
          ar: "نعيد التقدير مع معرفة.",
          en: "Re-estimate with knowledge.",
        },
        nodeIndex: 3,
        payload: "narrower cone",
      },
    ],
  },
  "agile/release-planning-monte-carlo": {
    title: {
      ar: "محاكاة تخطيط الإصدار ومحاكاة مونت كارلو (Release Planning and Monte Carlo Forecasting Simulation)",
      en: "Release Planning and Monte Carlo Forecasting simulation",
    },
    intro: {
      ar: "استكشف عناصر تخطيط الإصدار ومحاكاة مونت كارلو بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of release planning and monte carlo forecasting by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "stack",
    nodes: [
      {
        id: "release-planning",
        label: {
          ar: "تخطيط الإصدار (Release Planning)",
          en: "Release Planning",
        },
        role: {
          ar: "release train",
          en: "release train",
        },
        detail: {
          ar: "قرار ما يخرج ومتى ولمن وبأي مخاطر، يتحدث مع التعلم لا وثيقة ثابتة.",
          en: "Deciding what ships, when, to whom, and with what risk, updated with learning not fixed document.",
        },
        examples: ["Release Planning", "release train"],
        hue: 205,
      },
      {
        id: "monte-carlo-simulation",
        label: {
          ar: "محاكاة مونت كارلو (Monte Carlo Simulation)",
          en: "Monte Carlo Simulation",
        },
        role: {
          ar: "85% by 12 June",
          en: "85% by 12 June",
        },
        detail: {
          ar: "تشغيل آلاف سيناريوهات بسحب إنتاجية تاريخية عشوائيًا لتقدير احتمال تاريخ أو نطاق.",
          en: "Running thousands of scenarios sampling historical throughput to estimate date or scope probability.",
        },
        examples: ["Monte Carlo Simulation", "85% by 12 June"],
        hue: 160,
      },
      {
        id: "flexible-scope",
        label: {
          ar: "نطاق مرن (Flexible Scope)",
          en: "Flexible Scope",
        },
        role: {
          ar: "must/should/could",
          en: "must/should/could",
        },
        detail: {
          ar: "ترتيب عناصر بحيث يمكن قطع الذيل دون كسر قيمة الإصدار الأساسية.",
          en: "Ordering items so tail can be cut without breaking core release value.",
        },
        examples: ["Flexible Scope", "must/should/could"],
        hue: 35,
      },
      {
        id: "feature-flag",
        label: {
          ar: "علم الميزة (Feature Flag)",
          en: "Feature Flag",
        },
        role: {
          ar: "flag: new_checkout",
          en: "flag: new_checkout",
        },
        detail: {
          ar: "مفتاح يفصل النشر عن الإطلاق، يسمح بتجربة محدودة وإيقاف سريع.",
          en: "Switch separating deployment from release, allowing limited trial and fast disable.",
        },
        examples: ["Feature Flag", "flag: new_checkout"],
        hue: 10,
      },
      {
        id: "progressive-delivery",
        label: {
          ar: "إطلاق تدريجي (Progressive Delivery)",
          en: "Progressive Delivery",
        },
        role: {
          ar: "1% -> 10% -> 100%",
          en: "1% -> 10% -> 100%",
        },
        detail: {
          ar: "تعريض نسبة صغيرة من المستخدمين ثم التوسع بمراقبة، لتقليل أثر العطل.",
          en: "Exposing small user percentage then expanding with monitoring to reduce failure impact.",
        },
        examples: ["Progressive Delivery", "1% -> 10% -> 100%"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نطاق (Scope)",
          en: "1 · Scope",
        },
        body: {
          ar: "عناصر مرتبة قابلة للقطع.",
          en: "Ordered cuttable items.",
        },
        nodeIndex: 2,
        payload: "scope",
      },
      {
        title: {
          ar: "2 · تاريخ (History)",
          en: "2 · History",
        },
        body: {
          ar: "إنتاجية فعلية سابقة.",
          en: "Actual past throughput.",
        },
        nodeIndex: 1,
        payload: "throughput",
      },
      {
        title: {
          ar: "3 · احتمال (Probability)",
          en: "3 · Probability",
        },
        body: {
          ar: "مدى تواريخ بثقة.",
          en: "Date range with confidence.",
        },
        nodeIndex: 1,
        payload: "85% date",
      },
      {
        title: {
          ar: "4 · إطلاق (Rollout)",
          en: "4 · Rollout",
        },
        body: {
          ar: "تدريجي بعلم وتراجع.",
          en: "Progressive with flag and rollback.",
        },
        nodeIndex: 4,
        payload: "safe release",
      },
    ],
  },
  "agile/risk-dependencies-raid": {
    title: {
      ar: "محاكاة المخاطر والاعتماديات وسجل RAID (Risk, Dependencies, and RAID Log Simulation)",
      en: "Risk, Dependencies, and RAID Log simulation",
    },
    intro: {
      ar: "استكشف عناصر المخاطر والاعتماديات وسجل RAID بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of risk, dependencies, and raid log by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "tree",
    nodes: [
      {
        id: "risk",
        label: {
          ar: "الخطر (Risk)",
          en: "Risk",
        },
        role: {
          ar: "if API delays...",
          en: "if API delays...",
        },
        detail: {
          ar: "حدث مستقبلي غير مؤكد قد يؤثر على هدف، يوصف بسبب وحدث وأثر.",
          en: "Uncertain future event that may affect objective, described by cause, event, and impact.",
        },
        examples: ["Risk", "if API delays..."],
        hue: 160,
      },
      {
        id: "issue",
        label: {
          ar: "القضية (Issue)",
          en: "Issue",
        },
        role: {
          ar: "sandbox down today",
          en: "sandbox down today",
        },
        detail: {
          ar: "مشكلة وقعت فعلًا وتحتاج حلًا الآن، لا احتمالًا مستقبليًا.",
          en: "Problem already occurred needing solution now, not future probability.",
        },
        examples: ["Issue", "sandbox down today"],
        hue: 35,
      },
      {
        id: "assumption",
        label: {
          ar: "الافتراض (Assumption)",
          en: "Assumption",
        },
        role: {
          ar: "users have smartphones",
          en: "users have smartphones",
        },
        detail: {
          ar: "شيء نعتبره صحيحًا للتخطيط ويجب اختباره أو مراقبته قبل أن يفاجئنا.",
          en: "Something treated as true for planning that must be tested or monitored before surprising us.",
        },
        examples: ["Assumption", "users have smartphones"],
        hue: 10,
      },
      {
        id: "dependency",
        label: {
          ar: "الاعتمادية (Dependency)",
          en: "Dependency",
        },
        role: {
          ar: "legal approval",
          en: "legal approval",
        },
        detail: {
          ar: "حاجة لعمل أو قرار أو مورد خارج سيطرة الفريق المباشرة.",
          en: "Need for work, decision, or resource outside team direct control.",
        },
        examples: ["Dependency", "legal approval"],
        hue: 300,
      },
      {
        id: "raid-log",
        label: {
          ar: "سجل RAID (RAID Log)",
          en: "RAID Log",
        },
        role: {
          ar: "RAID reviewed weekly",
          en: "RAID reviewed weekly",
        },
        detail: {
          ar: "سجل حي للمخاطر والافتراضات والقضايا والاعتماديات بمالك وموعد واستجابة.",
          en: "Living log of risks, assumptions, issues, dependencies with owner, date, response.",
        },
        examples: ["RAID Log", "RAID reviewed weekly"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تحديد (Identify)",
          en: "1 · Identify",
        },
        body: {
          ar: "خطر وافتراض واعتمادية.",
          en: "Risk, assumption, dependency.",
        },
        nodeIndex: 4,
        payload: "RAID",
      },
      {
        title: {
          ar: "2 · تقييم (Assess)",
          en: "2 · Assess",
        },
        body: {
          ar: "احتمال وأثر وقرب.",
          en: "Probability, impact, proximity.",
        },
        nodeIndex: 0,
        payload: "exposure",
      },
      {
        title: {
          ar: "3 · استجابة (Respond)",
          en: "3 · Respond",
        },
        body: {
          ar: "تخفيف أو بديل أو قبول.",
          en: "Mitigate, fallback, accept.",
        },
        nodeIndex: 5,
        payload: "response",
      },
      {
        title: {
          ar: "4 · مراقبة (Monitor)",
          en: "4 · Monitor",
        },
        body: {
          ar: "زناد ومراجعة دورية.",
          en: "Trigger and periodic review.",
        },
        nodeIndex: 2,
        payload: "trigger",
      },
    ],
  },
  "agile/stakeholders-communication-governance": {
    title: {
      ar: "محاكاة أصحاب المصلحة والتواصل والحوكمة (Stakeholders, Communication, and Governance Simulation)",
      en: "Stakeholders, Communication, and Governance simulation",
    },
    intro: {
      ar: "استكشف عناصر أصحاب المصلحة والتواصل والحوكمة بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of stakeholders, communication, and governance by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "branch",
    nodes: [
      {
        id: "stakeholder",
        label: {
          ar: "صاحب المصلحة (Stakeholder)",
          en: "Stakeholder",
        },
        role: {
          ar: "support team",
          en: "support team",
        },
        detail: {
          ar: "من يؤثر أو يتأثر بالمشروع، من مستخدم وعميل إلى قانون وتشغيل ودعم.",
          en: "Who affects or is affected by project, from user and customer to legal, operations, support.",
        },
        examples: ["Stakeholder", "support team"],
        hue: 35,
      },
      {
        id: "power-interest-grid",
        label: {
          ar: "خريطة التأثير والاهتمام (Power Interest Grid)",
          en: "Power Interest Grid",
        },
        role: {
          ar: "high power high interest",
          en: "high power high interest",
        },
        detail: {
          ar: "تصنيف أصحاب المصلحة لتحديد إشراك أو إرضاء أو إبلاغ أو مراقبة.",
          en: "Classifying stakeholders to manage closely, keep satisfied, inform, or monitor.",
        },
        examples: ["Power Interest Grid", "high power high interest"],
        hue: 10,
      },
      {
        id: "communication-plan",
        label: {
          ar: "خطة التواصل (Communication Plan)",
          en: "Communication Plan",
        },
        role: {
          ar: "weekly decision brief",
          en: "weekly decision brief",
        },
        detail: {
          ar: "من يتلقى ماذا ومتى وبأي قناة ولأي قرار، بدل رسائل عامة للجميع.",
          en: "Who receives what, when, through which channel, for which decision, instead of generic messages to all.",
        },
        examples: ["Communication Plan", "weekly decision brief"],
        hue: 300,
      },
      {
        id: "decision-rights",
        label: {
          ar: "حقوق القرار (Decision Rights)",
          en: "Decision Rights",
        },
        role: {
          ar: "RACI / RAPID",
          en: "RACI / RAPID",
        },
        detail: {
          ar: "وضوح من يقرر ومن يوصي ومن يُستشار ومن يُبلّغ في القرارات المتكررة.",
          en: "Clarity on who decides, recommends, is consulted, informed in recurring decisions.",
        },
        examples: ["Decision Rights", "RACI / RAPID"],
        hue: 265,
      },
      {
        id: "status-report",
        label: {
          ar: "تقرير الحالة (Status Report)",
          en: "Status Report",
        },
        role: {
          ar: "red/amber/green with reason",
          en: "red/amber/green with reason",
        },
        detail: {
          ar: "صورة صادقة عن هدف ونطاق وتاريخ ومخاطر وقرارات مطلوبة، لا نسبة إنجاز وحدها.",
          en: "Honest picture of goal, scope, date, risks, decisions needed, not percent complete alone.",
        },
        examples: ["Status Report", "red/amber/green with reason"],
        hue: 205,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خريطة (Map)",
          en: "1 · Map",
        },
        body: {
          ar: "تأثير واهتمام وأثر.",
          en: "Power, interest, impact.",
        },
        nodeIndex: 1,
        payload: "stakeholder map",
      },
      {
        title: {
          ar: "2 · تواصل (Communicate)",
          en: "2 · Communicate",
        },
        body: {
          ar: "رسالة بحسب قرار.",
          en: "Message by decision.",
        },
        nodeIndex: 2,
        payload: "brief",
      },
      {
        title: {
          ar: "3 · قرار (Decide)",
          en: "3 · Decide",
        },
        body: {
          ar: "حقوق واضحة.",
          en: "Clear rights.",
        },
        nodeIndex: 3,
        payload: "decision",
      },
      {
        title: {
          ar: "4 · تصعيد (Escalate)",
          en: "4 · Escalate",
        },
        body: {
          ar: "خيارات وموعد عند الحاجة.",
          en: "Options and date when needed.",
        },
        nodeIndex: 5,
        payload: "escalation",
      },
    ],
  },
  "agile/metrics-dora-flow-outcomes": {
    title: {
      ar: "محاكاة المقاييس وDORA والتدفق والنتائج (Metrics, DORA, Flow, and Outcomes Simulation)",
      en: "Metrics, DORA, Flow, and Outcomes simulation",
    },
    intro: {
      ar: "استكشف عناصر المقاييس وDORA والتدفق والنتائج بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of metrics, dora, flow, and outcomes by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "deployment-frequency",
        label: {
          ar: "تكرار النشر (Deployment Frequency)",
          en: "Deployment Frequency",
        },
        role: {
          ar: "daily deploys",
          en: "daily deploys",
        },
        detail: {
          ar: "كم مرة ننشر تغييرًا للإنتاج، يعكس صغر الدفعات وثقة الأتمتة.",
          en: "How often we deploy change to production, reflecting small batches and automation confidence.",
        },
        examples: ["Deployment Frequency", "daily deploys"],
        hue: 10,
      },
      {
        id: "lead-time-for-changes",
        label: {
          ar: "زمن التغيير (Lead Time for Changes)",
          en: "Lead Time for Changes",
        },
        role: {
          ar: "commit to prod 4h",
          en: "commit to prod 4h",
        },
        detail: {
          ar: "من التزام كود إلى تشغيله في الإنتاج، يكشف انتظار المراجعة والنشر.",
          en: "From code commit to running in production, revealing review and release waiting.",
        },
        examples: ["Lead Time for Changes", "commit to prod 4h"],
        hue: 300,
      },
      {
        id: "change-failure-rate",
        label: {
          ar: "معدل فشل التغيير (Change Failure Rate)",
          en: "Change Failure Rate",
        },
        role: {
          ar: "CFR 8%",
          en: "CFR 8%",
        },
        detail: {
          ar: "نسبة النشرات المسببة لتدهور يحتاج إصلاحًا، توازن السرعة بالاستقرار.",
          en: "Share of deployments causing degradation needing fix, balancing speed with stability.",
        },
        examples: ["Change Failure Rate", "CFR 8%"],
        hue: 265,
      },
      {
        id: "failed-deployment-recovery-time",
        label: {
          ar: "زمن استعادة الخدمة (Failed Deployment Recovery Time)",
          en: "Failed Deployment Recovery Time",
        },
        role: {
          ar: "recover in 35m",
          en: "recover in 35m",
        },
        detail: {
          ar: "سرعة التعافي من نشر فاشل، تعكس مراقبة وتراجعًا وملكية تشغيل.",
          en: "Speed of recovering from failed deployment, reflecting monitoring, rollback, operational ownership.",
        },
        examples: ["Failed Deployment Recovery Time", "recover in 35m"],
        hue: 205,
      },
      {
        id: "flow-metrics",
        label: {
          ar: "مقاييس التدفق (Flow Metrics)",
          en: "Flow Metrics",
        },
        role: {
          ar: "aging WIP",
          en: "aging WIP",
        },
        detail: {
          ar: "زمن دورة وإنتاجية وعمر عمل وWIP تصف نظام العمل لا أفرادًا.",
          en: "Cycle time, throughput, work age, WIP describe work system, not individuals.",
        },
        examples: ["Flow Metrics", "aging WIP"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال (Question)",
          en: "1 · Question",
        },
        body: {
          ar: "ما القرار الذي نريد تحسينه؟",
          en: "What decision to improve?",
        },
        nodeIndex: 5,
        payload: "question",
      },
      {
        title: {
          ar: "2 · أساس (Baseline)",
          en: "2 · Baseline",
        },
        body: {
          ar: "قياس قبل التدخل.",
          en: "Measure before intervention.",
        },
        nodeIndex: 4,
        payload: "baseline",
      },
      {
        title: {
          ar: "3 · تجربة (Experiment)",
          en: "3 · Experiment",
        },
        body: {
          ar: "تغيير صغير محدود.",
          en: "Small bounded change.",
        },
        nodeIndex: 0,
        payload: "experiment",
      },
      {
        title: {
          ar: "4 · تفسير (Interpret)",
          en: "4 · Interpret",
        },
        body: {
          ar: "سياق وتوازن مقاييس.",
          en: "Context and metric balance.",
        },
        nodeIndex: 2,
        payload: "balanced view",
      },
    ],
  },
  "agile/quality-security-compliance-agile": {
    title: {
      ar: "محاكاة الجودة والأمن والامتثال في Agile (Quality, Security, and Compliance in Agile Simulation)",
      en: "Quality, Security, and Compliance in Agile simulation",
    },
    intro: {
      ar: "استكشف عناصر الجودة والأمن والامتثال في Agile بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of quality, security, and compliance in agile by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "stack",
    nodes: [
      {
        id: "non-functional-requirements",
        label: {
          ar: "متطلبات غير وظيفية (Non-Functional Requirements)",
          en: "Non-Functional Requirements",
        },
        role: {
          ar: "p95 < 300ms",
          en: "p95 < 300ms",
        },
        detail: {
          ar: "أداء وأمن وإتاحة وموثوقية كمعايير قابلة للقياس في قصص وتعريف إنجاز.",
          en: "Performance, security, accessibility, reliability as measurable criteria in stories and Definition of Done.",
        },
        examples: ["Non-Functional Requirements", "p95 < 300ms"],
        hue: 300,
      },
      {
        id: "shift-left-testing",
        label: {
          ar: "الاختبار المبكر (Shift-Left Testing)",
          en: "Shift-Left Testing",
        },
        role: {
          ar: "test in story",
          en: "test in story",
        },
        detail: {
          ar: "نقل الاختبار والمراجعة لبداية العمل حيث كلفة الإصلاح أقل والفهم أسرع.",
          en: "Moving testing and review to start of work where fix cost is lower and understanding faster.",
        },
        examples: ["Shift-Left Testing", "test in story"],
        hue: 265,
      },
      {
        id: "threat-modeling",
        label: {
          ar: "نمذجة التهديد (Threat Modeling)",
          en: "Threat Modeling",
        },
        role: {
          ar: "STRIDE light",
          en: "STRIDE light",
        },
        detail: {
          ar: "تفكير منظم في أصول ومهاجمين وحدود ثقة وإساءات استخدام قبل البناء.",
          en: "Structured thinking about assets, attackers, trust boundaries, abuse cases before building.",
        },
        examples: ["Threat Modeling", "STRIDE light"],
        hue: 205,
      },
      {
        id: "abuse-cases",
        label: {
          ar: "حالات إساءة الاستخدام (Abuse Cases)",
          en: "Abuse Cases",
        },
        role: {
          ar: "credential stuffing",
          en: "credential stuffing",
        },
        detail: {
          ar: "سيناريوهات مهاجم أو مستخدم ضار تتحول لمعايير قبول واختبارات أمن.",
          en: "Attacker or malicious user scenarios becoming acceptance criteria and security tests.",
        },
        examples: ["Abuse Cases", "credential stuffing"],
        hue: 160,
      },
      {
        id: "compliance-evidence",
        label: {
          ar: "دليل الامتثال (Compliance Evidence)",
          en: "Compliance Evidence",
        },
        role: {
          ar: "audit trail",
          en: "audit trail",
        },
        detail: {
          ar: "سجلات اختبار ومراجعة ونشر وصلاحيات تولد آليًا أثناء العمل لا تجمع مذعورة أخيرًا.",
          en: "Test, review, deployment, access records generated automatically during work, not gathered panicked at end.",
        },
        examples: ["Compliance Evidence", "audit trail"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · متطلب (Requirement)",
          en: "1 · Requirement",
        },
        body: {
          ar: "أداء وأمن وإتاحة بأرقام.",
          en: "Performance, security, accessibility in numbers.",
        },
        nodeIndex: 0,
        payload: "NFR",
      },
      {
        title: {
          ar: "2 · تهديد (Threat)",
          en: "2 · Threat",
        },
        body: {
          ar: "إساءات استخدام وحدود ثقة.",
          en: "Abuse cases and trust boundaries.",
        },
        nodeIndex: 2,
        payload: "threat model",
      },
      {
        title: {
          ar: "3 · اختبار (Test)",
          en: "3 · Test",
        },
        body: {
          ar: "مبكر وآلي في CI.",
          en: "Early and automated in CI.",
        },
        nodeIndex: 1,
        payload: "shift-left",
      },
      {
        title: {
          ar: "4 · دليل (Evidence)",
          en: "4 · Evidence",
        },
        body: {
          ar: "سجلات امتثال مستمرة.",
          en: "Continuous compliance records.",
        },
        nodeIndex: 4,
        payload: "audit trail",
      },
    ],
  },
  "agile/agile-tools-jira-github-boards": {
    title: {
      ar: "محاكاة أدوات Agile: Jira وGitHub Projects واللوحات (Agile Tools: Jira, GitHub Projects, and Boards Simulation)",
      en: "Agile Tools: Jira, GitHub Projects, and Boards simulation",
    },
    intro: {
      ar: "استكشف عناصر أدوات Agile: Jira وGitHub Projects واللوحات بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of agile tools: jira, github projects, and boards by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "tree",
    nodes: [
      {
        id: "jira",
        label: {
          ar: "Jira (Jira)",
          en: "Jira",
        },
        role: {
          ar: "Jira Software",
          en: "Jira Software",
        },
        detail: {
          ar: "أداة واسعة لقضايا وسبرنتات ولوحات وتقارير، قوية لكن إفراط الحقول وسير العمل يخنقها.",
          en: "Broad tool for issues, sprints, boards, reports; powerful but excess fields and workflows choke it.",
        },
        examples: ["Jira", "Jira Software"],
        hue: 265,
      },
      {
        id: "github-projects",
        label: {
          ar: "GitHub Projects (GitHub Projects)",
          en: "GitHub Projects",
        },
        role: {
          ar: "Projects + PRs",
          en: "Projects + PRs",
        },
        detail: {
          ar: "لوحات وجداول مرتبطة بقضايا وسحب كود، مناسبة لفرق تعيش في GitHub.",
          en: "Boards and tables linked to issues and pull requests, fitting teams living in GitHub.",
        },
        examples: ["GitHub Projects", "Projects + PRs"],
        hue: 205,
      },
      {
        id: "trello",
        label: {
          ar: "Trello (Trello)",
          en: "Trello",
        },
        role: {
          ar: "simple Kanban",
          en: "simple Kanban",
        },
        detail: {
          ar: "لوحات بطاقات بسيطة بصرية، ممتازة لبداية خفيفة وحدودها تظهر مع تعقيد التقارير.",
          en: "Simple visual card boards, excellent for light start; limits appear with reporting complexity.",
        },
        examples: ["Trello", "simple Kanban"],
        hue: 160,
      },
      {
        id: "azure-boards",
        label: {
          ar: "Azure Boards (Azure Boards)",
          en: "Azure Boards",
        },
        role: {
          ar: "Azure DevOps",
          en: "Azure DevOps",
        },
        detail: {
          ar: "تخطيط وتتبع داخل Azure DevOps مع عناصر عمل وسبرنتات وتكامل هندسي.",
          en: "Planning and tracking inside Azure DevOps with work items, sprints, engineering integration.",
        },
        examples: ["Azure Boards", "Azure DevOps"],
        hue: 35,
      },
      {
        id: "workflow",
        label: {
          ar: "سير العمل (Workflow)",
          en: "Workflow",
        },
        role: {
          ar: "Ready-Doing-Review-Done",
          en: "Ready-Doing-Review-Done",
        },
        detail: {
          ar: "حالات وانتقالات تعكس عملية حقيقية قليلة الخطوات، لا كل استثناء تاريخي.",
          en: "States and transitions reflecting real few-step process, not every historical exception.",
        },
        examples: ["Workflow", "Ready-Doing-Review-Done"],
        hue: 10,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عمل (Work)",
          en: "1 · Work",
        },
        body: {
          ar: "بطاقة بقيمة ومالك.",
          en: "Card with value and owner.",
        },
        nodeIndex: 4,
        payload: "card",
      },
      {
        title: {
          ar: "2 · تدفق (Flow)",
          en: "2 · Flow",
        },
        body: {
          ar: "حالات قليلة وحدود WIP.",
          en: "Few states and WIP limits.",
        },
        nodeIndex: 4,
        payload: "board",
      },
      {
        title: {
          ar: "3 · أتمتة (Automation)",
          en: "3 · Automation",
        },
        body: {
          ar: "نقل وتنبيه بلا إدارة زائدة.",
          en: "Move and alert without excess admin.",
        },
        nodeIndex: 5,
        payload: "automation",
      },
      {
        title: {
          ar: "4 · تقرير (Report)",
          en: "4 · Report",
        },
        body: {
          ar: "تدفق ونتيجة لا أفراد.",
          en: "Flow and outcome, not individuals.",
        },
        nodeIndex: 0,
        payload: "flow report",
      },
    ],
  },
  "agile/scaling-agile-multi-team": {
    title: {
      ar: "محاكاة توسيع Agile لفرق متعددة (Scaling Agile Across Multiple Teams Simulation)",
      en: "Scaling Agile Across Multiple Teams simulation",
    },
    intro: {
      ar: "استكشف عناصر توسيع Agile لفرق متعددة بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of scaling agile across multiple teams by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "branch",
    nodes: [
      {
        id: "team-dependencies",
        label: {
          ar: "اعتماديات الفرق (Team Dependencies)",
          en: "Team Dependencies",
        },
        role: {
          ar: "shared API",
          en: "shared API",
        },
        detail: {
          ar: "حاجة فريق لعمل أو قرار فريق آخر، أخطر مصادر الانتظار وإعادة العمل عند التوسع.",
          en: "One team needing another work or decision, top source of waiting and rework at scale.",
        },
        examples: ["Team Dependencies", "shared API"],
        hue: 205,
      },
      {
        id: "large-scale-scrum",
        label: {
          ar: "LeSS (Large-Scale Scrum)",
          en: "Large-Scale Scrum",
        },
        role: {
          ar: "one backlog",
          en: "one backlog",
        },
        detail: {
          ar: "توسيع Scrum بمالك منتج واحد وقائمة واحدة وفرق متعددة على منتج واحد، ببساطة مقصودة.",
          en: "Scaling Scrum with one Product Owner, one backlog, multiple teams on one product, deliberate simplicity.",
        },
        examples: ["Large-Scale Scrum", "one backlog"],
        hue: 160,
      },
      {
        id: "scaled-agile-framework",
        label: {
          ar: "SAFe (Scaled Agile Framework)",
          en: "Scaled Agile Framework",
        },
        role: {
          ar: "PI Planning",
          en: "PI Planning",
        },
        detail: {
          ar: "إطار واسع لمحافظ وبرامج وقطارات إصدار، قوي في منظمات كبيرة ومعرض للبيروقراطية.",
          en: "Broad framework for portfolios, programs, release trains; powerful in large orgs, prone to bureaucracy.",
        },
        examples: ["Scaled Agile Framework", "PI Planning"],
        hue: 35,
      },
      {
        id: "nexus",
        label: {
          ar: "Nexus (Nexus)",
          en: "Nexus",
        },
        role: {
          ar: "integration team",
          en: "integration team",
        },
        detail: {
          ar: "توسيع Scrum لثلاثة إلى تسعة فرق بهدف تكامل وفريق تكامل Nexus.",
          en: "Scaling Scrum for three to nine teams with integration goal and Nexus Integration Team.",
        },
        examples: ["Nexus", "integration team"],
        hue: 10,
      },
      {
        id: "architectural-runway",
        label: {
          ar: "مدرج المعمارية (Architectural Runway)",
          en: "Architectural Runway",
        },
        role: {
          ar: "platform runway",
          en: "platform runway",
        },
        detail: {
          ar: "قدرات تقنية جاهزة تسمح بميزات قريبة دون إعادة بناء كل مرة، توازن مع قيمة فورية.",
          en: "Ready technical capabilities enabling near features without rebuilding each time, balanced with immediate value.",
        },
        examples: ["Architectural Runway", "platform runway"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف مشترك (Shared Goal)",
          en: "1 · Shared Goal",
        },
        body: {
          ar: "منتج واحد واتجاه واحد.",
          en: "One product, one direction.",
        },
        nodeIndex: 1,
        payload: "product goal",
      },
      {
        title: {
          ar: "2 · فرق (Teams)",
          en: "2 · Teams",
        },
        body: {
          ar: "مستقرة متعددة مهارات.",
          en: "Stable cross-functional.",
        },
        nodeIndex: 3,
        payload: "teams",
      },
      {
        title: {
          ar: "3 · تكامل (Integration)",
          en: "3 · Integration",
        },
        body: {
          ar: "متكرر وآلي.",
          en: "Frequent and automated.",
        },
        nodeIndex: 3,
        payload: "integrated increment",
      },
      {
        title: {
          ar: "4 · تعلم (Learn)",
          en: "4 · Learn",
        },
        body: {
          ar: "اعتماديات تقل بالتصميم.",
          en: "Dependencies reduced by design.",
        },
        nodeIndex: 0,
        payload: "less waiting",
      },
    ],
  },
  "agile/traditional-hybrid-project-management": {
    title: {
      ar: "محاكاة إدارة المشاريع التقليدية والهجينة (Traditional and Hybrid Project Management Simulation)",
      en: "Traditional and Hybrid Project Management simulation",
    },
    intro: {
      ar: "استكشف عناصر إدارة المشاريع التقليدية والهجينة بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of traditional and hybrid project management by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "project-charter",
        label: {
          ar: "ميثاق المشروع (Project Charter)",
          en: "Project Charter",
        },
        role: {
          ar: "charter signed",
          en: "charter signed",
        },
        detail: {
          ar: "وثيقة تفويض تحدد غرضًا وراعيًا ومديرًا وحدودًا ومعايير نجاح عالية المستوى.",
          en: "Authorizing document defining purpose, sponsor, manager, boundaries, high-level success criteria.",
        },
        examples: ["Project Charter", "charter signed"],
        hue: 160,
      },
      {
        id: "work-breakdown-structure",
        label: {
          ar: "هيكل تجزئة العمل (Work Breakdown Structure)",
          en: "Work Breakdown Structure",
        },
        role: {
          ar: "WBS dictionary",
          en: "WBS dictionary",
        },
        detail: {
          ar: "تفكيك هرمي لنطاق المشروع إلى حزم عمل قابلة للإدارة والتقدير والمسؤولية.",
          en: "Hierarchical decomposition of project scope into manageable, estimable, ownable work packages.",
        },
        examples: ["Work Breakdown Structure", "WBS dictionary"],
        hue: 35,
      },
      {
        id: "critical-path",
        label: {
          ar: "المسار الحرج (Critical Path)",
          en: "Critical Path",
        },
        role: {
          ar: "zero float",
          en: "zero float",
        },
        detail: {
          ar: "أطول سلسلة اعتماديات تحدد أقصر زمن مشروع؛ تأخيرها يؤخر النهاية.",
          en: "Longest dependency chain determining shortest project duration; delaying it delays finish.",
        },
        examples: ["Critical Path", "zero float"],
        hue: 10,
      },
      {
        id: "earned-value",
        label: {
          ar: "القيمة المكتسبة (Earned Value)",
          en: "Earned Value",
        },
        role: {
          ar: "CPI SPI",
          en: "CPI SPI",
        },
        detail: {
          ar: "مقارنة قيمة العمل المنجز بالمخطط والتكلفة الفعلية لكشف انحراف جدول وميزانية.",
          en: "Comparing value of work done with planned and actual cost to reveal schedule and budget variance.",
        },
        examples: ["Earned Value", "CPI SPI"],
        hue: 300,
      },
      {
        id: "fixed-price-contract",
        label: {
          ar: "العقد ثابت السعر (Fixed-Price Contract)",
          en: "Fixed-Price Contract",
        },
        role: {
          ar: "fixed scope",
          en: "fixed scope",
        },
        detail: {
          ar: "نطاق وسعر متفقان، مناسب لعمل واضح ومخاطر مفهومة، خطير مع عدم يقين عالٍ.",
          en: "Agreed scope and price, fitting clear work and understood risk, dangerous with high uncertainty.",
        },
        examples: ["Fixed-Price Contract", "fixed scope"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ميثاق (Charter)",
          en: "1 · Charter",
        },
        body: {
          ar: "تفويض وحدود ونجاح.",
          en: "Authorization, boundaries, success.",
        },
        nodeIndex: 0,
        payload: "charter",
      },
      {
        title: {
          ar: "2 · نطاق (Scope)",
          en: "2 · Scope",
        },
        body: {
          ar: "WBS وحزم عمل.",
          en: "WBS and work packages.",
        },
        nodeIndex: 1,
        payload: "WBS",
      },
      {
        title: {
          ar: "3 · جدول (Schedule)",
          en: "3 · Schedule",
        },
        body: {
          ar: "مسار حرج واعتماديات.",
          en: "Critical path and dependencies.",
        },
        nodeIndex: 2,
        payload: "critical path",
      },
      {
        title: {
          ar: "4 · تحكم (Control)",
          en: "4 · Control",
        },
        body: {
          ar: "قيمة مكتسبة وتغيير.",
          en: "Earned value and change.",
        },
        nodeIndex: 3,
        payload: "CPI SPI",
      },
    ],
  },
  "agile/leadership-conflict-negotiation-change": {
    title: {
      ar: "محاكاة القيادة والخلاف والتفاوض والتغيير (Leadership, Conflict, Negotiation, and Change Simulation)",
      en: "Leadership, Conflict, Negotiation, and Change simulation",
    },
    intro: {
      ar: "استكشف عناصر القيادة والخلاف والتفاوض والتغيير بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of leadership, conflict, negotiation, and change by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "stack",
    nodes: [
      {
        id: "servant-leadership",
        label: {
          ar: "القيادة الخادمة (Servant Leadership)",
          en: "Servant Leadership",
        },
        role: {
          ar: "serve and clarify",
          en: "serve and clarify",
        },
        detail: {
          ar: "القائد يزيل عوائق ويطور الناس ويوضح غرضًا، لا يحتكر قرارات الفريق.",
          en: "Leader removes impediments, develops people, clarifies purpose, does not monopolize team decisions.",
        },
        examples: ["Servant Leadership", "serve and clarify"],
        hue: 35,
      },
      {
        id: "healthy-conflict",
        label: {
          ar: "الخلاف الصحي (Healthy Conflict)",
          en: "Healthy Conflict",
        },
        role: {
          ar: "disagree and commit",
          en: "disagree and commit",
        },
        detail: {
          ar: "اختلاف حول أفكار وأدلة مبكرًا يمنع قرارات ضعيفة وخلافًا شخصيًا متأخرًا.",
          en: "Early disagreement about ideas and evidence prevents weak decisions and late personal conflict.",
        },
        examples: ["Healthy Conflict", "disagree and commit"],
        hue: 10,
      },
      {
        id: "trade-off-negotiation",
        label: {
          ar: "التفاوض على المقايضة (Trade-Off Negotiation)",
          en: "Trade-Off Negotiation",
        },
        role: {
          ar: "options with costs",
          en: "options with costs",
        },
        detail: {
          ar: "عرض خيارات نطاق وتاريخ وجودة وسعة بآثارها بدل رفض أو قبول أعمى.",
          en: "Presenting scope, date, quality, capacity options with impacts instead of blind refusal or acceptance.",
        },
        examples: ["Trade-Off Negotiation", "options with costs"],
        hue: 300,
      },
      {
        id: "active-listening",
        label: {
          ar: "الاستماع النشط (Active Listening)",
          en: "Active Listening",
        },
        role: {
          ar: "interests not positions",
          en: "interests not positions",
        },
        detail: {
          ar: "فهم مصالح الطرف الآخر وقيوده قبل الرد، وتلخيص للتحقق من الفهم.",
          en: "Understanding other party interests and constraints before replying, summarizing to verify understanding.",
        },
        examples: ["Active Listening", "interests not positions"],
        hue: 265,
      },
      {
        id: "change-management",
        label: {
          ar: "إدارة التغيير (Change Management)",
          en: "Change Management",
        },
        role: {
          ar: "adoption curve",
          en: "adoption curve",
        },
        detail: {
          ar: "مساعدة الناس على انتقال سلوكي بتواصل ومشاركة وتدريب ودعم، لا إعلان فقط.",
          en: "Helping people through behavior transition with communication, participation, training, support, not announcement only.",
        },
        examples: ["Change Management", "adoption curve"],
        hue: 205,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · غرض (Purpose)",
          en: "1 · Purpose",
        },
        body: {
          ar: "وضوح لماذا وحدود.",
          en: "Clarity of why and boundaries.",
        },
        nodeIndex: 0,
        payload: "purpose",
      },
      {
        title: {
          ar: "2 · استماع (Listen)",
          en: "2 · Listen",
        },
        body: {
          ar: "مصالح وقيود قبل رد.",
          en: "Interests and constraints before reply.",
        },
        nodeIndex: 3,
        payload: "interests",
      },
      {
        title: {
          ar: "3 · خيارات (Options)",
          en: "3 · Options",
        },
        body: {
          ar: "مقايضات بآثار.",
          en: "Trade-offs with impacts.",
        },
        nodeIndex: 2,
        payload: "options",
      },
      {
        title: {
          ar: "4 · التزام (Commit)",
          en: "4 · Commit",
        },
        body: {
          ar: "قرار ومالك ومتابعة.",
          en: "Decision, owner, follow-up.",
        },
        nodeIndex: 1,
        payload: "commitment",
      },
    ],
  },
  "agile/portfolio-remote-ai-delivery": {
    title: {
      ar: "محاكاة المحفظة والعمل عن بعد والتسليم بمساعدة الذكاء الاصطناعي (Portfolio, Remote Work, and AI-Assisted Delivery Simulation)",
      en: "Portfolio, Remote Work, and AI-Assisted Delivery simulation",
    },
    intro: {
      ar: "استكشف عناصر المحفظة والعمل عن بعد والتسليم بمساعدة الذكاء الاصطناعي بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of portfolio, remote work, and ai-assisted delivery by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "tree",
    nodes: [
      {
        id: "portfolio-management",
        label: {
          ar: "إدارة المحفظة (Portfolio Management)",
          en: "Portfolio Management",
        },
        role: {
          ar: "stop starting",
          en: "stop starting",
        },
        detail: {
          ar: "اختيار وموازنة مشاريع ومنتجات بحسب استراتيجية وقدرة ومخاطر، لا قبول كل طلب.",
          en: "Selecting and balancing projects/products by strategy, capacity, risk, not accepting every request.",
        },
        examples: ["Portfolio Management", "stop starting"],
        hue: 10,
      },
      {
        id: "organizational-wip-limit",
        label: {
          ar: "حد العمل التنظيمي (Organizational WIP Limit)",
          en: "Organizational WIP Limit",
        },
        role: {
          ar: "max 5 initiatives",
          en: "max 5 initiatives",
        },
        detail: {
          ar: "سقف مبادرات جارية يحمي تركيز فرق وإنهاء قيمة بدل بدء كل شيء.",
          en: "Cap on active initiatives protecting team focus and finishing value instead of starting everything.",
        },
        examples: ["Organizational WIP Limit", "max 5 initiatives"],
        hue: 300,
      },
      {
        id: "asynchronous-collaboration",
        label: {
          ar: "التعاون غير المتزامن (Asynchronous Collaboration)",
          en: "Asynchronous Collaboration",
        },
        role: {
          ar: "write it down",
          en: "write it down",
        },
        detail: {
          ar: "قرارات ووثائق وتسجيلات تسمح بالتقدم دون اجتماع دائم عبر مناطق زمنية.",
          en: "Decisions, documents, recordings allowing progress without constant meetings across time zones.",
        },
        examples: ["Asynchronous Collaboration", "write it down"],
        hue: 265,
      },
      {
        id: "overlap-hours",
        label: {
          ar: "ساعات تداخل (Overlap Hours)",
          en: "Overlap Hours",
        },
        role: {
          ar: "2h overlap",
          en: "2h overlap",
        },
        detail: {
          ar: "وقت مشترك محدود للقرارات الحية والخلاف، يحمى من اجتماعات روتينية.",
          en: "Limited shared time for live decisions and conflict, protected from routine meetings.",
        },
        examples: ["Overlap Hours", "2h overlap"],
        hue: 205,
      },
      {
        id: "ai-assistant",
        label: {
          ar: "مساعد ذكاء اصطناعي (AI Assistant)",
          en: "AI Assistant",
        },
        role: {
          ar: "draft + review",
          en: "draft + review",
        },
        detail: {
          ar: "أداة لتوليد مسودات وتلخيص واختبارات وكود، تحتاج مراجعة بشرية وسياقًا وحدود خصوصية.",
          en: "Tool for drafts, summaries, tests, code, needing human review, context, privacy boundaries.",
        },
        examples: ["AI Assistant", "draft + review"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · استراتيجية (Strategy)",
          en: "1 · Strategy",
        },
        body: {
          ar: "اختيار مبادرات قليلة.",
          en: "Choose few initiatives.",
        },
        nodeIndex: 0,
        payload: "portfolio",
      },
      {
        title: {
          ar: "2 · قدرة (Capacity)",
          en: "2 · Capacity",
        },
        body: {
          ar: "حد عمل تنظيمي.",
          en: "Organizational WIP limit.",
        },
        nodeIndex: 1,
        payload: "WIP limit",
      },
      {
        title: {
          ar: "3 · تعاون (Collaborate)",
          en: "3 · Collaborate",
        },
        body: {
          ar: "غير متزامن مكتوب.",
          en: "Written async.",
        },
        nodeIndex: 2,
        payload: "async decisions",
      },
      {
        title: {
          ar: "4 · مساعدة (Assist)",
          en: "4 · Assist",
        },
        body: {
          ar: "ذكاء بمراجعة بشرية.",
          en: "AI with human review.",
        },
        nodeIndex: 4,
        payload: "AI draft",
      },
    ],
  },
  "agile/capstone-agile-project-simulation": {
    title: {
      ar: "محاكاة المشروع الختامي: محاكاة مشروع Agile كامل (Capstone: Full Agile Project Simulation Simulation)",
      en: "Capstone: Full Agile Project Simulation simulation",
    },
    intro: {
      ar: "استكشف عناصر المشروع الختامي: محاكاة مشروع Agile كامل بالنقر عليها، ثم شغّل الرحلة لترى كيف يتحول الدليل إلى قرار ثم إلى نتيجة قابلة للفحص.",
      en: "Explore the elements of capstone: full agile project simulation by clicking them, then play the journey to see evidence become a decision and then an inspectable result.",
    },
    layout: "branch",
    nodes: [
      {
        id: "capstone-product-charter",
        label: {
          ar: "ميثاق منتج ختامي (Capstone Product Charter)",
          en: "Capstone Product Charter",
        },
        role: {
          ar: "one-page charter",
          en: "one-page charter",
        },
        detail: {
          ar: "رؤية ومستخدم ونتيجة وحدود وافتراضات ومخاطر في صفحة واحدة توجه المشروع كله.",
          en: "Vision, user, outcome, boundaries, assumptions, risks on one page guiding whole project.",
        },
        examples: ["Capstone Product Charter", "one-page charter"],
        hue: 300,
      },
      {
        id: "four-sprint-plan",
        label: {
          ar: "خطة أربعة سبرنتات (Four-Sprint Plan)",
          en: "Four-Sprint Plan",
        },
        role: {
          ar: "4 sprint goals",
          en: "4 sprint goals",
        },
        detail: {
          ar: "هدف لكل سبرنت وزيادة عاملة ومراجعة وريترو، مع نطاق مرن وتاريخ تنبؤ احتمالي.",
          en: "Goal per Sprint, working increment, review, retro, flexible scope, probabilistic date forecast.",
        },
        examples: ["Four-Sprint Plan", "4 sprint goals"],
        hue: 265,
      },
      {
        id: "decision-and-risk-log",
        label: {
          ar: "سجل قرارات ومخاطر (Decision and Risk Log)",
          en: "Decision and Risk Log",
        },
        role: {
          ar: "RAID + decisions",
          en: "RAID + decisions",
        },
        detail: {
          ar: "قرارات ومقايضات ومخاطر واعتماديات بمالكين وأدلة، يظهر إدارة حقيقية لا سردًا.",
          en: "Decisions, trade-offs, risks, dependencies with owners and evidence, showing real management not narrative.",
        },
        examples: ["Decision and Risk Log", "RAID + decisions"],
        hue: 205,
      },
      {
        id: "balanced-metrics-board",
        label: {
          ar: "لوحة مقاييس متوازنة (Balanced Metrics Board)",
          en: "Balanced Metrics Board",
        },
        role: {
          ar: "balanced dashboard",
          en: "balanced dashboard",
        },
        detail: {
          ar: "DORA وتدفق ونتيجة منتج وصحة فريق بخط أساس وتفسير، لا رقم واحد.",
          en: "DORA, flow, product outcome, team health with baseline and interpretation, not one number.",
        },
        examples: ["Balanced Metrics Board", "balanced dashboard"],
        hue: 160,
      },
      {
        id: "progressive-launch",
        label: {
          ar: "إطلاق تدريجي (Progressive Launch)",
          en: "Progressive Launch",
        },
        role: {
          ar: "1% to 100%",
          en: "1% to 100%",
        },
        detail: {
          ar: "علم ميزة ونسب مستخدمين ومراقبة ومعايير إيقاف وتراجع ودعم جاهز.",
          en: "Feature flag, user percentages, monitoring, stop criteria, rollback, ready support.",
        },
        examples: ["Progressive Launch", "1% to 100%"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رؤية (Vision)",
          en: "1 · Vision",
        },
        body: {
          ar: "مستخدم ونتيجة واكتشاف.",
          en: "User, outcome, discovery.",
        },
        nodeIndex: 0,
        payload: "charter",
      },
      {
        title: {
          ar: "2 · سبرنتات (Sprints)",
          en: "2 · Sprints",
        },
        body: {
          ar: "أربعة أهداف وزيادات.",
          en: "Four goals and increments.",
        },
        nodeIndex: 1,
        payload: "increments",
      },
      {
        title: {
          ar: "3 · مقاييس (Metrics)",
          en: "3 · Metrics",
        },
        body: {
          ar: "جودة وتدفق ونتيجة.",
          en: "Quality, flow, outcome.",
        },
        nodeIndex: 3,
        payload: "dashboard",
      },
      {
        title: {
          ar: "4 · إطلاق (Launch)",
          en: "4 · Launch",
        },
        body: {
          ar: "تدريجي وروبرك بدليل.",
          en: "Progressive, rubric with evidence.",
        },
        nodeIndex: 5,
        payload: "100 rubric",
      },
    ],
  },
};
