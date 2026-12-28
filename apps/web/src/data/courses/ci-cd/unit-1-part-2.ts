import type { CourseLesson } from "@/data/course-types";

export const cicdUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "build-and-test-stages",
    titleAr:
      "مراحل البناء والاختبار (Build & Test Stages): هرم الاختبار (Test Pyramid) والتوازي والاختبارات المتذبذبة (Flaky Tests)",
    titleEn:
      "Build and test stages: the test pyramid, parallelism, and flaky tests",
    summaryAr:
      "قلب CI النابض: بناء حتمي واختبارات سريعة موثوقة تقول الحقيقة. نبني هرم اختبار متوازنًا لمتجرنا — وحدة كثيرة سريعة، تكامل أقل، متصفح قليل حاسم — ونوازيها ونقسمها (Sharding) لتعود النتيجة في دقائق، ونتعامل مع الاختبار المتذبذب كعدوّ ثقة لا كإزعاج عابر.",
    summaryEn:
      "The beating heart of CI: a deterministic build and fast, trustworthy tests that tell the truth. We build a balanced test pyramid for our store—many fast unit tests, fewer integration, few decisive browser tests—parallelize and shard them so results return in minutes, and treat the flaky test as an enemy of trust, not a passing annoyance.",
    duration: "55 دقيقة",
    source: "https://martinfowler.com/articles/practical-test-pyramid.html",
    prerequisitesAr: [
      "سير عمل GitHub Actions من الدرس السابق.",
      "كتابة اختبار وحدة واحد على الأقل بأي إطار.",
    ],
    prerequisitesEn: [
      "GitHub Actions workflow from the previous lesson.",
      "Writing at least one unit test in any framework.",
    ],
    objectivesAr: [
      "تصميم هرم اختبار متوازن وتبرير نسب كل طبقة بالتكلفة والثقة.",
      "جعل البناء حتميًا: ملف قفل وإصدارات مثبتة وبيئة معلنة.",
      "تسريع الاختبارات بالتوازي والتقسيم (Sharding) وقياس الأثر.",
      "تشخيص اختبار متذبذب (Flaky) وعزله وإصلاح جذره لا إعادة تشغيله.",
      "نشر تقارير اختبار وتغطية كآثار يقرأها الفريق لا أرقامًا للزينة.",
    ],
    objectivesEn: [
      "Design a balanced test pyramid justifying each layer by cost and confidence.",
      "Make the build deterministic: lockfile, pinned versions, declared environment.",
      "Speed tests with parallelism and sharding and measure the effect.",
      "Diagnose a flaky test, quarantine it, and fix its root instead of rerunning.",
      "Publish test and coverage reports as artifacts the team reads, not decorative numbers.",
    ],
    explanationAr: [
      "هرم الاختبار (Test Pyramid) قاعدة توزيع: قاعدة عريضة من اختبارات وحدة (Unit Tests) سريعة معزولة تختبر منطقًا واحدًا بلا شبكة أو قاعدة بيانات، وطبقة وسطى اختبارات تكامل (Integration Tests) تتحقق من تعاون المكونات الحقيقية كقاعدة البيانات وواجهة API، وقمة صغيرة اختبارات شاملة (End-to-End) عبر المتصفح لمسارات المستخدم الحرجة كإتمام الشراء. كلما صعدت بطؤ الاختبار وهشّ وغلت صيانته، لكنه اقترب من تجربة المستخدم الحقيقية.",
      "البناء الحتمي (Deterministic Build) يعني أن نفس الالتزام ينتج نفس الناتج اليوم وغدًا: تبعيات مثبتة بملف قفل (Lockfile) يُثبَّت بـnpm ci لا npm install، إصدار Node معلن ومثبت، ولا اعتماد على حالة آلة المطور. بناء ينجح «عندي» ويفشل في CI ليس لغزًا بل اختلاف بيئة لم يُعلن؛ المشغّل النظيف يكشفه وهذا فضله.",
      "سرعة التغذية الراجعة (Feedback Speed) تحدد هل يستخدم الفريق CI فعلًا: نتيجة في خمس دقائق تُنتظر، وفي أربعين دقيقة تُتجاهل ويُدمج قبلها. أدوات التسريع: توازي الوظائف، تقسيم الاختبارات على مشغّلات متوازية (Sharding) بتوازن زمني، تخزين مؤقت للتبعيات، وتشغيل الاختبارات المتأثرة بالتغيير أولًا في طلب الدمج مع المجموعة الكاملة عند الدمج للجذع أو ليلًا.",
      "الاختبار المتذبذب (Flaky Test) ينجح ويفشل على نفس الشيفرة: توقيت، ترتيب، حالة مشتركة، شبكة حقيقية. خطره ليس دقيقة ضائعة بل قتل الثقة: حين يتعلم الفريق إعادة التشغيل حتى يخضرّ، يمر كسر حقيقي يومًا ما بنفس الطريقة. السياسة: عزل فوري في قائمة حجر (Quarantine) بمالك وتاريخ، إصلاح جذر أو حذف، ولا إعادة تشغيل صامتة أبدًا كحل دائم.",
    ],
    explanationEn: [
      "The test pyramid is a distribution rule: a wide base of fast isolated unit tests checking one logic piece without network or database, a middle layer of integration tests verifying real components cooperating like database and API, and a small top of end-to-end browser tests for critical user paths like checkout. Higher means slower, more fragile, costlier to maintain, but closer to real user experience.",
      "A deterministic build means the same commit produces the same output today and tomorrow: dependencies pinned by a lockfile installed with npm ci not npm install, a declared pinned Node version, and no dependence on a developer machine's state. A build passing 'on my machine' and failing in CI is not a mystery but an undeclared environment difference; the clean runner exposes it, and that is its virtue.",
      "Feedback speed decides whether the team actually uses CI: a five-minute result is awaited; a forty-minute one is ignored and merged around. Speed tools: job parallelism, sharding tests across parallel runners with time balancing, dependency caching, and running change-affected tests first on the PR with the full suite on trunk merge or nightly.",
      "A flaky test passes and fails on the same code: timing, ordering, shared state, real network. Its danger is not a lost minute but killed trust: when the team learns to rerun until green, a real break will one day pass the same way. Policy: immediate quarantine with owner and date, root fix or deletion, and never silent reruns as a permanent solution.",
    ],
    sections: [
      {
        title: {
          ar: "هرم متجرنا بالأرقام والزمن",
          en: "Our store pyramid in numbers and time",
        },
        paragraphs: {
          ar: [
            "توزيع عملي لمتجرنا: ٤٠٠ اختبار وحدة في ٤٠ ثانية لمنطق التسعير والخصومات والمخزون، ٦٠ اختبار تكامل في ٣ دقائق لقاعدة بيانات حقيقية في حاوية خدمة (Service Container) وواجهات API، و١٢ اختبار متصفح في ٤ دقائق لمسارات: تصفح، سلة، دفع، تأكيد طلب. المجموع بتغذية راجعة تحت عشر دقائق بالتوازي.",
            "اختبار التكامل يحتاج بيئة حقيقية رخيصة: حاوية PostgreSQL كخدمة في سير العمل بفحص صحة، وبيانات بذرة (Seed) حتمية، وتنظيف بين الاختبارات بعزل معاملات أو قواعد مؤقتة. محاكاة كل شيء (Mocks) في كل طبقة تعطي خضرة كاذبة تنكسر عند أول احتكاك حقيقي.",
          ],
          en: [
            "A practical store distribution: 400 unit tests in 40 seconds for pricing, discount, and inventory logic; 60 integration tests in 3 minutes against a real database in a service container and APIs; 12 browser tests in 4 minutes for paths: browse, cart, pay, order confirmation. Total feedback under ten minutes with parallelism.",
            "Integration tests need a cheap real environment: a PostgreSQL service container in the workflow with a health check, deterministic seed data, and cleanup between tests via transaction isolation or temporary databases. Mocking everything at every layer gives false green that breaks at first real contact.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  integration:\n    runs-on: ubuntu-latest\n    services:\n      db:\n        image: postgres:16\n        env: { POSTGRES_PASSWORD: test-only }\n        options: >-\n          --health-cmd "pg_isready" --health-interval 5s\n        ports: ["5432:5432"]\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run test:integration\n        env: { DATABASE_URL: postgres://postgres:test-only@localhost:5432/test }',
          explanation: {
            ar: "قاعدة بيانات حقيقية كخدمة بفحص صحة لاختبارات التكامل.",
            en: "A real database as a health-checked service for integration tests.",
          },
          expectedOutput: "60 integration tests passed (2m 48s)",
        },
        table: {
          title: {
            ar: "قرار: أين تختبر هذا السلوك؟",
            en: "Decision: where do you test this behavior?",
          },
          headers: {
            ar: ["السلوك", "الطبقة", "لماذا", "مثال متجر"],
            en: ["Behavior", "Layer", "Why", "Store example"],
          },
          rows: [
            {
              cellsAr: [
                "حساب خصم وحدوده",
                "وحدة",
                "منطق نقي سريع بلا بيئة",
                "كوبون ١٠٪ بسقف أقصى",
              ],
              cellsEn: [
                "Discount calculation and bounds",
                "Unit",
                "Pure fast logic, no environment",
                "10% coupon with a cap",
              ],
            },
            {
              cellsAr: [
                "حفظ طلب واسترجاعه",
                "تكامل",
                "قاعدة حقيقية وقيودها",
                "طلب ببنوده في PostgreSQL",
              ],
              cellsEn: [
                "Saving and retrieving an order",
                "Integration",
                "Real database and its constraints",
                "Order with items in PostgreSQL",
              ],
            },
            {
              cellsAr: [
                "إتمام شراء كامل",
                "شامل متصفح",
                "مسار مستخدم حرج عبر الواجهة",
                "سلة ثم دفع ثم تأكيد",
              ],
              cellsEn: [
                "Complete checkout",
                "End-to-end browser",
                "Critical user path through the UI",
                "Cart, pay, confirmation",
              ],
            },
            {
              cellsAr: [
                "مظهر زر بلون معين",
                "لا اختبار آلي غالبًا",
                "هش وقليل القيمة؛ مراجعة بصرية",
                "لقطة مرجعية عند الحاجة",
              ],
              cellsEn: [
                "A button's exact color",
                "Usually no automated test",
                "Fragile, low value; visual review",
                "Reference screenshot if needed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التقسيم والتوازي: من ٢٠ دقيقة إلى ٥",
          en: "Sharding and parallelism: from 20 minutes to 5",
        },
        paragraphs: {
          ar: [
            "حين تكبر مجموعة المتصفح إلى ٢٠ دقيقة، قسمها على أربعة مشغّلات بمصفوفة (Matrix) كلٌّ يأخذ ربع الاختبارات بتوازن زمني من تشغيلات سابقة لا بعدد الملفات، لأن ملفًا واحدًا بطيئًا يفسد التوازن. واجمع التقارير في وظيفة ختامية واحدة تعرض النتيجة الموحدة.",
            "قِس قبل أن توازي: أبطأ عشرة اختبارات غالبًا نصف الزمن، وإصلاح انتظار ثابت (Sleep) واحد قد يغني عن مشغّلات إضافية مدفوعة. التوازي يشتري الزمن بالمال؛ الإصلاح الجذري يوفرهما معًا.",
          ],
          en: [
            "When the browser suite grows to 20 minutes, shard it across four runners with a matrix, each taking a quarter balanced by historical timing, not file count, because one slow file ruins balance. Aggregate reports in one final job showing the unified result.",
            "Measure before parallelizing: the slowest ten tests are often half the time, and fixing one fixed sleep may spare extra paid runners. Parallelism buys time with money; root fixes save both.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "jobs:\n  e2e:\n    runs-on: ubuntu-latest\n    strategy:\n      fail-fast: false\n      matrix: { shard: [1, 2, 3, 4] }\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npx playwright test --shard=${{ matrix.shard }}/4",
          explanation: {
            ar: "أربعة أجزاء متوازية بلا إلغاء متبادل عند فشل جزء.",
            en: "Four parallel shards without cancelling each other on one failure.",
          },
          expectedOutput: "shard 1/4 ✓  2/4 ✓  3/4 ✓  4/4 ✓  (5m 03s)",
        },
      },
      {
        title: {
          ar: "سياسة المتذبذب: حجر وإصلاح وحذف",
          en: "Flaky policy: quarantine, fix, delete",
        },
        paragraphs: {
          ar: [
            "عند رصد تذبذب: سجّله بتذكرة ومالك، انقله لقائمة حجر تعمل ولا تحجب الدمج لكنها مرئية بتقرير أسبوعي، وشخّص الجذر: انتظار زمني ثابت يستبدل بانتظار شرط، حالة مشتركة تعزل، ترتيب عشوائي يكشف اعتمادًا خفيًا يصلح، شبكة خارجية تستبدل بخادم وهمي محلي. مهلة الإصلاح أسبوعان ثم حذف أو إعادة كتابة؛ اختبار لا يثق به أحد أسوأ من غيابه.",
            "قِس معدل التذبذب نفسه كمؤشر صحة خط: نسبة تشغيلات فشلت ثم نجحت بلا تغيير شيفرة. هدف عملي تحت ١٪، وارتفاعه إشارة توقف عن إضافة اختبارات جديدة حتى يستقر الموجود.",
          ],
          en: [
            "On detecting flakiness: ticket it with an owner, move it to a quarantine list that runs without blocking merges but stays visible in a weekly report, and diagnose the root: fixed sleeps become condition waits, shared state gets isolated, random order exposes hidden dependencies to fix, external network becomes a local fake server. Two-week fix deadline, then delete or rewrite; a test nobody trusts is worse than its absence.",
            "Measure flakiness rate itself as a pipeline health metric: runs that failed then passed with no code change. A practical target under 1%; its rise signals pausing new tests until existing ones stabilize.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رصد التذبذب: نفس الالتزام، نتائج مختلفة\n# تقرير أسبوعي بأكثر الاختبارات تذبذبًا من سجل التشغيلات\ngh run list --workflow CI --limit 100 --json conclusion,headSha \\\n  --jq 'group_by(.headSha)[] | select(length>1)'",
          explanation: {
            ar: "نفس بصمة الالتزام بنتيجتين مختلفتين تعريف عملي للتذبذب.",
            en: "Same commit SHA with two different results is an operational definition of flakiness.",
          },
          expectedOutput: "flaky rate this week: 0.7% (target < 1%)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فشل واحد واضح خير من عشرة غامضة",
            en: "Tip: one clear failure beats ten vague ones",
          },
          body: {
            ar: "رسالة فشل جيدة تسمي السلوك والمتوقع والفعلي ومدخل إعادة الإنتاج. استثمر في أسماء اختبارات وصفية وتقارير مرفقة كآثار، فزمن التشخيص جزء من زمن التغذية الراجعة.",
            en: "A good failure message names the behavior, expected, actual, and reproduction input. Invest in descriptive test names and reports attached as artifacts; diagnosis time is part of feedback time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: هرم مقلوب من اختبارات متصفح",
          en: "Mistake: an inverted pyramid of browser tests",
        },
        body: {
          ar: "مئات اختبارات متصفح بطيئة هشة تجعل CI ساعة وتدفع الفريق لتجاهله؛ انقل المنطق لاختبارات وحدة وأبقِ المتصفح للمسارات الحرجة.",
          en: "Hundreds of slow fragile browser tests make CI an hour long and push the team to ignore it; move logic to unit tests and keep the browser for critical paths.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة التشغيل حتى الخضرة",
          en: "Mistake: rerunning until green",
        },
        body: {
          ar: "إعادة تشغيل صامتة تدفن كسرًا حقيقيًا وتقتل الثقة؛ كل تذبذب تذكرة وحجر وإصلاح جذر بمهلة.",
          en: "Silent reruns bury real breakage and kill trust; every flake gets a ticket, quarantine, and a root fix with a deadline.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار إنتاج في اختبارات CI",
          en: "Mistake: production secrets in CI tests",
        },
        body: {
          ar: "اختبارات التكامل تستخدم حسابات وبيانات اختبار معزولة؛ سر إنتاج في خط طلبات دمج يعني تسربه لأي مساهم.",
          en: "Integration tests use isolated test accounts and data; a production secret in a PR pipeline means leaking it to any contributor.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وزّع عشرة سلوكيات على الهرم",
          en: "Exercise: distribute ten behaviors on the pyramid",
        },
        prompt: {
          ar: "صنّف لمتجرنا: حساب ضريبة، منع مخزون سالب في القاعدة، تسجيل دخول، إرسال بريد تأكيد، ترتيب منتجات، دفع ببطاقة، صلاحية مدير، بحث بمرشحات، انتهاء جلسة، استرداد مبلغ. حدد طبقة كلٍّ وبرر.",
          en: "Classify for our store: tax calculation, preventing negative stock in the DB, login, confirmation email, product sorting, card payment, admin permission, filtered search, session expiry, refund. Assign each a layer and justify.",
        },
        requirements: {
          ar: [
            "أغلبها وحدة أو تكامل وقليل شامل.",
            "تحديد ما يحتاج خدمة خارجية وهمية محلية.",
          ],
          en: [
            "Most unit or integration, few end-to-end.",
            "Mark what needs a local fake external service.",
          ],
        },
        hint: {
          ar: "اسأل: هل أحتاج متصفحًا حقيقيًا لأثق بالنتيجة؟ غالبًا لا.",
          en: "Ask: do I need a real browser to trust the result? Usually not.",
        },
        solution: {
          language: "text",
          code: "وحدة: ضريبة، ترتيب، انتهاء جلسة (منطق نقي)\nتكامل: مخزون سالب، صلاحية مدير، بحث، استرداد، بريد (خادم وهمي)\nشامل: تسجيل دخول وإتمام دفع ببطاقة اختبار فقط",
          explanation: {
            ar: "المتصفح لمسارين حرجين فقط، والباقي أسرع وأثبت في طبقات أدنى.",
            en: "Browser for two critical paths only; the rest is faster and stabler lower down.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص اختبارًا متذبذبًا",
          en: "Exercise: diagnose a flaky test",
        },
        prompt: {
          ar: "اختبار «يظهر تأكيد الطلب» يفشل مرة من عشر بانتظار ثابت ثانيتين. اشرح الجذر وأعد كتابة الانتظار بشرط، واذكر سياسة الحجر حتى الإصلاح.",
          en: "A 'order confirmation appears' test fails one in ten with a fixed two-second wait. Explain the root, rewrite the wait as a condition, and state the quarantine policy until fixed.",
        },
        requirements: {
          ar: [
            "انتظار شرط ظهور عنصر لا زمن ثابت.",
            "مالك ومهلة وحذف أو إعادة كتابة عند الانتهاء.",
          ],
          en: [
            "Wait for element visibility condition, not fixed time.",
            "Owner, deadline, and delete-or-rewrite on expiry.",
          ],
        },
        hint: {
          ar: "الزمن الثابت قصير عند حمل وطويل عند خفة؛ الشرط ينتظر الحدث نفسه.",
          en: "Fixed time is short under load and long when light; a condition waits for the event itself.",
        },
        solution: {
          language: "typescript",
          code: '// قبل: await sleep(2000); expect(confirmation).toBeVisible();\n// بعد: انتظار الشرط نفسه بمهلة قصوى\nawait expect(page.getByText("تم تأكيد طلبك")).toBeVisible({ timeout: 10_000 });\n// حجر: يعمل ولا يحجب، تذكرة بمالك ومهلة أسبوعين',
          explanation: {
            ar: "انتظار الحدث لا الساعة يزيل التذبذب ويختصر الزمن معًا.",
            en: "Waiting for the event, not the clock, removes flakiness and shortens time together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هرم متوازن: وحدة كثيرة سريعة ومتصفح قليل حاسم.",
      "بناء حتمي بملف قفل وإصدارات مثبتة ومشغّل نظيف.",
      "تغذية راجعة تحت عشر دقائق هدف تصميم لا أمنية.",
      "المتذبذب عدو ثقة: حجر ومالك ومهلة وإصلاح جذر.",
      "قِس أبطأ الاختبارات قبل شراء توازٍ إضافي.",
    ],
    takeawaysEn: [
      "A balanced pyramid: many fast unit tests, few decisive browser tests.",
      "Deterministic build with lockfile, pinned versions, clean runner.",
      "Sub-ten-minute feedback is a design target, not a wish.",
      "Flakiness is a trust enemy: quarantine, owner, deadline, root fix.",
      "Measure the slowest tests before buying more parallelism.",
    ],
    glossary: [
      {
        term: "Test pyramid",
        definition: {
          ar: "هرم الاختبار: توزيع الطبقات من وحدة سريعة إلى شامل قليل.",
          en: "Layer distribution from fast unit to few end-to-end.",
        },
      },
      {
        term: "Sharding",
        definition: {
          ar: "تقسيم: توزيع الاختبارات على مشغّلات متوازية متوازنة.",
          en: "Splitting tests across balanced parallel runners.",
        },
      },
      {
        term: "Flaky test",
        definition: {
          ar: "اختبار متذبذب: نتيجة مختلفة على نفس الشيفرة.",
          en: "Different result on identical code.",
        },
      },
      {
        term: "Lockfile",
        definition: {
          ar: "ملف قفل: يثبت إصدارات التبعيات الدقيقة لبناء حتمي.",
          en: "Pins exact dependency versions for a deterministic build.",
        },
      },
      {
        term: "Service container",
        definition: {
          ar: "حاوية خدمة: قاعدة أو خدمة حقيقية بجانب وظيفة الاختبار.",
          en: "Real database or service beside the test job.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Build & test stages (summary)\n# pyramid: 400 unit (40s) · 60 integration (3m) · 12 e2e (4m)\n# npm ci + lockfile = deterministic · shard e2e x4\n# flaky = quarantine + owner + deadline, never silent rerun",
    quiz: [
      {
        questionAr: "أين تختبر حساب خصم كوبون بسقف أقصى؟",
        questionEn: "Where do you test a capped coupon discount calculation?",
        optionsAr: [
          "اختبار متصفح شامل لأنه يظهر للمستخدم",
          "يدويًا قبل كل إصدار فقط",
          "لا يختبر لأنه حساب بسيط",
          "اختبار وحدة: منطق نقي سريع بلا بيئة",
        ],
        optionsEn: [
          "End-to-end browser because users see it",
          "Manually before each release only",
          "Not tested because it is simple math",
          "Unit test: pure fast logic without environment",
        ],
        answer: 3,
        explanationAr:
          "المنطق النقي مكانه قاعدة الهرم: سريع وحاسم الحدود، والمتصفح للمسار الكامل مرة واحدة.",
        explanationEn:
          "Pure logic belongs at the pyramid base: fast with decisive bounds; the browser covers the full path once.",
      },
      {
        questionAr:
          "بناء ينجح عند مطور ويفشل في CI بتبعية مختلفة. الجذر الأرجح؟",
        questionEn:
          "A build passes for a developer and fails in CI with a different dependency. Likely root?",
        optionsAr: [
          "لا ملف قفل ملتزم أو تثبيت بلا ci فاختلفت الإصدارات",
          "المشغّل معطوب دائمًا",
          "الاختبارات كثيرة",
          "الفرع قديم",
        ],
        optionsEn: [
          "No committed lockfile or install without ci, so versions diverged",
          "The runner is always broken",
          "Too many tests",
          "The branch is old",
        ],
        answer: 0,
        explanationAr:
          "الحتمية من ملف قفل وتثبيت دقيق؛ بدونهما كل بيئة تبني عالمًا مختلفًا.",
        explanationEn:
          "Determinism comes from a lockfile and exact install; without them each environment builds a different world.",
      },
      {
        questionAr:
          "اختبار يفشل مرة من عشر وينجح عند إعادة التشغيل. السياسة الصحيحة؟",
        questionEn:
          "A test fails one in ten and passes on rerun. Correct policy?",
        optionsAr: [
          "إعادة تشغيل تلقائية صامتة للأبد",
          "حجر بمالك ومهلة وإصلاح جذر كالانتظار الشرطي",
          "حذفه فورًا بلا تشخيص",
          "تجاهله ما دام ينجح غالبًا",
        ],
        optionsEn: [
          "Silent automatic rerun forever",
          "Quarantine with owner and deadline, root fix like condition waits",
          "Delete it immediately without diagnosis",
          "Ignore it since it usually passes",
        ],
        answer: 1,
        explanationAr:
          "التذبذب يقتل الثقة بالبوابة كلها؛ يعزل ويصلح جذره بمهلة أو يحذف.",
        explanationEn:
          "Flakiness kills trust in the whole gate; quarantine it and fix the root by deadline or delete it.",
      },
      {
        questionAr: "مجموعة متصفح ٢٠ دقيقة تعطل الدمج. أول خطوة قياسًا؟",
        questionEn:
          "A 20-minute browser suite blocks merging. First measured step?",
        optionsAr: [
          "شراء مشغّلات أكثر فورًا",
          "حذف نصف الاختبارات عشوائيًا",
          "قياس أبطأ الاختبارات ونقل المنطق لطبقات أدنى ثم تقسيم الباقي",
          "تشغيلها ليلًا فقط وإلغاء بوابة الدمج",
        ],
        optionsEn: [
          "Buy more runners immediately",
          "Delete half the tests randomly",
          "Measure slowest tests, move logic to lower layers, then shard the rest",
          "Run nightly only and drop the merge gate",
        ],
        answer: 2,
        explanationAr:
          "القياس يكشف أن قلة بطيئة أو منطقًا في طبقة خاطئة هو المشكلة؛ التقسيم بعد الإصلاح الجذري.",
        explanationEn:
          "Measurement reveals a slow few or logic in the wrong layer; shard after the root fix.",
      },
    ],
  },
  {
    slug: "artifacts-caching-dependencies",
    titleAr:
      "الآثار والتخزين المؤقت والتبعيات (Artifacts, Caching & Dependencies): بناء مرة واحدة وترقية بثقة",
    titleEn:
      "Artifacts, caching, and dependencies: build once and promote with confidence",
    summaryAr:
      "بين الوظائف والبيئات تنتقل ملفات: آثار (Artifacts) تحمل ناتج البناء، وذاكرة مؤقتة (Cache) تختصر التثبيت، وتبعيات (Dependencies) قد تكون باب أمان أو ثغرة. هذا الدرس يفرّق بين الأثر والذاكرة تفريقًا حاسمًا، ويضبط مفاتيح ذاكرة لا تسمّم البناء، ويدير تحديث تبعيات بلا مفاجآت.",
    summaryEn:
      "Files move between jobs and environments: artifacts carry build output, cache shortens installation, and dependencies can be a safety door or a hole. This lesson decisively separates artifact from cache, sets cache keys that never poison a build, and manages dependency updates without surprises.",
    duration: "50 دقيقة",
    source:
      "https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts",
    prerequisitesAr: [
      "مراحل بناء واختبار من الدرس السابق.",
      "ملف قفل التبعيات وفكرة التثبيت الحتمي.",
    ],
    prerequisitesEn: [
      "Build and test stages from the previous lesson.",
      "Dependency lockfile and deterministic installation.",
    ],
    objectivesAr: [
      "التمييز الحاسم بين أثر (Artifact) وذاكرة مؤقتة (Cache) ومتى يستخدم كلٌّ.",
      "تصميم مفاتيح ذاكرة (Cache Keys) صحيحة لا تسترجع تبعيات قديمة صامتة.",
      "ترقية أثر واحد بين الوظائف والبيئات ببصمته وبياناته الوصفية.",
      "إدارة تحديث التبعيات آليًا بطلبات صغيرة مختبرة وجدولة منتظمة.",
      "ضبط احتفاظ (Retention) الآثار والسجلّات بما يوازن التدقيق والتكلفة والخصوصية.",
    ],
    objectivesEn: [
      "Distinguish decisively artifact from cache and when each is used.",
      "Design correct cache keys that never silently restore stale dependencies.",
      "Promote one artifact across jobs and environments by digest and metadata.",
      "Manage dependency updates automatically in small tested PRs on a schedule.",
      "Set artifact and log retention balancing audit, cost, and privacy.",
    ],
    explanationAr: [
      "الأثر (Artifact) ناتج تشغيل يُحفظ ويُمرَّر: حزمة بناء، تقرير اختبار، صورة حاوية، ملف إصدار. يُرفع من وظيفة ويُنزَّل في أخرى أو يُحتفظ به للتدقيق والتراجع. الذاكرة المؤقتة (Cache) عكس ذلك: تسريع اختياري لملفات يمكن إعادة إنشائها كتبعيات مثبّتة أو ناتج تجميع وسيط؛ غيابها يبطئ ولا يكسر، ووجودها الخاطئ قد يسمّم. القاعدة: ما تحتاجه للنشر أو التدقيق أثر، وما تحتاجه للسرعة فقط ذاكرة.",
      "مفتاح الذاكرة (Cache Key) يحدد الهوية: نظام تشغيل وإصدار أداة وبصمة ملف القفل. مفتاح بلا بصمة قفل يسترجع تبعيات أمس بعد تحديث اليوم فيبني عالمًا لم يعد موجودًا. ومفاتيح استرجاع احتياطية (Restore Keys) جزئية تسرّع التثبيت التدريجي لكنها تحتاج تثبيتًا دقيقًا بعدها يصحح الفروق، وإلا صارت الذاكرة مصدر حقيقة خفيًا.",
      "ترقية الأثر تعني أن وظيفة النشر تنزّل الأثر نفسه الذي اختبرته وظيفة الاختبار — باسمه وبصمته وبيانات وصفية تربطه برقم الالتزام والتشغيل — لا أن تعيد البناء من المصدر. هكذا تكون سلسلة الثقة متصلة: هذا البايت بعينه اجتاز البوابات وهو الذي يصل الإنتاج، والتراجع إعادة نشر أثر سابق معروف.",
      "التبعيات كود غيرك يعمل بصلاحياتك: كل حزمة سلسلة تبعيات عابرة (Transitive) قد تحمل ثغرة أو اختراق سلسلة إمداد. الإدارة الرشيدة: ملف قفل ملتزم، تحديثات آلية صغيرة مجدولة تختبرها CI كأي طلب دمج، مسح ثغرات (SCA) ببوابة على الشدة العالية، وحذف ما لا يستخدم. تحديث ضخم سنوي واحد أخطر من عشرين تحديثًا صغيرًا مختبرًا.",
    ],
    explanationEn: [
      "An artifact is run output saved and passed: a build bundle, test report, container image, release file. It uploads from one job and downloads in another or is kept for audit and rollback. Cache is the opposite: optional speedup for recreatable files like installed dependencies or intermediate compilation; its absence slows but never breaks, and its wrong presence can poison. Rule: what you need for deployment or audit is an artifact; what you need only for speed is cache.",
      "The cache key defines identity: OS, tool version, and lockfile hash. A key without the lockfile hash restores yesterday's dependencies after today's update, building a world that no longer exists. Partial restore keys speed incremental installation but need an exact install afterward correcting differences, or the cache becomes a hidden source of truth.",
      "Artifact promotion means the deploy job downloads the very artifact the test job tested—by name, digest, and metadata tying it to commit and run—rather than rebuilding from source. The trust chain stays connected: this exact byte passed the gates and reaches production, and rollback is redeploying a known previous artifact.",
      "Dependencies are other people's code running with your privileges: every package brings transitive dependencies that may carry vulnerabilities or supply-chain compromise. Wise management: committed lockfile, small scheduled automated updates tested by CI like any PR, vulnerability scanning (SCA) gated on high severity, and removing the unused. One giant yearly update is more dangerous than twenty small tested ones.",
    ],
    sections: [
      {
        title: {
          ar: "أثر البناء: رفع وتنزيل وترقية",
          en: "Build artifact: upload, download, promote",
        },
        paragraphs: {
          ar: [
            "وظيفة البناء ترفع حزمة المتجر باسم يحمل رقم الالتزام، ووظيفة النشر التجريبي تنزّلها بعينها وتتحقق من بصمتها قبل النشر. تقارير الاختبار والتغطية آثار أيضًا ترفع دائمًا أو عند الفشل لتقرأ دون إعادة تشغيل. حدد احتفاظًا (Retention) واعيًا: آثار إصدار طويلة للتدقيق والتراجع، وتقارير طلبات دمج قصيرة.",
            "لا ترفع أسرارًا أو ملفات بيئة داخل أثر أبدًا؛ الأثر يقرأه كل من له صلاحية المستودع وقد يعيش طويلًا. افحص محتوى الحزمة قبل الرفع بقائمة سماح مسارات لا بقائمة منع تنسى ملفًا.",
          ],
          en: [
            "The build job uploads the store bundle named with the commit SHA, and the staging deploy job downloads that exact bundle and verifies its digest before deploying. Test and coverage reports are artifacts too, uploaded always or on failure to read without rerunning. Set conscious retention: long for release artifacts for audit and rollback, short for PR reports.",
            "Never upload secrets or environment files inside an artifact; anyone with repository access may read it and it may live long. Inspect bundle contents before upload with a path allowlist, not a denylist that forgets a file.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "jobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run build\n      - uses: actions/upload-artifact@v4\n        with:\n          name: store-${{ github.sha }}\n          path: dist/\n          retention-days: 30\n  deploy-staging:\n    needs: build\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/download-artifact@v4\n        with:\n          name: store-${{ github.sha }}\n      - run: ./scripts/deploy.sh ./dist",
          explanation: {
            ar: "أثر مسمى برقم الالتزام يرقّى كما هو لوظيفة النشر.",
            en: "An artifact named by commit SHA promoted unchanged to the deploy job.",
          },
          expectedOutput:
            "artifact store-9f2c1ab uploaded (4.2 MB) → deployed to staging",
        },
        table: {
          title: {
            ar: "قرار: أثر أم ذاكرة أم لا شيء؟",
            en: "Decision: artifact, cache, or neither?",
          },
          headers: {
            ar: ["الملف", "الوسيلة", "لماذا", "احتفاظ"],
            en: ["File", "Mechanism", "Why", "Retention"],
          },
          rows: [
            {
              cellsAr: [
                "حزمة بناء للنشر",
                "أثر",
                "يجب أن يصل بايت بعينه للإنتاج",
                "طويل للإصدارات",
              ],
              cellsEn: [
                "Build bundle for deploy",
                "Artifact",
                "The exact byte must reach production",
                "Long for releases",
              ],
            },
            {
              cellsAr: [
                "تبعيات مثبّتة",
                "ذاكرة",
                "تسريع فقط ويمكن إعادة إنشائها",
                "قصير تلقائي",
              ],
              cellsEn: [
                "Installed dependencies",
                "Cache",
                "Speed only, recreatable",
                "Short, automatic",
              ],
            },
            {
              cellsAr: [
                "تقرير اختبار فاشل",
                "أثر",
                "تشخيص دون إعادة تشغيل",
                "أيام قليلة",
              ],
              cellsEn: [
                "Failed test report",
                "Artifact",
                "Diagnosis without rerunning",
                "A few days",
              ],
            },
            {
              cellsAr: [
                "ملف أسرار بيئة",
                "لا شيء أبدًا",
                "تسريب طويل العمر لكل قارئ",
                "صفر",
              ],
              cellsEn: [
                "Environment secrets file",
                "Never either",
                "Long-lived leak to every reader",
                "Zero",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مفاتيح ذاكرة لا تسمّم البناء",
          en: "Cache keys that never poison the build",
        },
        paragraphs: {
          ar: [
            "مفتاح صحيح يجمع نظام التشغيل وإصدار Node وبصمة ملف القفل، فيتغير تلقائيًا عند أي تحديث تبعية. setup-node بخيار cache يفعل هذا عنك لمديري الحزم الشائعين؛ الذاكرة اليدوية لأدوات أخرى تحتاج نفس الانضباط. واختبر أحيانًا بناءً بلا ذاكرة (تشغيل ليلي) لتكشف اعتمادًا خفيًا عليها.",
            "ذاكرة مشتركة بين فروع كثيرة قد تحمل ملفات من فرع غير موثوق إلى تشغيل موثوق إن تشابهت المفاتيح؛ نطاق الذاكرة في GitHub Actions يعزل بحسب الفرع افتراضيًا بحدود، فافهم النطاق قبل توسيع المفاتيح يدويًا.",
          ],
          en: [
            "A correct key combines OS, Node version, and lockfile hash, changing automatically on any dependency update. setup-node with the cache option does this for common package managers; manual cache for other tools needs the same discipline. Occasionally test a cache-less build (nightly run) to expose hidden dependence on it.",
            "Cache shared across many branches can carry files from an untrusted branch into a trusted run if keys collide; GitHub Actions cache scoping isolates by branch by default with limits, so understand scope before widening keys manually.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "steps:\n  - uses: actions/setup-node@v4\n    with:\n      node-version: 22\n      cache: npm            # مفتاحه بصمة package-lock تلقائيًا\n  - run: npm ci             # تثبيت دقيق يصحح أي استرجاع جزئي\n# ذاكرة يدوية عند الحاجة:\n# key: ${{ runner.os }}-node22-${{ hashFiles('package-lock.json') }}",
          explanation: {
            ar: "بصمة ملف القفل في المفتاح وتثبيت دقيق بعد الاسترجاع.",
            en: "Lockfile hash in the key and exact install after restore.",
          },
          expectedOutput:
            "cache hit: npm (lockfile 9f2c…) — install 8s instead of 70s",
        },
      },
      {
        title: {
          ar: "تحديث تبعيات بلا مفاجآت",
          en: "Dependency updates without surprises",
        },
        paragraphs: {
          ar: [
            "أدوات مثل Dependabot تفتح طلبات تحديث مجدولة مجمعة بحسب النظام، تمر بفحوص CI نفسها وتراجع كأي تغيير. اجمع التحديثات الصغيرة أسبوعيًا، وافصل الكبيرة الكاسرة وحدها بقراءة ملاحظات إصدارها، وفعّل تحديثات أمان فورية للثغرات العالية. طلب تحديث أحمر معلومة قيمة: تبعية كاسرة اكتشفت في طلب صغير لا في إصدار ضخم.",
            "راجع التبعيات العابرة الجديدة عند إضافة حزمة: حزمة بسطرين تجر خمسين تبعية سطح هجوم وصيانة. اسأل: هل تكفي المكتبة القياسية؟ هل الحزمة مصانة ومرخصة بوضوح؟ أقل تبعيات أمنًا وأسرع تثبيتًا.",
          ],
          en: [
            "Tools like Dependabot open scheduled update PRs grouped by ecosystem, passing the same CI checks and reviewed like any change. Batch small updates weekly, isolate breaking majors alone reading their release notes, and enable immediate security updates for high vulnerabilities. A red update PR is valuable information: a breaking dependency discovered in a small PR, not a giant release.",
            "Review new transitive dependencies when adding a package: a two-line package dragging fifty dependencies is attack and maintenance surface. Ask: does the standard library suffice? Is the package maintained and clearly licensed? Fewer dependencies means more security and faster installs.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/dependabot.yml — تحديثات صغيرة مجدولة مختبرة\nversion: 2\nupdates:\n  - package-ecosystem: npm\n    directory: /\n    schedule: { interval: weekly }\n    groups:\n      minor-patch: { update-types: [minor, patch] }\n  - package-ecosystem: github-actions\n    directory: /\n    schedule: { interval: weekly }",
          explanation: {
            ar: "تحديث أسبوعي مجمع للصغير، والكبير الكاسر يراجع وحده.",
            en: "Weekly grouped small updates; breaking majors reviewed alone.",
          },
          expectedOutput:
            "Dependabot PR #88: bump 6 packages (minor/patch) — CI ✓",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ذاكرة ناجحة قد تخفي بناء مكسورًا",
            en: "Warning: a cache hit can hide a broken build",
          },
          body: {
            ar: "إن نجح البناء بالذاكرة وفشل بدونها فعندك اعتماد خفي على ملفات متقادمة. تشغيل ليلي بلا ذاكرة يكشف هذا قبل أن يكشفه إصدار مهم.",
            en: "If the build passes with cache and fails without, you have a hidden dependence on stale files. A nightly cache-less run exposes this before an important release does.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح ذاكرة ثابت لا يتغير",
          en: "Mistake: a fixed cache key that never changes",
        },
        body: {
          ar: "مفتاح مثل node-modules يسترجع تبعيات قديمة بعد كل تحديث فيبني عالمًا منقرضًا؛ ادخل بصمة ملف القفل دائمًا.",
          en: "A key like node-modules restores stale dependencies after every update, building an extinct world; always include the lockfile hash.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة بناء عند النشر بدل ترقية الأثر",
          en: "Mistake: rebuilding at deploy instead of promoting the artifact",
        },
        body: {
          ar: "إعادة البناء تكسر سلسلة الثقة: المختبر غير المنشور؛ نزّل الأثر المختبر ببصمته وانشره كما هو.",
          en: "Rebuilding breaks the trust chain: tested is not shipped; download the tested artifact by digest and deploy it unchanged.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تحديث تبعيات يدوي سنوي ضخم",
          en: "Mistake: one giant manual yearly dependency update",
        },
        body: {
          ar: "تراكم ثغرات وكسور يجعل التحديث مشروعًا مرعبًا يؤجل أكثر؛ تحديثات صغيرة مجدولة مختبرة تبقي السطح صغيرًا.",
          en: "Accumulated vulnerabilities and breaks make updating a terrifying project deferred further; small scheduled tested updates keep the surface small.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف ملفات خط أنابيب",
          en: "Exercise: classify pipeline files",
        },
        prompt: {
          ar: "صنّف أثرًا أو ذاكرة أو ممنوعًا: صورة حاوية إصدار، مجلد تبعيات، تقرير تغطية، ملف ‎.env‎ إنتاجي، ناتج تجميع وسيط، سجلّات تشغيل فاشل.",
          en: "Classify as artifact, cache, or forbidden: release container image, dependencies folder, coverage report, production .env file, intermediate compilation output, failed run logs.",
        },
        requirements: {
          ar: [
            "تبرير كل تصنيف بسؤال: نشر/تدقيق أم سرعة فقط؟",
            "احتفاظ مقترح لكل أثر.",
          ],
          en: [
            "Justify each by: deploy/audit or speed only?",
            "Proposed retention for each artifact.",
          ],
        },
        hint: {
          ar: "ما يمكن إعادة إنشائه بلا فقد ثقة ذاكرة؛ ما يجب أن يبقى بعينه أثر.",
          en: "What can be recreated without losing trust is cache; what must persist exactly is artifact.",
        },
        solution: {
          language: "text",
          code: "أثر: صورة إصدار (طويل)، تقرير تغطية (أيام)، سجلّات فشل (أيام)\nذاكرة: تبعيات، ناتج تجميع وسيط\nممنوع: .env إنتاجي في أيٍّ منهما أبدًا",
          explanation: {
            ar: "التصنيف بسؤال الثقة لا بحجم الملف.",
            en: "Classification by the trust question, not file size.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح مفتاح ذاكرة مسمومًا",
          en: "Exercise: fix a poisoned cache key",
        },
        prompt: {
          ar: "خط يستخدم key: deps-v1 ثابتًا منذ سنة وبناؤه ينجح بتبعيات قديمة رغم تحديث ملف القفل. اكتب المفتاح الصحيح وخطوة تحقق تكشف الاعتماد الخفي على الذاكرة.",
          en: "A pipeline uses a fixed key: deps-v1 for a year and builds pass with stale dependencies despite lockfile updates. Write the correct key and a verification step exposing hidden cache dependence.",
        },
        requirements: {
          ar: [
            "مفتاح يشمل نظام التشغيل وإصدار الأداة وبصمة القفل.",
            "تشغيل تحقق بلا ذاكرة مجدول.",
          ],
          en: [
            "Key including OS, tool version, and lockfile hash.",
            "A scheduled cache-less verification run.",
          ],
        },
        hint: {
          ar: "hashFiles على ملف القفل يجعل المفتاح يتغير مع كل تحديث.",
          en: "hashFiles on the lockfile makes the key change with every update.",
        },
        solution: {
          language: "yaml",
          code: "key: ${{ runner.os }}-node22-${{ hashFiles('package-lock.json') }}\n# تحقق ليلي: سير عمل مجدول يتخطى الذاكرة ويثبت من الصفر\n# schedule: cron \"0 3 * * *\" + npm ci بلا cache",
          explanation: {
            ar: "المفتاح الحساس للقفل والتحقق الليلي بلا ذاكرة يغلقان باب التسميم.",
            en: "A lockfile-sensitive key and nightly cache-less verification close the poisoning door.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأثر للثقة والنشر والتدقيق؛ الذاكرة للسرعة فقط.",
      "مفتاح ذاكرة ببصمة ملف القفل أو لا ذاكرة.",
      "رقِّ الأثر المختبر ببصمته ولا تعيد بناءه عند النشر.",
      "تحديثات تبعيات صغيرة مجدولة مختبرة أأمن من تحديث سنوي ضخم.",
      "لا أسرار في أثر أو ذاكرة أبدًا.",
    ],
    takeawaysEn: [
      "Artifacts are for trust, deployment, audit; cache only for speed.",
      "A cache key with the lockfile hash, or no cache.",
      "Promote the tested artifact by digest; never rebuild at deploy.",
      "Small scheduled tested dependency updates beat one giant yearly update.",
      "No secrets in artifacts or cache, ever.",
    ],
    glossary: [
      {
        term: "Artifact",
        definition: {
          ar: "أثر: ناتج محفوظ يمرر ويرقّى ببصمته بين الوظائف والبيئات.",
          en: "Saved output passed and promoted by digest across jobs and environments.",
        },
      },
      {
        term: "Cache",
        definition: {
          ar: "ذاكرة مؤقتة: تسريع اختياري لملفات قابلة لإعادة الإنشاء.",
          en: "Optional speedup for recreatable files.",
        },
      },
      {
        term: "Cache key",
        definition: {
          ar: "مفتاح ذاكرة: هوية تشمل بصمة ملف القفل وإصدارات الأدوات.",
          en: "Identity including lockfile hash and tool versions.",
        },
      },
      {
        term: "Transitive dependency",
        definition: {
          ar: "تبعية عابرة: تبعية تبعيتك التي تعمل بصلاحياتك أيضًا.",
          en: "Your dependency's dependency, also running with your privileges.",
        },
      },
      {
        term: "Retention",
        definition: {
          ar: "احتفاظ: مدة بقاء الأثر أو السجل قبل حذفه.",
          en: "How long an artifact or log lives before deletion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Artifacts & caching (summary)\n# artifact = trust (deploy/audit, promote by digest)\n# cache = speed only (key includes lockfile hash)\n# small scheduled dependency updates, tested like any PR",
    quiz: [
      {
        questionAr: "حزمة بناء ستُنشر للإنتاج. أثر أم ذاكرة؟",
        questionEn:
          "A build bundle will deploy to production. Artifact or cache?",
        optionsAr: [
          "أثر: يجب أن يصل البايت المختبر بعينه للإنتاج",
          "ذاكرة لأنها ملفات كبيرة",
          "لا شيء؛ أعد بناءها عند النشر",
          "ذاكرة بمفتاح ثابت",
        ],
        optionsEn: [
          "Artifact: the exact tested byte must reach production",
          "Cache because the files are large",
          "Neither; rebuild it at deploy",
          "Cache with a fixed key",
        ],
        answer: 0,
        explanationAr:
          "ما يخدم النشر والثقة أثر يرقّى ببصمته؛ الذاكرة للسرعة فقط ولا ضمان محتوى.",
        explanationEn:
          "What serves deployment and trust is an artifact promoted by digest; cache is speed only with no content guarantee.",
      },
      {
        questionAr: "مفتاح ذاكرة deps-v1 ثابت وبناء أخضر بتبعيات قديمة. العلة؟",
        questionEn:
          "Fixed cache key deps-v1 and a green build on stale dependencies. The flaw?",
        optionsAr: [
          "الذاكرة صغيرة جدًا",
          "المفتاح لا يشمل بصمة ملف القفل فيسترجع عالمًا منقرضًا",
          "نظام التشغيل مختلف",
          "الاحتفاظ طويل",
        ],
        optionsEn: [
          "The cache is too small",
          "The key lacks the lockfile hash, restoring an extinct world",
          "The OS differs",
          "Retention is long",
        ],
        answer: 1,
        explanationAr:
          "مفتاح لا يتغير مع التبعيات يسمّم البناء صامتًا؛ بصمة القفل في المفتاح إلزامية.",
        explanationEn:
          "A key unchanged by dependencies silently poisons the build; the lockfile hash in the key is mandatory.",
      },
      {
        questionAr: "لماذا تحديثات تبعيات أسبوعية صغيرة أأمن من سنوية ضخمة؟",
        questionEn:
          "Why are small weekly dependency updates safer than one giant yearly update?",
        optionsAr: [
          "لأنها أسرع تثبيتًا فقط",
          "لأن الأدوات تفرضها",
          "كل تحديث صغير مختبر بCI ويعزل الكسر والثغرة مبكرًا",
          "لا فرق أمنيًا",
        ],
        optionsEn: [
          "Only because they install faster",
          "Because tools force them",
          "Each small update is CI-tested, isolating breaks and vulnerabilities early",
          "No security difference",
        ],
        answer: 2,
        explanationAr:
          "صغر الدفعة ينطبق على التبعيات أيضًا: كسر معزول في طلب صغير خير من مشروع تحديث مرعب مؤجل.",
        explanationEn:
          "Small batches apply to dependencies too: an isolated break in a small PR beats a terrifying deferred update project.",
      },
      {
        questionAr:
          "وظيفة نشر تعيد بناء الحزمة من المصدر بدل تنزيل أثر الاختبار. الخطر؟",
        questionEn:
          "A deploy job rebuilds the bundle from source instead of downloading the tested artifact. The risk?",
        optionsAr: [
          "بطء فقط",
          "امتلاء القرص",
          "لا خطر ما دام الالتزام نفسه",
          "قد تختلف التبعيات أو البيئة فيُنشر ما لم يُختبر",
        ],
        optionsEn: [
          "Slowness only",
          "Disk filling",
          "No risk as long as the commit is the same",
          "Dependencies or environment may differ, shipping what was never tested",
        ],
        answer: 3,
        explanationAr:
          "سلسلة الثقة تتطلب ترقية البايت المختبر بعينه؛ إعادة البناء تنتج أثرًا جديدًا غير مختبر.",
        explanationEn:
          "The trust chain requires promoting the exact tested byte; rebuilding produces a new untested artifact.",
      },
    ],
  },
  {
    slug: "quality-gates-static-analysis",
    titleAr:
      "بوابات الجودة والتحليل الساكن (Quality Gates & Static Analysis): أسلوب وأنواع وتغطية وأمان قبل الدمج",
    titleEn:
      "Quality gates and static analysis: lint, types, coverage, and security before merge",
    summaryAr:
      "الاختبارات تقول هل يعمل الكود؛ بوابات الجودة تقول هل يستحق الدمج. نضبط فحص أسلوب (Lint) وأنواع (Type Check) وتنسيقًا، وتحليلًا ساكنًا للأمان (SAST) ومسح تبعيات (SCA) وأسرار، وتغطية (Coverage) بلا عبادة رقم، ونحوّلها فحوصًا مطلوبة تحمي الجذع آليًا.",
    summaryEn:
      "Tests say whether code works; quality gates say whether it deserves merging. We set up lint, type checking, and formatting, static security analysis (SAST), dependency scanning (SCA) and secret scanning, and coverage without number worship, turning them into required checks protecting the trunk automatically.",
    duration: "55 دقيقة",
    source: "https://docs.github.com/en/code-security",
    prerequisitesAr: [
      "خط أنابيب واختبارات من الدروس السابقة.",
      "أساسيات TypeScript أو لغة ذات أنواع.",
    ],
    prerequisitesEn: [
      "Pipeline and tests from previous lessons.",
      "TypeScript basics or a typed language.",
    ],
    objectivesAr: [
      "ترتيب بوابات الجودة من الأسرع للأعمق بزمن تغذية راجعة محسوب.",
      "ضبط Lint وتنسيق وأنواع كفحوص مطلوبة لا اقتراحات اختيارية.",
      "تشغيل SAST وSCA ومسح أسرار ببوابات شدة مدروسة لا ضجيج.",
      "قراءة التغطية (Coverage) كمؤشر مناطق غير مختبرة لا هدفًا رقميًا أعمى.",
      "إدارة دين جودة موجود بخطة تحسين تدريجية لا إيقاف كل شيء.",
    ],
    objectivesEn: [
      "Order quality gates fastest to deepest with calculated feedback time.",
      "Configure lint, formatting, and types as required checks, not optional suggestions.",
      "Run SAST, SCA, and secret scanning with thoughtful severity gates, not noise.",
      "Read coverage as an indicator of untested areas, not a blind numeric target.",
      "Manage existing quality debt with a gradual improvement plan, not stopping everything.",
    ],
    explanationAr: [
      "بوابة الجودة (Quality Gate) فحص آلي يجب اجتيازه للدمج: تنسيق وأسلوب (Lint) يمنعان جدل الشكل ويصيدان أخطاء كمتغيرات غير مستخدمة، فحص أنواع (Type Check) يصيد عدم تطابق واجهات قبل التشغيل، اختبارات، ثم تحليلات أعمق. ترتيبها فشل سريع: التنسيق ثوانٍ، الأنواع دقيقة، التحليل الأمني دقائق. بوابة بطيئة في المقدمة تعلّم الفريق تجاوزها.",
      "التحليل الساكن للأمان (SAST) يقرأ الشيفرة بحثًا عن أنماط خطر: حقن استعلام، أسرار مضمنة، تشفير ضعيف، مدخلات غير معقمة. ومسح التبعيات (SCA) يقارن حزمك بقواعد ثغرات معروفة (CVE). ومسح الأسرار (Secret Scanning) يصيد مفاتيح تسربت لالتزام. كلها تنتج ضجيجًا إن ضبطت بلا شدة: بوّب على العالي والحرج، ووثّق الاستثناءات بمالك وتاريخ انتهاء وسبب، وإلا صارت التنبيهات خلفية يتجاهلها الجميع.",
      "التغطية (Coverage) نسبة أسطر أو فروع نفذتها الاختبارات. قيمتها خريطة مناطق عمياء: منطق دفع بلا أي اختبار يظهر فورًا. خطرها عبادة الرقم: ٩٠٪ باختبارات بلا تأكيدات (Assertions) أخطر من ٧٠٪ باختبارات حاسمة، ومطالبة ١٠٠٪ تدفع لاختبار تافه. استخدمها بوابة عدم تراجع (لا تنقص تغطية المناطق الحرجة) ومراجعة للجديد، لا هدفًا مطلقًا.",
      "مشروع قديم مليء مخالفات لا يصلح بتشغيل كل البوابات دفعة واحدة فيتوقف الدمج أسبوعًا. الخطة التدريجية: بوابات على الكود الجديد والمعدّل فقط (New Code)، خط أساس (Baseline) للمخالفات القديمة يتناقص بجدولة، وأولوية أمان حرج فورًا مهما كان. الجودة اتجاه متحسن مقاس، لا نقاء فوري مستحيل.",
    ],
    explanationEn: [
      "A quality gate is an automated check required to merge: formatting and lint prevent style debates and catch errors like unused variables, type checking catches interface mismatches before runtime, tests, then deeper analyses. Order them fail-fast: formatting in seconds, types in a minute, security analysis in minutes. A slow gate up front teaches the team to bypass it.",
      "Static application security testing (SAST) reads code for dangerous patterns: query injection, embedded secrets, weak cryptography, unsanitized input. Software composition analysis (SCA) compares your packages against known vulnerability databases (CVE). Secret scanning catches keys leaked into a commit. All produce noise if tuned without severity: gate on high and critical, document exceptions with owner, expiry, and reason, or alerts become background everyone ignores.",
      "Coverage is the percentage of lines or branches tests executed. Its value is a blind-spot map: payment logic with zero tests shows immediately. Its danger is number worship: 90% with assertion-free tests is worse than 70% with decisive tests, and demanding 100% pushes trivial testing. Use it as a no-regression gate (critical-area coverage must not drop) and new-code review, not an absolute target.",
      "A legacy project full of violations is not fixed by enabling all gates at once and stopping merges for a week. The gradual plan: gates on new and changed code only, a baseline of old violations shrinking on schedule, and critical security first regardless. Quality is a measured improving direction, not impossible instant purity.",
    ],
    sections: [
      {
        title: {
          ar: "بوابات سريعة أولًا: تنسيق وأسلوب وأنواع",
          en: "Fast gates first: format, lint, types",
        },
        paragraphs: {
          ar: [
            "وظيفة فحص واحدة سريعة تشغّل التنسيق بوضع التحقق، وLint بقواعد متفق عليها في المستودع، وفحص الأنواع الصارم. القواعد في ملفات إعداد ملتزمة وتراجع بتغييرها، لا أذواق فردية في المراجعة. إصلاح تلقائي محلي قبل الدفع بخطافات (Hooks) اختيارية، لكن البوابة الحقيقية في CI لا على جهاز أحد.",
            "عطّل قاعدة تزعج بلا قيمة بعد نقاش وتوثيق، ولا تعطل البوابة كلها عند أول إزعاج. بوابة يحترمها الفريق لأنها تصيد أخطاء حقيقية بسرعة ووضوح رسالة وإصلاح مقترح.",
          ],
          en: [
            "One fast check job runs formatting in verify mode, lint with rules agreed in the repository, and strict type checking. Rules live in committed config files reviewed when changed, not individual tastes in review. Optional local auto-fix hooks before pushing, but the real gate is in CI, not on anyone's machine.",
            "Disable a valueless annoying rule after discussion and documentation; never disable the whole gate at first annoyance. A respected gate catches real errors fast with clear messages and suggested fixes.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "jobs:\n  quality:\n    runs-on: ubuntu-latest\n    timeout-minutes: 10\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npx prettier --check .\n      - run: npm run lint\n      - run: npm run type-check",
          explanation: {
            ar: "ثلاث بوابات سريعة متسلسلة: شكل ثم أسلوب ثم أنواع.",
            en: "Three fast sequential gates: format, then lint, then types.",
          },
          expectedOutput: "prettier ✓  lint ✓  type-check ✓  (48s)",
        },
        table: {
          title: {
            ar: "قرار: بوابة حاجبة أم تحذير؟",
            en: "Decision: blocking gate or warning?",
          },
          headers: {
            ar: ["الفحص", "الحكم", "السبب", "الاستثناء"],
            en: ["Check", "Verdict", "Reason", "Exception"],
          },
          rows: [
            {
              cellsAr: [
                "سر مكشوف",
                "حاجب فوري + تدوير",
                "مكشوف للأبد بمجرد الدفع",
                "لا استثناء",
              ],
              cellsEn: [
                "Exposed secret",
                "Immediate block + rotation",
                "Exposed forever once pushed",
                "No exception",
              ],
            },
            {
              cellsAr: [
                "ثغرة تبعية حرجة بإصلاح",
                "حاجب",
                "إصلاح متاح وخطر معروف",
                "توثيق وتاريخ إن تعذر",
              ],
              cellsEn: [
                "Critical dependency flaw with fix",
                "Blocking",
                "Fix available, known risk",
                "Document with date if impossible",
              ],
            },
            {
              cellsAr: [
                "مخالفة أسلوب جديدة",
                "حاجب سريع",
                "إصلاح آلي ثوانٍ",
                "تعطيل قاعدة بنقاش موثق",
              ],
              cellsEn: [
                "New lint violation",
                "Fast block",
                "Auto-fix in seconds",
                "Disable rule via documented discussion",
              ],
            },
            {
              cellsAr: [
                "تغطية إجمالية ٧٦٪",
                "تحذير واتجاه",
                "الرقم وحده لا يقيس الجودة",
                "بوابة عدم تراجع للحرج",
              ],
              cellsEn: [
                "Overall coverage 76%",
                "Warning and trend",
                "The number alone does not measure quality",
                "No-regression gate for critical areas",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أمان ساكن بلا ضجيج: SAST وSCA وأسرار",
          en: "Static security without noise: SAST, SCA, secrets",
        },
        paragraphs: {
          ar: [
            "شغّل SAST على طلب الدمج للكود المعدّل وبجدولة كاملة ليلية، وبوّب الدمج على نتائج عالية وحرجة جديدة فقط مع خط أساس للقديم. مسح التبعيات يفشل عند ثغرة عالية لها إصلاح متاح، ويحذّر فقط إن لا إصلاح بعد مع تذكرة متابعة. مسح الأسرار يوقف أي مفتاح مكشوف فورًا ويفرض تدويره (Rotation) لأن حذفه من الالتزام لا يمحوه من التاريخ.",
            "سر تسرّب مرة يُعامل كمكشوف للأبد: دوّره وألغِ القديم ثم نظّف التاريخ إن لزم. إعادة كتابة تاريخ Git دون تدوير السر تجميل لا أمان.",
          ],
          en: [
            "Run SAST on PRs for changed code and fully on a nightly schedule, gating merges on new high and critical findings only with a baseline for old ones. Dependency scanning fails on a high vulnerability with an available fix, and only warns if none exists yet with a tracking ticket. Secret scanning stops any exposed key immediately and forces rotation, because deleting it from a commit does not erase it from history.",
            "A once-leaked secret is treated as exposed forever: rotate it and revoke the old one, then clean history if needed. Rewriting Git history without rotating the secret is cosmetics, not security.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "jobs:\n  security:\n    runs-on: ubuntu-latest\n    permissions: { contents: read, security-events: write }\n    steps:\n      - uses: actions/checkout@v4\n      - uses: github/codeql-action/init@v3\n        with: { languages: javascript-typescript }\n      - uses: github/codeql-action/analyze@v3\n      - run: npm ci && npm audit --audit-level=high",
          explanation: {
            ar: "CodeQL لتحليل SAST وتدقيق تبعيات ببوابة شدة عالية.",
            en: "CodeQL for SAST and dependency audit gated at high severity.",
          },
          expectedOutput:
            "CodeQL: 0 new high findings · audit: 0 high vulnerabilities",
        },
      },
      {
        title: {
          ar: "تغطية بلا عبادة رقم",
          en: "Coverage without number worship",
        },
        paragraphs: {
          ar: [
            "انشر تقرير التغطية أثرًا وتعليقًا على طلب الدمج يبرز الأسطر الجديدة غير المختبرة، وبوّب على عدم تراجع تغطية وحدات حرجة كالدفع والمخزون. راجع جودة التأكيدات في المراجعة البشرية: اختبار ينفذ ولا يؤكد يرفع الرقم ويخدع الجميع.",
            "منطقة حرجة بتغطية منخفضة أولوية اختبار قبل رفع متوسط المشروع كله. الرقم الإجمالي يخفي أين العتمة؛ الخريطة بحسب الوحدة تكشفها.",
          ],
          en: [
            "Publish the coverage report as an artifact and a PR comment highlighting untested new lines, and gate on no coverage regression in critical modules like payment and inventory. Review assertion quality in human review: a test that executes without asserting inflates the number and deceives everyone.",
            "A critical area with low coverage is a testing priority before raising the whole project average. The aggregate number hides where the darkness is; the per-module map reveals it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تغطية بحسب الوحدة الحرجة لا رقم إجمالي واحد\nnpm test -- --coverage --coverageReporters=text-summary\n# بوابة: لا تراجع في وحدات الدفع والمخزون عن خط الأساس\nnode scripts/check-coverage.js --module payment --min 85",
          explanation: {
            ar: "بوابة عدم تراجع للوحدات الحرجة وتقرير يكشف المناطق العمياء.",
            en: "No-regression gate for critical modules and a report revealing blind spots.",
          },
          expectedOutput:
            "payment 88% · inventory 91% · overall 76% (no regression ✓)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسالة بوابة جيدة تعلّم",
            en: "Tip: a good gate message teaches",
          },
          body: {
            ar: "بوابة تقول «فشل» فقط تدفع للتجاوز؛ بوابة تسمي الملف والقاعدة وسببها وإصلاحها المقترح تحوّل كل فشل لدرس صغير وتبني احترام الفريق لها.",
            en: "A gate saying only 'failed' pushes bypassing; a gate naming the file, rule, reason, and suggested fix turns every failure into a small lesson and builds team respect for it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل البوابات دفعة واحدة على مشروع قديم",
          en: "Mistake: all gates at once on a legacy project",
        },
        body: {
          ar: "آلاف المخالفات القديمة توقف الدمج فيعطل الفريق البوابات كلها؛ بوّب على الجديد وخط أساس متناقص للقديم.",
          en: "Thousands of old violations stop merging so the team disables all gates; gate new code with a shrinking baseline for old.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة تغطية ١٠٠٪",
          en: "Mistake: chasing 100% coverage",
        },
        body: {
          ar: "هدف مطلق ينتج اختبارات بلا تأكيدات لتافه الكود ويهمل حرجه؛ عدم تراجع للحرج وخريطة عتمة أنفع.",
          en: "An absolute target produces assertion-free tests for trivial code and neglects the critical; critical no-regression and a darkness map serve better.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حذف سر مسرب دون تدويره",
          en: "Mistake: deleting a leaked secret without rotating it",
        },
        body: {
          ar: "السر في التاريخ والنسخ والذاكرات؛ التدوير والإلغاء أولًا ثم التنظيف، وإلا بقي الباب مفتوحًا بمظهر نظيف.",
          en: "The secret lives in history, clones, and caches; rotate and revoke first, then clean, or the door stays open behind a clean appearance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رتّب بوابات مشروعك",
          en: "Exercise: order your project's gates",
        },
        prompt: {
          ar: "رتّب لمتجرنا: تنسيق، أنواع، وحدة، SAST، متصفح، SCA، أسرار، تكامل. قدّر زمن كلٍّ وحدد الحاجب من المحذر وموضع التوازي.",
          en: "Order for our store: format, types, unit, SAST, browser, SCA, secrets, integration. Estimate each duration and mark blocking vs warning and parallelism points.",
        },
        requirements: {
          ar: [
            "الأسرع أولًا والثقيل متوازيًا لا متسلسلًا.",
            "مسح الأسرار مبكرًا جدًا قبل أي نشر أثر.",
          ],
          en: [
            "Fastest first, heavy in parallel not sequence.",
            "Secret scanning very early, before any artifact publishing.",
          ],
        },
        hint: {
          ar: "سر مكشوف يجب أن يوقف قبل بناء أثر قد يحمله.",
          en: "An exposed secret must stop before building an artifact that might carry it.",
        },
        solution: {
          language: "text",
          code: "أسرار+تنسيق (ثوانٍ) → أنواع+lint (دقيقة) → وحدة (دقيقة)\nبالتوازي: تكامل، SAST، SCA (دقائق) → متصفح أخيرًا\nحاجب: أسرار وعالي الأمان والأنواع؛ محذر: تغطية إجمالية",
          explanation: {
            ar: "ترتيب فشل سريع وتوازي ثقيل وبوابات شدة مدروسة.",
            en: "Fail-fast order, heavy parallelism, thoughtful severity gates.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عالج تنبيه SAST متكررًا",
          en: "Exercise: handle a recurring SAST alert",
        },
        prompt: {
          ar: "تنبيه حقن استعلام يظهر في كود قديم كل طلب دمج ويتجاهله الفريق. ضع خطة: تحقق، إصلاح أو استثناء موثق، ومنع تكرار ببوابة كود جديد.",
          en: "A query-injection alert appears in old code on every PR and the team ignores it. Plan: verify, fix or documented exception, and prevent recurrence with a new-code gate.",
        },
        requirements: {
          ar: [
            "تمييز إيجابي كاذب من ثغرة حقيقية بفحص مسار البيانات.",
            "استثناء بمالك وتاريخ انتهاء إن كان كاذبًا.",
          ],
          en: [
            "Distinguish false positive from real flaw by tracing data flow.",
            "Exception with owner and expiry if false.",
          ],
        },
        hint: {
          ar: "تتبع المدخل من مصدره حتى الاستعلام: هل يمر بمعاملات مربوطة؟",
          en: "Trace input from source to query: does it pass through bound parameters?",
        },
        solution: {
          language: "text",
          code: "1) تتبع مسار البيانات: إن كان استعلامًا مُعامَلًا فإيجابي كاذب موثق.\n2) إن كان حقنًا حقيقيًا: إصلاح فوري بمعاملات مربوطة واختبار.\n3) بوابة على نتائج جديدة فقط + خط أساس قديم متناقص بجدولة.",
          explanation: {
            ar: "التحقق قبل الحكم، والإصلاح أو الاستثناء الموثق، وبوابة جديد تمنع التكرار.",
            en: "Verify before judging, fix or documented exception, and a new-code gate preventing recurrence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بوابات مرتبة فشلًا سريعًا: شكل وأنواع قبل تحليل عميق.",
      "SAST وSCA وأسرار ببوابات شدة واستثناءات موثقة بمهلة.",
      "سر مسرب يدور ويلغى فورًا؛ الحذف وحده تجميل.",
      "التغطية خريطة عتمة وعدم تراجع للحرج، لا رقم يعبد.",
      "مشروع قديم: بوابة كود جديد وخط أساس متناقص.",
    ],
    takeawaysEn: [
      "Gates ordered fail-fast: format and types before deep analysis.",
      "SAST, SCA, and secrets with severity gates and documented expiring exceptions.",
      "A leaked secret is rotated and revoked immediately; deletion alone is cosmetics.",
      "Coverage is a darkness map and critical no-regression, not a worshipped number.",
      "Legacy project: new-code gates and a shrinking baseline.",
    ],
    glossary: [
      {
        term: "Quality gate",
        definition: {
          ar: "بوابة جودة: فحص آلي يجب اجتيازه للدمج.",
          en: "Automated check required to merge.",
        },
      },
      {
        term: "SAST",
        definition: {
          ar: "تحليل ساكن للأمان: قراءة الشيفرة لأنماط خطر دون تشغيل.",
          en: "Reading code for dangerous patterns without running it.",
        },
      },
      {
        term: "SCA",
        definition: {
          ar: "مسح تبعيات: مقارنة الحزم بقواعد ثغرات معروفة.",
          en: "Comparing packages against known vulnerability databases.",
        },
      },
      {
        term: "Coverage",
        definition: {
          ar: "تغطية: نسبة ما نفذته الاختبارات من أسطر أو فروع.",
          en: "Percentage of lines or branches tests executed.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس: مخالفات قديمة مقبولة مؤقتًا بجدولة تناقص.",
          en: "Old violations temporarily accepted on a shrinking schedule.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Quality gates (summary)\n# format/lint/types (fast) → tests → SAST/SCA/secrets (severity gates)\n# coverage = darkness map + critical no-regression\n# legacy: gate new code, shrink the baseline",
    quiz: [
      {
        questionAr: "أي ترتيب بوابات أصح لتغذية راجعة سريعة؟",
        questionEn: "Which gate order is right for fast feedback?",
        optionsAr: [
          "متصفح ثم تنسيق ثم أنواع",
          "تنسيق وأسلوب وأنواع أولًا، والثقيل متوازيًا بعدها",
          "كل شيء متسلسلًا مهما طال",
          "SAST وحده يكفي",
        ],
        optionsEn: [
          "Browser, then format, then types",
          "Format, lint, types first; heavy checks parallel after",
          "Everything sequential however long",
          "SAST alone suffices",
        ],
        answer: 1,
        explanationAr:
          "الفشل السريع يضع الرخيص الحاسم أولًا ويوازي الثقيل المستقل.",
        explanationEn:
          "Fail-fast puts cheap decisive checks first and parallelizes independent heavy ones.",
      },
      {
        questionAr:
          "مفتاح API دُفع بالخطأ ثم حُذف في الالتزام التالي. الإجراء الصحيح؟",
        questionEn:
          "An API key was pushed by mistake then deleted in the next commit. Correct action?",
        optionsAr: [
          "انتهى الأمر بالحذف",
          "إخفاء المستودع مؤقتًا",
          "تدوير المفتاح وإلغاء القديم فورًا ثم تنظيف التاريخ",
          "تغيير اسم الملف",
        ],
        optionsEn: [
          "Deletion ends the matter",
          "Temporarily hide the repository",
          "Rotate the key and revoke the old immediately, then clean history",
          "Rename the file",
        ],
        answer: 2,
        explanationAr:
          "السر المكشوف يبقى في التاريخ والنسخ؛ التدوير وحده يغلق الباب.",
        explanationEn:
          "An exposed secret remains in history and clones; only rotation closes the door.",
      },
      {
        questionAr: "تغطية ٩٥٪ باختبارات بلا تأكيدات مقابل ٧٥٪ حاسمة. الحكم؟",
        questionEn:
          "95% coverage with assertion-free tests vs decisive 75%. Verdict?",
        optionsAr: [
          "الأولى أفضل دائمًا بالرقم",
          "كلاهما مرفوض دون ١٠٠٪",
          "التغطية لا قيمة لها أبدًا",
          "الثانية أصدق؛ التغطية خريطة عتمة لا مقياس جودة وحده",
        ],
        optionsEn: [
          "The first is always better by number",
          "Both rejected below 100%",
          "Coverage has no value ever",
          "The second is truer; coverage is a darkness map, not a sole quality measure",
        ],
        answer: 3,
        explanationAr:
          "تنفيذ بلا تأكيد يرفع الرقم ويخدع؛ قيمة التغطية كشف المناطق غير المختبرة.",
        explanationEn:
          "Execution without assertions inflates the number and deceives; coverage's value is revealing untested areas.",
      },
      {
        questionAr: "مشروع قديم بآلاف مخالفات Lint. إدخال البوابة الصحيح؟",
        questionEn:
          "A legacy project with thousands of lint violations. Correct gate introduction?",
        optionsAr: [
          "بوابة على الكود الجديد والمعدّل وخط أساس قديم متناقص بجدولة",
          "حجب كل دمج حتى إصلاح الكل",
          "إلغاء Lint نهائيًا",
          "إصلاح آلي شامل بلا مراجعة",
        ],
        optionsEn: [
          "Gate new and changed code with a scheduled shrinking old baseline",
          "Block all merges until everything is fixed",
          "Abandon lint forever",
          "Mass auto-fix without review",
        ],
        answer: 0,
        explanationAr:
          "التحسين التدريجي المقاس يبقي الدمج حيًا ويمنع مخالفات جديدة بينما يتناقص القديم.",
        explanationEn:
          "Measured gradual improvement keeps merging alive and prevents new violations while old ones shrink.",
      },
    ],
  },
];
