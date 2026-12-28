import type { CourseLesson } from "@/data/course-types";

export const testAutomationUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "playwright-setup-locators-auto-wait",
    titleAr:
      "Playwright من الصفر: الإعداد والمحددات (Locators) والانتظار التلقائي (Auto-Wait)",
    titleEn: "Playwright from zero: setup, locators, and auto-wait",
    summaryAr:
      "قمة الهرم بمتصفح حقيقي: تثبيت Playwright ومتصفحاته، محددات بأولوية الدور والتسمية، انتظار تلقائي وادعاءات ويب تنتظر بذكاء، وتتبّع (Trace) عند الفشل، على رحلة شراء متجر سند الأولى.",
    summaryEn:
      "The pyramid's top with a real browser: installing Playwright and its browsers, locators prioritized by role and label, auto-waiting and web assertions that wait smartly, and traces on failure, on the Sanad store's first purchase journey.",
    duration: "95 دقيقة",
    source: "https://playwright.dev/docs/intro",
    prerequisitesAr: [
      "وحدة وتكامل ومكونات من الوحدة الأولى.",
      "HTML ونماذج وروابط أساسية.",
    ],
    prerequisitesEn: [
      "Unit, integration, and components from unit one.",
      "Basic HTML, forms, and links.",
    ],
    objectivesAr: [
      "تثبيت Playwright ومتصفحاته وتهيئة مشروع اختبار.",
      "اختيار محددات (Locators) بالدور والتسمية والنص قبل CSS.",
      "استخدام ادعاءات ويب (Web Assertions) تنتظر تلقائيًا.",
      "تجنب النوم الثابت وفهم الانتظار التلقائي (Auto-Wait).",
      "قراءة تقرير وتتبّع فشل (Trace) لتشخيص سريع.",
    ],
    objectivesEn: [
      "Install Playwright and its browsers; configure a test project.",
      "Choose locators by role, label, and text before CSS.",
      "Use web assertions that auto-wait.",
      "Avoid fixed sleep and understand auto-wait.",
      "Read a report and failure trace for fast diagnosis.",
    ],
    explanationAr: [
      "‏Playwright‏ إطار اختبار نهاية-لنهاية (End-to-End) من Microsoft يقود Chromium وFirefox وWebKit بواجهة واحدة، بسياقات متصفح معزولة (Browser Contexts) سريعة كأنها ملفات تعريف نظيفة لكل اختبار. هو أداتنا لقمة الهرم: رحلات حرجة قليلة بمتصفح حقيقي.",
      "المحدد (Locator) وصف لعنصر لا العنصر نفسه: يُعاد تقييمه عند كل استخدام، فيصمد أمام إعادة تصيير الواجهة. أولويته كأولوية Testing Library: الدور والاسم، التسمية، النص، ثم معرّف الاختبار، وأخيرًا CSS أو XPath الهشّان.",
      "الانتظار التلقائي (Auto-Wait) قلب موثوقية Playwright: قبل النقر ينتظر العنصر ظاهرًا ومستقرًا وقابلًا لتلقي الحدث، وادعاءات الويب مثل toBeVisible تعيد المحاولة حتى مهلة. النوم الثابت waitForTimeout بطيء وهش ومحظور عمليًا إلا تشخيصًا مؤقتًا.",
      "عند الفشل يلتقط Playwright لقطة وفيديو وتتبّعًا (Trace) يعيد تشغيل كل خطوة بشبكتها وDOM. التشخيص من التتبّع دقائق، ومن تخمين السجلات ساعات؛ فعّله عند إعادة المحاولة الأولى على الأقل.",
    ],
    explanationEn: [
      "Playwright is Microsoft's end-to-end framework driving Chromium, Firefox, and WebKit through one API, with isolated browser contexts fast as clean profiles per test. It is our tool for the pyramid's top: few critical journeys in a real browser.",
      "A locator describes an element, not the element itself: it re-evaluates on each use, surviving UI re-renders. Its priority mirrors Testing Library: role and name, label, text, then test id, and lastly brittle CSS or XPath.",
      "Auto-wait is Playwright's reliability core: before clicking it waits for the element visible, stable, and able to receive the event; web assertions like toBeVisible retry until timeout. Fixed sleep via waitForTimeout is slow and brittle, practically banned except temporary diagnosis.",
      "On failure Playwright captures screenshot, video, and a trace replaying every step with its network and DOM. Diagnosis from a trace takes minutes, from log guessing hours; enable it at least on first retry.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أول رحلة متصفح: افتح متجر سند، أضف منتجًا، وتحقق من عدد السلة.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Playwright Test. (2) سطر فارغ. (3) اختبار يستقبل page: صفحة متصفح معزولة جاهزة لكل اختبار. (4) ننتقل لصفحة المنتجات بمسار نسبي من عنوان الأساس في التهيئة. (5) نعثر على زر بدوره واسمه الميسّر وننقره؛ الانتظار التلقائي يضمن جاهزيته. (6) ادعاء ويب ينتظر ظهور نص عدد السلة ويعيد المحاولة حتى مهلة. (7) إغلاق الاختبار؛ السياق المعزول يُغلق تلقائيًا.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "First browser journey: open the Sanad store, add a product, verify the cart count.",
            "Line by line: (1) Import test and expect from Playwright Test. (2) A blank line. (3) A test receiving page: an isolated browser page ready per test. (4) Navigate to products by a relative path from the configured base URL. (5) Find a button by role and accessible name and click; auto-wait ensures readiness. (6) A web assertion awaiting the cart-count text, retrying until timeout. (7) Close the test; the isolated context closes automatically.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "@playwright/test";\n\ntest("visitor adds a product to the cart", async ({ page }) => {\n  await page.goto("/products");\n  await page.getByRole("button", { name: "أضف كتاب TypeScript إلى السلة" }).click();\n  await expect(page.getByText("في السلة: 1")).toBeVisible();\n});',
          explanation: {
            ar: "رحلة متصفح كاملة بمحدد دور وانتظار تلقائي.",
            en: "Complete browser journey with role locator and auto-wait.",
          },
          expectedOutput:
            "✓ visitor adds a product to the cart (1.2s) — 1 passed",
        },
      },
      {
        title: {
          ar: "الإعداد والتهيئة: عنوان أساس وتتبّع وإعادة محاولة",
          en: "Setup and config: base URL, trace, and retries",
        },
        paragraphs: {
          ar: [
            "‏npm init playwright@latest‏ يثبّت الحزمة والمتصفحات ويولّد تهيئة واختبارات مثال. في التهيئة: baseURL لبيئة الاختبار، وtrace عند إعادة المحاولة الأولى، ولقطة عند الفشل، ومهلة اختبار معقولة لا دقائق مفتوحة.",
            "شغّل بواجهة مرئية أثناء التطوير ‎--headed‎ أو وضع واجهة ‎--ui‎ لترى الخطوات، وبلا رأس (Headless) في خط الأنابيب للسرعة. بيئة الاختبار بياناتها مصنوعة دائمًا.",
          ],
          en: [
            "npm init playwright@latest installs the package and browsers and generates config and example tests. In config: baseURL for the test environment, trace on first retry, screenshot on failure, and a sane test timeout, not open minutes.",
            "Run headed or --ui mode while developing to watch steps, headless in the pipeline for speed. The test environment always holds fabricated data.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npm init playwright@latest\nnpx playwright test --ui        # تطوير مرئي تفاعلي\nnpx playwright test             # بلا رأس كما في خط الأنابيب\nnpx playwright show-report      # تقرير HTML بعد التشغيل",
          explanation: {
            ar: "تثبيت وتشغيل مرئي وبلا رأس وتقرير.",
            en: "Install, visual and headless runs, and report.",
          },
          expectedOutput: "Running 1 test — 1 passed (1.2s)",
        },
        table: {
          title: {
            ar: "قرار: أي محدد لهذا العنصر؟",
            en: "Decision: which locator for this element?",
          },
          headers: {
            ar: ["العنصر", "المحدد", "لماذا"],
            en: ["Element", "Locator", "Why"],
          },
          rows: [
            {
              cellsAr: ["زر أو رابط", "getByRole مع الاسم", "معنى ميسّر مستقر"],
              cellsEn: [
                "Button or link",
                "getByRole with name",
                "Stable accessible meaning",
              ],
            },
            {
              cellsAr: ["حقل نموذج", "getByLabel", "تسمية مرتبطة بالحقل"],
              cellsEn: [
                "Form field",
                "getByLabel",
                "Label associated with field",
              ],
            },
            {
              cellsAr: ["رسالة ظاهرة", "getByText", "نص يراه المستخدم"],
              cellsEn: ["Visible message", "getByText", "Text the user sees"],
            },
            {
              cellsAr: ["رسم معقد بلا معنى", "getByTestId", "ملاذ أخير صريح"],
              cellsEn: [
                "Complex chart, no meaning",
                "getByTestId",
                "Explicit last resort",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "المحددات بأولوية إمكانية الوصول",
          en: "Locators prioritized by accessibility",
        },
        paragraphs: {
          ar: [
            "‏getByRole‏ للزر والرابط والعنوان، و‏getByLabel‏ لحقول النماذج، و‏getByText‏ للنص الظاهر، و‏getByTestId‏ أخيرًا لعناصر بلا معنى ميسّر كرسوم معقدة. محدد CSS بكلاس يربط الاختبار بالتنسيق فينكسر عند إعادة تصميم بريئة.",
            "المحدد الصارم (Strict Mode) يرمي إن طابق أكثر من عنصر؛ هذا صديقك: غموض اليوم عطل غدًا. ضيّق بالاسم أو بسلسلة داخل حاوية بدل ‎.first()‎ الأعمى.",
          ],
          en: [
            "getByRole for buttons, links, headings; getByLabel for form fields; getByText for visible text; getByTestId lastly for elements without accessible meaning like complex charts. A CSS class locator couples the test to styling and breaks on innocent redesign.",
            "Strict mode throws when a locator matches more than one element; this is your friend: today's ambiguity is tomorrow's defect. Narrow by name or chaining inside a container instead of blind .first().",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'await page.getByRole("link", { name: "السلة" }).click();\nawait page.getByLabel("البريد الإلكتروني").fill("sara@example.com");\nawait expect(page.getByRole("heading", { name: "إتمام الشراء" })).toBeVisible();\n// تضييق داخل بطاقة منتج محددة\nconst card = page.getByRole("article").filter({ hasText: "كتاب TypeScript" });\nawait card.getByRole("button", { name: "أضف إلى السلة" }).click();',
          explanation: {
            ar: "دور وتسمية وعنوان وتضييق داخل حاوية.",
            en: "Role, label, heading, and narrowing inside a container.",
          },
          expectedOutput: "محددات صارمة وحيدة بلا غموض",
        },
      },
      {
        title: {
          ar: "تشخيص الفشل بالتتبّع لا بالتخمين",
          en: "Diagnosing failure with traces, not guessing",
        },
        paragraphs: {
          ar: [
            "تتبّع الفشل يعرض كل خطوة بلقطتها وDOM وطلبات الشبكة وسجلات وحدة التحكم، فترى أن الزر كان مغطى بنافذة كوبون أو أن API أعاد 500. افتحه بـshow-trace وسر عبر الخطوات زمنيًا.",
            "أعد إنتاج الفشل محليًا بالبذرة والبيانات نفسها قبل تغيير الاختبار؛ فشل لا يُعاد إنتاجه لا يُصلح، بل يُخفى بإعادة محاولة.",
          ],
          en: [
            "A failure trace shows every step with screenshot, DOM, network requests, and console logs, revealing the button was covered by a coupon modal or the API returned 500. Open it with show-trace and walk steps in time.",
            "Reproduce the failure locally with the same seed and data before changing the test; a failure not reproduced is not fixed, only hidden by retry.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx playwright test checkout.spec.ts --trace on\nnpx playwright show-trace test-results/checkout/trace.zip\n# خطوات ولقطات وشبكة وDOM في واجهة واحدة",
          explanation: {
            ar: "تتبّع كامل لتشخيص فشل رحلة شراء.",
            en: "Full trace diagnosing a checkout journey failure.",
          },
          expectedOutput: "سبب ظاهر: نافذة كوبون غطت زر الدفع",
        },
      },
      {
        title: {
          ar: "حدود قمة الهرم: رحلات قليلة حرجة",
          en: "Pyramid-top limits: few critical journeys",
        },
        paragraphs: {
          ar: [
            "كل رحلة متصفح ثوانٍ وصيانة؛ عشر رحلات حرجة تغطي شراء وتسجيل دخول ودفع وبحث، وبقية الحالات في طبقات أسرع. رحلة تفحص خمسين قاعدة خصم مكانها وحدة، لا متصفح يعيد تحميل صفحة خمسين مرة.",
            "اجعل كل رحلة مستقلة ببياناتها وحسابها؛ رحلة تعتمد على سابقة تفسد التوازي وتخفي سبب الفشل.",
          ],
          en: [
            "Each browser journey costs seconds and maintenance; ten critical journeys cover purchase, login, payment, and search, the rest in faster layers. A journey checking fifty discount rules belongs in unit tests, not a browser reloading fifty times.",
            "Make each journey independent in data and account; a journey depending on a predecessor ruins parallelism and hides failure causes.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "رحلات قمة الهرم لمتجر سند (10):\nشراء ضيف، شراء مسجل، دفع مرفوض ثم ناجح، بحث وتصفية،\nتسجيل دخول، استعادة كلمة مرور، كوبون، تتبع طلب،\nإرجاع منتج، تحديث عنوان شحن",
          explanation: {
            ar: "عشر رحلات حرجة فقط في المتصفح الحقيقي.",
            en: "Only ten critical journeys in the real browser.",
          },
          expectedOutput: "قمة ضيقة سريعة نسبيًا وموثوقة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: waitForTimeout رائحة هشاشة",
            en: "Warning: waitForTimeout smells of brittleness",
          },
          body: {
            ar: "نوم ثابت يعني أنك لا تعرف ما تنتظره. انتظر عنصرًا أو استجابة أو شرطًا محددًا بدل زمن أعمى.",
            en: "Fixed sleep means you do not know what you await. Wait for a specific element, response, or condition instead of blind time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محددات CSS بكلاسات",
          en: "Mistake: CSS class locators",
        },
        body: {
          ar: "إعادة تصميم بريئة تكسر رحلات بلا أثر مستخدم؛ الدور والاسم أولًا.",
          en: "Innocent redesign breaks journeys with no user impact; role and name first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوم ثابت بعد كل خطوة",
          en: "Mistake: fixed sleep after every step",
        },
        body: {
          ar: "بطء وهشاشة معًا؛ الانتظار التلقائي وادعاءات الويب يكفيان.",
          en: "Slow and brittle together; auto-wait and web assertions suffice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ‎.first()‎ لإخفاء غموض",
          en: "Mistake: .first() hiding ambiguity",
        },
        body: {
          ar: "عنصر أول اليوم قد يكون غيره غدًا؛ ضيّق بالاسم أو الحاوية.",
          en: "Today's first element may be another tomorrow; narrow by name or container.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رحلة بحث",
          en: "Exercise: search journey",
        },
        prompt: {
          ar: "اكتب رحلة: ابحث عن «TypeScript» وتحقق من ظهور منتج مطابق وعنوان نتائج.",
          en: "Write a journey: search for 'TypeScript' and verify a matching product and results heading appear.",
        },
        requirements: {
          ar: ["حقل بحث بتسميته.", "ادعاء ويب منتظر لا نوم."],
          en: [
            "Search field by its label.",
            "Awaiting web assertion, no sleep.",
          ],
        },
        hint: {
          ar: "‏fill‏ ثم نقر زر بحث بدوره.",
          en: "fill, then click the search button by role.",
        },
        solution: {
          language: "typescript",
          code: 'await page.goto("/");\nawait page.getByLabel("بحث في المتجر").fill("TypeScript");\nawait page.getByRole("button", { name: "بحث" }).click();\nawait expect(page.getByRole("heading", { name: "نتائج البحث" })).toBeVisible();\nawait expect(page.getByText("كتاب TypeScript")).toBeVisible();',
          explanation: {
            ar: "بحث كامل بمحددات ميسّرة وانتظار تلقائي.",
            en: "Complete search with accessible locators and auto-wait.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح محدد هش",
          en: "Exercise: fix a brittle locator",
        },
        prompt: {
          ar: "حوّل ‎page.locator('.btn.btn-primary.mt-4').click()‎ لمحدد دور واسم، واشرح مكسب الصمود.",
          en: "Convert page.locator('.btn.btn-primary.mt-4').click() to a role-and-name locator and explain the resilience gain.",
        },
        requirements: {
          ar: ["دور زر واسم ميسّر.", "لا كلاسات تنسيق."],
          en: ["Button role and accessible name.", "No styling classes."],
        },
        hint: {
          ar: "الاسم ما ينطقه قارئ الشاشة على الزر.",
          en: "The name is what a screen reader speaks on the button.",
        },
        solution: {
          language: "typescript",
          code: 'await page.getByRole("button", { name: "إتمام الشراء" }).click();\n// يصمد أمام تغيير كلاسات وألوان وترتيب DOM',
          explanation: {
            ar: "معنى مستقر بدل تنسيق متغير.",
            en: "Stable meaning instead of changing styling.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Playwright متصفحات حقيقية بسياقات معزولة لكل اختبار.",
      "المحدد وصف يُعاد تقييمه، وأولويته الدور والاسم.",
      "الانتظار التلقائي وادعاءات الويب بدل النوم الثابت.",
      "التتبّع يشخّص الفشل بدقائق لا تخمين ساعات.",
    ],
    takeawaysEn: [
      "Playwright drives real browsers with isolated contexts per test.",
      "A locator is a re-evaluated description; role and name first.",
      "Auto-wait and web assertions instead of fixed sleep.",
      "Traces diagnose failure in minutes, not guessing hours.",
    ],
    glossary: [
      {
        term: "Locator",
        termAr: "المحدد",
        definition: {
          ar: "وصف عنصر يُعاد تقييمه عند كل استخدام فيصمد أمام إعادة التصيير.",
          en: "An element description re-evaluated on each use, surviving re-renders.",
        },
      },
      {
        term: "Auto-Wait",
        termAr: "الانتظار التلقائي",
        definition: {
          ar: "انتظار جاهزية العنصر قبل الفعل وادعاءات تعيد المحاولة.",
          en: "Waiting for element readiness before acting; assertions retry.",
        },
      },
      {
        term: "Browser Context",
        termAr: "سياق المتصفح",
        definition: {
          ar: "ملف تعريف معزول بملفات تعريف ارتباط وتخزين مستقل لكل اختبار.",
          en: "An isolated profile with independent cookies and storage per test.",
        },
      },
      {
        term: "Trace",
        termAr: "التتبّع",
        definition: {
          ar: "تسجيل خطوات الاختبار بلقطات وشبكة وDOM لإعادة التشخيص.",
          en: "Recording of test steps with screenshots, network, and DOM for diagnosis replay.",
        },
      },
    ],
    code: "npm init playwright@latest\nnpx playwright test --ui        # تطوير مرئي تفاعلي\nnpx playwright test             # بلا رأس كما في خط الأنابيب\nnpx playwright show-report      # تقرير HTML بعد التشغيل",
    quiz: [
      {
        questionAr: "زر يظهر بعد جلب بيانات بثانية. أفضل تعامل في Playwright؟",
        questionEn:
          "A button appears one second after data fetch. Best Playwright handling?",
        optionsAr: [
          "waitForTimeout(2000) قبل النقر دائمًا",
          "زد مهلة الاختبار لدقيقة",
          "انقر بإحداثيات ثابتة على الشاشة",
          "انقر بمحدد دور؛ الانتظار التلقائي ينتظر جاهزيته",
        ],
        optionsEn: [
          "waitForTimeout(2000) before every click",
          "Raise test timeout to a minute",
          "Click fixed screen coordinates",
          "Click by role locator; auto-wait awaits its readiness",
        ],
        answer: 3,
        explanationAr: "الانتظار التلقائي مصمم لهذا بالضبط.",
        explanationEn: "Auto-wait is designed exactly for this.",
      },
      {
        questionAr: "محدد يطابق ثلاثة أزرار «أضف». التصرف الصحيح؟",
        questionEn: "A locator matches three 'Add' buttons. Correct action?",
        optionsAr: [
          "ضيّق بالاسم الكامل أو داخل بطاقة المنتج المقصود",
          "‎.first()‎ وافترض أنه المقصود",
          "عطّل الوضع الصارم عالميًا",
          "انقر الثلاثة تباعًا",
        ],
        optionsEn: [
          "Narrow by full name or inside the intended product card",
          ".first() and assume it is intended",
          "Disable strict mode globally",
          "Click all three in sequence",
        ],
        answer: 0,
        explanationAr: "الغموض اليوم عطل غدًا؛ الصرامة صديقك.",
        explanationEn:
          "Today's ambiguity is tomorrow's defect; strictness is your friend.",
      },
      {
        questionAr: "رحلة تفحص خمسين قاعدة خصم بإعادة تحميل صفحة. النقد؟",
        questionEn:
          "A journey checks fifty discount rules reloading a page. Critique?",
        optionsAr: [
          "زدها لمئة قاعدة لتغطية أعلى",
          "مكانها اختبار وحدة؛ المتصفح للرحلات الحرجة القليلة",
          "شغّلها على متصفحات أكثر فقط",
          "أضف نومًا بين القواعد لاستقرارها",
        ],
        optionsEn: [
          "Expand to a hundred rules for higher coverage",
          "It belongs in unit tests; the browser is for few critical journeys",
          "Just run it on more browsers",
          "Add sleep between rules for stability",
        ],
        answer: 1,
        explanationAr: "قلب الهرم بطء وهشاشة بلا قيمة إضافية.",
        explanationEn:
          "Inverting the pyramid is slowness and brittleness without added value.",
      },
      {
        questionAr: "فشل رحلة في CI دون سبب واضح من السجل. أول أداة؟",
        questionEn:
          "A journey fails in CI with no clear cause in logs. First tool?",
        optionsAr: [
          "إعادة تشغيل حتى تنجح ونسيانها",
          "حذف الاختبار فورًا",
          "تتبّع الفشل: خطوات ولقطات وشبكة وDOM",
          "زيادة إعادة المحاولة لعشر مرات",
        ],
        optionsEn: [
          "Rerun until green and forget it",
          "Delete the test immediately",
          "The failure trace: steps, screenshots, network, and DOM",
          "Raise retries to ten",
        ],
        answer: 2,
        explanationAr: "التتبّع يعيد المشهد كاملًا للتشخيص.",
        explanationEn: "The trace replays the whole scene for diagnosis.",
      },
    ],
  },
  {
    slug: "playwright-actions-forms-dialogs-files",
    titleAr: "أفعال Playwright: نماذج وحاورات (Dialogs) وملفات ونوافذ متعددة",
    titleEn: "Playwright actions: forms, dialogs, files, and multiple pages",
    summaryAr:
      "تفاعلات واقعية كاملة: ملء نماذج واختيار قوائم وتأشير مربعات، قبول حاورات تأكيد، رفع ملفات وتنزيلها والتحقق منها، وتبويبات ونوافذ منبثقة، على إتمام شراء وحذف حساب متجر سند.",
    summaryEn:
      "Complete realistic interactions: filling forms, selecting options, checking boxes, accepting confirmation dialogs, uploading and downloading files with verification, and tabs and popups, on Sanad store checkout and account deletion.",
    duration: "90 دقيقة",
    source: "https://playwright.dev/docs/input",
    prerequisitesAr: [
      "Playwright ومحددات وانتظار تلقائي من الدرس السابق.",
      "نماذج HTML: حقول وقوائم ومربعات تأشير.",
    ],
    prerequisitesEn: [
      "Playwright, locators, and auto-wait from the previous lesson.",
      "HTML forms: fields, selects, and checkboxes.",
    ],
    objectivesAr: [
      "ملء حقول واختيار قائمة وتأشير مربع بأفعال مخصصة.",
      "معالجة حاورات (Dialogs) تأكيد وتنبيه قبل حدوثها بمعالج.",
      "رفع ملف بـsetInputFiles والتحقق من قبوله.",
      "التقاط تنزيل (Download) والتحقق من اسمه ومحتواه.",
      "التعامل مع تبويب جديد يفتحه رابط دون فقدان الصفحة الأصلية.",
    ],
    objectivesEn: [
      "Fill fields, select options, and check boxes with dedicated actions.",
      "Handle confirmation and alert dialogs with a handler registered beforehand.",
      "Upload a file with setInputFiles and verify acceptance.",
      "Capture a download and verify its name and content.",
      "Handle a new tab opened by a link without losing the original page.",
    ],
    explanationAr: [
      "أفعال Playwright مخصصة لمعنى العنصر: fill لحقل نصي يمسح ويكتب، وselectOption لقائمة، وcheck لمربع تأشير يضمن الحالة لا ينقر عمياء قد يلغي تأشيرًا قائمًا. الفعل الدلالي أأمن من نقر وإحداثيات.",
      "الحاورات الأصلية (Native Dialogs) كتأكيد حذف حساب تظهر خارج DOM؛ تسجّل معالج page.on('dialog') قبل الفعل المسبب، فيقبل أو يرفض ويقرأ رسالتها. معالج بعد النقر فوات أوان: الحوار يجمّد الصفحة منتظرًا.",
      "رفع الملفات بـsetInputFiles على حقل ملف مخفي غالبًا، بمسار ملف اختبار صغير أو محتوى ذاكرة. التنزيل يُلتقط بانتظار حدث download بالتوازي مع النقر، ثم يُحفظ ويُفحص اسمه ومحتواه لا مجرد حدوثه.",
      "رابط يفتح تبويبًا جديدًا: انتظر حدث page من السياق بالتوازي مع النقر، فتحصل على صفحة جديدة مستقلة وتكمل فيها وتبقى الأصلية. الانتظار بعد النقر سباق قد يفوت الحدث.",
    ],
    explanationEn: [
      "Playwright actions are semantic to the element: fill clears and types into a text field, selectOption for a select, check for a checkbox ensuring state rather than blind clicking that might uncheck. Semantic actions are safer than clicks and coordinates.",
      "Native dialogs like account-deletion confirmation appear outside the DOM; register a page.on('dialog') handler before the causing action to accept or dismiss and read its message. A handler after the click is too late: the dialog freezes the page waiting.",
      "File upload uses setInputFiles on the often-hidden file input, with a small test file path or in-memory content. Downloads are captured by awaiting the download event in parallel with the click, then saved and verified by name and content, not mere occurrence.",
      "A link opening a new tab: await the context page event in parallel with the click, receiving an independent new page to continue in while the original remains. Waiting after the click races and may miss the event.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نموذج عنوان شحن صغير: حقل وقائمة ومربع تأشير وإرسال.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Playwright. (2) سطر فارغ. (3) اختبار حفظ عنوان شحن بصفحة معزولة. (4) انتقال لصفحة عنوان إتمام الشراء. (5) ملء حقل المدينة بتسميته؛ fill يمسح أي قيمة سابقة ويكتب. (6) اختيار مصر من قائمة الدولة بقيمتها EG لا بنقر خيارات. (7) تأشير مربع العنوان الافتراضي؛ check يضمن الحالة مؤشرة. (8) نقر زر الحفظ بدوره واسمه. (9) انتظار رسالة نجاح ظاهرة بادعاء ويب. (10) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small shipping-address form: field, select, checkbox, and submit.",
            "Line by line: (1) Import test and expect from Playwright. (2) A blank line. (3) A save-shipping-address test with an isolated page. (4) Navigate to the checkout address page. (5) Fill the city field by label; fill clears any prior value and types. (6) Select Egypt from the country list by value EG, not clicking options. (7) Check the default-address box; check ensures the checked state. (8) Click the save button by role and name. (9) Await the visible success message with a web assertion. (10) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "@playwright/test";\n\ntest("visitor saves a shipping address", async ({ page }) => {\n  await page.goto("/checkout/address");\n  await page.getByLabel("المدينة").fill("القاهرة");\n  await page.getByLabel("الدولة").selectOption("EG");\n  await page.getByLabel("العنوان الافتراضي").check();\n  await page.getByRole("button", { name: "حفظ العنوان" }).click();\n  await expect(page.getByText("تم حفظ العنوان")).toBeVisible();\n});',
          explanation: {
            ar: "نموذج كامل بأفعال دلالية ومحددات تسمية.",
            en: "Complete form with semantic actions and label locators.",
          },
          expectedOutput: "✓ visitor saves a shipping address — 1 passed",
        },
      },
      {
        title: {
          ar: "حاورات تأكيد: معالج قبل الفعل",
          en: "Confirmation dialogs: handler before the action",
        },
        paragraphs: {
          ar: [
            "حذف حساب يطلب تأكيدًا أصليًا؛ سجّل معالجًا يقبل ويتحقق من نص الرسالة، ثم انقر الحذف. سيناريو الرفض لا يقل أهمية: رفض التأكيد يبقي الحساب قائمًا، وهو سلوك حماية يستحق اختبارًا.",
            "حاورات HTML مخصصة (Modal) داخل DOM تُعامل كمكونات عادية بمحددات دور حوار (dialog role) وأزرارها، لا بمعالج أحداث أصلي.",
          ],
          en: [
            "Account deletion asks native confirmation; register a handler accepting and verifying the message text, then click delete. The dismiss scenario matters equally: refusing confirmation keeps the account alive—a protection behavior deserving a test.",
            "Custom HTML modals inside the DOM are handled as normal components with dialog role locators and their buttons, not a native event handler.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test("deleting account asks confirmation and proceeds", async ({ page }) => {\n  page.on("dialog", async (dialog) => {\n    expect(dialog.message()).toContain("حذف حسابك نهائيًا");\n    await dialog.accept();\n  });\n  await page.goto("/account/settings");\n  await page.getByRole("button", { name: "حذف الحساب" }).click();\n  await expect(page.getByText("تم حذف الحساب")).toBeVisible();\n});',
          explanation: {
            ar: "معالج حوار مسجل قبل نقر الحذف يقبل ويتحقق.",
            en: "Dialog handler registered before the delete click, accepting and verifying.",
          },
          expectedOutput: "✓ deleting account asks confirmation — 1 passed",
        },
        table: {
          title: {
            ar: "قرار: أي فعل لهذا العنصر؟",
            en: "Decision: which action for this element?",
          },
          headers: {
            ar: ["العنصر", "الفعل", "لماذا"],
            en: ["Element", "Action", "Why"],
          },
          rows: [
            {
              cellsAr: ["حقل نصي", "fill", "يمسح ويكتب بقيمة كاملة"],
              cellsEn: [
                "Text field",
                "fill",
                "Clears and types the full value",
              ],
            },
            {
              cellsAr: ["قائمة اختيار", "selectOption", "يختار بقيمة أو تسمية"],
              cellsEn: [
                "Select list",
                "selectOption",
                "Chooses by value or label",
              ],
            },
            {
              cellsAr: ["مربع تأشير", "check / uncheck", "يضمن حالة نهائية"],
              cellsEn: [
                "Checkbox",
                "check / uncheck",
                "Guarantees final state",
              ],
            },
            {
              cellsAr: ["حقل ملف", "setInputFiles", "يرفع دون حوار نظام"],
              cellsEn: [
                "File input",
                "setInputFiles",
                "Uploads without a system dialog",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "رفع وتنزيل ملفات بتحقق محتوى",
          en: "File upload and download with content verification",
        },
        paragraphs: {
          ar: [
            "رفع صورة منتج أو فاتورة: setInputFiles بملف اختبار صغير معلوم الحجم والنوع، ثم تحقق من معاينة أو رسالة قبول، واختبر رفض نوع ممنوع برسالة واضحة. ملفات اختبار في المستودع صغيرة ومصنوعة لا بيانات حقيقية.",
            "تنزيل فاتورة PDF: انتظر حدث التنزيل بالتوازي مع النقر، احفظه مسارًا مؤقتًا، وتقق من اسم الملف وأنه غير فارغ ويبدأ بتوقيع PDF. تنزيل حدث بلا محتوى صحيح فشل صامت.",
          ],
          en: [
            "Uploading a product image or invoice: setInputFiles with a small known test file, then verify preview or acceptance message, and test a forbidden type rejected with a clear message. Test files in the repository are small and fabricated, never real data.",
            "Downloading a PDF invoice: await the download event in parallel with the click, save to a temporary path, and verify filename, non-emptiness, and PDF signature. A download occurring without correct content is silent failure.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'await page.getByLabel("صورة المنتج").setInputFiles("fixtures/product.png");\nawait expect(page.getByText("تم رفع الصورة")).toBeVisible();\n\nconst [download] = await Promise.all([\n  page.waitForEvent("download"),\n  page.getByRole("link", { name: "تنزيل الفاتورة" }).click(),\n]);\nexpect(download.suggestedFilename()).toContain("invoice");\nawait download.saveAs("test-results/invoice.pdf");',
          explanation: {
            ar: "رفع بملف معلوم وتنزيل ملتقط بالتوازي مع النقر.",
            en: "Upload with a known file; download captured in parallel with the click.",
          },
          expectedOutput: "رفع مقبول وفاتورة منزلة باسم صحيح",
        },
      },
      {
        title: {
          ar: "تبويبات ونوافذ: انتظار الحدث بالتوازي",
          en: "Tabs and popups: awaiting the event in parallel",
        },
        paragraphs: {
          ar: [
            "رابط «تتبع الشحنة» يفتح موقع شركة شحن بتبويب جديد؛ انتظر حدث page من السياق مع النقر بـPromise.all، ثم تحقق في الصفحة الجديدة وعد للأصلية. نمط الانتظار بالتوازي نفسه للتنزيل والحاورات: الحدث قد يسبق انتظارك اللاحق.",
            "روابط خارجية حقيقية في الاختبار هشة وبطيئة؛ وجّه بيئة الاختبار لصفحة شحن بديلة محلية أو اعترض الطلب كما في درس محاكاة الشبكة.",
          ],
          en: [
            "A 'Track shipment' link opens the carrier site in a new tab; await the context page event with the click via Promise.all, verify in the new page, and return to the original. The same parallel-wait pattern serves downloads and dialogs: the event may precede your later wait.",
            "Real external links in tests are brittle and slow; point the test environment at a local stub carrier page or intercept the request as in the network-mocking lesson.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'const [trackingPage] = await Promise.all([\n  page.context().waitForEvent("page"),\n  page.getByRole("link", { name: "تتبع الشحنة" }).click(),\n]);\nawait trackingPage.waitForLoadState();\nawait expect(trackingPage.getByText("قيد التوصيل")).toBeVisible();',
          explanation: {
            ar: "تبويب جديد ملتقط بالتوازي مع نقر الرابط.",
            en: "New tab captured in parallel with the link click.",
          },
          expectedOutput: "صفحة تتبع جديدة بحالة قيد التوصيل",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: check لا click للمربعات",
            en: "Tip: check, not click, for checkboxes",
          },
          body: {
            ar: "نقر مربع مؤشر أصلًا يلغي تأشيره؛ check يضمن الحالة النهائية مؤشرة مهما كانت البداية، وuncheck عكسه.",
            en: "Clicking an already-checked box unchecks it; check guarantees the final checked state regardless of start, uncheck the reverse.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج حوار بعد النقر",
          en: "Mistake: dialog handler after the click",
        },
        body: {
          ar: "الحوار الأصلي يجمّد الصفحة منتظرًا معالجًا لم يُسجل؛ سجّله قبل الفعل دائمًا.",
          en: "A native dialog freezes the page awaiting an unregistered handler; always register before the action.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتظار تنزيل بعد النقر",
          en: "Mistake: awaiting download after the click",
        },
        body: {
          ar: "الحدث قد يفوت قبل الانتظار؛ Promise.all بالتوازي مع النقر.",
          en: "The event may pass before the wait; Promise.all in parallel with the click.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقر مربع تأشير عمياء",
          en: "Mistake: blind checkbox clicking",
        },
        body: {
          ar: "قد تلغي تأشيرًا قائمًا؛ check يضمن الحالة المقصودة.",
          en: "You may uncheck an existing check; check guarantees the intended state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رفض تأكيد حذف",
          en: "Exercise: dismiss deletion confirmation",
        },
        prompt: {
          ar: "اختبر أن رفض حوار حذف الحساب يبقي المستخدم في صفحة الإعدادات وحسابه قائمًا.",
          en: "Test that dismissing the account-deletion dialog keeps the user on settings with the account alive.",
        },
        requirements: {
          ar: ["معالج يرفض الحوار.", "تحقق من بقاء عنوان الإعدادات."],
          en: [
            "A handler dismissing the dialog.",
            "Verify the settings heading remains.",
          ],
        },
        hint: {
          ar: "‏dialog.dismiss()‏ بدل accept.",
          en: "dialog.dismiss() instead of accept.",
        },
        solution: {
          language: "typescript",
          code: 'page.on("dialog", (dialog) => dialog.dismiss());\nawait page.goto("/account/settings");\nawait page.getByRole("button", { name: "حذف الحساب" }).click();\nawait expect(page.getByRole("heading", { name: "إعدادات الحساب" })).toBeVisible();',
          explanation: {
            ar: "رفض التأكيد حماية مختبرة كالقبول.",
            en: "Dismissing confirmation is tested protection, like accepting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رفض ملف ممنوع",
          en: "Exercise: reject a forbidden file",
        },
        prompt: {
          ar: "ارفع ملفًا تنفيذيًا لصورة منتج واختبر رسالة رفض نوع الملف.",
          en: "Upload an executable as a product image and test the file-type rejection message.",
        },
        requirements: {
          ar: ["ملف اختبار صغير مصنع.", "رسالة رفض ظاهرة محددة."],
          en: [
            "Small fabricated test file.",
            "Specific visible rejection message.",
          ],
        },
        hint: {
          ar: "محتوى ذاكرة بـbuffer دون ملف حقيقي.",
          en: "In-memory content via buffer, no real file.",
        },
        solution: {
          language: "typescript",
          code: 'await page.getByLabel("صورة المنتج").setInputFiles({\n  name: "evil.exe", mimeType: "application/octet-stream",\n  buffer: Buffer.from("MZ"),\n});\nawait expect(page.getByText("نوع ملف غير مسموح")).toBeVisible();',
          explanation: {
            ar: "مسار رفض أمني مختبر بمحتوى مصنع.",
            en: "Security rejection path tested with fabricated content.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أفعال دلالية: fill وselectOption وcheck تضمن معنى وحالة.",
      "معالج الحوار قبل الفعل، وانتظار الحدث بالتوازي مع النقر.",
      "رفع وتنزيل يُتحقق من قبولهما ومحتواهما لا حدوثهما فقط.",
      "تبويب جديد صفحة مستقلة والأصلية باقية.",
    ],
    takeawaysEn: [
      "Semantic actions: fill, selectOption, and check guarantee meaning and state.",
      "Dialog handler before the action; event waits in parallel with clicks.",
      "Uploads and downloads verified by acceptance and content, not occurrence alone.",
      "A new tab is an independent page; the original remains.",
    ],
    glossary: [
      {
        term: "Native Dialog",
        termAr: "الحوار الأصلي",
        definition: {
          ar: "تنبيه أو تأكيد متصفح خارج DOM يجمّد الصفحة منتظرًا ردًا.",
          en: "A browser alert or confirmation outside the DOM freezing the page awaiting response.",
        },
      },
      {
        term: "setInputFiles",
        termAr: "تعيين ملفات الإدخال",
        definition: {
          ar: "رفع ملفات برمجيًا لحقل ملف دون حوار نظام تشغيل.",
          en: "Programmatically uploading files to a file input without an OS dialog.",
        },
      },
      {
        term: "Download Event",
        termAr: "حدث التنزيل",
        definition: {
          ar: "إشارة Playwright لبدء تنزيل تُلتقط بالتوازي مع النقر.",
          en: "Playwright's download-start signal captured in parallel with the click.",
        },
      },
      {
        term: "Popup Page",
        termAr: "صفحة منبثقة",
        definition: {
          ar: "تبويب أو نافذة جديدة يفتحها رابط أو فعل في السياق نفسه.",
          en: "A new tab or window opened by a link or action in the same context.",
        },
      },
    ],
    code: 'test("deleting account asks confirmation and proceeds", async ({ page }) => {\n  page.on("dialog", async (dialog) => {\n    expect(dialog.message()).toContain("حذف حسابك نهائيًا");\n    await dialog.accept();\n  });\n  await page.goto("/account/settings");\n  await page.getByRole("button", { name: "حذف الحساب" }).click();\n  await expect(page.getByText("تم حذف الحساب")).toBeVisible();\n});',
    quiz: [
      {
        questionAr: "اختبار حذف حساب يعلّق عند حوار تأكيد. السبب الأرجح؟",
        questionEn:
          "An account-deletion test hangs at a confirmation dialog. Likeliest cause?",
        optionsAr: [
          "معالج الحوار سُجّل بعد النقر أو لم يُسجل أصلًا",
          "المتصفح يحتاج إعادة تثبيت",
          "زر الحذف يحتاج نومًا قبله",
          "الحوار يحتاج محدد CSS",
        ],
        optionsEn: [
          "The dialog handler was registered after the click or not at all",
          "The browser needs reinstalling",
          "The delete button needs sleep before it",
          "The dialog needs a CSS locator",
        ],
        answer: 0,
        explanationAr: "الحوار الأصلي ينتظر معالجًا مسجلًا مسبقًا.",
        explanationEn: "A native dialog awaits a pre-registered handler.",
      },
      {
        questionAr: "لماذا check أفضل من click لمربع تأشير؟",
        questionEn: "Why is check better than click for a checkbox?",
        optionsAr: [
          "أسرع فيزيائيًا دائمًا",
          "يضمن حالة مؤشرة نهائية مهما كانت البداية",
          "يتجاوز إمكانية الوصول",
          "يعمل بلا محدد",
        ],
        optionsEn: [
          "Physically always faster",
          "It guarantees the final checked state regardless of start",
          "It bypasses accessibility",
          "It works without a locator",
        ],
        answer: 1,
        explanationAr: "النقر الأعمى قد يلغي تأشيرًا قائمًا.",
        explanationEn: "Blind clicking may uncheck an existing check.",
      },
      {
        questionAr: "التقاط تنزيل فاتورة بموثوقية يكون بـ؟",
        questionEn: "Reliably capturing an invoice download uses?",
        optionsAr: [
          "نوم ثانيتين ثم فحص مجلد التنزيلات",
          "النقر مرتين لضمان الحدث",
          "انتظار حدث download بالتوازي مع النقر بـPromise.all",
          "فحص اسم الزر فقط",
        ],
        optionsEn: [
          "Sleeping two seconds then checking the downloads folder",
          "Clicking twice to ensure the event",
          "Awaiting the download event in parallel with the click via Promise.all",
          "Checking only the button name",
        ],
        answer: 2,
        explanationAr: "الحدث قد يسبق انتظارًا لاحقًا فيفوت.",
        explanationEn: "The event may precede a later wait and be missed.",
      },
      {
        questionAr: "تنزيل حدث لكن الملف فارغ. الحكم؟",
        questionEn: "A download occurred but the file is empty. Verdict?",
        optionsAr: [
          "نجاح ما دام التنزيل بدأ",
          "يُفحص يدويًا في الإنتاج",
          "الاسم الصحيح يكفي دائمًا",
          "فشل: المحتوى جزء من العقد لا الحدوث فقط",
        ],
        optionsEn: [
          "Success as long as download started",
          "Check manually in production",
          "Correct name always suffices",
          "Failure: content is part of the contract, not occurrence alone",
        ],
        answer: 3,
        explanationAr: "فاتورة فارغة عطل مستخدم حقيقي.",
        explanationEn: "An empty invoice is a real user defect.",
      },
    ],
  },
  {
    slug: "fixtures-page-objects-auth-state",
    titleAr:
      "التجهيزات (Fixtures) وكائنات الصفحات (Page Objects) وحالة المصادقة (Auth State)",
    titleEn: "Fixtures, page objects, and authentication state",
    summaryAr:
      "تنظيم مجموعة نهاية-لنهاية قابلة للصيانة: تجهيزات Playwright المخصصة، كائنات صفحات تخفي المحددات وتكشف أفعالًا، تسجيل دخول مرة واحدة وحفظ حالة تخزين يعاد استخدامها، وبيانات اختبار معزولة لكل عامل متوازٍ.",
    summaryEn:
      "Organizing a maintainable end-to-end suite: custom Playwright fixtures, page objects hiding locators and exposing actions, logging in once and reusing saved storage state, and isolated test data per parallel worker.",
    duration: "95 دقيقة",
    source: "https://playwright.dev/docs/test-fixtures",
    prerequisitesAr: [
      "أفعال ومحددات Playwright من الدرسين السابقين.",
      "كلاسات ودوال TypeScript.",
    ],
    prerequisitesEn: [
      "Playwright actions and locators from the previous two lessons.",
      "TypeScript classes and functions.",
    ],
    objectivesAr: [
      "كتابة تجهيزة (Fixture) مخصصة توفر صفحة مسجلة أو بيانات.",
      "بناء كائن صفحة (Page Object) بأفعال دلالية لا محددات مكشوفة.",
      "تسجيل دخول مرة وحفظ حالة تخزين (Storage State) وإعادة استخدامها.",
      "عزل حسابات وبيانات كل اختبار وعامل متوازٍ.",
      "تجنب كائن صفحة عملاق يبتلع المجموعة كلها.",
    ],
    objectivesEn: [
      "Write a custom fixture providing an authenticated page or data.",
      "Build a page object with semantic actions, not exposed locators.",
      "Log in once, save storage state, and reuse it.",
      "Isolate accounts and data per test and parallel worker.",
      "Avoid a giant page object swallowing the whole suite.",
    ],
    explanationAr: [
      "التجهيزة (Fixture) إعداد قابل لإعادة الاستخدام يطلبه الاختبار باسمه فيُبنى ويُهدم تلقائيًا: صفحة مسجلة الدخول، سلة ممتلئة، أو مستخدم مصنع. ‏page‏ نفسها تجهيزة مدمجة، وتجهيزاتك توسّعها بدل نسخ إعداد في كل اختبار.",
      "كائن الصفحة (Page Object) يلف صفحة أو مكوّنًا بأفعال دلالية: cartPage.checkout() بدل خمسة محددات مكررة في عشرين اختبارًا. تغيير زر في الواجهة يُصلح في مكان واحد. لكنه ليس طبقة تجريد لكل شيء؛ كائن عملاق بألف سطر إعادة تسمية للفوضى.",
      "تسجيل الدخول عبر الواجهة في كل اختبار بطيء وهش؛ سجّل مرة في مشروع إعداد (Setup Project) واحفظ حالة التخزين (Storage State: كوكيز وتخزين محلي) ملفًا، فتبدأ الاختبارات مسجلة فورًا. رحلة تسجيل دخول واحدة حقيقية تبقى مختبرة بذاتها.",
      "التوازي يكشف مشاركة البيانات: حساب واحد يعدّله عشرون اختبارًا متوازيًا وصفة تقلّب. حساب أو بيانات معزولة لكل عامل (Worker) أو اختبار، بمعرفات فريدة مصنوعة، تجعل التوازي آمنًا وسريعًا.",
    ],
    explanationEn: [
      "A fixture is reusable setup a test requests by name, built and torn down automatically: an authenticated page, a filled cart, a fabricated user. page itself is a built-in fixture; yours extend it instead of copying setup into every test.",
      "A page object wraps a page or component in semantic actions: cartPage.checkout() instead of five locators repeated in twenty tests. A UI button change is fixed in one place. But it is not an abstraction layer for everything; a thousand-line giant object renames chaos.",
      "Logging in through the UI in every test is slow and brittle; log in once in a setup project and save storage state (cookies and local storage) to a file, so tests start authenticated instantly. One real login journey remains tested in itself.",
      "Parallelism exposes shared data: one account mutated by twenty parallel tests is a flakiness recipe. Isolated account or data per worker or test, with fabricated unique identifiers, makes parallelism safe and fast.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "كائن صفحة سلة صغير: فعل واحد يخفي محددات ويكشف نية.",
            "شرح سطرًا سطرًا: (1) نستورد expect ونوع Page من Playwright. (2) سطر فارغ. (3) كلاس CartPage يمثل صفحة السلة ومكوناتها. (4) المنشئ يستقبل صفحة الاختبار ويحتفظ بها خاصة. (5) سطر فارغ داخل الكلاس. (6) فعل دلالي: أضف منتجًا باسمه؛ الاختبار لا يعرف المحدد. (7) داخليًا زر بدوره واسمه الميسّر الكامل يُنقر بانتظار تلقائي. (8) إغلاق الفعل. (9) سطر فارغ. (10) فعل تحقق: توقّع عدد سلة ظاهرًا. (11) ادعاء ويب منتظر على نص العدد. (12) إغلاق فعل التحقق. (13) إغلاق الكلاس.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small cart page object: one action hiding locators and revealing intent.",
            "Line by line: (1) Import expect and the Page type from Playwright. (2) A blank line. (3) Class CartPage representing the cart page and its components. (4) Constructor receives the test page and keeps it private. (5) A blank line inside the class. (6) Semantic action: add a product by name; the test knows no locator. (7) Internally a button by role and full accessible name is clicked with auto-wait. (8) Close the action. (9) A blank line. (10) Verification action: expect a visible cart count. (11) Awaiting web assertion on the count text. (12) Close the verification action. (13) Close the class.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, type Page } from "@playwright/test";\n\nexport class CartPage {\n  constructor(private page: Page) {}\n\n  async addProduct(name: string) {\n    await this.page.getByRole("button", { name: `أضف ${name} إلى السلة` }).click();\n  }\n\n  async expectCount(count: number) {\n    await expect(this.page.getByText(`في السلة: ${count}`)).toBeVisible();\n  }\n}',
          explanation: {
            ar: "كائن صفحة بأفعال دلالية ومحددات مخفية.",
            en: "Page object with semantic actions and hidden locators.",
          },
          expectedOutput: "اختبار يقرأ نية: addProduct ثم expectCount",
        },
      },
      {
        title: {
          ar: "تجهيزة مخصصة: صفحة مسجلة وسلة جاهزة",
          en: "Custom fixture: authenticated page and ready cart",
        },
        paragraphs: {
          ar: [
            "وسّع test الأساسي بتجهيزاتك: cartPage جاهزة، ومستخدم مصنع ببيانات فريدة. الاختبار يطلب ما يحتاجه باسمه في وسائطه، والإعداد والهدم حوله تلقائيان حتى عند الفشل.",
            "تجهيزة لكل احتياج متكرر حقيقي، لا لكل سطرين؛ إفراط التجهيزات يخفي قصة الاختبار خلف طبقات إعداد لا تُقرأ.",
          ],
          en: [
            "Extend the base test with your fixtures: a ready cartPage, a fabricated user with unique data. The test requests what it needs by name in its arguments; setup and teardown wrap it automatically even on failure.",
            "A fixture for each truly repeated need, not every two lines; fixture excess hides the test story behind unreadable setup layers.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { test as base } from "@playwright/test";\nimport { CartPage } from "./pages/cart-page";\n\nexport const test = base.extend<{ cartPage: CartPage }>({\n  cartPage: async ({ page }, use) => {\n    await page.goto("/products");\n    await use(new CartPage(page));\n  },\n});\n\ntest("adds a book", async ({ cartPage }) => {\n  await cartPage.addProduct("كتاب TypeScript");\n  await cartPage.expectCount(1);\n});',
          explanation: {
            ar: "تجهيزة توفر كائن سلة جاهزًا بطلب الاسم.",
            en: "Fixture providing a ready cart object requested by name.",
          },
          expectedOutput: "✓ adds a book — إعداد تلقائي بلا تكرار",
        },
        table: {
          title: {
            ar: "قرار: تجهيزة أم كائن صفحة أم كود مباشر؟",
            en: "Decision: fixture, page object, or direct code?",
          },
          headers: {
            ar: ["الاحتياج", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إعداد متكرر بهدم",
                "تجهيزة (Fixture)",
                "بناء وهدم تلقائيان بالطلب",
              ],
              cellsEn: [
                "Repeated setup with teardown",
                "Fixture",
                "Automatic build/teardown on request",
              ],
            },
            {
              cellsAr: [
                "أفعال صفحة متكررة",
                "كائن صفحة (Page Object)",
                "محددات في مكان واحد",
              ],
              cellsEn: [
                "Repeated page actions",
                "Page object",
                "Locators in one place",
              ],
            },
            {
              cellsAr: ["خطوة وحيدة بسيطة", "كود مباشر", "لا تجريد بلا تكرار"],
              cellsEn: [
                "One simple step",
                "Direct code",
                "No abstraction without repetition",
              ],
            },
            {
              cellsAr: [
                "دخول كل اختبار",
                "حالة تخزين محفوظة",
                "دخول مرة وبدء فوري",
              ],
              cellsEn: [
                "Login every test",
                "Saved storage state",
                "Log in once, start instantly",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حالة مصادقة محفوظة: دخول مرة واحدة",
          en: "Saved auth state: log in once",
        },
        paragraphs: {
          ar: [
            "مشروع إعداد يسجل دخول مستخدم اختبار مصنع عبر الواجهة أو API، يحفظ حالة التخزين ملفًا، ومشاريع الاختبار تعتمد عليه وتبدأ مسجلة. ملف الحالة سرّي عمليًا: خارج المستودع أو في أسرار CI، ويُجدَّد عند انتهاء الجلسة.",
            "أدوار مختلفة حالات مختلفة: عميل ومدير وبائع، كل بحالة محفوظة منفصلة، فتختبر صلاحيات كل دور دون تسجيل متكرر.",
          ],
          en: [
            "A setup project logs in a fabricated test user via UI or API, saves storage state to a file, and test projects depend on it starting authenticated. The state file is practically secret: outside the repository or in CI secrets, refreshed on session expiry.",
            "Different roles, different states: customer, admin, and seller each with separate saved state, testing each role's permissions without repeated login.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// auth.setup.ts — يعمل مرة قبل المجموعة\ntest("authenticate as customer", async ({ page }) => {\n  await page.goto("/login");\n  await page.getByLabel("البريد الإلكتروني").fill(process.env.TEST_USER_EMAIL!);\n  await page.getByLabel("كلمة المرور").fill(process.env.TEST_USER_PASSWORD!);\n  await page.getByRole("button", { name: "تسجيل الدخول" }).click();\n  await page.context().storageState({ path: "playwright/.auth/customer.json" });\n});',
          explanation: {
            ar: "دخول مرة ببيانات بيئة وحفظ حالة تخزين لاحقة.",
            en: "One login with environment credentials, saving storage state for later.",
          },
          expectedOutput: "حالة عميل محفوظة؛ اختبارات تبدأ مسجلة فورًا",
        },
      },
      {
        title: {
          ar: "عزل بيانات التوازي: حساب لكل عامل",
          en: "Parallel data isolation: an account per worker",
        },
        paragraphs: {
          ar: [
            "معرف عامل (Worker Index) يميز حسابات وبيانات متوازية: customer-w0 وcustomer-w1، أو مستخدم مصنع جديد لكل اختبار عبر API أسرع من الواجهة. بيانات فريدة بمعرفات عشوائية مصنوعة تمنع تصادم أسماء وطلبات.",
            "تنظيف ما صنعته الاختبارات أو بيئة تُصفَّر دوريًا؛ تراكم بيانات اختبار يبطئ ويشوّش تقارير حقيقية إن شاركت بيئة.",
          ],
          en: [
            "Worker index distinguishes parallel accounts and data: customer-w0 and customer-w1, or a fresh fabricated user per test via API, faster than UI. Unique fabricated identifiers prevent name and order collisions.",
            "Clean up what tests created, or reset the environment periodically; accumulated test data slows and pollutes real reports if environments are shared.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export const test = base.extend<{ userEmail: string }>({\n  userEmail: async ({}, use, testInfo) => {\n    const email = `customer-w${testInfo.workerIndex}-${Date.now()}@example.test`;\n    await createTestUser(email); // عبر API بسرعة\n    await use(email);\n  },\n});",
          explanation: {
            ar: "بريد فريد لكل عامل وتشغيل يمنع تصادم التوازي.",
            en: "Unique email per worker and run preventing parallel collisions.",
          },
          expectedOutput: "اختبارات متوازية بحسابات معزولة بلا تصادم",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ملف حالة المصادقة سرّ",
            en: "Security: the auth state file is a secret",
          },
          body: {
            ar: "حالة التخزين فيها كوكيز جلسة حية؛ لا تُرفع للمستودع أبدًا، وتُحفظ أسرار CI وتُجدَّد دوريًا.",
            en: "Storage state holds live session cookies; never commit it—keep it in CI secrets and refresh periodically.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كائن صفحة عملاق",
          en: "Mistake: a giant page object",
        },
        body: {
          ar: "ألف سطر لكل الموقع يعيد تسمية الفوضى؛ كائن لكل صفحة أو مكوّن متماسك.",
          en: "A thousand lines for the whole site renames chaos; one object per cohesive page or component.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب مشترك متوازٍ",
          en: "Mistake: a shared parallel account",
        },
        body: {
          ar: "عشرون اختبارًا يعدّلون سلة واحدة تقلّب مضمون؛ عزل لكل عامل أو اختبار.",
          en: "Twenty tests mutating one cart guarantee flakiness; isolate per worker or test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رفع حالة مصادقة للمستودع",
          en: "Mistake: committing auth state",
        },
        body: {
          ar: "كوكيز جلسة حية في Git تسريب اعتماد؛ أسرار CI وتجديد دوري.",
          en: "Live session cookies in Git leak credentials; CI secrets and periodic refresh.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كائن صفحة بحث",
          en: "Exercise: search page object",
        },
        prompt: {
          ar: "اكتب SearchPage بفعل search(term) وتحقق expectResult(name) بمحددات مخفية.",
          en: "Write a SearchPage with search(term) action and expectResult(name) verification, locators hidden.",
        },
        requirements: {
          ar: ["أفعال دلالية فقط مكشوفة.", "محددات دور وتسمية داخليًا."],
          en: [
            "Only semantic actions exposed.",
            "Role and label locators internally.",
          ],
        },
        hint: {
          ar: "على نمط CartPage في مثال الدرس.",
          en: "Following the CartPage pattern from the lesson example.",
        },
        solution: {
          language: "typescript",
          code: 'export class SearchPage {\n  constructor(private page: Page) {}\n  async search(term: string) {\n    await this.page.getByLabel("بحث في المتجر").fill(term);\n    await this.page.getByRole("button", { name: "بحث" }).click();\n  }\n  async expectResult(name: string) {\n    await expect(this.page.getByText(name)).toBeVisible();\n  }\n}',
          explanation: {
            ar: "بحث دلالي بمحددات مخفية داخل الكائن.",
            en: "Semantic search with locators hidden inside the object.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجهيزة سلة ممتلئة",
          en: "Exercise: filled-cart fixture",
        },
        prompt: {
          ar: "اكتب تجهيزة cartWithBook توفر صفحة سلة فيها كتاب مضاف، جاهزة لاختبار إتمام شراء.",
          en: "Write a cartWithBook fixture providing a cart page with a book added, ready for a checkout test.",
        },
        requirements: {
          ar: ["إعداد قبل use وهدم ضمني.", "طلب بالتجهيزة بالاسم في الاختبار."],
          en: [
            "Setup before use, implicit teardown.",
            "Requested by fixture name in the test.",
          ],
        },
        hint: {
          ar: "أضف عبر API أسرع من نقر واجهة إن أمكن.",
          en: "Add via API, faster than UI clicking, when possible.",
        },
        solution: {
          language: "typescript",
          code: 'cartWithBook: async ({ page }, use) => {\n  await page.goto("/products");\n  const cart = new CartPage(page);\n  await cart.addProduct("كتاب TypeScript");\n  await use(cart);\n},',
          explanation: {
            ar: "سلة جاهزة تصل الاختبار بطلب الاسم.",
            en: "A ready cart reaching the test by name request.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجهيزة إعداد بالطلب بهدم تلقائي.",
      "كائن الصفحة أفعال دلالية ومحددات في مكان واحد.",
      "دخول مرة وحالة تخزين محفوظة سرية خارج المستودع.",
      "عزل بيانات لكل عامل يجعل التوازي آمنًا.",
    ],
    takeawaysEn: [
      "A fixture is on-request setup with automatic teardown.",
      "A page object is semantic actions with locators in one place.",
      "Log in once; saved storage state is secret, outside the repository.",
      "Per-worker data isolation makes parallelism safe.",
    ],
    glossary: [
      {
        term: "Fixture",
        termAr: "التجهيزة",
        definition: {
          ar: "إعداد قابل لإعادة الاستخدام يطلبه الاختبار باسمه ويُهدم تلقائيًا.",
          en: "Reusable setup a test requests by name, torn down automatically.",
        },
      },
      {
        term: "Page Object",
        termAr: "كائن الصفحة",
        definition: {
          ar: "كلاس يلف صفحة بأفعال دلالية ويخفي محدداتها.",
          en: "A class wrapping a page in semantic actions, hiding its locators.",
        },
      },
      {
        term: "Storage State",
        termAr: "حالة التخزين",
        definition: {
          ar: "كوكيز وتخزين محلي محفوظة لبدء اختبارات مسجلة الدخول.",
          en: "Saved cookies and local storage so tests start authenticated.",
        },
      },
      {
        term: "Worker",
        termAr: "العامل المتوازي",
        definition: {
          ar: "عملية تشغيل اختبارات متوازية تحتاج بيانات معزولة.",
          en: "A parallel test-running process needing isolated data.",
        },
      },
    ],
    code: 'import { test as base } from "@playwright/test";\nimport { CartPage } from "./pages/cart-page";\n\nexport const test = base.extend<{ cartPage: CartPage }>({\n  cartPage: async ({ page }, use) => {\n    await page.goto("/products");\n    await use(new CartPage(page));\n  },\n});\n\ntest("adds a book", async ({ cartPage }) => {\n  await cartPage.addProduct("كتاب TypeScript");\n  await cartPage.expectCount(1);\n});',
    quiz: [
      {
        questionAr: "عشرون اختبارًا يكررون محددات إتمام شراء. الحل التنظيمي؟",
        questionEn:
          "Twenty tests repeat checkout locators. Organizational fix?",
        optionsAr: [
          "نسخ أدق بمحددات CSS أطول",
          "كائن صفحة بأفعال دلالية يصلح المحدد في مكان واحد",
          "حذف تسعة عشر اختبارًا",
          "نوم أطول قبل كل محدد",
        ],
        optionsEn: [
          "More precise copies with longer CSS locators",
          "A page object with semantic actions fixing locators in one place",
          "Delete nineteen tests",
          "Longer sleep before each locator",
        ],
        answer: 1,
        explanationAr: "التكرار إشارة تجريد كائن صفحة.",
        explanationEn: "Repetition signals page-object abstraction.",
      },
      {
        questionAr: "تسجيل دخول واجهة في كل اختبار يبطئ ويهشّ. البديل؟",
        questionEn: "UI login in every test is slow and brittle. Alternative?",
        optionsAr: [
          "تعطيل المصادقة في بيئة الاختبار نهائيًا",
          "مشاركة كلمة مرور حقيقية في الكود",
          "دخول مرة في إعداد وحفظ حالة تخزين يعاد استخدامها",
          "تخطي اختبارات الصفحات المحمية",
        ],
        optionsEn: [
          "Disable authentication in the test environment entirely",
          "Share a real password in code",
          "Log in once in setup and reuse saved storage state",
          "Skip protected-page tests",
        ],
        answer: 2,
        explanationAr: "حالة محفوظة تبدأ مسجلة فورًا بأمان.",
        explanationEn: "Saved state starts authenticated instantly and safely.",
      },
      {
        questionAr: "اختبارات متوازية تتقلب على سلة حساب واحد. الإصلاح؟",
        questionEn: "Parallel tests flake on one account's cart. Fix?",
        optionsAr: [
          "تشغيل كل شيء تسلسليًا للأبد",
          "إعادة محاولة أكثر حتى تنجح",
          "حذف التوازي من التهيئة والاختبارات معًا",
          "حساب وبيانات معزولة لكل عامل أو اختبار",
        ],
        optionsEn: [
          "Run everything serially forever",
          "More retries until green",
          "Remove parallelism and tests together",
          "Isolated account and data per worker or test",
        ],
        answer: 3,
        explanationAr: "مشاركة حالة قابلة للتعديل عدو التوازي.",
        explanationEn: "Shared mutable state is parallelism's enemy.",
      },
      {
        questionAr: "ملف حالة مصادقة في المستودع. الحكم؟",
        questionEn: "An auth state file in the repository. Verdict?",
        optionsAr: [
          "تسريب كوكيز جلسة حية؛ أسرار CI وتجديد دوري",
          "ممارسة عادية لتسريع الفريق",
          "آمن إن كان المستودع خاصًا فقط",
          "مطلوب لعمل Playwright",
        ],
        optionsEn: [
          "Leaked live session cookies; CI secrets and periodic refresh",
          "Normal practice to speed the team",
          "Safe if the repository is merely private",
          "Required for Playwright to work",
        ],
        answer: 0,
        explanationAr: "حالة التخزين اعتماد حي ككلمة مرور.",
        explanationEn: "Storage state is a live credential like a password.",
      },
    ],
  },
  {
    slug: "api-testing-playwright-contract",
    titleAr:
      "اختبار واجهات API بـPlaywright: عقود (Contracts) ومخططات (Schemas) ومصادقة",
    titleEn:
      "API testing with Playwright: contracts, schemas, and authentication",
    summaryAr:
      "سياق طلبات Playwright لاختبار REST دون متصفح: إنشاء وقراءة وتحديث وحذف، تحقق مخطط استجابة، مصادقة برمز، إعداد بيانات سريع لرحلات الواجهة، واختبارات عقد تمنع كسر العملاء صامتًا.",
    summaryEn:
      "Playwright's request context for testing REST without a browser: create, read, update, delete; response schema verification; token authentication; fast data setup for UI journeys; and contract tests preventing silent client breaks.",
    duration: "90 دقيقة",
    source: "https://playwright.dev/docs/api-testing",
    prerequisitesAr: [
      "REST وحالة HTTP ومصادقة أساسية.",
      "تكامل API وقاعدة من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "REST, HTTP status, and basic authentication.",
      "API and database integration from unit one.",
    ],
    objectivesAr: [
      "إرسال طلبات REST بسياق طلبات Playwright دون متصفح.",
      "فحص حالة وجسم وترويسات استجابة بعقد دقيق.",
      "التحقق من مخطط (Schema) شكل الاستجابة وأنواع حقولها.",
      "مصادقة برمز وحالات رفض 401 و403 مميزة.",
      "إعداد بيانات رحلة واجهة عبر API أسرع من نقرها.",
    ],
    objectivesEn: [
      "Send REST requests with Playwright's request context, no browser.",
      "Verify response status, body, and headers by precise contract.",
      "Validate response schema shape and field types.",
      "Authenticate by token; distinguish 401 and 403 rejections.",
      "Set up UI journey data via API faster than clicking it.",
    ],
    explanationAr: [
      "سياق طلبات Playwright (APIRequestContext) عميل HTTP مدمج يشارك كوكيز السياق وحالة مصادقته، فيختبر API بسرعة طبقة تكامل ويجهز بيانات لرحلات متصفح دون نقر إعداد طويل. أداة واحدة للمتصفح والطلبات تبسّط المجموعة.",
      "عقد API (Contract) ما يبني عليه العملاء: مسارات ورموز حالة وأشكال أجسام وحقول أخطاء. اختبار عقد يثبّت الشكل: طلب مؤكد فيه id رقمي وstatus نصي وإجمالي رقمي، وحذف حقل أو تغيير نوعه كسر يُكتشف قبل وصوله لعميل حقيقي.",
      "المخطط (Schema) يفحص الشكل لا القيم فقط: أدوات كـZod أو JSON Schema تتحقق أن كل حقل موجود بنوعه، فيمر عقد كامل بفحص واحد مقروء بدل عشرين ادعاء حقل منفصل ينسى واحدًا.",
      "المصادقة والتفويض مختلفان: 401 بلا هوية صالحة، و403 بهوية بلا صلاحية. اختبرهما مميزين: زائر يطلب طلبات غيره 401، وعميل يطلب طلب عميل آخر 403 أو 404 بحسب سياسة إخفاء الوجود، ولا تسريب بيانات في أيهما.",
    ],
    explanationEn: [
      "Playwright's APIRequestContext is a built-in HTTP client sharing the context's cookies and auth state, testing APIs at integration speed and preparing data for browser journeys without long setup clicking. One tool for browser and requests simplifies the suite.",
      "An API contract is what clients build on: routes, status codes, body shapes, error fields. A contract test pins the shape: a confirmed order has numeric id, string status, numeric total; removing a field or changing its type is a break caught before reaching a real client.",
      "A schema checks shape, not just values: tools like Zod or JSON Schema verify every field exists with its type, so a whole contract passes one readable check instead of twenty field assertions forgetting one.",
      "Authentication and authorization differ: 401 without valid identity, 403 with identity but no permission. Test them distinctly: a guest requesting others' orders gets 401, a customer requesting another's order gets 403 or 404 per existence-hiding policy, with no data leak in either.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "طلب إنشاء طلب عبر API والتحقق من عقده الأساسي في أسطر قليلة.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Playwright. (2) سطر فارغ. (3) اختبار يستقبل request: سياق طلبات بلا متصفح. (4) طلب POST لمسار إنشاء الطلبات وننتظر استجابته. (5) جسم JSON ببند منتج وكمية كما يرسله عميل حقيقي. (6) إغلاق وسائط الطلب. (7) رمز الحالة 201 أُنشئ جزء من العقد. (8) نقرأ جسم الاستجابة JSON. (9) حالة الطلب مؤكدة قيمةً. (10) معرّف الطلب رقمي نوعًا؛ شكل العقد لا قيمته فقط. (11) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "Creating an order via API and verifying its basic contract in a few lines.",
            "Line by line: (1) Import test and expect from Playwright. (2) A blank line. (3) A test receiving request: a request context without a browser. (4) POST to the create-orders route, awaiting its response. (5) JSON body with product item and quantity as a real client sends. (6) Close request arguments. (7) Status 201 Created is part of the contract. (8) Read the response body as JSON. (9) Order status is confirmed by value. (10) Order id is numeric by type; contract shape, not just value. (11) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "@playwright/test";\n\ntest("POST /api/orders returns a confirmed order contract", async ({ request }) => {\n  const res = await request.post("/api/orders", {\n    data: { items: [{ productId: 1, qty: 2 }] },\n  });\n  expect(res.status()).toBe(201);\n  const body = await res.json();\n  expect(body.status).toBe("confirmed");\n  expect(typeof body.id).toBe("number");\n});',
          explanation: {
            ar: "عقد API أساسي: حالة وقيمة ونوع حقل.",
            en: "Basic API contract: status, value, and field type.",
          },
          expectedOutput: "✓ POST /api/orders contract — 1 passed (0.3s)",
        },
      },
      {
        title: {
          ar: "دورة حياة كاملة: إنشاء وقراءة وإلغاء",
          en: "Full lifecycle: create, read, and cancel",
        },
        paragraphs: {
          ar: [
            "رحلة API متماسكة: أنشئ طلبًا، اقرأه بمعرفه وتحقق من بنوده، ألغه وتحقق من حالته، واقرأه مجددًا مؤكدًا الإلغاء محفوظًا. دورة حياة تكشف انتقالات حالة مكسورة لا يكشفها طلب منفرد.",
            "نظّف ما أنشأته أو اعزل ببيانات فريدة؛ طلبات اختبار متراكمة تشوّش عدّ وتقارير بيئة مشتركة.",
          ],
          en: [
            "A coherent API journey: create an order, read it by id verifying items, cancel it verifying status, read again confirming cancellation persisted. A lifecycle reveals broken state transitions a single request cannot.",
            "Clean up what you created or isolate with unique data; accumulated test orders pollute counts and reports in a shared environment.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'const created = await (await request.post("/api/orders", {\n  data: { items: [{ productId: 1, qty: 1 }] },\n})).json();\nconst read = await (await request.get(`/api/orders/${created.id}`)).json();\nexpect(read.items).toHaveLength(1);\nconst cancelled = await request.post(`/api/orders/${created.id}/cancel`);\nexpect(cancelled.status()).toBe(200);\nconst after = await (await request.get(`/api/orders/${created.id}`)).json();\nexpect(after.status).toBe("cancelled");',
          explanation: {
            ar: "دورة حياة طلب كاملة عبر API بانتقالات حالة.",
            en: "Complete order lifecycle via API with state transitions.",
          },
          expectedOutput: "إنشاء وقراءة وإلغاء وحفظ مؤكد",
        },
        table: {
          title: {
            ar: "قرار: أي فحص لاستجابة API؟",
            en: "Decision: which check for an API response?",
          },
          headers: {
            ar: ["الجانب", "الفحص", "لماذا"],
            en: ["Aspect", "Check", "Why"],
          },
          rows: [
            {
              cellsAr: ["رمز الحالة", "status دقيق", "عقد يبني عليه العملاء"],
              cellsEn: [
                "Status code",
                "Exact status",
                "Contract clients build on",
              ],
            },
            {
              cellsAr: [
                "شكل الجسم",
                "مخطط Schema",
                "حقول وأنواع كاملة بفحص واحد",
              ],
              cellsEn: [
                "Body shape",
                "Schema",
                "Complete fields and types in one check",
              ],
            },
            {
              cellsAr: ["قيم محددة", "ادعاءات قيمة", "إجمالي وحالة متوقعان"],
              cellsEn: [
                "Specific values",
                "Value assertions",
                "Expected total and status",
              ],
            },
            {
              cellsAr: [
                "رفض صلاحية",
                "401 مقابل 403",
                "هوية مقابل صلاحية مميزان",
              ],
              cellsEn: [
                "Permission rejection",
                "401 versus 403",
                "Identity versus permission distinguished",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مخطط Zod: شكل كامل بفحص واحد",
          en: "Zod schema: whole shape in one check",
        },
        paragraphs: {
          ar: [
            "مخطط يصف عقد الطلب: معرف رقمي وحالة من قيم محددة وإجمالي غير سالب وبنود مصفوفة. ‏parse‏ يرمي بتفاصيل حقل مخالف، فتقرأ كسر العقد بدقة بدل ادعاءات متناثرة تنسى حقلًا جديدًا انكسر.",
            "شارك مخطط العقد مع عميل الواجهة إن أمكن؛ مصدر حقيقة واحد للشكل يمنع انحراف اختبار عن عميل حقيقي.",
          ],
          en: [
            "A schema describes the order contract: numeric id, status from fixed values, non-negative total, items array. parse throws with the offending field's details, so you read the contract break precisely instead of scattered assertions forgetting a newly broken field.",
            "Share the contract schema with the UI client when possible; one source of truth for shape prevents test drift from the real client.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { z } from "zod";\n\nconst OrderSchema = z.object({\n  id: z.number(),\n  status: z.enum(["pending", "confirmed", "cancelled"]),\n  total: z.number().nonnegative(),\n  items: z.array(z.object({ productId: z.number(), qty: z.number().positive() })),\n});\nconst body = await res.json();\nOrderSchema.parse(body); // يرمي بتفاصيل أي حقل مخالف للعقد',
          explanation: {
            ar: "مخطط عقد كامل يفحص شكلًا وأنواعًا وقيمًا مسموحة.",
            en: "Full contract schema checking shape, types, and allowed values.",
          },
          expectedOutput: "عقد مطابق للمخطط بلا حقول مكسورة",
        },
      },
      {
        title: {
          ar: "إعداد بيانات الواجهة عبر API",
          en: "Setting up UI data via API",
        },
        paragraphs: {
          ar: [
            "رحلة إلغاء طلب تحتاج طلبًا قائمًا؛ إنشاؤه بنقر شراء كامل بطيء ويختبر الشراء مجددًا. أنشئه بـAPI في ثوانٍ ثم افتح الواجهة لاختبار الإلغاء نفسه. الإعداد بأسرع طبقة ممكنة، والاختبار عند الطبقة المقصودة.",
            "شارك كوكيز المصادقة بين سياق الطلبات والمتصفح في السياق نفسه، فبيانات API تظهر للمستخدم المسجل نفسه في الواجهة.",
          ],
          en: [
            "A cancel-order journey needs an existing order; creating it by full purchase clicking is slow and retests purchase. Create it via API in seconds, then open the UI to test cancellation itself. Setup at the fastest possible layer; the test at the intended layer.",
            "Share auth cookies between request context and browser in the same context, so API data appears to the same authenticated user in the UI.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test("customer cancels an order from the UI", async ({ page, request }) => {\n  const order = await (await request.post("/api/orders", {\n    data: { items: [{ productId: 1, qty: 1 }] },\n  })).json(); // إعداد سريع عبر API\n  await page.goto(`/orders/${order.id}`);\n  await page.getByRole("button", { name: "إلغاء الطلب" }).click();\n  await expect(page.getByText("تم إلغاء الطلب")).toBeVisible();\n});',
          explanation: {
            ar: "إعداد API سريع واختبار واجهة للإلغاء نفسه.",
            en: "Fast API setup, UI test for cancellation itself.",
          },
          expectedOutput: "✓ customer cancels an order from the UI — 1 passed",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: رموز اختبار مصنوعة قصيرة العمر",
            en: "Security: fabricated short-lived test tokens",
          },
          body: {
            ar: "رموز مصادقة الاختبار من بيئة اختبار وحسابات مصنوعة، لا رموز إنتاج ولا أسرار في المستودع.",
            en: "Test auth tokens come from a test environment and fabricated accounts—never production tokens or secrets in the repository.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص حالة 200 فقط",
          en: "Mistake: checking only status 200",
        },
        body: {
          ar: "جسم مكسور الشكل يمرر عملاء ينكسرون؛ مخطط وقيم مع الحالة.",
          en: "A shape-broken body passes clients that then break; schema and values with status.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعداد واجهة بنقر طويل",
          en: "Mistake: long clicking UI setup",
        },
        body: {
          ar: "رحلة إلغاء تبدأ بشراء كامل بطيئة وهشة؛ إعداد API والاختبار عند المقصود.",
          en: "A cancel journey starting with full purchase is slow and brittle; API setup, test at the target.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط 401 و403",
          en: "Mistake: confusing 401 and 403",
        },
        body: {
          ar: "هوية مفقودة غير صلاحية مرفوضة؛ عقدان مختلفان للعملاء والأمن.",
          en: "Missing identity is not denied permission; two different contracts for clients and security.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طلب عميل آخر",
          en: "Exercise: another customer's order",
        },
        prompt: {
          ar: "اختبر أن عميلًا يطلب طلب عميل آخر يحصل على 403 أو 404 دون تسريب بيانات.",
          en: "Test that a customer requesting another's order gets 403 or 404 without data leak.",
        },
        requirements: {
          ar: ["حسابان مصنعان منفصلان.", "تحقق من غياب بنود الطلب في الجسم."],
          en: [
            "Two separate fabricated accounts.",
            "Verify order items absent from the body.",
          ],
        },
        hint: {
          ar: "سياسة إخفاء الوجود تفضل 404 غالبًا.",
          en: "Existence-hiding policy often prefers 404.",
        },
        solution: {
          language: "typescript",
          code: "const res = await otherCustomerRequest.get(`/api/orders/${order.id}`);\nexpect([403, 404]).toContain(res.status());\nconst body = await res.json();\nexpect(body.items).toBeUndefined();",
          explanation: {
            ar: "تفويض مرفوض بلا تسريب بيانات طلب.",
            en: "Authorization denied with no order data leak.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مخطط منتج",
          en: "Exercise: product schema",
        },
        prompt: {
          ar: "اكتب مخطط Zod لمنتج: معرف واسم وسعر غير سالب ومخزون صحيح، وافحص استجابة قائمة منتجات.",
          en: "Write a Zod schema for a product: id, name, non-negative price, integer stock; verify a product-list response.",
        },
        requirements: {
          ar: ["مصفوفة منتجات بالمخطط.", "سعر ومخزون بقيود عددية."],
          en: [
            "Array of products by schema.",
            "Price and stock with numeric constraints.",
          ],
        },
        hint: {
          ar: "‏z.array(ProductSchema).parse(body)‏.",
          en: "z.array(ProductSchema).parse(body).",
        },
        solution: {
          language: "typescript",
          code: "const ProductSchema = z.object({\n  id: z.number(), name: z.string().min(1),\n  price: z.number().nonnegative(), stock: z.number().int().nonnegative(),\n});\nz.array(ProductSchema).parse(await res.json());",
          explanation: {
            ar: "عقد قائمة منتجات كامل بفحص مخطط واحد.",
            en: "Complete product-list contract in one schema check.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سياق طلبات Playwright يختبر API بسرعة تكامل بلا متصفح.",
      "العقد حالة وشكل وقيم وأخطاء يبني عليها العملاء.",
      "المخطط يفحص شكلًا كاملًا بفحص واحد مقروء.",
      "إعداد بيانات الواجهة عبر API، والاختبار عند الطبقة المقصودة.",
    ],
    takeawaysEn: [
      "Playwright's request context tests APIs at integration speed, no browser.",
      "A contract is status, shape, values, and errors clients build on.",
      "A schema checks the whole shape in one readable check.",
      "Set up UI data via API; test at the intended layer.",
    ],
    glossary: [
      {
        term: "API Contract",
        termAr: "عقد واجهة API",
        definition: {
          ar: "مسارات وحالات وأشكال أجسام يبني عليها العملاء ويجب ثباتها.",
          en: "Routes, statuses, and body shapes clients build on, which must stay stable.",
        },
      },
      {
        term: "Schema Validation",
        termAr: "التحقق من المخطط",
        definition: {
          ar: "فحص شكل بيانات وأنواع حقولها وقيمها المسموحة آليًا.",
          en: "Automatically checking data shape, field types, and allowed values.",
        },
      },
      {
        term: "APIRequestContext",
        termAr: "سياق طلبات API",
        definition: {
          ar: "عميل HTTP في Playwright يشارك كوكيز السياق ومصادقته.",
          en: "Playwright's HTTP client sharing context cookies and authentication.",
        },
      },
      {
        term: "Authorization",
        termAr: "التفويض",
        definition: {
          ar: "هل هوية معروفة مسموح لها بهذا الفعل؟ رفضه 403.",
          en: "Whether a known identity may do this action; denial is 403.",
        },
      },
    ],
    code: 'const created = await (await request.post("/api/orders", {\n  data: { items: [{ productId: 1, qty: 1 }] },\n})).json();\nconst read = await (await request.get(`/api/orders/${created.id}`)).json();\nexpect(read.items).toHaveLength(1);\nconst cancelled = await request.post(`/api/orders/${created.id}/cancel`);\nexpect(cancelled.status()).toBe(200);\nconst after = await (await request.get(`/api/orders/${created.id}`)).json();\nexpect(after.status).toBe("cancelled");',
    quiz: [
      {
        questionAr: "استجابة 200 لكن حقل total أصبح نصًا. أي فحص يكشفه؟",
        questionEn:
          "Response 200 but total became a string. Which check catches it?",
        optionsAr: [
          "فحص رمز الحالة وحده",
          "لقطة شاشة للواجهة",
          "مخطط عقد يفرض total رقميًا",
          "عدّ طلبات الشبكة",
        ],
        optionsEn: [
          "Status code check alone",
          "A UI screenshot",
          "A contract schema requiring numeric total",
          "Counting network requests",
        ],
        answer: 2,
        explanationAr: "الشكل جزء من العقد كالحالة.",
        explanationEn: "Shape is part of the contract like status.",
      },
      {
        questionAr:
          "زائر بلا هوية يطلب طلبات محمية، وعميل يطلب طلب غيره. الرمزان؟",
        questionEn:
          "A guest without identity requests protected orders; a customer requests another's. Codes?",
        optionsAr: [
          "403 للاثنين دائمًا",
          "401 للاثنين دائمًا",
          "200 مع جسم فارغ للاثنين",
          "401 للزائر و403 أو 404 للعميل بحسب سياسة الإخفاء",
        ],
        optionsEn: [
          "403 for both always",
          "401 for both always",
          "200 with empty body for both",
          "401 for the guest, 403 or 404 for the customer per hiding policy",
        ],
        answer: 3,
        explanationAr: "هوية مفقودة غير صلاحية مرفوضة.",
        explanationEn: "Missing identity differs from denied permission.",
      },
      {
        questionAr: "رحلة إلغاء واجهة تحتاج طلبًا قائمًا. أسرع إعداد موثوق؟",
        questionEn:
          "A UI cancel journey needs an existing order. Fastest reliable setup?",
        optionsAr: [
          "إنشاء الطلب عبر API ثم اختبار الإلغاء في الواجهة",
          "نقر شراء كامل قبل كل تشغيل",
          "زرع صف قاعدة يدويًا بلا عقد",
          "تخطي الإعداد وافتراض طلب موجود",
        ],
        optionsEn: [
          "Create the order via API, then test cancellation in the UI",
          "Click a full purchase before every run",
          "Hand-plant a database row with no contract",
          "Skip setup and assume an order exists",
        ],
        answer: 0,
        explanationAr: "الإعداد بأسرع طبقة والاختبار عند المقصودة.",
        explanationEn: "Setup at the fastest layer, test at the intended one.",
      },
      {
        questionAr: "لماذا دورة حياة API كاملة أقوى من طلب منفرد؟",
        questionEn:
          "Why is a full API lifecycle stronger than a single request?",
        optionsAr: [
          "تستهلك شبكة أكثر فتبدو أعمق",
          "تكشف انتقالات حالة وحفظًا عبر خطوات متسلسلة",
          "تلغي الحاجة لمخطط عقد",
          "تعمل بلا مصادقة دائمًا",
        ],
        optionsEn: [
          "It consumes more network so looks deeper",
          "It reveals state transitions and persistence across sequential steps",
          "It removes the need for a contract schema",
          "It always works without authentication",
        ],
        answer: 1,
        explanationAr: "إنشاء وقراءة وإلغاء وقراءة تثبت انتقالًا محفوظًا.",
        explanationEn:
          "Create, read, cancel, read proves a persisted transition.",
      },
    ],
  },
];
