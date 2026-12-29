import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every Software Testing & QA lesson. */
export const softwareTestingInteractives: Record<string, LessonInteractive> = {
  "software-testing/what-is-a-bug-what-is-a-test": {
    title: {
      ar: "محاكاة: رحلة خطأ من الإنسان إلى المستخدم (Bug Journey)",
      en: "Simulation: a bug's journey from human to user",
    },
    intro: {
      ar: "تتبّع خصم متجر سند من غلطة المبرمج حتى رؤيتها في السلة، وانقر كل عقدة.",
      en: "Follow the Sanad Store discount from the programmer's slip to the cart, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "error",
        label: {
          ar: "الخطأ البشري (Error)",
          en: "Human error",
        },
        role: {
          ar: "إنسان يغلط",
          en: "A human slips",
        },
        detail: {
          ar: "كتب المبرمج + بدل - في معادلة الخصم.",
          en: "The programmer wrote + instead of - in the discount formula.",
        },
        examples: ["+ instead of -"],
        hue: 160,
      },
      {
        id: "defect",
        label: {
          ar: "العيب (Defect)",
          en: "Defect",
        },
        role: {
          ar: "خلل في الكود",
          en: "Flaw in code",
        },
        detail: {
          ar: "المعادلة الخاطئة استقرت في الكود وتنتظر التنفيذ.",
          en: "The wrong formula settled in code, waiting to run.",
        },
        examples: ["price + discount"],
        hue: 205,
      },
      {
        id: "failure",
        label: {
          ar: "الفشل (Failure)",
          en: "Failure",
        },
        role: {
          ar: "المستخدم يرى الخطأ",
          en: "User sees it",
        },
        detail: {
          ar: "ظهر السعر 110 بدل 90 في سلة العميل.",
          en: "Price showed 110 instead of 90 in the customer's cart.",
        },
        examples: ["110 vs 90"],
        hue: 250,
      },
      {
        id: "test",
        label: {
          ar: "الاختبار (Test)",
          en: "Test",
        },
        role: {
          ar: "مقارنة منظمة",
          en: "Organized comparison",
        },
        detail: {
          ar: "حالة معروفة وخطوات ومتوقع 90 وفعلي 110 وحكم فاشل.",
          en: "Known state, steps, expected 90, actual 110, verdict fail.",
        },
        examples: ["expected 90", "actual 110"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الغلطة",
          en: "1 · The slip",
        },
        body: {
          ar: "علامة جمع بدل طرح أثناء كتابة المعادلة.",
          en: "A plus sign instead of minus while writing the formula.",
        },
        nodeIndex: 0,
        payload: "+",
      },
      {
        title: {
          ar: "2 · الاستقرار",
          en: "2 · It settles",
        },
        body: {
          ar: "العيب في الكود لا يظهر حتى يُنفَّذ مساره.",
          en: "The defect in code stays hidden until its path runs.",
        },
        nodeIndex: 1,
        payload: "defect",
      },
      {
        title: {
          ar: "3 · الظهور",
          en: "3 · It surfaces",
        },
        body: {
          ar: "عميل يطبق الخصم فيرى سعرًا أعلى.",
          en: "A customer applies the discount and sees a higher price.",
        },
        nodeIndex: 2,
        payload: "110",
      },
      {
        title: {
          ar: "4 · الكشف",
          en: "4 · Detection",
        },
        body: {
          ar: "الاختبار يقارن المتوقع بالفعلي فيعلن الفشل بدليل.",
          en: "The test compares expected vs actual and declares fail with evidence.",
        },
        nodeIndex: 3,
        payload: "FAIL",
      },
    ],
  },
  "software-testing/quality-sdlc-stlc-shift-left": {
    title: {
      ar: "محاكاة: إزاحة الاختبار يسارًا (Shift-Left Journey)",
      en: "Simulation: shifting testing left",
    },
    intro: {
      ar: "قارن اكتشاف غموض الخصم في المتطلبات مقابل اكتشافه بعد الإطلاق.",
      en: "Compare finding discount ambiguity in requirements vs after release.",
    },
    layout: "flow",
    nodes: [
      {
        id: "req",
        label: {
          ar: "المتطلبات (Requirements)",
          en: "Requirements",
        },
        role: {
          ar: "أرخص فحص",
          en: "Cheapest check",
        },
        detail: {
          ar: "سؤال ومثال عددي يصححان الفهم بدقائق.",
          en: "A question and numeric example fix understanding in minutes.",
        },
        examples: ["90 or 110?"],
        hue: 160,
      },
      {
        id: "design",
        label: {
          ar: "التصميم (Design)",
          en: "Design",
        },
        role: {
          ar: "رحلة المستخدم",
          en: "User journey",
        },
        detail: {
          ar: "مراجعة مكان الخصم وحالات الخطأ قبل البناء.",
          en: "Review discount placement and error states before building.",
        },
        examples: ["before payment"],
        hue: 205,
      },
      {
        id: "code",
        label: {
          ar: "البرمجة (Coding)",
          en: "Coding",
        },
        role: {
          ar: "اختبارات وحدة",
          en: "Unit tests",
        },
        detail: {
          ar: "فحص المعادلة أثناء كتابتها يكشف الجمع بدل الطرح.",
          en: "Checking the formula while writing catches plus vs minus.",
        },
        examples: ["assert 90"],
        hue: 250,
      },
      {
        id: "prod",
        label: {
          ar: "الإنتاج (Production)",
          en: "Production",
        },
        role: {
          ar: "أغلى اكتشاف",
          en: "Costliest discovery",
        },
        detail: {
          ar: "عميل يرى 110 فيبدأ الاعتذار والاسترداد والطوارئ.",
          en: "A customer sees 110; apologies, refunds, and emergencies begin.",
        },
        examples: ["refund", "hotfix"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال مبكر",
          en: "1 · Early question",
        },
        body: {
          ar: "على أي سعر يطبق الخصم؟ مثال واحد يحسم.",
          en: "On which price does the discount apply? One example settles it.",
        },
        nodeIndex: 0,
        payload: "example",
      },
      {
        title: {
          ar: "2 · مراجعة تصميم",
          en: "2 · Design review",
        },
        body: {
          ar: "الخصم يظهر قبل الدفع لا بعده.",
          en: "Discount shows before payment, not after.",
        },
        nodeIndex: 1,
        payload: "journey",
      },
      {
        title: {
          ar: "3 · اختبار وحدة",
          en: "3 · Unit test",
        },
        body: {
          ar: "المعادلة تُفحص فور كتابتها.",
          en: "The formula is checked as written.",
        },
        nodeIndex: 2,
        payload: "PASS",
      },
      {
        title: {
          ar: "4 · لو تأخرنا",
          en: "4 · If we delay",
        },
        body: {
          ar: "الاكتشاف عند العميل هو الأغلى دائمًا.",
          en: "Discovery at the customer is always costliest.",
        },
        nodeIndex: 3,
        payload: "110!",
      },
    ],
  },
  "software-testing/tester-tools-setup-environment": {
    title: {
      ar: "محاكاة: صندوق أدوات المختبر (Tester Toolbox)",
      en: "Simulation: the tester toolbox",
    },
    intro: {
      ar: "كل أداة لطبقة: صفحة ومنطق وواجهة برمجة ومتصفح، وانقر كل عقدة.",
      en: "Each tool for a layer: page, logic, API, browser; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "devtools",
        label: {
          ar: "أدوات المطور (DevTools)",
          en: "DevTools",
        },
        role: {
          ar: "عينا المتصفح",
          en: "Browser eyes",
        },
        detail: {
          ar: "شبكة ووحدة تحكم وعناصر صفحة كما حدثت فعلًا.",
          en: "Network, console, and page elements as they really happened.",
        },
        examples: ["Network", "Console"],
        hue: 160,
      },
      {
        id: "pytest",
        label: {
          ar: "pytest",
          en: "pytest",
        },
        role: {
          ar: "فحص المنطق",
          en: "Logic checks",
        },
        detail: {
          ar: "دوال اختبار صغيرة بـassert تحكم على الدوال والحسابات.",
          en: "Small test functions with assert judging functions and math.",
        },
        examples: ["assert == 90"],
        hue: 205,
      },
      {
        id: "postman",
        label: {
          ar: "Postman",
          en: "Postman",
        },
        role: {
          ar: "فحص API",
          en: "API checks",
        },
        detail: {
          ar: "طلبات وردود واجهة البرمجة دون واجهة بشرية.",
          en: "API requests and responses without a human UI.",
        },
        examples: ["GET /products"],
        hue: 250,
      },
      {
        id: "playwright",
        label: {
          ar: "Playwright",
          en: "Playwright",
        },
        role: {
          ar: "أتمتة متصفح",
          en: "Browser automation",
        },
        detail: {
          ar: "فتح وضغط وكتابة كالمستخدم في رحلات كاملة.",
          en: "Open, click, and type like a user in full journeys.",
        },
        examples: ["click Add to cart"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · انظر",
          en: "1 · Look",
        },
        body: {
          ar: "DevTools تكشف الطلب والخطأ في المتصفح.",
          en: "DevTools reveals the request and error in the browser.",
        },
        nodeIndex: 0,
        payload: "Network",
      },
      {
        title: {
          ar: "2 · احسب",
          en: "2 · Compute",
        },
        body: {
          ar: "pytest يتأكد أن الخصم تسعون.",
          en: "pytest verifies the discount is ninety.",
        },
        nodeIndex: 1,
        payload: "assert",
      },
      {
        title: {
          ar: "3 · اطلب",
          en: "3 · Request",
        },
        body: {
          ar: "Postman يسأل الخادم مباشرة دون صفحة.",
          en: "Postman asks the server directly, no page.",
        },
        nodeIndex: 2,
        payload: "API",
      },
      {
        title: {
          ar: "4 · تصرف كمستخدم",
          en: "4 · Act as user",
        },
        body: {
          ar: "Playwright ينفذ رحلة الشراء كاملة.",
          en: "Playwright runs the full purchase journey.",
        },
        nodeIndex: 3,
        payload: "E2E",
      },
    ],
  },
  "software-testing/first-test-case-anatomy": {
    title: {
      ar: "محاكاة: تشريح حالة اختبار (Test Case Anatomy)",
      en: "Simulation: anatomy of a test case",
    },
    intro: {
      ar: "من الشروط المسبقة إلى الحكم والدليل في حالة دخول متجر سند.",
      en: "From preconditions to verdict and evidence in the Sanad Store login case.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pre",
        label: {
          ar: "الشروط المسبقة (Preconditions)",
          en: "Preconditions",
        },
        role: {
          ar: "نقطة بداية معروفة",
          en: "Known start",
        },
        detail: {
          ar: "حساب تجريبي وسلة فارغة وبيئة QA.",
          en: "Test account, empty cart, QA environment.",
        },
        examples: ["sara@test.example"],
        hue: 160,
      },
      {
        id: "steps",
        label: {
          ar: "الخطوات (Steps)",
          en: "Steps",
        },
        role: {
          ar: "فعل واحد مرقم",
          en: "One numbered action",
        },
        detail: {
          ar: "افتح، أدخل، اضغط؛ كل خطوة فعل واحد.",
          en: "Open, enter, click; one action per step.",
        },
        examples: ["1 open", "2 enter", "3 click"],
        hue: 205,
      },
      {
        id: "expected",
        label: {
          ar: "المتوقع (Expected)",
          en: "Expected",
        },
        role: {
          ar: "قابل للملاحظة",
          en: "Observable",
        },
        detail: {
          ar: "اسم سارة وعدد سلة صفر في الصفحة الرئيسية.",
          en: "Name Sara and cart count zero on home page.",
        },
        examples: ["cart = 0"],
        hue: 250,
      },
      {
        id: "verdict",
        label: {
          ar: "الحكم والدليل (Verdict)",
          en: "Verdict & evidence",
        },
        role: {
          ar: "ناجح/فاشل/محظور",
          en: "Pass/fail/blocked",
        },
        detail: {
          ar: "حكم مسجل مع بيئة وبناء ودليل قابل للفحص.",
          en: "Recorded verdict with environment, build, checkable evidence.",
        },
        examples: ["PASS", "build 1.4.2"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابدأ معروفًا",
          en: "1 · Start known",
        },
        body: {
          ar: "حالة بداية ثابتة تجعل المقارنة ممكنة.",
          en: "A fixed start state makes comparison possible.",
        },
        nodeIndex: 0,
        payload: "precondition",
      },
      {
        title: {
          ar: "2 · نفّذ مرقمًا",
          en: "2 · Execute numbered",
        },
        body: {
          ar: "خطوات بفعل واحد يعيدها أي زميل.",
          en: "One-action steps any teammate can repeat.",
        },
        nodeIndex: 1,
        payload: "steps",
      },
      {
        title: {
          ar: "3 · قارن",
          en: "3 · Compare",
        },
        body: {
          ar: "الفعلي أمام المتوقع المكتوب قبل التنفيذ.",
          en: "Actual against expected written before execution.",
        },
        nodeIndex: 2,
        payload: "expected",
      },
      {
        title: {
          ar: "4 · احكم بدليل",
          en: "4 · Judge with evidence",
        },
        body: {
          ar: "حكم من الأربعة مع دليل لا انطباع.",
          en: "One of four verdicts with evidence, not impression.",
        },
        nodeIndex: 3,
        payload: "PASS",
      },
    ],
  },
  "software-testing/test-plan-strategy-risk-traceability": {
    title: {
      ar: "محاكاة: من الخطر إلى قرار الإطلاق (Risk to Release)",
      en: "Simulation: from risk to release decision",
    },
    intro: {
      ar: "رتب المخاطر، تتبع المتطلبات، ثم قرر الإطلاق بمعايير صريحة.",
      en: "Rank risks, trace requirements, then decide release by explicit criteria.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scope",
        label: {
          ar: "النطاق (Scope)",
          en: "Scope",
        },
        role: {
          ar: "داخل وخارج",
          en: "In and out",
        },
        detail: {
          ar: "ما يختبر وما يستبعد بقرار ومبرر ومالك.",
          en: "What is tested and excluded by decision, reason, owner.",
        },
        examples: ["in: discount", "out: redesign"],
        hue: 160,
      },
      {
        id: "risk",
        label: {
          ar: "المخاطر (Risks)",
          en: "Risks",
        },
        role: {
          ar: "احتمال × أثر",
          en: "Likelihood x impact",
        },
        detail: {
          ar: "الدفع والخصم أولًا، لون الزر أخيرًا.",
          en: "Payment and discount first, button color last.",
        },
        examples: ["payment 15"],
        hue: 205,
      },
      {
        id: "trace",
        label: {
          ar: "التتبع (Traceability)",
          en: "Traceability",
        },
        role: {
          ar: "متطلب-حالة-نتيجة",
          en: "Requirement-case-result",
        },
        detail: {
          ar: "لا متطلب بلا حالة يضيع بصمت.",
          en: "No requirement without a case is lost silently.",
        },
        examples: ["REQ -> TC PASS"],
        hue: 250,
      },
      {
        id: "gate",
        label: {
          ar: "قرار الإطلاق (Go/No-Go)",
          en: "Go/No-Go",
        },
        role: {
          ar: "معايير خروج",
          en: "Exit criteria",
        },
        detail: {
          ar: "حرجة ناجحة ولا مانع وخطر مقبول من مالكه.",
          en: "Critical pass, no blockers, risk accepted by its owner.",
        },
        examples: ["GO / NO-GO"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حدد",
          en: "1 · Scope",
        },
        body: {
          ar: "داخل وخارج صراحة قبل أي حالة.",
          en: "In and out explicitly before any case.",
        },
        nodeIndex: 0,
        payload: "scope",
      },
      {
        title: {
          ar: "2 · رتب",
          en: "2 · Rank",
        },
        body: {
          ar: "الجهد الأعمق لأعلى خطر.",
          en: "Deepest effort to highest risk.",
        },
        nodeIndex: 1,
        payload: "risk",
      },
      {
        title: {
          ar: "3 · تتبع",
          en: "3 · Trace",
        },
        body: {
          ar: "كل متطلب له حالة ونتيجة.",
          en: "Every requirement has a case and result.",
        },
        nodeIndex: 2,
        payload: "matrix",
      },
      {
        title: {
          ar: "4 · قرر",
          en: "4 · Decide",
        },
        body: {
          ar: "إطلاق بمعايير لا بضغط موعد.",
          en: "Release by criteria, not deadline pressure.",
        },
        nodeIndex: 3,
        payload: "GO?",
      },
    ],
  },
  "software-testing/levels-of-testing-pyramid": {
    title: {
      ar: "محاكاة: هرم الاختبار (Test Pyramid)",
      en: "Simulation: the test pyramid",
    },
    intro: {
      ar: "من دالة خصم صغيرة إلى رضا مالك المتجر، مستوى فوق مستوى.",
      en: "From a small discount function to store owner satisfaction, level by level.",
    },
    layout: "stack",
    nodes: [
      {
        id: "unit",
        label: {
          ar: "الوحدة (Unit)",
          en: "Unit",
        },
        role: {
          ar: "قطعة وحدها",
          en: "Piece alone",
        },
        detail: {
          ar: "دالة خصم تفحص بثوانٍ ومكان فشل دقيق.",
          en: "Discount function checked in seconds, precise failure.",
        },
        examples: ["assert 90"],
        hue: 160,
      },
      {
        id: "integration",
        label: {
          ar: "التكامل (Integration)",
          en: "Integration",
        },
        role: {
          ar: "أجزاء تتفاهم",
          en: "Parts agree",
        },
        detail: {
          ar: "طلب وقاعدة ومخزون ودفع تجريبي بعقود صحيحة.",
          en: "Order, database, stock, test payment with correct contracts.",
        },
        examples: ["order -> DB"],
        hue: 205,
      },
      {
        id: "system",
        label: {
          ar: "النظام (System)",
          en: "System",
        },
        role: {
          ar: "منتج كامل",
          en: "Whole product",
        },
        detail: {
          ar: "رحلة شراء كاملة في بيئة تشبه الإنتاج.",
          en: "Full purchase journey in production-like environment.",
        },
        examples: ["search -> confirm"],
        hue: 250,
      },
      {
        id: "acceptance",
        label: {
          ar: "القبول (Acceptance)",
          en: "Acceptance",
        },
        role: {
          ar: "رضا العمل",
          en: "Business satisfaction",
        },
        detail: {
          ar: "مالك المتجر يجرب حملة موسمية بمعاييره.",
          en: "Store owner tries a seasonal campaign by their criteria.",
        },
        examples: ["SEASON10"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القاعدة",
          en: "1 · Base",
        },
        body: {
          ar: "وحدات كثيرة سريعة لقواعد الخصم والضريبة.",
          en: "Many fast units for discount and tax rules.",
        },
        nodeIndex: 0,
        payload: "unit",
      },
      {
        title: {
          ar: "2 · الوسط",
          en: "2 · Middle",
        },
        body: {
          ar: "تكامل يثبت تعاون الطلب والدفع والمخزون.",
          en: "Integration proves order, payment, stock cooperate.",
        },
        nodeIndex: 1,
        payload: "integration",
      },
      {
        title: {
          ar: "3 · الرحلة",
          en: "3 · Journey",
        },
        body: {
          ar: "نظام يثبت شراءً كاملًا من الخارج.",
          en: "System proves a complete purchase from outside.",
        },
        nodeIndex: 2,
        payload: "system",
      },
      {
        title: {
          ar: "4 · الرضا",
          en: "4 · Satisfaction",
        },
        body: {
          ar: "قبول يثبت قيمة الحملة لمالك المتجر.",
          en: "Acceptance proves campaign value to the owner.",
        },
        nodeIndex: 3,
        payload: "acceptance",
      },
    ],
  },
  "software-testing/types-of-testing-functional-nonfunctional": {
    title: {
      ar: "محاكاة: أنواع الاختبار في يوم عمل (Test Types in a Workday)",
      en: "Simulation: test types in a workday",
    },
    intro: {
      ar: "من بوابة دخان الصباح إلى استكشاف مجهول المساء في متجر سند.",
      en: "From morning smoke gate to evening unknown exploration in Sanad Store.",
    },
    layout: "flow",
    nodes: [
      {
        id: "smoke",
        label: {
          ar: "الدخان (Smoke)",
          en: "Smoke",
        },
        role: {
          ar: "بوابة بناء",
          en: "Build gate",
        },
        detail: {
          ar: "فتح ودخول وسلة ودفع سطحيًا قبل أي تفصيل.",
          en: "Open, login, cart, checkout shallowly before detail.",
        },
        examples: ["BUILD ACCEPTED"],
        hue: 160,
      },
      {
        id: "functional",
        label: {
          ar: "الوظيفي (Functional)",
          en: "Functional",
        },
        role: {
          ar: "ماذا يفعل",
          en: "What it does",
        },
        detail: {
          ar: "خصم ودفع وبحث وفق المتطلبات بحالات مكتوبة.",
          en: "Discount, payment, search per requirements in written cases.",
        },
        examples: ["total = 90"],
        hue: 205,
      },
      {
        id: "regression",
        label: {
          ar: "التراجع (Regression)",
          en: "Regression",
        },
        role: {
          ar: "ذاكرة الفريق",
          en: "Team memory",
        },
        detail: {
          ar: "عيوب سابقة ورحلات حرجة تعاد بعد كل تغيير.",
          en: "Past defects and critical journeys rerun after each change.",
        },
        examples: ["discount-110-bug"],
        hue: 250,
      },
      {
        id: "exploratory",
        label: {
          ar: "الاستكشافي (Exploratory)",
          en: "Exploratory",
        },
        role: {
          ar: "صيد المجهول",
          en: "Hunting unknown",
        },
        detail: {
          ar: "ميثاق تكديس قسائم بزمن وملاحظات وتقرير.",
          en: "Coupon-stacking charter with timebox, notes, report.",
        },
        examples: ["charter 60m"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اقبل البناء",
          en: "1 · Accept build",
        },
        body: {
          ar: "دخان سريع يقرر أن البناء حي.",
          en: "Quick smoke decides the build is alive.",
        },
        nodeIndex: 0,
        payload: "smoke",
      },
      {
        title: {
          ar: "2 · افحص الوظيفة",
          en: "2 · Check function",
        },
        body: {
          ar: "حالات مكتوبة للخصم والدفع والبحث.",
          en: "Written cases for discount, payment, search.",
        },
        nodeIndex: 1,
        payload: "functional",
      },
      {
        title: {
          ar: "3 · احم القديم",
          en: "3 · Protect old",
        },
        body: {
          ar: "تراجع يمنع كسر ما كان يعمل.",
          en: "Regression prevents breaking what worked.",
        },
        nodeIndex: 2,
        payload: "regression",
      },
      {
        title: {
          ar: "4 · استكشف",
          en: "4 · Explore",
        },
        body: {
          ar: "ميثاق يصطاد تركيبات لم تخطر لحالة.",
          en: "Charter hunts combinations no case imagined.",
        },
        nodeIndex: 3,
        payload: "exploratory",
      },
    ],
  },
  "software-testing/test-design-equivalence-boundary-decision-state": {
    title: {
      ar: "محاكاة: تصميم حالات ذكية (Smart Test Design)",
      en: "Simulation: smart test design",
    },
    intro: {
      ar: "من نطاق قسيمة واسع إلى حالات قليلة محسوبة تصطاد عيوب الأطراف والتركيبات والحالات.",
      en: "From a wide coupon range to few counted cases hunting edge, combination, and state defects.",
    },
    layout: "flow",
    nodes: [
      {
        id: "equiv",
        label: {
          ar: "التكافؤ (Equivalence)",
          en: "Equivalence",
        },
        role: {
          ar: "ممثل لكل مجموعة",
          en: "Representative per group",
        },
        detail: {
          ar: "صالح وتحت وفوق بثلاث حالات ممثلة.",
          en: "Valid, below, above in three representative cases.",
        },
        examples: ["25", "0", "51"],
        hue: 160,
      },
      {
        id: "boundary",
        label: {
          ar: "الحدود (Boundaries)",
          en: "Boundaries",
        },
        role: {
          ar: "قبل وعند وبعد",
          en: "Before, at, after",
        },
        detail: {
          ar: "ست قيم حدية تصطاد عيوب المقارنة.",
          en: "Six boundary values hunt comparison defects.",
        },
        examples: ["0,1,2", "49,50,51"],
        hue: 205,
      },
      {
        id: "decision",
        label: {
          ar: "جدول القرار (Decision)",
          en: "Decision table",
        },
        role: {
          ar: "تركيبات شروط",
          en: "Condition combinations",
        },
        detail: {
          ar: "ثماني تركيبات قسيمة ومخفض ومسجل بأفعالها.",
          en: "Eight coupon/discounted/registered combinations with actions.",
        },
        examples: ["2^3 = 8"],
        hue: 250,
      },
      {
        id: "state",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "مسموح وممنوع",
          en: "Allowed and forbidden",
        },
        detail: {
          ar: "طلب من سلة إلى تسليم وإلغاء ممنوع بعده.",
          en: "Order cart to delivery, forbidden cancel after.",
        },
        examples: ["paid -> shipped"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قسّم",
          en: "1 · Partition",
        },
        body: {
          ar: "مجموعات متشابهة بممثل لكل منها.",
          en: "Similar groups with a representative each.",
        },
        nodeIndex: 0,
        payload: "groups",
      },
      {
        title: {
          ar: "2 · حدّد",
          en: "2 · Boundaries",
        },
        body: {
          ar: "أطراف النطاق قبل وعند وبعد.",
          en: "Range edges before, at, after.",
        },
        nodeIndex: 1,
        payload: "edges",
      },
      {
        title: {
          ar: "3 · ركّب",
          en: "3 · Combine",
        },
        body: {
          ar: "جدول قرار لا يفوت تركيبة.",
          en: "Decision table misses no combination.",
        },
        nodeIndex: 2,
        payload: "8 combos",
      },
      {
        title: {
          ar: "4 · انتقل",
          en: "4 · Transition",
        },
        body: {
          ar: "ممنوعات حالة الطلب تحرس المال.",
          en: "Forbidden order transitions guard money.",
        },
        nodeIndex: 3,
        payload: "states",
      },
    ],
  },
  "software-testing/unit-testing-pytest-aaa-fixtures-mocks-coverage": {
    title: {
      ar: "محاكاة: اختبار وحدة معزول (Isolated Unit Test)",
      en: "Simulation: an isolated unit test",
    },
    intro: {
      ar: "ترتيب وفعل وتأكيد حول دالة خصم، وبدائل تحرس الحدود البطيئة.",
      en: "Arrange, act, assert around a discount function, doubles guarding slow boundaries.",
    },
    layout: "flow",
    nodes: [
      {
        id: "arrange",
        label: {
          ar: "الترتيب (Arrange)",
          en: "Arrange",
        },
        role: {
          ar: "بيانات وحالة",
          en: "Data and state",
        },
        detail: {
          ar: "سعر وقسيمة وتجهيزة سلة نظيفة لكل اختبار.",
          en: "Price, coupon, clean cart fixture per test.",
        },
        examples: ["price=100"],
        hue: 160,
      },
      {
        id: "act",
        label: {
          ar: "الفعل (Act)",
          en: "Act",
        },
        role: {
          ar: "استدعاء واحد",
          en: "One call",
        },
        detail: {
          ar: "استدعاء دالة الخصم مرة بسلوك واحد مقصود.",
          en: "One discount call with one intended behavior.",
        },
        examples: ["total(100, 0.60)"],
        hue: 205,
      },
      {
        id: "assert",
        label: {
          ar: "التأكيد (Assert)",
          en: "Assert",
        },
        role: {
          ar: "قيمة عمل دقيقة",
          en: "Exact business value",
        },
        detail: {
          ar: "إجمالي خمسون بسقف خصم، لا مجرد وجود قيمة.",
          en: "Total fifty by cap, not mere existence.",
        },
        examples: ["== 50"],
        hue: 250,
      },
      {
        id: "double",
        label: {
          ar: "البدائل (Doubles)",
          en: "Doubles",
        },
        role: {
          ar: "عزل حدود",
          en: "Boundary isolation",
        },
        detail: {
          ar: "دفع ووقت وشبكة ببدائل حتمية سريعة.",
          en: "Payment, time, network as fast deterministic doubles.",
        },
        examples: ["FakeStock"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رتّب",
          en: "1 · Arrange",
        },
        body: {
          ar: "حالة نظيفة معروفة بلا بقايا اختبار سابق.",
          en: "Clean known state, no previous test leftovers.",
        },
        nodeIndex: 0,
        payload: "arrange",
      },
      {
        title: {
          ar: "2 · افعل",
          en: "2 · Act",
        },
        body: {
          ar: "استدعاء واحد لسلوك واحد مسمى.",
          en: "One call for one named behavior.",
        },
        nodeIndex: 1,
        payload: "act",
      },
      {
        title: {
          ar: "3 · تأكد",
          en: "3 · Assert",
        },
        body: {
          ar: "قيمة عمل دقيقة وحدود وسلبية.",
          en: "Exact business value, boundaries, negatives.",
        },
        nodeIndex: 2,
        payload: "assert",
      },
      {
        title: {
          ar: "4 · اعزل",
          en: "4 · Isolate",
        },
        body: {
          ar: "بدائل تمنع التقلب والبطء والخطر.",
          en: "Doubles prevent flakiness, slowness, danger.",
        },
        nodeIndex: 3,
        payload: "fake",
      },
    ],
  },
  "software-testing/integration-contract-testing-flaky": {
    title: {
      ar: "محاكاة: تعاون الأجزاء وعقودها (Parts Cooperating)",
      en: "Simulation: parts cooperating and their contracts",
    },
    intro: {
      ar: "طلب يحفظ ويقرأ، وعقد شكل يحرس فريقين، ومتقلب يشخص لا يتجاهل.",
      en: "An order saved and read, a shape contract guarding two teams, flaky diagnosed not ignored.",
    },
    layout: "flow",
    nodes: [
      {
        id: "orders",
        label: {
          ar: "خدمة الطلبات (Orders)",
          en: "Order service",
        },
        role: {
          ar: "تحفظ طلبًا",
          en: "Saves order",
        },
        detail: {
          ar: "تكتب طلبًا بإجمالي وحالة في قاعدة QA نظيفة.",
          en: "Writes order with total and status to clean QA database.",
        },
        examples: ["order 101"],
        hue: 160,
      },
      {
        id: "db",
        label: {
          ar: "قاعدة البيانات (Database)",
          en: "Database",
        },
        role: {
          ar: "ذاكرة مشتركة",
          en: "Shared memory",
        },
        detail: {
          ar: "شكل حقول وأنواع يجب أن يتفق عليه الكاتب والقارئ.",
          en: "Field shape and types writer and reader must agree on.",
        },
        examples: ["total: number"],
        hue: 205,
      },
      {
        id: "shipping",
        label: {
          ar: "خدمة الشحن (Shipping)",
          en: "Shipping service",
        },
        role: {
          ar: "تقرأ كما كتب",
          en: "Reads as written",
        },
        detail: {
          ar: "ترى إجمالي تسعين وحالة مدفوع بلا تحويل خاطئ.",
          en: "Sees total ninety and paid status, no wrong conversion.",
        },
        examples: ["90 paid"],
        hue: 250,
      },
      {
        id: "contract",
        label: {
          ar: "العقد (Contract)",
          en: "Contract",
        },
        role: {
          ar: "اتفاق شكل",
          en: "Shape agreement",
        },
        detail: {
          ar: "حقول وأنواع وقيم مسموحة تختبر آليًا بين فريقين.",
          en: "Fields, types, allowed values auto-tested between teams.",
        },
        examples: ["currency EGP"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · احفظ",
          en: "1 · Save",
        },
        body: {
          ar: "طلب يكتب في قاعدة نظيفة معزولة.",
          en: "Order written to clean isolated database.",
        },
        nodeIndex: 0,
        payload: "save",
      },
      {
        title: {
          ar: "2 · اتفق",
          en: "2 · Agree",
        },
        body: {
          ar: "شكل حقول وأنواع موثق ومختبر.",
          en: "Field shape and types documented and tested.",
        },
        nodeIndex: 3,
        payload: "contract",
      },
      {
        title: {
          ar: "3 · اقرأ",
          en: "3 · Read",
        },
        body: {
          ar: "شحن يقرأ ما كتب بلا فقد.",
          en: "Shipping reads what was written, no loss.",
        },
        nodeIndex: 2,
        payload: "read",
      },
      {
        title: {
          ar: "4 · ثق بالإشارة",
          en: "4 · Trust signal",
        },
        body: {
          ar: "متقلب يشخص ويحجر بمهلة لا يتجاهل.",
          en: "Flaky diagnosed and quarantined with deadline, not ignored.",
        },
        nodeIndex: 1,
        payload: "deterministic",
      },
    ],
  },
  "software-testing/api-testing-postman-rest-status-schema": {
    title: {
      ar: "محاكاة: رحلة طلب API (API Request Journey)",
      en: "Simulation: an API request journey",
    },
    intro: {
      ar: "طلب HTTP من Postman إلى خادم متجر سند ورد برمز ومخطط ومعنى عمل.",
      en: "HTTP request from Postman to Sanad Store server, response with code, schema, business meaning.",
    },
    layout: "flow",
    nodes: [
      {
        id: "client",
        label: {
          ar: "العميل (Client)",
          en: "Client",
        },
        role: {
          ar: "Postman أو pytest",
          en: "Postman or pytest",
        },
        detail: {
          ar: "يرسل طريقة وعنوانًا وترويسات وجسم JSON معروفًا.",
          en: "Sends method, URL, headers, known JSON body.",
        },
        examples: ["POST /orders"],
        hue: 160,
      },
      {
        id: "guard",
        label: {
          ar: "الحارس (Auth Guard)",
          en: "Auth guard",
        },
        role: {
          ar: "مصادقة وتفويض وملكية",
          en: "AuthN, AuthZ, ownership",
        },
        detail: {
          ar: "بلا رمز 401، بلا صلاحية 403، مورد غيرك مرفوض.",
          en: "No token 401, no permission 403, other's resource rejected.",
        },
        examples: ["401", "403"],
        hue: 205,
      },
      {
        id: "server",
        label: {
          ar: "الخادم (Server)",
          en: "Server",
        },
        role: {
          ar: "منطق وبيانات",
          en: "Logic and data",
        },
        detail: {
          ar: "يتحقق مدخلات ويحسب إجماليًا ويحفظ طلبًا مرة واحدة.",
          en: "Validates inputs, computes total, saves order once.",
        },
        examples: ["total 180"],
        hue: 250,
      },
      {
        id: "response",
        label: {
          ar: "الرد (Response)",
          en: "Response",
        },
        role: {
          ar: "رمز ومخطط ومعنى",
          en: "Code, schema, meaning",
        },
        detail: {
          ar: "201 ومعرف وحقول صحيحة الأنواع وقيم عمل صحيحة.",
          en: "201, id, correct field types, correct business values.",
        },
        examples: ["201", "id 101"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اطلب",
          en: "1 · Request",
        },
        body: {
          ar: "POST طلب بكمية وقسيمة معروفة في QA.",
          en: "POST order with known quantity and coupon in QA.",
        },
        nodeIndex: 0,
        payload: "POST",
      },
      {
        title: {
          ar: "2 · احرس",
          en: "2 · Guard",
        },
        body: {
          ar: "هوية وصلاحية وملكية تتحقق قبل منطق.",
          en: "Identity, permission, ownership checked before logic.",
        },
        nodeIndex: 1,
        payload: "auth",
      },
      {
        title: {
          ar: "3 · عالج",
          en: "3 · Process",
        },
        body: {
          ar: "خادم يحسب ويحفظ وينقص مخزونًا مرة.",
          en: "Server computes, saves, decrements stock once.",
        },
        nodeIndex: 2,
        payload: "logic",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "رمز ومخطط وإجمالي وحالة تقارن بمتوقع.",
          en: "Code, schema, total, status compared with expected.",
        },
        nodeIndex: 3,
        payload: "201",
      },
    ],
  },
  "software-testing/ui-e2e-playwright-locators-pom-traces": {
    title: {
      ar: "محاكاة: رحلة شراء E2E (Purchase Journey)",
      en: "Simulation: E2E purchase journey",
    },
    intro: {
      ar: "متصفح حقيقي ومحددات دلالية ومحطات تأكيد من دخول إلى إجمالي سلة.",
      en: "Real browser, semantic locators, assertion stations from login to cart total.",
    },
    layout: "flow",
    nodes: [
      {
        id: "login",
        label: {
          ar: "الدخول (Login)",
          en: "Login",
        },
        role: {
          ar: "تسميات حقول",
          en: "Field labels",
        },
        detail: {
          ar: "بريد وكلمة مرور بتسميات دلالية وزر باسم مفهوم.",
          en: "Email and password by semantic labels, button with clear name.",
        },
        examples: ["get_by_label"],
        hue: 160,
      },
      {
        id: "product",
        label: {
          ar: "المنتج (Product)",
          en: "Product",
        },
        role: {
          ar: "زر بدور واسم",
          en: "Button role/name",
        },
        detail: {
          ar: "إضافة إلى السلة كما يراها مستخدم وقارئ شاشة.",
          en: "Add to cart as user and screen reader see it.",
        },
        examples: ["get_by_role"],
        hue: 205,
      },
      {
        id: "cart",
        label: {
          ar: "السلة (Cart)",
          en: "Cart",
        },
        role: {
          ar: "إجمالي مؤكد",
          en: "Asserted total",
        },
        detail: {
          ar: "عدد وإجمالي بعد خصم بمحطة تأكيد مرئية.",
          en: "Count and after-discount total at a visible assertion station.",
        },
        examples: ["total 90"],
        hue: 250,
      },
      {
        id: "trace",
        label: {
          ar: "التتبع (Trace)",
          en: "Trace",
        },
        role: {
          ar: "تشخيص فشل",
          en: "Failure diagnosis",
        },
        detail: {
          ar: "خطوات ولقطات وشبكة تعيد تشغيل أي كسر بصريًا.",
          en: "Steps, screenshots, network replay any break visually.",
        },
        examples: ["trace.zip"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ادخل",
          en: "1 · Log in",
        },
        body: {
          ar: "دخول دلالي يظهر اسم مستخدم محطة تأكيد.",
          en: "Semantic login, user name as assertion station.",
        },
        nodeIndex: 0,
        payload: "login",
      },
      {
        title: {
          ar: "2 · أضف",
          en: "2 · Add",
        },
        body: {
          ar: "زر دور واسم ينتظر تلقائيًا ثم يضغط.",
          en: "Role/name button auto-waits then clicks.",
        },
        nodeIndex: 1,
        payload: "click",
      },
      {
        title: {
          ar: "3 · تأكد",
          en: "3 · Assert",
        },
        body: {
          ar: "إجمالي سلة تسعون بعد خصم ظاهرًا.",
          en: "Cart total ninety after discount, visible.",
        },
        nodeIndex: 2,
        payload: "90",
      },
      {
        title: {
          ar: "4 · شخّص",
          en: "4 · Diagnose",
        },
        body: {
          ar: "تتبع عند فشل يصنف سببًا بدليل.",
          en: "Trace on failure classifies cause with evidence.",
        },
        nodeIndex: 3,
        payload: "trace",
      },
    ],
  },
  "software-testing/compatibility-mobile-responsive-browsers-devices": {
    title: {
      ar: "محاكاة: مصفوفة توافق ذكية (Smart Compatibility Matrix)",
      en: "Simulation: smart compatibility matrix",
    },
    intro: {
      ar: "بيانات مستخدمين ترتب أجهزة ومتصفحات وشبكة واتجاه عربي بعمق فحص عادل.",
      en: "User data ranks devices, browsers, network, Arabic direction with fair check depth.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "بيانات مستخدمين (User Data)",
          en: "User data",
        },
        role: {
          ar: "انتشار فعلي",
          en: "Actual share",
        },
        detail: {
          ar: "هاتف أندرويد غالب، سفاري آيفون، سطح مكتب أقل.",
          en: "Android phone dominant, iPhone Safari, less desktop.",
        },
        examples: ["70% Android"],
        hue: 160,
      },
      {
        id: "matrix",
        label: {
          ar: "المصفوفة (Matrix)",
          en: "Matrix",
        },
        role: {
          ar: "عمق بعدل",
          en: "Fair depth",
        },
        detail: {
          ar: "حرج واسع وعادي رئيسي ونادر دخان بلا انفجار.",
          en: "Critical wide, regular main, rare smoke, no explosion.",
        },
        examples: ["critical wide"],
        hue: 205,
      },
      {
        id: "responsive",
        label: {
          ar: "الاستجابة (Responsive)",
          en: "Responsive",
        },
        role: {
          ar: "نقاط كسر وRTL",
          en: "Breakpoints and RTL",
        },
        detail: {
          ar: "شاشة ضيقة عربية بلا قص أو تمرير أفقي أو سهم خاطئ.",
          en: "Narrow Arabic screen, no clipping, h-scroll, wrong arrow.",
        },
        examples: ["390px RTL"],
        hue: 250,
      },
      {
        id: "real",
        label: {
          ar: "جهاز حقيقي (Real Device)",
          en: "Real device",
        },
        role: {
          ar: "لمس وذاكرة وشبكة",
          en: "Touch, memory, network",
        },
        detail: {
          ar: "هاتف منتشر ضعيف لرحلة دفع قبل إطلاق حرج.",
          en: "Widespread weak phone for payment journey before critical release.",
        },
        examples: ["real phone"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قس الانتشار",
          en: "1 · Measure share",
        },
        body: {
          ar: "بيانات سوق لا ذوق مطور تقود مصفوفة.",
          en: "Market data, not developer taste, drives matrix.",
        },
        nodeIndex: 0,
        payload: "data",
      },
      {
        title: {
          ar: "2 · وزع العمق",
          en: "2 · Distribute depth",
        },
        body: {
          ar: "حرج واسع ونادر دخان يمنع انفجارًا.",
          en: "Critical wide, rare smoke prevents explosion.",
        },
        nodeIndex: 1,
        payload: "matrix",
      },
      {
        title: {
          ar: "3 · افحص حدود شاشة",
          en: "3 · Check screen edges",
        },
        body: {
          ar: "نقطة كسر وقبلها وبعدها واتجاه عربي.",
          en: "Breakpoint, before, after, Arabic direction.",
        },
        nodeIndex: 2,
        payload: "390px",
      },
      {
        title: {
          ar: "4 · أكد حقيقيًا",
          en: "4 · Confirm real",
        },
        body: {
          ar: "جهاز منتشر ضعيف لدفع وشبكة بطيئة.",
          en: "Widespread weak device for payment and slow network.",
        },
        nodeIndex: 3,
        payload: "real",
      },
    ],
  },
  "software-testing/test-data-environments-ci-gates-parallel": {
    title: {
      ar: "محاكاة: بيانات وبيئة وبوابة CI (Data, Environment, CI Gate)",
      en: "Simulation: data, environment, and CI gate",
    },
    intro: {
      ar: "بيانات اصطناعية حتمية وبيئة متكافئة وبوابة سريعة موثوقة عند كل تغيير.",
      en: "Deterministic synthetic data, parity environment, fast trusted gate on every change.",
    },
    layout: "flow",
    nodes: [
      {
        id: "factory",
        label: {
          ar: "مصنع بيانات (Factory)",
          en: "Data factory",
        },
        role: {
          ar: "وهمي حتمي",
          en: "Deterministic fake",
        },
        detail: {
          ar: "افتراضي صالح وبذرة ثابتة وتجاوز حدي مقصود.",
          en: "Valid default, fixed seed, intentional boundary override.",
        },
        examples: ["seed 42"],
        hue: 160,
      },
      {
        id: "env",
        label: {
          ar: "البيئة (Environment)",
          en: "Environment",
        },
        role: {
          ar: "تكافؤ موثق",
          en: "Documented parity",
        },
        detail: {
          ar: "إصدارات وإعدادات كإنتاج وأسرار وبيانات مختلفة قصدًا.",
          en: "Versions/settings like production, secrets/data intentionally different.",
        },
        examples: ["DB 16"],
        hue: 205,
      },
      {
        id: "gate",
        label: {
          ar: "بوابة CI (CI Gate)",
          en: "CI gate",
        },
        role: {
          ar: "سريع أولًا",
          en: "Fast first",
        },
        detail: {
          ar: "وحدة ودخان ثم تكامل ورحلات حرجة عند كل تغيير.",
          en: "Unit and smoke, then integration and critical journeys per change.",
        },
        examples: ["merge gate"],
        hue: 250,
      },
      {
        id: "parallel",
        label: {
          ar: "التوازي (Parallel)",
          en: "Parallel",
        },
        role: {
          ar: "عزل لكل عامل",
          en: "Isolation per worker",
        },
        detail: {
          ar: "عمال متعددون ببيانات منفصلة وحجر متقلب بمهلة.",
          en: "Multiple workers, separate data, deadline flaky quarantine.",
        },
        examples: ["-n 4"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ولّد",
          en: "1 · Generate",
        },
        body: {
          ar: "بيانات اصطناعية ببذرة تعاد بدقة.",
          en: "Synthetic seeded data repeats precisely.",
        },
        nodeIndex: 0,
        payload: "seed",
      },
      {
        title: {
          ar: "2 · كافئ",
          en: "2 · Parity",
        },
        body: {
          ar: "بيئة تشبه إنتاج وفروقها موثقة.",
          en: "Environment resembles production, differences documented.",
        },
        nodeIndex: 1,
        payload: "parity",
      },
      {
        title: {
          ar: "3 · بوّب",
          en: "3 · Gate",
        },
        body: {
          ar: "سريع يفشل مبكرًا قبل بطيء.",
          en: "Fast fails early before slow.",
        },
        nodeIndex: 2,
        payload: "CI",
      },
      {
        title: {
          ar: "4 · وازِ بأمان",
          en: "4 · Parallel safely",
        },
        body: {
          ar: "عزل بيانات يسرع بلا سباق تقلب.",
          en: "Data isolation speeds without race flakiness.",
        },
        nodeIndex: 3,
        payload: "workers",
      },
    ],
  },
  "software-testing/performance-load-testing-k6-percentiles": {
    title: {
      ar: "محاكاة: حمل موسمي بـk6 (Seasonal k6 Load)",
      en: "Simulation: seasonal k6 load",
    },
    intro: {
      ar: "مستخدمون افتراضيون يصعدون تدريجيًا وحدود p95 وخطأ تحكم، وعنق زجاجة يظهر بموارد.",
      en: "Virtual users ramp gradually, p95/error thresholds judge, bottleneck appears in resources.",
    },
    layout: "flow",
    nodes: [
      {
        id: "users",
        label: {
          ar: "مستخدمون افتراضيون (VUs)",
          en: "Virtual users",
        },
        role: {
          ar: "رحلات ونسب",
          en: "Journeys and ratios",
        },
        detail: {
          ar: "تصفح وبحث وسلة ودفع بزمن تفكير وبيانات متنوعة.",
          en: "Browse, search, cart, pay with think time and varied data.",
        },
        examples: ["70/20/10"],
        hue: 160,
      },
      {
        id: "ramp",
        label: {
          ar: "الصعود (Ramp)",
          en: "Ramp",
        },
        role: {
          ar: "تدريجي وثبات",
          en: "Gradual and steady",
        },
        detail: {
          ar: "صعود لهدف موسمي وثبات مراقب وهبوط آمن.",
          en: "Ramp to seasonal target, monitored steady, safe down.",
        },
        examples: ["1000 VU"],
        hue: 205,
      },
      {
        id: "slo",
        label: {
          ar: "الهدف (SLO)",
          en: "SLO",
        },
        role: {
          ar: "p95 وخطأ",
          en: "p95 and error",
        },
        detail: {
          ar: "بحث p95 أقل ثانية وخطأ أقل واحد بالمئة حكمًا مسبقًا.",
          en: "Search p95 under one second, error under one percent, prior verdict.",
        },
        examples: ["p95<1s"],
        hue: 250,
      },
      {
        id: "bottleneck",
        label: {
          ar: "عنق الزجاجة (Bottleneck)",
          en: "Bottleneck",
        },
        role: {
          ar: "مورد متشبع",
          en: "Saturated resource",
        },
        detail: {
          ar: "قاعدة أو شبكة أو خدمة تابعة تحد إنتاجية وترفع زمنًا.",
          en: "Database, network, or dependent service limits throughput, raises latency.",
        },
        examples: ["DB CPU 100%"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حاكِ مستخدمين",
          en: "1 · Simulate users",
        },
        body: {
          ar: "رحلات واقعية بنسب وزمن تفكير.",
          en: "Realistic journeys with ratios and think time.",
        },
        nodeIndex: 0,
        payload: "VUs",
      },
      {
        title: {
          ar: "2 · اصعد تدريجيًا",
          en: "2 · Ramp gradually",
        },
        body: {
          ar: "هدف موسمي بثبات مراقب وحد إيقاف.",
          en: "Seasonal target, monitored steady, stop limit.",
        },
        nodeIndex: 1,
        payload: "ramp",
      },
      {
        title: {
          ar: "3 · احكم بهدف",
          en: "3 · Judge by SLO",
        },
        body: {
          ar: "p95 وخطأ لا متوسط انطباعي.",
          en: "p95 and error, not impressionistic average.",
        },
        nodeIndex: 2,
        payload: "p95",
      },
      {
        title: {
          ar: "4 · شخّص موردًا",
          en: "4 · Diagnose resource",
        },
        body: {
          ar: "عامل واحد وخط أساس يثبتان علاجًا.",
          en: "One factor and baseline prove cure.",
        },
        nodeIndex: 3,
        payload: "bottleneck",
      },
    ],
  },
  "software-testing/security-testing-owasp-authorized-zap": {
    title: {
      ar: "محاكاة: حارس أمان متجر (Store Security Guard)",
      en: "Simulation: store security guard",
    },
    intro: {
      ar: "حسابان وهميان وفحص ملكية وأداة مساعدة وبلاغ مسؤول في نطاق مصرح.",
      en: "Two fake accounts, ownership check, assisting tool, responsible report in authorized scope.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scope",
        label: {
          ar: "النطاق المصرح (Scope)",
          en: "Authorized scope",
        },
        role: {
          ar: "QA وحسابات وهمية",
          en: "QA and fake accounts",
        },
        detail: {
          ar: "تصريح مكتوب وحدود وبيانات لا حقيقية قبل أي فحص.",
          en: "Written authorization, limits, no real data before any check.",
        },
        examples: ["QA only"],
        hue: 160,
      },
      {
        id: "access",
        label: {
          ar: "تحكم الوصول (Access)",
          en: "Access control",
        },
        role: {
          ar: "ملكية وصلاحية",
          en: "Ownership and permission",
        },
        detail: {
          ar: "سارة لا تقرأ طلب عمر وعميل لا يدير قسائم.",
          en: "Sara cannot read Omar's order; customer cannot manage coupons.",
        },
        examples: ["403/404"],
        hue: 205,
      },
      {
        id: "input",
        label: {
          ar: "المدخلات (Inputs)",
          en: "Inputs",
        },
        role: {
          ar: "حقن وXSS وCSRF",
          en: "Injection, XSS, CSRF",
        },
        detail: {
          ar: "مدخل بيانات لا أمر ولا سكريبت ولا طلب مزور بجلسة.",
          en: "Input is data, not command, script, or forged session request.",
        },
        examples: ["parameterized"],
        hue: 250,
      },
      {
        id: "report",
        label: {
          ar: "البلاغ (Report)",
          en: "Report",
        },
        role: {
          ar: "مسؤول وتراجع",
          en: "Responsible and regression",
        },
        detail: {
          ar: "خطوات آمنة صغيرة وإصلاح وتراجع جيران صلاحيات.",
          en: "Small safe steps, fix, neighbor permission regression.",
        },
        examples: ["no exploit"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صرّح",
          en: "1 · Authorize",
        },
        body: {
          ar: "نطاق وبيئة وحسابات وحدود مكتوبة.",
          en: "Written scope, environment, accounts, limits.",
        },
        nodeIndex: 0,
        payload: "scope",
      },
      {
        title: {
          ar: "2 · احرس وصولًا",
          en: "2 · Guard access",
        },
        body: {
          ar: "ملكية وصلاحية على خادم لكل طلب.",
          en: "Ownership and permission on server per request.",
        },
        nodeIndex: 1,
        payload: "403",
      },
      {
        title: {
          ar: "3 · عالج مدخلًا",
          en: "3 · Handle input",
        },
        body: {
          ar: "بيانات لا أمر ولا سكريبت ولا تزوير جلسة.",
          en: "Data, not command, script, or session forgery.",
        },
        nodeIndex: 2,
        payload: "safe input",
      },
      {
        title: {
          ar: "4 · بلّغ بمسؤولية",
          en: "4 · Report responsibly",
        },
        body: {
          ar: "دليل صغير آمن وإصلاح وتراجع.",
          en: "Small safe evidence, fix, regression.",
        },
        nodeIndex: 3,
        payload: "report",
      },
    ],
  },
  "software-testing/accessibility-testing-wcag-axe-keyboard-screen-reader": {
    title: {
      ar: "محاكاة: رحلة شراء متاحة (Accessible Purchase Journey)",
      en: "Simulation: accessible purchase journey",
    },
    intro: {
      ar: "لوحة مفاتيح وقارئ شاشة وتباين وaxe على رحلة عربية كاملة.",
      en: "Keyboard, screen reader, contrast, and axe on a full Arabic journey.",
    },
    layout: "flow",
    nodes: [
      {
        id: "keyboard",
        label: {
          ar: "لوحة المفاتيح (Keyboard)",
          en: "Keyboard",
        },
        role: {
          ar: "تركيز ظاهر منطقي",
          en: "Visible logical focus",
        },
        detail: {
          ar: "Tab وEnter وEsc يكملون رحلة بلا فأرة أو فخ تركيز.",
          en: "Tab, Enter, Esc complete journey, no mouse or focus trap.",
        },
        examples: ["Tab", "Enter"],
        hue: 160,
      },
      {
        id: "reader",
        label: {
          ar: "قارئ الشاشة (Screen Reader)",
          en: "Screen reader",
        },
        role: {
          ar: "أسماء ورسائل معلنة",
          en: "Names and announced messages",
        },
        detail: {
          ar: "عناوين وحقول وأزرار ورسائل تنطق بسياق ومعنى.",
          en: "Headings, fields, buttons, messages spoken with context and meaning.",
        },
        examples: ["aria-label"],
        hue: 205,
      },
      {
        id: "contrast",
        label: {
          ar: "التباين والتكبير (Contrast/Zoom)",
          en: "Contrast and zoom",
        },
        role: {
          ar: "قراءة حسية",
          en: "Sensory readability",
        },
        detail: {
          ar: "نص 4.5:1 وتكبير 200% بلا قص وهدف لمس كافٍ.",
          en: "Text 4.5:1, 200% zoom no clipping, sufficient tap target.",
        },
        examples: ["4.5:1"],
        hue: 250,
      },
      {
        id: "axe",
        label: {
          ar: "فحص axe (Axe Scan)",
          en: "Axe scan",
        },
        role: {
          ar: "حسابي في CI",
          en: "Computable in CI",
        },
        detail: {
          ar: "قواعد تباين وتسمية ودور آليًا، ويدوي يحكم معنى.",
          en: "Contrast/label/role rules automatically; manual judges meaning.",
        },
        examples: ["wcag2aa"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تنقل بلوحة",
          en: "1 · Navigate keyboard",
        },
        body: {
          ar: "تركيز ظاهر بترتيب منطقي حتى دفع.",
          en: "Visible focus in logical order to checkout.",
        },
        nodeIndex: 0,
        payload: "Tab",
      },
      {
        title: {
          ar: "2 · اسمع بنية",
          en: "2 · Hear structure",
        },
        body: {
          ar: "قارئ ينطق أسماء ورسائل بسياق.",
          en: "Reader speaks names and messages with context.",
        },
        nodeIndex: 1,
        payload: "reader",
      },
      {
        title: {
          ar: "3 · اقرأ وكبّر",
          en: "3 · Read and zoom",
        },
        body: {
          ar: "تباين وتكبير بلا قص أو معنى لون وحده.",
          en: "Contrast and zoom, no clipping or color-only meaning.",
        },
        nodeIndex: 2,
        payload: "4.5:1",
      },
      {
        title: {
          ar: "4 · افحص آليًا",
          en: "4 · Scan automatically",
        },
        body: {
          ar: "axe في CI ويدوي يكمل تجربة.",
          en: "Axe in CI, manual completes experience.",
        },
        nodeIndex: 3,
        payload: "axe",
      },
    ],
  },
  "software-testing/exploratory-usability-uat-bdd-acceptance": {
    title: {
      ar: "محاكاة: من مجهول إلى قبول (Unknown to Acceptance)",
      en: "Simulation: from unknown to acceptance",
    },
    intro: {
      ar: "ميثاق يستكشف، مستخدم يتعثر، سيناريو BDD يحسم، وUAT يعتمد بدليل.",
      en: "Charter explores, user stumbles, BDD scenario settles, UAT signs with evidence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "charter",
        label: {
          ar: "الميثاق (Charter)",
          en: "Charter",
        },
        role: {
          ar: "منطقة وهدف وزمن",
          en: "Area, goal, timebox",
        },
        detail: {
          ar: "استكشاف قسائم واسترداد بملاحظات تركيبات ونتائج.",
          en: "Explore coupons/refunds with combination/result notes.",
        },
        examples: ["60 min"],
        hue: 160,
      },
      {
        id: "usability",
        label: {
          ar: "قابلية الاستخدام (Usability)",
          en: "Usability",
        },
        role: {
          ar: "مهمة وممثلون",
          en: "Task and representatives",
        },
        detail: {
          ar: "إكمال وزمن وتعثر ورضا بلا مساعدة مصممة.",
          en: "Completion, time, stumbles, satisfaction, no designed help.",
        },
        examples: ["5 users"],
        hue: 205,
      },
      {
        id: "bdd",
        label: {
          ar: "سيناريو BDD",
          en: "BDD scenario",
        },
        role: {
          ar: "معطى-عندما-عندئذ",
          en: "Given-when-then",
        },
        detail: {
          ar: "مثال عمل محدد بأرقام ونتيجة قابلة ملاحظة.",
          en: "Concrete business example with numbers and observable result.",
        },
        examples: ["total 90"],
        hue: 250,
      },
      {
        id: "uat",
        label: {
          ar: "قبول UAT",
          en: "UAT",
        },
        role: {
          ar: "اعتماد موثق",
          en: "Documented sign-off",
        },
        detail: {
          ar: "أدلة سيناريوهات ومخاطر متبقية ومالك قرار.",
          en: "Scenario evidence, residual risks, decision owner.",
        },
        examples: ["conditional GO"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · استكشف بميثاق",
          en: "1 · Explore by charter",
        },
        body: {
          ar: "مجهول يصطاد بملاحظات منظمة.",
          en: "Unknown hunted with organized notes.",
        },
        nodeIndex: 0,
        payload: "charter",
      },
      {
        title: {
          ar: "2 · لاحظ مستخدمًا",
          en: "2 · Observe user",
        },
        body: {
          ar: "تعثر ممثلين دليل لا رأي.",
          en: "Representative stumble is evidence, not opinion.",
        },
        nodeIndex: 1,
        payload: "task",
      },
      {
        title: {
          ar: "3 · احسم بمثال",
          en: "3 · Settle by example",
        },
        body: {
          ar: "BDD محدد يكشف غموض قاعدة.",
          en: "Concrete BDD reveals rule ambiguity.",
        },
        nodeIndex: 2,
        payload: "given-when-then",
      },
      {
        title: {
          ar: "4 · اعتمد بدليل",
          en: "4 · Sign with evidence",
        },
        body: {
          ar: "مخاطر متبقية ومالك قرار موثقان.",
          en: "Residual risks and decision owner documented.",
        },
        nodeIndex: 3,
        payload: "UAT",
      },
    ],
  },
  "software-testing/defect-reporting-lifecycle-severity-priority": {
    title: {
      ar: "محاكاة: دورة حياة عيب (Defect Lifecycle)",
      en: "Simulation: defect lifecycle",
    },
    intro: {
      ar: "بلاغ خصم قابل إعادة إنتاج يفرز ويصلح ويعاد اختباره ويغلق بدليل أو يعاد فتحه.",
      en: "Reproducible discount report triaged, fixed, retested, closed with evidence or reopened.",
    },
    layout: "flow",
    nodes: [
      {
        id: "report",
        label: {
          ar: "البلاغ (Report)",
          en: "Report",
        },
        role: {
          ar: "أثر وخطوات ودليل",
          en: "Impact, steps, evidence",
        },
        detail: {
          ar: "خصم 110 بدل 90 ببيئة وبناء وبيانات وهمية ولقطة.",
          en: "Discount 110 vs 90 with environment, build, fake data, screenshot.",
        },
        examples: ["QA 1.4.2"],
        hue: 160,
      },
      {
        id: "triage",
        label: {
          ar: "الفرز (Triage)",
          en: "Triage",
        },
        role: {
          ar: "خطورة وأولوية ومالك",
          en: "Severity, priority, owner",
        },
        detail: {
          ar: "كبرى خطورة وعالية أولوية لمسار دفع وموعد إصلاح.",
          en: "Major severity, high priority for checkout path, fix date.",
        },
        examples: ["Major/High"],
        hue: 205,
      },
      {
        id: "fix",
        label: {
          ar: "الإصلاح (Fix)",
          en: "Fix",
        },
        role: {
          ar: "بناء محدد",
          en: "Named build",
        },
        detail: {
          ar: "معادلة تطرح وسقف وحدود باختبارات وحدة مرافقة.",
          en: "Formula subtracts, cap/boundaries with accompanying unit tests.",
        },
        examples: ["build 1.4.3"],
        hue: 250,
      },
      {
        id: "retest",
        label: {
          ar: "إعادة الاختبار (Retest)",
          en: "Retest",
        },
        role: {
          ar: "أصلي وجيران",
          en: "Original and neighbors",
        },
        detail: {
          ar: "حالة خصم وقسيمة منتهية وحد أقصى ودفع قبل إغلاق.",
          en: "Discount case, expired coupon, cap, payment before closing.",
        },
        examples: ["closed/reopened"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بلّغ بدليل",
          en: "1 · Report with evidence",
        },
        body: {
          ar: "خطوات وبيانات ومتوقع وفعلي في دقيقة.",
          en: "Steps, data, expected, actual in a minute.",
        },
        nodeIndex: 0,
        payload: "report",
      },
      {
        title: {
          ar: "2 · افرز بعدل",
          en: "2 · Triage fairly",
        },
        body: {
          ar: "خطورة أثر وأولوية سياق منفصلتان.",
          en: "Severity impact and priority context separate.",
        },
        nodeIndex: 1,
        payload: "triage",
      },
      {
        title: {
          ar: "3 · أصلح ببناء",
          en: "3 · Fix in build",
        },
        body: {
          ar: "إصلاح مسمى بناء واختبارات مرافقة.",
          en: "Fix named by build with accompanying tests.",
        },
        nodeIndex: 2,
        payload: "fixed",
      },
      {
        title: {
          ar: "4 · أعد واغلق",
          en: "4 · Retest and close",
        },
        body: {
          ar: "أصلي وجيران بدليل أو إعادة فتح.",
          en: "Original and neighbors with evidence, or reopen.",
        },
        nodeIndex: 3,
        payload: "closed",
      },
    ],
  },
  "software-testing/qa-metrics-test-summary-release-career": {
    title: {
      ar: "محاكاة: من مقاييس إلى قرار إطلاق (Metrics to Release Decision)",
      en: "Simulation: metrics to release decision",
    },
    intro: {
      ar: "حزمة أرقام متقاطعة وتقرير ملخص وتوصية مشروطة ومراقبة بعد إطلاق.",
      en: "Cross-checking number bundle, summary report, conditional recommendation, post-release monitoring.",
    },
    layout: "flow",
    nodes: [
      {
        id: "coverage",
        label: {
          ar: "التغطية (Coverage)",
          en: "Coverage",
        },
        role: {
          ar: "متطلبات ومخاطر",
          en: "Requirements and risks",
        },
        detail: {
          ar: "ما غطي فعلًا من مهم إطلاق لا عدد حالات تافه.",
          en: "What release-important was truly covered, not trivial case count.",
        },
        examples: ["req 90%"],
        hue: 160,
      },
      {
        id: "results",
        label: {
          ar: "النتائج (Results)",
          en: "Results",
        },
        role: {
          ar: "نجاح وفشل وحظر",
          en: "Pass, fail, blocked",
        },
        detail: {
          ar: "مقام صريح وحظر بسبب وتقلب بوابة وزمنها.",
          en: "Explicit denominator, blocked with cause, gate flakiness and time.",
        },
        examples: ["92/3/5"],
        hue: 205,
      },
      {
        id: "risks",
        label: {
          ar: "المخاطر المتبقية (Residual Risks)",
          en: "Residual risks",
        },
        role: {
          ar: "عيوب مفتوحة وخيارات",
          en: "Open defects and options",
        },
        detail: {
          ar: "كبير مفتوح وخيارات إطلاق مشروط أو جزئي أو تأجيل.",
          en: "Open major and conditional/partial/delay options.",
        },
        examples: ["1 major"],
        hue: 250,
      },
      {
        id: "decision",
        label: {
          ar: "قرار الإطلاق (Decision)",
          en: "Release decision",
        },
        role: {
          ar: "مالك ومراقبة وتراجع",
          en: "Owner, monitoring, rollback",
        },
        detail: {
          ar: "مالك يقبل خطرًا موثقًا ومؤشرات وحد تراجع جاهز.",
          en: "Owner accepts documented risk, indicators and rollback limit ready.",
        },
        examples: ["conditional GO"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · غطِّ مخاطر",
          en: "1 · Cover risks",
        },
        body: {
          ar: "متطلبات ومخاطر قبل عدد حالات.",
          en: "Requirements and risks before case count.",
        },
        nodeIndex: 0,
        payload: "coverage",
      },
      {
        title: {
          ar: "2 · اقرأ حزمة",
          en: "2 · Read bundle",
        },
        body: {
          ar: "نجاح وحظر وعيوب وتقلب معًا.",
          en: "Pass, blocked, defects, flakiness together.",
        },
        nodeIndex: 1,
        payload: "results",
      },
      {
        title: {
          ar: "3 · سمِّ متبقيًا",
          en: "3 · Name residual",
        },
        body: {
          ar: "مخاطر وخيارات بكلفة ومالك قبول.",
          en: "Risks and options with cost and acceptance owner.",
        },
        nodeIndex: 2,
        payload: "risks",
      },
      {
        title: {
          ar: "4 · قرر وراقب",
          en: "4 · Decide and monitor",
        },
        body: {
          ar: "إطلاق مشروط ومراقبة وتراجع جاهز.",
          en: "Conditional release, monitoring, rollback ready.",
        },
        nodeIndex: 3,
        payload: "GO?",
      },
    ],
  },
  "software-testing/capstone-qa-release-audit-rubric": {
    title: {
      ar: "محاكاة: تدقيق إطلاق كامل (Complete Release Audit)",
      en: "Simulation: complete release audit",
    },
    intro: {
      ar: "خطة ومخاطر وطبقات وتخصصات وعيوب وقرار إطلاق بسلّم مئة نقطة.",
      en: "Plan, risks, layers, specialties, defects, and release decision by 100-point rubric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "plan",
        label: {
          ar: "الخطة والتتبع (Plan)",
          en: "Plan and traceability",
        },
        role: {
          ar: "نطاق ومخاطر",
          en: "Scope and risks",
        },
        detail: {
          ar: "حملة قسائم بمتطلبات مرتبطة بحالات ونتائج وعيوب.",
          en: "Coupon campaign requirements linked to cases, results, defects.",
        },
        examples: ["matrix"],
        hue: 160,
      },
      {
        id: "layers",
        label: {
          ar: "الطبقات (Layers)",
          en: "Layers",
        },
        role: {
          ar: "وحدة إلى قبول",
          en: "Unit to acceptance",
        },
        detail: {
          ar: "قواعد وتعاون وAPI وواجهة وتوافق بأدلة قابلة إعادة.",
          en: "Rules, cooperation, API, UI, compatibility with repeatable evidence.",
        },
        examples: ["pytest", "Playwright"],
        hue: 205,
      },
      {
        id: "specialty",
        label: {
          ar: "التخصصات (Specialties)",
          en: "Specialties",
        },
        role: {
          ar: "أداء وأمان وإتاحة",
          en: "Performance, security, a11y",
        },
        detail: {
          ar: "k6 وZAP وaxe واستكشاف وقابلية بحدود مصرحة آمنة.",
          en: "k6, ZAP, axe, exploratory, usability within safe authorized limits.",
        },
        examples: ["p95", "WCAG"],
        hue: 250,
      },
      {
        id: "decision",
        label: {
          ar: "قرار الإطلاق (Decision)",
          en: "Release decision",
        },
        role: {
          ar: "خيارات ومراقبة وتراجع",
          en: "Options, monitoring, rollback",
        },
        detail: {
          ar: "مشروط أو جزئي أو تأجيل بمخاطر متبقية ومالك قبول.",
          en: "Conditional, partial, or delay with residual risks and acceptance owner.",
        },
        examples: ["rubric 100"],
        hue: 295,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خطط وتتبع",
          en: "1 · Plan and trace",
        },
        body: {
          ar: "نطاق ومخاطر ومصفوفة قبل تنفيذ.",
          en: "Scope, risks, matrix before execution.",
        },
        nodeIndex: 0,
        payload: "plan",
      },
      {
        title: {
          ar: "2 · افحص طبقات",
          en: "2 · Check layers",
        },
        body: {
          ar: "هرم أتمتة ورحلات حرجة بأدلة.",
          en: "Automation pyramid and critical journeys with evidence.",
        },
        nodeIndex: 1,
        payload: "layers",
      },
      {
        title: {
          ar: "3 · تخصص بأمان",
          en: "3 · Specialize safely",
        },
        body: {
          ar: "أداء وأمان وإتاحة مصرحة موثقة.",
          en: "Authorized documented performance, security, accessibility.",
        },
        nodeIndex: 2,
        payload: "specialty",
      },
      {
        title: {
          ar: "4 · قرر بسلّم",
          en: "4 · Decide by rubric",
        },
        body: {
          ar: "خيارات ومخاطر ومراقبة ومالك موثق.",
          en: "Options, risks, monitoring, documented owner.",
        },
        nodeIndex: 3,
        payload: "decision",
      },
    ],
  },
};
