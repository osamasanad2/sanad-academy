import type { CourseLesson } from "@/data/course-types";

export const testAutomationUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "component-testing-library-user-event",
    titleAr:
      "اختبار المكونات بـTesting Library: سلوك المستخدم لا التنفيذ (User Behavior)",
    titleEn:
      "Component testing with Testing Library: user behavior, not implementation",
    summaryAr:
      "تصيير مكونات React في بيئة DOM خفيفة، استعلامات بأولوية إمكانية الوصول (الدور والتسمية والنص)، محاكاة نقر وكتابة بـuser-event، وانتظار غير متزامن بـfindBy، على مكون سلة وزر إضافة متجر سند.",
    summaryEn:
      "Rendering React components in a lightweight DOM, queries prioritized by accessibility (role, label, text), click and typing simulation with user-event, and async waiting with findBy, on the Sanad store cart and add-button components.",
    duration: "90 دقيقة",
    source: "https://testing-library.com/docs/queries/about",
    prerequisitesAr: [
      "React أساسي: مكونات وخصائص وحالة.",
      "اختبارات Vitest والبدائل من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Basic React: components, props, and state.",
      "Vitest tests and doubles from previous lessons.",
    ],
    objectivesAr: [
      "تصيير مكون بـrender في بيئة jsdom أو happy-dom.",
      "الاستعلام بأولوية الدور (Role) والتسمية (Label) والنص قبل معرّفات الاختبار.",
      "محاكاة تفاعل واقعي بـuser-event: نقر وكتابة واختيار.",
      "انتظار ظهور غير متزامن بـfindBy وwaitFor دون نوم ثابت.",
      "التحقق مما يراه المستخدم ويسمعه قارئ الشاشة معًا.",
    ],
    objectivesEn: [
      "Render a component with render in jsdom or happy-dom.",
      "Query by role, label, and text priority before test ids.",
      "Simulate realistic interaction with user-event: click, type, select.",
      "Await async appearance with findBy and waitFor, no fixed sleep.",
      "Verify what the user sees and what a screen reader hears together.",
    ],
    explanationAr: [
      "مبدأ Testing Library: كلما شابه اختبارك طريقة استخدام البرنامج الحقيقية، زادت ثقتك. لذلك نستعلم كما يدرك المستخدم: زر باسم «أضف إلى السلة» بدوره وتسميته، لا بكلاس CSS أو بنية داخلية تتغير عند إعادة هيكلة بريئة.",
      "أولوية الاستعلام (Query Priority): الدور مع الاسم الميسّر أولًا، ثم التسمية المرتبطة بحقل، ثم النص الظاهر، وأخيرًا معرّف الاختبار (Test ID) حين لا بديل. هذه الأولوية تدفعك لبناء واجهة ميسّرة (Accessible) أصلًا، فالاختبار يحرس إمكانية الوصول مجانًا.",
      "‏user-event‏ يحاكي تفاعلًا واقعيًا كاملًا: النقر يطلق سلسلة أحداث المؤشر والتركيز، والكتابة حرفًا حرفًا مع أحداث لوحة مفاتيح، بخلاف fireEvent الخام الذي يطلق حدثًا واحدًا معزولًا قد يمرر سلوكًا مستحيلًا على بشر.",
      "الواجهات غير متزامنة: نتائج بحث تصل بعد طلب. ‏findBy‏ ينتظر ويعيد المحاولة حتى يظهر العنصر أو تنتهي مهلة، و‏waitFor‏ ينتظر شرطًا. النوم الثابت (Sleep) بطيء وهش معًا ومحظور عمليًا.",
    ],
    explanationEn: [
      "Testing Library's principle: the more your tests resemble how the software is actually used, the more confidence they give. So we query as the user perceives: a button named 'Add to cart' by role and accessible name, not by CSS class or internal structure changing in innocent refactors.",
      "Query priority: role with accessible name first, then label tied to a field, then visible text, and only lastly test id when nothing else works. This priority pushes you to build an accessible UI in the first place; the test guards accessibility for free.",
      "user-event simulates complete realistic interaction: a click fires the pointer and focus event sequence, typing goes character by character with keyboard events—unlike raw fireEvent firing one isolated event that can pass behavior impossible for humans.",
      "UIs are async: search results arrive after a request. findBy waits and retries until the element appears or times out; waitFor awaits a condition. Fixed sleep is slow and brittle together, practically banned.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "زر إضافة ينقر فيظهر عدد السلة؛ أول اختبار مكون كامل بسلوك مستخدم.",
            "شرح سطرًا سطرًا: (1) نستورد render للتصيير وscreen للاستعلام عن المستند المصيَّر. (2) نستورد userEvent لمحاكاة تفاعل واقعي. (3) نستورد test وexpect من Vitest. (4) نستورد مكون بطاقة المنتج تحت الاختبار. (5) سطر فارغ. (6) اختبار غير متزامن لأن تفاعل المستخدم يُنتظر. (7) نصيّر البطاقة باسم منتج عربي كما يراها المستخدم. (8) ننقر زرًا بدوره واسمه الميسّر «أضف إلى السلة» لا بكلاس أو معرّف. (9) نتحقق أن نص «في السلة: 1» ظهر في المستند. (10) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "An add button clicked and the cart count appears; your first complete user-behavior component test.",
            "Line by line: (1) Import render to render and screen to query the rendered document. (2) Import userEvent for realistic interaction simulation. (3) Import test and expect from Vitest. (4) Import the product card component under test. (5) A blank line. (6) An async test because user interaction is awaited. (7) Render the card with an Arabic product name as the user sees it. (8) Click a button by role and accessible name 'Add to cart', not class or id. (9) Verify the text 'In cart: 1' appeared in the document. (10) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { expect, test } from "vitest";\nimport { ProductCard } from "./ProductCard";\n\ntest("adding a product shows it in the cart count", async () => {\n  render(<ProductCard name="كتاب TypeScript" />);\n  await userEvent.click(screen.getByRole("button", { name: "أضف إلى السلة" }));\n  expect(screen.getByText("في السلة: 1")).toBeInTheDocument();\n});',
          explanation: {
            ar: "تصيير ونقر بالدور وتحقق من نص ظاهر.",
            en: "Render, click by role, verify visible text.",
          },
          expectedOutput:
            "✓ adding a product shows it in the cart count — Tests 1 passed",
        },
      },
      {
        title: {
          ar: "نماذج: تسميات وكتابة وإرسال",
          en: "Forms: labels, typing, and submission",
        },
        paragraphs: {
          ar: [
            "حقل بلا تسمية مرتبطة لا يجده getByLabelText ولا قارئ الشاشة؛ الفشل هنا رسالة إمكانية وصول حقيقية. ‏userEvent.type‏ يكتب حرفًا حرفًا فيطلق التحقق أثناء الكتابة كما يحدث لبشر، و‏selectOptions‏ يختار من قائمة.",
            "عند الإرسال تحقق من رسالة نجاح ظاهرة أو استدعاء معالج ببيانات صحيحة، لا من حالة داخلية؛ المستخدم لا يرى useState.",
          ],
          en: [
            "A field without an associated label is found by neither getByLabelText nor a screen reader; failure here is a real accessibility message. userEvent.type types character by character, firing validation during typing as for humans; selectOptions picks from a list.",
            "On submit verify a visible success message or handler called with correct data, not internal state; the user never sees useState.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'test("coupon form applies a valid code", async () => {\n  const onApply = vi.fn();\n  render(<CouponForm onApply={onApply} />);\n  await userEvent.type(screen.getByLabelText("رمز الكوبون"), "SANAD10");\n  await userEvent.click(screen.getByRole("button", { name: "تطبيق" }));\n  expect(onApply).toHaveBeenCalledWith("SANAD10");\n});',
          explanation: {
            ar: "حقل بتسمية وكتابة واقعية وتحقق من معالج.",
            en: "Labeled field, realistic typing, handler verification.",
          },
          expectedOutput: "✓ coupon form applies a valid code — Tests 1 passed",
        },
        table: {
          title: {
            ar: "قرار: أي استعلام لهذا العنصر؟",
            en: "Decision: which query for this element?",
          },
          headers: {
            ar: ["العنصر", "الاستعلام", "لماذا"],
            en: ["Element", "Query", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "زر أو رابط",
                "getByRole مع الاسم",
                "كما يدركه قارئ الشاشة",
              ],
              cellsEn: [
                "Button or link",
                "getByRole with name",
                "As a screen reader perceives it",
              ],
            },
            {
              cellsAr: ["حقل نموذج", "getByLabelText", "تسمية مرتبطة ميسّرة"],
              cellsEn: [
                "Form field",
                "getByLabelText",
                "Associated accessible label",
              ],
            },
            {
              cellsAr: [
                "نتيجة تظهر لاحقًا",
                "findByText",
                "ينتظر الظهور غير المتزامن",
              ],
              cellsEn: [
                "Result appearing later",
                "findByText",
                "Awaits async appearance",
              ],
            },
            {
              cellsAr: ["عنصر يجب غيابه", "queryByText", "يعيد null بدل الرمي"],
              cellsEn: [
                "Element that must be absent",
                "queryByText",
                "Returns null instead of throwing",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "غير المتزامن: findBy لا نوم ثابت",
          en: "Async: findBy, not fixed sleep",
        },
        paragraphs: {
          ar: [
            "بحث يجلب منتجات من API بديل: بعد الكتابة لا تظهر النتائج فورًا. ‏await screen.findByText‏ ينتظر بذكاء حتى الظهور، و‏queryByText‏ يتحقق من غياب عنصر (يعيد null بدل الرمي). الخلط بين getBy وqueryBy وfindBy أشهر أخطاء المبتدئين.",
            "رسالة خطأ جلب تُختبر ببديل يرفض؛ الواجهة يجب أن تعرض بديلًا واضحًا وزر إعادة، لا شاشة فارغة صامتة.",
          ],
          en: [
            "Search fetching products from a stub API: results do not appear instantly after typing. await screen.findByText waits smartly until appearance; queryByText verifies absence (returns null instead of throwing). Confusing getBy, queryBy, and findBy is the classic beginner error.",
            "A fetch error message is tested with a rejecting double; the UI must show a clear fallback and retry button, not a silent blank screen.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'test("search shows matching products", async () => {\n  render(<SearchBox fetchProducts={async () => ["كتاب TypeScript"]} />);\n  await userEvent.type(screen.getByLabelText("بحث"), "TypeScript");\n  expect(await screen.findByText("كتاب TypeScript")).toBeInTheDocument();\n  expect(screen.queryByText("لا نتائج")).not.toBeInTheDocument();\n});',
          explanation: {
            ar: "انتظار findBy وتحقق غياب بـqueryBy.",
            en: "findBy waiting and queryBy absence check.",
          },
          expectedOutput: "✓ search shows matching products — Tests 1 passed",
        },
      },
      {
        title: {
          ar: "ما لا تختبره هنا: تنفيذ داخلي وأنماط بصرية",
          en: "What not to test here: internals and visual styles",
        },
        paragraphs: {
          ar: [
            "لا تتحقق من أسماء كلاسات أو ترتيب عناصر داخلي أو حالة مكون؛ إعادة هيكلة بريئة تكسرها دون أثر مستخدم. الأنماط البصرية الدقيقة مكانها اختبار بصري (Visual Regression) لاحقًا، لا ادعاءات DOM.",
            "مكون معقد بمنطق حسابي: اختبر الحساب وحدةً نقية، والمكون لتفاعله الظاهر؛ فصل المستويات يبقي كل اختبار سريعًا وواضح الفشل.",
          ],
          en: [
            "Do not assert class names, internal element order, or component state; innocent refactoring breaks them with no user impact. Precise visual styles belong to visual regression later, not DOM assertions.",
            "A complex component with calculation logic: test the calculation as a pure unit, the component for visible interaction; separating levels keeps each test fast with clear failure.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            '// ❌ تنفيذ داخلي هش\n// expect(container.querySelector(".btn-primary")).toBeTruthy();\n// ✅ سلوك مستخدم مستقر\nexpect(screen.getByRole("button", { name: "إتمام الشراء" })).toBeEnabled();',
          explanation: {
            ar: "من كلاس هش إلى دور واسم وحالة ميسّرة.",
            en: "From brittle class to role, name, and accessible state.",
          },
          expectedOutput: "اختبار يصمد أمام إعادة الهيكلة البصرية",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إذا صعب الاستعلام فالواجهة غالبًا غير ميسّرة",
            en: "Tip: hard to query usually means inaccessible UI",
          },
          body: {
            ar: "زر أيقونة بلا اسم ميسّر لا يجده الاختبار ولا قارئ الشاشة. أضف aria-label واضحًا فيصلح الاثنان معًا.",
            en: "An icon button with no accessible name is found by neither test nor screen reader. Add a clear aria-label and both heal together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعلام بالكلاس أو البنية",
          en: "Mistake: querying by class or structure",
        },
        body: {
          ar: "إعادة تسمية كلاس تكسر اختبارات بلا أثر مستخدم؛ الدور والاسم مستقران.",
          en: "Renaming a class breaks tests with no user impact; role and name are stable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوم ثابت بانتظار ظهور",
          en: "Mistake: fixed sleep awaiting appearance",
        },
        body: {
          ar: "نوم ثانية بطيء إن ظهر العنصر فورًا وهش إن تأخر؛ findBy ينتظر بذكاء.",
          en: "Sleeping a second is slow if it appears instantly, brittle if late; findBy waits smartly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: getBy للتحقق من غياب",
          en: "Mistake: getBy to verify absence",
        },
        body: {
          ar: "getBy يرمي عند الغياب فيفشل الاختبار خطأً؛ queryBy يعيد null للغياب المتوقع.",
          en: "getBy throws on absence, failing wrongly; queryBy returns null for expected absence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّاد كمية",
          en: "Exercise: quantity counter",
        },
        prompt: {
          ar: "اختبر مكون كمية: نقر «زيادة» مرتين يظهر 3 بدءًا من 1، وزر «إنقاص» معطّل عند 1.",
          en: "Test a quantity component: clicking Increase twice shows 3 from 1, and Decrease is disabled at 1.",
        },
        requirements: {
          ar: ["استعلام بالدور والاسم.", "تحقق من حالة تعطيل ميسّرة."],
          en: ["Query by role and name.", "Verify accessible disabled state."],
        },
        hint: {
          ar: "‏toBeDisabled‏ مطابِق jest-dom للحالة الميسّرة.",
          en: "toBeDisabled is the jest-dom matcher for accessible state.",
        },
        solution: {
          language: "tsx",
          code: 'render(<Quantity initial={1} />);\nexpect(screen.getByRole("button", { name: "إنقاص" })).toBeDisabled();\nawait userEvent.click(screen.getByRole("button", { name: "زيادة" }));\nawait userEvent.click(screen.getByRole("button", { name: "زيادة" }));\nexpect(screen.getByText("الكمية: 3")).toBeInTheDocument();',
          explanation: {
            ar: "تفاعل وحالة تعطيل ونص ظاهر بسلوك مستخدم.",
            en: "Interaction, disabled state, and visible text via user behavior.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رسالة خطأ بحث",
          en: "Exercise: search error message",
        },
        prompt: {
          ar: "بجلب بديل يرفض، اختبر ظهور «تعذر تحميل النتائج» وزر «إعادة المحاولة».",
          en: "With a rejecting fetch double, test that 'Could not load results' and a Retry button appear.",
        },
        requirements: {
          ar: [
            "بديل يرفض بـmockRejectedValue.",
            "انتظار بـfindByRole للتنبيه.",
          ],
          en: [
            "Rejecting double via mockRejectedValue.",
            "Await with findByRole for the alert.",
          ],
        },
        hint: {
          ar: "دور التنبيه alert يجده قارئ الشاشة فورًا.",
          en: "The alert role is found by screen readers immediately.",
        },
        solution: {
          language: "tsx",
          code: 'render(<SearchBox fetchProducts={vi.fn().mockRejectedValue(new Error("down"))} />);\nawait userEvent.type(screen.getByLabelText("بحث"), "كتاب");\nexpect(await screen.findByRole("alert")).toHaveTextContent("تعذر تحميل النتائج");\nexpect(screen.getByRole("button", { name: "إعادة المحاولة" })).toBeInTheDocument();',
          explanation: {
            ar: "مسار فشل واجهة ميسّر قابل للاسترداد.",
            en: "An accessible, recoverable UI failure path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبر كما يستخدم البشر: دور واسم ونص ظاهر.",
      "أولوية الاستعلام تحرس إمكانية الوصول مجانًا.",
      "user-event تفاعل واقعي، وfindBy انتظار ذكي بلا نوم.",
      "لا تنفيذ داخلي ولا كلاسات في ادعاءات المكونات.",
    ],
    takeawaysEn: [
      "Test as humans use: role, name, visible text.",
      "Query priority guards accessibility for free.",
      "user-event is realistic interaction; findBy waits smartly without sleep.",
      "No internals or classes in component assertions.",
    ],
    glossary: [
      {
        term: "Accessible Name",
        termAr: "الاسم الميسّر",
        definition: {
          ar: "اسم العنصر كما ينطقه قارئ الشاشة من نصه أو تسميته.",
          en: "An element's name as a screen reader speaks it from text or label.",
        },
      },
      {
        term: "Role",
        termAr: "الدور",
        definition: {
          ar: "وظيفة العنصر الميسّرة: زر أو رابط أو تنبيه أو حقل.",
          en: "An element's accessible function: button, link, alert, or field.",
        },
      },
      {
        term: "Query Priority",
        termAr: "أولوية الاستعلام",
        definition: {
          ar: "ترتيب مفضل: دور ثم تسمية ثم نص ثم معرّف اختبار أخيرًا.",
          en: "Preferred order: role, label, text, test id last.",
        },
      },
      {
        term: "jsdom",
        termAr: "بيئة DOM خفيفة",
        definition: {
          ar: "تنفيذ DOM في Node لتصيير مكونات دون متصفح كامل.",
          en: "A DOM implementation in Node rendering components without a full browser.",
        },
      },
    ],
    code: 'test("coupon form applies a valid code", async () => {\n  const onApply = vi.fn();\n  render(<CouponForm onApply={onApply} />);\n  await userEvent.type(screen.getByLabelText("رمز الكوبون"), "SANAD10");\n  await userEvent.click(screen.getByRole("button", { name: "تطبيق" }));\n  expect(onApply).toHaveBeenCalledWith("SANAD10");\n});',
    quiz: [
      {
        questionAr:
          "زر أيقونة بلا نص يصعب استعلامه بالدور والاسم. الاستنتاج الأصح؟",
        questionEn:
          "An icon button with no text is hard to query by role and name. Best conclusion?",
        optionsAr: [
          "الواجهة غير ميسّرة؛ أضف اسمًا ميسّرًا واضحًا",
          "استخدم كلاس CSS وانتهى الأمر",
          "احذف الزر من الاختبار",
          "زد مهلة الانتظار",
        ],
        optionsEn: [
          "The UI is inaccessible; add a clear accessible name",
          "Use the CSS class and be done",
          "Remove the button from the test",
          "Increase the wait timeout",
        ],
        answer: 0,
        explanationAr: "ما لا يجده الاختبار لا يجده قارئ الشاشة.",
        explanationEn:
          "What the test cannot find, a screen reader cannot either.",
      },
      {
        questionAr: "نتيجة بحث تظهر بعد جلب غير متزامن. الاستعلام الصحيح؟",
        questionEn: "A search result appears after async fetch. Correct query?",
        optionsAr: [
          "getByText فورًا بعد الكتابة",
          "await findByText ينتظر الظهور بذكاء",
          "نوم ثابت ثانيتين ثم getByText",
          "queryByText وافتراض الظهور",
        ],
        optionsEn: [
          "getByText immediately after typing",
          "await findByText waits smartly for appearance",
          "Fixed two-second sleep then getByText",
          "queryByText assuming appearance",
        ],
        answer: 1,
        explanationAr: "findBy يعيد المحاولة حتى الظهور أو المهلة.",
        explanationEn: "findBy retries until appearance or timeout.",
      },
      {
        questionAr: "لماذا user-event أفضل من fireEvent للنقر والكتابة؟",
        questionEn:
          "Why is user-event better than fireEvent for click and typing?",
        optionsAr: [
          "أسرع دائمًا بلا استثناء",
          "يلغي الحاجة لتصيير المكون",
          "يحاكي سلسلة أحداث واقعية كاملة كما يفعل بشر",
          "يختبر الأنماط البصرية تلقائيًا",
        ],
        optionsEn: [
          "Always faster without exception",
          "Removes the need to render the component",
          "It simulates the complete realistic event sequence as a human does",
          "Tests visual styles automatically",
        ],
        answer: 2,
        explanationAr: "أحداث تركيز ومؤشر ولوحة مفاتيح حقيقية التسلسل.",
        explanationEn: "Real focus, pointer, and keyboard event sequences.",
      },
      {
        questionAr: "التحقق من غياب رسالة «لا نتائج» يكون بـ؟",
        questionEn: "Verifying absence of a 'No results' message uses?",
        optionsAr: [
          "getByText وانتظار رميه",
          "findByText بمهلة صفر",
          "فحص كلاسات الحاوية",
          "queryByText يعيد null عند الغياب",
        ],
        optionsEn: [
          "getByText expecting it to throw",
          "findByText with zero timeout",
          "Inspecting container classes",
          "queryByText returning null on absence",
        ],
        answer: 3,
        explanationAr: "queryBy مصمم للغياب المتوقع دون رمي.",
        explanationEn:
          "queryBy is designed for expected absence without throwing.",
      },
    ],
  },
  {
    slug: "integration-testing-api-database",
    titleAr:
      "اختبارات التكامل (Integration Tests): واجهة API وقاعدة بيانات حقيقية معزولة",
    titleEn: "Integration tests: API and a real isolated database",
    summaryAr:
      "الطبقة الوسطى من الهرم: طلبات HTTP حقيقية على تطبيقك داخل العملية بـSupertest، قاعدة اختبار معزولة بحاويات Testcontainers أو مخطط مؤقت، ترحيلات وبذرة وتراجع بعد كل اختبار، وعقود استجابة دقيقة لطلبات متجر سند.",
    summaryEn:
      "The pyramid's middle layer: real HTTP requests against your app in-process with Supertest, an isolated test database via Testcontainers or a temporary schema, migrations, seed, and rollback after each test, and precise response contracts for Sanad store orders.",
    duration: "95 دقيقة",
    source: "https://testcontainers.com/getting-started/",
    prerequisitesAr: [
      "وحدة ومكونات وبدائل من الدروس السابقة.",
      "أساسيات HTTP وREST وSQL.",
    ],
    prerequisitesEn: [
      "Unit, component, and doubles from previous lessons.",
      "HTTP, REST, and SQL basics.",
    ],
    objectivesAr: [
      "التمييز بين وحدة وتكامل ونهاية-لنهاية بحدود كل طبقة.",
      "إرسال طلبات HTTP داخل العملية بـSupertest دون منفذ شبكي.",
      "عزل قاعدة اختبار بحاوية أو مخطط وترحيلات وبذرة معروفة.",
      "تنظيف الحالة بين الاختبارات بتراجع معاملة (Transaction Rollback).",
      "فحص عقد استجابة: حالة وجسم وأخطاء تحقق دقيقة.",
    ],
    objectivesEn: [
      "Distinguish unit, integration, and end-to-end by each layer's boundary.",
      "Send in-process HTTP requests with Supertest, no network port.",
      "Isolate a test database with a container or schema, migrations, and known seed.",
      "Clean state between tests with transaction rollback.",
      "Verify a response contract: status, body, and precise validation errors.",
    ],
    explanationAr: [
      "اختبار التكامل (Integration Test) يفحص تعاون طبقات حقيقية معًا: مسار API وتحقق وخدمة وقاعدة بيانات، دون متصفح. يكشف ما لا تكشفه الوحدة: استعلام SQL خاطئ، ترحيلة ناقصة، تسلسل JSON مختلف، أو قيد قاعدة يرفض ما قبله الكود.",
      "‏Supertest‏ يرسل طلبات HTTP لتطبيق Express أو Fastify داخل العملية نفسها دون فتح منفذ، فيبقى سريعًا وحتميًا. تتحقق من رمز الحالة والجسم والترويسات كما يراها عميل حقيقي، لا من دوال داخلية.",
      "قاعدة الاختبار معزولة تمامًا عن التطوير والإنتاج: حاوية Testcontainers تشغّل PostgreSQL حقيقيًا مؤقتًا، أو مخطط مؤقت في قاعدة محلية. الترحيلات نفسها التي للإنتاج تبني المخطط، وبذرة صغيرة معروفة تسبق كل اختبار.",
      "التنظيف بين الاختبارات بتراجع معاملة (Rollback) أسرع من حذف جداول: كل اختبار داخل معاملة تُلغى نهايته، فيبدأ التالي نظيفًا. بديله اقتطاع جداول (Truncate) عند تعذر المعاملات المتداخلة، مع إعادة بذرة.",
    ],
    explanationEn: [
      "An integration test checks real layers cooperating: API route, validation, service, and database, without a browser. It reveals what unit tests cannot: wrong SQL, a missing migration, different JSON serialization, or a database constraint rejecting what code accepted.",
      "Supertest sends HTTP requests to an Express or Fastify app in the same process without opening a port, staying fast and deterministic. You verify status code, body, and headers as a real client sees them, not internal functions.",
      "The test database is fully isolated from development and production: Testcontainers runs a real temporary PostgreSQL, or a temporary schema in a local database. The same production migrations build the schema, and a small known seed precedes each test.",
      "Cleaning between tests by transaction rollback is faster than deleting tables: each test runs in a transaction undone at its end, so the next starts clean. The alternative is truncating tables when nested transactions are impossible, with reseeding.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "طلب إنشاء طلب حقيقي على التطبيق داخل العملية؛ استجابة 201 وجسم مؤكد.",
            "شرح سطرًا سطرًا: (1) نستورد request من Supertest لإرسال HTTP داخل العملية. (2) نستورد test وexpect من Vitest. (3) نستورد تطبيقنا نفسه دون تشغيل خادم أو منفذ. (4) سطر فارغ. (5) اختبار غير متزامن اسمه يصف الطلب والنتيجة. (6) نبدأ طلبًا على التطبيق وننتظر استجابته. (7) طلب POST إلى مسار إنشاء الطلبات. (8) جسم JSON ببند واحد: منتج 1 بكمية 2. (9) نتحقق أن رمز الحالة 201 أُنشئ كما يتوقع عميل حقيقي. (10) نتحقق أن حالة الطلب في الجسم مؤكدة. (11) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A real create-order request against the in-process app; 201 response and confirmed body.",
            "Line by line: (1) Import request from Supertest to send in-process HTTP. (2) Import test and expect from Vitest. (3) Import our app itself without starting a server or port. (4) A blank line. (5) An async test whose name describes request and outcome. (6) Start a request against the app and await its response. (7) A POST to the create-orders route. (8) JSON body with one item: product 1, quantity 2. (9) Verify status code 201 Created as a real client expects. (10) Verify the order status in the body is confirmed. (11) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import request from "supertest";\nimport { expect, test } from "vitest";\nimport { app } from "../src/app";\n\ntest("POST /orders creates a confirmed order", async () => {\n  const res = await request(app)\n    .post("/orders")\n    .send({ items: [{ productId: 1, qty: 2 }] });\n  expect(res.status).toBe(201);\n  expect(res.body.status).toBe("confirmed");\n});',
          explanation: {
            ar: "طلب HTTP حقيقي داخل العملية بعقد استجابة واضح.",
            en: "Real in-process HTTP request with a clear response contract.",
          },
          expectedOutput:
            "✓ POST /orders creates a confirmed order — Tests 1 passed",
        },
      },
      {
        title: {
          ar: "قاعدة معزولة: حاوية وترحيلات وبذرة",
          en: "Isolated database: container, migrations, and seed",
        },
        paragraphs: {
          ar: [
            "‏Testcontainers‏ يشغّل PostgreSQL بالإصدار نفسه للإنتاج في حاوية مؤقتة لكل مجموعة اختبار، فيختبر SQL وقيودًا حقيقية لا محاكاة SQLite مختلفة اللهجة. الترحيلات الإنتاجية تبني المخطط، فتكشف ترحيلة مكسورة قبل النشر.",
            "بذرة الاختبار صغيرة ومعروفة: منتجان ومستخدم واحد بمعرفات ثابتة. بيانات ضخمة واقعية تبطئ وتخفي سبب الفشل؛ الواقعية في الشكل لا الحجم.",
          ],
          en: [
            "Testcontainers runs PostgreSQL at the production version in a temporary container per test suite, testing real SQL and constraints, not a differently-dialected SQLite simulation. Production migrations build the schema, revealing a broken migration before deployment.",
            "Test seed is small and known: two products and one user with fixed ids. Huge realistic data slows and hides failure causes; realism belongs in shape, not size.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { PostgreSqlContainer } from "@testcontainers/postgresql";\n\nconst container = await new PostgreSqlContainer("postgres:17").start();\nprocess.env.DATABASE_URL = container.getConnectionUri();\nawait runMigrations(); // ترحيلات الإنتاج نفسها\nawait seedTestData();  // منتجان ومستخدم بمعرفات ثابتة',
          explanation: {
            ar: "حاوية PostgreSQL مؤقتة وترحيلات إنتاج وبذرة صغيرة.",
            en: "Temporary PostgreSQL container, production migrations, small seed.",
          },
          expectedOutput: "قاعدة اختبار جاهزة بمخطط إنتاج وبذرة معروفة",
        },
        table: {
          title: {
            ar: "قرار: وحدة أم تكامل أم نهاية-لنهاية؟",
            en: "Decision: unit, integration, or end-to-end?",
          },
          headers: {
            ar: ["السلوك", "الطبقة", "لماذا"],
            en: ["Behavior", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: ["حساب ضريبة نقي", "وحدة", "بلا قاعدة أو شبكة"],
              cellsEn: [
                "Pure tax calculation",
                "Unit",
                "No database or network",
              ],
            },
            {
              cellsAr: [
                "طلب يُحفظ وينقص مخزون",
                "تكامل",
                "API وقاعدة حقيقيتان معًا",
              ],
              cellsEn: [
                "Order persists, stock decreases",
                "Integration",
                "Real API and database together",
              ],
            },
            {
              cellsAr: [
                "شراء بمتصفح ودفع بديل",
                "نهاية-لنهاية",
                "رحلة مستخدم كاملة",
              ],
              cellsEn: [
                "Browser purchase, stub payment",
                "End-to-end",
                "Complete user journey",
              ],
            },
            {
              cellsAr: ["زر يظهر عدد سلة", "مكون", "تفاعل واجهة معزول"],
              cellsEn: [
                "Button shows cart count",
                "Component",
                "Isolated UI interaction",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عزل وتنظيف: تراجع معاملة لكل اختبار",
          en: "Isolation and cleanup: transaction rollback per test",
        },
        paragraphs: {
          ar: [
            "كل اختبار يبدأ معاملة ويتراجع عنها نهايته، فلا يتسرب طلب أنشأه اختبار لعدّ اختبار آخر. الاختبارات المتوازية تحتاج مخططات أو قواعد منفصلة لكل عامل، وإلا تصادمت على الصفوف نفسها.",
            "حين يفتح الكود معاملاته الداخلية المتداخلة قد يتعذر التراجع الشامل؛ عندها اقتطاع جداول بترتيب مفاتيح خارجية وإعادة بذرة، أبطأ لكنه صريح.",
          ],
          en: [
            "Each test begins a transaction and rolls it back at the end, so an order created by one test never leaks into another's count. Parallel tests need separate schemas or databases per worker, else they collide on the same rows.",
            "When code opens its own nested transactions, global rollback may be impossible; then truncate tables in foreign-key order and reseed—slower but explicit.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'beforeEach(async () => {\n  await db.query("BEGIN");\n});\nafterEach(async () => {\n  await db.query("ROLLBACK"); // كل ما كتبه الاختبار يختفي\n});',
          explanation: {
            ar: "معاملة لكل اختبار تُلغى نهايته فيبدأ التالي نظيفًا.",
            en: "A transaction per test, undone at its end so the next starts clean.",
          },
          expectedOutput: "حالة نظيفة مضمونة قبل كل اختبار",
        },
      },
      {
        title: {
          ar: "عقود وأخطاء: تحقق دقيق لا نجاح فقط",
          en: "Contracts and errors: precise validation, not just success",
        },
        paragraphs: {
          ar: [
            "مسار سعيد وحده نصف عقد: كمية سالبة تعطي 422 برسالة حقل محددة، ومنتج غير موجود 404، وطلب بلا مصادقة 401. هذه الرموز عقد يبني عليه العملاء، وكسرها كسر واجهة برمجية.",
            "افحص أيضًا أثرًا جانبيًا في القاعدة: صف طلب واحد أُنشئ بمبلغ صحيح، ومخزون نقص بالكمية. استجابة جميلة بلا حفظ صحيح فشل تكامل صامت.",
          ],
          en: [
            "The happy path is half a contract: negative quantity gives 422 with a specific field message, missing product 404, unauthenticated request 401. These codes are a contract clients build on; breaking them breaks the API.",
            "Also verify a database side effect: one order row created with the right amount, stock decreased by the quantity. A pretty response without correct persistence is a silent integration failure.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test("POST /orders rejects negative quantity with 422", async () => {\n  const res = await request(app)\n    .post("/orders")\n    .send({ items: [{ productId: 1, qty: -2 }] });\n  expect(res.status).toBe(422);\n  expect(res.body.errors[0].field).toBe("items[0].qty");\n});',
          explanation: {
            ar: "خطأ تحقق دقيق برمز وحقل محددين.",
            en: "Precise validation error with specific code and field.",
          },
          expectedOutput:
            "✓ rejects negative quantity with 422 — Tests 1 passed",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا قاعدة إنتاج في الاختبارات أبدًا",
            en: "Security: never a production database in tests",
          },
          body: {
            ar: "اختبار يتصل بقاعدة إنتاج قد يحذف أو يلوث بيانات حقيقية. بيئة اختبار منفصلة ببيانات مصنوعة، وأسرارها من متغيرات بيئة لا مستودع.",
            en: "A test connecting to a production database can delete or pollute real data. Separate test environment with fabricated data; its secrets from environment variables, never the repository.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة مشتركة متسربة الحالة",
          en: "Mistake: shared database leaking state",
        },
        body: {
          ar: "اختبار يعدّ كل الطلبات يفشل بما تركه سابق؛ عزل وتراجع لكل اختبار.",
          en: "A test counting all orders fails on leftovers; isolate and roll back per test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SQLite بدل قاعدة الإنتاج",
          en: "Mistake: SQLite instead of the production database",
        },
        body: {
          ar: "لهجة وقيود مختلفة تمرر SQL ينكسر في PostgreSQL؛ حاوية بالإصدار نفسه.",
          en: "Different dialect and constraints pass SQL that breaks in PostgreSQL; container at the same version.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص الاستجابة فقط",
          en: "Mistake: checking only the response",
        },
        body: {
          ar: "استجابة 201 بلا صف محفوظ أو مخزون منقوص فشل صامت؛ افحص الأثر في القاعدة.",
          en: "A 201 with no saved row or decreased stock is silent failure; verify the database effect.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتج غير موجود",
          en: "Exercise: missing product",
        },
        prompt: {
          ar: "اكتب اختبار تكامل: طلب بمنتج 9999 يعطي 404 ولا ينشئ أي صف طلب.",
          en: "Write an integration test: an order with product 9999 gives 404 and creates no order row.",
        },
        requirements: {
          ar: ["فحص رمز الحالة.", "فحص غياب الأثر في القاعدة."],
          en: ["Verify status code.", "Verify no database effect."],
        },
        hint: {
          ar: "عدّ الصفوف قبل الطلب وبعده.",
          en: "Count rows before and after the request.",
        },
        solution: {
          language: "typescript",
          code: 'const before = await countOrders();\nconst res = await request(app).post("/orders")\n  .send({ items: [{ productId: 9999, qty: 1 }] });\nexpect(res.status).toBe(404);\nexpect(await countOrders()).toBe(before);',
          explanation: {
            ar: "خطأ عقد وغياب أثر جانبي معًا.",
            en: "Contract error and absent side effect together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصادقة مطلوبة",
          en: "Exercise: authentication required",
        },
        prompt: {
          ar: "اختبر أن POST /orders بلا رمز مصادقة يعطي 401، وبرمز صالح يعطي 201.",
          en: "Test that POST /orders without an auth token gives 401, and with a valid token gives 201.",
        },
        requirements: {
          ar: [
            "طلبان متقابلان في اختبارين مستقلين.",
            "رمز اختبار مصنع لا حقيقي.",
          ],
          en: [
            "Two contrasting requests in independent tests.",
            "Fabricated test token, never a real one.",
          ],
        },
        hint: {
          ar: '‏.set("Authorization", "Bearer test-token")‏.',
          en: '.set("Authorization", "Bearer test-token").',
        },
        solution: {
          language: "typescript",
          code: 'const anon = await request(app).post("/orders").send(validOrder);\nexpect(anon.status).toBe(401);\nconst authed = await request(app).post("/orders")\n  .set("Authorization", "Bearer test-token").send(validOrder);\nexpect(authed.status).toBe(201);',
          explanation: {
            ar: "عقد مصادقة من الجهتين برمز مصنع.",
            en: "Auth contract from both sides with a fabricated token.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكامل يكشف تعاون الطبقات: SQL وترحيلات وعقود.",
      "Supertest طلبات حقيقية داخل العملية بلا منفذ.",
      "قاعدة معزولة بحاوية وترحيلات إنتاج وبذرة صغيرة وتراجع.",
      "افحص الاستجابة والأثر في القاعدة وأخطاء العقد معًا.",
    ],
    takeawaysEn: [
      "Integration reveals layer cooperation: SQL, migrations, contracts.",
      "Supertest sends real requests in-process with no port.",
      "Isolated database: container, production migrations, small seed, rollback.",
      "Verify response, database effect, and contract errors together.",
    ],
    glossary: [
      {
        term: "Integration Test",
        termAr: "اختبار التكامل",
        definition: {
          ar: "فحص تعاون طبقات حقيقية معًا دون متصفح.",
          en: "Checking real layers cooperating together without a browser.",
        },
      },
      {
        term: "Testcontainers",
        termAr: "حاويات الاختبار",
        definition: {
          ar: "تشغيل خدمات حقيقية مؤقتة كقاعدة بيانات أثناء الاختبار.",
          en: "Running real temporary services like a database during tests.",
        },
      },
      {
        term: "Seed Data",
        termAr: "بيانات البذرة",
        definition: {
          ar: "بيانات صغيرة معروفة تُزرع قبل الاختبار حالةً ابتدائية.",
          en: "Small known data planted before a test as initial state.",
        },
      },
      {
        term: "Rollback",
        termAr: "التراجع",
        definition: {
          ar: "إلغاء معاملة بكل كتاباتها لتنظيف حالة الاختبار.",
          en: "Undoing a transaction with all its writes to clean test state.",
        },
      },
    ],
    code: 'import { PostgreSqlContainer } from "@testcontainers/postgresql";\n\nconst container = await new PostgreSqlContainer("postgres:17").start();\nprocess.env.DATABASE_URL = container.getConnectionUri();\nawait runMigrations(); // ترحيلات الإنتاج نفسها\nawait seedTestData();  // منتجان ومستخدم بمعرفات ثابتة',
    quiz: [
      {
        questionAr:
          "وحدة خصم تنجح لكن إنشاء الطلب يفشل بقيد قاعدة. أي طبقة تكشف هذا مبكرًا؟",
        questionEn:
          "Discount unit passes but order creation fails on a database constraint. Which layer catches this early?",
        optionsAr: [
          "وحدة إضافية بدالة محاكاة للقاعدة",
          "تكامل API مع قاعدة حقيقية معزولة",
          "فحص بصري للواجهة",
          "مراجعة كود فقط دون تشغيل",
        ],
        optionsEn: [
          "Another unit test mocking the database",
          "Integration of API with a real isolated database",
          "Visual UI check",
          "Code review only, no execution",
        ],
        answer: 1,
        explanationAr: "القيد الحقيقي لا يظهر إلا بقاعدة حقيقية.",
        explanationEn: "A real constraint appears only with a real database.",
      },
      {
        questionAr: "لماذا حاوية PostgreSQL بإصدار الإنتاج بدل SQLite أسرع؟",
        questionEn:
          "Why a production-version PostgreSQL container instead of faster SQLite?",
        optionsAr: [
          "الحاويات أسرع دائمًا من أي بديل",
          "SQLite لا يدعم المعاملات",
          "لهجة وقيود مطابقة تكشف SQL ينكسر في الإنتاج",
          "PostgreSQL مطلوب قانونيًا للاختبار",
        ],
        optionsEn: [
          "Containers are always faster than any alternative",
          "SQLite does not support transactions",
          "Matching dialect and constraints reveal SQL breaking in production",
          "PostgreSQL is legally required for testing",
        ],
        answer: 2,
        explanationAr: "وفاء البيئة أهم من سرعة خادعة.",
        explanationEn: "Environment fidelity beats deceptive speed.",
      },
      {
        questionAr:
          "اختبار يفشل فقط عند تشغيله بعد اختبار إنشاء طلب. السبب الأرجح؟",
        questionEn:
          "A test fails only when run after an order-creation test. Likeliest cause?",
        optionsAr: [
          "Supertest يفتح منفذًا متصادمًا",
          "أسماء الاختبارات متشابهة",
          "رمز 201 غير قياسي",
          "حالة قاعدة متسربة بلا عزل أو تراجع بين الاختبارات",
        ],
        optionsEn: [
          "Supertest opens a colliding port",
          "Test names are similar",
          "Status 201 is nonstandard",
          "Leaked database state without isolation or rollback between tests",
        ],
        answer: 3,
        explanationAr: "اعتماد على حالة سابقة يكسر الاستقلال.",
        explanationEn: "Depending on prior state breaks independence.",
      },
      {
        questionAr: "استجابة 201 صحيحة لكن المخزون لم ينقص. الحكم؟",
        questionEn:
          "Response 201 is correct but stock did not decrease. Verdict?",
        optionsAr: [
          "فشل تكامل: الأثر الجانبي في القاعدة جزء من العقد",
          "نجاح ما دامت الاستجابة جميلة",
          "المخزون مسؤولية اختبار بصري",
          "يُفحص في الإنتاج يدويًا لاحقًا",
        ],
        optionsEn: [
          "Integration failure: the database side effect is part of the contract",
          "Success as long as the response looks good",
          "Stock is a visual test's responsibility",
          "Check manually in production later",
        ],
        answer: 0,
        explanationAr: "العقد استجابة وأثر معًا.",
        explanationEn: "The contract is response and effect together.",
      },
    ],
  },
  {
    slug: "coverage-mutation-quality-gates",
    titleAr:
      "التغطية (Coverage) واختبار الطفرات (Mutation Testing) وبوابات الجودة (Quality Gates)",
    titleEn: "Coverage, mutation testing, and quality gates",
    summaryAr:
      "قياس جودة المجموعة لا حجمها: تغطية أسطر وفروع، لماذا 100% قد تخدع، طفرات Stryker تكشف اختبارات بلا ادعاءات، وبوابات جودة في خط الأنابيب بعتبات عاقلة تمنع التدهور دون لعبة أرقام.",
    summaryEn:
      "Measuring suite quality, not size: line and branch coverage, why 100% can deceive, Stryker mutants exposing assertion-free tests, and pipeline quality gates with sane thresholds preventing decay without number games.",
    duration: "85 دقيقة",
    source: "https://stryker-mutator.io/docs/",
    prerequisitesAr: [
      "مجموعة وحدة وتكامل من الدروس السابقة.",
      "قراءة تقارير Vitest.",
    ],
    prerequisitesEn: [
      "A unit and integration suite from previous lessons.",
      "Reading Vitest reports.",
    ],
    objectivesAr: [
      "قراءة تغطية أسطر وفروع ودوال وتمييز معناها.",
      "شرح لماذا تغطية كاملة بلا ادعاءات لا تثبت صحة.",
      "تشغيل طفرات Stryker وقراءة طافرة ناجية (Survived Mutant).",
      "قتل طافرات بإضافة ادعاءات وحالات حدود دقيقة.",
      "ضبط بوابة جودة بعتبات تمنع التدهور دون إغراء الغش.",
    ],
    objectivesEn: [
      "Read line, branch, and function coverage and distinguish their meanings.",
      "Explain why full coverage without assertions proves nothing.",
      "Run Stryker mutation and read a survived mutant.",
      "Kill mutants by adding precise assertions and boundary cases.",
      "Set a quality gate with thresholds preventing decay without inviting gaming.",
    ],
    explanationAr: [
      "التغطية (Coverage) تقيس ما نُفّذ أثناء الاختبارات: أسطر وفروع (Branch) ودوال. فرع غير مغطى يعني شرطًا لم يُجرَّب أحد جانبيه، وهو خريطة ثغرات ممتازة. لكنها تقيس التنفيذ لا التحقق؛ سطر منفّذ بلا ادعاء يغطّى ويمرر عطله.",
      "اختبار الطفرات (Mutation Testing) يزرع أعطالًا صغيرة مقصودة في الكود: قلب مقارنة، حذف سطر، تغيير ثابت. إن نجحت اختباراتك رغم الطفرة فهي طافرة ناجية (Survived Mutant) تكشف اختبارًا ضعيفًا؛ وإن فشلت فقد قتلتها (Killed). درجة الطفرات مقياس جودة ادعاءاتك الحقيقي.",
      "بوابة الجودة (Quality Gate) شرط آلي في خط الأنابيب: لا دمج إن هبطت التغطية عن عتبة أو زاد التقلّب. عتبة عاقلة تحرس الاتجاه وتمنع التدهور التدريجي، بينما مطاردة 100% تدفع لاختبارات تافهة تغطي أسطرًا بلا معنى.",
      "رتّب الجهد بالمخاطر: منطق مال ودفع يستحق طفرات وبوابات صارمة، وكود عرض بسيط يكفيه اختبار مكون. قياس كل شيء بصرامة واحدة هدر، وقياس لا شيء عمى.",
    ],
    explanationEn: [
      "Coverage measures what executed during tests: lines, branches, and functions. An uncovered branch means a condition whose one side was never tried—an excellent gap map. But it measures execution, not verification; a line executed without assertion is covered and passes its defect.",
      "Mutation testing plants small deliberate faults in code: flip a comparison, delete a line, change a constant. If your tests still pass, it is a survived mutant exposing a weak test; if they fail, you killed it. Mutation score is the true measure of your assertions' quality.",
      "A quality gate is an automated pipeline condition: no merge if coverage drops below a threshold or flakiness rises. A sane threshold guards direction and prevents gradual decay, while chasing 100% pushes trivial tests covering meaningless lines.",
      "Prioritize by risk: money and payment logic deserve mutation and strict gates; simple display code needs only a component test. Measuring everything with one strictness is waste; measuring nothing is blindness.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تقرير تغطية صغير لدالة خصم؛ اقرأ الأسطر والفروع قبل أي حكم.",
            "شرح سطرًا سطرًا: (1) نشغّل Vitest مع قياس التغطية. (2) تعليق: أعمدة التقرير ملف وأسطر وفروع وأسطر غير مغطاة. (3) ‏cart.ts‏ أسطره 100% وفروعه 50% والفرع الناقص رفض المبلغ السالب. (4) الخلاصة: تنفيذ كامل للأسطر لا يعني تجريب كل شرط.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small coverage report for a discount function; read lines and branches before judging.",
            "Line by line: (1) Run Vitest with coverage measurement. (2) Comment: report columns are file, lines, branches, uncovered lines. (3) cart.ts has 100% lines, 50% branches; the missing branch rejects negative amounts. (4) Takeaway: full line execution does not mean every condition was tried.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx vitest run --coverage\n# File      | % Lines | % Branch | Uncovered Line #s\n# cart.ts   |   100   |    50    | 4 (فرع الرفض السالب)\n# كل الأسطر نُفّذت، لكن فرعًا لم يُجرَّب",
          explanation: {
            ar: "تغطية أسطر كاملة تخفي فرعًا غير مجرّب.",
            en: "Full line coverage hiding an untried branch.",
          },
          expectedOutput: "Lines 100% — Branch 50% — فرع رفض سالب غير مغطى",
        },
      },
      {
        title: {
          ar: "وهم 100%: تنفيذ بلا تحقق",
          en: "The 100% illusion: execution without verification",
        },
        paragraphs: {
          ar: [
            "اختبار يستدعي applyDiscount ولا يدّعي شيئًا يغطي كل أسطرها وينجح حتى لو أعادت صفرًا دائمًا. التغطية هنا شهادة حضور لا شهادة صحة، والفريق الذي يكافئ الرقم وحده يحصل على حضور بلا صحة.",
            "استخدم التغطية خريطة ثغرات: أين لم نصل أصلًا؟ ثم اسأل سؤال الجودة منفصلًا: لو كسرت هذا السطر، هل يفشل اختبار؟ هذا سؤال الطفرات.",
          ],
          en: [
            "A test calling applyDiscount and asserting nothing covers all its lines and passes even if it always returns zero. Coverage here is an attendance certificate, not a correctness one, and a team rewarding only the number gets attendance without correctness.",
            "Use coverage as a gap map: where did we never reach? Then ask the quality question separately: if I break this line, does a test fail? That is the mutation question.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// ❌ تغطية كاملة وادعاء صفر\ntest("discount runs", () => {\n  applyDiscount(600); // لا expect إطلاقًا\n});\n// ✅ ادعاء يقتل طفرات\ntest("discount over 500 cuts 10%", () => {\n  expect(applyDiscount(600)).toBe(540);\n});',
          explanation: {
            ar: "استدعاء بلا ادعاء مقابل ادعاء دقيق قاتل للطفرات.",
            en: "Call without assertion versus a precise mutant-killing assertion.",
          },
          expectedOutput: "الأول يغطي وينجح دائمًا؛ الثاني يفشل عند كسر الخصم",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس لهذا السؤال؟",
            en: "Decision: which metric for this question?",
          },
          headers: {
            ar: ["السؤال", "المقياس", "لماذا"],
            en: ["Question", "Metric", "Why"],
          },
          rows: [
            {
              cellsAr: ["أين لم نصل أصلًا؟", "تغطية فروع", "خريطة ثغرات تنفيذ"],
              cellsEn: [
                "Where did we never reach?",
                "Branch coverage",
                "Execution gap map",
              ],
            },
            {
              cellsAr: [
                "هل ادعاءاتنا تكشف كسرًا؟",
                "درجة طفرات",
                "أعطال مزروعة يجب أن تفشل",
              ],
              cellsEn: [
                "Do assertions catch breaks?",
                "Mutation score",
                "Planted faults must fail tests",
              ],
            },
            {
              cellsAr: [
                "هل المجموعة موثوقة؟",
                "نسبة تقلّب",
                "فشل كاذب يدمر الثقة",
              ],
              cellsEn: [
                "Is the suite trustworthy?",
                "Flaky rate",
                "False failure destroys trust",
              ],
            },
            {
              cellsAr: [
                "هل نهرب أعطالًا للإنتاج؟",
                "أعطال هاربة",
                "النتيجة النهائية الحقيقية",
              ],
              cellsEn: [
                "Are defects escaping to production?",
                "Escaped defects",
                "The real final outcome",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "طفرات Stryker: زرع أعطال وقتلها",
          en: "Stryker mutants: planting faults and killing them",
        },
        paragraphs: {
          ar: [
            "‏Stryker‏ يولّد طافرات: يقلب ‎>‎ إلى ‎>=‎ عند عتبة الخصم، ويغيّر 0.9 إلى 1.0، ويحذف رمي الخطأ. كل طافرة تنجو تشير لاختبار ناقص محدد: حدّ 500 غير مفحوص، أو مبلغ دقيق غير مدّعى.",
            "درجة طفرات 80% في منطق مال هدف عملي؛ 100% قد تطارد طافرات مكافئة (Equivalent Mutants) لا تغير سلوكًا أصلًا. شغّل الطفرات على وحدات حرجة مجدولة لا كل دمج لبطئها النسبي.",
          ],
          en: [
            "Stryker generates mutants: flipping > to >= at the discount threshold, changing 0.9 to 1.0, deleting the error throw. Each surviving mutant points at a specific missing test: boundary 500 unprobed, or an exact amount unasserted.",
            "An 80% mutation score in money logic is a practical target; 100% may chase equivalent mutants changing no behavior at all. Run mutation on critical modules on a schedule, not every merge, given its relative slowness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx stryker run\n# [Survived] ConditionalExpression: total > 500 → total >= 500\n# [Killed]   ArithmeticOperator: total * 0.9 → total / 0.9\n# Mutation score: 78.4% (قتلنا أغلب الطافرات)",
          explanation: {
            ar: "طافرة ناجية عند العتبة وأخرى مقتولة ودرجة إجمالية.",
            en: "A survived threshold mutant, a killed one, and the overall score.",
          },
          expectedOutput:
            "Mutation score 78.4% — طافرة عتبة ناجية تحتاج حالة 500",
        },
      },
      {
        title: {
          ar: "بوابات عاقلة: امنع التدهور لا طارد الرقم",
          en: "Sane gates: prevent decay, do not chase the number",
        },
        paragraphs: {
          ar: [
            "بوابة عملية: تغطية فروع لا تهبط عن خط أساس حالي، ودرجة طفرات وحدات مال فوق 75%، وتقلّب تحت 1%، وكلها تفشل الدمج عند الكسر. رفع العتبة تدريجيًا مع تحسن حقيقي أفضل من قفزة 100% تولّد غشًا.",
            "استثنِ كودًا مولّدًا وملفات تهيئة من التغطية صراحة في الإعداد، وإلا خفضت الرقم بلا معنى ودفعت الفريق لتجاهل البوابة.",
          ],
          en: [
            "A practical gate: branch coverage not below the current baseline, money-module mutation score above 75%, flakiness under 1%—all failing the merge when broken. Raising thresholds gradually with real improvement beats a 100% jump breeding gaming.",
            "Exclude generated code and config files from coverage explicitly in configuration, else they lower the number meaninglessly and push the team to ignore the gate.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "coverage": { "branches": 80, "lines": 85 },\n  "mutation": { "moneyModules": 75 },\n  "flakyRateMax": 0.01\n}',
          explanation: {
            ar: "عتبات بوابة جودة واقعية قابلة للرفع تدريجيًا.",
            en: "Realistic quality-gate thresholds, raisable gradually.",
          },
          expectedOutput: "دمج محظور عند هبوط تحت أي عتبة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ما يُقاس يُلاعَب",
            en: "Warning: what gets measured gets gamed",
          },
          body: {
            ar: "مكافأة تغطية 100% وحدها تنتج اختبارات حضور تافهة. قِس التغطية والطفرات والتقلّب والأعطال الهاربة معًا.",
            en: "Rewarding 100% coverage alone produces trivial attendance tests. Measure coverage, mutation, flakiness, and escaped defects together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة 100% تغطية",
          en: "Mistake: chasing 100% coverage",
        },
        body: {
          ar: "اختبارات حضور تافهة ووقت مهدور على كود بسيط؛ عتبة عاقلة واتجاه صاعد.",
          en: "Trivial attendance tests and wasted time on simple code; sane threshold, rising direction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل طافرة ناجية",
          en: "Mistake: ignoring a survived mutant",
        },
        body: {
          ar: "طافرة عتبة ناجية تعني حدًا غير مفحوص سيعضّ في الإنتاج؛ أضف الحالة الناقصة.",
          en: "A survived threshold mutant means an unprobed boundary that will bite in production; add the missing case.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة بلا استثناءات معلنة",
          en: "Mistake: a gate with no declared exclusions",
        },
        body: {
          ar: "كود مولّد يخفض الرقم فيتجاهل الفريق البوابة كلها؛ استثنِ صراحة في الإعداد.",
          en: "Generated code lowers the number and the team ignores the whole gate; exclude explicitly in config.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قتل طافرة عتبة",
          en: "Exercise: kill a threshold mutant",
        },
        prompt: {
          ar: "طافرة قلبت ‎> 500‎ إلى ‎>= 500‎ ونجت. اكتب الحالة التي تقتلها واشرح لماذا.",
          en: "A mutant flipped > 500 to >= 500 and survived. Write the case that kills it and explain why.",
        },
        requirements: {
          ar: ["حالة عند العتبة تمامًا.", "قيمة متوقعة بلا خصم."],
          en: [
            "A case exactly at the threshold.",
            "Expected value with no discount.",
          ],
        },
        hint: {
          ar: "عند 500 يختلف السلوكان: خصم أو لا خصم.",
          en: "At 500 the behaviors differ: discount or none.",
        },
        solution: {
          language: "typescript",
          code: 'test("no discount at exactly 500", () => {\n  expect(applyDiscount(500)).toBe(500);\n});\n// الطافرة >= تعطي 450 فيفشل الاختبار: قُتلت',
          explanation: {
            ar: "حالة حدّية واحدة تقتل طافرة مقارنة كاملة.",
            en: "One boundary case kills a whole comparison mutant.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بوابة لمشروعك",
          en: "Exercise: a gate for your project",
        },
        prompt: {
          ar: "صمّم بوابة جودة بثلاث عتبات مبررة بالمخاطر، مع استثناءات معلنة.",
          en: "Design a quality gate with three risk-justified thresholds and declared exclusions.",
        },
        requirements: {
          ar: ["عتبة تغطية فروع.", "مقياس جودة ادعاء أو ثقة بجانبها."],
          en: [
            "A branch-coverage threshold.",
            "An assertion-quality or trust metric beside it.",
          ],
        },
        hint: {
          ar: "ابدأ من خط أساسك الحالي لا من 100%.",
          en: "Start from your current baseline, not 100%.",
        },
        solution: {
          language: "json",
          code: '{ "branches": 78, "mutationMoney": 75, "flakyMax": 0.01,\n  "exclude": ["src/generated/**", "*.config.*"] }',
          explanation: {
            ar: "عتبات من خط أساس حقيقي واستثناءات صريحة.",
            en: "Thresholds from a real baseline with explicit exclusions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التغطية خريطة ثغرات تنفيذ، لا شهادة صحة.",
      "الطفرات تقيس جودة الادعاءات بأعطال مزروعة.",
      "طافرة ناجية تشير لاختبار ناقص محدد بالاسم.",
      "بوابة عاقلة تمنع التدهور وترتفع تدريجيًا بلا غش.",
    ],
    takeawaysEn: [
      "Coverage is an execution gap map, not a correctness certificate.",
      "Mutation measures assertion quality with planted faults.",
      "A survived mutant points at a specific missing test by name.",
      "A sane gate prevents decay and rises gradually without gaming.",
    ],
    glossary: [
      {
        term: "Branch Coverage",
        termAr: "تغطية الفروع",
        definition: {
          ar: "نسبة جوانب الشروط المنفذة أثناء الاختبارات.",
          en: "Share of condition sides executed during tests.",
        },
      },
      {
        term: "Mutation Testing",
        termAr: "اختبار الطفرات",
        definition: {
          ar: "زرع أعطال صغيرة مقصودة وفحص أن الاختبارات تكشفها.",
          en: "Planting small deliberate faults and checking tests catch them.",
        },
      },
      {
        term: "Survived Mutant",
        termAr: "الطافرة الناجية",
        definition: {
          ar: "عطل مزروع لم تفشل معه الاختبارات فيكشف ضعفها.",
          en: "A planted fault tests did not fail on, exposing their weakness.",
        },
      },
      {
        term: "Quality Gate",
        termAr: "بوابة الجودة",
        definition: {
          ar: "شرط آلي يمنع الدمج عند هبوط مقاييس عن عتبات.",
          en: "An automated condition blocking merge when metrics drop below thresholds.",
        },
      },
    ],
    code: '// ❌ تغطية كاملة وادعاء صفر\ntest("discount runs", () => {\n  applyDiscount(600); // لا expect إطلاقًا\n});\n// ✅ ادعاء يقتل طفرات\ntest("discount over 500 cuts 10%", () => {\n  expect(applyDiscount(600)).toBe(540);\n});',
    quiz: [
      {
        questionAr: "تغطية أسطر 100% واختبارات بلا ادعاءات. الحكم الصحيح؟",
        questionEn:
          "100% line coverage and tests without assertions. Correct verdict?",
        optionsAr: [
          "جودة مثالية مثبتة",
          "لا حاجة لأي مقياس آخر أبدًا",
          "تنفيذ كامل بلا تحقق؛ قد تمر أعطال صامتة",
          "الطفرات ستنجح حتمًا كلها",
        ],
        optionsEn: [
          "Proven perfect quality",
          "No other metric ever needed",
          "Full execution without verification; silent defects may pass",
          "All mutants will certainly be killed",
        ],
        answer: 2,
        explanationAr: "التغطية حضور، والادعاء صحة.",
        explanationEn: "Coverage is attendance; assertions are correctness.",
      },
      {
        questionAr: "طافرة قلبت عتبة الخصم ونجت. معناها العملي؟",
        questionEn:
          "A mutant flipped the discount threshold and survived. Practical meaning?",
        optionsAr: [
          "الكود صحيح حتمًا عند العتبة",
          "Stryker معطوب ويجب حذفه",
          "التغطية سترتفع تلقائيًا",
          "حالة عند العتبة تمامًا غير مفحوصة أو غير مدّعاة بدقة",
        ],
        optionsEn: [
          "Code is certainly correct at the threshold",
          "Stryker is broken and must be removed",
          "Coverage will rise automatically",
          "The exact-threshold case is unprobed or imprecisely asserted",
        ],
        answer: 3,
        explanationAr: "النجاة خريطة لاختبار ناقص محدد.",
        explanationEn: "Survival maps a specific missing test.",
      },
      {
        questionAr: "أفضل بوابة جودة لفريق تغطيته الحالية 70%؟",
        questionEn: "Best quality gate for a team currently at 70% coverage?",
        optionsAr: [
          "منع الهبوط عن خط الأساس ورفع تدريجي مع طفرات وتقلّب",
          "اشتراط 100% فورًا قبل أي دمج",
          "لا بوابة حتى اكتمال المشروع",
          "بوابة بعدد أسطر الاختبارات فقط",
        ],
        optionsEn: [
          "Prevent dropping below baseline, raise gradually, with mutation and flakiness",
          "Require 100% immediately before any merge",
          "No gate until the project completes",
          "A gate on test line count only",
        ],
        answer: 0,
        explanationAr: "اتجاه صاعد واقعي أفضل من قفزة تولّد غشًا.",
        explanationEn:
          "A realistic rising direction beats a jump breeding gaming.",
      },
      {
        questionAr: "أين تُشغَّل الطفرات غالبًا؟",
        questionEn: "Where is mutation usually run?",
        optionsAr: [
          "على كل ملف مع كل حفظ محلي",
          "على وحدات حرجة مجدولة لطولها النسبي",
          "بدل اختبارات الوحدة نهائيًا",
          "في الإنتاج على بيانات حقيقية",
        ],
        optionsEn: [
          "On every file at every local save",
          "On critical modules on a schedule, given relative slowness",
          "Replacing unit tests entirely",
          "In production on real data",
        ],
        answer: 1,
        explanationAr: "كلفة الطفرات تُدفع حيث المخاطر أعلى.",
        explanationEn: "Mutation cost is paid where risk is highest.",
      },
    ],
  },
];
