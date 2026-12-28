import type { CourseLesson } from "@/data/course-types";

export const testAutomationUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "network-mocking-route-interception",
    titleAr:
      "محاكاة الشبكة: اعتراض المسارات (Route Interception) وملفات HAR وحالات فشل واقعية",
    titleEn:
      "Network mocking: route interception, HAR files, and realistic failure states",
    summaryAr:
      "اعتراض طلبات المتصفح بـpage.route لترتيب نجاح وفشل وبطء وبيانات حدّية دون خادم حقيقي، تسجيل HAR وإعادته، وحدود المحاكاة حتى لا تختبر وهمًا منفصلًا عن عقد API الحقيقي.",
    summaryEn:
      "Intercepting browser requests with page.route to arrange success, failure, slowness, and edge data without a real server; recording and replaying HAR; and mocking limits so you never test an illusion detached from the real API contract.",
    duration: "90 دقيقة",
    source: "https://playwright.dev/docs/mock",
    prerequisitesAr: [
      "Playwright وAPI وعقود من الدروس السابقة.",
      "طلبات HTTP واستجابات JSON.",
    ],
    prerequisitesEn: [
      "Playwright, API, and contracts from previous lessons.",
      "HTTP requests and JSON responses.",
    ],
    objectivesAr: [
      "اعتراض مسار بـpage.route والرد ببيانات مصنوعة.",
      "ترتيب فشل خادم وبطء وقائمة فارغة حالات واجهة.",
      "تسجيل HAR من جلسة حقيقية وإعادة تشغيله حتميًا.",
      "تعديل استجابة حقيقية جزئيًا بدل استبدالها كاملة.",
      "ربط بدائل الشبكة بعقد API حتى لا تنحرف عن الحقيقي.",
    ],
    objectivesEn: [
      "Intercept a route with page.route and respond with fabricated data.",
      "Arrange server failure, slowness, and empty-list UI states.",
      "Record HAR from a real session and replay it deterministically.",
      "Modify a real response partially instead of replacing it wholly.",
      "Tie network doubles to the API contract so they never drift from reality.",
    ],
    explanationAr: [
      "اعتراض المسارات (Route Interception) يمسك طلبات المتصفح قبل الشبكة: page.route بنمط عنوان يرد ببيانات مصنوعة أو يجهض الطلب أو يعدّل استجابة حقيقية. به ترتّب حالات يستحيل طلبها من خادم حقيقي عند الحاجة: 500، قائمة فارغة، منتج أخير قطعة واحدة.",
      "حالات الواجهة الحدّية هي صيد المحاكاة: تحميل بطيء يعرض هيكلًا، فشل يعرض إعادة محاولة، فراغ يعرض دعوة إجراء. اختبارها بخادم حقيقي بطيء التجهيز وهش؛ باعتراض مسار تصبح فورية وحتمية.",
      "ملف HAR (HTTP Archive) تسجيل طلبات واستجابات جلسة حقيقية يعاد تشغيله بديلًا كاملًا للشبكة؛ مفيد لسيناريو معقد متعدد الطلبات، لكنه يشيخ مع تغير API ويحتاج تجديدًا دوريًا وتنقية أسرار قبل حفظه.",
      "خطر المحاكاة انحراف البديل عن العقد الحقيقي: واجهة تنجح على بيانات وهمية وتنكسر على الحقيقية. اربط البدائل بمخطط العقد نفسه، وأبقِ اختبارات API حقيقية ورحلات قليلة بلا محاكاة تحرس الحقيقة.",
    ],
    explanationEn: [
      "Route interception catches browser requests before the network: page.route with a URL pattern responds with fabricated data, aborts the request, or modifies a real response. It arranges states impossible to order from a real server on demand: a 500, an empty list, a last single item.",
      "Edge UI states are mocking's catch: slow loading shows a skeleton, failure shows retry, emptiness shows a call to action. Testing them with a real server is slow to arrange and brittle; with route interception they become instant and deterministic.",
      "A HAR file (HTTP Archive) records a real session's requests and responses, replayed as a full network double; useful for complex multi-request scenarios, but it ages as the API changes and needs periodic refresh and secret scrubbing before saving.",
      "Mocking's danger is double drift from the real contract: a UI passing on imaginary data and breaking on real. Tie doubles to the same contract schema, and keep real API tests plus a few unmocked journeys guarding truth.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة منتجات مصنوعة باعتراض مسار؛ الواجهة تعرضها دون خادم.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Playwright. (2) سطر فارغ. (3) اختبار قائمة منتجات ببيانات محاكاة. (4) نعترض أي طلب ينتهي بـ/api/products قبل الانتقال للصفحة. (5) نرد على الطلب المعترض بدل إرساله لخادم حقيقي. (6) جسم JSON بمنتج واحد مصنع: معرف واسم وسعر. (7) إغلاق رد الاعتراض. (8) إغلاق تسجيل المسار. (9) ننتقل لصفحة المنتجات فتطلب API فيعترضه بديلنا. (10) نتحقق أن المنتج المصنع ظهر في الواجهة. (11) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A fabricated product list via route interception; the UI shows it with no server.",
            "Line by line: (1) Import test and expect from Playwright. (2) A blank line. (3) A product-list test with mocked data. (4) Intercept any request ending /api/products before navigating. (5) Respond to the intercepted request instead of sending it to a real server. (6) JSON body with one fabricated product: id, name, price. (7) Close the interception response. (8) Close route registration. (9) Navigate to products; it requests the API and our double intercepts. (10) Verify the fabricated product appeared in the UI. (11) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "@playwright/test";\n\ntest("product list renders mocked products", async ({ page }) => {\n  await page.route("**/api/products", (route) =>\n    route.fulfill({\n      json: [{ id: 1, name: "كتاب TypeScript", price: 120 }],\n    }),\n  );\n  await page.goto("/products");\n  await expect(page.getByText("كتاب TypeScript")).toBeVisible();\n});',
          explanation: {
            ar: "اعتراض مسار قبل الانتقال ورد مصنع حتمي.",
            en: "Route interception before navigation with a deterministic fabricated response.",
          },
          expectedOutput: "✓ product list renders mocked products — 1 passed",
        },
      },
      {
        title: {
          ar: "حالات فشل وفراغ وبطء مرتبة",
          en: "Arranged failure, empty, and slow states",
        },
        paragraphs: {
          ar: [
            "رد 500 يختبر رسالة خطأ وزر إعادة، وقائمة فارغة تختبر حالة فراغ بدعوة إجراء، وتأخير رد يختبر هيكل تحميل. كل حالة سطر اعتراض واحد بدل تجهيز خادم معطوب.",
            "اختبر أن إعادة المحاولة بعد فشل تنجح بترتيب ردين متسلسلين: أول 500 ثم نجاح، فيثبت سلوك استرداد لا رسالة فقط.",
          ],
          en: [
            "A 500 response tests error message and retry button; an empty list tests the empty state with a call to action; a delayed response tests the loading skeleton. Each state is one interception line instead of arranging a broken server.",
            "Test that retry after failure succeeds by arranging two sequential responses: first 500, then success—proving recovery behavior, not just a message.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test("empty product list shows a call to action", async ({ page }) => {\n  await page.route("**/api/products", (route) => route.fulfill({ json: [] }));\n  await page.goto("/products");\n  await expect(page.getByText("لا منتجات بعد")).toBeVisible();\n  await expect(page.getByRole("link", { name: "تصفح الفئات" })).toBeVisible();\n});\n\ntest("server failure offers retry", async ({ page }) => {\n  await page.route("**/api/products", (route) =>\n    route.fulfill({ status: 500, json: { error: "down" } }),\n  );\n  await page.goto("/products");\n  await expect(page.getByRole("button", { name: "إعادة المحاولة" })).toBeVisible();\n});',
          explanation: {
            ar: "فراغ وفشل خادم مرتبان باعتراضين بسيطين.",
            en: "Empty and server-failure states arranged by two simple interceptions.",
          },
          expectedOutput: "حالتا فراغ وفشل مختبرتان حتميًا",
        },
        table: {
          title: {
            ar: "قرار: أي أسلوب محاكاة شبكة؟",
            en: "Decision: which network mocking style?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Situation", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حالة حدّية واحدة",
                "page.route برد مصنع",
                "تحكم فوري حتمي",
              ],
              cellsEn: [
                "One edge state",
                "page.route fabricated response",
                "Instant deterministic control",
              ],
            },
            {
              cellsAr: [
                "سيناريو متعدد الطلبات",
                "HAR مسجل منقى",
                "شبكة كاملة من جلسة حقيقية",
              ],
              cellsEn: [
                "Multi-request scenario",
                "Recorded scrubbed HAR",
                "Whole network from a real session",
              ],
            },
            {
              cellsAr: [
                "تعديل حقل في حقيقي",
                "route.fetch ثم تعديل",
                "وفاء عالٍ وتحكم حدّي",
              ],
              cellsEn: [
                "Modify a field in real data",
                "route.fetch then modify",
                "High fidelity, edge control",
              ],
            },
            {
              cellsAr: [
                "رحلة حرجة نهائية",
                "بلا محاكاة",
                "حقيقة كاملة تحرس العقد",
              ],
              cellsEn: [
                "Final critical journey",
                "No mocking",
                "Full truth guards the contract",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "HAR: تسجيل حقيقي وإعادة حتمية",
          en: "HAR: real recording, deterministic replay",
        },
        paragraphs: {
          ar: [
            "سجّل HAR من جلسة ضد بيئة اختبار حقيقية، نقّه من رموز وكوكيز، ثم أعد تشغيله بـrouteFromHAR فتصبح طلبات المتصفح كلها من التسجيل. سيناريو متعدد الطلبات معقد يصبح حتميًا سريعًا.",
            "HAR يشيخ: كل تغيير عقد API يبطل أجزاءه صامتًا. جدّده دوريًا من جلسة حقيقية، واعتبر فشل تجديده إشارة كسر عقد لا إزعاجًا.",
          ],
          en: [
            "Record HAR from a session against a real test environment, scrub tokens and cookies, then replay with routeFromHAR so all browser requests come from the recording. A complex multi-request scenario becomes fast and deterministic.",
            "HAR ages: every API contract change silently invalidates parts of it. Refresh it periodically from a real session, treating refresh failure as a contract-break signal, not a nuisance.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// تسجيل مرة من بيئة اختبار حقيقية ثم تنقية أسرار\n// await context.routeFromHAR("fixtures/store.har", { update: true });\n\ntest("checkout replays recorded network", async ({ page }) => {\n  await page.routeFromHAR("fixtures/store.har");\n  await page.goto("/checkout");\n  await expect(page.getByText("إتمام الشراء")).toBeVisible();\n});',
          explanation: {
            ar: "إعادة تشغيل شبكة مسجلة منقاة الأسرار.",
            en: "Replaying a recorded, secret-scrubbed network.",
          },
          expectedOutput: "رحلة حتمية من تسجيل حقيقي",
        },
      },
      {
        title: {
          ar: "تعديل جزئي وربط بالعقد ضد الانحراف",
          en: "Partial modification and contract tying against drift",
        },
        paragraphs: {
          ar: [
            "أحيانًا تريد استجابة حقيقية بسعر معدّل فقط: اجلب الأصلية بـroute.fetch وعدّل حقلًا ورد بها. وفاء عالٍ مع تحكم بالحالة الحدّية، بدل بديل كامل ينحرف.",
            "تحقق أن بيانات بدائلك تطابق مخطط العقد نفسه المستخدم في اختبارات API؛ بديل يخالف المخطط يفشل فورًا بدل تعليم الواجهة وهمًا.",
          ],
          en: [
            "Sometimes you want a real response with only a price changed: fetch the original with route.fetch, modify a field, and fulfill with it. High fidelity with edge-case control, instead of a wholly drifting double.",
            "Verify your doubles' data matches the same contract schema used in API tests; a double violating the schema fails immediately instead of teaching the UI an illusion.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'await page.route("**/api/products/1", async (route) => {\n  const response = await route.fetch();\n  const product = await response.json();\n  product.price = 1; // حالة حدّية: سعر رمزي\n  await route.fulfill({ response, json: product });\n});',
          explanation: {
            ar: "استجابة حقيقية معدلة الحقل فقط لحالة حدّية.",
            en: "Real response with one field modified for an edge case.",
          },
          expectedOutput: "وفاء حقيقي مع تحكم حدّي دقيق",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محاكاة كاملة بلا حقيقة تحرسها",
            en: "Warning: full mocking with no truth guarding it",
          },
          body: {
            ar: "مجموعة كلها بدائل تنجح على وهم. أبقِ اختبارات API حقيقية ورحلات قليلة بلا اعتراض تحرس العقد الفعلي.",
            en: "An all-doubles suite passes on illusion. Keep real API tests and a few uninterrupted journeys guarding the actual contract.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتراض بعد الانتقال",
          en: "Mistake: intercepting after navigation",
        },
        body: {
          ar: "الطلب الأول فات الاعتراض فوصل خادمًا حقيقيًا؛ سجّل المسار قبل goto دائمًا.",
          en: "The first request missed interception and hit a real server; register the route before goto always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: HAR بأسرار جلسة",
          en: "Mistake: HAR with session secrets",
        },
        body: {
          ar: "تسجيل فيه كوكيز ورموز حية تسريب اعتماد؛ نقّه قبل الحفظ والمشاركة.",
          en: "A recording with live cookies and tokens leaks credentials; scrub before saving and sharing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بديل منحرف عن العقد",
          en: "Mistake: a double drifting from the contract",
        },
        body: {
          ar: "بيانات وهمية بشكل قديم تعلّم الواجهة كذبة؛ اربط البدائل بمخطط العقد.",
          en: "Imaginary data in an old shape teaches the UI a lie; tie doubles to the contract schema.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة محاولة تنجح",
          en: "Exercise: retry that succeeds",
        },
        prompt: {
          ar: "رتّب فشل 500 أولًا ثم نجاحًا، واختبر نقر إعادة المحاولة يعرض المنتجات.",
          en: "Arrange a 500 first then success, and test clicking retry shows the products.",
        },
        requirements: {
          ar: ["عداد طلبات في معالج المسار.", "تحقق من ظهور منتج بعد إعادة."],
          en: [
            "A request counter in the route handler.",
            "Verify a product appears after retry.",
          ],
        },
        hint: {
          ar: "متغير attempts يزيد كل طلب ويبدل الرد.",
          en: "An attempts variable increments per request and switches the response.",
        },
        solution: {
          language: "typescript",
          code: 'let attempts = 0;\nawait page.route("**/api/products", (route) => {\n  attempts += 1;\n  return attempts === 1\n    ? route.fulfill({ status: 500, json: { error: "down" } })\n    : route.fulfill({ json: [{ id: 1, name: "كتاب TypeScript", price: 120 }] });\n});\nawait page.goto("/products");\nawait page.getByRole("button", { name: "إعادة المحاولة" }).click();\nawait expect(page.getByText("كتاب TypeScript")).toBeVisible();',
          explanation: {
            ar: "استرداد بعد فشل مرتب بردين متسلسلين.",
            en: "Recovery after failure arranged by two sequential responses.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطء يعرض هيكل تحميل",
          en: "Exercise: slowness shows a loading skeleton",
        },
        prompt: {
          ar: "أخّر رد منتجات ثانية باعتراض، واختبر ظهور مؤشر تحميل ثم المنتجات.",
          en: "Delay the products response by a second via interception; test a loading indicator then products appear.",
        },
        requirements: {
          ar: ["تأخير داخل معالج المسار.", "تحقق تحميل قبل اكتمال الرد."],
          en: [
            "Delay inside the route handler.",
            "Verify loading before the response completes.",
          ],
        },
        hint: {
          ar: "‏await new Promise(r => setTimeout(r, 1000))‏ داخل المعالج.",
          en: "await new Promise(r => setTimeout(r, 1000)) inside the handler.",
        },
        solution: {
          language: "typescript",
          code: 'await page.route("**/api/products", async (route) => {\n  await new Promise((r) => setTimeout(r, 1000));\n  await route.fulfill({ json: [{ id: 1, name: "كتاب TypeScript", price: 120 }] });\n});\nawait page.goto("/products");\nawait expect(page.getByRole("status", { name: "جارٍ التحميل" })).toBeVisible();\nawait expect(page.getByText("كتاب TypeScript")).toBeVisible();',
          explanation: {
            ar: "بطء مرتب يختبر حالة تحميل ميسّرة.",
            en: "Arranged slowness testing an accessible loading state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اعتراض المسارات يرتب فشلًا وفراغًا وبطئًا حتميًا فورًا.",
      "HAR شبكة مسجلة حقيقية تحتاج تنقية أسرار وتجديدًا.",
      "تعديل جزئي لاستجابة حقيقية وفاء مع تحكم حدّي.",
      "اربط البدائل بمخطط العقد وأبقِ حقيقة تحرسها.",
    ],
    takeawaysEn: [
      "Route interception arranges failure, emptiness, and slowness deterministically.",
      "HAR is a recorded real network needing secret scrubbing and refresh.",
      "Partial modification of a real response is fidelity with edge control.",
      "Tie doubles to the contract schema and keep truth guarding them.",
    ],
    glossary: [
      {
        term: "Route Interception",
        termAr: "اعتراض المسارات",
        definition: {
          ar: "مسك طلبات المتصفح قبل الشبكة والرد أو الإجهاض أو التعديل.",
          en: "Catching browser requests before the network to respond, abort, or modify.",
        },
      },
      {
        term: "HAR",
        termAr: "أرشيف HTTP",
        definition: {
          ar: "تسجيل طلبات واستجابات جلسة يعاد تشغيله بديل شبكة.",
          en: "A recording of session requests and responses replayed as a network double.",
        },
      },
      {
        term: "Empty State",
        termAr: "حالة الفراغ",
        definition: {
          ar: "واجهة قائمة بلا عناصر بدعوة إجراء واضحة بدل فراغ صامت.",
          en: "A list UI with no items and a clear call to action instead of silent blankness.",
        },
      },
      {
        term: "Contract Drift",
        termAr: "انحراف العقد",
        definition: {
          ar: "ابتعاد بديل اختبار تدريجيًا عن شكل API الحقيقي.",
          en: "A test double gradually diverging from the real API shape.",
        },
      },
    ],
    code: 'test("empty product list shows a call to action", async ({ page }) => {\n  await page.route("**/api/products", (route) => route.fulfill({ json: [] }));\n  await page.goto("/products");\n  await expect(page.getByText("لا منتجات بعد")).toBeVisible();\n  await expect(page.getByRole("link", { name: "تصفح الفئات" })).toBeVisible();\n});\n\ntest("server failure offers retry", async ({ page }) => {\n  await page.route("**/api/products", (route) =>\n    route.fulfill({ status: 500, json: { error: "down" } }),\n  );\n  await page.goto("/products");\n  await expect(page.getByRole("button", { name: "إعادة المحاولة" })).toBeVisible();\n});',
    quiz: [
      {
        questionAr: "تريد اختبار رسالة خطأ عند 500 دون خادم معطوب. الأداة؟",
        questionEn:
          "You want to test the error message on 500 without a broken server. Tool?",
        optionsAr: [
          "إيقاف خادم الإنتاج مؤقتًا",
          "انتظار عطل حقيقي وتصويره",
          "حذف معالجة الخطأ من الواجهة",
          "اعتراض مسار يرد 500 حتميًا",
        ],
        optionsEn: [
          "Temporarily stopping the production server",
          "Waiting for a real outage and screenshotting it",
          "Removing error handling from the UI",
          "Route interception responding 500 deterministically",
        ],
        answer: 3,
        explanationAr: "حالة فشل مرتبة باعتراض واحد.",
        explanationEn: "A failure state arranged by one interception.",
      },
      {
        questionAr: "اعتراض سُجّل بعد goto فلم يعمل على الطلب الأول. السبب؟",
        questionEn:
          "Interception registered after goto missed the first request. Cause?",
        optionsAr: [
          "الطلب انطلق قبل تسجيل المسار فوصل خادمًا حقيقيًا",
          "نمط العنوان يحتاج نجمة إضافية دائمًا",
          "المتصفح يرفض الاعتراض بعد أول صفحة",
          "يلزم إعادة تثبيت Playwright",
        ],
        optionsEn: [
          "The request fired before route registration and hit a real server",
          "The URL pattern always needs an extra star",
          "The browser refuses interception after the first page",
          "Playwright must be reinstalled",
        ],
        answer: 0,
        explanationAr: "سجّل المسار قبل الانتقال دائمًا.",
        explanationEn: "Always register the route before navigating.",
      },
      {
        questionAr: "خطر مجموعة واجهة كلها محاكاة شبكة؟",
        questionEn: "Danger of an all-network-mocked UI suite?",
        optionsAr: [
          "تصبح أسرع من اللازم فتخفي بطئًا",
          "تنجح على وهم منحرف عن عقد API الحقيقي",
          "المتصفح يرفض الردود المصنوعة",
          "تلغي الحاجة لمحددات دور",
        ],
        optionsEn: [
          "It becomes too fast, hiding slowness",
          "It passes on an illusion drifted from the real API contract",
          "The browser refuses fabricated responses",
          "It removes the need for role locators",
        ],
        answer: 1,
        explanationAr: "حقيقة قليلة تحرس بدائل كثيرة.",
        explanationEn: "A little truth guards many doubles.",
      },
      {
        questionAr: "ملف HAR قبل حفظه في المستودع يحتاج؟",
        questionEn: "A HAR file before saving to the repository needs?",
        optionsAr: [
          "ضغطًا فقط لتقليل الحجم",
          "تسمية بتاريخ اليوم فقط",
          "تنقية كوكيز ورموز جلسة وتجديد دوري مع تغير العقد",
          "لا شيء، التسجيل آمن بطبيعته",
        ],
        optionsEn: [
          "Only compression to reduce size",
          "Only naming it with today's date",
          "Scrubbing session cookies and tokens, periodic refresh as the contract changes",
          "Nothing; recordings are inherently safe",
        ],
        answer: 2,
        explanationAr: "HAR فيه اعتماد حي وشكل يشيخ.",
        explanationEn: "HAR holds live credentials and an aging shape.",
      },
    ],
  },
  {
    slug: "visual-regression-accessibility-axe",
    titleAr: "الانحدار البصري (Visual Regression) وإمكانية الوصول بـaxe",
    titleEn: "Visual regression and accessibility with axe",
    summaryAr:
      "لقطات مرجعية تكشف كسر تخطيط صامتًا، إدارة فروق مقصودة وتحديث لقطات بمراجعة، فحص إمكانية وصول آلي بـaxe لتباين وتسميات وأدوار، وحدود الأتمتة أمام اختبار قارئ شاشة بشري.",
    summaryEn:
      "Reference screenshots revealing silent layout breaks, managing intentional differences and reviewed snapshot updates, automated accessibility checking with axe for contrast, labels, and roles, and automation limits before human screen-reader testing.",
    duration: "85 دقيقة",
    source: "https://playwright.dev/docs/test-snapshots",
    prerequisitesAr: [
      "Playwright ومحددات ميسّرة من الدروس السابقة.",
      "CSS وتخطيط أساسي.",
    ],
    prerequisitesEn: [
      "Playwright and accessible locators from previous lessons.",
      "Basic CSS and layout.",
    ],
    objectivesAr: [
      "التقاط لقطة مرجعية ومقارنتها بـtoHaveScreenshot.",
      "تثبيت مصادر تذبذب بصري: خطوط وحركة وبيانات متغيرة.",
      "مراجعة فرق بصري وتحديث لقطة مقصودًا بوعي.",
      "فحص إمكانية وصول بـaxe وقراءة انتهاكاتها وتصنيفها.",
      "معرفة ما لا تكشفه الأتمتة ويحتاج قارئ شاشة بشريًا.",
    ],
    objectivesEn: [
      "Capture a reference screenshot and compare with toHaveScreenshot.",
      "Stabilize visual flakiness sources: fonts, animation, changing data.",
      "Review a visual diff and update a snapshot deliberately.",
      "Check accessibility with axe; read and classify its violations.",
      "Know what automation cannot reveal, needing a human screen reader.",
    ],
    explanationAr: [
      "الانحدار البصري (Visual Regression) يقارن لقطة حالية بمرجعية معتمدة بكسلًا ببكسل بهامش سماح، فيكشف زرًا انزاح أو نصًا فاض أو لونًا انقلب مما لا تراه ادعاءات DOM. لقطات مكونات وصفات حرجة، لا كل صفحة بكل حالة.",
      "تذبذب بصري من خطوط تُحمّل متأخرًا وحركة (Animation) وبيانات زمنية كتاريخ اليوم وإعلانات عشوائية. ثبّت: عطّل الحركة، انتظر خطوطًا، جمّد تاريخًا، واخفِ عناصر متغيرة بقناع (Mask) قبل اللقطة.",
      "تحديث لقطة قرار مراجعة لا زر هروب: افتح صورة الفرق، تأكد أن التغيير مقصود ومحسّن، ثم حدّث المرجعية وضمّنها مراجعة الكود. تحديث أعمى عند كل فشل يحوّل الاختبار لختم مطاطي.",
      "‏axe‏ محرك فحص إمكانية وصول (Accessibility) آلي يكشف تباينًا ضعيفًا وحقولًا بلا تسمية وصورًا بلا نص بديل وأدوارًا خاطئة. يكشف نسبة معتبرة آليًا لكنه لا يحكم ترتيب تركيز منطقيًا أو معنى نص بديل؛ قارئ شاشة بشري يكمل.",
    ],
    explanationEn: [
      "Visual regression compares a current screenshot with an approved reference pixel by pixel within tolerance, revealing a shifted button, overflowing text, or flipped color that DOM assertions cannot see. Snapshots for critical components and pages, not every page in every state.",
      "Visual flakiness comes from late-loading fonts, animation, time data like today's date, and random ads. Stabilize: disable animation, await fonts, freeze the date, and mask changing elements before the shot.",
      "Updating a snapshot is a review decision, not an escape button: open the diff image, confirm the change is intentional and improving, then update the reference inside code review. Blind updating on every failure turns the test into a rubber stamp.",
      "axe is an automated accessibility engine revealing weak contrast, unlabeled fields, images without alt text, and wrong roles. It catches a substantial share automatically but cannot judge logical focus order or alt-text meaning; a human screen reader completes it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "لقطة بطاقة منتج مرجعية؛ أول تشغيل ينشئها وتالٍ يقارن بها.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Playwright. (2) سطر فارغ. (3) اختبار مظهر بطاقة منتج معتمد. (4) انتقال لصفحة منتج محدد ببيانات ثابتة. (5) نحدد البطاقة بدور مقال واسمها؛ لقطة مكون لا صفحة كاملة. (6) ادعاء لقطة يقارن بالمرجعية product-card.png أو ينشئها أول مرة. (7) تعطيل الحركة يثبّت اللقطة من تذبذب انتقالات. (8) إغلاق خيارات اللقطة. (9) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A reference product-card screenshot; first run creates it, later runs compare.",
            "Line by line: (1) Import test and expect from Playwright. (2) A blank line. (3) An approved product-card appearance test. (4) Navigate to a specific product page with fixed data. (5) Locate the card by article role and name; a component shot, not full page. (6) Screenshot assertion comparing with reference product-card.png or creating it first time. (7) Disabling animation stabilizes the shot against transition flakiness. (8) Close screenshot options. (9) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "@playwright/test";\n\ntest("product card looks as approved", async ({ page }) => {\n  await page.goto("/products/1");\n  const card = page.getByRole("article", { name: "كتاب TypeScript" });\n  await expect(card).toHaveScreenshot("product-card.png", {\n    animations: "disabled",\n  });\n});',
          explanation: {
            ar: "لقطة مكون مرجعية بحركة معطلة وبيانات ثابتة.",
            en: "Reference component screenshot with animation disabled and fixed data.",
          },
          expectedOutput:
            "✓ product card looks as approved — لقطة مطابقة للمرجعية",
        },
      },
      {
        title: {
          ar: "تثبيت اللقطة: خطوط وتاريخ وقناع",
          en: "Stabilizing the shot: fonts, date, and mask",
        },
        paragraphs: {
          ar: [
            "انتظر تحميل خطوط ويب قبل اللقطة، وجمّد ساعة المتصفح لتاريخ ثابت، واخفِ بقناع عناصر متغيرة كعداد زوار أو إعلان. لقطة تتذبذب بلا تغيير كود تدمر ثقة الفريق كاختبار متقلب تمامًا.",
            "بيئة لقطات موحدة: نظام ومتصفح وخطوط في CI كما المرجعية، فاختلاف تصيير منصات يصنع فروقًا وهمية. لقطات منفصلة لكل منصة عند الحاجة.",
          ],
          en: [
            "Await web-font loading before the shot, freeze the browser clock to a fixed date, and mask changing elements like a visitor counter or ad. A shot flaking without code change destroys team trust exactly like a flaky test.",
            "Unified snapshot environment: OS, browser, and fonts in CI as the reference, since platform rendering differences create imaginary diffs. Separate snapshots per platform when needed.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'await page.clock.setFixedTime(new Date("2026-01-01T10:00:00Z"));\nawait page.evaluate(() => document.fonts.ready);\nawait expect(page).toHaveScreenshot("home.png", {\n  animations: "disabled",\n  mask: [page.getByTestId("visitor-counter")],\n});',
          explanation: {
            ar: "تاريخ مجمد وخطوط جاهزة وقناع عنصر متغير.",
            en: "Frozen date, ready fonts, and a mask over a changing element.",
          },
          expectedOutput: "لقطة مستقرة قابلة لإعادة الإنتاج",
        },
        table: {
          title: {
            ar: "قرار: لقطة أم ادعاء DOM أم axe؟",
            en: "Decision: screenshot, DOM assertion, or axe?",
          },
          headers: {
            ar: ["الخطر", "الأداة", "لماذا"],
            en: ["Risk", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تخطيط انزاح أو فاض",
                "لقطة مرجعية",
                "بكسلات تكشف ما لا يراه DOM",
              ],
              cellsEn: [
                "Layout shifted or overflowed",
                "Reference screenshot",
                "Pixels reveal what DOM cannot",
              ],
            },
            {
              cellsAr: ["عدد سلة خاطئ", "ادعاء DOM", "قيمة دقيقة لا مظهر"],
              cellsEn: [
                "Wrong cart count",
                "DOM assertion",
                "Exact value, not appearance",
              ],
            },
            {
              cellsAr: [
                "تباين أو تسمية مفقودة",
                "axe",
                "قواعد WCAG آلية مصنفة",
              ],
              cellsEn: [
                "Contrast or missing label",
                "axe",
                "Automated classified WCAG rules",
              ],
            },
            {
              cellsAr: [
                "ترتيب تركيز مربك",
                "قارئ شاشة بشري",
                "حكم تجربة لا قاعدة آلية",
              ],
              cellsEn: [
                "Confusing focus order",
                "Human screen reader",
                "Experience judgment, not an automated rule",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فرق بصري: مراجعة قبل تحديث",
          en: "Visual diff: review before updating",
        },
        paragraphs: {
          ar: [
            "عند فشل لقطة افتح صور: مرجعية وحالية وفرق مظلل. زر انزاح فوق نص عطل، ولون علامة جديد مقصود تحسين. قرارك موثق في مراجعة الكود مع اللقطة المحدثة نفسها، فيراها المراجع لا يصدق وصفك.",
            "هامش سماح بكسلات صغير يمتص تصييرًا طفيفًا، لكن هامشًا واسعًا يبتلع كسرًا حقيقيًا. اضبطه بأصغر قيمة مستقرة في بيئتك.",
          ],
          en: [
            "On snapshot failure open the images: reference, actual, highlighted diff. A button shifted over text is a defect; a new brand color is intentional improvement. Your decision is documented in code review with the updated snapshot itself, seen by the reviewer, not taken on your word.",
            "A small pixel tolerance absorbs minor rendering variance, but a wide one swallows real breaks. Tune it to the smallest stable value in your environment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx playwright test visual.spec.ts\n# فشل: فرق 1.8% في product-card.png — افتح تقرير الفرق\nnpx playwright show-report\n# بعد تأكد قصد التغيير فقط:\nnpx playwright test visual.spec.ts --update-snapshots",
          explanation: {
            ar: "فرق يُراجع بصريًا قبل أي تحديث مرجعية.",
            en: "A diff reviewed visually before any reference update.",
          },
          expectedOutput: "قرار تحديث موثق بمراجعة فرق حقيقية",
        },
      },
      {
        title: {
          ar: "axe: فحص إمكانية وصول آلي",
          en: "axe: automated accessibility checking",
        },
        paragraphs: {
          ar: [
            "‏AxeBuilder‏ يحلّل الصفحة بقواعد WCAG ويعيد انتهاكات مصنفة خطورة بعناصرها وشرح إصلاحها. شغّله على صفحات حرجة وحالات مفتوحة كحوار وقائمة، فحالة مغلقة تخفي انتهاكات تظهر عند الفتح.",
            "انتهاكات صفر هدف بوابة، لكن استثناءات موثقة مؤقتة بتاريخ إصلاح أفضل من تعطيل الفحص كله. وفحص آلي ناجح لا يعني تجربة قارئ شاشة جيدة؛ اختبر بشريًا دوريًا.",
          ],
          en: [
            "AxeBuilder analyzes the page against WCAG rules, returning violations classified by severity with elements and fix guidance. Run it on critical pages and open states like dialogs and menus, since a closed state hides violations appearing on open.",
            "Zero violations is the gate target, but documented temporary exceptions with fix dates beat disabling the whole check. A passing automated scan does not mean a good screen-reader experience; test humanly periodically.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import AxeBuilder from "@axe-core/playwright";\n\ntest("checkout page has no accessibility violations", async ({ page }) => {\n  await page.goto("/checkout");\n  const results = await new AxeBuilder({ page })\n    .withTags(["wcag2a", "wcag2aa"])\n    .analyze();\n  expect(results.violations).toEqual([]);\n});',
          explanation: {
            ar: "فحص axe بقواعد WCAG على صفحة إتمام شراء.",
            en: "axe check with WCAG rules on the checkout page.",
          },
          expectedOutput: "✓ no accessibility violations — انتهاكات صفر",
        },
      },
      {
        title: {
          ar: "حدود الأتمتة: قارئ شاشة بشري يكمل",
          en: "Automation limits: a human screen reader completes it",
        },
        paragraphs: {
          ar: [
            "‏axe‏ لا يحكم: هل ترتيب التركيز منطقي لرحلة شراء؟ هل نص بديل صورة ذو معنى أم «صورة1»؟ هل رسالة خطأ تُعلن لقارئ شاشة عند ظهورها؟ جلسة NVDA أو VoiceOver دورية على رحلات حرجة تجيب.",
            "لوحة مفاتيح وحدها اختبار بشري سريع: تنقل بـTab عبر إتمام شراء كامل دون فأرة، وكل عنصر تفاعلي يجب بلوغه ورؤية تركيزه.",
          ],
          en: [
            "axe cannot judge: is focus order logical for a purchase journey? Is image alt text meaningful or 'image1'? Is an error message announced to a screen reader when it appears? A periodic NVDA or VoiceOver session on critical journeys answers.",
            "Keyboard alone is a fast human test: Tab through a complete checkout without a mouse; every interactive element must be reachable with visible focus.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "فحص بشري دوري لرحلة شراء:\n- Tab من أول الصفحة حتى تأكيد الطلب بلا فأرة\n- قارئ شاشة: عناوين وأزرار ورسائل خطأ معلنة\n- تكبير 200%: لا نص مقصوص أو متداخل",
          explanation: {
            ar: "قائمة فحص بشرية تكمل أتمتة axe واللقطات.",
            en: "Human checklist completing axe and snapshot automation.",
          },
          expectedOutput: "إمكانية وصول آلية وبشرية معًا",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحديث لقطات أعمى",
            en: "Warning: blind snapshot updating",
          },
          body: {
            ar: "تشغيل --update-snapshots عند كل فشل دون فتح الفرق يحوّل الحارس لختم مطاطي يمرر كل كسر بصري.",
            en: "Running --update-snapshots on every failure without opening the diff turns the guard into a rubber stamp passing every visual break.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطة صفحة كاملة ببيانات متغيرة",
          en: "Mistake: full-page shot with changing data",
        },
        body: {
          ar: "تاريخ وإعلانات تذبذب كل تشغيل؛ مكونات ثابتة وقناع وتجميد زمن.",
          en: "Date and ads flake every run; fixed components, mask, and frozen time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث مرجعية دون مراجعة فرق",
          en: "Mistake: updating reference without diff review",
        },
        body: {
          ar: "كسر بصري يُعتمد مرجعًا جديدًا صامتًا؛ افتح الفرق وقرر بوعي.",
          en: "A visual break silently becomes the new reference; open the diff and decide deliberately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: axe ناجح يعني ميسّر تمامًا",
          en: "Mistake: passing axe means fully accessible",
        },
        body: {
          ar: "ترتيب تركيز ومعنى بديل وإعلان أخطاء تحتاج بشرًا وقارئ شاشة.",
          en: "Focus order, alt meaning, and error announcement need humans and a screen reader.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لقطة حوار كوبون",
          en: "Exercise: coupon dialog snapshot",
        },
        prompt: {
          ar: "افتح حوار كوبون والتقط لقطته بحركة معطلة، واشرح تثبيتاتك ضد التذبذب.",
          en: "Open a coupon dialog and snapshot it with animation disabled; explain your anti-flake stabilizations.",
        },
        requirements: {
          ar: ["لقطة مكون حوار لا صفحة كاملة.", "حركة معطلة وبيانات ثابتة."],
          en: [
            "Dialog component shot, not full page.",
            "Animation disabled, fixed data.",
          ],
        },
        hint: {
          ar: "دور حوار dialog يحدد المكون بدقة.",
          en: "The dialog role locates the component precisely.",
        },
        solution: {
          language: "typescript",
          code: 'await page.getByRole("button", { name: "لدي كوبون" }).click();\nconst dialog = page.getByRole("dialog", { name: "تطبيق كوبون" });\nawait expect(dialog).toHaveScreenshot("coupon-dialog.png", {\n  animations: "disabled",\n});',
          explanation: {
            ar: "حوار مفتوح ملقوط بمكونه وحركة مثبتة.",
            en: "Open dialog snapshotted by component with stabilized animation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح انتهاك axe",
          en: "Exercise: fix an axe violation",
        },
        prompt: {
          ar: "انتهاك: حقل بريد بلا تسمية. أصلح HTML ثم أعد فحص axe حتى صفر انتهاكات.",
          en: "Violation: email field without a label. Fix the HTML, then rerun axe to zero violations.",
        },
        requirements: {
          ar: ["تسمية مرتبطة بمعرف الحقل.", "فحص axe بعد الإصلاح."],
          en: ["Label associated by field id.", "axe check after the fix."],
        },
        hint: {
          ar: "‏label for‏ يطابق ‎input id‎.",
          en: "label for matches input id.",
        },
        solution: {
          language: "html",
          code: '<label for="email">البريد الإلكتروني</label>\n<input id="email" type="email" autocomplete="email" />',
          explanation: {
            ar: "تسمية مرتبطة تصلح انتهاكًا وتخدم قارئ شاشة واختبارًا.",
            en: "Associated label fixing a violation, serving screen reader and test alike.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اللقطة المرجعية تكشف كسر تخطيط صامتًا بالبكسل.",
      "ثبّت خطوطًا وحركة وتاريخًا وقناعًا ضد التذبذب.",
      "تحديث لقطة قرار مراجعة فرق لا زر هروب.",
      "axe آلي قوي وقارئ شاشة بشري يكمله دوريًا.",
    ],
    takeawaysEn: [
      "A reference screenshot reveals silent layout breaks by pixel.",
      "Stabilize fonts, animation, date, and mask against flakiness.",
      "Updating a snapshot is a diff-review decision, not an escape button.",
      "axe is strong automation; a human screen reader completes it periodically.",
    ],
    glossary: [
      {
        term: "Visual Regression",
        termAr: "الانحدار البصري",
        definition: {
          ar: "مقارنة لقطة حالية بمرجعية معتمدة لكشف كسر تخطيط.",
          en: "Comparing a current screenshot with an approved reference to reveal layout breaks.",
        },
      },
      {
        term: "Snapshot",
        termAr: "اللقطة المرجعية",
        definition: {
          ar: "صورة معتمدة يقارن بها كل تشغيل لاحق بهامش سماح.",
          en: "An approved image each later run compares against within tolerance.",
        },
      },
      {
        term: "Mask",
        termAr: "القناع",
        definition: {
          ar: "إخفاء عنصر متغير من لقطة لمنع تذبذبها.",
          en: "Hiding a changing element from a screenshot to prevent its flakiness.",
        },
      },
      {
        term: "WCAG",
        termAr: "إرشادات إمكانية الوصول",
        definition: {
          ar: "معايير وصول محتوى ويب لتباين وتسميات وأدوار وتركيز.",
          en: "Web content accessibility standards for contrast, labels, roles, and focus.",
        },
      },
    ],
    code: 'await page.clock.setFixedTime(new Date("2026-01-01T10:00:00Z"));\nawait page.evaluate(() => document.fonts.ready);\nawait expect(page).toHaveScreenshot("home.png", {\n  animations: "disabled",\n  mask: [page.getByTestId("visitor-counter")],\n});',
    quiz: [
      {
        questionAr: "لقطة تفشل كل يوم بتاريخ متغير في تذييل. الإصلاح؟",
        questionEn:
          "A screenshot fails daily from a changing footer date. Fix?",
        optionsAr: [
          "تجميد ساعة أو قناع عنصر التاريخ أو لقطة مكون ثابت",
          "تحديث لقطة يوميًا تلقائيًا",
          "هامش سماح 50% يبتلع كل شيء",
          "حذف كل اللقطات نهائيًا",
        ],
        optionsEn: [
          "Freeze the clock, mask the date element, or snapshot a fixed component",
          "Auto-update the snapshot daily",
          "50% tolerance swallowing everything",
          "Delete all snapshots permanently",
        ],
        answer: 0,
        explanationAr: "تثبيت مصدر التذبذب لا مطاردته.",
        explanationEn: "Stabilize the flakiness source, do not chase it.",
      },
      {
        questionAr: "فرق لقطة يظهر زرًا فوق نص. التصرف الصحيح؟",
        questionEn: "A snapshot diff shows a button over text. Correct action?",
        optionsAr: [
          "تحديث لقطة واعتماد الكسر مرجعًا",
          "إصلاح التخطيط؛ لا تحديث مرجعية لكسر بصري",
          "زيادة هامش حتى يختفي الفرق",
          "إخفاء الزر بقناع دائم",
        ],
        optionsEn: [
          "Update the snapshot, approving the break as reference",
          "Fix the layout; never update the reference to a visual break",
          "Raise tolerance until the diff vanishes",
          "Mask the button permanently",
        ],
        answer: 1,
        explanationAr: "الفرق حارس يكشف عطلًا لا إزعاجًا يسكّت.",
        explanationEn:
          "The diff is a guard revealing a defect, not noise to silence.",
      },
      {
        questionAr: "axe صفر انتهاكات لكن ترتيب Tab يقفز عشوائيًا. الاستنتاج؟",
        questionEn:
          "axe reports zero violations but Tab order jumps randomly. Conclusion?",
        optionsAr: [
          "الصفحة ميسّرة تمامًا بشهادة axe",
          "axe معطوب ويجب حذفه",
          "أتمتة ناجحة وتجربة بشرية ناقصة؛ فحص لوحة وقارئ شاشة",
          "ترتيب التركيز لا يهم مستخدمًا",
        ],
        optionsEn: [
          "Fully accessible by axe certificate",
          "axe is broken and must be removed",
          "Automation passes, human experience lacking; keyboard and screen-reader check needed",
          "Focus order matters to no user",
        ],
        answer: 2,
        explanationAr: "قواعد آلية لا تحكم تجربة كاملة.",
        explanationEn: "Automated rules do not judge a complete experience.",
      },
      {
        questionAr: "أين تلتقط لقطات مرجعية بأعلى قيمة؟",
        questionEn: "Where do reference snapshots give highest value?",
        optionsAr: [
          "كل صفحة بكل حالة وبيانات حية متغيرة",
          "صفحات نصية ثابتة فقط",
          "لقطات بلا مراجعة فرق أبدًا",
          "مكونات وصفحات حرجة ببيانات ثابتة مستقرة",
        ],
        optionsEn: [
          "Every page in every state with live changing data",
          "Static text pages only",
          "Snapshots never diff-reviewed",
          "Critical components and pages with fixed stable data",
        ],
        answer: 3,
        explanationAr: "قيمة مركزة مستقرة أفضل من حجم متذبذب.",
        explanationEn: "Focused stable value beats flaking volume.",
      },
    ],
  },
  {
    slug: "cross-browser-mobile-emulation-devices",
    titleAr:
      "متصفحات متعددة ومحاكاة جوال (Mobile Emulation): أجهزة وأذونات وموقع جغرافي",
    titleEn:
      "Cross-browser and mobile emulation: devices, permissions, and geolocation",
    summaryAr:
      "تشغيل رحلات على Chromium وFirefox وWebKit بمشاريع تهيئة، محاكاة أجهزة جوال بمنفذ عرض ولمس ووكيل مستخدم، أذونات وموقع جغرافي وساعة، وحدود المحاكاة أمام جهاز حقيقي لاحقًا.",
    summaryEn:
      "Running journeys on Chromium, Firefox, and WebKit via config projects; emulating mobile devices with viewport, touch, and user agent; permissions, geolocation, and clock; and emulation limits before real devices later.",
    duration: "85 دقيقة",
    source: "https://playwright.dev/docs/emulation",
    prerequisitesAr: [
      "رحلات Playwright ولقطات ووصول من الدروس السابقة.",
      "تصميم متجاوب ومنفذ عرض أساسي.",
    ],
    prerequisitesEn: [
      "Playwright journeys, snapshots, and accessibility from previous lessons.",
      "Responsive design and viewport basics.",
    ],
    objectivesAr: [
      "تهيئة مشاريع متصفحات ثلاثة وتشغيل رحلات عليها.",
      "محاكاة جهاز جوال بمنفذ ولمس وكثافة بكسل.",
      "منح أذونات وموقع جغرافي مصنع لسياق اختبار.",
      "اختبار تخطيط متجاوب عند نقاط كسر حرجة.",
      "معرفة حدود المحاكاة ومتى يلزم جهاز حقيقي.",
    ],
    objectivesEn: [
      "Configure three browser projects and run journeys on them.",
      "Emulate a mobile device with viewport, touch, and pixel density.",
      "Grant permissions and fabricated geolocation to a test context.",
      "Test responsive layout at critical breakpoints.",
      "Know emulation limits and when a real device is required.",
    ],
    explanationAr: [
      "مشاريع التهيئة (Projects) تشغّل المجموعة نفسها على Chromium وFirefox وWebKit، محركات متصفحات Chrome وFirefox وSafari. عطل محرك واحد (خاصية CSS أو API غير مدعومة) يظهر قبل شكوى مستخدم Safari، بكلفة تشغيل مضاعفة تُدار باختيار رحلات حرجة للكل وبقية لواحد.",
      "محاكاة جهاز (Device Emulation) بوصفات جاهزة كـiPhone وPixel: منفذ عرض (Viewport) ولمس ووكيل مستخدم وكثافة بكسل. تخطيط جوال وقائمة همبرغر وأزرار لمس تُختبر دون جهاز فيزيائي، بسرعة وتوازٍ.",
      "سياق الاختبار يمنح أذونات (Permissions) كموقع جغرافي وإشعارات، ويصنع إحداثيات موقع لاختبار متاجر قريبة أو توصيل مدينة. بيانات مصنوعة دائمًا، لا موقع مستخدم حقيقي.",
      "المحاكاة ليست جهازًا حقيقيًا: أداء معالج وذاكرة وبطارية وسلوك لوحة مفاتيح جوال ومتصفحات مصنعين تختلف. محاكاة للمنطق والتخطيط يوميًا، وجهاز حقيقي أو سحابة أجهزة لفحص دوري قبل إصدارات كبرى.",
    ],
    explanationEn: [
      "Config projects run the same suite on Chromium, Firefox, and WebKit—the engines of Chrome, Firefox, and Safari. A single-engine defect (unsupported CSS property or API) appears before a Safari user complaint, at multiplied runtime managed by running critical journeys everywhere and the rest on one.",
      "Device emulation with ready recipes like iPhone and Pixel: viewport, touch, user agent, and pixel density. Mobile layout, hamburger menu, and touch targets are tested without a physical device, fast and parallel.",
      "A test context grants permissions like geolocation and notifications, and fabricates coordinates to test nearby stores or city delivery. Always fabricated data, never a real user's location.",
      "Emulation is not a real device: CPU and memory performance, battery, mobile keyboard behavior, and vendor browsers differ. Emulation for logic and layout daily; a real device or device cloud for periodic checks before major releases.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "رحلة جوال محاكاة: قائمة همبرغر تفتح وبحث يظهر بمنفذ صغير.",
            "شرح سطرًا سطرًا: (1) نستورد وصفات أجهزة devices مع test وexpect. (2) سطر فارغ. (3) نطبق وصفة Pixel 7: منفذ جوال ولمس ووكيل مستخدم. (4) سطر فارغ. (5) اختبار زائر جوال يفتح قائمة ويبحث. (6) انتقال للصفحة الرئيسية بمنفذ صغير. (7) لمس زر فتح القائمة بـtap كما إصبع جوال لا نقر فأرة. (8) حقل بحث يظهر بعد فتح قائمة الجوال. (9) إغلاق الاختبار.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "An emulated mobile journey: hamburger menu opens and search appears on a small viewport.",
            "Line by line: (1) Import device recipes with test and expect. (2) A blank line. (3) Apply the Pixel 7 recipe: mobile viewport, touch, user agent. (4) A blank line. (5) A mobile visitor test opening the menu and searching. (6) Navigate home on a small viewport. (7) Tap the open-menu button as a mobile finger, not a mouse click. (8) Search field appears after opening the mobile menu. (9) Close the test.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { devices, expect, test } from "@playwright/test";\n\ntest.use({ ...devices["Pixel 7"] });\n\ntest("mobile visitor opens menu and searches", async ({ page }) => {\n  await page.goto("/");\n  await page.getByRole("button", { name: "فتح القائمة" }).tap();\n  await expect(page.getByLabel("بحث في المتجر")).toBeVisible();\n});',
          explanation: {
            ar: "محاكاة جهاز كاملة بلمس ومنفذ جوال.",
            en: "Full device emulation with touch and mobile viewport.",
          },
          expectedOutput: "✓ mobile visitor opens menu and searches — 1 passed",
        },
      },
      {
        title: {
          ar: "مشاريع متصفحات: حرج للكل وبقية لواحد",
          en: "Browser projects: critical everywhere, rest on one",
        },
        paragraphs: {
          ar: [
            "تهيئة مشاريع Chromium وFirefox وWebKit تشغّل رحلات موسومة حرجة على الثلاثة، وبقية المجموعة على Chromium سريعًا. توازن كشف عطل محرك وكلفة زمن خط أنابيب.",
            "فشل WebKit وحده إشارة حقيقية غالبًا: تاريخ أو خاصية أو تمرير مختلف. حقّق فيه ولا تعطّله هروبًا، فمستخدمو Safari جمهور فعلي.",
          ],
          en: [
            "Chromium, Firefox, and WebKit projects run journeys tagged critical on all three, the rest of the suite on Chromium quickly. Balancing engine-defect detection against pipeline time cost.",
            "A WebKit-only failure is usually a real signal: different date, property, or scrolling. Investigate it rather than disabling to escape; Safari users are a real audience.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// playwright.config.ts (مقتطف)\nprojects: [\n  { name: "chromium", use: { ...devices["Desktop Chrome"] } },\n  { name: "firefox", use: { ...devices["Desktop Firefox"] }, grep: /@critical/ },\n  { name: "webkit", use: { ...devices["Desktop Safari"] }, grep: /@critical/ },\n  { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@critical/ },\n]',
          explanation: {
            ar: "مشاريع محركات وجوال للرحلات الحرجة الموسومة.",
            en: "Engine and mobile projects for tagged critical journeys.",
          },
          expectedOutput: "رحلات حرجة على أربعة مشاريع متوازية",
        },
        table: {
          title: {
            ar: "قرار: محاكاة أم متصفح آخر أم جهاز حقيقي؟",
            en: "Decision: emulation, another browser, or real device?",
          },
          headers: {
            ar: ["الخطر", "الأداة", "لماذا"],
            en: ["Risk", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تخطيط جوال وقائمة",
                "محاكاة جهاز",
                "منفذ ولمس سريعان متوازيان",
              ],
              cellsEn: [
                "Mobile layout and menu",
                "Device emulation",
                "Fast parallel viewport and touch",
              ],
            },
            {
              cellsAr: ["عطل محرك Safari", "مشروع WebKit", "محرك حقيقي مختلف"],
              cellsEn: [
                "Safari engine defect",
                "WebKit project",
                "A genuinely different engine",
              ],
            },
            {
              cellsAr: [
                "أداء جوال ضعيف",
                "جهاز حقيقي أو تقييد",
                "معالج وذاكرة فعليان",
              ],
              cellsEn: [
                "Weak-phone performance",
                "Real device or throttling",
                "Actual CPU and memory",
              ],
            },
            {
              cellsAr: ["موقع وأذونات", "سياق مصنع", "إحداثيات وإذن حتميان"],
              cellsEn: [
                "Location and permissions",
                "Fabricated context",
                "Deterministic coordinates and permission",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أذونات وموقع جغرافي مصنع",
          en: "Permissions and fabricated geolocation",
        },
        paragraphs: {
          ar: [
            "امنح إذن موقع واصنع إحداثيات القاهرة في سياق، فتعرض الواجهة متاجر قريبة أو رسوم توصيل مدينة. سيناريو رفض إذن لا يقل أهمية: واجهة بديلة باختيار مدينة يدويًا دون تعليق.",
            "إشعارات وحافظة وكاميرا أذونات سياق مشابهة؛ كلها مصنوعة في بيئة اختبار، لا أذونات جهاز مستخدم حقيقي.",
          ],
          en: [
            "Grant geolocation permission and fabricate Cairo coordinates in the context, so the UI shows nearby stores or city delivery fees. The permission-denied scenario matters equally: a fallback UI with manual city choice, no hang.",
            "Notifications, clipboard, and camera are similar context permissions; all fabricated in a test environment, never a real user's device permissions.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test.use({\n  permissions: ["geolocation"],\n  geolocation: { latitude: 30.0444, longitude: 31.2357 }, // القاهرة مصنعة\n});\n\ntest("nearby stores use granted location", async ({ page }) => {\n  await page.goto("/stores");\n  await expect(page.getByText("أقرب متجر: وسط القاهرة")).toBeVisible();\n});',
          explanation: {
            ar: "إذن موقع وإحداثيات مصنعة لمتاجر قريبة.",
            en: "Location permission and fabricated coordinates for nearby stores.",
          },
          expectedOutput: "✓ nearby stores use granted location — 1 passed",
        },
      },
      {
        title: {
          ar: "نقاط كسر متجاوبة ولقطات جوال",
          en: "Responsive breakpoints and mobile snapshots",
        },
        paragraphs: {
          ar: [
            "اختبر تخطيطًا عند نقاط كسر حرجة: جوال صغير ولوحي وسطح مكتب، بلقطات مكونات وادعاءات ظهور قائمة أو بحث. نقطة كسر واحدة مكسورة تخفي زر شراء عن جمهور كامل.",
            "أهداف لمس جوال لا تقل عن نحو 44 بكسل؛ زر صغير متلاصق عطل استخدام حقيقي يكشفه فحص مكون أو axe جزئيًا ويد بشرية.",
          ],
          en: [
            "Test layout at critical breakpoints: small mobile, tablet, desktop, with component snapshots and menu/search visibility assertions. One broken breakpoint hides a buy button from a whole audience.",
            "Mobile touch targets should be at least about 44 pixels; a tiny crowded button is a real usability defect partly revealed by component checks or axe and a human hand.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'for (const width of [360, 768, 1280]) {\n  test(`checkout layout at ${width}px`, async ({ page }) => {\n    await page.setViewportSize({ width, height: 900 });\n    await page.goto("/checkout");\n    await expect(page.getByRole("button", { name: "تأكيد الطلب" })).toBeVisible();\n  });\n}',
          explanation: {
            ar: "زر تأكيد ظاهر عند ثلاث نقاط كسر حرجة.",
            en: "Confirm button visible at three critical breakpoints.",
          },
          expectedOutput: "تخطيط شراء سليم جوالًا ولوحيًا ومكتبيًا",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: محاكاة منطق وتخطيط لا أداء جهاز",
            en: "Note: emulation for logic and layout, not device performance",
          },
          body: {
            ar: "سرعة محاكاة على خادم قوي لا تمثل جوالًا ضعيفًا. أداء حقيقي يقاس بجهاز أو تقييد معالج وشبكة كما في دروس لاحقة.",
            en: "Emulation speed on a strong server does not represent a weak phone. Real performance is measured on device or with CPU and network throttling, as in later lessons.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل المجموعة على كل متصفح",
          en: "Mistake: whole suite on every browser",
        },
        body: {
          ar: "زمن خط أنابيب يتضاعف بلا قيمة؛ حرج للكل وبقية لواحد سريع.",
          en: "Pipeline time multiplies without value; critical everywhere, rest on one fast engine.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاكاة تساوي جهازًا حقيقيًا",
          en: "Mistake: emulation equals a real device",
        },
        body: {
          ar: "أداء ولوحة مفاتيح ومتصفح مصنع تختلف؛ فحص جهاز دوري قبل إصدارات كبرى.",
          en: "Performance, keyboard, and vendor browser differ; periodic device checks before major releases.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعطيل فشل WebKit هروبًا",
          en: "Mistake: disabling WebKit failure to escape",
        },
        body: {
          ar: "مستخدمو Safari جمهور حقيقي وعطل المحرك إشارة لا إزعاج.",
          en: "Safari users are a real audience and an engine defect is a signal, not noise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رفض إذن موقع",
          en: "Exercise: denied location permission",
        },
        prompt: {
          ar: "اختبر بلا إذن موقع ظهور اختيار مدينة يدوي بدل تعليق أو خطأ.",
          en: "Test that without location permission a manual city choice appears instead of a hang or error.",
        },
        requirements: {
          ar: ["سياق بلا إذن موقع.", "بديل يدوي ظاهر قابل للاستخدام."],
          en: [
            "Context without location permission.",
            "Visible usable manual fallback.",
          ],
        },
        hint: {
          ar: "لا تمنح permissions في test.use لهذا الاختبار.",
          en: "Grant no permissions in test.use for this test.",
        },
        solution: {
          language: "typescript",
          code: 'test("denied location offers manual city choice", async ({ page }) => {\n  await page.goto("/stores");\n  await expect(page.getByLabel("اختر مدينتك")).toBeVisible();\n});',
          explanation: {
            ar: "بديل يدوي عند رفض إذن بدل طريق مسدود.",
            en: "Manual fallback on permission denial instead of a dead end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسم رحلة حرجة",
          en: "Exercise: tag a critical journey",
        },
        prompt: {
          ar: "وسم رحلة شراء بـ@critical واشرح أين تعمل في مشاريع التهيئة ولماذا.",
          en: "Tag a purchase journey @critical and explain where it runs in config projects and why.",
        },
        requirements: {
          ar: ["وسم في اسم الاختبار أو وسمه.", "تشغيل على محركات وجوال."],
          en: [
            "Tag in the test name or its tag option.",
            "Runs on engines and mobile.",
          ],
        },
        hint: {
          ar: "‏grep: /@critical/‏ في مشاريع غير Chromium.",
          en: "grep: /@critical/ in non-Chromium projects.",
        },
        solution: {
          language: "typescript",
          code: 'test("guest completes purchase @critical", async ({ page }) => {\n  // تعمل على Chromium وFirefox وWebKit وجوال محاكاة\n});',
          explanation: {
            ar: "رحلة حرجة موسومة تعبر المحركات والجوال.",
            en: "A tagged critical journey crossing engines and mobile.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشاريع محركات ثلاثة تكشف عطل Safari قبل مستخدمه.",
      "محاكاة جهاز منفذ ولمس ووكيل بسرعة وتوازٍ.",
      "أذونات وموقع مصنعان حتميان في سياق اختبار.",
      "محاكاة للمنطق والتخطيط، وجهاز حقيقي دوريًا للأداء.",
    ],
    takeawaysEn: [
      "Three engine projects reveal Safari defects before its users.",
      "Device emulation is viewport, touch, and user agent, fast and parallel.",
      "Fabricated permissions and location are deterministic in a test context.",
      "Emulation for logic and layout; real device periodically for performance.",
    ],
    glossary: [
      {
        term: "Browser Engine",
        termAr: "محرك المتصفح",
        definition: {
          ar: "قلب تصيير وتنفيذ متصفح: Chromium وFirefox وWebKit.",
          en: "A browser's rendering and execution core: Chromium, Firefox, WebKit.",
        },
      },
      {
        term: "Device Emulation",
        termAr: "محاكاة الجهاز",
        definition: {
          ar: "تقليد منفذ ولمس ووكيل جهاز جوال دون جهاز فيزيائي.",
          en: "Imitating a mobile device's viewport, touch, and user agent without physical hardware.",
        },
      },
      {
        term: "Viewport",
        termAr: "منفذ العرض",
        definition: {
          ar: "مساحة عرض الصفحة المرئية عرضًا وارتفاعًا بالبكسل.",
          en: "The visible page area width and height in pixels.",
        },
      },
      {
        term: "Geolocation",
        termAr: "الموقع الجغرافي",
        definition: {
          ar: "إحداثيات موقع تمنحها أذونات متصفح أو تصنعها اختبارات.",
          en: "Location coordinates granted by browser permission or fabricated by tests.",
        },
      },
    ],
    code: '// playwright.config.ts (مقتطف)\nprojects: [\n  { name: "chromium", use: { ...devices["Desktop Chrome"] } },\n  { name: "firefox", use: { ...devices["Desktop Firefox"] }, grep: /@critical/ },\n  { name: "webkit", use: { ...devices["Desktop Safari"] }, grep: /@critical/ },\n  { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@critical/ },\n]',
    quiz: [
      {
        questionAr: "رحلة تنجح Chromium وتفشل WebKit بتاريخ مختلف. التعامل؟",
        questionEn:
          "A journey passes Chromium, fails WebKit on a different date. Handling?",
        optionsAr: [
          "تعطيل مشروع WebKit نهائيًا",
          "تحقيق عطل محرك حقيقي وإصلاح توافق Safari",
          "اعتبار Safari جمهورًا غير مهم",
          "نوم أطول في WebKit فقط",
        ],
        optionsEn: [
          "Disable the WebKit project permanently",
          "Investigate a real engine defect and fix Safari compatibility",
          "Treat Safari as an unimportant audience",
          "Longer sleep in WebKit only",
        ],
        answer: 1,
        explanationAr: "فشل محرك واحد إشارة توافق حقيقية.",
        explanationEn: "Single-engine failure is a real compatibility signal.",
      },
      {
        questionAr: "أفضل توزيع مشاريع متصفحات لمجموعة كبيرة؟",
        questionEn: "Best browser-project distribution for a large suite?",
        optionsAr: [
          "كل اختبار على كل متصفح وجهاز دائمًا",
          "متصفح واحد فقط ولا جوال أبدًا",
          "رحلات حرجة على الكل وبقية على محرك سريع واحد",
          "أجهزة حقيقية لكل اختبار يوميًا",
        ],
        optionsEn: [
          "Every test on every browser and device always",
          "One browser only, never mobile",
          "Critical journeys everywhere, the rest on one fast engine",
          "Real devices for every test daily",
        ],
        answer: 2,
        explanationAr: "كشف محرك بكلفة زمن معقولة.",
        explanationEn: "Engine detection at reasonable time cost.",
      },
      {
        questionAr: "محاكاة Pixel سريعة تعني أداء جوال ضعيف جيد؟",
        questionEn:
          "Fast Pixel emulation means weak-phone performance is good?",
        optionsAr: [
          "نعم، الوصفة تطابق العتاد تمامًا",
          "نعم إن كان المنفذ صحيحًا",
          "الأداء لا يهم على جوال",
          "لا؛ معالج خادم المحاكاة لا يمثل جهازًا ضعيفًا",
        ],
        optionsEn: [
          "Yes, the recipe exactly matches hardware",
          "Yes if the viewport is correct",
          "Performance does not matter on mobile",
          "No; the emulation server's CPU does not represent a weak device",
        ],
        answer: 3,
        explanationAr: "محاكاة تخطيط ومنطق لا عتاد.",
        explanationEn: "Emulation is layout and logic, not hardware.",
      },
      {
        questionAr: "اختبار متاجر قريبة بلا موقع مستخدم حقيقي يكون بـ؟",
        questionEn: "Testing nearby stores without a real user location uses?",
        optionsAr: [
          "إذن موقع وإحداثيات مصنعة في سياق الاختبار",
          "موقع مطور حقيقي من جهازه",
          "تعطيل ميزة القرب في الاختبار",
          "انتظار مستخدم يمنح إذنه",
        ],
        optionsEn: [
          "Location permission and fabricated coordinates in the test context",
          "A developer's real device location",
          "Disabling the nearby feature in tests",
          "Waiting for a user to grant permission",
        ],
        answer: 0,
        explanationAr: "بيانات مصنوعة حتمية وآمنة خصوصية.",
        explanationEn: "Fabricated data is deterministic and privacy-safe.",
      },
    ],
  },
];
