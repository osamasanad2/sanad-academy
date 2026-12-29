import type { CourseLesson } from "@/data/course-types";

export const testAutomationUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "why-automate-test-pyramid-strategy",
    titleAr:
      "لماذا نؤتمت الاختبارات؟ الهرم (Test Pyramid) واستراتيجية متجر سند",
    titleEn:
      "Why automate tests? The test pyramid and the Sanad store strategy",
    summaryAr:
      "مدخل كورس أتمتة الاختبارات (Test Automation) في عائلة اختبار البرمجيات وضمان الجودة، على متجر سند (سلة وطلبات ودفع) يرافقك طوال الكورس: ما الأتمتة وما ليست، هرم الاختبار، اختيار ما يستحق الأتمتة بحساب العائد، وأول اختبار ناجح بـVitest من أول درس.",
    summaryEn:
      "Entry to the Test Automation course in the software testing and QA family, on the Sanad store (cart, orders, payment) accompanying you throughout: what automation is and is not, the test pyramid, choosing what is worth automating by return on investment, and your first passing Vitest test in lesson one.",
    duration: "75 دقيقة",
    source: "https://vitest.dev/guide/",
    prerequisitesAr: [
      "متطلب سابق: JavaScript أو TypeScript أساسي (دوال ومتغيرات وكائنات) من كورسي JavaScript وTypeScript.",
      "موضع الكورس: عائلة اختبار البرمجيات وضمان الجودة، بعد اختبار البرمجيات وضمان الجودة وقبل التكامل المستمر عمليًا.",
    ],
    prerequisitesEn: [
      "Prerequisite: basic JavaScript or TypeScript (functions, variables, objects) from the JavaScript and TypeScript courses.",
      "Course placement: software testing and QA family, after Software Testing and QA, before hands-on continuous integration.",
    ],
    objectivesAr: [
      "شرح أتمتة الاختبارات (Test Automation) وحدودها بلا مبالغة.",
      "رسم هرم الاختبار (Test Pyramid) وتوزيع الجهد بين وحدة وتكامل ونهاية-لنهاية.",
      "اختيار حالات الأتمتة بحساب التكرار والخطر والكلفة (ROI).",
      "تشغيل أول اختبار Vitest ناجح وفاشل وقراءة تقريره.",
      "وضع استراتيجية أتمتة لمتجر سند بأهداف ومقاييس نجاح.",
    ],
    objectivesEn: [
      "Explain test automation and its limits without hype.",
      "Draw the test pyramid and distribute effort across unit, integration, and end-to-end.",
      "Choose automation candidates by frequency, risk, and cost (ROI).",
      "Run your first passing and failing Vitest test and read its report.",
      "Write an automation strategy for the Sanad store with goals and success metrics.",
    ],
    explanationAr: [
      "أتمتة الاختبارات (Test Automation) برنامج يفحص برنامجًا آخر: ينفّذ خطوات محددة ويقارن النتيجة الفعلية بالمتوقعة ويبلغك ناجحًا أو فاشلًا دون تدخل. هي لا «تختبر» بمعنى الاستكشاف البشري (Exploratory Testing) الذي يكتشف المجهول، بل تتحقق (Verification) من معلوم محدد بسرعة وتكرار لا يملّ.",
      "هرم الاختبار (Test Pyramid) يوزع الجهد: قاعدة عريضة من اختبارات الوحدة (Unit Tests) السريعة الرخيصة، طبقة وسطى من اختبارات التكامل (Integration Tests)، وقمة ضيقة من اختبارات نهاية-لنهاية (End-to-End Tests) البطيئة الهشة نسبيًا. قلب الهرم (Ice-Cream Cone) وصفة بطء وتقلّب (Flakiness).",
      "ليس كل شيء يستحق الأتمتة: حالة تُنفّذ مرة واحدة، أو واجهة تتغير كل أسبوع، أو فحص بصري ذوقي، أرخص يدويًا. القاعدة: أتمت ما يتكرر كثيرًا، وما فشله مكلف (الدفع، تسجيل الدخول)، وما حسابه دقيق ممل للبشر (الضرائب والخصومات).",
      "أدواتنا في الكورس حقيقية ومسماة: Vitest لاختبارات الوحدة والمكونات، وTesting Library لسلوك المستخدم، وPlaywright لنهاية-لنهاية وواجهات API، وGitHub Actions للتشغيل المستمر. متجر سند مثالنا الدائم: سلة تحسب الإجمالي والخصم والضريبة، وطلب يُنشأ، ودفع يُؤكد.",
    ],
    explanationEn: [
      "Test automation is a program checking another program: it runs defined steps, compares actual with expected, and reports pass or fail unattended. It does not 'test' in the human exploratory sense that discovers the unknown; it verifies the known, fast and tirelessly.",
      "The test pyramid distributes effort: a wide base of fast, cheap unit tests, a middle layer of integration tests, and a narrow top of slower, relatively brittle end-to-end tests. Inverting it (the ice-cream cone) is a recipe for slowness and flakiness.",
      "Not everything deserves automation: a case run once, a UI changing weekly, or a subjective visual check is cheaper manually. Automate what repeats often, what is expensive when broken (payment, login), and what is precise and tedious for humans (tax and discounts).",
      "Our tools are real and named: Vitest for unit and component tests, Testing Library for user behavior, Playwright for end-to-end and APIs, GitHub Actions for continuous runs. The Sanad store is our running example: a cart computing totals, discount, and tax; an order created; a payment confirmed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أول نجاح عملي: اختبار واحد صغير يتحقق أن إجمالي سلة بمنتجين صحيح. انسخه وشغّله قبل أي نظرية إضافية.",
            "شرح سطرًا سطرًا: (1) نستورد أداتين من Vitest: ‏test‏ لتعريف اختبار و‏expect‏ للتحقق من النتيجة. (2) سطر فارغ يفصل الاستيراد عن الكود لسهولة القراءة. (3) نعرّف دالة cartTotal تأخذ قائمة أسعار وتعيد رقمًا؛ هذه هي الوحدة تحت الاختبار (Unit Under Test). (4) ‏reduce‏ يجمع الأسعار بدءًا من صفر؛ ‏sum‏ المجموع الجاري و‏p‏ السعر الحالي. (5) قوس إغلاق الدالة. (6) سطر فارغ قبل الاختبار. (7) نعرّف اختبارًا اسمه يصف السلوك المتوقع، ودالته هي جسم الاختبار. (8) نتوقع أن إجمالي [100, 50] يساوي 150 تمامًا بـ‏toBe‏؛ إن اختلف فشل الاختبار وأخبرنا بالقيمتين. (9) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "First practical success: one small test verifying a two-item cart total. Copy and run it before any more theory.",
            "Line by line: (1) Import two Vitest tools: test defines a test, expect verifies a result. (2) A blank line separates imports from code for readability. (3) Define cartTotal taking a price list and returning a number; this is the unit under test. (4) reduce sums prices starting from zero; sum is the running total, p the current price. (5) Close the function. (6) A blank line before the test. (7) Define a test whose name describes the expected behavior; its function is the test body. (8) Expect the total of [100, 50] to be exactly 150 via toBe; if it differs the test fails and reports both values. (9) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "vitest";\n\nfunction cartTotal(prices: number[]): number {\n  return prices.reduce((sum, p) => sum + p, 0);\n}\n\ntest("cart total adds item prices", () => {\n  expect(cartTotal([100, 50])).toBe(150);\n});',
          explanation: {
            ar: "أصغر اختبار وحدة كامل: دالة وادعاء واحد. شغّله بـ npx vitest run.",
            en: "The smallest complete unit test: one function, one assertion. Run it with npx vitest run.",
          },
          expectedOutput:
            "✓ cart.test.ts (1 test) — Test Files 1 passed, Tests 1 passed",
        },
      },
      {
        title: {
          ar: "هرم الاختبار بالأرقام لمتجر سند",
          en: "The test pyramid in numbers for the Sanad store",
        },
        paragraphs: {
          ar: [
            "توزيع عملي لمتجرنا: نحو 70% وحدة (حساب خصم وضريبة وحالات سلة)، 20% تكامل (API مع قاعدة بيانات اختبار)، 10% نهاية-لنهاية (رحلات شراء حرجة فقط). النسب إرشادية لا قانون، لكن الاتجاه ثابت: كلما صعدت بطأ الاختبار وهشّ وغلت صيانته.",
            "زمن التغذية الراجعة (Feedback Time) هو العملة: اختبار وحدة بميلي ثوانٍ يشغّله المطور كل دقيقة، ونهاية-لنهاية بدقائق يؤجله. صمّم مجموعتك لتعطي إشارة مفيدة في أقل من عشر دقائق في خط الأنابيب (Pipeline).",
          ],
          en: [
            "A practical split for our store: about 70% unit (discount, tax, cart states), 20% integration (API with a test database), 10% end-to-end (critical purchase journeys only). Ratios are guidance, not law, but the direction is fixed: higher means slower, more brittle, costlier to maintain.",
            "Feedback time is the currency: a millisecond unit test runs every minute; a minutes-long end-to-end test gets postponed. Design your suite to give a useful signal in under ten minutes in the pipeline.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "        /\\        E2E: 12 رحلة حرجة (Playwright)\n       /  \\       ~3 دقائق، متصفح حقيقي\n      /----\\\n     /      \\     Integration: 60 اختبار API+DB\n    /--------\\    ~40 ثانية\n   /          \\   Unit: 400 اختبار حساب ومنطق\n  /____________\\  ~5 ثوانٍ (Vitest)",
          explanation: {
            ar: "هرم متجر سند: قاعدة وحدة عريضة سريعة وقمة رحلات قليلة.",
            en: "Sanad store pyramid: wide fast unit base, few journeys on top.",
          },
          expectedOutput: "المجموعة كاملة: إشارة خلال ~4 دقائق",
        },
        table: {
          title: {
            ar: "قرار: أي طبقة اختبار لهذا السلوك؟",
            en: "Decision: which test layer for this behavior?",
          },
          headers: {
            ar: ["السلوك", "الطبقة", "لماذا"],
            en: ["Behavior", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حساب خصم 10% فوق 500",
                "وحدة (Unit)",
                "حساب نقي بلا متصفح أو قاعدة",
              ],
              cellsEn: [
                "Discount 10% over 500",
                "Unit",
                "Pure calculation, no browser or database",
              ],
            },
            {
              cellsAr: [
                "إنشاء طلب يحفظ في القاعدة",
                "تكامل (Integration)",
                "عقد API مع تخزين حقيقي",
              ],
              cellsEn: [
                "Order creation persists",
                "Integration",
                "API contract with real storage",
              ],
            },
            {
              cellsAr: [
                "شراء كامل من السلة للدفع",
                "نهاية-لنهاية (E2E)",
                "رحلة مستخدم عابرة للأنظمة",
              ],
              cellsEn: [
                "Full purchase cart to payment",
                "End-to-end",
                "User journey across systems",
              ],
            },
            {
              cellsAr: [
                "لون زر تسويقي جديد",
                "يدوي/بصري",
                "حكم ذوقي لا متوقع ثابت",
              ],
              cellsEn: [
                "New marketing button color",
                "Manual/visual",
                "Subjective judgment, no fixed expectation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ماذا نؤتمت؟ حساب العائد قبل كتابة سطر",
          en: "What to automate? Return on investment before writing a line",
        },
        paragraphs: {
          ar: [
            "قيّم كل مرشح بثلاثة أسئلة: كم مرة سيُنفّذ؟ ما كلفة فوات العطل؟ كم كلفة كتابته وصيانته؟ تسجيل الدخول والدفع يتكرران كل إصدار وفواتهما كارثي، فيتصدران. صفحة «من نحن» ثابتة لا تستحق نهاية-لنهاية.",
            "ابدأ بالمسارات الحرجة (Critical Paths) واختبارات الانحدار (Regression Tests) للأعطال التي حدثت فعلًا: كل عطل إنتاجي يتحول لاختبار يمنع عودته، وهذه أعلى قيمة مضمونة.",
          ],
          en: [
            "Score each candidate with three questions: how often will it run? What does a missed defect cost? What do writing and maintenance cost? Login and payment run every release and missing them is catastrophic, so they lead. A static About page deserves no end-to-end test.",
            "Start with critical paths and regression tests for defects that actually happened: every production bug becomes a test preventing its return—the highest guaranteed value.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// مرشحون مرتبون بالأولوية لمتجر سند\nconst candidates = [\n  { name: "checkout payment", runsPerMonth: 200, defectCost: "critical" },\n  { name: "discount rules", runsPerMonth: 200, defectCost: "high" },\n  { name: "about page text", runsPerMonth: 4, defectCost: "low" },\n];\n// الأولان: أتمت فورًا. الثالث: فحص يدوي عند التغيير.',
          explanation: {
            ar: "ترتيب المرشحين بالتكرار وكلفة العطل قبل الأتمتة.",
            en: "Ranking candidates by frequency and defect cost before automating.",
          },
          expectedOutput: "أولوية: الدفع ثم الخصم؛ صفحة التعريف يدويًا",
        },
      },
      {
        title: {
          ar: "استراتيجية مكتوبة ومقاييس لا تخدع",
          en: "A written strategy and metrics that do not lie",
        },
        paragraphs: {
          ar: [
            "الاستراتيجية صفحة واحدة: أهداف (إشارة قبل الدمج)، نطاق (ماذا لا نؤتمت)، بيئات وبيانات، مسؤوليات، ومواعيد مراجعة. بلا وثيقة تتحول الأتمتة لمجموعة اختبارات لا يثق بها أحد فيتجاهلها الفريق.",
            "قِس ما يهم: زمن الإشارة، نسبة التقلّب (Flaky Rate)، الأعطال الهاربة للإنتاج (Escaped Defects)، ووقت إصلاح اختبار فاشل. نسبة التغطية وحدها مقياس خادع كما سنرى في درس التغطية والطفرات.",
          ],
          en: [
            "The strategy is one page: goals (signal before merge), scope (what we will not automate), environments and data, responsibilities, review cadence. Without it, automation becomes a suite nobody trusts and the team ignores.",
            "Measure what matters: signal time, flaky rate, escaped defects, and time to fix a failing test. Coverage alone deceives, as the coverage and mutation lesson will show.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# استراتيجية أتمتة متجر سند\n- الهدف: إشارة موثوقة قبل الدمج خلال 10 دقائق\n- النطاق: وحدة 70%، تكامل 20%، نهاية-لنهاية للرحلات الحرجة\n- لا نؤتمت: نصوص ثابتة، فحص ذوقي بصري\n- مقاييس: زمن إشارة، تقلّب < 1%، أعطال هاربة",
          explanation: {
            ar: "وثيقة استراتيجية من صفحة واحدة بأهداف ونطاق ومقاييس.",
            en: "A one-page strategy document with goals, scope, and metrics.",
          },
          expectedOutput: "استراتيجية معتمدة قبل كتابة المجموعة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أتمتة الفوضى تسرّع الفوضى",
            en: "Warning: automating chaos speeds up chaos",
          },
          body: {
            ar: "أتمتة عملية يدوية غير مستقرة أو متطلبات متغيرة يوميًا تنتج اختبارات تُعاد كتابتها باستمرار. ثبّت السلوك أولًا ثم أتمته.",
            en: "Automating an unstable manual process or daily-changing requirements produces tests rewritten constantly. Stabilize the behavior first, then automate it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قلب الهرم",
          en: "Mistake: inverting the pyramid",
        },
        body: {
          ar: "مئات اختبارات متصفح وقليل وحدة: بطء وتقلّب وصيانة غالية وإشارة متأخرة.",
          en: "Hundreds of browser tests and few unit tests: slowness, flakiness, expensive maintenance, late signal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أتمتة كل شيء",
          en: "Mistake: automating everything",
        },
        body: {
          ar: "هدف 100% أتمتة يهدر الجهد على ثابت وذوقي؛ الأتمتة استثمار بعائد لا شعار.",
          en: "A 100% automation goal wastes effort on the static and subjective; automation is an investment with return, not a slogan.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبارات لا يثق بها الفريق",
          en: "Mistake: tests the team does not trust",
        },
        body: {
          ar: "فشل كاذب متكرر يجعل الجميع يتجاهل الأحمر، فتموت قيمة المجموعة كلها.",
          en: "Repeated false failures teach everyone to ignore red, killing the whole suite's value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أول اختبار فاشل مقصودًا",
          en: "Exercise: your first deliberately failing test",
        },
        prompt: {
          ar: "عدّل مثال الدرس ليكون المتوقع 140، شغّله، واقرأ رسالة الفشل: ما المتوقع وما الفعلي وأين السطر؟ ثم أصلحه.",
          en: "Change the lesson example to expect 140, run it, and read the failure: expected, actual, and line? Then fix it.",
        },
        requirements: {
          ar: [
            "رؤية فشل حقيقي قبل الإصلاح.",
            "تحديد المتوقع والفعلي من التقرير.",
          ],
          en: [
            "See a real failure before fixing.",
            "Identify expected and actual from the report.",
          ],
        },
        hint: {
          ar: "رسالة Vitest تعرض ‎- Expected‏ و‎+ Received‏.",
          en: "Vitest shows - Expected and + Received.",
        },
        solution: {
          language: "typescript",
          code: 'test("cart total adds item prices", () => {\n  expect(cartTotal([100, 50])).toBe(150); // أصلحنا 140 إلى 150\n});',
          explanation: {
            ar: "قراءة الفشل مهارة يومية: متوقع وفعلي وموضع.",
            en: "Reading failures is a daily skill: expected, actual, location.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هرم لمنتجك",
          en: "Exercise: a pyramid for your product",
        },
        prompt: {
          ar: "اختر تطبيقًا تعرفه ووزّع 10 سلوكيات على الطبقات الثلاث مع تبرير سطر لكل سلوك.",
          en: "Pick an app you know and distribute 10 behaviors across the three layers with a one-line justification each.",
        },
        requirements: {
          ar: ["قاعدة وحدة أعرض من القمة.", "تبرير بالسرعة والخطر لا بالعادة."],
          en: [
            "Unit base wider than the top.",
            "Justify by speed and risk, not habit.",
          ],
        },
        hint: {
          ar: "اسأل: هل أحتاج متصفحًا حقيقيًا لإثبات هذا؟",
          en: "Ask: do I need a real browser to prove this?",
        },
        solution: {
          language: "markdown",
          code: "| السلوك | الطبقة | التبرير |\n| حساب ضريبة | وحدة | حساب نقي سريع |\n| دفع كامل | نهاية-لنهاية | رحلة حرجة عابرة للأنظمة |",
          explanation: {
            ar: "جدول توزيع مبرر هو بداية استراتيجية حقيقية.",
            en: "A justified distribution table starts a real strategy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأتمتة تحقق سريع متكرر من معلوم، لا بديل عن الاستكشاف البشري.",
      "الهرم: وحدة عريضة سريعة، تكامل وسط، نهاية-لنهاية قليلة حرجة.",
      "أتمت بالتكرار والخطر والعائد، لا بشعار كل شيء.",
      "أول اختبار Vitest ناجح وفاشل وقراءة تقريره مهارة أساسية.",
    ],
    takeawaysEn: [
      "Automation is fast repeated verification of the known, not a replacement for human exploration.",
      "Pyramid: wide fast unit base, integration middle, few critical end-to-end.",
      "Automate by frequency, risk, and return—not by an everything slogan.",
      "Running a first passing and failing Vitest test and reading its report is a core skill.",
    ],
    glossary: [
      {
        term: "Test Automation",
        termAr: "أتمتة الاختبارات",
        definition: {
          ar: "برنامج ينفّذ خطوات فحص ويقارن النتائج بالمتوقع تلقائيًا.",
          en: "A program executing check steps and comparing results with expected automatically.",
        },
      },
      {
        term: "Test Pyramid",
        termAr: "هرم الاختبار",
        definition: {
          ar: "توزيع الجهد: وحدة كثيرة سريعة ونهاية-لنهاية قليلة بطيئة.",
          en: "Effort distribution: many fast unit tests, few slow end-to-end.",
        },
      },
      {
        term: "Regression Test",
        termAr: "اختبار الانحدار",
        definition: {
          ar: "اختبار يمنع عودة عطل أو كسر سلوك كان يعمل.",
          en: "A test preventing a defect's return or breaking working behavior.",
        },
      },
      {
        term: "Flaky Test",
        termAr: "الاختبار المتقلب",
        definition: {
          ar: "ينجح ويفشل دون تغيير الكود، فيدمر الثقة بالمجموعة.",
          en: "Passes and fails with no code change, destroying suite trust.",
        },
      },
    ],
    code: "        /\\        E2E: 12 رحلة حرجة (Playwright)\n       /  \\       ~3 دقائق، متصفح حقيقي\n      /----\\\n     /      \\     Integration: 60 اختبار API+DB\n    /--------\\    ~40 ثانية\n   /          \\   Unit: 400 اختبار حساب ومنطق\n  /____________\\  ~5 ثوانٍ (Vitest)",
    quiz: [
      {
        questionAr:
          "فريق لديه 300 اختبار متصفح و20 اختبار وحدة، والمجموعة تستغرق ساعة وتتقلب. التشخيص؟",
        questionEn:
          "A team has 300 browser tests and 20 unit tests; the suite takes an hour and flakes. Diagnosis?",
        optionsAr: [
          "هرم مقلوب: انقل ما يمكن لطبقات أسرع وأبقِ رحلات حرجة فقط",
          "أضف خوادم أكثر فقط وستختفي المشكلة",
          "احذف كل اختبارات المتصفح فورًا",
          "زد إعادة المحاولة حتى تنجح دائمًا",
        ],
        optionsEn: [
          "Inverted pyramid: move what you can to faster layers, keep only critical journeys",
          "Just add more servers and it disappears",
          "Delete all browser tests immediately",
          "Increase retries until always green",
        ],
        answer: 0,
        explanationAr:
          "البطء والتقلّب أعراض توزيع خاطئ؛ الحل إعادة توزيع لا عتاد فقط.",
        explanationEn:
          "Slowness and flakiness symptomize wrong distribution; redistribute, not just hardware.",
      },
      {
        questionAr: "أي مرشح أولى بالأتمتة أولًا؟",
        questionEn: "Which candidate deserves automation first?",
        optionsAr: [
          "نص صفحة تعريفية ثابت",
          "دفع يتكرر كل إصدار وفوات عطله يوقف الإيراد",
          "فحص ذوقي للون حملة لمرة واحدة",
          "ميزة ستُلغى الشهر القادم",
        ],
        optionsEn: [
          "Static about-page text",
          "Payment repeating every release whose missed defect stops revenue",
          "One-off subjective campaign color check",
          "A feature being removed next month",
        ],
        answer: 1,
        explanationAr: "التكرار العالي وكلفة العطل العالية أعلى عائد.",
        explanationEn:
          "High frequency and high defect cost give the highest return.",
      },
      {
        questionAr: "ماذا يميز الأتمتة عن الاختبار الاستكشافي؟",
        questionEn: "What distinguishes automation from exploratory testing?",
        optionsAr: [
          "الأتمتة تكتشف أعطالًا لم تُتصور أبدًا",
          "الاستكشاف أسرع دائمًا من أي أتمتة",
          "الأتمتة تتحقق من متوقع معلوم، والاستكشاف يكتشف المجهول",
          "لا فرق، كلاهما تنفيذ خطوات مكتوبة",
        ],
        optionsEn: [
          "Automation discovers never-imagined defects",
          "Exploration is always faster than automation",
          "Automation verifies known expectations; exploration discovers the unknown",
          "No difference; both run written steps",
        ],
        answer: 2,
        explanationAr: "يكملان بعضهما: استكشف لتتعلم، وأتمت لتتحقق باستمرار.",
        explanationEn:
          "They complement: explore to learn, automate to verify continuously.",
      },
      {
        questionAr: "أي مقياس أخطر إذا ارتفع وحده رغم تغطية عالية؟",
        questionEn:
          "Which rising metric is most dangerous despite high coverage?",
        optionsAr: [
          "عدد أسطر الاختبارات",
          "عدد ملفات الاختبار",
          "سرعة كتابة اختبارات جديدة",
          "الأعطال الهاربة للإنتاج ونسبة التقلّب",
        ],
        optionsEn: [
          "Number of test lines",
          "Number of test files",
          "Speed of writing new tests",
          "Escaped production defects and flaky rate",
        ],
        answer: 3,
        explanationAr: "التغطية العالية مع هروب أعطال وتقلّب تعني ثقة زائفة.",
        explanationEn:
          "High coverage with escaping defects and flakiness means false confidence.",
      },
    ],
  },
  {
    slug: "vitest-first-unit-tests-assertions",
    titleAr:
      "اختبارات الوحدة بـVitest: الترتيب والفعل والتحقق (AAA) والمطابِقات (Matchers)",
    titleEn: "Unit tests with Vitest: arrange-act-assert (AAA) and matchers",
    summaryAr:
      "إعداد Vitest في مشروع TypeScript، بنية اختبار مقروءة بثلاث مراحل، مطابِقات دقيقة للأرقام والنصوص والمصفوفات والأخطاء والقيم العشرية، وتسمية تصف السلوك لا التنفيذ، على منطق سلة متجر سند.",
    summaryEn:
      "Setting up Vitest in a TypeScript project, a readable three-phase test structure, precise matchers for numbers, strings, arrays, errors, and floats, and names describing behavior not implementation, on Sanad store cart logic.",
    duration: "85 دقيقة",
    source: "https://vitest.dev/api/expect.html",
    prerequisitesAr: [
      "الدرس السابق: هرم الاختبار واستراتيجية الأتمتة.",
      "دوال ومصفوفات وكائنات في TypeScript.",
    ],
    prerequisitesEn: [
      "Previous lesson: test pyramid and automation strategy.",
      "Functions, arrays, and objects in TypeScript.",
    ],
    objectivesAr: [
      "تثبيت Vitest وتهيئته وتشغيله بوضعي المراقبة والتشغيل الواحد.",
      "كتابة اختبار بمراحل الترتيب والفعل والتحقق (Arrange-Act-Assert).",
      "اختيار المطابِق (Matcher) الصحيح: toBe وtoEqual وtoThrow وtoBeCloseTo.",
      "تسمية اختبارات تصف سلوكًا وشرطًا ونتيجة.",
      "عزل كل اختبار عن غيره بلا حالة مشتركة متسربة.",
    ],
    objectivesEn: [
      "Install and configure Vitest; run watch and single-run modes.",
      "Write a test in arrange-act-assert phases.",
      "Choose the right matcher: toBe, toEqual, toThrow, toBeCloseTo.",
      "Name tests describing behavior, condition, and outcome.",
      "Isolate each test with no leaked shared state.",
    ],
    explanationAr: [
      "اختبار الوحدة (Unit Test) يفحص أصغر وحدة منطق معزولة: دالة خصم، أو حساب ضريبة، دون قاعدة أو شبكة أو متصفح. سرعته (ميلي ثوانٍ) تجعله يشغّل مع كل حفظ، وموضعه الدقيق يجعل الفشل يشير للسطر المذنب فورًا.",
      "بنية الترتيب والفعل والتحقق (Arrange-Act-Assert، اختصارًا AAA) تجعل كل اختبار قصة قصيرة: جهّز المدخلات، نفّذ فعلًا واحدًا، تحقق من نتيجة واحدة منطقيًا. اختبار يفعل ثلاثة أشياء ويتحقق من خمسة لا يخبرك أيها كسر عند الفشل.",
      "المطابِق (Matcher) هو فعل التحقق: toBe للمساواة الصارمة والقيم الأولية، وtoEqual للمساواة العميقة في الكائنات والمصفوفات، وtoThrow للأخطاء المتوقعة، وtoBeCloseTo للأعداد العشرية التي لا تُخزن بدقة تامة في الفاصلة العائمة.",
      "الاسم الجيد وثيقة: «يطبق خصم 10% عند تجاوز 500» أفضل من «اختبار الخصم 2». عند فشل بعد سنة، الاسم وحده يخبرك ما انكسر قبل فتح الكود.",
    ],
    explanationEn: [
      "A unit test checks the smallest isolated logic unit: a discount function or tax calculation, with no database, network, or browser. Its speed (milliseconds) lets it run on every save, and its precision makes failure point at the guilty line immediately.",
      "Arrange-act-assert (AAA) makes each test a short story: prepare inputs, perform one action, verify one logical outcome. A test doing three things and verifying five does not tell you which broke when it fails.",
      "The matcher is the verification verb: toBe for strict equality and primitives, toEqual for deep equality in objects and arrays, toThrow for expected errors, toBeCloseTo for decimals not stored exactly in floating point.",
      "A good name is documentation: 'applies 10% discount over 500' beats 'discount test 2'. When it fails a year later, the name alone tells you what broke before opening code.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "اختبار خصم صغير بمراحل AAA واضحة؛ انسخه وشغّله ثم غيّر عتبة الخصم ولاحظ الفشل.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Vitest. (2) نستورد الدالة تحت الاختبار من ملف السلة؛ الاختبار في ملف مجاور cart.test.ts. (3) سطر فارغ فاصل. (4) اسم الاختبار يصف الشرط والنتيجة، والدالة جسمه. (5) الترتيب (Arrange): مدخل واحد واضح، إجمالي 600. (6) الفعل (Act): استدعاء واحد للدالة؛ لا أفعال إضافية تخفي سبب الفشل. (7) التحقق (Assert): 600 ناقص 10% يساوي 540 تمامًا، وtoBe مناسب لعدد صحيح. (8) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small discount test with clear AAA phases; copy, run, then change the discount threshold and watch it fail.",
            "Line by line: (1) Import test and expect from Vitest. (2) Import the function under test from the cart file; the test lives beside it in cart.test.ts. (3) A separating blank line. (4) The test name describes condition and outcome; the function is its body. (5) Arrange: one clear input, total 600. (6) Act: a single call; no extra actions hiding the failure cause. (7) Assert: 600 minus 10% is exactly 540, and toBe fits an integer. (8) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "vitest";\nimport { applyDiscount } from "./cart";\n\ntest("applies 10% discount over 500", () => {\n  const total = 600; // Arrange: تجهيز\n  const result = applyDiscount(total); // Act: فعل\n  expect(result).toBe(540); // Assert: تحقق\n});',
          explanation: {
            ar: "اختبار AAA نموذجي بسطر لكل مرحلة. شغّله بـ npx vitest run cart.test.ts.",
            en: "A model AAA test, one line per phase. Run with npx vitest run cart.test.ts.",
          },
          expectedOutput: "✓ cart.test.ts (1 test) — Tests 1 passed",
        },
      },
      {
        title: {
          ar: "الإعداد والتشغيل: مراقبة محليًا وتشغيل واحد في CI",
          en: "Setup and running: watch locally, single run in CI",
        },
        paragraphs: {
          ar: [
            "ثبّت Vitest كاعتماد تطوير، وأضف سكربت test للمراقبة أثناء التطوير وtest:run للتشغيل الواحد الذي ينتهي برمز خروج (Exit Code) يقرأه خط الأنابيب. وضع المراقبة لا ينتهي أبدًا، فهو سمّ في CI.",
            "ملف تهيئة صريح يحدد بيئة الاختبار ونمط الملفات ‎*.test.ts‎ ومهلة قصوى؛ التهيئة الضمنية الغامضة مصدر «يعمل عندي» الشهير.",
          ],
          en: [
            "Install Vitest as a dev dependency; add a test script for watch during development and test:run for the single run ending with an exit code the pipeline reads. Watch mode never ends—poison in CI.",
            "An explicit config sets the test environment, the *.test.ts pattern, and a timeout; vague implicit config breeds the famous 'works on my machine'.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'npm install --save-dev vitest\n# package.json scripts:\n#   "test": "vitest"            # مراقبة أثناء التطوير\n#   "test:run": "vitest run"    # تشغيل واحد لخط الأنابيب\nnpx vitest run src/cart.test.ts',
          explanation: {
            ar: "تثبيت وسكربتان وتشغيل ملف واحد محدد.",
            en: "Install, two scripts, and running one specific file.",
          },
          expectedOutput:
            "Test Files 1 passed — Tests 4 passed — Duration 0.42s",
        },
        table: {
          title: {
            ar: "قرار: أي مطابِق لهذه القيمة؟",
            en: "Decision: which matcher for this value?",
          },
          headers: {
            ar: ["القيمة", "المطابِق", "لماذا"],
            en: ["Value", "Matcher", "Why"],
          },
          rows: [
            {
              cellsAr: ["عدد صحيح أو نص", "toBe", "مساواة صارمة دقيقة"],
              cellsEn: ["Integer or string", "toBe", "Exact strict equality"],
            },
            {
              cellsAr: ["كائن أو مصفوفة", "toEqual", "مقارنة عميقة بالمحتوى"],
              cellsEn: [
                "Object or array",
                "toEqual",
                "Deep content comparison",
              ],
            },
            {
              cellsAr: ["خطأ متوقع", "toThrow", "يلف الاستدعاء ويفحص الرسالة"],
              cellsEn: [
                "Expected error",
                "toThrow",
                "Wraps the call, checks message",
              ],
            },
            {
              cellsAr: [
                "عدد عشري محسوب",
                "toBeCloseTo",
                "الفاصلة العائمة تقريبية",
              ],
              cellsEn: [
                "Computed decimal",
                "toBeCloseTo",
                "Floating point is approximate",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "المطابِقات بدقة: مساواة وأخطاء وعشريات",
          en: "Matchers precisely: equality, errors, and floats",
        },
        paragraphs: {
          ar: [
            "‏toBe‏ يقارن بالهوية الصارمة فيفشل مع كائنين متساويين شكلًا؛ ‏toEqual‏ يقارن بعمق. الخطأ المتوقع يُفحص بلفّ الاستدعاء في دالة مع ‏toThrow‏، وإلا رمى الخطأ قبل أن يصل التحقق. العشريات بـ‏toBeCloseTo‏ لأن 0.1+0.2 لا يساوي 0.3 في الفاصلة العائمة.",
            "تجنب مطابِقات فضفاضة مثل toBeTruthy حيث يهم الرقم الدقيق؛ اختبار يقبل أي قيمة «صادقة» يمرر أعطالًا حقيقية. كن دقيقًا بقدر ما يهم السلوك.",
          ],
          en: [
            "toBe compares strict identity and fails on two equal-shaped objects; toEqual compares deeply. Expected errors are checked by wrapping the call in a function with toThrow, else the error throws before assertion. Decimals use toBeCloseTo because 0.1+0.2 is not 0.3 in floating point.",
            "Avoid loose matchers like toBeTruthy where the exact number matters; a test accepting any truthy value passes real defects. Be as precise as the behavior demands.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'expect({ id: 1, qty: 2 }).toEqual({ id: 1, qty: 2 });\nexpect(() => applyDiscount(-5)).toThrow("total cannot be negative");\nexpect(0.1 + 0.2).toBeCloseTo(0.3);\nexpect(["book", "pen"]).toContain("pen");\nexpect(applyDiscount(400)).toBe(400); // تحت العتبة: بلا خصم',
          explanation: {
            ar: "خمسة مطابِقات كل في موضعه الصحيح.",
            en: "Five matchers, each in its correct place.",
          },
          expectedOutput: "Tests 5 passed",
        },
      },
      {
        title: {
          ar: "العزل والتسمية: اختبارات مستقلة بأسماء وثائقية",
          en: "Isolation and naming: independent tests with documentary names",
        },
        paragraphs: {
          ar: [
            "كل اختبار يبني بياناته بنفسه ولا يعتمد على ترتيب التنفيذ أو حالة تركها سابق؛ الاعتماد على الترتيب يجعل الفشل يظهر ويختفي بحسب التشغيل. ‏describe‏ يجمع سلوكيات دالة واحدة، و‏beforeEach‏ يجهز حالة جديدة نظيفة لكل اختبار.",
            "صيغة اسم عملية: [سلوك] عند [شرط] يعطي [نتيجة]. مجموعة أسماء كهذه تُقرأ كمواصفة (Specification) للمنتج، وهي أول ما يقرأه مطور جديد.",
          ],
          en: [
            "Each test builds its own data and depends on neither execution order nor state left by a predecessor; order dependence makes failures appear and vanish by run. describe groups one function's behaviors; beforeEach prepares fresh clean state per test.",
            "A practical name formula: [behavior] when [condition] gives [outcome]. A suite of such names reads as a product specification—the first thing a new developer reads.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'describe("applyDiscount", () => {\n  test("gives no discount at exactly 500", () => {\n    expect(applyDiscount(500)).toBe(500);\n  });\n  test("rejects a negative total", () => {\n    expect(() => applyDiscount(-1)).toThrow();\n  });\n});',
          explanation: {
            ar: "تجميع describe وأسماء سلوك وشرط ونتيجة.",
            en: "describe grouping and behavior-condition-outcome names.",
          },
          expectedOutput: "✓ applyDiscount (2 tests) — Tests 2 passed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبار واحد، سبب فشل واحد",
            en: "Tip: one test, one failure reason",
          },
          body: {
            ar: "إذا احتجت كلمة «و» مرتين في اسم الاختبار فغالبًا هو اختباران. قسّمه ليعرف القارئ فورًا ما انكسر.",
            en: "If a test name needs 'and' twice, it is probably two tests. Split it so readers instantly know what broke.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: toBe مع الكائنات",
          en: "Mistake: toBe with objects",
        },
        body: {
          ar: "كائنان متساويان شكلًا يفشلان بـtoBe لأنه يقارن الهوية؛ استخدم toEqual.",
          en: "Two equal-shaped objects fail toBe because it compares identity; use toEqual.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة مشتركة بين الاختبارات",
          en: "Mistake: shared state between tests",
        },
        body: {
          ar: "مصفوفة عامة يعدّلها اختبار تلوث التالي؛ ابنِ بيانات جديدة داخل كل اختبار.",
          en: "A global array mutated by one test pollutes the next; build fresh data inside each test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق فضفاض",
          en: "Mistake: loose assertions",
        },
        body: {
          ar: "toBeTruthy يمرر 1 و999 معًا؛ ادّعِ القيمة الدقيقة التي يهمها السلوك.",
          en: "toBeTruthy passes both 1 and 999; assert the exact value the behavior cares about.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبارات ضريبة",
          en: "Exercise: tax tests",
        },
        prompt: {
          ar: "اكتب ثلاثة اختبارات لدالة tax(amount) بنسبة 15%: صفر، مبلغ عادي، ومبلغ سالب يرمي خطأ.",
          en: "Write three tests for tax(amount) at 15%: zero, a normal amount, and a negative amount throwing.",
        },
        requirements: {
          ar: ["أسماء سلوك وشرط ونتيجة.", "مطابِق عشري حيث يلزم."],
          en: [
            "Behavior-condition-outcome names.",
            "Decimal matcher where needed.",
          ],
        },
        hint: {
          ar: "ضريبة 200 هي 30 تمامًا؛ جرّب 99.99 للعشريات.",
          en: "Tax on 200 is exactly 30; try 99.99 for decimals.",
        },
        solution: {
          language: "typescript",
          code: 'test("tax of zero is zero", () => expect(tax(0)).toBe(0));\ntest("tax adds 15%", () => expect(tax(200)).toBeCloseTo(30));\ntest("tax rejects negative", () => expect(() => tax(-1)).toThrow());',
          explanation: {
            ar: "ثلاث حالات: حدّي وعادي وخطأ.",
            en: "Three cases: boundary, normal, and error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح مطابِقات",
          en: "Exercise: fix the matchers",
        },
        prompt: {
          ar: "أصلح: expect(cart.items).toBe([{id:1}]) وexpect(0.1+0.2).toBe(0.3) واشرح سبب كل إصلاح.",
          en: "Fix expect(cart.items).toBe([{id:1}]) and expect(0.1+0.2).toBe(0.3), explaining each fix.",
        },
        requirements: {
          ar: ["مطابِق عميق للمصفوفة.", "مطابِق تقريبي للعشري."],
          en: [
            "Deep matcher for the array.",
            "Approximate matcher for the decimal.",
          ],
        },
        hint: {
          ar: "الهوية مقابل المحتوى، والدقة مقابل التقريب.",
          en: "Identity versus content; exactness versus approximation.",
        },
        solution: {
          language: "typescript",
          code: "expect(cart.items).toEqual([{ id: 1 }]);\nexpect(0.1 + 0.2).toBeCloseTo(0.3);",
          explanation: {
            ar: "toEqual للمحتوى وtoBeCloseTo للفاصلة العائمة.",
            en: "toEqual for content, toBeCloseTo for floating point.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار الوحدة معزول وسريع ويشير للسطر المذنب.",
      "AAA: ترتيب وفعل واحد وتحقق واحد منطقي.",
      "المطابِق الصحيح نصف دقة الاختبار.",
      "الأسماء الوثائقية والعزل يجعلان المجموعة مواصفة حية.",
    ],
    takeawaysEn: [
      "A unit test is isolated, fast, and points at the guilty line.",
      "AAA: arrange, one act, one logical assert.",
      "The right matcher is half a test's precision.",
      "Documentary names and isolation make the suite a living specification.",
    ],
    glossary: [
      {
        term: "Unit Test",
        termAr: "اختبار الوحدة",
        definition: {
          ar: "فحص أصغر وحدة منطق معزولة عن القاعدة والشبكة والمتصفح.",
          en: "Checking the smallest logic unit isolated from database, network, and browser.",
        },
      },
      {
        term: "Arrange-Act-Assert",
        termAr: "الترتيب والفعل والتحقق",
        definition: {
          ar: "بنية اختبار: تجهيز مدخلات ثم فعل واحد ثم تحقق.",
          en: "Test structure: prepare inputs, one action, then verify.",
        },
      },
      {
        term: "Matcher",
        termAr: "المطابِق",
        definition: {
          ar: "فعل التحقق في expect مثل toBe وtoEqual.",
          en: "The verification verb in expect, like toBe and toEqual.",
        },
      },
      {
        term: "Exit Code",
        termAr: "رمز الخروج",
        definition: {
          ar: "رقم نهاية العملية: صفر نجاح وغيره فشل يقرأه خط الأنابيب.",
          en: "Process end number: zero success, non-zero failure the pipeline reads.",
        },
      },
    ],
    code: 'npm install --save-dev vitest\n# package.json scripts:\n#   "test": "vitest"            # مراقبة أثناء التطوير\n#   "test:run": "vitest run"    # تشغيل واحد لخط الأنابيب\nnpx vitest run src/cart.test.ts',
    quiz: [
      {
        questionAr:
          "اختبار expect(user).toBe({id:1}) يفشل رغم تطابق الشكل. السبب والحل؟",
        questionEn:
          "expect(user).toBe({id:1}) fails despite identical shape. Cause and fix?",
        optionsAr: [
          "الكائن يحتاج تجميدًا قبل المقارنة",
          "toBe يقارن الهوية؛ استخدم toEqual للمحتوى العميق",
          "زد مهلة الاختبار",
          "حوّل الكائن لنص وقارن",
        ],
        optionsEn: [
          "The object needs freezing before comparison",
          "toBe compares identity; use toEqual for deep content",
          "Increase the test timeout",
          "Convert the object to string and compare",
        ],
        answer: 1,
        explanationAr: "مرجعان مختلفان لا يتساويان بالهوية أبدًا.",
        explanationEn: "Two different references are never identical.",
      },
      {
        questionAr: "أي اختبار أفضل بنية؟",
        questionEn: "Which test is best structured?",
        optionsAr: [
          "خمسة أفعال وعشرة تحققات في اختبار واحد شامل",
          "بلا تحقق ما دام لم يرمِ خطأ",
          "فعل واحد وتحقق منطقي واحد واسم يصف السلوك",
          "اسم مختصر مثل test1 لتوفير الوقت",
        ],
        optionsEn: [
          "Five acts and ten asserts in one comprehensive test",
          "No assertion as long as nothing throws",
          "One act, one logical assert, a name describing behavior",
          "A short name like test1 to save time",
        ],
        answer: 2,
        explanationAr: "عند الفشل تعرف فورًا أي سلوك انكسر.",
        explanationEn: "On failure you instantly know which behavior broke.",
      },
      {
        questionAr: "لماذا يفشل expect(0.1+0.2).toBe(0.3)؟",
        questionEn: "Why does expect(0.1+0.2).toBe(0.3) fail?",
        optionsAr: [
          "Vitest لا يدعم الأعداد العشرية",
          "الجمع في JavaScript غير دقيق دائمًا حتى للأعداد الصحيحة",
          "يلزم تحويل النتيجة لنص أولًا",
          "الفاصلة العائمة تخزن العشريات تقريبًا؛ استخدم toBeCloseTo",
        ],
        optionsEn: [
          "Vitest does not support decimals",
          "JavaScript addition is always inexact even for integers",
          "The result must be converted to string first",
          "Floating point stores decimals approximately; use toBeCloseTo",
        ],
        answer: 3,
        explanationAr: "0.30000000000000004 هي القيمة الفعلية.",
        explanationEn: "0.30000000000000004 is the actual value.",
      },
      {
        questionAr: "اختبار ينجح وحده ويفشل ضمن المجموعة. أول اشتباه؟",
        questionEn:
          "A test passes alone but fails in the suite. First suspicion?",
        optionsAr: [
          "حالة مشتركة أو اعتماد على ترتيب التنفيذ",
          "Vitest معطوب ويجب تغييره",
          "عدد الاختبارات تجاوز الحد المسموح",
          "أسماء الاختبارات طويلة أكثر من اللازم",
        ],
        optionsEn: [
          "Shared state or execution-order dependence",
          "Vitest is broken and must be replaced",
          "Test count exceeded the allowed limit",
          "Test names are too long",
        ],
        answer: 0,
        explanationAr: "العزل المكسور أشهر سبب لاختلاف وحده عن المجموعة.",
        explanationEn:
          "Broken isolation is the classic cause of alone-versus-suite differences.",
      },
    ],
  },
  {
    slug: "test-design-boundaries-parameterized-property",
    titleAr:
      "تصميم حالات الاختبار: الحدود (Boundaries) والمُعامَلة (Parameterized) والخصائص (Property-Based)",
    titleEn:
      "Test case design: boundaries, parameterized, and property-based tests",
    summaryAr:
      "اختيار مدخلات ذكية بدل العشوائية: تقسيم التكافؤ، تحليل القيم الحدّية، جداول حالات مُعامَلة بـtest.each، واختبارات خصائص بـfast-check تولّد مئات الحالات وتقلّص الفشل لأصغر مثال، على قواعد خصم وشحن متجر سند.",
    summaryEn:
      "Choosing smart inputs instead of random ones: equivalence partitioning, boundary value analysis, parameterized case tables with test.each, and property-based tests with fast-check generating hundreds of cases and shrinking failures to the smallest example, on Sanad store discount and shipping rules.",
    duration: "90 دقيقة",
    source: "https://vitest.dev/api/#test-each",
    prerequisitesAr: [
      "اختبارات وحدة Vitest والمطابِقات من الدرس السابق.",
      "شروط ومقارنات في TypeScript.",
    ],
    prerequisitesEn: [
      "Vitest unit tests and matchers from the previous lesson.",
      "Conditionals and comparisons in TypeScript.",
    ],
    objectivesAr: [
      "تقسيم المدخلات لفئات تكافؤ (Equivalence Partitions) واختيار ممثل لكل فئة.",
      "فحص القيم الحدّية (Boundary Values) حول كل عتبة بثلاث نقاط.",
      "كتابة حالات مُعامَلة (Parameterized) بجدول test.each مقروء.",
      "صياغة خصائص (Properties) ثابتة واختبارها بـfast-check.",
      "قراءة مثال مضاد مُقلَّص (Shrunk Counterexample) وإصلاح سببه.",
    ],
    objectivesEn: [
      "Partition inputs into equivalence classes and pick a representative each.",
      "Probe boundary values around every threshold with three points.",
      "Write parameterized cases with a readable test.each table.",
      "Formulate invariant properties and test them with fast-check.",
      "Read a shrunk counterexample and fix its cause.",
    ],
    explanationAr: [
      "الأعطال تتجمع عند الحدود لا في الوسط: خصم فوق 500 يعني فحص 499 و500 و501، لأن خطأ «أكبر» مقابل «أكبر أو يساوي» يسكن هناك بالضبط. تحليل القيم الحدّية (Boundary Value Analysis) ثلاث نقاط حول كل عتبة: قبلها وعندها وبعدها.",
      "تقسيم التكافؤ (Equivalence Partitioning) يجمع المدخلات التي يعاملها الكود بالطريقة نفسها: سالب، صفر، تحت العتبة، فوقها. ممثل واحد لكل فئة يكفي غالبًا، فينهار فضاء لا نهائي لعدد حالات صغير مدروس.",
      "الاختبارات المُعامَلة (Parameterized Tests) تنفّذ منطق تحقق واحدًا على جدول حالات؛ كل صف اختبار مستقل باسمه وفشله، فلا يخفي صف فاشل بقية الصفوف كما تفعل حلقة داخل اختبار واحد.",
      "اختبار الخصائص (Property-Based Testing) يقلب التفكير: بدل أمثلة محددة تصف خاصية يجب أن تصمد دائمًا (الإجمالي بعد الخصم لا يتجاوز قبله أبدًا) وتولّد الأداة مئات المدخلات العشوائية، وعند فشل تقلّص (Shrinking) المثال لأصغر حالة كاشفة.",
    ],
    explanationEn: [
      "Defects cluster at boundaries, not middles: discount over 500 means probing 499, 500, and 501, because the greater-versus-greater-or-equal bug lives exactly there. Boundary value analysis is three points around every threshold: before, at, and after.",
      "Equivalence partitioning groups inputs the code treats identically: negative, zero, below threshold, above it. One representative per class usually suffices, collapsing an infinite space into a small deliberate case set.",
      "Parameterized tests run one verification logic over a case table; each row is an independent test with its own name and failure, so a failing row never hides the rest as a loop inside one test does.",
      "Property-based testing inverts thinking: instead of fixed examples you state a property that must always hold (total after discount never exceeds before) and the tool generates hundreds of random inputs; on failure it shrinks the example to the smallest revealing case.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ثلاث نقاط حول عتبة الخصم 500 في جدول واحد؛ هذا أصغر تصميم حالات احترافي.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Vitest. (2) نستورد دالة الخصم تحت الاختبار. (3) سطر فارغ. (4) ‏test.each‏ يستقبل جدول حالات وينفّذ الاختبار مرة لكل صف. (5) قبل العتبة بنقطة: 499 بلا خصم. (6) عند العتبة تمامًا: 500 بلا خصم لأن الشرط «فوق» لا «عند أو فوق». (7) بعد العتبة بنقطة: 501 بخصم 10% يعطي 450.9. (8) اسم الاختبار فيه ‎%i‎ يُستبدل بقيم الصف، والدالة تستقبل المدخل والمتوقع. (9) تحقق تقريبي لأن 450.9 عشري. (10) إغلاق.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "Three points around the 500 discount threshold in one table; the smallest professional case design.",
            "Line by line: (1) Import test and expect from Vitest. (2) Import the discount function under test. (3) A blank line. (4) test.each takes a case table and runs the test once per row. (5) One point below threshold: 499, no discount. (6) Exactly at threshold: 500, no discount because the rule is over, not at-or-over. (7) One point above: 501 with 10% off gives 450.9. (8) The name's %i placeholders fill from the row; the function receives input and expected. (9) Approximate assertion because 450.9 is decimal. (10) Close.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "vitest";\nimport { applyDiscount } from "./cart";\n\ntest.each([\n  [499, 499],\n  [500, 500],\n  [501, 450.9],\n])("applyDiscount(%i) = %i", (total, expected) => {\n  expect(applyDiscount(total)).toBeCloseTo(expected);\n});',
          explanation: {
            ar: "حدود ثلاثية بجدول مُعامَل؛ كل صف اختبار مستقل.",
            en: "Three-point boundaries in a parameterized table; each row an independent test.",
          },
          expectedOutput:
            "✓ applyDiscount(499) ✓ applyDiscount(500) ✓ applyDiscount(501) — Tests 3 passed",
        },
      },
      {
        title: {
          ar: "فئات التكافؤ لقاعدة شحن",
          en: "Equivalence classes for a shipping rule",
        },
        paragraphs: {
          ar: [
            "شحن مجاني فوق 200، و30 لما دون، ويرفض الوزن السالب: فئات هي سالب وصفر وتحت 200 وعندها وفوقها. خمس حالات مدروسة تغطي ما لا تغطيه خمسون قيمة عشوائية في الوسط.",
            "ارسم الفئات من المتطلبات قبل الكود؛ فئة نسيها الكود أصلًا (وزن صفر؟) تظهر في التصميم ولا تظهر في قراءة التنفيذ.",
          ],
          en: [
            "Free shipping over 200, 30 below, negative weight rejected: classes are negative, zero, below 200, at it, above it. Five deliberate cases cover what fifty random middle values do not.",
            "Draw classes from requirements before code; a class the code forgot entirely (zero weight?) appears in design, not in reading implementation.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test.each([\n  // [المبلغ, رسم الشحن المتوقع, الفئة]\n  [0, 30, "صفر"],\n  [199, 30, "تحت العتبة"],\n  [200, 30, "عند العتبة: الشرط فوق"],\n  [201, 0, "فوق العتبة: مجاني"],\n])("shippingFee(%i) = %i (%s)", (amount, fee) => {\n  expect(shippingFee(amount)).toBe(fee);\n});',
          explanation: {
            ar: "فئات تكافؤ وحدود في جدول واحد موثق بالفئة.",
            en: "Equivalence classes and boundaries in one documented table.",
          },
          expectedOutput: "Tests 4 passed",
        },
        table: {
          title: {
            ar: "قرار: مثال محدد أم جدول أم خاصية؟",
            en: "Decision: fixed example, table, or property?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Situation", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة بعتبة واحدة",
                "جدول حدود مُعامَل",
                "ثلاث نقاط حول العتبة تكفي",
              ],
              cellsEn: [
                "Single-threshold rule",
                "Parameterized boundary table",
                "Three points around threshold suffice",
              ],
            },
            {
              cellsAr: [
                "ثابت رياضي لكل مدخل",
                "خاصية fast-check",
                "مئات حالات مولّدة وتقليص",
              ],
              cellsEn: [
                "Mathematical invariant for all inputs",
                "fast-check property",
                "Hundreds generated cases plus shrinking",
              ],
            },
            {
              cellsAr: [
                "عطل تاريخي محدد",
                "مثال انحدار صريح",
                "يحرس العطل بالاسم للأبد",
              ],
              cellsEn: [
                "Specific historical bug",
                "Explicit regression example",
                "Guards the bug by name forever",
              ],
            },
            {
              cellsAr: ["سلوك واحد بسيط", "مثال AAA واحد", "لا تعقيد بلا حاجة"],
              cellsEn: [
                "One simple behavior",
                "Single AAA example",
                "No unneeded complexity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خصائص ثابتة بـfast-check",
          en: "Invariant properties with fast-check",
        },
        paragraphs: {
          ar: [
            "خاصية الخصم: النتيجة لا تتجاوز المدخل أبدًا ولا تنقص عن 90% منه لأي مبلغ غير سالب. ‏fc.assert‏ مع ‏fc.property‏ يولّد مئة مبلغ عشوائي افتراضيًا ويتحقق؛ مثال واحد مضاد يكفي للفشل مع بذرة (Seed) قابلة لإعادة الإنتاج.",
            "خصائص أخرى قوية: ترتيب عناصر السلة لا يغير الإجمالي، وإضافة ثم إزالة عنصر تعيد الإجمالي الأصلي، وترميز ثم فك ترميز يعيد الأصل (Round-Trip).",
          ],
          en: [
            "Discount property: the result never exceeds the input and never drops below 90% of it for any non-negative amount. fc.assert with fc.property generates a hundred random amounts by default and verifies; one counterexample fails with a reproducible seed.",
            "Other strong properties: cart item order never changes the total, add-then-remove restores the original total, encode-then-decode returns the original (round-trip).",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import fc from "fast-check";\n\ntest("discount never increases or over-cuts the total", () => {\n  fc.assert(\n    fc.property(fc.double({ min: 0, max: 100000 }), (total) => {\n      const result = applyDiscount(total);\n      return result <= total && result >= total * 0.9 - 0.001;\n    }),\n  );\n});',
          explanation: {
            ar: "خاصية ثابتة على مئة مبلغ مولّد بدل أمثلة يدوية.",
            en: "An invariant property over a hundred generated amounts instead of manual examples.",
          },
          expectedOutput: "✓ discount property — 100 runs passed",
        },
      },
      {
        title: {
          ar: "التقليص: من فشل ضخم لأصغر مثال كاشف",
          en: "Shrinking: from a huge failure to the smallest revealing example",
        },
        paragraphs: {
          ar: [
            "حين تفشل خاصية بمبلغ 84731.55 لا تصلح بهذا الرقم؛ الأداة تقلّص تلقائيًا نحو أصغر قيمة فاشلة مثل 500.01، فتكشف أن العطل عند العتبة مباشرة. البذرة المطبوعة تعيد إنتاج الفشل نفسه حتميًا في CI وعلى جهازك.",
            "بعد الإصلاح أضف المثال المُقلَّص اختبار انحدار صريحًا في الجدول المُعامَل؛ الخاصية تحرس الفضاء كله والمثال يحرس العطل التاريخي بالاسم.",
          ],
          en: [
            "When a property fails at 84731.55 you do not debug that number; the tool shrinks automatically toward the smallest failing value like 500.01, revealing the defect sits right at the threshold. The printed seed reproduces the same failure deterministically in CI and locally.",
            "After fixing, add the shrunk example as an explicit regression row in the parameterized table; the property guards the whole space, the example guards the historical bug by name.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Property failed after 23 tests\nCounterexample: [500.01]\nShrunk 41 time(s)\nSeed: 123456789 (reproduce with { seed: 123456789 })",
          explanation: {
            ar: "تقرير fast-check: مثال مضاد مُقلَّص وبذرة إعادة إنتاج.",
            en: "fast-check report: shrunk counterexample and reproduction seed.",
          },
          expectedOutput: "أصغر مثال كاشف: 500.01 عند العتبة مباشرة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العشوائية ببذرة حتمية",
            en: "Note: randomness with a deterministic seed",
          },
          body: {
            ar: "اختبارات الخصائص عشوائية التوليد حتمية الإعادة بالبذرة؛ هذا عكس التقلّب تمامًا، فلا تخلط بينهما.",
            en: "Property tests are randomly generated but deterministically reproducible by seed—the opposite of flakiness; do not confuse them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيم وسط فقط",
          en: "Mistake: middle values only",
        },
        body: {
          ar: "فحص 100 و1000 دون 499/500/501 يفوّت عطل العتبة الأشهر.",
          en: "Testing 100 and 1000 without 499/500/501 misses the classic threshold bug.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حلقة داخل اختبار واحد",
          en: "Mistake: a loop inside one test",
        },
        body: {
          ar: "أول صف فاشل يخفي بقية الصفوف؛ الجدول المُعامَل يجعل كل صف اختبارًا مستقلًا.",
          en: "The first failing row hides the rest; a parameterized table makes each row independent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خاصية ضعيفة",
          en: "Mistake: a weak property",
        },
        body: {
          ar: "«النتيجة رقم» خاصية تافهة تمرر كل شيء؛ صِف ثابتًا ذا معنى كعدم تجاوز المدخل.",
          en: "'Result is a number' is trivial and passes everything; state a meaningful invariant like never exceeding input.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدود كوبون",
          en: "Exercise: coupon boundaries",
        },
        prompt: {
          ar: "كوبون خصم 20% بحد أقصى 100: صمّم جدول حدود حول نقطة بلوغ الحد (مبلغ 500) واكتبه مُعامَلًا.",
          en: "A 20% coupon capped at 100: design a boundary table around the cap point (amount 500) and write it parameterized.",
        },
        requirements: {
          ar: ["قبل الحد وعنده وبعده.", "قيم متوقعة محسوبة يدويًا أولًا."],
          en: [
            "Before, at, and after the cap.",
            "Expected values hand-computed first.",
          ],
        },
        hint: {
          ar: "20% من 499 تساوي 99.8؛ من 501 تساوي 100.2 تُقصّ إلى 100.",
          en: "20% of 499 is 99.8; of 501 is 100.2 capped to 100.",
        },
        solution: {
          language: "typescript",
          code: 'test.each([[499, 99.8], [500, 100], [501, 100], [1000, 100]])(\n  "couponDiscount(%i) = %i",\n  (amount, expected) => {\n    expect(couponDiscount(amount)).toBeCloseTo(expected);\n  },\n);',
          explanation: {
            ar: "حدّ القصّ مفحوص من الجهتين وفوقه بعيدًا.",
            en: "The cap boundary probed from both sides and far above.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خاصية ترتيب السلة",
          en: "Exercise: cart order property",
        },
        prompt: {
          ar: "اكتب خاصية fast-check: إجمالي السلة لا يتغير بتبديل ترتيب الأسعار.",
          en: "Write a fast-check property: cart total is unchanged by permuting price order.",
        },
        requirements: {
          ar: [
            "توليد مصفوفة أسعار غير سالبة.",
            "مقارنة الإجمالي قبل القلب وبعده.",
          ],
          en: [
            "Generate an array of non-negative prices.",
            "Compare total before and after reversing.",
          ],
        },
        hint: {
          ar: "‏fc.array(fc.double({min:0}))‏ ثم قارن مع ‎[...prices].reverse()‎.",
          en: "fc.array(fc.double({min:0})), then compare with [...prices].reverse().",
        },
        solution: {
          language: "typescript",
          code: "fc.assert(fc.property(fc.array(fc.double({ min: 0, max: 1000 })), (prices) => {\n  const reversed = [...prices].reverse();\n  return Math.abs(cartTotal(prices) - cartTotal(reversed)) < 0.001;\n}));",
          explanation: {
            ar: "خاصية تبديلية على مصفوفات مولّدة بأطوال متنوعة.",
            en: "A commutativity property over generated arrays of varied lengths.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأعطال عند الحدود: ثلاث نقاط حول كل عتبة.",
      "فئات التكافؤ تنهار فضاء المدخلات لحالات مدروسة قليلة.",
      "الجدول المُعامَل: كل صف اختبار مستقل باسمه وفشله.",
      "الخصائص تحرس فضاءً كاملًا وتقلّص الفشل لأصغر مثال.",
    ],
    takeawaysEn: [
      "Defects live at boundaries: three points around every threshold.",
      "Equivalence classes collapse input space into few deliberate cases.",
      "Parameterized table: each row an independent named test.",
      "Properties guard a whole space and shrink failure to the smallest example.",
    ],
    glossary: [
      {
        term: "Boundary Value",
        termAr: "القيمة الحدّية",
        definition: {
          ar: "نقطة عند عتبة قاعدة أو بجوارها مباشرة حيث تتجمع الأعطال.",
          en: "A point at or beside a rule threshold where defects cluster.",
        },
      },
      {
        term: "Equivalence Partition",
        termAr: "فئة التكافؤ",
        definition: {
          ar: "مجموعة مدخلات يعاملها الكود بالطريقة نفسها فيكفي ممثلها.",
          en: "Inputs the code treats identically, so one representative suffices.",
        },
      },
      {
        term: "Parameterized Test",
        termAr: "الاختبار المُعامَل",
        definition: {
          ar: "منطق تحقق واحد ينفّذ على جدول حالات مستقلة.",
          en: "One verification logic executed over a table of independent cases.",
        },
      },
      {
        term: "Shrinking",
        termAr: "التقليص",
        definition: {
          ar: "تصغير المثال الفاشل تلقائيًا لأصغر حالة كاشفة.",
          en: "Automatically reducing a failing example to the smallest revealing case.",
        },
      },
    ],
    code: 'test.each([\n  // [المبلغ, رسم الشحن المتوقع, الفئة]\n  [0, 30, "صفر"],\n  [199, 30, "تحت العتبة"],\n  [200, 30, "عند العتبة: الشرط فوق"],\n  [201, 0, "فوق العتبة: مجاني"],\n])("shippingFee(%i) = %i (%s)", (amount, fee) => {\n  expect(shippingFee(amount)).toBe(fee);\n});',
    quiz: [
      {
        questionAr: "قاعدة: شحن مجاني للطلبات فوق 200. أي مجموعة أذكى؟",
        questionEn: "Rule: free shipping over 200. Smartest case set?",
        optionsAr: [
          "50 و100 و150 في الوسط",
          "1000 و2000 و3000 فوقها بكثير",
          "199 و200 و201 حول العتبة",
          "قيمة عشوائية واحدة كل تشغيل",
        ],
        optionsEn: [
          "50, 100, and 150 in the middle",
          "1000, 2000, and 3000 far above",
          "199, 200, and 201 around the threshold",
          "One random value per run",
        ],
        answer: 2,
        explanationAr: "عطل أكبر مقابل أكبر-أو-يساوي يسكن عند العتبة.",
        explanationEn:
          "The greater versus greater-or-equal bug lives at the threshold.",
      },
      {
        questionAr: "لماذا جدول مُعامَل أفضل من حلقة داخل اختبار؟",
        questionEn:
          "Why is a parameterized table better than a loop in one test?",
        optionsAr: [
          "الحلقة أبطأ دائمًا بمراحل",
          "الجدول يلغي الحاجة لقيم متوقعة",
          "الحلقة لا تعمل في Vitest أصلًا",
          "كل صف مستقل باسمه وفشله فلا يُخفى صفٌ بقيةَ الصفوف",
        ],
        optionsEn: [
          "Loops are always far slower",
          "Tables remove the need for expected values",
          "Loops do not work in Vitest at all",
          "Each row is independent with its own name and failure, hiding nothing",
        ],
        answer: 3,
        explanationAr: "استقلال الصفوف يعني تقريرًا كاملًا في تشغيل واحد.",
        explanationEn: "Row independence means a complete report in one run.",
      },
      {
        questionAr: "خاصية قوية لدالة خصم؟",
        questionEn: "A strong property for a discount function?",
        optionsAr: [
          "النتيجة بين 90% والمدخل كاملًا لأي مبلغ غير سالب",
          "النتيجة رقم دائمًا",
          "النتيجة لا تساوي صفرًا أبدًا",
          "الدالة سريعة في كل مرة",
        ],
        optionsEn: [
          "Result between 90% and the full input for any non-negative amount",
          "Result is always a number",
          "Result never equals zero",
          "The function is fast every time",
        ],
        answer: 0,
        explanationAr: "ثابت ذو معنى يقيّد النتيجة من الجهتين.",
        explanationEn:
          "A meaningful invariant bounding the result from both sides.",
      },
      {
        questionAr: "فشل خاصية بمثال مُقلَّص 500.01 وبذرة مطبوعة. الخطوة الصحيحة؟",
        questionEn:
          "A property fails with shrunk example 500.01 and a printed seed. Correct step?",
        optionsAr: [
          "احذف الخاصية لأنها عشوائية متقلبة",
          "أصلح عطل العتبة، أعد بالبذرة، وأضف 500.01 مثال انحدار صريحًا",
          "غيّر البذرة حتى تنجح",
          "زد عدد التوليدات لتجاوز الفشل",
        ],
        optionsEn: [
          "Delete the property as randomly flaky",
          "Fix the threshold bug, reproduce by seed, add 500.01 as an explicit regression example",
          "Change the seed until it passes",
          "Increase generations to outrun the failure",
        ],
        answer: 1,
        explanationAr: "البذرة حتمية الإعادة والمثال المُقلَّص يشير للعتبة.",
        explanationEn:
          "The seed reproduces deterministically and the shrunk example points at the threshold.",
      },
    ],
  },
  {
    slug: "mocks-stubs-spies-fake-timers",
    titleAr:
      "المحاكاة في الاختبارات: البدائل (Mocks) والجواسيس (Spies) والوقت الوهمي (Fake Timers)",
    titleEn: "Test doubles: mocks, stubs, spies, and fake timers",
    summaryAr:
      "عزل الوحدة عن الشبكة والقاعدة والوقت والعشوائية: بديل (Stub) يعيد قيمة، وجاسوس (Spy) يراقب الاستدعاء، وبديل كامل (Mock) بتوقعات، وساعة وهمية تتحكم بالزمن، مع قاعدة ذهبية: لا تحاكِ ما لا تملكه ولا تفرط في المحاكاة.",
    summaryEn:
      "Isolating the unit from network, database, time, and randomness: a stub returning values, a spy observing calls, a mock with expectations, and a fake clock controlling time—with the golden rule: do not mock what you do not own, and do not over-mock.",
    duration: "90 دقيقة",
    source: "https://vitest.dev/api/vi.html",
    prerequisitesAr: [
      "اختبارات وحدة وتصميم حالات من الدرسين السابقين.",
      "دوال غير متزامنة ووعود (Promises) أساسية.",
    ],
    prerequisitesEn: [
      "Unit tests and case design from the previous two lessons.",
      "Basic async functions and promises.",
    ],
    objectivesAr: [
      "التمييز بين البديل (Stub) والجاسوس (Spy) والبديل الكامل (Mock) والمزيف (Fake).",
      "محاكاة اعتماد خارجي بـvi.fn وvi.mock دون شبكة حقيقية.",
      "التحقق من الاستدعاءات: عددها ووسائطها وترتيبها عند الحاجة.",
      "التحكم بالوقت بـvi.useFakeTimers وتقديم الساعة حتميًا.",
      "تجنب الإفراط في المحاكاة الذي يختبر البدائل لا الكود.",
    ],
    objectivesEn: [
      "Distinguish stub, spy, mock, and fake.",
      "Mock an external dependency with vi.fn and vi.mock, no real network.",
      "Verify calls: count, arguments, and order when needed.",
      "Control time with vi.useFakeTimers, advancing the clock deterministically.",
      "Avoid over-mocking that tests the doubles, not the code.",
    ],
    explanationAr: [
      "بدائل الاختبار (Test Doubles) عائلة: البديل البسيط (Stub) يعيد قيمًا جاهزة، والجاسوس (Spy) يراقب الاستدعاءات ويسجلها، والبديل الكامل (Mock) يجمعهما بتوقعات مسبقة، والمزيف (Fake) تنفيذ مبسط يعمل فعلًا كقاعدة ذاكرة. الخلط بينها يربك التصميم؛ اختر أخفها كفاية.",
      "نحاكي حدود النظام: شبكة وبوابة دفع وبريد ووقت وعشوائية، لأنها بطيئة أو غير حتمية أو مكلفة. لا نحاكي منطقنا نفسه؛ اختبار يحاكي كل شيء يثبت أن البدائل متفقة مع بعضها ولا يقول شيئًا عن المنتج.",
      "حقن الاعتماد (Dependency Injection) يجعل المحاكاة نظيفة: تمرر بوابة الدفع وسيطًا للدالة فيمرر الاختبار بديلًا والإنتاج الحقيقي. الكود الذي ينشئ اعتمادياته داخليًا خفية يصعب اختباره، وهذه إشارة تصميم لا مشكلة اختبار فقط.",
      "الوقت عدو الحتمية: كوبون ينتهي بعد ساعة لا تنتظره فعليًا. الساعة الوهمية (Fake Timers) تجمّد الزمن وتقدّمه بأمرك، فيصبح اختبار الانتهاء فوريًا وحتميًا في كل تشغيل.",
    ],
    explanationEn: [
      "Test doubles are a family: a stub returns canned values, a spy observes and records calls, a mock combines both with preset expectations, and a fake is a working simplified implementation like an in-memory database. Confusing them muddles design; choose the lightest sufficient.",
      "We mock system boundaries: network, payment gateway, email, time, randomness—because they are slow, nondeterministic, or costly. We do not mock our own logic; a test mocking everything proves the doubles agree with each other and says nothing about the product.",
      "Dependency injection makes mocking clean: pass the payment gateway as an argument, tests pass a double, production the real one. Code secretly constructing its dependencies is hard to test—a design signal, not just a test problem.",
      "Time is determinism's enemy: a coupon expiring in an hour is not waited out. Fake timers freeze time and advance it on command, making expiry tests instant and deterministic every run.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بوابة دفع بديلة تنجح دائمًا، فنختبر منطق الطلب دون مال أو شبكة.",
            "شرح سطرًا سطرًا: (1) نستورد vi أداة المحاكاة مع test وexpect. (2) نستورد دالة إتمام الشراء التي تستقبل البوابة وسيطًا (حقن اعتماد). (3) سطر فارغ. (4) اختبار غير متزامن لأن الدفع وعد (Promise) يُنتظر بـawait. (5) بوابة بديلة: charge دالة محاكاة تعيد وعدًا ناجحًا {ok:true} فورًا. (6) الفعل: إتمام شراء بمبلغ 540 عبر البوابة البديلة. (7) التحقق من النتيجة: حالة الطلب مؤكدة. (8) التحقق من التفاعل: البوابة استُدعيت بالمبلغ الصحيح تمامًا. (9) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A stub payment gateway that always succeeds, so we test order logic with no money or network.",
            "Line by line: (1) Import vi, the mocking tool, with test and expect. (2) Import checkout, which receives the gateway as an argument (dependency injection). (3) A blank line. (4) An async test because payment is a promise awaited with await. (5) Stub gateway: charge is a mock function resolving {ok:true} immediately. (6) Act: check out 540 through the stub gateway. (7) Verify outcome: order status confirmed. (8) Verify interaction: gateway called with exactly the right amount. (9) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test, vi } from "vitest";\nimport { checkout } from "./checkout";\n\ntest("checkout confirms order when payment succeeds", async () => {\n  const gateway = { charge: vi.fn().mockResolvedValue({ ok: true }) };\n  const order = await checkout(gateway, 540);\n  expect(order.status).toBe("confirmed");\n  expect(gateway.charge).toHaveBeenCalledWith(540);\n});',
          explanation: {
            ar: "بديل بوابة وحقن اعتماد وتحقق من نتيجة وتفاعل.",
            en: "Stub gateway, dependency injection, outcome and interaction verification.",
          },
          expectedOutput: "✓ checkout confirms order — Tests 1 passed",
        },
      },
      {
        title: {
          ar: "مسارات الفشل: رفض ومهلة وخطأ شبكة",
          en: "Failure paths: decline, timeout, and network error",
        },
        paragraphs: {
          ar: [
            "قيمة البدائل الحقيقية في الفشل: بوابة ترفض البطاقة، أو ترمي خطأ شبكة، حالات يستحيل ترتيبها ببطاقة حقيقية عند الطلب. ‏mockRejectedValue‏ و‏mockResolvedValueOnce‏ يرتبان سيناريوهات متسلسلة كرفض ثم نجاح عند إعادة المحاولة.",
            "اختبر أن الطلب يبقى «بانتظار الدفع» عند الرفض ولا يُؤكد خطأً، وأن رسالة المستخدم واضحة دون تسريب تفاصيل البوابة الداخلية.",
          ],
          en: [
            "Doubles earn their keep in failure: a gateway declining the card or throwing a network error—states impossible to arrange with a real card on demand. mockRejectedValue and mockResolvedValueOnce arrange sequences like decline then success on retry.",
            "Verify the order stays 'pending payment' on decline, never wrongly confirmed, and the user message is clear without leaking gateway internals.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test("declined payment keeps order pending", async () => {\n  const gateway = {\n    charge: vi.fn().mockResolvedValue({ ok: false, reason: "declined" }),\n  };\n  const order = await checkout(gateway, 540);\n  expect(order.status).toBe("pending-payment");\n});\n\ntest("network error surfaces a safe message", async () => {\n  const gateway = { charge: vi.fn().mockRejectedValue(new Error("ECONNRESET")) };\n  await expect(checkout(gateway, 540)).rejects.toThrow("payment unavailable");\n});',
          explanation: {
            ar: "رفض وخطأ شبكة مرتبان بالبدائل دون بطاقة حقيقية.",
            en: "Decline and network error arranged via doubles, no real card.",
          },
          expectedOutput: "Tests 2 passed",
        },
        table: {
          title: {
            ar: "قرار: أي بديل لهذا الاعتماد؟",
            en: "Decision: which double for this dependency?",
          },
          headers: {
            ar: ["الحاجة", "البديل", "مثال"],
            en: ["Need", "Double", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة جاهزة فقط",
                "بديل بسيط (Stub)",
                "بوابة تنجح دائمًا",
              ],
              cellsEn: ["Canned value only", "Stub", "Gateway always succeeds"],
            },
            {
              cellsAr: [
                "مراقبة استدعاء حقيقي",
                "جاسوس (Spy)",
                "هل أُرسل البريد مرة؟",
              ],
              cellsEn: ["Observe a real call", "Spy", "Was email sent once?"],
            },
            {
              cellsAr: [
                "توقعات وتفاعل كامل",
                "بديل كامل (Mock)",
                "خصم بالمبلغ الصحيح مرة",
              ],
              cellsEn: [
                "Expectations and full interaction",
                "Mock",
                "Charged right amount once",
              ],
            },
            {
              cellsAr: ["سلوك مبسط يعمل", "مزيف (Fake)", "قاعدة بيانات ذاكرة"],
              cellsEn: [
                "Working simplified behavior",
                "Fake",
                "In-memory database",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الوقت الوهمي: انتهاء كوبون دون انتظار",
          en: "Fake time: coupon expiry without waiting",
        },
        paragraphs: {
          ar: [
            "‏vi.useFakeTimers‏ يجمّد setTimeout والساعة، و‏vi.advanceTimersByTime‏ يقدّم الزمن دفعة، و‏vi.setSystemTime‏ يثبّت «الآن». اختبار انتهاء بعد ساعة يصبح ميلي ثوانٍ وحتميًا.",
            "أعد الساعة الحقيقية بعد الاختبار بـvi.useRealTimers في afterEach؛ تسرب الوقت الوهمي لاختبارات أخرى يجمّد وعودها ومهلاتها بغرابة.",
          ],
          en: [
            "vi.useFakeTimers freezes setTimeout and the clock, vi.advanceTimersByTime jumps time forward, and vi.setSystemTime pins 'now'. An expiry-after-an-hour test becomes milliseconds and deterministic.",
            "Restore the real clock after each test with vi.useRealTimers in afterEach; leaked fake time freezes other tests' promises and timeouts bizarrely.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test("coupon expires after one hour", () => {\n  vi.useFakeTimers();\n  vi.setSystemTime(new Date("2026-01-01T10:00:00Z"));\n  const coupon = issueCoupon(); // صالح ساعة\n  expect(isValid(coupon)).toBe(true);\n  vi.advanceTimersByTime(60 * 60 * 1000 + 1);\n  expect(isValid(coupon)).toBe(false);\n  vi.useRealTimers();\n});',
          explanation: {
            ar: "تجميد الزمن وتقديمه ساعة وواحد ميلي ثانية فورًا.",
            en: "Freeze time and advance it an hour plus one millisecond instantly.",
          },
          expectedOutput: "✓ coupon expires after one hour — Tests 1 passed",
        },
      },
      {
        title: {
          ar: "حدود المحاكاة: لا تحاكِ ما لا تملكه",
          en: "Mocking limits: do not mock what you do not own",
        },
        paragraphs: {
          ar: [
            "محاكاة مكتبة خارجية بتفاصيلها الداخلية تربط اختبارك بتنفيذها؛ لفّها بواجهة تملكها (PaymentGateway) وحاكِ واجهتك. إن غيّرت المكتبة عقدها، اختبار تكامل واحد حقيقي يكشف ذلك، لا مئة بديل متفائل.",
            "علامة إفراط: اختبار أطول من الكود بثلاثة أضعاف، أو كسره عند إعادة هيكلة داخلية بلا تغيير سلوك. عندها ارفع المستوى لاختبار تكامل بمزيف (Fake) واقعي.",
          ],
          en: [
            "Mocking an external library's internals couples your test to its implementation; wrap it in an interface you own (PaymentGateway) and mock your interface. If the library changes its contract, one real integration test reveals it—not a hundred optimistic doubles.",
            "Over-mocking signs: a test three times longer than the code, or breaking on internal refactoring with no behavior change. Then raise the level to an integration test with a realistic fake.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "// واجهة نملكها تلف بوابة خارجية أيًا كانت\ninterface PaymentGateway {\n  charge(amount: number): Promise<{ ok: boolean }>;\n}\n// الإنتاج: تنفيذ حقيقي فوق Stripe أو غيره\n// الاختبار: بديل بسيط لهذه الواجهة فقط",
          explanation: {
            ar: "واجهة مملوكة تعزل الاختبارات عن تفاصيل المكتبة الخارجية.",
            en: "An owned interface isolating tests from external library details.",
          },
          expectedOutput: "عقد واحد مستقر للاختبار والإنتاج",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بديل متفائل يخفي كسر عقد",
            en: "Warning: an optimistic double hides contract breaks",
          },
          body: {
            ar: "إذا افترض بديلك أن البوابة تعيد {ok:true} بينما غيّرت هي شكل الرد، تنجح اختباراتك وينكسر الإنتاج. اختبار عقد أو تكامل دوري ضد الحقيقي واجب.",
            en: "If your double assumes {ok:true} while the gateway changed its response shape, tests pass and production breaks. A periodic contract or integration test against the real thing is mandatory.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاكاة منطقك نفسه",
          en: "Mistake: mocking your own logic",
        },
        body: {
          ar: "بديل لدالة الخصم في اختبار الخصم يثبت لا شيء؛ حاكِ الحدود فقط.",
          en: "A double for the discount function in its own test proves nothing; mock boundaries only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان إعادة الساعة الحقيقية",
          en: "Mistake: forgetting to restore real timers",
        },
        body: {
          ar: "وقت وهمي متسرب يجمّد اختبارات لاحقة؛ afterEach يعيد الحقيقي دائمًا.",
          en: "Leaked fake time freezes later tests; afterEach always restores real timers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق من كل استدعاء داخلي",
          en: "Mistake: verifying every internal call",
        },
        body: {
          ar: "ربط الاختبار بخطوات التنفيذ يكسره عند كل إعادة هيكلة؛ تحقق من النتيجة والتفاعلات الحدودية.",
          en: "Coupling tests to implementation steps breaks them on every refactor; verify outcomes and boundary interactions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة محاولة بعد رفض",
          en: "Exercise: retry after decline",
        },
        prompt: {
          ar: "رتّب بوابة ترفض أول مرة وتنجح ثانية، واختبر أن checkoutWithRetry يؤكد الطلب ويستدعي مرتين.",
          en: "Arrange a gateway declining once then succeeding, and test checkoutWithRetry confirms the order calling twice.",
        },
        requirements: {
          ar: ["mockResolvedValueOnce للتسلسل.", "تحقق من عدد الاستدعاءات."],
          en: ["mockResolvedValueOnce for the sequence.", "Verify call count."],
        },
        hint: {
          ar: "سلسل Once ثم قيمة أخيرة دائمة.",
          en: "Chain Once, then a final persistent value.",
        },
        solution: {
          language: "typescript",
          code: 'const gateway = { charge: vi.fn()\n  .mockResolvedValueOnce({ ok: false })\n  .mockResolvedValue({ ok: true }) };\nconst order = await checkoutWithRetry(gateway, 540);\nexpect(order.status).toBe("confirmed");\nexpect(gateway.charge).toHaveBeenCalledTimes(2);',
          explanation: {
            ar: "تسلسل رفض ثم نجاح مرتب بالبديل.",
            en: "Decline-then-success sequence arranged by the double.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جلسة تنتهي",
          en: "Exercise: an expiring session",
        },
        prompt: {
          ar: "بوقت وهمي، اختبر أن جلسة صالحة 30 دقيقة تنتهي بعدها، مع إعادة الساعة الحقيقية.",
          en: "With fake timers, test a 30-minute session expiring after it, restoring real timers.",
        },
        requirements: {
          ar: ["تثبيت وقت بدء.", "تقديم 30 دقيقة وواحد ميلي ثانية."],
          en: ["Pin a start time.", "Advance 30 minutes plus one millisecond."],
        },
        hint: {
          ar: "‏30 * 60 * 1000 + 1‏ ميلي ثانية.",
          en: "30 * 60 * 1000 + 1 milliseconds.",
        },
        solution: {
          language: "typescript",
          code: 'vi.useFakeTimers();\nvi.setSystemTime(new Date("2026-01-01T10:00:00Z"));\nconst session = createSession();\nvi.advanceTimersByTime(30 * 60 * 1000 + 1);\nexpect(isSessionValid(session)).toBe(false);\nvi.useRealTimers();',
          explanation: {
            ar: "انتهاء جلسة حتمي فوري بالساعة الوهمية.",
            en: "Deterministic instant session expiry via fake clock.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البدائل عائلة: اختر أخفها كفاية للموقف.",
      "حاكِ حدود النظام لا منطقك، وحقن الاعتماد يجعلها نظيفة.",
      "الوقت الوهمي يجعل الانتهاء فوريًا وحتميًا.",
      "لا تحاكِ ما لا تملكه؛ لفّه بواجهة واختبر العقد حقيقيًا دوريًا.",
    ],
    takeawaysEn: [
      "Doubles are a family: choose the lightest sufficient.",
      "Mock system boundaries, not your logic; dependency injection keeps it clean.",
      "Fake time makes expiry instant and deterministic.",
      "Do not mock what you do not own; wrap it and test the contract for real periodically.",
    ],
    glossary: [
      {
        term: "Test Double",
        termAr: "بديل الاختبار",
        definition: {
          ar: "اسم جامع لأي بديل عن اعتماد حقيقي في اختبار.",
          en: "Umbrella term for any substitute for a real dependency in a test.",
        },
      },
      {
        term: "Stub",
        termAr: "البديل البسيط",
        definition: {
          ar: "يعيد قيمًا جاهزة معدّة مسبقًا دون توقعات استدعاء.",
          en: "Returns preset canned values with no call expectations.",
        },
      },
      {
        term: "Spy",
        termAr: "الجاسوس",
        definition: {
          ar: "يراقب الاستدعاءات ويسجل وسائطها وعددها.",
          en: "Observes calls, recording their arguments and count.",
        },
      },
      {
        term: "Fake Timers",
        termAr: "الوقت الوهمي",
        definition: {
          ar: "ساعة محاكاة تجمّد الزمن وتقدّمه بأمر الاختبار.",
          en: "A simulated clock freezing time and advancing it on test command.",
        },
      },
    ],
    code: 'test("declined payment keeps order pending", async () => {\n  const gateway = {\n    charge: vi.fn().mockResolvedValue({ ok: false, reason: "declined" }),\n  };\n  const order = await checkout(gateway, 540);\n  expect(order.status).toBe("pending-payment");\n});\n\ntest("network error surfaces a safe message", async () => {\n  const gateway = { charge: vi.fn().mockRejectedValue(new Error("ECONNRESET")) };\n  await expect(checkout(gateway, 540)).rejects.toThrow("payment unavailable");\n});',
    quiz: [
      {
        questionAr:
          "تحتاج بوابة تعيد نجاحًا جاهزًا فقط دون فحص استدعاءات معقد. الأخف؟",
        questionEn:
          "You need a gateway returning canned success, no complex call checks. Lightest?",
        optionsAr: [
          "قاعدة بيانات حقيقية كاملة",
          "اختبار نهاية-لنهاية ببطاقة حقيقية",
          "مزيف كامل لبوابة دفع بكل حالاتها",
          "بديل بسيط (Stub) بـmockResolvedValue",
        ],
        optionsEn: [
          "A full real database",
          "End-to-end with a real card",
          "A complete fake gateway with all its states",
          "A stub with mockResolvedValue",
        ],
        answer: 3,
        explanationAr: "أخف بديل كافٍ يقلل الصيانة والهشاشة.",
        explanationEn:
          "The lightest sufficient double minimizes maintenance and brittleness.",
      },
      {
        questionAr: "اختبار كوبون ينتهي بعد ساعة ينتظر فعليًا في CI. الحل؟",
        questionEn:
          "A coupon-expiry-after-an-hour test actually waits in CI. Fix?",
        optionsAr: [
          "وقت وهمي: جمّد الساعة وقدّمها ساعة فورًا",
          "زد مهلة الاختبار لساعتين",
          "احذف اختبار الانتهاء",
          "شغّله ليلًا فقط",
        ],
        optionsEn: [
          "Fake timers: freeze the clock and advance an hour instantly",
          "Raise the test timeout to two hours",
          "Delete the expiry test",
          "Run it only at night",
        ],
        answer: 0,
        explanationAr: "الزمن اعتماد يُحاكى كغيره من الحدود.",
        explanationEn: "Time is a dependency mocked like other boundaries.",
      },
      {
        questionAr: "علامة إفراط في المحاكاة؟",
        questionEn: "A sign of over-mocking?",
        optionsAr: [
          "الاختبار سريع جدًا",
          "ينكسر الاختبار عند إعادة هيكلة داخلية بلا تغيير سلوك",
          "الاختبار يفحص نتيجة نهائية",
          "البديل في حدود الشبكة فقط",
        ],
        optionsEn: [
          "The test is very fast",
          "The test breaks on internal refactoring with no behavior change",
          "The test checks a final outcome",
          "The double sits only at the network boundary",
        ],
        answer: 1,
        explanationAr: "الربط بالتنفيذ لا السلوك هشاشة صيانة.",
        explanationEn:
          "Coupling to implementation rather than behavior is maintenance brittleness.",
      },
      {
        questionAr: "لماذا لا نحاكي مكتبة خارجية بتفاصيلها الداخلية مباشرة؟",
        questionEn: "Why not mock an external library's internals directly?",
        optionsAr: [
          "المحاكاة مستحيلة تقنيًا للمكتبات",
          "المكتبات لا تتغير أبدًا",
          "نرتبط بتنفيذها ونفقد كشف كسر عقدها؛ نلفها بواجهة نملكها",
          "الواجهات تبطئ الاختبارات دائمًا",
        ],
        optionsEn: [
          "Mocking libraries is technically impossible",
          "Libraries never change",
          "We couple to its implementation and miss contract breaks; wrap it in an owned interface",
          "Interfaces always slow tests",
        ],
        answer: 2,
        explanationAr: "حاكِ عقدك أنت، واختبر عقدها حقيقيًا دوريًا.",
        explanationEn:
          "Mock your own contract; test theirs for real periodically.",
      },
    ],
  },
];
