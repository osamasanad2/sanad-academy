import type { CourseLesson } from "@/data/course-types";

export const softwareTestingUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "ui-e2e-playwright-locators-pom-traces",
    titleAr: "اختبار واجهة المستخدم من الطرف إلى الطرف (UI E2E) بـPlaywright",
    titleEn: "UI end-to-end testing with Playwright",
    summaryAr:
      "رحلة واجهة (E2E) تفتح متصفحًا حقيقيًا وتصرف كمستخدم: دخول وبحث وسلة ودفع وتأكيد. Playwright أداة أتمتة متصفح حديثة بمحددات دلالية (Locators) كالدور والاسم، وانتظار تلقائي (Auto-Wait) يقلل التقلب، وتتبع (Trace) يصور الفشل. نتعلم كتابة رحلة حرجة قليلة موثوقة، ونموذج كائن صفحة (Page Object Model)، وتشخيص فشل بلقطة وتتبع، ومتى لا نؤتمت واجهة أصلًا.",
    summaryEn:
      "A UI end-to-end journey opens a real browser and acts as a user: login, search, cart, pay, confirm. Playwright is a modern browser automation tool with semantic locators like role and name, auto-wait reducing flakiness, and traces recording failure. We learn writing few reliable critical journeys, the page object model, diagnosing failure with screenshot and trace, and when not to automate UI at all.",
    duration: "90 دقيقة",
    source: "https://playwright.dev/docs/intro",
    prerequisitesAr: [
      "الدروس السابقة: هرم الاختبار، وAPI أسرع لقواعد العمل، ومتقلب وعلاجه.",
      "مثالنا الجاري: رحلة شراء متجر سند في بيئة QA بحساب اختبار.",
    ],
    prerequisitesEn: [
      "Previous lessons: test pyramid, API faster for business rules, flaky cures.",
      "Running example: Sanad Store purchase journey in QA with a test account.",
    ],
    objectivesAr: [
      "كتابة رحلة E2E حرجة بـPlaywright من دخول إلى تأكيد طلب.",
      "اختيار محددات دلالية بالدور والاسم والتسمية قبل CSS هش.",
      "استخدام انتظار تلقائي وتأكيدات ويب بدل نوم ثابت متقلب.",
      "تنظيم صفحات بنموذج كائن صفحة (POM) دون إخفاء منطق الاختبار.",
      "تشخيص فشل E2E بتتبع ولقطة وفيديو ورسالة خطأ دقيقة.",
    ],
    objectivesEn: [
      "Write a critical Playwright E2E journey from login to order confirmation.",
      "Choose semantic locators by role, name, and label before fragile CSS.",
      "Use auto-wait and web assertions instead of flaky fixed sleeps.",
      "Organize pages with page object model without hiding test logic.",
      "Diagnose E2E failure with trace, screenshot, video, and precise error.",
    ],
    explanationAr: [
      "رحلة الطرف إلى الطرف (End-to-End) تثبت أن الأجزاء مجمعة تعمل لمستخدم حقيقي عبر متصفح حقيقي: صفحة تحمل، دخول يقبل، سلة تحسب، دفع تجريبي يؤكد، ورسالة نجاح تظهر. قيمتها ثقة تجميع لا تغطية قواعد؛ قواعد خصم كثيرة مكانها وحدة وAPI أسرع. قمة الهرم رحلات حرجة قليلة: دخول وشراء ودفع واسترداد، لا كل زر وكل تركيبة عبر متصفح بطيء.",
      "المحدد (Locator) طريقة العثور على عنصر. الأقوى دلاليًا كما يراه المستخدم وقارئ الشاشة: دور زر واسمه «إضافة إلى السلة»، تسمية حقل «البريد الإلكتروني»، نص ظاهر. محددات CSS بفئات شكلية تنكسر عند إعادة تصميم لا تغير سلوكًا، فتتقلب اختبارات بلا عيب منتج. محدد دلالي جيد يختبر إتاحة أيضًا: زر بلا اسم مفهوم فشل إتاحة قبل أن يكون مشكلة أتمتة.",
      "الانتظار التلقائي (Auto-Wait) في Playwright ينتظر عنصرًا ظاهرًا قابلًا للفعل قبل الضغط، وتأكيدات الويب تعيد المحاولة حتى تتحقق حالة أو تنتهي مهلة. هذا يعالج سباق تحميل الصفحة الذي يجعل نومًا ثابتًا كثلاث ثوانٍ بطيئًا أحيانًا وقصيرًا أحيانًا أخرى. القاعدة: لا نوم ثابت في اختبار؛ انتظر شرطًا مرئيًا محددًا: رسالة نجاح، عدد سلة، عنوان صفحة.",
      "نموذج كائن الصفحة (Page Object Model) يغلف محددات صفحة وأفعالها في صنف واحد: صفحة دخول تعرف حقولها وزرها، وصفحة سلة تعرف إجماليها. حين يتغير محدد يصلح مكانًا واحدًا لا خمسين اختبارًا. لكن POM مفرط يخفي منطق رحلة ويحول اختبارًا إلى طبقات غامضة؛ أبق أفعالًا بلغة عمل واضحة وتأكيدات في الاختبار نفسه ظاهرة للقارئ.",
    ],
    explanationEn: [
      "End-to-end proves assembled parts work for a real user through a real browser: page loads, login accepts, cart computes, test payment confirms, success message appears. Its value is assembly confidence, not rule coverage; many discount rules belong in faster unit/API. Pyramid top is few critical journeys: login, purchase, payment, refund, not every button and combination through a slow browser.",
      "A locator finds an element. Strongest is semantic, as user and screen reader see it: button role named 'Add to cart', field label 'Email', visible text. CSS locators by style classes break on redesign that changes no behavior, flaking tests with no product defect. A good semantic locator also tests accessibility: a button with no understandable name is an accessibility failure before an automation problem.",
      "Playwright auto-wait waits for an element visible and actionable before clicking, and web assertions retry until a state holds or timeout expires. This treats page-load races making fixed sleep like three seconds sometimes slow, sometimes short. Rule: no fixed sleep in tests; wait for a specific visible condition: success message, cart count, page heading.",
      "Page object model encapsulates a page's locators and actions in one class: login page knows its fields and button, cart page knows its total. When a locator changes, fix one place, not fifty tests. But excessive POM hides journey logic and turns tests into opaque layers; keep actions in clear business language and assertions visible in the test itself.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — إضافة منتج إلى السلة",
          en: "Start here: an easy example first — add a product to the cart",
        },
        paragraphs: {
          ar: [
            "رحلة صغيرة أولى: افتح صفحة منتج في QA، اضغط زر «إضافة إلى السلة» بمحدد دوره واسمه، وتأكد أن عدد السلة أصبح واحدًا. لا دخول ولا دفع بعد؛ نجاح صغير موثوق يبني مهارة محدد وانتظار وتأكيد قبل رحلة شراء كاملة.",
            "شرح سطرًا سطرًا: (1) from playwright.sync_api import expect, sync_playwright يستورد أدوات Playwright وتأكيداتها. (2) def test_add_to_cart(page) اختبار يستقبل صفحة متصفح جاهزة من تجهيزة Playwright. (3) page.goto يفتح صفحة منتج QA. (4) get_by_role يجد زرًا بدوره واسمه العربي كما يراه مستخدم وقارئ شاشة، وclick ينتظر تلقائيًا قابلية الفعل ثم يضغط. (5) expect(...).to_have_text يتأكد عدد سلة واحدًا مع إعادة محاولة حتى مهلة. شغّل pytest ولاحظ متصفحًا يعمل أو نتيجة بلا واجهة بحسب إعدادك.",
          ],
          en: [
            "First small journey: open a QA product page, click the 'Add to cart' button by role and name locator, verify cart count became one. No login or payment yet; a small reliable success builds locator, wait, and assertion skill before a full purchase journey.",
            "Line by line: (1) from playwright.sync_api import expect, sync_playwright imports Playwright tools and assertions. (2) def test_add_to_cart(page) receives a ready browser page from Playwright fixture. (3) page.goto opens the QA product page. (4) get_by_role finds a button by role and Arabic name as user and screen reader see it; click auto-waits for actionability then clicks. (5) expect(...).to_have_text verifies cart count one, retrying until timeout. Run pytest and watch a browser work or headless result per your setup.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from playwright.sync_api import expect\n\ndef test_add_to_cart(page):\n    page.goto("https://qa.sanad-store.example/products/1")\n    page.get_by_role("button", name="إضافة إلى السلة").click()\n    expect(page.get_by_test_id("cart-count")).to_have_text("1")',
          explanation: {
            ar: "رحلة E2E صغيرة بمحدد دلالي وانتظار تلقائي وتأكيد ويب.",
            en: "Small E2E journey with semantic locator, auto-wait, and web assertion.",
          },
          expectedOutput: "1 passed",
        },
        table: {
          title: {
            ar: "قرار: أي محدد أختار؟",
            en: "Decision: which locator do I choose?",
          },
          headers: {
            ar: ["الأولوية", "المحدد", "مثال متجر سند"],
            en: ["Priority", "Locator", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: ["1", "دور واسم (Role + Name)", "زر «إضافة إلى السلة»"],
              cellsEn: ["1", "Role + name", "Button 'Add to cart'"],
            },
            {
              cellsAr: ["2", "تسمية حقل (Label)", "حقل «البريد الإلكتروني»"],
              cellsEn: ["2", "Label", "Field 'Email'"],
            },
            {
              cellsAr: ["3", "نص ظاهر أو عنصر نائب", "رابط «إتمام الشراء»"],
              cellsEn: ["3", "Visible text or placeholder", "Link 'Checkout'"],
            },
            {
              cellsAr: [
                "4",
                "معرف اختبار (Test ID)",
                "cart-count لعدد بلا نص دلالي",
              ],
              cellsEn: [
                "4",
                "Test ID",
                "cart-count for a count without semantic text",
              ],
            },
            {
              cellsAr: [
                "أخيرًا",
                "CSS أو XPath شكلي",
                "فئة لون تنكسر بإعادة تصميم",
              ],
              cellsEn: [
                "Last",
                "Style CSS or XPath",
                "Color class breaking on redesign",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: محدد دلالي يختبر إتاحة أيضًا",
            en: "Note: a semantic locator also tests accessibility",
          },
          body: {
            ar: "زر لا يجده محدد دور واسم غالبًا زر لا يفهمه قارئ شاشة؛ أصلح المنتج لا المحدد وحده.",
            en: "A button role/name cannot find is often a button a screen reader cannot understand; fix the product, not only the locator.",
          },
        },
      },
      {
        title: {
          ar: "رحلة شراء حرجة ونموذج كائن صفحة",
          en: "Critical purchase journey and page object model",
        },
        paragraphs: {
          ar: [
            "رحلة شراء كاملة بمحطات تأكيد لا خطوات عمياء: دخول يظهر اسم مستخدم، بحث يجد منتجًا، سلة بإجمالي متوقع بعد خصم، دفع تجريبي يؤكد برقم طلب. كل محطة تأكيد يحدد مكان كسر الرحلة بدقة بدل فشل أخير غامض. بيانات حساب ومنتج وقسيمة وهمية ثابتة في QA، وبطاقة دفع تجريبية رسمية لا حقيقية أبدًا.",
            "POM يختصر تكرار محددات الدخول والسلة عبر رحلات كثيرة، لكن تأكيدات العمل تبقى في الاختبار: إجمالي تسعون ورقم طلب ظاهر. إن أخفيت التأكيد داخل كائن صفحة، قراءة فشل تصبح حفرًا في طبقات. اجعل كائن الصفحة يعرف كيف يتصرف، والاختبار يعرف لماذا وما المتوقع.",
          ],
          en: [
            "Full purchase journey with assertion stations, not blind steps: login shows user name, search finds product, cart with expected total after discount, test payment confirms with order number. Each assertion station pinpoints journey break instead of a vague final failure. Account, product, coupon data are fixed fake QA data, and payment card is official test card, never real.",
            "POM reduces repeated login/cart locators across many journeys, but business assertions stay in the test: total ninety and order number visible. Hiding assertions inside page objects makes failure reading layer excavation. Let page objects know how to act; tests know why and what is expected.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from playwright.sync_api import expect\n\ndef test_purchase_journey(page):\n    page.goto("https://qa.sanad-store.example/login")\n    page.get_by_label("البريد الإلكتروني").fill("sara@test.example")\n    page.get_by_label("كلمة المرور").fill("TEST_PASSWORD")\n    page.get_by_role("button", name="تسجيل الدخول").click()\n    expect(page.get_by_text("سارة")).to_be_visible()\n    page.goto("https://qa.sanad-store.example/products/1")\n    page.get_by_role("button", name="إضافة إلى السلة").click()\n    page.get_by_role("link", name="إتمام الشراء").click()\n    expect(page.get_by_test_id("cart-total")).to_have_text("90")',
          explanation: {
            ar: "محطات تأكيد في رحلة دخول وسلة وإجمالي بعد خصم.",
            en: "Assertion stations in login, cart, and after-discount total journey.",
          },
          expectedOutput: "1 passed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رحلات قليلة حرجة عميقة التأكيد",
            en: "Tip: few critical journeys, deeply asserted",
          },
          body: {
            ar: "عشر رحلات موثوقة بمحطات واضحة خير من مئة رحلة متقلبة يتجاهلها الفريق.",
            en: "Ten reliable journeys with clear stations beat a hundred flaky ones the team ignores.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص فشل E2E: تتبع ولقطة لا تخمين",
          en: "Diagnosing E2E failure: trace and screenshot, not guessing",
        },
        paragraphs: {
          ar: [
            "فشل واجهة قد يكون عيب منتج، أو محددًا تغير، أو بيانات QA، أو توقيت تحميل، أو بيئة بطيئة. تتبع Playwright (Trace) يسجل خطوات ولقطات وشبكة ووحدة تحكم، فيعيد تشغيل الفشل بصريًا خطوة خطوة. لقطة عند الفشل وفيديو قصير ورسالة تأكيد دقيقة تحول «فشل في CI» إلى تشخيص قابل للإصلاح أو بلاغ عيب بدليل.",
            "صنّف قبل الإصلاح: منتج كسر فعلًا؟ محدد هش يحتاج دلاليًا؟ انتظار شرط ناقص؟ بيانات مشتركة لوثت سلة؟ كل صنف علاج مختلف. وإياك رفع مهلة أو إضافة نوم كعلاج أول؛ ذلك يخفي سباقًا ويبطئ مجموعة كلها. عالج السبب واترك دليل تتبع في بلاغ أو طلب دمج.",
          ],
          en: [
            "UI failure may be product defect, changed locator, QA data, load timing, or slow environment. Playwright trace records steps, screenshots, network, and console, replaying failure visually step by step. Screenshot on failure, short video, and precise assertion message turn 'failed in CI' into diagnosable fix or defect report with evidence.",
            "Classify before fixing: product truly broke? Fragile locator needs semantic? Missing condition wait? Shared data polluted cart? Each class has a different cure. Never raise timeout or add sleep as first cure; that hides a race and slows the whole suite. Treat cause and leave trace evidence in the ticket or merge request.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# شغّل مع تتبع عند الفشل ثم افتحه بصريًا\npytest --tracing retain-on-failure\nplaywright show-trace test-results/trace.zip",
          explanation: {
            ar: "تتبع محفوظ عند الفشل يعيد تشغيل الرحلة خطوة ولقطة وشبكة.",
            en: "Trace retained on failure replays journey step, screenshot, and network.",
          },
          expectedOutput:
            "Trace viewer opens with steps, screenshots, network, console",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نوم ثابت علاج متقلب يولد متقلبًا",
            en: "Warning: fixed sleep cures flaky by breeding flaky",
          },
          body: {
            ar: "انتظر شرطًا مرئيًا محددًا؛ النوم بطيء دائمًا وقصير أحيانًا في اللحظة الحرجة.",
            en: "Wait for a specific visible condition; sleep is always slow and sometimes short at the critical moment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أتمتة كل قاعدة عبر متصفح",
          en: "Mistake: automating every rule through the browser",
        },
        body: {
          ar: "قمة هرم منتفخة بطيئة متقلبة. قواعد في وحدة وAPI، ورحلات حرجة قليلة في واجهة.",
          en: "Inflated slow flaky pyramid top. Rules in unit/API, few critical journeys in UI.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محددات CSS شكلية ونوم ثابت",
          en: "Mistake: style CSS locators and fixed sleeps",
        },
        body: {
          ar: "تنكسر بإعادة تصميم وتتقلب بتوقيت. دلالي دور واسم وانتظار شرط مرئي.",
          en: "They break on redesign and flake on timing. Semantic role/name and visible-condition waits.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فشل E2E بلا تتبع ولا تصنيف",
          en: "Mistake: E2E failure with no trace or classification",
        },
        body: {
          ar: "تخمين وإعادة تشغيل لا علاج. تتبع ولقطة وتصنيف منتج أو محدد أو بيانات أو توقيت.",
          en: "Guessing and rerunning is no cure. Trace, screenshot, classify product/locator/data/timing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رحلة دخول سلبية بـPlaywright",
          en: "Exercise: negative login journey with Playwright",
        },
        prompt: {
          ar: "اكتب اختبار دخول بكلمة مرور خاطئة: محددات دلالية، تأكيد رسالة عامة وبقاء في صفحة دخول، بلا نوم ثابت.",
          en: "Write a wrong-password login test: semantic locators, assert generic message and staying on login page, no fixed sleep.",
        },
        requirements: {
          ar: [
            "محدد دور واسم وتسمية حقل.",
            "تأكيد رسالة أمان عامة لا تسرب حسابًا.",
          ],
          en: [
            "Role/name and label locators.",
            "Assert generic security message leaking no account.",
          ],
        },
        hint: {
          ar: "تأكيد ويب ينتظر الرسالة شرطًا مرئيًا.",
          en: "Web assertion waits for the message as visible condition.",
        },
        solution: {
          language: "python",
          code: "from playwright.sync_api import expect\ndef test_wrong_password_rejected(page):\n    page.goto('https://qa.sanad-store.example/login')\n    page.get_by_label('البريد الإلكتروني').fill('sara@test.example')\n    page.get_by_label('كلمة المرور').fill('wrong')\n    page.get_by_role('button', name='تسجيل الدخول').click()\n    expect(page.get_by_text('بيانات الدخول غير صحيحة')).to_be_visible()",
          explanation: {
            ar: "رحلة سلبية دلالية بتأكيد رسالة آمنة وانتظار شرط.",
            en: "Semantic negative journey asserting safe message with condition wait.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كائن صفحة سلة",
          en: "Exercise: cart page object",
        },
        prompt: {
          ar: "صمم كائن صفحة سلة فيه أفعال تطبيق قسيمة وقراءة إجمالي، واختبار يستخدمه ويؤكد إجمالي تسعين ظاهرًا في الاختبار لا مخفيًا.",
          en: "Design a cart page object with apply-coupon and read-total actions, and a test using it asserting total ninety visibly in the test, not hidden.",
        },
        requirements: {
          ar: ["محددات داخل كائن الصفحة فقط.", "تأكيد عمل ظاهر في الاختبار."],
          en: [
            "Locators inside page object only.",
            "Business assertion visible in the test.",
          ],
        },
        hint: {
          ar: "كائن الصفحة يعرف كيف، والاختبار يعرف لماذا ومتوقع ماذا.",
          en: "Page object knows how; test knows why and expected what.",
        },
        solution: {
          language: "python",
          code: "class CartPage:\n    def __init__(self, page): self.page = page\n    def apply_coupon(self, code):\n        self.page.get_by_label('القسيمة').fill(code)\n        self.page.get_by_role('button', name='تطبيق').click()\n    def total(self):\n        return self.page.get_by_test_id('cart-total')\n# test: cart.apply_coupon('SAVE10'); expect(cart.total()).to_have_text('90')",
          explanation: {
            ar: "POM يغلف محددات وأفعالًا ويترك تأكيد العمل للاختبار.",
            en: "POM encapsulates locators/actions, leaves business assertion to test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "E2E ثقة تجميع لمستخدم حقيقي، لا تغطية قواعد عبر متصفح بطيء.",
      "محددات دلالية دور واسم وتسمية أقوى وتختبر إتاحة معًا.",
      "انتظار تلقائي وشرط مرئي بدل نوم ثابت متقلب.",
      "POM يغلف محددات وأفعالًا، وتأكيدات عمل تبقى ظاهرة في اختبار.",
      "تتبع ولقطة وتصنيف سبب يحول فشل CI إلى تشخيص لا تخمين.",
    ],
    takeawaysEn: [
      "E2E is assembly confidence for a real user, not rule coverage via slow browser.",
      "Semantic role/name/label locators are stronger and test accessibility together.",
      "Auto-wait and visible conditions instead of flaky fixed sleep.",
      "POM encapsulates locators/actions; business assertions stay visible in tests.",
      "Trace, screenshot, and cause classification turn CI failure into diagnosis, not guessing.",
    ],
    glossary: [
      {
        term: "من الطرف إلى الطرف (End-to-End)",
        definition: {
          ar: "رحلة مستخدم كاملة عبر متصفح ونظام مجمع حقيقي.",
          en: "Complete user journey through browser and assembled real system.",
        },
      },
      {
        term: "المحدد (Locator)",
        definition: {
          ar: "طريقة العثور على عنصر، دلاليًا بالدور والاسم أقواها.",
          en: "Way to find an element; semantic role/name is strongest.",
        },
      },
      {
        term: "الانتظار التلقائي (Auto-Wait)",
        definition: {
          ar: "انتظار عنصر ظاهر قابل للفعل قبل التصرف بدل نوم ثابت.",
          en: "Waiting for visible actionable element before acting, instead of fixed sleep.",
        },
      },
      {
        term: "نموذج كائن الصفحة (Page Object Model)",
        definition: {
          ar: "تغليف محددات صفحة وأفعالها في صنف واحد قابل للصيانة.",
          en: "Encapsulating a page's locators and actions in one maintainable class.",
        },
      },
      {
        term: "التتبع (Trace)",
        definition: {
          ar: "تسجيل خطوات ولقطات وشبكة يعيد تشغيل فشل بصريًا.",
          en: "Recording of steps, screenshots, network replaying failure visually.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'from playwright.sync_api import expect\n\ndef test_add_to_cart(page):\n    page.goto("https://qa.sanad-store.example/products/1")\n    page.get_by_role("button", name="إضافة إلى السلة").click()\n    expect(page.get_by_test_id("cart-count")).to_have_text("1")',
    quiz: [
      {
        questionAr:
          "رحلة واجهة تفشل بعد إعادة تصميم ألوان بلا تغيير سلوك. المتهم؟",
        questionEn:
          "UI journey fails after color redesign, no behavior change. Suspect?",
        optionsAr: [
          "عيب دفع حقيقي حتمًا",
          "تغطية وحدة عالية",
          "عقد API",
          "محدد CSS شكلي هش يحتاج دورًا واسمًا دلاليًا",
        ],
        optionsEn: [
          "Certainly a real payment defect",
          "High unit coverage",
          "API contract",
          "Fragile style CSS locator needing semantic role/name",
        ],
        answer: 3,
        explanationAr: "محدد يرتبط بشكل لا سلوك ينكسر بلا عيب منتج.",
        explanationEn:
          "Locator tied to style, not behavior, breaks with no product defect.",
      },
      {
        questionAr:
          "اختبار ينام ثلاث ثوانٍ ثم يضغط، ويفشل أحيانًا على CI بطيء. العلاج؟",
        questionEn:
          "Test sleeps three seconds then clicks, sometimes fails on slow CI. Cure?",
        optionsAr: [
          "انتظار شرط مرئي وتأكيد ويب بمهلة، لا نوم ثابت",
          "نوم عشر ثوانٍ دائمًا",
          "حذف التأكيد",
          "إعادة حتى النجاح",
        ],
        optionsEn: [
          "Wait for visible condition and web assertion with timeout, no fixed sleep",
          "Always sleep ten seconds",
          "Delete the assertion",
          "Rerun until pass",
        ],
        answer: 0,
        explanationAr: "الشرط ينتظر بقدر الحاجة فقط ويشخص عند انتهاء مهلة.",
        explanationEn:
          "Condition waits only as needed and diagnoses on timeout.",
      },
      {
        questionAr:
          "مئة قاعدة خصم تختبر عبر متصفح فقط وببطء وتقلب. إعادة توزيع صحيحة؟",
        questionEn:
          "A hundred discount rules tested only via browser, slow and flaky. Correct redistribution?",
        optionsAr: [
          "متصفحات أكثر للقواعد نفسها",
          "قواعد في وحدة وAPI، ورحلات شراء حرجة قليلة في واجهة",
          "حذف كل اختبار خصم",
          "قبول بيتا فقط",
        ],
        optionsEn: [
          "More browsers for same rules",
          "Rules in unit/API, few critical purchase journeys in UI",
          "Delete all discount testing",
          "Beta acceptance only",
        ],
        answer: 1,
        explanationAr: "هرم الاختبار يضع كل فحص في أدنى مستوى يجيب سؤاله.",
        explanationEn:
          "Pyramid places each check at the lowest level answering its question.",
      },
      {
        questionAr: "زر إضافة لا يجده get_by_role باسم مفهوم. دلالة أعمق؟",
        questionEn:
          "Add button not found by get_by_role with understandable name. Deeper meaning?",
        optionsAr: [
          "مشكلة أتمتة فقط لا منتج",
          "يحتاج لونًا أجمل فقط",
          "غالبًا فشل إتاحة لقارئ شاشة يجب إصلاحه في منتج",
          "احذف الزر",
        ],
        optionsEn: [
          "Automation problem only, not product",
          "It only needs a prettier color",
          "Often an accessibility failure for screen readers to fix in product",
          "Delete the button",
        ],
        answer: 2,
        explanationAr: "محدد دلالي مرآة تجربة مستخدم وقارئ شاشة معًا.",
        explanationEn:
          "Semantic locator mirrors user and screen-reader experience together.",
      },
    ],
  },
  {
    slug: "compatibility-mobile-responsive-browsers-devices",
    titleAr:
      "التوافق والجوال والاستجابة (Compatibility): متصفحات وأجهزة وشاشات حقيقية",
    titleEn:
      "Compatibility, mobile, and responsiveness: browsers, devices, real screens",
    summaryAr:
      "مستخدموك لا يملكون جهازك ومتصفحك. اختبار التوافق (Compatibility) يفحص منتجًا عبر متصفحات وأجهزة وأنظمة وشاشات وشبكات متنوعة، والاستجابة (Responsive) تعني تخطيطًا يعمل من هاتف ضيق إلى شاشة عريضة بلا قص أو تداخل. نتعلم بناء مصفوفة توافق بحسب بيانات مستخدمين ومخاطر، وفحص لمس واتجاه عربي RTL، ومحاكي مقابل جهاز حقيقي، وأتمتة Playwright بمشاريع أجهزة.",
    summaryEn:
      "Your users do not own your device and browser. Compatibility testing checks a product across varied browsers, devices, systems, screens, and networks; responsiveness means layout working from narrow phone to wide screen with no clipping or overlap. We learn building a compatibility matrix from user data and risks, checking touch and Arabic RTL direction, emulator vs real device, and Playwright device projects.",
    duration: "80 دقيقة",
    source: "https://playwright.dev/docs/emulation",
    prerequisitesAr: [
      "الدرس السابق: رحلات Playwright ومحددات دلالية وتتبع فشل.",
      "مثالنا الجاري: متجر سند عربي RTL على هاتف ومتصفحات سطح مكتب.",
    ],
    prerequisitesEn: [
      "Previous lesson: Playwright journeys, semantic locators, failure traces.",
      "Running example: Arabic RTL Sanad Store on phone and desktop browsers.",
    ],
    objectivesAr: [
      "بناء مصفوفة توافق من بيانات مستخدمين ومخاطر لا من ذوق شخصي.",
      "فحص استجابة عند نقاط كسر وشاشات ضيقة وعريضة واتجاه RTL/LTR.",
      "التمييز بين محاكي وجهاز حقيقي ومتى يلزم كل منهما.",
      "تشغيل رحلات Playwright بمشاريع متصفحات وأجهزة دون انفجار تركيبات.",
      "فحص لمس وشبكة بطيئة وخطوط عربية وأهداف ضغط كافية الحجم.",
    ],
    objectivesEn: [
      "Build a compatibility matrix from user data and risks, not personal taste.",
      "Check responsiveness at breakpoints, narrow/wide screens, RTL/LTR direction.",
      "Distinguish emulator and real device and when each is needed.",
      "Run Playwright journeys in browser/device projects without combination explosion.",
      "Check touch, slow network, Arabic fonts, and sufficiently sized tap targets.",
    ],
    explanationAr: [
      "مصفوفة التوافق (Compatibility Matrix) قرار تغطية: أي متصفحات وأجهزة وأنظمة وشاشات نفحص وبأي عمق؟ تبدأ من بيانات مستخدمين حقيقية: نسب هاتف مقابل سطح مكتب، متصفحات شائعة في سوقك، أجهزة ضعيفة منتشرة، ثم مخاطر: دفع على هاتف أندرويد قديم، ورفع ملف على سفاري. مصفوفة بلا بيانات إما ضخمة مستحيلة أو ضيقة عمياء عن مستخدمين فعليين.",
      "الاستجابة (Responsive Design) ليست تصغير سطح مكتب؛ تخطيط يعيد ترتيب نفسه عند نقاط كسر (Breakpoints): قائمة تتحول زرًا، شبكة منتجات عمودًا واحدًا، جدول يمرر أفقيًا أو يتحول بطاقات. افحص عند نقطة الكسر وقبلها وبعدها مباشرة كحدود قيم، وافحص قص نص عربي طويل وتداخل أزرار وأهداف لمس صغيرة. اتجاه RTL يقلب بداية ونهاية؛ أيقونة سهم وترتيب خطوات دفع قد ينعكسان خطأ إن صممت LTR فقط.",
      "محاكي (Emulator/Simulator) سريع رخيص لشاشات ومتصفحات كثيرة وأتمتة يومية، وجهاز حقيقي يكشف لمسًا وذاكرة وبطارية وكاميرا وشبكة وأداء فعليًا لا يحاكى بدقة. استراتيجية ناضجة: أتمتة محاكاة واسعة في CI، وأجهزة حقيقية قليلة عالية الانتشار لرحلات حرجة قبل إطلاق، وخدمات أجهزة سحابية عند حاجة تنوع بلا شراء مخزن هواتف.",
      "شبكة بطيئة وخط عربي وتحميل صور جزء توافق واقعي: مستخدم هاتف على شبكة ضعيفة يرى صفحة بيضاء أو أزرارًا تقفز عند تحميل خط. افحص تخنيق شبكة (Throttling)، وحالة تحميل وهيكل انتظار، وعدم قفز تخطيط يكسر ضغطة. توافق لا يعني شكلًا فقط؛ يعني رحلة تكمل بزمن ووضوح مقبولين على جهاز وشبكة مستخدمين فعليين.",
    ],
    explanationEn: [
      "A compatibility matrix is a coverage decision: which browsers, devices, systems, and screens do we check, at what depth? It starts from real user data: phone vs desktop ratios, common browsers in your market, widespread weak devices, then risks: payment on old Android phone, file upload on Safari. A matrix without data is either impossibly huge or narrowly blind to actual users.",
      "Responsive design is not shrinking desktop; layout rearranges at breakpoints: menu becomes a button, product grid one column, table scrolls horizontally or becomes cards. Check at, just before, and just after breakpoints like boundary values, and check long Arabic text clipping, overlapping buttons, small tap targets. RTL flips start and end; arrow icons and checkout step order may reverse wrongly if designed LTR only.",
      "Emulators/simulators are fast and cheap for many screens and browsers and daily automation; real devices reveal touch, memory, battery, camera, network, and actual performance not accurately simulated. Mature strategy: wide emulation automation in CI, few high-share real devices for critical journeys before release, and cloud device services when diversity is needed without buying a phone warehouse.",
      "Slow network, Arabic font, and image loading are realistic compatibility: a phone user on weak network sees a white page or buttons jumping as font loads. Check network throttling, loading states and wait skeletons, and no layout jump breaking a tap. Compatibility is not shape only; it means a journey completes in acceptable time and clarity on actual users' devices and networks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سلة على شاشة هاتف ضيقة",
          en: "Start here: an easy example first — cart on a narrow phone screen",
        },
        paragraphs: {
          ar: [
            "افتح سلة متجر سند بعرض هاتف 390 بكسل واتجاه عربي: هل زر إتمام الشراء ظاهر بلا تمرير أفقي؟ هل الإجمالي واسم منتج طويل مقصوصان؟ هل هدف اللمس كبير بما يكفي لإصبع؟ فحص بصري صغير واحد يكشف عيوب توافق لا تراها شاشة مطور عريضة أبدًا.",
            "شرح سطرًا سطرًا: (1) page.set_viewport_size يضبط شاشة هاتف ضيقة. (2) goto يفتح سلة QA. (3) expect زر إتمام الشراء ظاهرًا في مجال رؤية بلا بحث أفقي. (4) تقييم scrollWidth مقابل clientWidth يتأكد لا تمرير أفقي خفي. شغّل على عرض 320 و768 و1280 أيضًا كنقاط كسر وحدودها، وسجل لقطات للمقارنة.",
          ],
          en: [
            "Open the Sanad Store cart at 390px phone width, Arabic direction: is checkout button visible without horizontal scroll? Are total and long product name clipped? Is tap target big enough for a finger? One small visual check reveals compatibility defects a developer's wide screen never sees.",
            "Line by line: (1) page.set_viewport_size sets a narrow phone screen. (2) goto opens QA cart. (3) expect checkout button visible in viewport without horizontal hunting. (4) Evaluating scrollWidth vs clientWidth verifies no hidden horizontal scroll. Run at 320, 768, and 1280 too as breakpoints and their edges, recording screenshots for comparison.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from playwright.sync_api import expect\n\ndef test_cart_on_narrow_phone(page):\n    page.set_viewport_size({"width": 390, "height": 844})\n    page.goto("https://qa.sanad-store.example/cart")\n    expect(page.get_by_role("button", name="إتمام الشراء")).to_be_visible()\n    overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")\n    assert overflow is False',
          explanation: {
            ar: "سلة هاتف ضيقة عربية: زر ظاهر ولا تمرير أفقي خفي.",
            en: "Narrow Arabic phone cart: button visible, no hidden horizontal scroll.",
          },
          expectedOutput: "1 passed",
        },
        table: {
          title: {
            ar: "قرار: مصفوفة توافق بحسب بيانات ومخاطر",
            en: "Decision: compatibility matrix by data and risks",
          },
          headers: {
            ar: ["البعد", "اختيار مبني على", "عمق فحص"],
            en: ["Dimension", "Choice based on", "Check depth"],
          },
          rows: [
            {
              cellsAr: [
                "متصفحات",
                "نسب استخدام سوقك الفعلية",
                "رحلات حرجة في شائع، دخان في نادر",
              ],
              cellsEn: [
                "Browsers",
                "Your market's actual usage shares",
                "Critical journeys in common, smoke in rare",
              ],
            },
            {
              cellsAr: [
                "أجهزة وشاشات",
                "هاتف منتشر ضعيف وسطح مكتب شائع",
                "استجابة كاملة لحرج، لقطات لغيره",
              ],
              cellsEn: [
                "Devices/screens",
                "Widespread weak phone, common desktop",
                "Full responsiveness for critical, screenshots else",
              ],
            },
            {
              cellsAr: [
                "أنظمة وإصدارات",
                "أقدم مدعوم معلن بوضوح",
                "حد أدنى مختبر، وما دونه خارج دعم صريح",
              ],
              cellsEn: [
                "Systems/versions",
                "Oldest clearly declared supported",
                "Minimum tested, below it explicitly unsupported",
              ],
            },
            {
              cellsAr: [
                "شبكة",
                "ضعيفة واقعية لمستخدمين",
                "تخنيق ورحلة دفع كاملة بزمن مقبول",
              ],
              cellsEn: [
                "Network",
                "Realistically weak for users",
                "Throttling and full payment journey in acceptable time",
              ],
            },
            {
              cellsAr: [
                "لغة واتجاه",
                "عربي RTL وإنجليزي LTR",
                "رحلات كاملة عربي، دخان وتخطيط إنجليزي",
              ],
              cellsEn: [
                "Language/direction",
                "Arabic RTL and English LTR",
                "Full journeys Arabic, smoke/layout English",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دعم كل شيء وعد كاذب",
            en: "Note: supporting everything is a false promise",
          },
          body: {
            ar: "أعلن حدًا أدنى مدعومًا واختبره؛ ما دونه خارج دعم صريح خير من كسر صامت.",
            en: "Declare a supported minimum and test it; below it explicit non-support beats silent breakage.",
          },
        },
      },
      {
        title: {
          ar: "مشاريع Playwright: تركيبات ذكية لا انفجار",
          en: "Playwright projects: smart combinations, not explosion",
        },
        paragraphs: {
          ar: [
            "مشاريع Playwright تشغل مجموعة اختبارات نفسها على متصفحات وأجهزة معرفة: كروم سطح مكتب، سفاري هاتف، فايرفوكس. انفجار تركيبات يحدث إن شغلت كل رحلة على كل جهاز؛ بدلًا رحلات حرجة على مصفوفة واسعة، وبقية على متصفح رئيسي، ودخان بصري على نادر. أزواج توافق ذكية تغطي مخاطر بلا ساعات CI.",
            "لقطات مقارنة بصرية (Visual Comparison) تكشف قصًا وتداخلًا وانزياحًا لا تلتقطه تأكيدات نصية، لكنها حساسة لخطوط وتوقيت وبيانات متغيرة. ثبت بيانات وخطوطًا وانتظر استقرارًا، وراجع فروقًا بشرًا قبل اعتماد خط أساس جديد. صورة مرجعية تعتمد تلقائيًا بلا مراجعة تعلم الاختبار قبول عيب بصري جديد.",
          ],
          en: [
            "Playwright projects run the same test suite on defined browsers and devices: desktop Chrome, phone Safari, Firefox. Combination explosion happens if every journey runs on every device; instead critical journeys on a wide matrix, the rest on a main browser, visual smoke on rare ones. Smart compatibility pairing covers risks without CI hours.",
            "Visual comparison screenshots reveal clipping, overlap, and shifting text assertions miss, but are sensitive to fonts, timing, and changing data. Fix data and fonts, wait for stability, and review differences humanly before approving a new baseline. A reference image auto-approved without review teaches the test to accept a new visual defect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مصفوفة ذكية: حرج واسع، عادي رئيسي، نادر دخان\nmatrix = {\n    "critical_journeys": ["chrome-desktop", "safari-phone", "android-chrome"],\n    "regular": ["chrome-desktop"],\n    "rare_smoke": ["firefox-desktop"],\n}\nfor depth, targets in matrix.items():\n    print(depth, len(targets))',
          explanation: {
            ar: "عمق فحص بحسب خطورة رحلة وانتشار جهاز لا انفجار تركيبات.",
            en: "Check depth by journey criticality and device share, not combination explosion.",
          },
          expectedOutput: "critical_journeys 3\nregular 1\nrare_smoke 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بيانات مستخدمين تقود المصفوفة",
            en: "Tip: user data drives the matrix",
          },
          body: {
            ar: "راجع نسب أجهزة ومتصفحات كل ربع سنة؛ مصفوفة قديمة تحرس مستخدمين رحلوا وتفوت قادمين.",
            en: "Review device/browser shares quarterly; an old matrix guards departed users and misses arriving ones.",
          },
        },
      },
      {
        title: {
          ar: "لمس وشبكة وخط عربي: توافق يعيشه مستخدم",
          en: "Touch, network, Arabic font: compatibility a user lives",
        },
        paragraphs: {
          ar: [
            "هدف لمس صغير متقارب يسبب ضغطات خاطئة على هاتف، خاصة زر حذف بجانب دفع. إرشادات إتاحة شائعة تستهدف نحو 44 بكسل حدًا أدنى لهدف لمس. افحص مسافات وعدم اعتماد على تحويم فأرة (Hover) لا يوجد في لمس، وقوائم تفتح بضغطة لا مرور مؤشر.",
            "شبكة بطيئة تكشف حالات تحميل غائبة وأزرارًا مزدوجة الضغط أثناء انتظار دفع. خط عربي يحمل متأخرًا فيقفز تخطيط وتتغير أهداف لمس تحت إصبع. افحص بتخنيق شبكة وتعطيل خط مؤقتًا، وتأكد رسائل انتظار ومنع إرسال مكرر وثبات تخطيط كافٍ لإكمال رحلة بلا خطأ.",
          ],
          en: [
            "Small crowded tap targets cause wrong taps on phones, especially delete beside pay. Common accessibility guidance targets about 44px minimum tap target. Check spacing and no reliance on mouse hover that touch lacks, and menus opening on tap, not pointer pass.",
            "Slow network reveals missing loading states and double-tappable buttons during payment wait. Arabic font loading late jumps layout and moves tap targets under a finger. Check with network throttling and temporarily blocked font, verifying wait messages, duplicate-submit prevention, and layout stability enough to complete a journey without error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from playwright.sync_api import expect\n\ndef test_checkout_tap_target(page):\n    page.set_viewport_size({"width": 390, "height": 844})\n    page.goto("https://qa.sanad-store.example/cart")\n    box = page.get_by_role("button", name="إتمام الشراء").bounding_box()\n    assert box is not None and box["height"] >= 44\n    print("tap target height", box["height"])',
          explanation: {
            ar: "هدف لمس زر دفع بارتفاع كافٍ لإصبع على هاتف.",
            en: "Checkout button tap target tall enough for a finger on phone.",
          },
          expectedOutput: "tap target height 48",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محاكي لا يكشف كل جهاز حقيقي",
            en: "Warning: emulator does not reveal every real device",
          },
          body: {
            ar: "لمس وذاكرة وكاميرا وشبكة وأداء فعلي تحتاج أجهزة حقيقية منتشرة قبل إطلاق حرج.",
            en: "Touch, memory, camera, network, and actual performance need widespread real devices before critical release.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار على جهاز ومتصفح المطور فقط",
          en: "Mistake: testing only on developer's device and browser",
        },
        body: {
          ar: "مستخدموك متنوعون. مصفوفة ببيانات سوق ومخاطر وأجهزة منتشرة ضعيفة.",
          en: "Your users vary. Matrix by market data, risks, widespread weak devices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انفجار كل رحلة على كل جهاز",
          en: "Mistake: exploding every journey on every device",
        },
        body: {
          ar: "ساعات CI وتقلب بلا ثقة إضافية. حرج واسع وعادي رئيسي ونادر دخان.",
          en: "CI hours and flakiness, no added confidence. Critical wide, regular main, rare smoke.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: شكل فقط بلا شبكة ولمس واتجاه",
          en: "Mistake: shape only, no network, touch, or direction",
        },
        body: {
          ar: "رحلة تكمل على جهاز وشبكة واتجاه مستخدم فعلي هي التوافق الحقيقي.",
          en: "A journey completing on actual user device, network, and direction is real compatibility.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة توافق من بيانات",
          en: "Exercise: compatibility matrix from data",
        },
        prompt: {
          ar: "بيانات متجر: 70% هاتف أندرويد، 20% آيفون سفاري، 10% سطح مكتب كروم، عربي غالب. ابن مصفوفة عمق فحص مبررة لكل شريحة.",
          en: "Store data: 70% Android phone, 20% iPhone Safari, 10% desktop Chrome, mostly Arabic. Build a justified check-depth matrix per segment.",
        },
        requirements: {
          ar: [
            "عمق أعمق لأعلى انتشار وخطر دفع.",
            "حد أدنى مدعوم معلن وما دونه خارج صريح.",
          ],
          en: [
            "Deepest depth for highest share and payment risk.",
            "Declared supported minimum, below it explicitly out.",
          ],
        },
        hint: {
          ar: "انتشار مضروب في خطر رحلة يرتب العمق.",
          en: "Share multiplied by journey risk ranks depth.",
        },
        solution: {
          language: "text",
          code: "Android phone Arabic: full critical journeys + real device.\niPhone Safari: critical journeys + payment/upload checks.\nDesktop Chrome: regular suite + layout.\nBelow declared minimum OS: explicit unsupported message.",
          explanation: {
            ar: "مصفوفة تقودها بيانات مستخدمين وخطر لا ذوق.",
            en: "Matrix driven by user data and risk, not taste.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقاط كسر وRTL",
          en: "Exercise: breakpoints and RTL",
        },
        prompt: {
          ar: "افحص سلة عربية عند عروض 320 و767 و768 و1280: سجل قصًا أو تداخلًا أو تمريرًا أفقيًا أو اتجاه سهم خاطئًا بلقطات.",
          en: "Check Arabic cart at widths 320, 767, 768, 1280: record clipping, overlap, horizontal scroll, or wrong arrow direction with screenshots.",
        },
        requirements: {
          ar: [
            "فحص عند نقطة كسر وقبلها وبعدها.",
            "ملاحظة اتجاه RTL محددة لا انطباع عام.",
          ],
          en: [
            "Check at, before, and after a breakpoint.",
            "Specific RTL direction note, not general impression.",
          ],
        },
        hint: {
          ar: "حدود شاشة كحدود قيم: قبل وعند وبعد.",
          en: "Screen boundaries like value boundaries: before, at, after.",
        },
        solution: {
          language: "text",
          code: "320: total wraps, checkout visible, no h-scroll.\n767/768: grid switches 1->2 cols, no overlap.\n1280: wide layout, RTL steps right-to-left, arrows correct.",
          explanation: {
            ar: "نقاط كسر واتجاه مفحوصة بلقطات وملاحظات محددة.",
            en: "Breakpoints and direction checked with screenshots and specific notes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصفوفة توافق تقودها بيانات مستخدمين ومخاطر وحد دعم معلن.",
      "استجابة تفحص عند نقاط كسر وحدودها وقص عربي وتداخل وRTL.",
      "محاكاة واسعة يومية وأجهزة حقيقية منتشرة لرحلات حرجة قبل إطلاق.",
      "حرج واسع وعادي رئيسي ونادر دخان يمنع انفجار تركيبات.",
      "لمس وشبكة بطيئة وخط عربي وثبات تخطيط توافق يعيشه مستخدم.",
    ],
    takeawaysEn: [
      "Compatibility matrix driven by user data, risks, declared support minimum.",
      "Responsiveness checked at breakpoints and edges, Arabic clipping, overlap, RTL.",
      "Wide daily emulation, widespread real devices for critical journeys before release.",
      "Critical wide, regular main, rare smoke prevents combination explosion.",
      "Touch, slow network, Arabic font, layout stability are lived compatibility.",
    ],
    glossary: [
      {
        term: "اختبار التوافق (Compatibility Testing)",
        definition: {
          ar: "فحص منتج عبر متصفحات وأجهزة وأنظمة وشاشات وشبكات متنوعة.",
          en: "Checking product across varied browsers, devices, systems, screens, networks.",
        },
      },
      {
        term: "الاستجابة (Responsive Design)",
        definition: {
          ar: "تخطيط يعيد ترتيب نفسه لشاشات ضيقة وعريضة بلا قص أو تداخل.",
          en: "Layout rearranging for narrow/wide screens without clipping or overlap.",
        },
      },
      {
        term: "نقطة الكسر (Breakpoint)",
        definition: {
          ar: "عرض شاشة عنده يتغير التخطيط ويجب فحص حدوده.",
          en: "Screen width where layout changes; its edges must be checked.",
        },
      },
      {
        term: "المحاكي (Emulator)",
        definition: {
          ar: "بيئة برمجية تحاكي جهازًا أو متصفحًا بسرعة ورخص.",
          en: "Software environment simulating device/browser quickly and cheaply.",
        },
      },
      {
        term: "تخنيق الشبكة (Network Throttling)",
        definition: {
          ar: "إبطاء شبكة عمدًا لفحص تحميل وانتظار وثبات تخطيط.",
          en: "Deliberately slowing network to check loading, waiting, layout stability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'from playwright.sync_api import expect\n\ndef test_cart_on_narrow_phone(page):\n    page.set_viewport_size({"width": 390, "height": 844})\n    page.goto("https://qa.sanad-store.example/cart")\n    expect(page.get_by_role("button", name="إتمام الشراء")).to_be_visible()\n    overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")\n    assert overflow is False',
    quiz: [
      {
        questionAr:
          "70% مستخدمين هاتف أندرويد وفريق يختبر سطح مكتب كروم فقط. المشكلة؟",
        questionEn:
          "70% users Android phone, team tests desktop Chrome only. Problem?",
        optionsAr: [
          "مصفوفة عمياء عن مستخدمين فعليين ومخاطر دفع هاتف",
          "كروم أسرع دائمًا فيكفي",
          "هاتف لا يحتاج اختبارًا",
          "بيانات مستخدمين لا تهم",
        ],
        optionsEn: [
          "Matrix blind to actual users and phone payment risks",
          "Chrome always faster so suffices",
          "Phone needs no testing",
          "User data does not matter",
        ],
        answer: 0,
        explanationAr: "انتشار وخطر يرتبان عمق توافق لا راحة مطور.",
        explanationEn:
          "Share and risk rank compatibility depth, not developer comfort.",
      },
      {
        questionAr: "تخطيط ينكسر عند 767 بكسل فقط. أي فحص كان سيصطاده؟",
        questionEn: "Layout breaks only at 767px. Which check would catch it?",
        optionsAr: [
          "شاشة عريضة واحدة فقط",
          "فحص نقطة كسر وقبلها وبعدها مباشرة",
          "وحدة خصم",
          "عقد API فقط",
        ],
        optionsEn: [
          "One wide screen only",
          "Checking breakpoint and just before/after it",
          "Discount unit",
          "API contract only",
        ],
        answer: 1,
        explanationAr: "حدود شاشة كحدود قيم: عيوب عند أطراف انتقال.",
        explanationEn:
          "Screen boundaries like value boundaries: defects at transition edges.",
      },
      {
        questionAr:
          "محاكاة واسعة ناجحة ودفع يفشل على هاتف حقيقي ضعيف ذاكرة. الدرس؟",
        questionEn:
          "Wide emulation passes, payment fails on weak-memory real phone. Lesson?",
        optionsAr: [
          "محاكاة تلغي جهازًا حقيقيًا دائمًا",
          "احذف دفع هاتف",
          "أجهزة حقيقية منتشرة لرحلات حرجة قبل إطلاق",
          "مستخدم بجهاز ضعيف لا يهم",
        ],
        optionsEn: [
          "Emulation always replaces real devices",
          "Delete phone payment",
          "Widespread real devices for critical journeys before release",
          "Weak-device user does not matter",
        ],
        answer: 2,
        explanationAr: "لمس وذاكرة وأداء فعلي لا يحاكى بدقة كاملة.",
        explanationEn:
          "Touch, memory, actual performance are not perfectly simulated.",
      },
      {
        questionAr:
          "كل رحلة على كل جهاز ومتصفح تستغرق ساعات وتتقلب. إعادة توزيع؟",
        questionEn:
          "Every journey on every device/browser takes hours and flakes. Redistribution?",
        optionsAr: [
          "أجهزة أكثر لكل رحلة",
          "حذف توافق كليًا",
          "نوم ثابت أطول",
          "حرج على مصفوفة واسعة، عادي رئيسي، نادر دخان بصري",
        ],
        optionsEn: [
          "More devices per journey",
          "Delete compatibility entirely",
          "Longer fixed sleep",
          "Critical on wide matrix, regular main, rare visual smoke",
        ],
        answer: 3,
        explanationAr: "عمق بحسب انتشار وخطر يمنع انفجار تركيبات.",
        explanationEn:
          "Depth by share and risk prevents combination explosion.",
      },
    ],
  },
  {
    slug: "test-data-environments-ci-gates-parallel",
    titleAr:
      "بيانات وبيئات الاختبار وبوابات CI (Test Data, Environments & CI Gates)",
    titleEn: "Test data, environments, and CI gates",
    summaryAr:
      "اختبار جيد ببيانات فوضوية أو بيئة مختلفة عن الإنتاج يعطي ثقة كاذبة. نتعلم توليد بيانات اختبار وهمية قابلة لإعادة، ومصانع بيانات (Factories) وبذور (Seeds)، وتكافؤ بيئات (Environment Parity) بلا نسخ أسرار إنتاج، وبوابات تكامل مستمر (CI Gates) تشغل دخانًا ووحدة وتراجعًا عند كل تغيير، وتوازيًا (Parallel) يسرع دون تقلب، وحجر متقلب بسياسة واضحة.",
    summaryEn:
      "A good test with chaotic data or an environment unlike production gives false confidence. We learn generating repeatable fake test data, factories and seeds, environment parity without copying production secrets, CI gates running smoke, unit, and regression on every change, parallel execution speeding without flakiness, and flaky quarantine policy.",
    duration: "85 دقيقة",
    source: "https://docs.github.com/en/actions",
    prerequisitesAr: [
      "الدروس السابقة: بيئة اختبار آمنة، وتكامل ومتقلب، ورحلات واجهة وتوافق.",
      "مثالنا الجاري: بيانات منتجات وعملاء وهمية وخط CI لمتجر سند.",
    ],
    prerequisitesEn: [
      "Previous lessons: safe test environment, integration and flaky, UI journeys and compatibility.",
      "Running example: fake product/customer data and a CI pipeline for Sanad Store.",
    ],
    objectivesAr: [
      "توليد بيانات اختبار وهمية حتمية ببذرة ومصنع بيانات قابل لإعادة.",
      "التمييز بين بيانات ثابتة ومولدة وحية ومتى يستخدم كل نوع بأمان.",
      "تقييم تكافؤ بيئة اختبار مع إنتاج في إصدارات وإعدادات وحجم دون أسرار.",
      "تصميم بوابات CI بمراحل دخان ووحدة وتكامل وتراجع وواجهة حرجة.",
      "تسريع مجموعة بتوازٍ مع عزل بيانات ومنع تقلب ترتيب وموارد.",
    ],
    objectivesEn: [
      "Generate deterministic fake test data with seed and repeatable data factory.",
      "Distinguish static, generated, and live-like data and when each is safe.",
      "Assess test environment parity with production in versions, settings, scale, without secrets.",
      "Design CI gates with smoke, unit, integration, regression, critical UI stages.",
      "Speed a suite with parallelism while isolating data and preventing order/resource flakiness.",
    ],
    explanationAr: [
      "بيانات اختبار (Test Data) وقود كل فحص: منتج بسعر معروف، عميل بحالة معروفة، قسيمة صالحة وأخرى منتهية، مخزون حدي. بيانات وهمية مولدة ببذرة ثابتة (Seed) تعيد توليد نفسها عند إعادة تشغيل، ففشل اليوم يعاد غدًا. مصنع بيانات (Factory) دالة تبني كائنًا صالحًا افتراضيًا وتسمح بتجاوز حقل واحد مقصود، فيقرأ اختبار ما يهمه فقط بدل ثلاثين حقلًا مكررًا.",
      "أنواع بيانات بحذر: ثابتة صغيرة لحدود وقواعد، مولدة متنوعة لاستكشاف وخصائص، وشبيهة بحية في حجم وشكل دون نسخ بيانات عملاء حقيقيين أبدًا. نسخ إنتاج إلى اختبار خطر خصوصية وأمان وقانون، حتى لو حذفت أسماء ظاهريًا؛ إعادة تعريف أشخاص من حقول مركبة ممكنة. ولّد شبيهًا اصطناعيًا آمنًا بدل سرقة واقعي خطير.",
      "تكافؤ بيئات (Environment Parity) يعني تشابه اختبار وإنتاج في إصدارات مكتبات وقاعدة وإعدادات وحجم بيانات مؤثر، مع اختلاف مقصود في أسرار وبيانات وخدمات خارجية تجريبية. بيئة اختبار بقاعدة قديمة أو إعداد كاش مختلف تخفي عيوب إنتاج وتولد عيوبًا وهمية. وثق فروقًا معروفة وراجعها؛ فرق غير موثق قنبلة ثقة عند إطلاق.",
      "بوابة تكامل مستمر (CI Gate) فحص آلي عند كل تغيير يمنع دمج كسر واضح: تنسيق وتحليل ثابت، وحدة سريعة، دخان، تكامل، تراجع حرج، واجهة حرجة، وتقارير تغطية وتقلب. مراحل سريعة أولًا تفشل مبكرًا رخيصًا، وبطيئة لاحقًا أو ليلية بحسب خطر. بوابة بطيئة متقلبة يتجاوزها فريق بضغط موعد فتصبح زخرفة؛ سرعة وثقة البوابة جزء من تصميمها لا أمنية.",
    ],
    explanationEn: [
      "Test data fuels every check: product with known price, customer with known state, valid and expired coupons, boundary stock. Fake data generated with a fixed seed regenerates identically on rerun, so today's failure repeats tomorrow. A data factory builds a valid default object and allows overriding one intended field, so a test reads only what matters instead of thirty repeated fields.",
      "Data types with care: small static for boundaries and rules, varied generated for exploration and properties, live-like in volume and shape without ever copying real customer data. Copying production to test is a privacy, security, and legal risk even if names appear removed; re-identifying people from combined fields is possible. Generate safe synthetic likeness instead of stealing dangerous reality.",
      "Environment parity means test and production similarity in library/database versions, settings, and influential data volume, with intentional differences in secrets, data, and test external services. A test environment with old database or different cache setting hides production defects and creates phantom ones. Document known differences and review them; an undocumented difference is a confidence bomb at release.",
      "A CI gate is an automated check on every change preventing obvious breakage merging: formatting and static analysis, fast unit, smoke, integration, critical regression, critical UI, coverage and flaky reports. Fast stages first fail early and cheap; slow later or nightly by risk. A slow flaky gate gets bypassed under deadline pressure and becomes decoration; gate speed and trust are part of its design, not a wish.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مصنع بيانات ببذرة ثابتة",
          en: "Start here: an easy example first — data factory with fixed seed",
        },
        paragraphs: {
          ar: [
            "نولد منتجات وهمية بأسماء وأسعار قابلة لإعادة: بذرة ثابتة تعني نفس تسلسل عشوائي كل تشغيل، ففشل يعاد بدقة. مصنع منتج يبني افتراضيًا صالحًا ويتجاوز سعرًا أو مخزونًا عند حاجة حالة حدية، فيبقى اختبار مقروءًا مركزًا على قصده.",
            "شرح سطرًا سطرًا: (1) import random يستورد مولد عشوائية. (2) random.seed(42) يثبت بذرة فتتكرر أرقام نفسها كل تشغيل. (3) def make_product(price=100, stock=5) مصنع بقيم افتراضية صالحة قابلة تجاوز. (4) قاموس منتج باسم مولد وسعر ومخزون. (5) طباعة منتجين: افتراضي وحدي مخزون صفر. شغّل مرتين ولاحظ تطابق أسماء؛ غيّر بذرة ولاحظ اختلافًا مقصودًا موثقًا لا مفاجأة.",
          ],
          en: [
            "We generate fake products with repeatable names and prices: a fixed seed means the same random sequence every run, so failure repeats precisely. A product factory builds a valid default and overrides price or stock when a boundary case needs, keeping the test readable and focused on intent.",
            "Line by line: (1) import random imports randomness generator. (2) random.seed(42) fixes seed so same numbers repeat every run. (3) def make_product(price=100, stock=5) is a factory with valid overridable defaults. (4) Product dictionary with generated name, price, stock. (5) Print two products: default and boundary zero stock. Run twice and notice identical names; change seed and notice documented intentional difference, not surprise.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\n\nrandom.seed(42)\n\ndef make_product(price=100, stock=5):\n    return {"name": f"product-{random.randint(1000, 9999)}", "price": price, "stock": stock}\n\nprint(make_product())\nprint(make_product(stock=0))',
          explanation: {
            ar: "بيانات وهمية حتمية ببذرة ومصنع افتراضي قابل تجاوز حدي.",
            en: "Deterministic fake data with seed and overridable default factory.",
          },
          expectedOutput:
            "{'name': 'product-2824', 'price': 100, 'stock': 5}\n{'name': 'product-1409', 'price': 100, 'stock': 0}",
        },
        table: {
          title: {
            ar: "قرار: مراحل بوابة CI وترتيبها",
            en: "Decision: CI gate stages and order",
          },
          headers: {
            ar: ["المرحلة", "زمن هدف", "تفشل متى"],
            en: ["Stage", "Target time", "Fails when"],
          },
          rows: [
            {
              cellsAr: [
                "تنسيق وتحليل ثابت",
                "ثوانٍ",
                "أسلوب أو خطأ واضح أو سر مسرب",
              ],
              cellsEn: [
                "Format and static analysis",
                "Seconds",
                "Style, obvious error, leaked secret",
              ],
            },
            {
              cellsAr: ["وحدة ودخان", "دقائق قليلة", "قاعدة كسرت أو بناء ميت"],
              cellsEn: [
                "Unit and smoke",
                "Few minutes",
                "Rule broken or build dead",
              ],
            },
            {
              cellsAr: ["تكامل وعقد وAPI", "دقائق", "تعاون أو شكل توافق كسر"],
              cellsEn: [
                "Integration, contract, API",
                "Minutes",
                "Cooperation or compatibility shape broken",
              ],
            },
            {
              cellsAr: [
                "تراجع وواجهة حرجة",
                "دقائق أطول",
                "رحلة شراء أو دفع كسرت",
              ],
              cellsEn: [
                "Regression and critical UI",
                "Longer minutes",
                "Purchase or payment journey broken",
              ],
            },
            {
              cellsAr: [
                "أداء وأمان وتوافق واسع",
                "مجدول/ليلي",
                "تدهور سرعة أو ثغرة أو جهاز كسر",
              ],
              cellsEn: [
                "Performance, security, wide compatibility",
                "Scheduled/nightly",
                "Speed regression, vulnerability, device break",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة سريعة موثوقة تحترم، بطيئة متقلبة تتجاوز",
            en: "Note: a fast trusted gate is respected; slow flaky is bypassed",
          },
          body: {
            ar: "صمم زمن بوابة وثقتها كمنتج للفريق، وراقب تقلبها كعيب أولوية.",
            en: "Design gate time and trust as a team product, and monitor its flakiness as a priority defect.",
          },
        },
      },
      {
        title: {
          ar: "تكافؤ بيئات بلا نسخ أسرار أو عملاء",
          en: "Environment parity without copying secrets or customers",
        },
        paragraphs: {
          ar: [
            "قائمة تكافؤ عملية: إصدار لغة ومكتبات وقاعدة، إعدادات كاش ومهلات وحدود معدل، حجم بيانات مؤثر في استعلامات، وخدمات خارجية بوضع تجريبي رسمي. فروق مقصودة موثقة: أسرار اختبار منخفضة صلاحية، بيانات اصطناعية، بريد يلتقط ولا يرسل لعملاء، دفع تجريبي لا مال حقيقي. كل فرق غير موثق سؤال إطلاق يجب أن يجاب قبل ثقة بنتيجة QA.",
            "بيئة تجهيز (Staging) أقرب للإنتاج لفحص أخير وإطلاق تدريجي، وبيئة QA أسرع تغييرًا وبيانات أنظف لاختبار يومي. الخلط بينهما يبطئ يوميًا أو يخاطر أخيرًا. سمِّ كل بيئة وغرضها ومالكها وقواعد بياناتها، وامنع وصول إنتاج من أدوات اختبار بصلاحيات منفصلة.",
          ],
          en: [
            "Practical parity list: language/library/database versions, cache/timeout/rate-limit settings, data volume affecting queries, external services in official test mode. Intentional documented differences: low-privilege test secrets, synthetic data, mail captured not sent to customers, test payment no real money. Every undocumented difference is a release question to answer before trusting a QA result.",
            "Staging is closer to production for final checks and gradual release; QA is faster-changing with cleaner data for daily testing. Mixing them slows daily work or risks final checks. Name each environment, purpose, owner, and data rules, and block production access from test tools with separate permissions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'parity = {\n    "db_version": ("16", "16"),\n    "cache_ttl": ("60s", "60s"),\n    "data": ("synthetic", "real customers"),\n    "payment": ("test mode", "live"),\n}\nfor item, (qa, prod) in parity.items():\n    print(item, "MATCH" if qa == prod else f"documented diff: {qa} vs {prod}")',
          explanation: {
            ar: "تكافؤ إصدارات وإعدادات مع فروق بيانات ودفع مقصودة موثقة.",
            en: "Version/setting parity with intentional documented data/payment differences.",
          },
          expectedOutput:
            "db_version MATCH\ncache_ttl MATCH\ndata documented diff: synthetic vs real customers\npayment documented diff: test mode vs live",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق فرق بيئة كقرار لا مفاجأة",
            en: "Tip: document environment difference as decision, not surprise",
          },
          body: {
            ar: "قائمة فروق QA وإنتاج تراجع عند كل إطلاق وتحديث بنية تحتية.",
            en: "QA/production difference list reviewed at every release and infrastructure update.",
          },
        },
      },
      {
        title: {
          ar: "توازٍ آمن وحجر متقلب: سرعة بلا فوضى",
          en: "Safe parallelism and flaky quarantine: speed without chaos",
        },
        paragraphs: {
          ar: [
            "تشغيل اختبارات متوازيًا على عمال متعددين يختصر زمن مجموعة من ساعة إلى دقائق، بشرط عزل بيانات وحسابات وملفات ومنافذ لكل عامل. توازٍ ببيانات مشتركة يولد تقلب سباق وترتيب. قسّم مجموعة بحسب زمن تاريخي لا عدد فقط، واجعل كل اختبار مستقلًا قابلًا لأي ترتيب قبل توازيه؛ التوازي يكشف عزلًا مكسورًا ولا يصلحه.",
            "حجر متقلب خارج بوابة دمج ببلاغ ومالك ومهلة ونسبة تقلب معلنة، وتشغيل محجور دوريًا لجمع أدلة لا لإخفائه. إن تجاوزت نسبة تقلب حدًا متفقًا، توقف ميزات وعالج بوابة كمنتج مكسور. إشارة CI حمراء موثوقة أصل سرعة فريق، لا عائق بيروقراطي.",
          ],
          en: [
            "Running tests in parallel across workers cuts suite time from an hour to minutes, provided data, accounts, files, and ports are isolated per worker. Parallelism with shared data breeds race and order flakiness. Split suite by historical duration, not count only, and make each test independent in any order before parallelizing; parallelism reveals broken isolation, it does not fix it.",
            "Quarantine flaky outside merge gate with ticket, owner, deadline, published flaky rate, and periodic quarantined runs collecting evidence, not hiding it. If flaky rate exceeds an agreed limit, pause features and treat the gate as a broken product. A trusted red CI signal is a team speed asset, not a bureaucratic obstacle.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# توازٍ بأربعة عمال مع عزل بيانات لكل عامل\npytest -n 4 --dist loadfile\n# تقرير تقلب وبوابة لا تعيد حتى الأخضر بصمت\npytest --reruns 0 -q",
          explanation: {
            ar: "توازٍ مقسم ملفات وبلا إعادة صامتة تخفي تقلبًا.",
            en: "File-distributed parallelism with no silent reruns hiding flakiness.",
          },
          expectedOutput:
            "4 workers, isolated data per worker, flaky reported not hidden",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توازٍ ببيانات مشتركة مصنع تقلب",
            en: "Warning: parallelism with shared data is a flaky factory",
          },
          body: {
            ar: "اعزل حسابًا وبيانات وملفات لكل عامل قبل تسريع مجموعة، وإلا اشتريت سرعة بثقة.",
            en: "Isolate account, data, and files per worker before speeding a suite, or you bought speed with trust.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بيانات إنتاج إلى اختبار",
          en: "Mistake: copying production data to test",
        },
        body: {
          ar: "خطر خصوصية وأمان وقانون. بيانات اصطناعية شبيهة شكلًا وحجمًا بلا أشخاص حقيقيين.",
          en: "Privacy, security, legal risk. Synthetic data similar in shape/volume, no real people.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيئة اختبار مختلفة صامتًا عن إنتاج",
          en: "Mistake: test environment silently unlike production",
        },
        body: {
          ar: "إصدارات وإعدادات وحجم فروق موثقة ومراجعة، وإلا ثقة QA وهمية.",
          en: "Version, setting, volume differences documented and reviewed, or QA confidence is illusory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بوابة CI بطيئة متقلبة تتجاوز بضغط",
          en: "Mistake: slow flaky CI gate bypassed under pressure",
        },
        body: {
          ar: "مراحل سريعة أولًا وتوازٍ معزول وحجر متقلب بمهلة يحفظ احترام بوابة.",
          en: "Fast stages first, isolated parallelism, deadline quarantine preserve gate respect.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنع عميل وقسيمة",
          en: "Exercise: customer and coupon factory",
        },
        prompt: {
          ar: "اكتب مصنعي بيانات عميل وقسيمة بقيم افتراضية صالحة وتجاوزات حدية، وبذرة ثابتة، واختبارين يستخدمانهما بلا بيانات حقيقية.",
          en: "Write customer and coupon data factories with valid defaults and boundary overrides, fixed seed, and two tests using them with no real data.",
        },
        requirements: {
          ar: [
            "افتراضي صالح وتجاوز واحد مقصود لكل حالة.",
            "إعادة تشغيل تعطي بيانات نفسها ببذرة.",
          ],
          en: [
            "Valid default and one intentional override per case.",
            "Rerun gives same data by seed.",
          ],
        },
        hint: {
          ar: "اختبار يقرأ ما يهمه فقط من مصنع افتراضي.",
          en: "A test reads only what matters from a default factory.",
        },
        solution: {
          language: "python",
          code: "import random; random.seed(7)\ndef make_customer(**over):\n    data = {'email': f\"user{random.randint(100,999)}@test.example\", 'gold': False}\n    data.update(over); return data\ndef make_coupon(**over):\n    data = {'code': 'SAVE10', 'rate': 10, 'expired': False}\n    data.update(over); return data\nassert make_coupon(expired=True)['expired'] is True",
          explanation: {
            ar: "مصانع وهمية حتمية افتراضية صالحة وتجاوز حدي واضح.",
            en: "Deterministic fake factories, valid defaults, clear boundary override.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بوابة CI لمتجر سند",
          en: "Exercise: CI gate for Sanad Store",
        },
        prompt: {
          ar: "صمم بوابة CI بمراحل مرتبة زمنًا وهدف كل مرحلة وسياسة متقلب وتوازٍ، وحدد ما يعمل عند دمج وما يعمل ليليًا.",
          en: "Design a CI gate with time-ordered stages, each stage's goal, flaky and parallelism policy, and what runs on merge vs nightly.",
        },
        requirements: {
          ar: [
            "سريع أولًا يفشل مبكرًا رخيصًا.",
            "حجر متقلب بمالك ومهلة ونسبة معلنة.",
          ],
          en: [
            "Fast first, failing early and cheap.",
            "Flaky quarantine with owner, deadline, published rate.",
          ],
        },
        hint: {
          ar: "بوابة يحترمها فريق سريعة موثوقة واضحة فشل.",
          en: "A gate a team respects is fast, trusted, clear in failure.",
        },
        solution: {
          language: "text",
          code: "Merge: format/static -> unit+smoke -> API/integration -> critical UI.\nNightly: wide compatibility, performance, security scans.\nParallel: isolated data per worker. Flaky: quarantine ticket,\nowner, 3-day fix deadline, rate published weekly.",
          explanation: {
            ar: "بوابة مراحل سريعة أولًا وثقة محمية بسياسة متقلب.",
            en: "Gate with fast stages first and trust protected by flaky policy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيانات وهمية حتمية ببذرة ومصنع افتراضي قابل تجاوز حدي.",
      "لا نسخ عملاء إنتاج أبدًا؛ اصطناعي شبيه شكلًا وحجمًا بأمان.",
      "تكافؤ بيئات إصدارات وإعدادات مع فروق أسرار وبيانات موثقة.",
      "بوابة CI مراحل سريعة أولًا تفشل مبكرًا وتحترم بثقة وسرعة.",
      "توازٍ معزول بيانات وحجر متقلب بمهلة سرعة بلا فوضى.",
    ],
    takeawaysEn: [
      "Deterministic fake data with seed and overridable default factory.",
      "Never copy production customers; synthetic similar in shape/volume safely.",
      "Environment parity in versions/settings with documented secret/data differences.",
      "CI gate fast stages first, failing early, respected for trust and speed.",
      "Data-isolated parallelism and deadline flaky quarantine: speed without chaos.",
    ],
    glossary: [
      {
        term: "مصنع بيانات (Data Factory)",
        definition: {
          ar: "دالة تبني كائن اختبار صالحًا افتراضيًا قابل تجاوز حقل مقصود.",
          en: "Function building a valid default test object with intentional field override.",
        },
      },
      {
        term: "البذرة (Seed)",
        definition: {
          ar: "قيمة تثبت تسلسل عشوائية فتعيد بيانات نفسها عند إعادة.",
          en: "Value fixing random sequence so data repeats on rerun.",
        },
      },
      {
        term: "تكافؤ بيئات (Environment Parity)",
        definition: {
          ar: "تشابه اختبار وإنتاج إصدارات وإعدادات مع فروق موثقة مقصودة.",
          en: "Test/production similarity in versions/settings with intentional documented differences.",
        },
      },
      {
        term: "بوابة CI (CI Gate)",
        definition: {
          ar: "فحص آلي عند تغيير يمنع دمج كسر واضح بمراحل سريعة أولًا.",
          en: "Automated check on change preventing obvious breakage merge, fast stages first.",
        },
      },
      {
        term: "التوازي (Parallel Execution)",
        definition: {
          ar: "تشغيل اختبارات على عمال متعددين بعزل بيانات لتسريع مجموعة.",
          en: "Running tests across workers with data isolation to speed a suite.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import random\n\nrandom.seed(42)\n\ndef make_product(price=100, stock=5):\n    return {"name": f"product-{random.randint(1000, 9999)}", "price": price, "stock": stock}\n\nprint(make_product())\nprint(make_product(stock=0))',
    quiz: [
      {
        questionAr: "فريق نسخ قاعدة عملاء إنتاج إلى QA لتشابه واقعي. الحكم؟",
        questionEn:
          "Team copied production customer database to QA for realism. Verdict?",
        optionsAr: [
          "ممتاز لأنه واقعي",
          "مرفوض: خطر خصوصية وأمان؛ اصطناعي شبيه بلا أشخاص حقيقيين",
          "مقبول إن حذفت أسماء فقط",
          "مطلوب لاختبار وحدة",
        ],
        optionsEn: [
          "Excellent because realistic",
          "Rejected: privacy/security risk; synthetic likeness, no real people",
          "Acceptable if names only removed",
          "Required for unit testing",
        ],
        answer: 1,
        explanationAr:
          "إعادة تعريف أشخاص وحقوق بيانات تجعل نسخ إنتاج خطرًا لا اختصارًا.",
        explanationEn:
          "Re-identification and data rights make production copying a risk, not shortcut.",
      },
      {
        questionAr:
          "QA بقاعدة قديمة وإعداد كاش مختلف صامتًا ونتائج خضراء. الثقة؟",
        questionEn:
          "QA with old database and silently different cache setting, green results. Confidence?",
        optionsAr: [
          "كاملة لأن الأخضر أخضر",
          "أعلى من إنتاج",
          "وهمية جزئيًا؛ فروق بيئة توثق وتراجع قبل إطلاق",
          "لا علاقة لبيئة بنتيجة",
        ],
        optionsEn: [
          "Complete because green is green",
          "Higher than production",
          "Partly illusory; environment differences documented and reviewed before release",
          "Environment unrelated to result",
        ],
        answer: 2,
        explanationAr: "تكافؤ بيئات شرط انتقال نتيجة اختبار إلى حقيقة إنتاج.",
        explanationEn:
          "Environment parity conditions transferring test results to production truth.",
      },
      {
        questionAr: "بوابة CI تستغرق ساعتين وتتقلب فيتجاوزها فريق. إصلاح أول؟",
        questionEn:
          "CI gate takes two hours and flakes, team bypasses it. First fix?",
        optionsAr: [
          "بوابات أكثر أبطأ",
          "إعادة حتى الأخضر صامتًا",
          "حذف كل اختبار",
          "مراحل سريعة أولًا وتوازٍ معزول وحجر متقلب بمهلة",
        ],
        optionsEn: [
          "More slower gates",
          "Silent rerun until green",
          "Delete all testing",
          "Fast stages first, isolated parallelism, deadline flaky quarantine",
        ],
        answer: 3,
        explanationAr: "سرعة وثقة بوابة تصميم يحفظ احترامها تحت ضغط.",
        explanationEn:
          "Gate speed and trust design preserves respect under pressure.",
      },
      {
        questionAr: "توازٍ بأربعة عمال وبيانات حساب مشتركة فازداد تقلب. السبب؟",
        questionEn:
          "Parallelism with four workers and shared account data increased flakiness. Cause?",
        optionsAr: [
          "عزل بيانات مكسور وسباقات ترتيب بين عمال",
          "عمال كثيرون دائمًا خطأ",
          "بذرة ثابتة",
          "مصنع بيانات",
        ],
        optionsEn: [
          "Broken data isolation and order races between workers",
          "Many workers always wrong",
          "Fixed seed",
          "Data factory",
        ],
        answer: 0,
        explanationAr:
          "التوازي يكشف عزلًا مكسورًا؛ بيانات لكل عامل شرط سرعة آمنة.",
        explanationEn:
          "Parallelism reveals broken isolation; per-worker data conditions safe speed.",
      },
    ],
  },
];
