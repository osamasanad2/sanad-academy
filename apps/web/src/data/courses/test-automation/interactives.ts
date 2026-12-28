import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every test-automation lesson, keyed by course/lesson slug. */
export const testAutomationLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "test-automation/why-automate-test-pyramid-strategy": {
    title: {
      ar: "محاكاة: رحلة إشارة الاختبار (Test Signal Journey)",
      en: "Simulation: test signal journey",
    },
    intro: {
      ar: "تتبّع تغيير كود من الحفظ حتى قرار الدمج، وانقر كل عقدة.",
      en: "Follow a code change from save to merge decision, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "code",
        label: {
          ar: "الكود (Code)",
          en: "Code",
        },
        role: {
          ar: "تغيير المطور",
          en: "Developer change",
        },
        detail: {
          ar: "ميزة أو إصلاح في متجر سند يبدأ الرحلة.",
          en: "A feature or fix in the Sanad store starts the journey.",
        },
        examples: ["cart.ts", "commit"],
        hue: 210,
      },
      {
        id: "unit",
        label: {
          ar: "اختبارات الوحدة (Unit)",
          en: "Unit tests",
        },
        role: {
          ar: "ثوانٍ، قاعدة الهرم",
          en: "Seconds, pyramid base",
        },
        detail: {
          ar: "مئات فحوص حساب ومنطق تعطي أول إشارة سريعة.",
          en: "Hundreds of calculation and logic checks give the first fast signal.",
        },
        examples: ["Vitest", "5s"],
        hue: 160,
      },
      {
        id: "integration",
        label: {
          ar: "التكامل (Integration)",
          en: "Integration",
        },
        role: {
          ar: "API وقاعدة اختبار",
          en: "API and test database",
        },
        detail: {
          ar: "عقود حقيقية بين الطبقات دون متصفح.",
          en: "Real contracts between layers without a browser.",
        },
        examples: ["API", "DB"],
        hue: 120,
      },
      {
        id: "e2e",
        label: {
          ar: "نهاية-لنهاية وقرار (E2E & Decision)",
          en: "E2E & decision",
        },
        role: {
          ar: "رحلات حرجة ثم دمج",
          en: "Critical journeys then merge",
        },
        detail: {
          ar: "رحلات شراء قليلة بمتصفح حقيقي، ثم قرار دمج واثق.",
          en: "Few purchase journeys in a real browser, then a confident merge decision.",
        },
        examples: ["Playwright", "merge"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تغيير",
          en: "1 · Change",
        },
        body: {
          ar: "يحفظ المطور تعديل خصم السلة.",
          en: "Developer saves a cart discount change.",
        },
        nodeIndex: 0,
        payload: "commit",
      },
      {
        title: {
          ar: "2 · إشارة سريعة",
          en: "2 · Fast signal",
        },
        body: {
          ar: "اختبارات الوحدة تنجح في ثوانٍ.",
          en: "Unit tests pass in seconds.",
        },
        nodeIndex: 1,
        payload: "400 ✓",
      },
      {
        title: {
          ar: "3 · عقود",
          en: "3 · Contracts",
        },
        body: {
          ar: "التكامل يثبت حفظ الطلب صحيحًا.",
          en: "Integration proves the order persists correctly.",
        },
        nodeIndex: 2,
        payload: "API+DB ✓",
      },
      {
        title: {
          ar: "4 · قرار",
          en: "4 · Decision",
        },
        body: {
          ar: "رحلة شراء ناجحة فيُدمج بثقة.",
          en: "Purchase journey passes; merge with confidence.",
        },
        nodeIndex: 3,
        payload: "merge ✓",
      },
    ],
  },
  "test-automation/vitest-first-unit-tests-assertions": {
    title: {
      ar: "محاكاة: مراحل اختبار AAA (AAA Test Phases)",
      en: "Simulation: AAA test phases",
    },
    intro: {
      ar: "تتبّع اختبار خصم عبر مراحله الثلاث حتى الحكم.",
      en: "Follow a discount test through its three phases to the verdict.",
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
          ar: "تجهيز المدخلات",
          en: "Prepare inputs",
        },
        detail: {
          ar: "إجمالي 600 وبيانات جديدة معزولة لكل اختبار.",
          en: "Total 600 and fresh isolated data per test.",
        },
        examples: ["total=600"],
        hue: 210,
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
          ar: "applyDiscount مرة واحدة بلا أفعال جانبية.",
          en: "applyDiscount once, no side actions.",
        },
        examples: ["applyDiscount(600)"],
        hue: 160,
      },
      {
        id: "assert",
        label: {
          ar: "التحقق (Assert)",
          en: "Assert",
        },
        role: {
          ar: "مقارنة بالمتوقع",
          en: "Compare with expected",
        },
        detail: {
          ar: "toBe(540) بمطابِق دقيق لعدد صحيح.",
          en: "toBe(540) with a precise matcher for an integer.",
        },
        examples: ["toBe(540)"],
        hue: 120,
      },
      {
        id: "verdict",
        label: {
          ar: "الحكم (Verdict)",
          en: "Verdict",
        },
        role: {
          ar: "نجاح أو فشل مفسَّر",
          en: "Explained pass or fail",
        },
        detail: {
          ar: "تقرير يسمي الاختبار ويعرض المتوقع والفعلي عند الفشل.",
          en: "Report naming the test, showing expected and actual on failure.",
        },
        examples: ["✓ passed"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تجهيز",
          en: "1 · Arrange",
        },
        body: {
          ar: "مدخل واضح واحد.",
          en: "One clear input.",
        },
        nodeIndex: 0,
        payload: "600",
      },
      {
        title: {
          ar: "2 · تنفيذ",
          en: "2 · Act",
        },
        body: {
          ar: "استدعاء الدالة مرة.",
          en: "Call the function once.",
        },
        nodeIndex: 1,
        payload: "applyDiscount",
      },
      {
        title: {
          ar: "3 · مقارنة",
          en: "3 · Assert",
        },
        body: {
          ar: "540 متوقعة تمامًا.",
          en: "Exactly 540 expected.",
        },
        nodeIndex: 2,
        payload: "540",
      },
      {
        title: {
          ar: "4 · حكم",
          en: "4 · Verdict",
        },
        body: {
          ar: "نجاح موثق بالاسم.",
          en: "Pass documented by name.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "test-automation/test-design-boundaries-parameterized-property": {
    title: {
      ar: "محاكاة: من الفئات إلى الخاصية (Classes to Property)",
      en: "Simulation: from classes to property",
    },
    intro: {
      ar: "تتبّع تصميم حالات قاعدة خصم من الفئات حتى حارس الخصائص.",
      en: "Follow discount-rule case design from classes to the property guard.",
    },
    layout: "flow",
    nodes: [
      {
        id: "classes",
        label: {
          ar: "فئات التكافؤ (Classes)",
          en: "Classes",
        },
        role: {
          ar: "تقسيم المدخلات",
          en: "Partition inputs",
        },
        detail: {
          ar: "سالب وصفر وتحت العتبة وفوقها فئات يعاملها الكود بطرق مختلفة.",
          en: "Negative, zero, below and above threshold—classes the code treats differently.",
        },
        examples: ["<500", ">500"],
        hue: 210,
      },
      {
        id: "bounds",
        label: {
          ar: "الحدود (Boundaries)",
          en: "Boundaries",
        },
        role: {
          ar: "ثلاث نقاط حول العتبة",
          en: "Three points at threshold",
        },
        detail: {
          ar: "499 و500 و501 حيث يسكن عطل المقارنة.",
          en: "499, 500, 501 where the comparison bug lives.",
        },
        examples: ["499", "500", "501"],
        hue: 160,
      },
      {
        id: "table",
        label: {
          ar: "جدول مُعامَل (Table)",
          en: "Table",
        },
        role: {
          ar: "صفوف مستقلة",
          en: "Independent rows",
        },
        detail: {
          ar: "كل صف اختبار باسمه وفشله في تقرير واحد.",
          en: "Each row a named test with its own failure in one report.",
        },
        examples: ["test.each"],
        hue: 120,
      },
      {
        id: "property",
        label: {
          ar: "خاصية وتقليص (Property)",
          en: "Property & shrink",
        },
        role: {
          ar: "مئات حالات مولّدة",
          en: "Hundreds generated",
        },
        detail: {
          ar: "ثابت يصمد لكل مبلغ، وفشل يُقلَّص لأصغر مثال.",
          en: "An invariant for every amount; failure shrinks to the smallest example.",
        },
        examples: ["fast-check", "seed"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قسّم",
          en: "1 · Partition",
        },
        body: {
          ar: "فئات من المتطلبات.",
          en: "Classes from requirements.",
        },
        nodeIndex: 0,
        payload: "classes",
      },
      {
        title: {
          ar: "2 · حدّد",
          en: "2 · Boundaries",
        },
        body: {
          ar: "ثلاث نقاط حول 500.",
          en: "Three points around 500.",
        },
        nodeIndex: 1,
        payload: "499/500/501",
      },
      {
        title: {
          ar: "3 · جدوِل",
          en: "3 · Tabulate",
        },
        body: {
          ar: "صفوف مستقلة بأسماء.",
          en: "Independent named rows.",
        },
        nodeIndex: 2,
        payload: "test.each",
      },
      {
        title: {
          ar: "4 · عمّم",
          en: "4 · Generalize",
        },
        body: {
          ar: "خاصية تحرس الفضاء كله.",
          en: "A property guards the whole space.",
        },
        nodeIndex: 3,
        payload: "100 runs ✓",
      },
    ],
  },
  "test-automation/mocks-stubs-spies-fake-timers": {
    title: {
      ar: "محاكاة: طلب عبر بوابة بديلة (Order via Stub Gateway)",
      en: "Simulation: order via stub gateway",
    },
    intro: {
      ar: "تتبّع إتمام شراء ببوابة بديلة من الاستدعاء حتى تأكيد الطلب.",
      en: "Follow a checkout with a stub gateway from call to order confirmation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "test",
        label: {
          ar: "الاختبار (Test)",
          en: "Test",
        },
        role: {
          ar: "يرتّب البديل",
          en: "Arranges the double",
        },
        detail: {
          ar: "يجهز بوابة بديلة تنجح أو ترفض بحسب السيناريو.",
          en: "Prepares a stub gateway succeeding or declining per scenario.",
        },
        examples: ["vi.fn()"],
        hue: 210,
      },
      {
        id: "checkout",
        label: {
          ar: "منطق الشراء (Checkout)",
          en: "Checkout logic",
        },
        role: {
          ar: "الكود الحقيقي",
          en: "Real code",
        },
        detail: {
          ar: "منطقنا الحقيقي يعمل كاملًا؛ البديل عند الحد فقط.",
          en: "Our real logic runs fully; the double sits only at the boundary.",
        },
        examples: ["checkout()"],
        hue: 160,
      },
      {
        id: "gateway",
        label: {
          ar: "بوابة بديلة (Stub Gateway)",
          en: "Stub gateway",
        },
        role: {
          ar: "بلا شبكة أو مال",
          en: "No network or money",
        },
        detail: {
          ar: "تعيد {ok:true} فورًا وتسجل الاستدعاء للتحقق.",
          en: "Returns {ok:true} instantly and records the call for verification.",
        },
        examples: ["mockResolvedValue"],
        hue: 120,
      },
      {
        id: "order",
        label: {
          ar: "طلب مؤكد (Confirmed)",
          en: "Confirmed order",
        },
        role: {
          ar: "نتيجة وتفاعل",
          en: "Outcome and interaction",
        },
        detail: {
          ar: "حالة مؤكدة واستدعاء بالمبلغ الصحيح مرة واحدة.",
          en: "Confirmed status and one call with the right amount.",
        },
        examples: ["confirmed", "540"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ترتيب",
          en: "1 · Arrange",
        },
        body: {
          ar: "بوابة بديلة ناجحة.",
          en: "Successful stub gateway.",
        },
        nodeIndex: 0,
        payload: "stub",
      },
      {
        title: {
          ar: "2 · فعل",
          en: "2 · Act",
        },
        body: {
          ar: "إتمام شراء 540.",
          en: "Check out 540.",
        },
        nodeIndex: 1,
        payload: "checkout(540)",
      },
      {
        title: {
          ar: "3 · حدّ",
          en: "3 · Boundary",
        },
        body: {
          ar: "البديل يرد فورًا.",
          en: "Double responds instantly.",
        },
        nodeIndex: 2,
        payload: "{ok:true}",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "طلب مؤكد ومبلغ صحيح.",
          en: "Confirmed order, right amount.",
        },
        nodeIndex: 3,
        payload: "confirmed ✓",
      },
    ],
  },
  "test-automation/component-testing-library-user-event": {
    title: {
      ar: "محاكاة: نقرة مستخدم في مكون (User Click in a Component)",
      en: "Simulation: user click in a component",
    },
    intro: {
      ar: "تتبّع نقرة زر إضافة من الاستعلام بالدور حتى نص السلة الظاهر.",
      en: "Follow an add-button click from role query to visible cart text.",
    },
    layout: "flow",
    nodes: [
      {
        id: "render",
        label: {
          ar: "التصيير (Render)",
          en: "Render",
        },
        role: {
          ar: "مكون في DOM خفيف",
          en: "Component in light DOM",
        },
        detail: {
          ar: "بطاقة منتج مصيَّرة في jsdom دون متصفح كامل.",
          en: "Product card rendered in jsdom without a full browser.",
        },
        examples: ["render()", "jsdom"],
        hue: 210,
      },
      {
        id: "query",
        label: {
          ar: "الاستعلام بالدور (Role Query)",
          en: "Role query",
        },
        role: {
          ar: "اسم ميسّر",
          en: "Accessible name",
        },
        detail: {
          ar: "زر «أضف إلى السلة» كما يدركه قارئ الشاشة.",
          en: "The 'Add to cart' button as a screen reader perceives it.",
        },
        examples: ["getByRole"],
        hue: 160,
      },
      {
        id: "click",
        label: {
          ar: "نقر واقعي (Realistic Click)",
          en: "Realistic click",
        },
        role: {
          ar: "سلسلة أحداث كاملة",
          en: "Full event sequence",
        },
        detail: {
          ar: "مؤشر وتركيز ونقر بترتيب بشري عبر user-event.",
          en: "Pointer, focus, and click in human order via user-event.",
        },
        examples: ["userEvent.click"],
        hue: 120,
      },
      {
        id: "assert",
        label: {
          ar: "نص ظاهر (Visible Text)",
          en: "Visible text",
        },
        role: {
          ar: "في السلة: 1",
          en: "In cart: 1",
        },
        detail: {
          ar: "تحقق مما يراه المستخدم فعلًا بعد التفاعل.",
          en: "Verify what the user actually sees after interaction.",
        },
        examples: ["getByText"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صيّر",
          en: "1 · Render",
        },
        body: {
          ar: "بطاقة منتج ظاهرة.",
          en: "Product card visible.",
        },
        nodeIndex: 0,
        payload: "render",
      },
      {
        title: {
          ar: "2 · اعثر",
          en: "2 · Find",
        },
        body: {
          ar: "زر بدوره واسمه.",
          en: "Button by role and name.",
        },
        nodeIndex: 1,
        payload: "button",
      },
      {
        title: {
          ar: "3 · انقر",
          en: "3 · Click",
        },
        body: {
          ar: "تفاعل بشري كامل.",
          en: "Complete human interaction.",
        },
        nodeIndex: 2,
        payload: "click",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "عدد سلة ظاهر.",
          en: "Visible cart count.",
        },
        nodeIndex: 3,
        payload: "في السلة: 1 ✓",
      },
    ],
  },
  "test-automation/integration-testing-api-database": {
    title: {
      ar: "محاكاة: طلب تكامل حتى القاعدة (Integration Request to Database)",
      en: "Simulation: integration request to database",
    },
    intro: {
      ar: "تتبّع طلب إنشاء طلب من Supertest عبر التطبيق حتى صف محفوظ وتراجع نظيف.",
      en: "Follow a create-order request from Supertest through the app to a saved row and clean rollback.",
    },
    layout: "flow",
    nodes: [
      {
        id: "supertest",
        label: {
          ar: "Supertest",
          en: "Supertest",
        },
        role: {
          ar: "HTTP داخل العملية",
          en: "In-process HTTP",
        },
        detail: {
          ar: "طلب حقيقي الشكل دون منفذ شبكي أو خادم منفصل.",
          en: "Real-shaped request with no network port or separate server.",
        },
        examples: ["POST /orders"],
        hue: 210,
      },
      {
        id: "app",
        label: {
          ar: "التطبيق (App)",
          en: "App",
        },
        role: {
          ar: "مسار وتحقق وخدمة",
          en: "Route, validation, service",
        },
        detail: {
          ar: "طبقات حقيقية تتعاون كما في الإنتاج.",
          en: "Real layers cooperating as in production.",
        },
        examples: ["201"],
        hue: 160,
      },
      {
        id: "db",
        label: {
          ar: "قاعدة معزولة (Isolated DB)",
          en: "Isolated DB",
        },
        role: {
          ar: "حاوية وترحيلات",
          en: "Container and migrations",
        },
        detail: {
          ar: "PostgreSQL حقيقي مؤقت بمخطط إنتاج وبذرة معروفة.",
          en: "Real temporary PostgreSQL with production schema and known seed.",
        },
        examples: ["postgres:17"],
        hue: 120,
      },
      {
        id: "rollback",
        label: {
          ar: "تراجع نظيف (Rollback)",
          en: "Clean rollback",
        },
        role: {
          ar: "حالة للاختبار التالي",
          en: "State for next test",
        },
        detail: {
          ar: "معاملة تُلغى فيبدأ الاختبار التالي من بذرة نظيفة.",
          en: "Transaction undone; next test starts from clean seed.",
        },
        examples: ["ROLLBACK"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب",
          en: "1 · Request",
        },
        body: {
          ar: "POST ببند منتج.",
          en: "POST with a product item.",
        },
        nodeIndex: 0,
        payload: "POST /orders",
      },
      {
        title: {
          ar: "2 · معالجة",
          en: "2 · Process",
        },
        body: {
          ar: "تحقق وخدمة حقيقيان.",
          en: "Real validation and service.",
        },
        nodeIndex: 1,
        payload: "201",
      },
      {
        title: {
          ar: "3 · حفظ",
          en: "3 · Persist",
        },
        body: {
          ar: "صف طلب ومخزون منقوص.",
          en: "Order row and decreased stock.",
        },
        nodeIndex: 2,
        payload: "INSERT ✓",
      },
      {
        title: {
          ar: "4 · تنظيف",
          en: "4 · Clean",
        },
        body: {
          ar: "تراجع يعيد البذرة.",
          en: "Rollback restores the seed.",
        },
        nodeIndex: 3,
        payload: "ROLLBACK ✓",
      },
    ],
  },
  "test-automation/coverage-mutation-quality-gates": {
    title: {
      ar: "محاكاة: طافرة من الزرع إلى القتل (Mutant from Planting to Kill)",
      en: "Simulation: mutant from planting to kill",
    },
    intro: {
      ar: "تتبّع طافرة عتبة من زرعها حتى قتلها بحالة حدّية.",
      en: "Follow a threshold mutant from planting to being killed by a boundary case.",
    },
    layout: "flow",
    nodes: [
      {
        id: "plant",
        label: {
          ar: "زرع الطفرة (Plant)",
          en: "Plant mutant",
        },
        role: {
          ar: "قلب مقارنة العتبة",
          en: "Flip threshold comparison",
        },
        detail: {
          ar: "Stryker يقلب ‎> 500‎ إلى ‎>= 500‎ عطلًا مقصودًا.",
          en: "Stryker flips > 500 to >= 500 as a deliberate fault.",
        },
        examples: ["> → >="],
        hue: 210,
      },
      {
        id: "run",
        label: {
          ar: "تشغيل المجموعة (Run Suite)",
          en: "Run suite",
        },
        role: {
          ar: "هل يفشل اختبار؟",
          en: "Does a test fail?",
        },
        detail: {
          ar: "المجموعة تعمل على الكود المطفر؛ النجاح نجاة والفشل قتل.",
          en: "Suite runs on mutated code; passing is survival, failing is a kill.",
        },
        examples: ["vitest"],
        hue: 160,
      },
      {
        id: "survive",
        label: {
          ar: "نجاة كاشفة (Survival)",
          en: "Revealing survival",
        },
        role: {
          ar: "حدّ غير مفحوص",
          en: "Unprobed boundary",
        },
        detail: {
          ar: "لا حالة عند 500 تمامًا، فتنجو الطافرة وتشير للنقص.",
          en: "No case at exactly 500, so the mutant survives and points at the gap.",
        },
        examples: ["Survived"],
        hue: 120,
      },
      {
        id: "kill",
        label: {
          ar: "قتل بحالة حدّية (Kill)",
          en: "Kill by boundary case",
        },
        role: {
          ar: "ادعاء عند العتبة",
          en: "Assertion at threshold",
        },
        detail: {
          ar: "حالة 500 بلا خصم تفشل مع الطفرة فتُقتل وترتفع الدرجة.",
          en: "A 500-no-discount case fails under mutation; killed, score rises.",
        },
        examples: ["500 → 500 ✓"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ازرع",
          en: "1 · Plant",
        },
        body: {
          ar: "قلب مقارنة العتبة.",
          en: "Flip the threshold comparison.",
        },
        nodeIndex: 0,
        payload: ">=",
      },
      {
        title: {
          ar: "2 · شغّل",
          en: "2 · Run",
        },
        body: {
          ar: "المجموعة على كود مطفر.",
          en: "Suite on mutated code.",
        },
        nodeIndex: 1,
        payload: "run",
      },
      {
        title: {
          ar: "3 · نجاة",
          en: "3 · Survive",
        },
        body: {
          ar: "لا حالة حدّية فتنجو.",
          en: "No boundary case; it survives.",
        },
        nodeIndex: 2,
        payload: "Survived",
      },
      {
        title: {
          ar: "4 · اقتل",
          en: "4 · Kill",
        },
        body: {
          ar: "حالة 500 تقتلها.",
          en: "The 500 case kills it.",
        },
        nodeIndex: 3,
        payload: "Killed ✓",
      },
    ],
  },
  "test-automation/playwright-setup-locators-auto-wait": {
    title: {
      ar: "محاكاة: رحلة متصفح حقيقية (Real Browser Journey)",
      en: "Simulation: real browser journey",
    },
    intro: {
      ar: "تتبّع رحلة إضافة منتج من الانتقال حتى ادعاء منتظر.",
      en: "Follow an add-product journey from navigation to an awaiting assertion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "context",
        label: {
          ar: "سياق معزول (Context)",
          en: "Isolated context",
        },
        role: {
          ar: "ملف نظيف لكل اختبار",
          en: "Clean profile per test",
        },
        detail: {
          ar: "كوكيز وتخزين مستقلان فلا تتسرب جلسة اختبار لآخر.",
          en: "Independent cookies and storage; no session leaks between tests.",
        },
        examples: ["Chromium"],
        hue: 210,
      },
      {
        id: "locator",
        label: {
          ar: "محدد بالدور (Role Locator)",
          en: "Role locator",
        },
        role: {
          ar: "وصف يُعاد تقييمه",
          en: "Re-evaluated description",
        },
        detail: {
          ar: "زر باسمه الميسّر يصمد أمام إعادة تصيير وكلاسات.",
          en: "Button by accessible name survives re-render and classes.",
        },
        examples: ["getByRole"],
        hue: 160,
      },
      {
        id: "autowait",
        label: {
          ar: "انتظار تلقائي (Auto-Wait)",
          en: "Auto-wait",
        },
        role: {
          ar: "جاهزية قبل النقر",
          en: "Readiness before click",
        },
        detail: {
          ar: "ظاهر ومستقر وقابل لتلقي الحدث قبل أي فعل.",
          en: "Visible, stable, and able to receive the event before acting.",
        },
        examples: ["stable", "visible"],
        hue: 120,
      },
      {
        id: "assert",
        label: {
          ar: "ادعاء ويب (Web Assertion)",
          en: "Web assertion",
        },
        role: {
          ar: "يعيد المحاولة",
          en: "Retries until timeout",
        },
        detail: {
          ar: "نص سلة يظهر فيُتحقق منه دون نوم ثابت.",
          en: "Cart text appears and is verified without fixed sleep.",
        },
        examples: ["toBeVisible"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · افتح",
          en: "1 · Open",
        },
        body: {
          ar: "صفحة منتجات بسياق نظيف.",
          en: "Products page in a clean context.",
        },
        nodeIndex: 0,
        payload: "/products",
      },
      {
        title: {
          ar: "2 · اعثر",
          en: "2 · Locate",
        },
        body: {
          ar: "زر بدوره واسمه.",
          en: "Button by role and name.",
        },
        nodeIndex: 1,
        payload: "أضف إلى السلة",
      },
      {
        title: {
          ar: "3 · انتظر وانقر",
          en: "3 · Wait and click",
        },
        body: {
          ar: "جاهزية ثم نقر.",
          en: "Readiness then click.",
        },
        nodeIndex: 2,
        payload: "click",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "عدد سلة ظاهر منتظرًا.",
          en: "Cart count visibly awaited.",
        },
        nodeIndex: 3,
        payload: "في السلة: 1 ✓",
      },
    ],
  },
  "test-automation/playwright-actions-forms-dialogs-files": {
    title: {
      ar: "محاكاة: نموذج وحوار وتنزيل (Form, Dialog, Download)",
      en: "Simulation: form, dialog, and download",
    },
    intro: {
      ar: "تتبّع إتمام شراء من ملء عنوان حتى تنزيل فاتورة محقق المحتوى.",
      en: "Follow a checkout from address filling to a content-verified invoice download.",
    },
    layout: "flow",
    nodes: [
      {
        id: "form",
        label: {
          ar: "نموذج دلالي (Semantic Form)",
          en: "Semantic form",
        },
        role: {
          ar: "fill وselect وcheck",
          en: "fill, select, check",
        },
        detail: {
          ar: "أفعال بمعنى العنصر تضمن حالة نهائية لا نقر أعمى.",
          en: "Actions by element meaning guarantee final state, not blind clicks.",
        },
        examples: ["fill", "check"],
        hue: 210,
      },
      {
        id: "dialog",
        label: {
          ar: "حوار تأكيد (Dialog)",
          en: "Confirmation dialog",
        },
        role: {
          ar: "معالج قبل الفعل",
          en: "Handler before action",
        },
        detail: {
          ar: "معالج مسجل مسبقًا يقبل تأكيد دفع أو حذف.",
          en: "Pre-registered handler accepts payment or deletion confirmation.",
        },
        examples: ["page.on dialog"],
        hue: 160,
      },
      {
        id: "submit",
        label: {
          ar: "إرسال ونجاح (Submit)",
          en: "Submit and success",
        },
        role: {
          ar: "رسالة ظاهرة منتظرة",
          en: "Awaited visible message",
        },
        detail: {
          ar: "ادعاء ويب ينتظر تأكيد طلب ظاهرًا.",
          en: "Web assertion awaits visible order confirmation.",
        },
        examples: ["تم تأكيد الطلب"],
        hue: 120,
      },
      {
        id: "download",
        label: {
          ar: "تنزيل محقق (Verified Download)",
          en: "Verified download",
        },
        role: {
          ar: "اسم ومحتوى",
          en: "Name and content",
        },
        detail: {
          ar: "فاتورة ملتقطة بالتوازي ومفحوصة الاسم والمحتوى.",
          en: "Invoice captured in parallel, verified by name and content.",
        },
        examples: ["invoice.pdf"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · املأ",
          en: "1 · Fill",
        },
        body: {
          ar: "عنوان بأفعال دلالية.",
          en: "Address via semantic actions.",
        },
        nodeIndex: 0,
        payload: "fill",
      },
      {
        title: {
          ar: "2 · أكّد",
          en: "2 · Confirm",
        },
        body: {
          ar: "حوار بمعالج مسبق.",
          en: "Dialog with pre-registered handler.",
        },
        nodeIndex: 1,
        payload: "accept",
      },
      {
        title: {
          ar: "3 · أرسل",
          en: "3 · Submit",
        },
        body: {
          ar: "طلب مؤكد ظاهر.",
          en: "Visible confirmed order.",
        },
        nodeIndex: 2,
        payload: "confirmed",
      },
      {
        title: {
          ar: "4 · نزّل",
          en: "4 · Download",
        },
        body: {
          ar: "فاتورة محققة المحتوى.",
          en: "Content-verified invoice.",
        },
        nodeIndex: 3,
        payload: "invoice.pdf ✓",
      },
    ],
  },
  "test-automation/fixtures-page-objects-auth-state": {
    title: {
      ar: "محاكاة: اختبار يطلب تجهيزاته (Test Requests Fixtures)",
      en: "Simulation: a test requests its fixtures",
    },
    intro: {
      ar: "تتبّع اختبار إتمام شراء من طلب تجهيزة مسجلة حتى فعل دلالي.",
      en: "Follow a checkout test from requesting an authenticated fixture to a semantic action.",
    },
    layout: "flow",
    nodes: [
      {
        id: "setup",
        label: {
          ar: "مشروع إعداد (Setup)",
          en: "Setup project",
        },
        role: {
          ar: "دخول مرة واحدة",
          en: "Log in once",
        },
        detail: {
          ar: "مستخدم مصنع يسجل دخولًا وتحفظ حالة تخزينه سرية.",
          en: "Fabricated user logs in; storage state saved secretly.",
        },
        examples: ["storageState"],
        hue: 210,
      },
      {
        id: "fixture",
        label: {
          ar: "تجهيزة (Fixture)",
          en: "Fixture",
        },
        role: {
          ar: "إعداد بالطلب",
          en: "On-request setup",
        },
        detail: {
          ar: "سلة جاهزة وصفحة مسجلة تصلان الاختبار بالاسم.",
          en: "Ready cart and authenticated page reach the test by name.",
        },
        examples: ["cartPage"],
        hue: 160,
      },
      {
        id: "pageobject",
        label: {
          ar: "كائن صفحة (Page Object)",
          en: "Page object",
        },
        role: {
          ar: "أفعال دلالية",
          en: "Semantic actions",
        },
        detail: {
          ar: "checkout() يخفي محددات ويكشف نية.",
          en: "checkout() hides locators and reveals intent.",
        },
        examples: ["checkout()"],
        hue: 120,
      },
      {
        id: "test",
        label: {
          ar: "اختبار مقروء (Readable Test)",
          en: "Readable test",
        },
        role: {
          ar: "قصة قصيرة واضحة",
          en: "Short clear story",
        },
        detail: {
          ar: "خطوات نية بلا إعداد مكرر أو محددات مكشوفة.",
          en: "Intent steps with no repeated setup or exposed locators.",
        },
        examples: ["expect confirmed"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دخول مرة",
          en: "1 · Log in once",
        },
        body: {
          ar: "حالة تخزين محفوظة.",
          en: "Saved storage state.",
        },
        nodeIndex: 0,
        payload: "auth.json",
      },
      {
        title: {
          ar: "2 · اطلب",
          en: "2 · Request",
        },
        body: {
          ar: "تجهيزة سلة جاهزة.",
          en: "Ready cart fixture.",
        },
        nodeIndex: 1,
        payload: "cartPage",
      },
      {
        title: {
          ar: "3 · افعل دلاليًا",
          en: "3 · Act semantically",
        },
        body: {
          ar: "إتمام شراء بفعل واحد.",
          en: "Checkout in one action.",
        },
        nodeIndex: 2,
        payload: "checkout()",
      },
      {
        title: {
          ar: "4 · تحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "طلب مؤكد مقروء القصة.",
          en: "Confirmed order, readable story.",
        },
        nodeIndex: 3,
        payload: "confirmed ✓",
      },
    ],
  },
  "test-automation/api-testing-playwright-contract": {
    title: {
      ar: "محاكاة: عقد API من الطلب إلى المخطط (API Contract to Schema)",
      en: "Simulation: API contract from request to schema",
    },
    intro: {
      ar: "تتبّع طلب إنشاء طلب من سياق الطلبات حتى فحص مخطط العقد.",
      en: "Follow a create-order request from request context to contract schema check.",
    },
    layout: "flow",
    nodes: [
      {
        id: "request",
        label: {
          ar: "سياق طلبات (Request)",
          en: "Request context",
        },
        role: {
          ar: "HTTP بلا متصفح",
          en: "HTTP without browser",
        },
        detail: {
          ar: "طلب REST سريع يشارك مصادقة السياق وكوكيزه.",
          en: "Fast REST request sharing context auth and cookies.",
        },
        examples: ["POST /api/orders"],
        hue: 210,
      },
      {
        id: "api",
        label: {
          ar: "واجهة API",
          en: "API",
        },
        role: {
          ar: "تحقق وخدمة وقاعدة",
          en: "Validation, service, database",
        },
        detail: {
          ar: "طبقات حقيقية تنشئ طلبًا وتحفظه.",
          en: "Real layers create and persist an order.",
        },
        examples: ["201"],
        hue: 160,
      },
      {
        id: "contract",
        label: {
          ar: "عقد الاستجابة (Contract)",
          en: "Response contract",
        },
        role: {
          ar: "حالة وشكل وقيم",
          en: "Status, shape, values",
        },
        detail: {
          ar: "201 وحالة مؤكدة ومعرف رقمي كما يبني العملاء.",
          en: "201, confirmed status, numeric id as clients build on.",
        },
        examples: ["confirmed"],
        hue: 120,
      },
      {
        id: "schema",
        label: {
          ar: "مخطط Zod (Schema)",
          en: "Zod schema",
        },
        role: {
          ar: "شكل كامل بفحص واحد",
          en: "Whole shape, one check",
        },
        detail: {
          ar: "كل حقل بنوعه وقيمه المسموحة أو كسر مفصّل.",
          en: "Every field by type and allowed values, or a detailed break.",
        },
        examples: ["parse ✓"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اطلب",
          en: "1 · Request",
        },
        body: {
          ar: "POST ببند منتج.",
          en: "POST with a product item.",
        },
        nodeIndex: 0,
        payload: "POST",
      },
      {
        title: {
          ar: "2 · عالِج",
          en: "2 · Process",
        },
        body: {
          ar: "إنشاء وحفظ حقيقيان.",
          en: "Real creation and persistence.",
        },
        nodeIndex: 1,
        payload: "201",
      },
      {
        title: {
          ar: "3 · افحص العقد",
          en: "3 · Check contract",
        },
        body: {
          ar: "حالة وقيمة ونوع.",
          en: "Status, value, and type.",
        },
        nodeIndex: 2,
        payload: "confirmed",
      },
      {
        title: {
          ar: "4 · طابق المخطط",
          en: "4 · Match schema",
        },
        body: {
          ar: "شكل كامل سليم.",
          en: "Whole shape sound.",
        },
        nodeIndex: 3,
        payload: "parse ✓",
      },
    ],
  },
  "test-automation/network-mocking-route-interception": {
    title: {
      ar: "محاكاة: طلب معترض قبل الشبكة (Request Intercepted Before Network)",
      en: "Simulation: request intercepted before the network",
    },
    intro: {
      ar: "تتبّع طلب منتجات يعترضه بديل فيرد بفشل ثم نجاح إعادة.",
      en: "Follow a products request intercepted by a double responding failure then retry success.",
    },
    layout: "flow",
    nodes: [
      {
        id: "page",
        label: {
          ar: "صفحة المتجر (Store Page)",
          en: "Store page",
        },
        role: {
          ar: "تطلب منتجات",
          en: "Requests products",
        },
        detail: {
          ar: "واجهة حقيقية تطلب API كما في الإنتاج.",
          en: "Real UI requesting the API as in production.",
        },
        examples: ["GET /api/products"],
        hue: 210,
      },
      {
        id: "route",
        label: {
          ar: "اعتراض مسار (Route)",
          en: "Route interception",
        },
        role: {
          ar: "يمسك قبل الشبكة",
          en: "Catches before network",
        },
        detail: {
          ar: "نمط عنوان يمسك الطلب فلا يصل خادمًا حقيقيًا.",
          en: "URL pattern catches the request; no real server reached.",
        },
        examples: ["page.route"],
        hue: 160,
      },
      {
        id: "double",
        label: {
          ar: "رد مصنع (Fabricated)",
          en: "Fabricated response",
        },
        role: {
          ar: "500 ثم نجاح",
          en: "500 then success",
        },
        detail: {
          ar: "فشل مرتب أولًا ونجاح عند إعادة المحاولة.",
          en: "Arranged failure first, success on retry.",
        },
        examples: ["500", "200"],
        hue: 120,
      },
      {
        id: "ui",
        label: {
          ar: "واجهة مستردة (Recovered UI)",
          en: "Recovered UI",
        },
        role: {
          ar: "منتجات ظاهرة",
          en: "Products visible",
        },
        detail: {
          ar: "رسالة خطأ ثم منتجات بعد إعادة ناجحة.",
          en: "Error message, then products after successful retry.",
        },
        examples: ["كتاب TypeScript"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب",
          en: "1 · Request",
        },
        body: {
          ar: "واجهة تطلب منتجات.",
          en: "UI requests products.",
        },
        nodeIndex: 0,
        payload: "GET",
      },
      {
        title: {
          ar: "2 · اعتراض",
          en: "2 · Intercept",
        },
        body: {
          ar: "مسار يمسك الطلب.",
          en: "Route catches the request.",
        },
        nodeIndex: 1,
        payload: "route",
      },
      {
        title: {
          ar: "3 · فشل مرتب",
          en: "3 · Arranged failure",
        },
        body: {
          ar: "500 حتمي أولًا.",
          en: "Deterministic 500 first.",
        },
        nodeIndex: 2,
        payload: "500",
      },
      {
        title: {
          ar: "4 · استرداد",
          en: "4 · Recover",
        },
        body: {
          ar: "إعادة تنجح ومنتجات تظهر.",
          en: "Retry succeeds, products appear.",
        },
        nodeIndex: 3,
        payload: "200 ✓",
      },
    ],
  },
  "test-automation/visual-regression-accessibility-axe": {
    title: {
      ar: "محاكاة: لقطة وفرق وفحص وصول (Snapshot, Diff, Accessibility)",
      en: "Simulation: snapshot, diff, and accessibility check",
    },
    intro: {
      ar: "تتبّع بطاقة منتج من لقطة مرجعية حتى حكم بصري ووصول.",
      en: "Follow a product card from reference snapshot to visual and accessibility verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stabilize",
        label: {
          ar: "تثبيت (Stabilize)",
          en: "Stabilize",
        },
        role: {
          ar: "خطوط وحركة وتاريخ",
          en: "Fonts, animation, date",
        },
        detail: {
          ar: "بيانات ثابتة وحركة معطلة وقناع متغيرات.",
          en: "Fixed data, disabled animation, masked changers.",
        },
        examples: ["fonts.ready"],
        hue: 210,
      },
      {
        id: "snapshot",
        label: {
          ar: "لقطة مرجعية (Snapshot)",
          en: "Reference snapshot",
        },
        role: {
          ar: "مقارنة بكسل",
          en: "Pixel comparison",
        },
        detail: {
          ar: "حالية مقابل معتمدة بهامش سماح صغير.",
          en: "Current versus approved within small tolerance.",
        },
        examples: ["product-card.png"],
        hue: 160,
      },
      {
        id: "diff",
        label: {
          ar: "مراجعة فرق (Diff Review)",
          en: "Diff review",
        },
        role: {
          ar: "قرار بشري واعٍ",
          en: "Deliberate human decision",
        },
        detail: {
          ar: "كسر يُصلح وقصد يُعتمد مرجعًا جديدًا بمراجعة.",
          en: "Breaks get fixed; intent becomes new reference by review.",
        },
        examples: ["diff image"],
        hue: 120,
      },
      {
        id: "axe",
        label: {
          ar: "فحص axe",
          en: "axe check",
        },
        role: {
          ar: "قواعد WCAG",
          en: "WCAG rules",
        },
        detail: {
          ar: "تباين وتسميات وأدوار بلا انتهاكات، وبشري يكمل.",
          en: "Contrast, labels, roles violation-free; human completes.",
        },
        examples: ["violations: 0"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ثبّت",
          en: "1 · Stabilize",
        },
        body: {
          ar: "خطوط جاهزة وحركة معطلة.",
          en: "Fonts ready, animation disabled.",
        },
        nodeIndex: 0,
        payload: "stable",
      },
      {
        title: {
          ar: "2 · قارن",
          en: "2 · Compare",
        },
        body: {
          ar: "لقطة مقابل مرجعية.",
          en: "Shot versus reference.",
        },
        nodeIndex: 1,
        payload: "pixels",
      },
      {
        title: {
          ar: "3 · راجع",
          en: "3 · Review",
        },
        body: {
          ar: "فرق مقصود أو كسر؟",
          en: "Intentional diff or break?",
        },
        nodeIndex: 2,
        payload: "diff",
      },
      {
        title: {
          ar: "4 · افحص وصولًا",
          en: "4 · Check access",
        },
        body: {
          ar: "axe صفر انتهاكات.",
          en: "axe zero violations.",
        },
        nodeIndex: 3,
        payload: "0 ✓",
      },
    ],
  },
  "test-automation/cross-browser-mobile-emulation-devices": {
    title: {
      ar: "محاكاة: رحلة عبر محركات وجوال (Journey Across Engines and Mobile)",
      en: "Simulation: journey across engines and mobile",
    },
    intro: {
      ar: "تتبّع رحلة شراء حرجة على محركات ثلاثة وجوال محاكاة بموقع مصنع.",
      en: "Follow a critical purchase journey on three engines and emulated mobile with fabricated location.",
    },
    layout: "flow",
    nodes: [
      {
        id: "chromium",
        label: {
          ar: "Chromium",
          en: "Chromium",
        },
        role: {
          ar: "مجموعة كاملة سريعة",
          en: "Full fast suite",
        },
        detail: {
          ar: "كل الرحلات على محرك Chrome أساسًا يوميًا.",
          en: "All journeys on the Chrome engine as the daily base.",
        },
        examples: ["Desktop Chrome"],
        hue: 210,
      },
      {
        id: "engines",
        label: {
          ar: "Firefox وWebKit",
          en: "Firefox & WebKit",
        },
        role: {
          ar: "حرج فقط",
          en: "Critical only",
        },
        detail: {
          ar: "رحلات موسومة تكشف عطل محرك Safari وFirefox.",
          en: "Tagged journeys reveal Safari and Firefox engine defects.",
        },
        examples: ["@critical"],
        hue: 160,
      },
      {
        id: "mobile",
        label: {
          ar: "جوال محاكاة (Mobile)",
          en: "Emulated mobile",
        },
        role: {
          ar: "منفذ ولمس",
          en: "Viewport and touch",
        },
        detail: {
          ar: "وصفة Pixel بقائمة همبرغر وأهداف لمس.",
          en: "Pixel recipe with hamburger menu and touch targets.",
        },
        examples: ["Pixel 7", "tap"],
        hue: 120,
      },
      {
        id: "location",
        label: {
          ar: "موقع مصنع (Location)",
          en: "Fabricated location",
        },
        role: {
          ar: "إذن وإحداثيات",
          en: "Permission and coordinates",
        },
        detail: {
          ar: "قاهرة مصنعة لمتاجر قريبة دون خصوصية حقيقية.",
          en: "Fabricated Cairo for nearby stores, no real privacy.",
        },
        examples: ["30.0444, 31.2357"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أساس",
          en: "1 · Base",
        },
        body: {
          ar: "مجموعة كاملة Chromium.",
          en: "Full suite on Chromium.",
        },
        nodeIndex: 0,
        payload: "chromium",
      },
      {
        title: {
          ar: "2 · محركات",
          en: "2 · Engines",
        },
        body: {
          ar: "حرج على Firefox وWebKit.",
          en: "Critical on Firefox and WebKit.",
        },
        nodeIndex: 1,
        payload: "@critical",
      },
      {
        title: {
          ar: "3 · جوال",
          en: "3 · Mobile",
        },
        body: {
          ar: "لمس ومنفذ صغير.",
          en: "Touch and small viewport.",
        },
        nodeIndex: 2,
        payload: "tap",
      },
      {
        title: {
          ar: "4 · موقع",
          en: "4 · Location",
        },
        body: {
          ar: "إحداثيات مصنعة حتمية.",
          en: "Deterministic fabricated coordinates.",
        },
        nodeIndex: 3,
        payload: "Cairo ✓",
      },
    ],
  },
  "test-automation/test-data-factories-seeding-isolation": {
    title: {
      ar: "محاكاة: بيانات من مصنع إلى عزل (Data from Factory to Isolation)",
      en: "Simulation: data from factory to isolation",
    },
    intro: {
      ar: "تتبّع بيانات اختبار من مصنع وبذرة حتى عزل متوازٍ وتنظيف.",
      en: "Follow test data from factory and seed to parallel isolation and cleanup.",
    },
    layout: "flow",
    nodes: [
      {
        id: "factory",
        label: {
          ar: "مصنع (Factory)",
          en: "Factory",
        },
        role: {
          ar: "افتراضي وتجاوز",
          en: "Default and override",
        },
        detail: {
          ar: "كائن صالح بنية مقروءة من تجاوز مقصود واحد.",
          en: "Valid object with intent readable from one intended override.",
        },
        examples: ["makeProduct"],
        hue: 210,
      },
      {
        id: "faker",
        label: {
          ar: "Faker ببذرة (Seeded)",
          en: "Seeded Faker",
        },
        role: {
          ar: "واقعية حتمية",
          en: "Deterministic realism",
        },
        detail: {
          ar: "أسماء عربية واقعية متطابقة كل تشغيل ببذرة ثابتة.",
          en: "Realistic Arabic names identical every run under a fixed seed.",
        },
        examples: ["seed 20260101"],
        hue: 160,
      },
      {
        id: "baseline",
        label: {
          ar: "بذرة أساسية (Baseline)",
          en: "Baseline seed",
        },
        role: {
          ar: "مرجع يُقرأ فقط",
          en: "Read-only reference",
        },
        detail: {
          ar: "فئات ومنتجات مرجعية ثابتة لا يعدّلها اختبار.",
          en: "Fixed categories and reference products no test mutates.",
        },
        examples: ["reference"],
        hue: 120,
      },
      {
        id: "isolate",
        label: {
          ar: "عزل وتنظيف (Isolate)",
          en: "Isolate and clean",
        },
        role: {
          ar: "معرف فريد وتراجع",
          en: "Unique id and rollback",
        },
        detail: {
          ar: "بيانات خاصة متوازية بلا تصادم وتُنظّف بعد الاختبار.",
          en: "Private parallel data without collision, cleaned after the test.",
        },
        examples: ["unique id"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اصنع",
          en: "1 · Fabricate",
        },
        body: {
          ar: "منتج بتجاوز سعر.",
          en: "Product with price override.",
        },
        nodeIndex: 0,
        payload: "makeProduct",
      },
      {
        title: {
          ar: "2 · ولّد",
          en: "2 · Generate",
        },
        body: {
          ar: "عميل عربي ببذرة.",
          en: "Arabic customer by seed.",
        },
        nodeIndex: 1,
        payload: "faker",
      },
      {
        title: {
          ar: "3 · ارجع",
          en: "3 · Reference",
        },
        body: {
          ar: "بذرة أساسية للقراءة.",
          en: "Baseline seed for reading.",
        },
        nodeIndex: 2,
        payload: "baseline",
      },
      {
        title: {
          ar: "4 · اعزل ونظّف",
          en: "4 · Isolate and clean",
        },
        body: {
          ar: "معرف فريد وتراجع.",
          en: "Unique id and rollback.",
        },
        nodeIndex: 3,
        payload: "clean ✓",
      },
    ],
  },
  "test-automation/flaky-tests-diagnosis-quarantine": {
    title: {
      ar: "محاكاة: متقلب من الكشف إلى العودة (Flaky from Detection to Return)",
      en: "Simulation: flaky from detection to return",
    },
    intro: {
      ar: "تتبّع اختبارًا متقلبًا من تكرار كاشف حتى عودة مثبتة للبوابة.",
      en: "Follow a flaky test from revealing repetition to proven gate return.",
    },
    layout: "flow",
    nodes: [
      {
        id: "repeat",
        label: {
          ar: "تكرار كاشف (Repeat)",
          en: "Revealing repetition",
        },
        role: {
          ar: "عشرون تشغيلًا",
          en: "Twenty runs",
        },
        detail: {
          ar: "نجاح وفشل على كود واحد يثبتان تقلّبًا لا عابرًا.",
          en: "Passes and failures on one code prove flakiness, not a transient.",
        },
        examples: ["17✓ 3✗"],
        hue: 210,
      },
      {
        id: "diagnose",
        label: {
          ar: "تشخيص سبب (Diagnose)",
          en: "Diagnose cause",
        },
        role: {
          ar: "تتبّع وبذرة",
          en: "Trace and seed",
        },
        detail: {
          ar: "سبب مصنف: توقيت أو حالة أو بيانات أو منتج.",
          en: "Classified cause: timing, state, data, or product.",
        },
        examples: ["trace.zip"],
        hue: 160,
      },
      {
        id: "quarantine",
        label: {
          ar: "عزل مؤقت (Quarantine)",
          en: "Quarantine",
        },
        role: {
          ar: "مالك وانتهاء",
          en: "Owner and expiry",
        },
        detail: {
          ar: "خارج بوابة مؤقتًا ويعمل مجدولًا بتذكرة.",
          en: "Out of the gate temporarily, running scheduled with a ticket.",
        },
        examples: ["QA-123"],
        hue: 120,
      },
      {
        id: "return",
        label: {
          ar: "عودة مثبتة (Proven Return)",
          en: "Proven return",
        },
        role: {
          ar: "إصلاح وتكرار ناجح",
          en: "Fix and successful repeats",
        },
        detail: {
          ar: "سبب جذري مصلح وعشرون تكرارًا ناجحًا يعيدانه.",
          en: "Root cause fixed and twenty successful repeats return it.",
        },
        examples: ["20✓"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كرّر",
          en: "1 · Repeat",
        },
        body: {
          ar: "تقلّب مثبت بالتكرار.",
          en: "Flakiness proven by repetition.",
        },
        nodeIndex: 0,
        payload: "17/20",
      },
      {
        title: {
          ar: "2 · شخّص",
          en: "2 · Diagnose",
        },
        body: {
          ar: "سبب من تتبّع محفوظ.",
          en: "Cause from saved trace.",
        },
        nodeIndex: 1,
        payload: "timing",
      },
      {
        title: {
          ar: "3 · اعزل",
          en: "3 · Quarantine",
        },
        body: {
          ar: "مالك وتاريخ انتهاء.",
          en: "Owner and expiry date.",
        },
        nodeIndex: 2,
        payload: "2 weeks",
      },
      {
        title: {
          ar: "4 · أعد",
          en: "4 · Return",
        },
        body: {
          ar: "إصلاح وتكرار ناجح كامل.",
          en: "Fix and full successful repeats.",
        },
        nodeIndex: 3,
        payload: "20✓",
      },
    ],
  },
  "test-automation/parallel-sharding-ci-github-actions": {
    title: {
      ar: "محاكاة: إشارة دمج سريعة (Fast Merge Signal)",
      en: "Simulation: fast merge signal",
    },
    intro: {
      ar: "تتبّع طلب دمج من طبقات رخيصة حتى بوابة خضراء مانعة لأحمر.",
      en: "Follow a pull request from cheap layers to a green gate blocking red.",
    },
    layout: "flow",
    nodes: [
      {
        id: "fast",
        label: {
          ar: "طبقات رخيصة (Cheap Layers)",
          en: "Cheap layers",
        },
        role: {
          ar: "أنواع ووحدة أولًا",
          en: "Types and unit first",
        },
        detail: {
          ar: "فشل دقائق يلغي طبقات غالية لاحقة.",
          en: "Minutes-scale failure cancels expensive later layers.",
        },
        examples: ["unit", "types"],
        hue: 210,
      },
      {
        id: "shard",
        label: {
          ar: "تجزئة رحلات (Sharding)",
          en: "Journey sharding",
        },
        role: {
          ar: "أجهزة متوازية",
          en: "Parallel machines",
        },
        detail: {
          ar: "أربعة أجزاء بعزل بيانات كل ربع رحلات.",
          en: "Four shards with data isolation, each a quarter of journeys.",
        },
        examples: ["1/4 … 4/4"],
        hue: 160,
      },
      {
        id: "artifacts",
        label: {
          ar: "آثار فشل (Artifacts)",
          en: "Failure artifacts",
        },
        role: {
          ar: "تتبّع عند فشل فقط",
          en: "Trace on failure only",
        },
        detail: {
          ar: "تشخيص من طلب دمج باحتفاظ قصير.",
          en: "Diagnosis from the pull request with short retention.",
        },
        examples: ["trace.zip"],
        hue: 120,
      },
      {
        id: "gate",
        label: {
          ar: "بوابة وحماية (Gate)",
          en: "Gate and protection",
        },
        role: {
          ar: "أخضر شرط دمج",
          en: "Green required to merge",
        },
        detail: {
          ar: "أحمر يمنع فعليًا حتى إصلاح أو عزل موثق.",
          en: "Red actually blocks until fix or documented quarantine.",
        },
        examples: ["required checks"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رخيص أولًا",
          en: "1 · Cheap first",
        },
        body: {
          ar: "أنواع ووحدة بدقائق.",
          en: "Types and unit in minutes.",
        },
        nodeIndex: 0,
        payload: "fast ✓",
      },
      {
        title: {
          ar: "2 · جزّئ",
          en: "2 · Shard",
        },
        body: {
          ar: "رحلات على أربعة أجهزة.",
          en: "Journeys on four machines.",
        },
        nodeIndex: 1,
        payload: "shards",
      },
      {
        title: {
          ar: "3 · وثّق فشلًا",
          en: "3 · Document failure",
        },
        body: {
          ar: "تتبّع أثر عند فشل.",
          en: "Trace artifact on failure.",
        },
        nodeIndex: 2,
        payload: "artifact",
      },
      {
        title: {
          ar: "4 · احمِ فرعًا",
          en: "4 · Protect branch",
        },
        body: {
          ar: "أخضر وحده يدمج.",
          en: "Only green merges.",
        },
        nodeIndex: 3,
        payload: "merge ✓",
      },
    ],
  },
  "test-automation/reporting-traces-debugging-observability": {
    title: {
      ar: "محاكاة: فشل من تقرير إلى إصلاح (Failure from Report to Fix)",
      en: "Simulation: failure from report to fix",
    },
    intro: {
      ar: "تتبّع فشل رحلة من خطوة مسماة في تقرير حتى تذكرة قابلة لإعادة.",
      en: "Follow a journey failure from a named report step to a reproducible ticket.",
    },
    layout: "flow",
    nodes: [
      {
        id: "step",
        label: {
          ar: "خطوة مسماة (Named Step)",
          en: "Named step",
        },
        role: {
          ar: "مرحلة دفع فاشلة",
          en: "Failing pay phase",
        },
        detail: {
          ar: "تقرير يشير لمرحلة دفع لا رحلة غامضة كاملة.",
          en: "Report points at the pay phase, not a vague whole journey.",
        },
        examples: ["pay and confirm"],
        hue: 210,
      },
      {
        id: "trace",
        label: {
          ar: "تتبّع ولقطة (Trace)",
          en: "Trace and screenshot",
        },
        role: {
          ar: "زر مغطى مرئي",
          en: "Covered button visible",
        },
        detail: {
          ar: "لقطة وDOM وشبكة تري نافذة كوبون فوق زر دفع.",
          en: "Screenshot, DOM, and network show a coupon modal over the pay button.",
        },
        examples: ["trace.zip"],
        hue: 160,
      },
      {
        id: "metrics",
        label: {
          ar: "مقاييس اتجاه (Metrics)",
          en: "Trend metrics",
        },
        role: {
          ar: "تقلّب وبطء مرئيان",
          en: "Flakiness and slowness visible",
        },
        detail: {
          ar: "لوحة تري تكرار فشل ومالك مراجعة دوري.",
          en: "Dashboard shows failure repetition and a periodic review owner.",
        },
        examples: ["flaky 0.6%"],
        hue: 120,
      },
      {
        id: "ticket",
        label: {
          ar: "تذكرة قابلة لإعادة (Ticket)",
          en: "Reproducible ticket",
        },
        role: {
          ar: "بذرة وخطوات وأدلة",
          en: "Seed, steps, evidence",
        },
        detail: {
          ar: "غيرك يعيد فشلًا من تذكرة وحدها بلا أسرار.",
          en: "Others reproduce the failure from the ticket alone, no secrets.",
        },
        examples: ["QA ticket"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حدّد مرحلة",
          en: "1 · Locate phase",
        },
        body: {
          ar: "خطوة دفع فاشلة بالاسم.",
          en: "Failing pay step by name.",
        },
        nodeIndex: 0,
        payload: "pay",
      },
      {
        title: {
          ar: "2 · عاين تتبّعًا",
          en: "2 · Inspect trace",
        },
        body: {
          ar: "زر مغطى بنافذة.",
          en: "Button covered by a modal.",
        },
        nodeIndex: 1,
        payload: "screenshot",
      },
      {
        title: {
          ar: "3 · قِس اتجاهًا",
          en: "3 · Measure trend",
        },
        body: {
          ar: "تكرار وتقلّب مرئيان.",
          en: "Repetition and flakiness visible.",
        },
        nodeIndex: 2,
        payload: "metrics",
      },
      {
        title: {
          ar: "4 · وثّق تذكرة",
          en: "4 · Document ticket",
        },
        body: {
          ar: "إعادة إنتاج بأدلة منقاة.",
          en: "Reproduction with scrubbed evidence.",
        },
        nodeIndex: 3,
        payload: "ticket ✓",
      },
    ],
  },
  "test-automation/performance-security-testing-k6-zap": {
    title: {
      ar: "محاكاة: ذروة حمل وفحص أمن مصرح (Load Peak and Authorized Scan)",
      en: "Simulation: load peak and authorized security scan",
    },
    intro: {
      ar: "تتبّع ذروة تسوق بـk6 حتى عتبة، وفحص ZAP بإذن موثق.",
      en: "Follow a k6 shopping peak to its threshold and a ZAP scan with documented permission.",
    },
    layout: "flow",
    nodes: [
      {
        id: "ramp",
        label: {
          ar: "تدرج مستخدمين (Ramp)",
          en: "User ramp",
        },
        role: {
          ar: "صعود تدريجي لذروة",
          en: "Gradual rise to peak",
        },
        detail: {
          ar: "مستخدمون افتراضيون بإيقاع تفكير واقعي وبيانات مصنوعة.",
          en: "Virtual users with realistic think-time pacing and fabricated data.",
        },
        examples: ["200 VUs"],
        hue: 210,
      },
      {
        id: "threshold",
        label: {
          ar: "عتبات بوابة (Thresholds)",
          en: "Gate thresholds",
        },
        role: {
          ar: "p95 وخطأ",
          en: "p95 and error",
        },
        detail: {
          ar: "زمن مئوي ومعدل خطأ يقرران نجاح تشغيل آليًا.",
          en: "Percentile latency and error rate decide run success automatically.",
        },
        examples: ["p95<800ms"],
        hue: 160,
      },
      {
        id: "bottleneck",
        label: {
          ar: "عنق زجاجة (Bottleneck)",
          en: "Bottleneck",
        },
        role: {
          ar: "مراقبة تشخص سببًا",
          en: "Monitoring diagnoses cause",
        },
        detail: {
          ar: "استعلام بلا فهرس يكشف بمراقبة قاعدة مرافقة.",
          en: "An unindexed query revealed by accompanying database monitoring.",
        },
        examples: ["900ms query"],
        hue: 120,
      },
      {
        id: "zap",
        label: {
          ar: "ZAP مصرح (Authorized)",
          en: "Authorized ZAP",
        },
        role: {
          ar: "إذن ونطاق مكتوبان",
          en: "Written permission and scope",
        },
        detail: {
          ar: "فحص بيئة اختبار بتنبيهات مصنفة وتحقق بشري.",
          en: "Test-environment scan with classified alerts and human verification.",
        },
        examples: ["zap-baseline"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تدرّج",
          en: "1 · Ramp",
        },
        body: {
          ar: "ذروة تسوق تدريجية.",
          en: "Gradual shopping peak.",
        },
        nodeIndex: 0,
        payload: "200 VUs",
      },
      {
        title: {
          ar: "2 · قِس بعتبة",
          en: "2 · Measure by threshold",
        },
        body: {
          ar: "p95 وخطأ بوابة.",
          en: "p95 and error gate.",
        },
        nodeIndex: 1,
        payload: "p95",
      },
      {
        title: {
          ar: "3 · شخّص عنقًا",
          en: "3 · Diagnose bottleneck",
        },
        body: {
          ar: "استعلام بطيء بلا فهرس.",
          en: "Slow unindexed query.",
        },
        nodeIndex: 2,
        payload: "index",
      },
      {
        title: {
          ar: "4 · افحص بإذن",
          en: "4 · Scan with permission",
        },
        body: {
          ar: "ZAP بنطاق موثق.",
          en: "ZAP with documented scope.",
        },
        nodeIndex: 3,
        payload: "authorized ✓",
      },
    ],
  },
  "test-automation/bdd-atdd-strategy-metrics-career": {
    title: {
      ar: "محاكاة: مثال عمل إلى مواصفة حية (Business Example to Living Specification)",
      en: "Simulation: business example to living specification",
    },
    intro: {
      ar: "تتبّع مثال كوبون من اتفاق عمل حتى اختبار منفذ ومقياس جودة.",
      en: "Follow a coupon example from business agreement to executed test and quality metric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "agree",
        label: {
          ar: "اتفاق أمثلة (Agree)",
          en: "Agree examples",
        },
        role: {
          ar: "منتج ومطور ومختبر",
          en: "Product, developer, tester",
        },
        detail: {
          ar: "سلوك كوبون متفق عليه قبل كود بلغة عمل مشتركة.",
          en: "Coupon behavior agreed before code in shared business language.",
        },
        examples: ["Given-When-Then"],
        hue: 210,
      },
      {
        id: "scenario",
        label: {
          ar: "سيناريو حي (Scenario)",
          en: "Living scenario",
        },
        role: {
          ar: "مواصفة منفذة",
          en: "Executable specification",
        },
        detail: {
          ar: "سياق وفعل ونتيجة رقمية دقيقة بلا محددات.",
          en: "Context, action, and precise numeric outcome without locators.",
        },
        examples: ["600 → 540"],
        hue: 160,
      },
      {
        id: "steps",
        label: {
          ar: "تنفيذ خطوات (Steps)",
          en: "Step implementation",
        },
        role: {
          ar: "Playwright متين",
          en: "Robust Playwright",
        },
        detail: {
          ar: "محددات دور وبيانات مصنوعة تترجم لغة عمل.",
          en: "Role locators and fabricated data translate business language.",
        },
        examples: ["getByLabel"],
        hue: 120,
      },
      {
        id: "metrics",
        label: {
          ar: "مقاييس متوازنة (Metrics)",
          en: "Balanced metrics",
        },
        role: {
          ar: "هروب وتقلّب وإشارة",
          en: "Escape, flakiness, signal",
        },
        detail: {
          ar: "لوحة جودة تقود استراتيجية مخاطر لا رقمًا واحدًا.",
          en: "Quality dashboard driving risk strategy, not one number.",
        },
        examples: ["dashboard"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اتفق",
          en: "1 · Agree",
        },
        body: {
          ar: "مثال كوبون قبل كود.",
          en: "Coupon example before code.",
        },
        nodeIndex: 0,
        payload: "example",
      },
      {
        title: {
          ar: "2 · صِف",
          en: "2 · Specify",
        },
        body: {
          ar: "سيناريو لغة عمل دقيق.",
          en: "Precise business-language scenario.",
        },
        nodeIndex: 1,
        payload: "540",
      },
      {
        title: {
          ar: "3 · نفّذ",
          en: "3 · Execute",
        },
        body: {
          ar: "خطوات Playwright متينة.",
          en: "Robust Playwright steps.",
        },
        nodeIndex: 2,
        payload: "click",
      },
      {
        title: {
          ar: "4 · قِس",
          en: "4 · Measure",
        },
        body: {
          ar: "مقاييس جودة متوازنة.",
          en: "Balanced quality metrics.",
        },
        nodeIndex: 3,
        payload: "dashboard ✓",
      },
    ],
  },
  "test-automation/test-automation-capstone-production-suite": {
    title: {
      ar: "محاكاة: مجموعة إنتاجية من هرم إلى بوابة (Production Suite Pyramid to Gate)",
      en: "Simulation: production suite from pyramid to gate",
    },
    intro: {
      ar: "تتبّع مشروعًا ختاميًا من هرم متوازن حتى روبرك وشهادة.",
      en: "Follow a capstone from balanced pyramid to rubric and certificate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pyramid",
        label: {
          ar: "هرم متوازن (Pyramid)",
          en: "Balanced pyramid",
        },
        role: {
          ar: "وحدة إلى رحلات",
          en: "Unit to journeys",
        },
        detail: {
          ar: "طبقات بسؤال كل منها ورحلات حرجة قليلة مستقرة.",
          en: "Layers each with its question; few stable critical journeys.",
        },
        examples: ["70/20/10"],
        hue: 210,
      },
      {
        id: "data",
        label: {
          ar: "بيانات وعزل (Data)",
          en: "Data and isolation",
        },
        role: {
          ar: "مصنوعة وحتمية",
          en: "Fabricated and deterministic",
        },
        detail: {
          ar: "مصانع وبذرة وعزل عامل بلا بيانات حقيقية.",
          en: "Factories, seed, and worker isolation with no real data.",
        },
        examples: ["seeded"],
        hue: 160,
      },
      {
        id: "ci",
        label: {
          ar: "CI وبوابات (CI Gates)",
          en: "CI and gates",
        },
        role: {
          ar: "تجزئة وحماية فرع",
          en: "Sharding and branch protection",
        },
        detail: {
          ar: "إشارة سريعة وتقارير وآثار فشل وأحمر مانع.",
          en: "Fast signal, reports, failure artifacts, and blocking red.",
        },
        examples: ["<10 min"],
        hue: 120,
      },
      {
        id: "rubric",
        label: {
          ar: "روبرك وشهادة (Rubric)",
          en: "Rubric and certificate",
        },
        role: {
          ar: "100 نقطة بأدلة",
          en: "100 points with evidence",
        },
        detail: {
          ar: "معايير موزونة ونجاح ستين بلا صفر حرج.",
          en: "Weighted criteria and sixty pass with no critical zero.",
        },
        examples: ["100 points"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ابنِ هرمًا",
          en: "1 · Build pyramid",
        },
        body: {
          ar: "طبقات متوازنة مستقرة.",
          en: "Balanced stable layers.",
        },
        nodeIndex: 0,
        payload: "pyramid",
      },
      {
        title: {
          ar: "2 · اعزل بيانات",
          en: "2 · Isolate data",
        },
        body: {
          ar: "مصنوعة وحتمية متوازية.",
          en: "Fabricated deterministic parallel data.",
        },
        nodeIndex: 1,
        payload: "seed",
      },
      {
        title: {
          ar: "3 · بوّب CI",
          en: "3 · Gate CI",
        },
        body: {
          ar: "تجزئة وحماية وتقارير.",
          en: "Sharding, protection, and reports.",
        },
        nodeIndex: 2,
        payload: "gate",
      },
      {
        title: {
          ar: "4 · قيّم واشهد",
          en: "4 · Assess and certify",
        },
        body: {
          ar: "روبرك مئة بأدلة.",
          en: "Hundred-point rubric with evidence.",
        },
        nodeIndex: 3,
        payload: "100 ✓",
      },
    ],
  },
};
