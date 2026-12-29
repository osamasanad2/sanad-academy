import type { CourseLesson } from "@/data/course-types";

export const nestjsUnit4Lessons: CourseLesson[] = [
  {
    slug: "unit-testing-jest-mocks",
    titleAr:
      "اختبار الوحدة (Unit Testing): Jest ووهميات حقن التبعيات وتغطية ذات معنى",
    titleEn:
      "Unit testing: Jest, dependency-injection mocks, and meaningful coverage",
    summaryAr:
      "اختبار خدمة معزولة بوهميات لتبعياتها: حالات نجاح ورفض وحدود، وتغطية تقيس سلوكًا لا أسطرًا عابرة.",
    summaryEn:
      "Test a service in isolation with mocked dependencies: success, rejection, and boundary cases, with coverage measuring behavior not passing lines.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/fundamentals/testing",
    prerequisitesAr: ["الوحدة السابقة: بيانات ومنصة كاملة."],
    prerequisitesEn: ["Previous unit: data and platform complete."],
    objectivesAr: [
      "بناء وحدة اختبار NestJS بوهميات مزودين.",
      "اختبار خدمة نجاحًا ورفضًا وحالة حدية.",
      "استخدام Jest بمطابقات وتجسس نداءات.",
      "قياس تغطية وفهم حدودها بلا عبادة رقم.",
      "تسمية اختبارات توثق سلوكًا متوقعًا.",
    ],
    objectivesEn: [
      "Build a NestJS testing module with provider mocks.",
      "Test a service for success, rejection, and edge case.",
      "Use Jest matchers and call spies.",
      "Measure coverage and understand its limits without number worship.",
      "Name tests documenting expected behavior.",
    ],
    explanationAr: [
      "اختبار الوحدة (Unit Test) يفحص وحدة واحدة معزولة: خدمة مهام بوهمية قاعدة بيانات ترجع بيانات ثابتة. العزل يجعله سريعًا وحتميًا؛ فشله يشير لمكان واحد لا شبكة وقاعدة وبيئة.",
      "حقن التبعيات يجعل الوهمية سهلة: وحدة اختبار Test.createTestingModule تستبدل PrismaService بقيمة وهمية دوالها Jest mocks. تتحقق من نتيجة ومن أن النداء حدث بمعاملات صحيحة.",
      "تغطية (Coverage) نسبة أسطر نُفذت؛ 100% بلا تأكيدات ذات معنى وهم. ركّز تغطية منطق عمل وفروع رفض وأمن، ودع شيفرة نمطية بلا منطق. رقم يخدم السلوك لا العكس.",
    ],
    explanationEn: [
      "A unit test checks one unit in isolation: tasks service with a fake database returning fixed data. Isolation makes it fast and deterministic; failure points to one place, not network, database, and environment.",
      "Dependency injection makes mocking easy: Test.createTestingModule replaces PrismaService with a fake whose methods are Jest mocks. You assert result and that calls happened with right arguments.",
      "Coverage is percent of lines executed; 100% without meaningful assertions is illusion. Focus coverage on business logic, rejection branches, and security; skip boilerplate without logic. The number serves behavior, not vice versa.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أبسط اختبار خدمة: إكمال مهمة موجودة ينجح.",
            "شرح سطرًا سطرًا: (1) describe يجمع اختبارات خدمة المهام. (2) وهمية قاعدة ترجع مهمة غير منجزة. (3) ننادي complete كما يفعل المتحكم. (4) تأكيد نتيجة ونداء تحديث بمعاملاته.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Simplest service test: completing an existing task succeeds.",
            "Line by line: (1) describe groups tasks service tests. (2) Fake database returns an unfinished task. (3) Call complete as the controller would. (4) Assert result and update call arguments.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "describe('TasksService', () => {\n  it('completes an existing task', async () => {\n    prisma.task.findUnique.mockResolvedValue({ id: 1, done: false });\n    prisma.task.update.mockResolvedValue({ id: 1, done: true });\n\n    const result = await service.complete(1, user);\n\n    expect(result.done).toBe(true);\n    expect(prisma.task.update).toHaveBeenCalledWith({\n      where: { id: 1 }, data: { done: true },\n    });\n  });\n});",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "PASS tasks.service.spec.ts (1 test)",
        },
      },
      {
        title: {
          ar: "بناء وحدة اختبار بوهميات (Testing Module with Mocks)",
          en: "Testing module with mocks",
        },
        paragraphs: {
          ar: [
            "وحدة اختبار تعلن الخدمة الحقيقية ووهمية تبعيتها بنفس رمز المزود. كل اختبار يضبط وهميته في beforeEach حتى لا تتسرب حالة بين اختبارات.",
          ],
          en: [
            "A testing module declares the real service and a fake of its dependency under the same provider token. Each test sets its mock in beforeEach so state never leaks between tests.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const moduleRef = await Test.createTestingModule({\n  providers: [\n    TasksService,\n    { provide: PrismaService, useValue: prismaMock },\n  ],\n}).compile();\nservice = moduleRef.get(TasksService);",
          explanation: {
            ar: "نفس رمز المزود يستبدل الحقيقي بوهمي.",
            en: "Same provider token swaps real for fake.",
          },
          expectedOutput: "TasksService instantiated with fake PrismaService",
        },
      },
      {
        title: {
          ar: "حالات رفض وملكية (Rejection & Ownership Cases)",
          en: "Rejection and ownership cases",
        },
        paragraphs: {
          ar: [
            "أهم اختباراتك رفض: مهمة غيرك ترمي NotFound ولا تحدّث شيئًا. اختبار أمني كهذا يمنع رجوع ثغرة IDOR في تعديل مستقبلي، وقيمته أعلى من عشر حالات نجاح.",
          ],
          en: [
            "Your most important tests are rejections: another's task throws NotFound and updates nothing. Such a security test prevents IDOR regression in a future edit, worth more than ten success cases.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "it('rejects completing another user task', async () => {\n  prisma.task.findUnique.mockResolvedValue({ id: 1, ownerId: 99, done: false });\n  await expect(service.complete(1, user)).rejects.toThrow(NotFoundException);\n  expect(prisma.task.update).not.toHaveBeenCalled();\n});",
          explanation: {
            ar: "رفض وعدم أثر جانبي معًا.",
            en: "Rejection and no side effect together.",
          },
          expectedOutput: "PASS rejects completing another user task",
        },
        table: {
          title: {
            ar: "جدول قرار: مستوى اختبار؟",
            en: "Decision table: test level?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة عمل وفرع رفض",
                "اختبار وحدة بوهميات",
                "سريع وحتمي ومحدد مكان",
              ],
              cellsEn: [
                "Business rule and rejection branch",
                "Unit test with mocks",
                "Fast, deterministic, pinpointing",
              ],
            },
            {
              cellsAr: [
                "مسار HTTP كامل بحراس وأنابيب",
                "اختبار e2e",
                "يثبت تركيب الطبقات",
              ],
              cellsEn: [
                "Full HTTP path with guards and pipes",
                "E2E test",
                "Proves layer composition",
              ],
            },
            {
              cellsAr: [
                "استعلام قاعدة معقد",
                "اختبار تكامل بقاعدة اختبار",
                "وهمية لا تثبت SQL",
              ],
              cellsEn: [
                "Complex database query",
                "Integration test with test DB",
                "Mock cannot prove SQL",
              ],
            },
            {
              cellsAr: [
                "شكل رد عميل خارجي",
                "اختبار عقد Contract",
                "يحمي توافق عملاء",
              ],
              cellsEn: [
                "External client response shape",
                "Contract test",
                "Protects client compatibility",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وهمية تقلد التنفيذ لا العقد",
          en: "Mock imitating implementation, not contract",
        },
        body: {
          ar: "اختبار هش ينكسر بكل إعادة هيكلة؛ وهمية عند حدود تبعية فقط.",
          en: "Brittle test breaks on every refactor; mock only at dependency boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تغطية 100% بلا تأكيدات",
          en: "100% coverage without assertions",
        },
        body: {
          ar: "أسطر نُفذت ولم يُتحقق شيء؛ تأكيد سلوك لكل اختبار.",
          en: "Lines executed, nothing verified; behavior assertion per test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حالة تتسرب بين اختبارات",
          en: "State leaking between tests",
        },
        body: {
          ar: "ترتيب تنفيذ يغير نتيجة؛ beforeEach يعيد ضبط وهميات.",
          en: "Execution order changes results; beforeEach resets mocks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار حدود ترقيم",
          en: "Exercise: pagination bounds test",
        },
        prompt: {
          ar: "اختبر أنبوب ترقيم بقيم سالبة وعملاقة وغياب.",
          en: "Test the pagination pipe with negative, giant, and missing values.",
        },
        requirements: {
          ar: ["ثلاث حالات حدية", "تأكيد حدود قصوى"],
          en: ["Three edge cases", "Assert caps"],
        },
        hint: {
          ar: "دالة نقية سهلة الاختبار.",
          en: "Pure function, easy to test.",
        },
        solution: {
          language: "typescript",
          code: "expect(pipe.transform({ page: '-3', limit: '100000' }))\n  .toEqual({ page: 1, limit: 100, skip: 0 });",
          explanation: {
            ar: "حدود مثبتة باختبار لا بقراءة.",
            en: "Bounds proven by test, not reading.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار رفض دور",
          en: "Exercise: role rejection test",
        },
        prompt: {
          ar: "اختبر RolesGuard بمستخدم viewer على مسار admin يرد رفضًا.",
          en: "Test RolesGuard with viewer user on admin route returning denial.",
        },
        requirements: {
          ar: ["سياق وهمي بأدوار", "رفض صريح"],
          en: ["Fake context with roles", "Explicit denial"],
        },
        hint: {
          ar: "Reflector وهمي يرجع ['admin'].",
          en: "Fake Reflector returns ['admin'].",
        },
        solution: {
          language: "typescript",
          code: "expect(guard.canActivate(contextWithRoles(['viewer']))).toBe(false);",
          explanation: {
            ar: "حارس أمن مختبر معزولًا.",
            en: "Security guard tested in isolation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وحدة معزولة بوهميات حدود فقط.",
      "اختبارات رفض أمن أعلى قيمة.",
      "تأكيد نتيجة وأثر جانبي معًا.",
      "تغطية تخدم سلوكًا لا رقمًا يعبد.",
      "إعادة ضبط وهميات بين اختبارات.",
    ],
    takeawaysEn: [
      "Isolated unit, mocks at boundaries only.",
      "Security rejection tests are highest value.",
      "Assert result and side effect together.",
      "Coverage serves behavior, not a worshipped number.",
      "Reset mocks between tests.",
    ],
    glossary: [
      {
        term: "Unit test",
        definition: {
          ar: "اختبار وحدة معزولة سريع حتمي.",
          en: "Fast deterministic isolated test.",
        },
      },
      {
        term: "Mock",
        definition: {
          ar: "وهمية تبعية بسلوك مضبوط.",
          en: "Dependency fake with controlled behavior.",
        },
      },
      {
        term: "Coverage",
        definition: {
          ar: "نسبة أسطر نفذتها الاختبارات.",
          en: "Percent of lines tests executed.",
        },
      },
      {
        term: "Assertion",
        definition: {
          ar: "تأكيد نتيجة متوقعة يفشل عند اختلاف.",
          en: "Expected-result check failing on mismatch.",
        },
      },
      {
        term: "Spy",
        definition: {
          ar: "تجسس يراقب نداءات دالة.",
          en: "Watches function calls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "describe('TasksService', () => {\n  it('completes an existing task', async () => {\n    prisma.task.findUnique.mockResolvedValue({ id: 1, done: false });\n    prisma.task.update.mockResolvedValue({ id: 1, done: true });\n\n    const result = await service.complete(1, user);\n\n    expect(result.done).toBe(true);\n    expect(prisma.task.update).toHaveBeenCalledWith({\n      where: { id: 1 }, data: { done: true },\n    });\n  });\n});",
    quiz: [
      {
        questionAr: "اختبار ينكسر بكل إعادة هيكلة داخلية رغم ثبات سلوك. السبب؟",
        questionEn:
          "Test breaks on every internal refactor despite same behavior. Cause?",
        optionsAr: [
          "Jest بطيء",
          "تغطية ناقصة",
          "وهميات تقلد تنفيذًا لا حدود عقد",
          "أسماء طويلة",
        ],
        optionsEn: [
          "Jest is slow",
          "Low coverage",
          "Mocks imitating implementation, not contract boundaries",
          "Long names",
        ],
        answer: 2,
        explanationAr: "اختبر سلوكًا عند حدود لا تفاصيل داخل.",
        explanationEn: "Test behavior at boundaries, not internals.",
      },
      {
        questionAr: "تغطية 100% واختبارات بلا expect. الحكم؟",
        questionEn: "100% coverage, tests without expect. Verdict?",
        optionsAr: ["ممتاز", "كافٍ للإنتاج", "أسرع", "وهم أمان؛ تنفيذ بلا تحقق"],
        optionsEn: [
          "Excellent",
          "Enough for production",
          "Faster",
          "Safety illusion; execution without verification",
        ],
        answer: 3,
        explanationAr: "التأكيد هو الاختبار.",
        explanationEn: "Assertion is the test.",
      },
      {
        questionAr: "أعلى اختبار قيمة لخدمة مهام؟",
        questionEn: "Highest-value test for tasks service?",
        optionsAr: [
          "رفض تعديل مهمة غيرك بلا أثر",
          "إكمال مهمة موجودة فقط",
          "اسم الخدمة",
          "عدد الدوال",
        ],
        optionsEn: [
          "Rejecting editing another's task with no effect",
          "Only completing existing task",
          "Service name",
          "Method count",
        ],
        answer: 0,
        explanationAr: "اختبار أمن يمنع رجوع ثغرة.",
        explanationEn: "Security test prevents flaw regression.",
      },
      {
        questionAr: "استعلام SQL معقد بوهمية قاعدة. ما لا يثبته؟",
        questionEn: "Complex SQL with database mock. What does it not prove?",
        optionsAr: [
          "منطق الخدمة حوله",
          "صحة الاستعلام نفسه على قاعدة حقيقية",
          "شكل الرد",
          "رفض ملكية",
        ],
        optionsEn: [
          "Service logic around it",
          "Query correctness on a real database",
          "Response shape",
          "Ownership rejection",
        ],
        answer: 1,
        explanationAr: "تكامل بقاعدة اختبار يثبت SQL.",
        explanationEn: "Integration with test DB proves SQL.",
      },
    ],
  },
  {
    slug: "e2e-testing-supertest-test-db",
    titleAr:
      "اختبار شامل (E2E Testing): Supertest وقاعدة اختبار ومسارات حقيقية بحراسها",
    titleEn:
      "E2E testing: Supertest, test database, and real routes with their guards",
    summaryAr:
      "تطبيق كامل في اختبار: طلبات HTTP حقيقية عبر حراس وأنابيب وقاعدة اختبار معزولة، لسيناريوهات مصادقة وملكية وخطأ.",
    summaryEn:
      "Full app under test: real HTTP requests through guards, pipes, and an isolated test database, for auth, ownership, and error scenarios.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/fundamentals/testing#end-to-end-testing",
    prerequisitesAr: ["الدرس السابق: اختبار وحدة بوهميات."],
    prerequisitesEn: ["Previous lesson: unit testing with mocks."],
    objectivesAr: [
      "إقلاع تطبيق اختبار كامل بإعدادات الإنتاج نفسها.",
      "طلب مسارات بـSupertest وتأكيد حالة وجسم.",
      "عزل قاعدة اختبار وتنظيفها بين مجموعات.",
      "اختبار سيناريو مصادقة وملكية ورفض تحقق.",
      "تشغيل e2e في CI بلا اعتماد على ترتيب.",
    ],
    objectivesEn: [
      "Boot a full test app with the same setup as production.",
      "Request routes with Supertest asserting status and body.",
      "Isolate a test database and clean it between suites.",
      "Test auth, ownership, and validation-rejection scenarios.",
      "Run e2e in CI without order dependence.",
    ],
    explanationAr: [
      "اختبار e2e يقلع التطبيق كاملًا بوسائطه وحراسه وأنابيبه ومرشحاته، ويطلب بـSupertest كما عميل حقيقي. يثبت تركيب الطبقات الذي لا تراه اختبارات الوحدة: حارس مسجل، أنبوب عالمي، مسار صحيح.",
      "قاعدة اختبار منفصلة تمامًا باسم واضح، هجرات تطبق قبل المجموعة وتنظيف جداول بين اختبارات أو معاملة تراجع. اختبار يمس قاعدة تطوير مشتركة يفسد بيانات زميل وينكسر بترتيب تنفيذ.",
      "سيناريوهات e2e قليلة ثمينة: تسجيل ثم دخول ثم إنشاء مهمة ثم محاولة غيرك تعديلها ترد 404، ومدخل فاسد يرد 400. هرم اختبار: وحدة كثيرة سريعة وe2e قليل حاسم.",
    ],
    explanationEn: [
      "E2E testing boots the full app with middleware, guards, pipes, filters, and requests via Supertest like a real client. It proves layer composition unit tests cannot see: registered guard, global pipe, correct route.",
      "A fully separate test database with a clear name, migrations applied before the suite, and table cleanup between tests or transaction rollback. A test touching a shared dev database corrupts a teammate's data and breaks by execution order.",
      "E2E scenarios are few and precious: signup, login, create task, another user editing gets 404, invalid input gets 400. Test pyramid: many fast unit, few decisive e2e.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "طلب صحة شامل يثبت إقلاع التطبيق كاملًا.",
            "شرح سطرًا سطرًا: (1) Supertest يطلب خادم HTTP التطبيق الحقيقي. (2) المسار ببادئة وإصدار كما الإنتاج. (3) تأكيد حالة 200 وجسم متوقع معًا. (4) نجاحه يثبت تركيب طبقات الإقلاع.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "An e2e health request proving full app boot.",
            "Line by line: (1) Supertest requests the app's real HTTP server. (2) Path with prefix and version as production. (3) Assert 200 status and expected body together. (4) Passing proves bootstrap layer composition.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "describe('App (e2e)', () => {\n  it('GET /health returns ok', async () => {\n    await request(app.getHttpServer())\n      .get('/api/v1/health')\n      .expect(200)\n      .expect({ status: 'ok' });\n  });\n});",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "PASS test/app.e2e-spec.ts (1 test)",
        },
      },
      {
        title: {
          ar: "سيناريو مصادقة وملكية كامل (Full Auth & Ownership Scenario)",
          en: "Full auth and ownership scenario",
        },
        paragraphs: {
          ar: [
            "سجل مستخدمين، ادخل بالأول وأنشئ مهمة، وحاول بالثاني تعديلها. سيناريو واحد يثبت تسجيلًا وتجزئة ورمزًا وحارسًا وملكية ومسارًا معًا.",
          ],
          en: [
            "Register two users, login as first and create a task, try editing as second. One scenario proves signup, hashing, token, guard, ownership, and route together.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const login = await request(server).post('/api/v1/auth/login')\n  .send({ email: 'sara@example.com', password: 'long-enough' }).expect(200);\nconst token = login.body.accessToken;\n\nconst created = await request(server).post('/api/v1/tasks')\n  .set('Authorization', `Bearer ${token}`)\n  .send({ title: 'Ship API' }).expect(201);\n\nawait request(server).patch(`/api/v1/tasks/${created.body.id}`)\n  .set('Authorization', `Bearer ${otherToken}`)\n  .send({ title: 'Hacked' }).expect(404);",
          explanation: {
            ar: "سلسلة حقيقية عبر كل الطبقات.",
            en: "Real chain through every layer.",
          },
          expectedOutput:
            "signup 201, login 200, create 201, other-user patch 404",
        },
      },
      {
        title: {
          ar: "قاعدة اختبار معزولة وتنظيف (Isolated Test Database)",
          en: "Isolated test database and cleanup",
        },
        paragraphs: {
          ar: [
            "متغير DATABASE_URL اختباري باسم ينتهي _test وحارس يرفض غيره، وهجرات deploy قبل مجموعة، وحذف صفوف بترتيب علاقات في beforeEach. عزل يجعل CI حتميًا.",
          ],
          en: [
            "Test DATABASE_URL ending _test with a guard refusing others, deploy migrations before suite, delete rows in relation order in beforeEach. Isolation makes CI deterministic.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "beforeEach(async () => {\n  await prisma.task.deleteMany();\n  await prisma.user.deleteMany();\n});",
          explanation: {
            ar: "تنظيف بترتيب علاقات يمنع قيد مفتاح خارجي.",
            en: "Relation-ordered cleanup avoids foreign-key constraint.",
          },
          expectedOutput: "each test starts from empty tables",
        },
        table: {
          title: {
            ar: "جدول قرار: هرم اختبار متوازن؟",
            en: "Decision table: balanced test pyramid?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قواعد عمل كثيرة الفروع",
                "وحدة كثيرة سريعة",
                "تحديد مكان فشل فوري",
              ],
              cellsEn: [
                "Many-branch business rules",
                "Many fast unit tests",
                "Instant failure pinpointing",
              ],
            },
            {
              cellsAr: [
                "تركيب حراس وأنابيب ومسارات",
                "e2e قليل حاسم",
                "يثبت ما لا تراه وحدة",
              ],
              cellsEn: [
                "Guard, pipe, route composition",
                "Few decisive e2e",
                "Proves what unit cannot see",
              ],
            },
            {
              cellsAr: [
                "استعلامات قاعدة معقدة",
                "تكامل بقاعدة اختبار",
                "SQL حقيقي لا وهمية",
              ],
              cellsEn: [
                "Complex database queries",
                "Integration with test DB",
                "Real SQL, not mock",
              ],
            },
            {
              cellsAr: ["كل شيء e2e فقط", "مرفوض: بطيء وهش", "فشل غامض المكان"],
              cellsEn: [
                "Everything e2e only",
                "Rejected: slow and brittle",
                "Failure with vague location",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قاعدة اختبار هي تطوير مشتركة",
          en: "Test DB is shared development",
        },
        body: {
          ar: "اختبارات تفسد بيانات وتنكسر بترتيب؛ عزل باسم _test وحارس.",
          en: "Tests corrupt data and break by order; isolate with _test name and guard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعداد اختبار يختلف عن إنتاج",
          en: "Test setup differs from production",
        },
        body: {
          ar: "أنبوب أو حارس غائب في اختبار يمر ثم يفشل إنتاج؛ إعداد مشترك واحد.",
          en: "Pipe or guard missing in test passes then fails production; one shared setup.",
        },
      },
      {
        kind: "warning",
        title: { ar: "e2e لكل حالة صغيرة", en: "E2E for every small case" },
        body: {
          ar: "بطء وهشاشة وفشل غامض؛ هرم: وحدة كثيرة وe2e حاسم قليل.",
          en: "Slow, brittle, vague failures; pyramid: many unit, few decisive e2e.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سيناريو تحقق فاسد",
          en: "Exercise: invalid-input scenario",
        },
        prompt: {
          ar: "اختبر إنشاء مهمة بعنوان قصير وحقل role زائد يردان 400.",
          en: "Test creating a task with short title and extra role field returning 400.",
        },
        requirements: {
          ar: ["حالتا 400", "لا صف منشأ"],
          en: ["Two 400 cases", "No row created"],
        },
        hint: {
          ar: "ValidationPipe العالمي في إعداد اختبار.",
          en: "Global ValidationPipe in test setup.",
        },
        solution: {
          language: "typescript",
          code: "await request(server).post('/api/v1/tasks')\n  .set('Authorization', `Bearer ${token}`)\n  .send({ title: 'ab', role: 'admin' }).expect(400);",
          explanation: {
            ar: "حدود مدخل مثبتة شاملًا.",
            en: "Input boundaries proven end-to-end.",
          },
        },
      },
      {
        title: { ar: "تمرين: تنظيف معزول", en: "Exercise: isolated cleanup" },
        prompt: {
          ar: "نفّذ تنظيف جداول قبل كل اختبار وحارس اسم قاعدة _test.",
          en: "Implement table cleanup before each test and _test database-name guard.",
        },
        requirements: {
          ar: ["ترتيب علاقات", "رفض قاعدة غير اختبار"],
          en: ["Relation order", "Refuse non-test DB"],
        },
        hint: {
          ar: "deleteMany من الأبناء للآباء.",
          en: "deleteMany children before parents.",
        },
        solution: {
          language: "typescript",
          code: "if (!process.env.DATABASE_URL?.includes('_test')) throw new Error('Not a test DB');",
          explanation: {
            ar: "عزل آلي لا اتفاق شفهي.",
            en: "Automated isolation, not verbal agreement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "e2e يثبت تركيب طبقات كاملًا.",
      "قاعدة اختبار معزولة منظفة حتمية.",
      "إعداد اختبار هو إعداد إنتاج نفسه.",
      "سيناريوهات قليلة حاسمة أمن وحدود.",
      "هرم: وحدة كثيرة وe2e قليل.",
    ],
    takeawaysEn: [
      "E2E proves full layer composition.",
      "Isolated cleaned test DB is deterministic.",
      "Test setup is production setup itself.",
      "Few decisive security and boundary scenarios.",
      "Pyramid: many unit, few e2e.",
    ],
    glossary: [
      {
        term: "E2E test",
        definition: {
          ar: "اختبار شامل عبر طبقات التطبيق.",
          en: "Test through all app layers.",
        },
      },
      {
        term: "Supertest",
        definition: {
          ar: "مكتبة طلب HTTP لاختبار خادم.",
          en: "HTTP request library for server tests.",
        },
      },
      {
        term: "Test database",
        definition: {
          ar: "قاعدة معزولة للاختبارات فقط.",
          en: "Isolated database for tests only.",
        },
      },
      {
        term: "Test pyramid",
        definition: {
          ar: "هرم: وحدة كثيرة وشامل قليل.",
          en: "Many unit, few e2e.",
        },
      },
      {
        term: "Deterministic",
        definition: {
          ar: "حتمي: نتيجة ثابتة بلا ترتيب أو وقت.",
          en: "Stable result regardless of order or time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "describe('App (e2e)', () => {\n  it('GET /health returns ok', async () => {\n    await request(app.getHttpServer())\n      .get('/api/v1/health')\n      .expect(200)\n      .expect({ status: 'ok' });\n  });\n});",
    quiz: [
      {
        questionAr: "اختبار e2e يمر محليًا ويفشل CI بترتيب مختلف. السبب الأرجح؟",
        questionEn:
          "E2E passes locally, fails CI in different order. Likely cause?",
        optionsAr: [
          "منفذ CI",
          "Jest قديم",
          "أسماء اختبارات",
          "حالة مشتركة غير منظفة بين اختبارات",
        ],
        optionsEn: [
          "CI port",
          "Old Jest",
          "Test names",
          "Shared state not cleaned between tests",
        ],
        answer: 3,
        explanationAr: "اعتماد ترتيب يعني عزلًا ناقصًا.",
        explanationEn: "Order dependence means incomplete isolation.",
      },
      {
        questionAr: "أنبوب تحقق غائب في إعداد اختبار وحاضر إنتاج. الخطر؟",
        questionEn:
          "Validation pipe absent in test setup, present in production. Danger?",
        optionsAr: [
          "اختبارات تمر بسلوك لا يشبه إنتاج",
          "بطء فقط",
          "لا خطر",
          "تغطية أعلى",
        ],
        optionsEn: [
          "Tests pass with behavior unlike production",
          "Only slowness",
          "No danger",
          "Higher coverage",
        ],
        answer: 0,
        explanationAr: "إعداد مشترك واحد للاثنين.",
        explanationEn: "One shared setup for both.",
      },
      {
        questionAr: "سيناريو e2e الأعلى قيمة؟",
        questionEn: "Highest-value e2e scenario?",
        optionsAr: [
          "صحة فقط",
          "دخول وإنشاء ومحاولة غيرك تعديل ترد 404",
          "كل حقل تحقق منفردًا",
          "اسم مسار",
        ],
        optionsEn: [
          "Health only",
          "Login, create, other-user edit returns 404",
          "Every validation field singly",
          "Route name",
        ],
        answer: 1,
        explanationAr: "يثبت سلسلة أمن كاملة.",
        explanationEn: "Proves a full security chain.",
      },
      {
        questionAr: "كل الاختبارات e2e فقط. المشكلة؟",
        questionEn: "All tests e2e only. Problem?",
        optionsAr: [
          "دقة زائدة",
          "لا مشكلة",
          "بطء وهشاشة وفشل غامض المكان",
          "تغطية كاملة تلقائيًا",
        ],
        optionsEn: [
          "Excess precision",
          "No problem",
          "Slow, brittle, vague failure location",
          "Automatic full coverage",
        ],
        answer: 2,
        explanationAr: "هرم متوازن أسرع وأوضح.",
        explanationEn: "Balanced pyramid is faster and clearer.",
      },
    ],
  },
  {
    slug: "swagger-openapi-documentation",
    titleAr:
      "توثيق Swagger وOpenAPI (Swagger & OpenAPI): عقد حي من الشيفرة يجرّبه العميل",
    titleEn:
      "Swagger and OpenAPI documentation: a living contract from code clients can try",
    summaryAr:
      "توثيق تفاعلي مولّد من مزخرفات DTO والمتحكمات: عمليات وردود وأخطاء ومصادقة Bearer، عقد يطابق الشيفرة دائمًا.",
    summaryEn:
      "Interactive docs generated from DTO and controller decorators: operations, responses, errors, and Bearer auth—a contract always matching the code.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/openapi/introduction",
    prerequisitesAr: ["الدرس السابق: اختبار شامل."],
    prerequisitesEn: ["Previous lesson: e2e testing."],
    objectivesAr: [
      "إعداد SwaggerModule بوثيقة وعنوان وإصدار.",
      "توثيق عملية بملخص وردود نجاح وخطأ.",
      "توثيق DTO بحقول وأمثلة عبر ApiProperty.",
      "إضافة مصادقة Bearer للواجهة التفاعلية.",
      "تصدير OpenAPI JSON لعقد عميل واختبار توافق.",
    ],
    objectivesEn: [
      "Set up SwaggerModule with document, title, and version.",
      "Document an operation with summary and success/error responses.",
      "Document DTO fields and examples via ApiProperty.",
      "Add Bearer auth to the interactive UI.",
      "Export OpenAPI JSON for client contract and compatibility tests.",
    ],
    explanationAr: [
      "Swagger في NestJS يولّد وثيقة OpenAPI من مزخرفاتك: مسارات وأفعال وDTOs وردود. واجهة تفاعلية على ‎/api/docs‎ تتيح تجربة طلب برمز حقيقي. لأنها مولّدة من الشيفرة لا تنحرف كوثيقة يدوية منسية.",
      "توثيق جيد يعلن أخطاء أيضًا: 400 تحقق و401 هوية و404 غياب و403 صلاحية، بأمثلة أجسام. عميل يبني على عقد أخطاء واضح بدل تخمين شكل فشل.",
      "وثيقة إنتاج عامة قرار أمني: API عام يستفيد، وداخلي حساس قد يقيد الوصول للوثائق أو يعطلها إنتاجيًا. التوثيق يكشف خريطة مسارات؛ لا أسرار فيه أبدًا.",
    ],
    explanationEn: [
      "Swagger in NestJS generates an OpenAPI document from your decorators: routes, verbs, DTOs, responses. Interactive UI at /api/docs lets you try requests with a real token. Generated from code, it never drifts like a forgotten hand-written doc.",
      "Good documentation declares errors too: 400 validation, 401 identity, 404 missing, 403 permission, with body examples. Clients build on a clear error contract instead of guessing failure shape.",
      "Public production docs are a security decision: a public API benefits; a sensitive internal one may restrict or disable docs in production. Docs reveal a route map; never secrets in them.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "إعداد Swagger أساسي بوثيقة ومصادقة Bearer.",
            "شرح سطرًا سطرًا: (1) DocumentBuilder يجمع عنوانًا ووصفًا وإصدارًا. (2) addBearerAuth يضيف زر رمز في الواجهة. (3) createDocument يقرأ مزخرفات التطبيق كله. (4) setup ينشر واجهة تفاعلية على مسار.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Basic Swagger setup with document and Bearer auth.",
            "Line by line: (1) DocumentBuilder collects title, description, version. (2) addBearerAuth adds a token button in the UI. (3) createDocument reads decorators across the app. (4) setup publishes interactive UI on a path.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const config = new DocumentBuilder()\n  .setTitle('Sanad API')\n  .setDescription('Production tasks and orders API')\n  .setVersion('1.0')\n  .addBearerAuth()\n  .build();\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup('api/docs', app, document);",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "Swagger UI at http://localhost:3000/api/docs",
        },
      },
      {
        title: {
          ar: "توثيق عملية وردودها (Documenting an Operation)",
          en: "Documenting an operation and responses",
        },
        paragraphs: {
          ar: [
            "مزخرفات ApiTags وApiOperation وApiResponse تعلن مجموعة وملخصًا وحالات. ApiBearerAuth على متحكم محمي يربط زر الرمز بمساراته في التجربة.",
          ],
          en: [
            "ApiTags, ApiOperation, and ApiResponse declare group, summary, and statuses. ApiBearerAuth on a protected controller links the token button to its routes in try-out.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@ApiTags('tasks')\n@ApiBearerAuth()\n@Controller('tasks')\nexport class TasksController {\n  @Post()\n  @ApiOperation({ summary: 'Create a task' })\n  @ApiCreatedResponse({ type: TaskResponseDto })\n  @ApiBadRequestResponse({ description: 'Validation failed' })\n  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })\n  create(@Body() dto: CreateTaskDto) { /* ... */ }\n}",
          explanation: {
            ar: "نجاح وخطأ معلنان بعقد واحد.",
            en: "Success and errors declared in one contract.",
          },
          expectedOutput: "POST /tasks documented with 201, 400, 401",
        },
      },
      {
        title: {
          ar: "توثيق حقول DTO بأمثلة (DTO Fields with Examples)",
          en: "DTO fields with examples",
        },
        paragraphs: {
          ar: [
            "ApiProperty على حقل DTO يعطي مثالًا ووصفًا وحدودًا تظهر في الواجهة وتولّد عميلًا. مثال واقعي يختصر أسئلة دعم؛ مثال سر حقيقي كارثة.",
          ],
          en: [
            "ApiProperty on a DTO field gives example, description, and bounds shown in UI and client generation. A realistic example cuts support questions; a real-secret example is disaster.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export class CreateTaskDto {\n  @ApiProperty({ example: 'Ship production API', minLength: 3, maxLength: 120 })\n  @IsString() @MinLength(3) @MaxLength(120)\n  title: string;\n}",
          explanation: {
            ar: "مثال وحدود بجانب قواعد تحقق نفسها.",
            en: "Example and bounds beside the validation rules themselves.",
          },
          expectedOutput:
            'Swagger example body: {"title":"Ship production API"}',
        },
        table: {
          title: {
            ar: "جدول قرار: توثيق إنتاج؟",
            en: "Decision table: production docs?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "API عام للمطورين",
                "وثائق عامة تفاعلية",
                "اكتشاف وتجربة ذاتية",
              ],
              cellsEn: [
                "Public developer API",
                "Public interactive docs",
                "Self-serve discovery and trial",
              ],
            },
            {
              cellsAr: [
                "API داخلي حساس",
                "وثائق مقيدة أو معطلة إنتاجيًا",
                "خريطة مسارات ليست هدية",
              ],
              cellsEn: [
                "Sensitive internal API",
                "Restricted or disabled docs in production",
                "Route map is not a gift",
              ],
            },
            {
              cellsAr: [
                "عقد عميل مولّد",
                "تصدير OpenAPI JSON في CI",
                "كسر توافق يُكشف مبكرًا",
              ],
              cellsEn: [
                "Generated client contract",
                "Export OpenAPI JSON in CI",
                "Compatibility break caught early",
              ],
            },
            {
              cellsAr: [
                "أخطاء وردود",
                "توثيق حالات 400 و401 و403 و404",
                "عميل يبني على عقد فشل",
              ],
              cellsEn: [
                "Errors and responses",
                "Document 400, 401, 403, 404",
                "Client builds on failure contract",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توثيق نجاح فقط بلا أخطاء",
          en: "Documenting success only, no errors",
        },
        body: {
          ar: "عميل يخمن شكل فشل فينكسر؛ حالات خطأ بعقد.",
          en: "Client guesses failure shape and breaks; error statuses in contract.",
        },
      },
      {
        kind: "warning",
        title: { ar: "أمثلة بأسرار حقيقية", en: "Examples with real secrets" },
        body: {
          ar: "وثيقة منشورة تنسخ سرًا للعالم؛ أمثلة وهمية واقعية فقط.",
          en: "Published docs copy a secret to the world; realistic dummy examples only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وثائق داخلية عامة إنتاجيًا",
          en: "Internal docs public in production",
        },
        body: {
          ar: "خريطة مسارات حساسة مكشوفة؛ قيّد أو عطّل بحسب حساسية.",
          en: "Sensitive route map exposed; restrict or disable by sensitivity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توثيق مسار حذف",
          en: "Exercise: document delete route",
        },
        prompt: {
          ar: "وثّق DELETE بملخص و204 و401 و404 وجرّبه من الواجهة برمز.",
          en: "Document DELETE with summary and 204, 401, 404; try it from UI with token.",
        },
        requirements: {
          ar: ["ثلاث حالات موثقة", "تجربة حقيقية ناجحة"],
          en: ["Three documented statuses", "Successful real try-out"],
        },
        hint: {
          ar: "ApiNoContentResponse للحذف.",
          en: "ApiNoContentResponse for delete.",
        },
        solution: {
          language: "typescript",
          code: "@ApiOperation({ summary: 'Delete own task' })\n@ApiNoContentResponse()\n@ApiNotFoundResponse({ description: 'Task not found or not owned' })",
          explanation: {
            ar: "عقد حذف كامل نجاحًا وفشلًا.",
            en: "Complete delete contract, success and failure.",
          },
        },
      },
      {
        title: { ar: "تمرين: تصدير عقد", en: "Exercise: export contract" },
        prompt: {
          ar: "صدّر OpenAPI JSON واحفظه أثرًا في CI وقارنه بتغيير كاسر مقصود.",
          en: "Export OpenAPI JSON, save as CI artifact, diff against an intended breaking change.",
        },
        requirements: {
          ar: ["ملف JSON مولّد", "فرق كاسر مرئي"],
          en: ["Generated JSON file", "Visible breaking diff"],
        },
        hint: {
          ar: "SwaggerModule.createDocument يرجع كائنًا قابلًا للحفظ.",
          en: "createDocument returns a savable object.",
        },
        solution: {
          language: "typescript",
          code: "writeFileSync('openapi.json', JSON.stringify(document, null, 2));",
          explanation: {
            ar: "كسر عقد يُرى قبل عملاء.",
            en: "Contract break seen before clients.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وثيقة مولّدة من شيفرة لا تنحرف.",
      "نجاح وخطأ ومصادقة بعقد واحد.",
      "أمثلة واقعية وهمية لا أسرار.",
      "وثائق إنتاج قرار حساسية.",
      "تصدير JSON يحرس توافق عملاء.",
    ],
    takeawaysEn: [
      "Code-generated docs never drift.",
      "Success, errors, auth in one contract.",
      "Realistic dummy examples, no secrets.",
      "Production docs are a sensitivity decision.",
      "JSON export guards client compatibility.",
    ],
    glossary: [
      {
        term: "OpenAPI",
        definition: {
          ar: "مواصفة عقد API قابلة للقراءة آليًا.",
          en: "Machine-readable API contract specification.",
        },
      },
      {
        term: "Swagger UI",
        definition: {
          ar: "واجهة تفاعلية لتجربة API موثق.",
          en: "Interactive UI to try documented API.",
        },
      },
      {
        term: "ApiProperty",
        definition: {
          ar: "مزخرف يوثق حقل DTO ومثاله.",
          en: "Documents DTO field and example.",
        },
      },
      {
        term: "Bearer auth",
        definition: {
          ar: "مصادقة رمز في ترويسة Authorization.",
          en: "Token auth in Authorization header.",
        },
      },
      {
        term: "Contract",
        definition: {
          ar: "عقد مسارات وردود يبني عليه عميل.",
          en: "Routes/responses contract clients build on.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "const config = new DocumentBuilder()\n  .setTitle('Sanad API')\n  .setDescription('Production tasks and orders API')\n  .setVersion('1.0')\n  .addBearerAuth()\n  .build();\nconst document = SwaggerModule.createDocument(app, config);\nSwaggerModule.setup('api/docs', app, document);",
    quiz: [
      {
        questionAr: "وثيقة يدوية تختلف عن مسارات حقيقية. حل بنيوي؟",
        questionEn:
          "Hand-written docs differ from real routes. Structural fix?",
        optionsAr: [
          "توليد OpenAPI من مزخرفات الشيفرة",
          "مراجعة شهرية",
          "وثيقة أطول",
          "حذف وثائق",
        ],
        optionsEn: [
          "Generate OpenAPI from code decorators",
          "Monthly review",
          "Longer doc",
          "Delete docs",
        ],
        answer: 0,
        explanationAr: "مصدر واحد للحقيقة هو الشيفرة.",
        explanationEn: "Single source of truth is the code.",
      },
      {
        questionAr: "عميل ينكسر عند خطأ 400 غير موثق الشكل. نقص؟",
        questionEn: "Client breaks on undocumented 400 shape. Missing?",
        optionsAr: [
          "مسارات أكثر",
          "توثيق ردود خطأ بأمثلة عقد",
          "رمز أطول",
          "واجهة أجمل",
        ],
        optionsEn: [
          "More routes",
          "Documenting error responses with contract examples",
          "Longer token",
          "Prettier UI",
        ],
        answer: 1,
        explanationAr: "الفشل جزء من العقد.",
        explanationEn: "Failure is part of the contract.",
      },
      {
        questionAr: "مثال ApiProperty فيه مفتاح إنتاج حقيقي. الحكم؟",
        questionEn:
          "ApiProperty example contains a real production key. Verdict?",
        optionsAr: [
          "مفيد للتجربة",
          "آمن في وثيقة",
          "تسرب منشور؛ تدوير ومثال وهمي",
          "مطلوب Swagger",
        ],
        optionsEn: [
          "Useful for trial",
          "Safe in docs",
          "Published leak; rotate and dummy example",
          "Swagger requires it",
        ],
        answer: 2,
        explanationAr: "الوثائق تُنسخ وتُفهرس.",
        explanationEn: "Docs get copied and indexed.",
      },
      {
        questionAr: "API داخلي حساس ووثائق عامة إنتاجيًا. قرار؟",
        questionEn: "Sensitive internal API, public production docs. Decision?",
        optionsAr: [
          "عام دائمًا",
          "عام مع إخفاء عنوان",
          "عام بلا مصادقة مسارات",
          "تقييد أو تعطيل بحسب حساسية",
        ],
        optionsEn: [
          "Always public",
          "Public with hidden URL",
          "Public with unauthenticated routes",
          "Restrict or disable by sensitivity",
        ],
        answer: 3,
        explanationAr: "خريطة مسارات معلومة مهاجم.",
        explanationEn: "Route map is attacker information.",
      },
    ],
  },
  {
    slug: "architecture-modular-monolith-clean",
    titleAr:
      "معمارية متقدمة (Advanced Architecture): Modular Monolith وحدود نظيفة قبل Microservices",
    titleEn:
      "Advanced architecture: modular monolith and clean boundaries before microservices",
    summaryAr:
      "وحدات بحدود صارمة داخل نشر واحد، طبقات نظيفة عند الحاجة، ومتى تنقسم خدمة فعلًا بدل توزيع فوضى على شبكة.",
    summaryEn:
      "Strictly bounded modules in one deployment, clean layers where needed, and when to truly split a service instead of distributing chaos over a network.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/fundamentals/dynamic-modules",
    prerequisitesAr: ["الدرس السابق: توثيق OpenAPI."],
    prerequisitesEn: ["Previous lesson: OpenAPI documentation."],
    objectivesAr: [
      "تصميم Modular Monolith بوحدات ميزات وحدود تصدير.",
      "فصل طبقات: متحكم وخدمة ومستودع ونطاق عند الحاجة.",
      "منع اعتماد دائري واقتران خفي بين وحدات.",
      "قرار تقسيم خدمة بمعايير حمل وفريق وعزل فشل.",
      "استخدام أحداث داخلية لفك اقتران آثار جانبية.",
    ],
    objectivesEn: [
      "Design a modular monolith with feature modules and export boundaries.",
      "Separate layers: controller, service, repository, domain where needed.",
      "Prevent circular dependency and hidden coupling between modules.",
      "Decide service split by load, team, and failure isolation criteria.",
      "Use internal events to decouple side effects.",
    ],
    explanationAr: [
      "المونوليث المعياري (Modular Monolith) نشر واحد بوحدات ميزات حدودها صارمة: كل وحدة تصدّر عقدًا صغيرًا وتخفي داخلها. تحصل بساطة نشر ومعاملات محلية، مع قابلية تقسيم لاحق لأن الحدود مرسومة أصلًا.",
      "معمارية نظيفة (Clean Architecture) بمدخل: نطاق عمل في المركز لا يعرف HTTP ولا قاعدة، وحوله خدمات تطبيق، وعلى الحافة متحكمات ومستودعات. طبّقها حيث منطق معقد يستحق، لا طقسًا لكل CRUD بسيط يضاعف ملفات بلا قيمة.",
      "Microservices ثمن شبكة وتوزيع: فشل جزئي واتساق نهائي وتتبع موزع ونشر متعدد. تنقسم خدمة عند حمل مستقل أو فريق مستقل أو عزل فشل حقيقي، لا لأن الرسم بدا حديثًا. وزّع حدودًا نظيفة لا فوضى مقترنة.",
    ],
    explanationEn: [
      "A modular monolith is one deployment with strictly bounded feature modules: each exports a small contract and hides internals. You get deployment simplicity and local transactions, with later splitability because boundaries are already drawn.",
      "Clean architecture intro: business domain at center knowing neither HTTP nor database, application services around it, controllers and repositories at the edge. Apply where complex logic deserves it, not as ritual for every simple CRUD multiplying files without value.",
      "Microservices cost network and distribution: partial failure, eventual consistency, distributed tracing, many deployments. Split a service for independent load, independent team, or real failure isolation—not because the diagram looks modern. Distribute clean boundaries, not coupled chaos.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "حد وحدة صارم: عقد مصدّر واحد وداخل مخفي.",
            "شرح سطرًا سطرًا: (1) متحكم وخدمات ومستودع داخل وحدة الطلبات. (2) التصدير خدمة واحدة عقدًا عامًا. (3) مستودع وتسعير خاصان قابلان للتغيير بحرية. (4) حد واضح يسمح بتقسيم مستقبلي نظيف.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Strict module boundary: one exported contract, hidden internals.",
            "Line by line: (1) Controller, services, repository inside orders module. (2) Exporting one service as public contract. (3) Repository and pricing private, freely changeable. (4) Clear boundary enabling clean future split.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Module({\n  controllers: [OrdersController],\n  providers: [OrdersService, OrdersRepository, PricingService],\n  exports: [OrdersService], // only public contract\n})\nexport class OrdersModule {}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            "other modules see OrdersService only; repository and pricing stay private",
        },
      },
      {
        title: {
          ar: "أحداث داخلية لفك اقتران (Internal Events)",
          en: "Internal events for decoupling",
        },
        paragraphs: {
          ar: [
            "إنشاء طلب يطلق حدث OrderCreated تستمع له وحدات بريد ومخزون وتحليلات دون أن يعرفها الطلب. EventEmitter2 داخل مونوليث، ورسائل دائمة عند تقسيم خدمات لاحقًا.",
          ],
          en: [
            "Order creation emits OrderCreated heard by mail, inventory, and analytics modules without orders knowing them. EventEmitter2 inside monolith; durable messaging when services later split.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "this.events.emit('order.created', { orderId: order.id, userId });\n\n@OnEvent('order.created')\nasync sendConfirmation(payload: { orderId: number }) {\n  await this.mailQueue.add('order-confirmation', payload);\n}",
          explanation: {
            ar: "ناشر لا يعرف مستمعيه فلا اقتران مباشر.",
            en: "Publisher knows no listeners: no direct coupling.",
          },
          expectedOutput:
            "order created -> mail, inventory, analytics react independently",
        },
      },
      {
        title: {
          ar: "متى تنقسم خدمة فعلًا؟ (When to Split a Service)",
          en: "When to actually split a service",
        },
        paragraphs: {
          ar: [
            "تقارير تستهلك معالجًا وتخنق API تستحق عزل حمل، وفريق مستقل بإيقاع نشر مختلف يستحق حدًا، ومدفوعات بعزل أمني وامتثال تستحق فصلًا. غير ذلك مونوليث معياري أسرع تطويرًا وأسهل اتساقًا.",
          ],
          en: [
            "Reports consuming CPU and choking the API deserve load isolation; an independent team with different release cadence deserves a boundary; payments with security/compliance isolation deserve separation. Otherwise a modular monolith develops faster with easier consistency.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: مونوليث أم خدمة منفصلة؟",
            en: "Decision table: monolith or separate service?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق واحد ومنتج ينمو",
                "Modular Monolith",
                "سرعة واتساق محلي وبساطة نشر",
              ],
              cellsEn: [
                "One team, growing product",
                "Modular monolith",
                "Speed, local consistency, simple deploy",
              ],
            },
            {
              cellsAr: [
                "حمل تقارير يخنق API",
                "عامل أو خدمة تقارير معزولة",
                "عزل حمل وفشل",
              ],
              cellsEn: [
                "Report load choking API",
                "Isolated reports worker/service",
                "Load and failure isolation",
              ],
            },
            {
              cellsAr: [
                "فرق مستقلة بإيقاعات نشر",
                "خدمات بحدود وحدات",
                "استقلال تنظيمي حقيقي",
              ],
              cellsEn: [
                "Independent teams, release cadences",
                "Services along module boundaries",
                "Real organizational independence",
              ],
            },
            {
              cellsAr: [
                "رغبة في تقنية أحدث فقط",
                "ابق مونوليث وحسّن حدودًا",
                "توزيع بلا سبب ثمن شبكة",
              ],
              cellsEn: [
                "Desire for newer tech only",
                "Stay monolith, improve boundaries",
                "Distribution without reason costs network",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "Microservices قبل حدود نظيفة",
          en: "Microservices before clean boundaries",
        },
        body: {
          ar: "اقتران موزع على شبكة أصعب من مونوليث؛ حدود أولًا داخل نشر واحد.",
          en: "Coupling distributed over network is harder than monolith; boundaries first in one deployment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طبقات نظيفة طقسًا لكل CRUD",
          en: "Clean layers as ritual for every CRUD",
        },
        body: {
          ar: "ملفات مضاعفة بلا منطق؛ عمق معماري بحسب تعقيد عمل.",
          en: "Multiplied files without logic; architectural depth by business complexity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وحدة تصدّر كل داخلها",
          en: "Module exporting all internals",
        },
        body: {
          ar: "لا حد ولا حرية تغيير؛ عقد صغير مصدّر فقط.",
          en: "No boundary, no change freedom; small exported contract only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسم حدود وحدات",
          en: "Exercise: draw module boundaries",
        },
        prompt: {
          ar: "ارسم وحدات متجر وعقود تصديرها واتجاه اعتماديات بلا دائرة.",
          en: "Draw store modules, their export contracts, and dependency direction without cycles.",
        },
        requirements: {
          ar: ["عقد صغير لكل وحدة", "اتجاه اعتماد واحد"],
          en: ["Small contract per module", "One dependency direction"],
        },
        hint: { ar: "من يحتاج من فعلًا؟", en: "Who truly needs whom?" },
        solution: {
          language: "typescript",
          code: "// Orders -> Users (lookup), Orders -> Products (price/stock)\n// Payments -> Orders (status); events: order.created -> Mail",
          explanation: {
            ar: "خريطة حدود قبل شيفرة.",
            en: "Boundary map before code.",
          },
        },
      },
      {
        title: { ar: "تمرين: حدث طلب", en: "Exercise: order event" },
        prompt: {
          ar: "أطلق order.created واستمع له في بريد وتحليلات دون اقتران مباشر.",
          en: "Emit order.created and listen in mail and analytics without direct coupling.",
        },
        requirements: {
          ar: ["ناشر لا يعرف مستمعين", "مستمعان مستقلان"],
          en: ["Publisher knows no listeners", "Two independent listeners"],
        },
        hint: {
          ar: "EventEmitter2 و@OnEvent.",
          en: "EventEmitter2 and @OnEvent.",
        },
        solution: {
          language: "typescript",
          code: "this.events.emit('order.created', { orderId });",
          explanation: {
            ar: "آثار جانبية مفكوكة بحدث.",
            en: "Side effects decoupled by event.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مونوليث معياري حدود صارمة نشر واحد.",
      "عقد مصدّر صغير وداخل مخفي حر.",
      "نظافة طبقات بحسب تعقيد لا طقس.",
      "تقسيم لحمل وفريق وعزل حقيقي.",
      "أحداث تفك آثارًا جانبية.",
    ],
    takeawaysEn: [
      "Modular monolith: strict boundaries, one deployment.",
      "Small exported contract, free hidden internals.",
      "Layer cleanliness by complexity, not ritual.",
      "Split for load, team, real isolation.",
      "Events decouple side effects.",
    ],
    glossary: [
      {
        term: "Modular monolith",
        definition: {
          ar: "نشر واحد بوحدات حدودها صارمة.",
          en: "One deployment, strict module boundaries.",
        },
      },
      {
        term: "Clean architecture",
        definition: {
          ar: "نطاق مركز وحافة نقل وتخزين.",
          en: "Domain center, transport/storage edge.",
        },
      },
      {
        term: "Microservices",
        definition: {
          ar: "خدمات مستقلة نشرًا وشبكة.",
          en: "Independently deployed networked services.",
        },
      },
      {
        term: "Coupling",
        definition: {
          ar: "اقتران اعتماد متبادل يعيق تغييرًا.",
          en: "Mutual dependency hindering change.",
        },
      },
      {
        term: "Domain event",
        definition: {
          ar: "حدث عمل يعلن وقوع شيء مهم.",
          en: "Business event announcing something important.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Module({\n  controllers: [OrdersController],\n  providers: [OrdersService, OrdersRepository, PricingService],\n  exports: [OrdersService], // only public contract\n})\nexport class OrdersModule {}",
    quiz: [
      {
        questionAr: "فريق واحد ومنتج ينمو وحدود وحدات نظيفة. المعمارية الأنسب؟",
        questionEn:
          "One team, growing product, clean module boundaries. Best architecture?",
        optionsAr: [
          "Microservices فورًا",
          "Modular Monolith",
          "ملف واحد عملاق",
          "خدمة لكل جدول",
        ],
        optionsEn: [
          "Microservices immediately",
          "Modular monolith",
          "One giant file",
          "Service per table",
        ],
        answer: 1,
        explanationAr: "سرعة واتساق مع قابلية تقسيم لاحق.",
        explanationEn: "Speed and consistency with later splitability.",
      },
      {
        questionAr: "تقارير تخنق معالج API في ذروة. قرار معماري؟",
        questionEn: "Reports choke API CPU at peak. Architectural decision?",
        optionsAr: [
          "تقسيم كل وحدة خدمة",
          "تخزين مؤقت فقط دائمًا",
          "عزل تقارير عاملًا أو خدمة بحمل مستقل",
          "منع تقارير",
        ],
        optionsEn: [
          "Split every module",
          "Cache only always",
          "Isolate reports as worker/service with independent load",
          "Ban reports",
        ],
        answer: 2,
        explanationAr: "عزل حمل حقيقي يبرر حدًا.",
        explanationEn: "Real load isolation justifies a boundary.",
      },
      {
        questionAr: "CRUD بسيط بخمس طبقات نظيفة كاملة. الحكم؟",
        questionEn: "Simple CRUD with five full clean layers. Verdict?",
        optionsAr: [
          "أفضل دائمًا",
          "مطلوب NestJS",
          "أسرع أداء",
          "طقس مضاعف ملفات بلا قيمة عمل",
        ],
        optionsEn: [
          "Always best",
          "NestJS requires it",
          "Faster performance",
          "File-multiplying ritual without business value",
        ],
        answer: 3,
        explanationAr: "عمق بحسب تعقيد منطق.",
        explanationEn: "Depth by logic complexity.",
      },
      {
        questionAr: "وحدة تصدّر مستودعها وتسعيرها وكل داخلها. المشكلة؟",
        questionEn:
          "Module exports repository, pricing, all internals. Problem?",
        optionsAr: [
          "لا حد؛ تغيير داخل يكسر مستهلكين",
          "أداء أعلى",
          "اختبار أسهل دائمًا",
          "لا مشكلة",
        ],
        optionsEn: [
          "No boundary; internal change breaks consumers",
          "Higher performance",
          "Always easier testing",
          "No problem",
        ],
        answer: 0,
        explanationAr: "عقد صغير يحمي حرية داخل.",
        explanationEn: "Small contract protects internal freedom.",
      },
    ],
  },
  {
    slug: "deployment-observability-hardening",
    titleAr:
      "النشر والمراقبة والتحصين (Deployment, Observability & Hardening): Docker وصحة وسجلات وأمان إنتاج",
    titleEn:
      "Deployment, observability, and hardening: Docker, health, logs, and production security",
    summaryAr:
      "بناء إنتاجي وحاوية متعددة مراحل، فحوص صحة وجاهزية، سجلات منظمة ومقاييس، وتحصين Helmet وCORS وحد معدل وإغلاق رشيق.",
    summaryEn:
      "Production build and multi-stage container, health/readiness checks, structured logs and metrics, and Helmet/CORS/rate-limit/graceful-shutdown hardening.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/faq/multiple-servers",
    prerequisitesAr: ["الدرس السابق: معمارية وحدود."],
    prerequisitesEn: ["Previous lesson: architecture and boundaries."],
    objectivesAr: [
      "بناء نسخة إنتاج وتشغيلها بلا أدوات تطوير.",
      "كتابة Dockerfile متعدد مراحل بمستخدم غير جذري.",
      "فحص صحة وجاهزية يفرق حياة عن قدرة خدمة.",
      "سجلات منظمة بمعرف طلب ومقاييس أخطاء وزمن.",
      "تحصين Helmet وCORS محسوب وحد معدل وإغلاق رشيق.",
    ],
    objectivesEn: [
      "Build a production version and run it without dev tools.",
      "Write a multi-stage Dockerfile with non-root user.",
      "Health and readiness checks distinguishing liveness from servability.",
      "Structured logs with request id and error/latency metrics.",
      "Harden with Helmet, measured CORS, rate limiting, graceful shutdown.",
    ],
    explanationAr: [
      "بناء الإنتاج nest build يترجم TypeScript إلى dist ويشغل node dist/main.js بتبعيات إنتاج فقط. حاوية متعددة المراحل تبني في مرحلة وتنسخ ناتجًا لصورة تشغيل صغيرة بمستخدم غير جذري، فتقل سطح هجوم وحجم نشر.",
      "فحص حياة (Liveness) يقول العملية حية، وجاهزية (Readiness) تقول قاعدة وRedis متصلان فاستقبل حركة. خلطهما يعيد تشغيل عملية سليمة عند عطل قاعدة مؤقت فيفاقم حادثًا.",
      "مراقبة (Observability) سجلات منظمة JSON بمعرف طلب، ومقاييس معدل وخطأ وزمن، وتتبع عبر خدمات. تحصين: Helmet لترويسات أمان، CORS بقائمة أصول صريحة، حد معدل ضد إغراق، وإغلاق رشيق ينهي طلبات جارية عند SIGTERM.",
    ],
    explanationEn: [
      "Production build nest build compiles TypeScript to dist and runs node dist/main.js with production dependencies only. A multi-stage container builds in one stage and copies output to a small runtime image with non-root user, reducing attack surface and deploy size.",
      "Liveness says the process is alive; readiness says database and Redis are connected so accept traffic. Confusing them restarts a healthy process during a temporary database outage, worsening the incident.",
      "Observability is structured JSON logs with request id, rate/error/latency metrics, and tracing across services. Hardening: Helmet security headers, CORS with explicit origin allowlist, rate limiting against flooding, and graceful shutdown finishing in-flight requests on SIGTERM.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أبسط فحص صحة إنتاجي يرد حالة ووقت تشغيل.",
            "شرح سطرًا سطرًا: (1) ‎@Public‎ لأن فحص منصة بلا رمز مستخدم. (2) مسار health ثابت متوقع من منصة نشر. (3) حالة ووقت تشغيل بلا أسرار داخلية. (4) رد سريع لا يعتمد قاعدة لفحص حياة.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Simplest production health check returning status and uptime.",
            "Line by line: (1) @Public because platform checks carry no user token. (2) Stable health path expected by deployment platform. (3) Status and uptime without internal secrets. (4) Fast response not depending on database for liveness.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Public()\n@Get('health')\nhealth() {\n  return { status: 'ok', uptime: process.uptime() };\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'GET /api/v1/health -> 200 {"status":"ok","uptime":3600.5}',
        },
      },
      {
        title: {
          ar: "حاوية متعددة المراحل (Multi-Stage Container)",
          en: "Multi-stage container",
        },
        paragraphs: {
          ar: [
            "مرحلة بناء تثبت وتبني، ومرحلة تشغيل تنسخ dist وتبعيات إنتاج وتعمل بمستخدم node غير جذري. أسرار لا تدخل صورة؛ متغيرات منصة عند تشغيل.",
          ],
          en: [
            "Build stage installs and compiles; runtime stage copies dist and production dependencies, running as non-root node user. Secrets never enter the image; platform variables at runtime.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            'FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build && npm prune --omit=dev\n\nFROM node:22-alpine\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=build /app/dist ./dist\nCOPY --from=build /app/node_modules ./node_modules\nUSER node\nCMD ["node", "dist/main.js"]',
          explanation: {
            ar: "صورة صغيرة سطح هجومها أقل.",
            en: "Small image, smaller attack surface.",
          },
          expectedOutput:
            "image runs as node user; no dev dependencies or secrets",
        },
      },
      {
        title: {
          ar: "تحصين وإغلاق رشيق (Hardening & Graceful Shutdown)",
          en: "Hardening and graceful shutdown",
        },
        paragraphs: {
          ar: [
            "Helmet وCORS بقائمة أصول وحد معدل على مسارات حساسة، وenableShutdownHooks يغلق اتصالات وينهي طلبات جارية عند SIGTERM بدل قتل منتصف معاملة.",
          ],
          en: [
            "Helmet, CORS origin allowlist, and rate limiting on sensitive routes; enableShutdownHooks closes connections and finishes in-flight requests on SIGTERM instead of killing mid-transaction.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "app.use(helmet());\napp.enableCors({ origin: config.corsOrigins, credentials: true });\napp.enableShutdownHooks();",
          explanation: {
            ar: "تحصين حدود وإنهاء نظيف.",
            en: "Boundary hardening and clean termination.",
          },
          expectedOutput:
            "security headers present; SIGTERM drains then exits cleanly",
        },
        table: {
          title: {
            ar: "جدول قرار: إشارة مراقبة أو تحصين؟",
            en: "Decision table: observability or hardening signal?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عملية حية؟",
                "فحص حياة Liveness",
                "إعادة تشغيل عند موت فقط",
              ],
              cellsEn: [
                "Process alive?",
                "Liveness check",
                "Restart only on death",
              ],
            },
            {
              cellsAr: [
                "قاعدة متصلة لاستقبال حركة؟",
                "جاهزية Readiness",
                "إبعاد حركة بلا قتل عملية",
              ],
              cellsEn: [
                "Database connected to accept traffic?",
                "Readiness check",
                "Drain traffic without killing process",
              ],
            },
            {
              cellsAr: [
                "حادث عميل غامض",
                "سجل منظم بمعرف طلب",
                "ربط بلاغ بسطر دقيق",
              ],
              cellsEn: [
                "Vague client incident",
                "Structured log with request id",
                "Link report to exact line",
              ],
            },
            {
              cellsAr: [
                "إغراق دخول متكرر",
                "حد معدل Rate Limit",
                "حماية حساب ومعالج",
              ],
              cellsEn: [
                "Repeated login flooding",
                "Rate limiting",
                "Protect account and CPU",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حاوية تعمل جذريًا بأسرار صورة",
          en: "Container running root with image secrets",
        },
        body: {
          ar: "اختراق عملية يصير سيطرة كاملة؛ مستخدم غير جذري وأسرار منصة.",
          en: "Process compromise becomes full control; non-root user and platform secrets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "CORS نجمة مع بيانات اعتماد",
          en: "Wildcard CORS with credentials",
        },
        body: {
          ar: "أي موقع يطلب باسم مستخدم؛ قائمة أصول صريحة.",
          en: "Any site requests as the user; explicit origin allowlist.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قتل فجائي منتصف معاملة",
          en: "Abrupt kill mid-transaction",
        },
        body: {
          ar: "نصف حالة وطلبات ضائعة؛ إغلاق رشيق يصرف جاريًا.",
          en: "Half state and lost requests; graceful shutdown drains in-flight.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جاهزية قاعدة",
          en: "Exercise: database readiness",
        },
        prompt: {
          ar: "أضف /health/ready يفحص قاعدة وRedis ويرد 503 عند انقطاع أيهما.",
          en: "Add /health/ready checking database and Redis, returning 503 if either is down.",
        },
        requirements: {
          ar: ["503 عند انقطاع", "حياة منفصلة تبقى 200"],
          en: ["503 on outage", "Separate liveness stays 200"],
        },
        hint: {
          ar: "SELECT 1 وPING بمهلة قصيرة.",
          en: "SELECT 1 and PING with short timeout.",
        },
        solution: {
          language: "typescript",
          code: "@Get('health/ready')\nasync ready() { await this.prisma.$queryRaw`SELECT 1`; return { ready: true }; }",
          explanation: {
            ar: "جاهزية تفرق عن حياة.",
            en: "Readiness distinct from liveness.",
          },
        },
      },
      {
        title: { ar: "تمرين: حد معدل دخول", en: "Exercise: login rate limit" },
        prompt: {
          ar: "طبّق حد 5 محاولات دخول بالدقيقة لكل IP واختبر السادسة 429.",
          en: "Apply 5 login attempts per minute per IP; test the sixth returns 429.",
        },
        requirements: {
          ar: ["429 عند تجاوز", "مسار دخول فقط أشد"],
          en: ["429 on excess", "Stricter on login only"],
        },
        hint: {
          ar: "ThrottlerModule ومزخرف Throttle.",
          en: "ThrottlerModule and Throttle decorator.",
        },
        solution: {
          language: "typescript",
          code: "@Throttle({ default: { limit: 5, ttl: 60_000 } })\n@Post('login')",
          explanation: {
            ar: "إغراق دخول يُصد بحد.",
            en: "Login flooding stopped by limit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حاوية مراحل ومستخدم غير جذري بلا أسرار.",
      "حياة غير جاهزية في فحوص منصة.",
      "سجلات منظمة بمعرف ومقاييس خطأ وزمن.",
      "Helmet وCORS صريح وحد معدل.",
      "إغلاق رشيق يصرف طلبات جارية.",
    ],
    takeawaysEn: [
      "Multi-stage container, non-root, no secrets.",
      "Liveness is not readiness in platform checks.",
      "Structured logs with id, error/latency metrics.",
      "Helmet, explicit CORS, rate limiting.",
      "Graceful shutdown drains in-flight requests.",
    ],
    glossary: [
      {
        term: "Liveness",
        definition: {
          ar: "فحص حياة عملية فقط.",
          en: "Process-alive check only.",
        },
      },
      {
        term: "Readiness",
        definition: {
          ar: "جاهزية تبعيات لاستقبال حركة.",
          en: "Dependencies ready to accept traffic.",
        },
      },
      {
        term: "Observability",
        definition: {
          ar: "قابلية فهم نظام من سجلات ومقاييس وتتبع.",
          en: "Understanding system via logs, metrics, traces.",
        },
      },
      {
        term: "Rate limiting",
        definition: {
          ar: "حد معدل طلبات ضد إغراق.",
          en: "Request-rate cap against flooding.",
        },
      },
      {
        term: "Graceful shutdown",
        definition: {
          ar: "إغلاق ينهي جاريًا قبل خروج.",
          en: "Shutdown finishing in-flight before exit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Public()\n@Get('health')\nhealth() {\n  return { status: 'ok', uptime: process.uptime() };\n}",
    quiz: [
      {
        questionAr:
          "قاعدة انقطعت مؤقتًا والمنصة تعيد تشغيل عملية سليمة مرارًا. خلط أي فحص؟",
        questionEn:
          "Database briefly down, platform keeps restarting healthy process. Which check confused?",
        optionsAr: [
          "صحة بلا فحص",
          "منفذ بخطأ",
          "حياة بجاهزية؛ جاهزية تبعد حركة بلا قتل",
          "CORS بحد معدل",
        ],
        optionsEn: [
          "Health without check",
          "Port with error",
          "Liveness with readiness; readiness drains without killing",
          "CORS with rate limit",
        ],
        answer: 2,
        explanationAr: "موت عملية غير عطل تبعية.",
        explanationEn: "Process death is not dependency outage.",
      },
      {
        questionAr: "CORS أصول نجمة مع credentials. الخطر؟",
        questionEn: "Wildcard CORS origins with credentials. Danger?",
        optionsAr: [
          "بطء فقط",
          "لا خطر مع HTTPS",
          "حجم رد أكبر",
          "مواقع غريبة تطلب باسم مستخدم داخل",
        ],
        optionsEn: [
          "Only slowness",
          "No danger with HTTPS",
          "Bigger response",
          "Foreign sites request as logged-in user",
        ],
        answer: 3,
        explanationAr: "قائمة أصول صريحة موثوقة.",
        explanationEn: "Explicit trusted origin allowlist.",
      },
      {
        questionAr: "نشر جديد يقتل طلبات جارية منتصف معاملة. الإصلاح؟",
        questionEn: "New deploy kills in-flight requests mid-transaction. Fix?",
        optionsAr: [
          "إغلاق رشيق يصرف جاريًا عند SIGTERM",
          "نشر أسرع",
          "مهلة عميل أطول",
          "إعادة محاولة عمياء",
        ],
        optionsEn: [
          "Graceful shutdown draining in-flight on SIGTERM",
          "Faster deploy",
          "Longer client timeout",
          "Blind retry",
        ],
        answer: 0,
        explanationAr: "إنهاء نظيف قبل خروج.",
        explanationEn: "Clean finish before exit.",
      },
      {
        questionAr: "حاوية جذريًا وبها سر إنتاج. حكمان؟",
        questionEn:
          "Root container containing production secret. Two verdicts?",
        optionsAr: [
          "أسرع وآمن",
          "سطح هجوم كامل وتسرب صورة؛ غير جذري ومدير أسرار",
          "مطلوب Docker",
          "آمن داخليًا",
        ],
        optionsEn: [
          "Faster and safe",
          "Full attack surface and image leak; non-root and secret manager",
          "Docker requires it",
          "Safe internally",
        ],
        answer: 1,
        explanationAr: "أقل امتياز وأسرار خارج صورة.",
        explanationEn: "Least privilege, secrets outside image.",
      },
    ],
  },
  {
    slug: "capstone-production-api",
    titleAr:
      "المشروع الختامي: API إنتاجي كامل (Capstone Production API) بسلّم تقييم 100 نقطة",
    titleEn: "Capstone: complete production API with a 100-point rubric",
    summaryAr:
      "تجميع الكورس كله في API متجر إنتاجي: مصادقة وأدوار ومنتجات وطلبات وملفات وطوابير وتوثيق واختبار ونشر ومراقبة.",
    summaryEn:
      "Assembling the whole course into a production store API: auth, roles, products, orders, files, queues, docs, tests, deployment, and monitoring.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/",
    prerequisitesAr: ["كل وحدات الكورس السابقة."],
    prerequisitesEn: ["All previous course units."],
    objectivesAr: [
      "بناء API متجر بوحدات مصادقة ومنتجات وطلبات وملفات.",
      "تطبيق أمن كامل: تحقق وحارس وأدوار وملكية وتحصين.",
      "بيانات بمعاملات وهجرات وبذر وطابور بريد.",
      "توثيق OpenAPI واختبارات وحدة وe2e حاسمة.",
      "نشر حاوية بفحص صحة وسجلات ومراقبة وتقييم بسلّم.",
    ],
    objectivesEn: [
      "Build a store API with auth, products, orders, and files modules.",
      "Apply full security: validation, guards, roles, ownership, hardening.",
      "Data with transactions, migrations, seed, and mail queue.",
      "OpenAPI docs and decisive unit plus e2e tests.",
      "Deploy a container with health, logs, monitoring, rubric assessment.",
    ],
    explanationAr: [
      "مشروع ختامي متجر إنتاجي يجمع كل طبقة تعلمتها: تسجيل ودخول JWT وأدوار مشرف وعميل، منتجات ببحث وترقيم وتخزين مؤقت، طلبات بمعاملة مخزون وملكية، صورة منتج مرفوعة متحقق منها، بريد تأكيد بطابور، وتوثيق واختبار ونشر مراقب.",
      "معمارية Modular Monolith بوحدات Auth وUsers وProducts وOrders وFiles وMail، عقود تصدير صغيرة وأحداث طلب. لا Microservices استعراضية؛ حدود نظيفة داخل نشر واحد قابل للتقسيم عند سبب حقيقي.",
      "سلّم تقييم 100 نقطة يوزع: وظائف وبيانات 25، أمن ومصادقة وتفويض 25، اختبار وتوثيق 20، نشر ومراقبة وتحصين 20، معمارية ونظافة شيفرة 10. اجتياز بوابة وحدة أخيرة 60% ككل وحدات الكورس، وإتقان 85% فأعلى.",
    ],
    explanationEn: [
      "A production store capstone joins every layer you learned: signup and JWT login, admin/customer roles, products with search, pagination, and cache, orders with stock transaction and ownership, validated product image upload, confirmation mail via queue, docs, tests, and monitored deployment.",
      "Modular monolith architecture with Auth, Users, Products, Orders, Files, and Mail modules, small export contracts, and order events. No showy microservices; clean boundaries in one deployment splittable for a real reason.",
      "A 100-point rubric: functionality and data 25, security/auth/authorization 25, testing and documentation 20, deployment/monitoring/hardening 20, architecture and code cleanliness 10. Final unit gate passes at 60% like all course units; mastery at 85%+.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أصغر شريحة ختامية عاملة: إنشاء طلب بمعاملة مخزون.",
            "شرح سطرًا سطرًا: (1) معاملة تجمع فحص مخزون وخصمًا وإنشاء طلب. (2) نقص مخزون يرمي فيتراجع كل شيء. (3) مالك الطلب من رمز JWT لا جسم عميل. (4) بريد تأكيد بطابور لا يعطل رد طلب.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Smallest working capstone slice: creating an order with stock transaction.",
            "Line by line: (1) Transaction joins stock check, deduction, order creation. (2) Short stock throws, everything rolls back. (3) Order owner from JWT, not client body. (4) Confirmation mail queued, not blocking order response.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "async createOrder(user: AuthUser, dto: CreateOrderDto) {\n  return this.prisma.$transaction(async (tx) => {\n    const product = await tx.product.findUnique({ where: { id: dto.productId } });\n    if (!product || product.stock < dto.qty) {\n      throw new BadRequestException('Out of stock');\n    }\n    await tx.product.update({\n      where: { id: dto.productId },\n      data: { stock: { decrement: dto.qty } },\n    });\n    const order = await tx.order.create({\n      data: { userId: user.id, productId: dto.productId, qty: dto.qty },\n    });\n    await this.mailQueue.add('order-confirmation', { orderId: order.id });\n    return order;\n  });\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            "POST /orders -> 201 order; stock decremented; confirmation queued",
        },
      },
      {
        title: {
          ar: "خطة بناء بمراحل قابلة للتحقق (Verifiable Build Plan)",
          en: "Verifiable build plan",
        },
        paragraphs: {
          ar: [
            "ابنِ بمراحل كل منها تعمل وتختبر: هيكل ووحدات، مصادقة وأدوار، منتجات وطلبات بمعاملات، ملفات وطابور وتخزين مؤقت، توثيق واختبار، حاوية ونشر ومراقبة. لا مرحلة عملاقة بلا تحقق.",
          ],
          en: [
            "Build in stages each working and tested: skeleton and modules, auth and roles, products and orders with transactions, files/queue/cache, docs and tests, container/deploy/monitoring. No giant unverified stage.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Stage checklist\n# 1 modules + health        2 auth + roles + ownership\n# 3 products + orders tx    4 upload + queue + cache\n# 5 swagger + unit/e2e      6 docker + deploy + logs",
          explanation: {
            ar: "تحقق بعد كل مرحلة لا في النهاية فقط.",
            en: "Verify after each stage, not only at the end.",
          },
          expectedOutput: "each stage: running app + passing tests + commit",
        },
      },
      {
        title: {
          ar: "سلّم تقييم 100 نقطة (100-Point Rubric)",
          en: "100-point rubric",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك بصدق قبل عرض: وظائف وبيانات، أمن، اختبار وتوثيق، نشر ومراقبة، معمارية. كل بند بدليل: اختبار ناجح أو رابط وثائق أو سجل نشر، لا ادعاء.",
          ],
          en: [
            "Grade your project honestly before presenting: functionality/data, security, testing/docs, deployment/monitoring, architecture. Every item with evidence: passing test, docs link, or deploy log—not claims.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: سلّم تقييم المشروع الختامي",
            en: "Decision table: capstone rubric",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وظائف وبيانات ومعاملات وهجرات",
                "25 نقطة",
                "متجر يعمل بلا نصف حالة",
              ],
              cellsEn: [
                "Functionality, data, transactions, migrations",
                "25 points",
                "Working store, no half states",
              ],
            },
            {
              cellsAr: [
                "أمن ومصادقة وأدوار وملكية وتحصين",
                "25 نقطة",
                "IDOR وتعيين جماعي مغلقان باختبار",
              ],
              cellsEn: [
                "Security, auth, roles, ownership, hardening",
                "25 points",
                "IDOR and mass assignment closed by tests",
              ],
            },
            {
              cellsAr: [
                "اختبار وحدة وe2e وتوثيق OpenAPI",
                "20 نقطة",
                "رفض أمن وعقد خطأ موثقان",
              ],
              cellsEn: [
                "Unit/e2e tests and OpenAPI docs",
                "20 points",
                "Security rejection and error contract documented",
              ],
            },
            {
              cellsAr: [
                "نشر حاوية وصحة وسجلات ومراقبة",
                "20 نقطة",
                "جاهزية وإغلاق رشيق مثبتان",
              ],
              cellsEn: [
                "Container deploy, health, logs, monitoring",
                "20 points",
                "Readiness and graceful shutdown proven",
              ],
            },
            {
              cellsAr: [
                "معمارية وحدات ونظافة شيفرة",
                "10 نقاط",
                "حدود صارمة وعقود صغيرة",
              ],
              cellsEn: [
                "Module architecture and code cleanliness",
                "10 points",
                "Strict boundaries, small contracts",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء كل شيء دفعة بلا تحقق مرحلي",
          en: "Building everything at once without stage verification",
        },
        body: {
          ar: "عطل أخير غامض المكان؛ مرحلة تعمل وتختبر ثم التالية.",
          en: "Final failure with vague location; working tested stage, then next.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أمن يؤجل لما بعد وظائف",
          en: "Security postponed after functionality",
        },
        body: {
          ar: "ثغرات تتجذر في تصميم؛ حارس وملكية وتحقق من أول شريحة.",
          en: "Flaws root into design; guard, ownership, validation from first slice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عرض بلا دليل اختبار ونشر",
          en: "Presentation without test/deploy evidence",
        },
        body: {
          ar: "ادعاء لا يقنع؛ روابط وثائق وسجلات واختبارات ناجحة.",
          en: "Claims do not convince; docs links, logs, passing tests do.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شريحة عمودية كاملة",
          en: "Exercise: complete vertical slice",
        },
        prompt: {
          ar: "نفّذ تسجيلًا ودخولًا وإنشاء طلب بمعاملة وبريد طابور كشريحة واحدة مختبرة e2e.",
          en: "Implement signup, login, order creation with transaction and queued mail as one e2e-tested slice.",
        },
        requirements: {
          ar: ["سيناريو e2e ناجح", "رفض ملكية مثبت"],
          en: ["Passing e2e scenario", "Ownership rejection proven"],
        },
        hint: {
          ar: "مراحل صغيرة بتحقق كل منها.",
          en: "Small stages, each verified.",
        },
        solution: {
          language: "typescript",
          code: "// e2e: signup -> login -> create order 201 -> other user patch 404",
          explanation: {
            ar: "عمق كامل في شريحة ضيقة أولًا.",
            en: "Full depth in a narrow slice first.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم ذاتي بالسلّم",
          en: "Exercise: rubric self-assessment",
        },
        prompt: {
          ar: "قيّم مشروعك ببنود 100 نقطة مع دليل لكل بند وخطة سد أكبر فجوة.",
          en: "Grade your project by the 100-point rubric with evidence per item and a plan for the biggest gap.",
        },
        requirements: {
          ar: ["دليل لكل بند", "فجوة أكبر وخطة"],
          en: ["Evidence per item", "Biggest gap and plan"],
        },
        hint: {
          ar: "صدق تقييم يسبق تحسينًا حقيقيًا.",
          en: "Honest grading precedes real improvement.",
        },
        solution: {
          language: "typescript",
          code: "// Functionality 22/25 (evidence: e2e) ; Security 20/25 (gap: rate limit)",
          explanation: {
            ar: "تقييم بدليل لا انطباع.",
            en: "Assessment by evidence, not vibe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع يجمع كل طبقات الكورس عاملة.",
      "مراحل صغيرة متحقق منها لا دفعة عملاقة.",
      "أمن من أول شريحة لا تأجيل.",
      "سلّم 100 نقطة بدليل لكل بند.",
      "حدود نظيفة قابلة تقسيم عند سبب.",
    ],
    takeawaysEn: [
      "Project joins all course layers working.",
      "Small verified stages, not giant batch.",
      "Security from first slice, never postponed.",
      "100-point rubric with evidence per item.",
      "Clean boundaries splittable for a reason.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس.",
          en: "Final project joining course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم ببنود ونقاط معلنة.",
          en: "Assessment scale with declared items and points.",
        },
      },
      {
        term: "Vertical slice",
        definition: {
          ar: "شريحة ضيقة كاملة عبر كل طبقات.",
          en: "Narrow complete slice through all layers.",
        },
      },
      {
        term: "Evidence",
        definition: {
          ar: "دليل اختبار أو سجل يثبت بندًا.",
          en: "Test or log proving an item.",
        },
      },
      {
        term: "Mastery",
        definition: {
          ar: "إتقان 85% فأعلى فوق اجتياز 60%.",
          en: "Mastery 85%+ above 60% pass.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "async createOrder(user: AuthUser, dto: CreateOrderDto) {\n  return this.prisma.$transaction(async (tx) => {\n    const product = await tx.product.findUnique({ where: { id: dto.productId } });\n    if (!product || product.stock < dto.qty) {\n      throw new BadRequestException('Out of stock');\n    }\n    await tx.product.update({\n      where: { id: dto.productId },\n      data: { stock: { decrement: dto.qty } },\n    });\n    const order = await tx.order.create({\n      data: { userId: user.id, productId: dto.productId, qty: dto.qty },\n    });\n    await this.mailQueue.add('order-confirmation', { orderId: order.id });\n    return order;\n  });\n}",
    quiz: [
      {
        questionAr:
          "طلب أُنشئ وبريد تأكيد علق فتأخر رد عميل 20 ثانية. خلل تصميم؟",
        questionEn:
          "Order created, confirmation mail hung, client waited 20s. Design flaw?",
        optionsAr: [
          "معاملة مخزون",
          "JWT قصير",
          "ترقيم مؤشر",
          "بريد متزامن في طلب بدل طابور خلفي",
        ],
        optionsEn: [
          "Stock transaction",
          "Short JWT",
          "Cursor pagination",
          "Synchronous mail in request instead of background queue",
        ],
        answer: 3,
        explanationAr: "عمل بطيء لا يعطل ردًا.",
        explanationEn: "Slow work must not block response.",
      },
      {
        questionAr: "مشروع وظائف كاملة بلا اختبار ملكية. أكبر خطر تقييم؟",
        questionEn:
          "Full-function project without ownership test. Biggest assessment risk?",
        optionsAr: [
          "ثغرة IDOR غير مكتشفة رغم وظائف تعمل",
          "بطء وثائق",
          "حجم حاوية",
          "اسم وحدة",
        ],
        optionsEn: [
          "Undiscovered IDOR despite working functions",
          "Slow docs",
          "Container size",
          "Module name",
        ],
        answer: 0,
        explanationAr: "أمن غير مختبر ادعاء.",
        explanationEn: "Untested security is a claim.",
      },
      {
        questionAr: "بناء ختامي بمراحل متحقق منها أفضل من دفعة واحدة لأن؟",
        questionEn: "Staged verified capstone build beats one batch because?",
        optionsAr: [
          "شيفرة أقل دائمًا",
          "عطل يحدد مكانه بمرحلة صغيرة",
          "لا اختبار لازم",
          "نشر أسرع دائمًا",
        ],
        optionsEn: [
          "Always less code",
          "Failure locates to a small stage",
          "No tests needed",
          "Always faster deploy",
        ],
        answer: 1,
        explanationAr: "تحقق مرحلي يضيق بحث عطل.",
        explanationEn: "Stage verification narrows fault search.",
      },
      {
        questionAr: "سلّم تقييم بلا دليل لكل بند قيمته؟",
        questionEn: "Rubric without evidence per item, its value?",
        optionsAr: [
          "كافٍ إن صدقنا",
          "أسرع",
          "انطباع لا تقييم؛ دليل اختبار وسجل ووثيقة",
          "مطلوب رسميًا",
        ],
        optionsEn: [
          "Enough if honest",
          "Faster",
          "Impression not assessment; test, log, docs evidence",
          "Officially required",
        ],
        answer: 2,
        explanationAr: "نقطة بدليل أو لا نقطة.",
        explanationEn: "Point with evidence or no point.",
      },
    ],
  },
];
