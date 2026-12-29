import type { CourseLesson } from "@/data/course-types";

export const laravelUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "laravel-testing-pest-phpunit",
    titleAr: "الاختبار بـ`Pest` و`PHPUnit`: ميزات ووحدات ومصانع وقاعدة اختبار",
    titleEn:
      "Testing with Pest and PHPUnit: feature and unit tests, factories, and a test database",
    summaryAr:
      "اختبار `Laravel` منظومة مدمجة: اختبارات ميزة (`Feature`) تطلب تطبيقك كعميل حقيقي بمسارات ومصادقة وقاعدة بيانات، واختبارات وحدة (`Unit`) لمنطق نقي، ومصانع تبني بيانات كل حالة، وقاعدة اختبار معزولة بتحديث هجرات. `Pest` صياغة معبّرة فوق `PHPUnit` يفضلها كثير من فرق `Laravel` الحديثة. نبني هنا شبكة أمان منصة الوحدة الثانية: قبول آلي لسيناريوهات فاعلين، واختبار سياسات وطوابير وإشعارات بوهميات، وتغطية ذات معنى لا رقم تجميلي.",
    summaryEn:
      "Laravel testing is a built-in ecosystem: feature tests requesting your app as a real client with routes, auth, and database, unit tests for pure logic, factories building each case's data, and an isolated test database with refreshed migrations. Pest is an expressive syntax over PHPUnit favored by many modern Laravel teams. Here we build a safety net for the unit 2 platform: automated acceptance of actor scenarios, testing policies, queues, and notifications with fakes, and meaningful coverage, not a cosmetic number.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/testing",
    prerequisitesAr: [
      "منصة وحدة ثانية بمعايير قبول يدوية موثقة.",
      "مصانع وبذور من وحدة الأساسيات.",
      "فكرة اختبار آلي وتراجع (`Regression`) من كورس `PHP`.",
    ],
    prerequisitesEn: [
      "Unit 2 platform with documented manual acceptance criteria.",
      "Factories and seeders from the foundations unit.",
      "Automated testing and regression ideas from the PHP course.",
    ],
    objectivesAr: [
      "اختبارات ميزة بطلبات ومصادقة وتأكيدات استجابة وقاعدة.",
      "اختبارات وحدة لمنطق نقي وسياسات وقواعد مخصصة.",
      "قاعدة اختبار معزولة ومصانع وحالات بيانات لكل سيناريو.",
      "وهميات طوابير وبريد وإشعارات وتخزين ووقت.",
      "تشغيل مجموعة اختبار في `CI` وتغطية ذات معنى.",
    ],
    objectivesEn: [
      "Feature tests with requests, auth, and response/database assertions.",
      "Unit tests for pure logic, policies, and custom rules.",
      "An isolated test database, factories, and data states per scenario.",
      "Fakes for queues, mail, notifications, storage, and time.",
      "Run the test suite in CI with meaningful coverage.",
    ],
    explanationAr: [
      "اختبار الميزة يطلب تطبيقك عبر طبقاته الحقيقية — مسار ووسطاء ومتحكم وسياسة وقاعدة — فيثبت سلوكًا يراه مستخدم، لا تفاصيل تنفيذ تنكسر بإعادة هيكلة بريئة. اختبار الوحدة يعزل منطقًا نقيًا — حساب سعر، قاعدة تحقق، سياسة — بسرعة وبلا إطار. هرم اختبار سليم: وحدات كثيرة سريعة، وميزات تغطي مسارات حرجة، ونهاية لنهاية قليلة لأهم رحلات. اختبار يثبت تنفيذًا لا سلوكًا عبء صيانة.",
      "قاعدة اختبار معزولة (`SQLite` ذاكرة أو قاعدة اختبار مخصصة) بسمة `RefreshDatabase` تهاجر نظيفة لكل اختبار أو مجموعة، فلا تلوث بين حالات ولا لمس بيانات تطوير. مصانع تبني فاعلين وبيانات كل سيناريو بسطور مقروءة وحالات (`published`/`draft`)، فاختبار قبول خمسة فاعلين من الوحدة الثانية يصبح آليًا يعمل في ثوانٍ عند كل تغيير.",
      "الوهميات (`Fakes`) تستبدل آثارًا خارجية بتأكيدات: `Queue::fake` يثبت إرسال مهمة بلا تنفيذها، و`Notification::fake` يثبت إشعارًا لمستخدم، و`Storage::fake` رفعًا بلا قرص حقيقي، وتجميد وقت يثبت انتهاء روابط وجدولة. اختبار بلا وهميات يرسل بريدًا حقيقيًا أو يعتمد ساعة حائط اختبار متقلب يكرهه الفريق فيعطّله.",
      "`Pest` صياغة دالية معبّرة (`it('...', fn () => ...)`) فوق `PHPUnit` نفسه، بتوقعات متسلسلة ومجموعات بيانات، واختيار فريق لا عقيدة؛ `PHPUnit` الكلاسيكي مدعوم كاملًا. تغطية شيفرة رقم إرشادي لا هدف: مسارات حرجة وأمان ومال مغطاة بعمق أهم من نسبة عالية باختبارات تافهة. مجموعة اختبار تعمل في `CI` عند كل دفع تمنع دمج تراجع.",
    ],
    explanationEn: [
      "A feature test requests your app through its real layers—route, middleware, controller, policy, database—proving behavior a user sees, not implementation details breaking on innocent refactoring. A unit test isolates pure logic—price calculation, validation rule, policy—fast without the framework. A sound test pyramid: many fast units, features covering critical paths, few end-to-end for top journeys. A test proving implementation, not behavior, is maintenance burden.",
      "An isolated test database (in-memory SQLite or a dedicated test database) with RefreshDatabase migrates clean per test or group, so no cross-case pollution and no touching development data. Factories build each scenario's actors and data in readable lines with states (published/draft), so unit two's five-actor acceptance becomes automated, running in seconds on every change.",
      "Fakes replace external effects with assertions: Queue::fake proves a job was dispatched without executing it, Notification::fake proves a user notification, Storage::fake an upload without a real disk, and time freezing proves link expiry and scheduling. A test without fakes sending real mail or depending on wall-clock time is a flaky test the team hates and disables.",
      "Pest is an expressive functional syntax (it('...', fn () => ...)) over PHPUnit itself, with chained expectations and datasets—a team choice, not doctrine; classic PHPUnit is fully supported. Code coverage is a guiding number, not a goal: critical, security, and money paths covered deeply matter more than a high percentage of trivial tests. A suite running in CI on every push prevents merging regressions.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار ميزة قبول فاعلين",
          en: "Actor-acceptance feature tests",
        },
        paragraphs: {
          ar: [
            "سيناريوهات الوحدة الثانية اليدوية تصبح آلية: مالك ينجح، وغير مالك `403`، وغريب يعاد توجيهه، ببيانات مصنع نظيفة كل مرة.",
            "تأكيدات قاعدة تثبت أثرًا لا استجابة فقط: مقال محدّث فعلًا أو لم يمس.",
          ],
          en: [
            "Unit two's manual scenarios become automated: owner succeeds, non-owner 403, guest redirected, with clean factory data every time.",
            "Database assertions prove effect, not just response: the post truly updated or untouched.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// tests/Feature/PostPolicyTest.php (Pest)\nuse App\\Models\\Post;\nuse App\\Models\\User;\n\nit('allows the owner to update their post', function () {\n    $owner = User::factory()->create();\n    $post = Post::factory()->for($owner, 'author')->create();\n\n    $this->actingAs($owner)\n        ->put(route('posts.update', $post), [\n            'title' => 'Updated', 'slug' => $post->slug,\n            'body' => str_repeat('content ', 10), 'status' => 'published',\n        ])->assertRedirect(route('posts.show', $post));\n\n    $this->assertDatabaseHas('posts', ['id' => $post->id, 'title' => 'Updated']);\n});\n\nit('forbids a non-owner from updating another post', function () {\n    $post = Post::factory()->create();\n    $stranger = User::factory()->create();\n\n    $this->actingAs($stranger)\n        ->put(route('posts.update', $post), ['title' => 'Hijacked'])\n        ->assertForbidden();\n});",
          explanation: {
            ar: "مثال عملي: اختبار ميزة قبول فاعلين",
            en: "Practical example: Actor-acceptance feature tests",
          },
          expectedOutput:
            "php artisan test -> policy scenarios green in seconds",
        },
        table: {
          title: {
            ar: "قرار: أي اختبار لهذا السلوك؟",
            en: "Decision: which test for this behavior?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "غير مالك يعدّل مقالًا فيُرفض",
                "اختبار ميزة بطلب ومصادقة",
                "سلوك طبقات كاملة يراه مستخدم",
              ],
              cellsEn: [
                "Non-owner edits a post, denied",
                "Feature test with request and auth",
                "Full-layer behavior a user sees",
              ],
            },
            {
              cellsAr: [
                "حساب خصم بحدود وحالات",
                "اختبار وحدة نقي بمجموعة بيانات",
                "منطق سريع بلا إطار وقاعدة",
              ],
              cellsEn: [
                "Discount calculation with boundaries",
                "Pure unit test with a dataset",
                "Fast logic without framework or database",
              ],
            },
            {
              cellsAr: [
                "نشر يرسل إشعارًا لمتابعين",
                "ميزة بوهمية إشعارات وطابور",
                "أثر خارجي مؤكد بلا إرسال حقيقي",
              ],
              cellsEn: [
                "Publishing notifies followers",
                "Feature with notification and queue fakes",
                "External effect asserted without real sending",
              ],
            },
            {
              cellsAr: [
                "رحلة شراء كاملة متصفح",
                "نهاية لنهاية قليلة حرجة",
                "أبطأ وأهش، لأهم رحلة فقط",
              ],
              cellsEn: [
                "Complete browser purchase journey",
                "Few critical end-to-end tests",
                "Slowest and flakiest, top journey only",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبار يفشل قبل إصلاح وينجح بعده",
            en: "Tip: a test failing before the fix and passing after",
          },
          body: {
            ar: "عطل معروف يبدأ باختبار يعيد إنتاجه؛ إصلاح بلا اختبار تراجع ينتظر عودة.",
            en: "A known bug starts with a reproducing test; a fix without a regression test awaits return.",
          },
        },
      },
      {
        title: {
          ar: "وهميات طابور وإشعار وتخزين",
          en: "Queue, notification, and storage fakes",
        },
        paragraphs: {
          ar: [
            "نشر مقال يثبت إرسال مهمة إشعار وإشعار متابع ورفع غلاف، بلا تنفيذ حقيقي ولا بريد ولا قرص. اختبار سريع حتمي.",
            "تجميد وقت يثبت انتهاء رابط مؤقت وجدولة بلا انتظار حقيقي.",
          ],
          en: [
            "Publishing proves notification job dispatch, follower notification, and cover upload, with no real execution, mail, or disk. A fast deterministic test.",
            "Time freezing proves temporary-link expiry and scheduling without real waiting.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\nuse Illuminate\\Support\\Facades\\Notification;\nuse Illuminate\\Support\\Facades\\Queue;\nuse Illuminate\\Support\\Facades\\Storage;\n\nit('dispatches notifications when a post is published', function () {\n    Queue::fake();\n    Notification::fake();\n    Storage::fake('public');\n\n    $author = User::factory()->create();\n    $follower = User::factory()->create();\n    $author->followers()->attach($follower);\n\n    $this->actingAs($author)->post(route('posts.store'), [\n        'title' => 'Hello', 'slug' => 'hello',\n        'body' => str_repeat('content ', 10), 'status' => 'published',\n    ])->assertRedirect();\n\n    Queue::assertPushed(NotifySubscribers::class);\n});",
          explanation: {
            ar: "مثال عملي: وهميات طابور وإشعار وتخزين",
            en: "Practical example: Queue, notification, and storage fakes",
          },
          expectedOutput: "Side effects asserted; nothing real sent or stored",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار متقلب أسوأ من لا اختبار",
            en: "Warning: a flaky test is worse than no test",
          },
          body: {
            ar: "اعتماد ساعة أو شبكة أو ترتيب حالات يجعل فشلًا عشوائيًا يعطّل الفريق المجموعة كلها؛ حتمية بعزل ووهميات.",
            en: "Depending on clock, network, or case order makes random failure disable the whole suite; determinism via isolation and fakes.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة اختبار ومصانع وحالات",
          en: "Test database, factories, and states",
        },
        paragraphs: {
          ar: [
            "`RefreshDatabase` يعزل كل اختبار، ومصانع بحالات تبني مسودة ومنشورة ومديرًا بسطر. بيئة اختبار `.env.testing` منفصلة تمامًا عن تطوير وإنتاج.",
            "تشغيل متوازٍ (`--parallel`) يسرّع مجموعة كبيرة بقواعد اختبار متعددة.",
          ],
          en: [
            "RefreshDatabase isolates each test; factories with states build draft, published, and admin in one line. The .env.testing environment is fully separate from development and production.",
            "Parallel running (--parallel) speeds a large suite with multiple test databases.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "php artisan test\nphp artisan test --filter=PostPolicyTest\nphp artisan test --parallel\n# .env.testing: DB_CONNECTION=sqlite, DB_DATABASE=:memory:\n# Pest.php: uses(RefreshDatabase::class)->in('Feature');",
          explanation: {
            ar: "مثال عملي: قاعدة اختبار ومصانع وحالات",
            en: "Practical example: Test database, factories, and states",
          },
          expectedOutput: "Full suite green locally and in CI on every push",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تغطية إرشاد لا هدف تجميلي",
            en: "Note: coverage is guidance, not a cosmetic goal",
          },
          body: {
            ar: "مسار مال وأمان مغطى بعمق أهم من نسبة عالية باختبارات بلا تأكيدات ذات معنى.",
            en: "Money and security paths covered deeply matter more than a high percentage of meaningless assertions.",
          },
        },
      },
      {
        title: {
          ar: "اكتب اختبارك الأول من الصفر واكسره عمدًا",
          en: "Write your first test from scratch and break it on purpose",
        },
        paragraphs: {
          ar: [
            "أفضل طريقة لتعلم الاختبار أن تكتب واحدًا صغيرًا ثم تراه يفشل لسبب صحيح. ابدأ بسيناريو واحد بجملة عربية: «غير المالك لا يستطيع تعديل مقال غيره». ترجمها سطرًا سطرًا: المصنع يبني مالكًا ومقالًا له، ومصنع آخر يبني غريبًا، ثم actingAs تجعلك تتصرف كالغريب، وطلب PUT لمسار التحديث، والتأكيد assertForbidden يعني توقّع 403، وأخيرًا تأكيد قاعدة بيانات أن العنوان لم يتغير فعلًا. شغّل الاختبار فينجح، ثم اكسر السياسة عمدًا بجعلها تعيد true دائمًا وأعد التشغيل؛ يجب أن يفشل الاختبار فورًا. هذا الفشل هو قيمته: اختبار لا يفشل عند كسر القانون لا يحمي شيئًا.",
            "ثم وسّع الشبكة بترتيب الخطر لا بترتيب السهولة: صلاحيات الملكية أولًا لأنها أمان، ثم تحقق النماذج لأنها بوابة البيانات، ثم قدرات رموز API، ثم آثار الطابور والإشعارات بالوهميات. كل اختبار يبني بياناته بمصانع ولا يعتمد على بذرة مشتركة، لأن اختبارًا يعتمد على حالة تركها غيره يفشل عشوائيًا ويُعطَّل قريبًا. وشغّل المجموعة كاملة قبل كل دفع؛ دقيقة اختبار اليوم أرخص من ساعة تصحيح في إنتاج غدًا. تذكّر أن التغطية نسبة إرشادية: عشرة اختبارات على مسارات حرجة خير من مئة على دوال تافهة.",
          ],
          en: [
            "The best way to learn testing is to write one small test and watch it fail for the right reason. Start with one scenario in a plain sentence: 'a non-owner cannot edit someone else's post.' Translate it line by line: a factory builds an owner and their post, another factory builds a stranger, actingAs makes you act as the stranger, a PUT request hits the update route, assertForbidden expects 403, and finally a database assertion that the title truly did not change. Run the test and it passes, then break the policy deliberately by making it always return true and rerun; the test must fail immediately. That failure is its value: a test that does not fail when the law is broken protects nothing.",
            "Then widen the net in order of danger, not ease: ownership policies first because they are security, then form validation because it is the data gate, then API token abilities, then queue and notification effects with fakes. Each test builds its data with factories and depends on no shared seed, because a test depending on state left by another fails randomly and gets disabled soon. Run the full suite before every push; a minute of testing today is cheaper than an hour of debugging in production tomorrow. Remember coverage is a guiding ratio: ten tests on critical paths beat a hundred on trivial functions.",
          ],
        },
        code: {
          language: "php",
          snippet: "<?php\n// tests/Feature/PostPolicyTest.php\nuse App\\Models\\Post;\nuse App\\Models\\User;\n\nit('forbids a non-owner from updating a post', function () {\n    $owner = User::factory()->create();\n    $stranger = User::factory()->create();\n    $post = Post::factory()->for($owner, 'author')->create(['title' => 'Original']);\n\n    $this->actingAs($stranger)\n        ->put(route('posts.update', $post), ['title' => 'Hacked', 'slug' => $post->slug, 'body' => str_repeat('x', 60)])\n        ->assertForbidden();\n\n    $this->assertDatabaseHas('posts', ['id' => $post->id, 'title' => 'Original']);\n});",
          explanation: {
            ar: "المصانع تبني الفاعلين والمقال، وactingAs يتصرف كالغريب، والتأكيدان يثبتان الرفض 403 وأن قاعدة البيانات لم تُمس، فالاختبار يثبت سلوكًا وأثرًا معًا.",
            en: "Factories build the actors and post, actingAs acts as the stranger, and the two assertions prove both the 403 refusal and that the database was untouched, so the test proves behavior and effect together.",
          },
          expectedOutput: "php artisan test --filter=PostPolicyTest -> 1 passed\nbreak policy to always true -> same test FAILS (expected 403, got 302)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار تنفيذ لا سلوك",
          en: "Mistake: testing implementation, not behavior",
        },
        body: {
          ar: "إعادة هيكلة بريئة تكسر اختبارات كثيرة بلا تغير سلوك؛ أكّد ما يراه مستخدم وآثار قاعدة.",
          en: "Innocent refactoring breaks many tests with no behavior change; assert user-visible outcomes and database effects.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار يلمس بيانات تطوير أو بريدًا حقيقيًا",
          en: "Mistake: a test touching development data or real mail",
        },
        body: {
          ar: "تلوث وآثار جانبية خطرة؛ قاعدة اختبار معزولة ووهميات لكل خارجي.",
          en: "Pollution and dangerous side effects; isolated test database and fakes for every external.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة نسبة تغطية باختبارات تافهة",
          en: "Mistake: chasing coverage percentage with trivial tests",
        },
        body: {
          ar: "رقم جميل ومسارات حرجة مكشوفة؛ غطِّ أمانًا ومالًا وقبولًا أولًا.",
          en: "A pretty number with critical paths exposed; cover security, money, and acceptance first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار `API` رمز قراءة",
          en: "Exercise: a read-token API test",
        },
        prompt: {
          ar: "اكتب اختبار ميزة: رمز قراءة يقرأ قائمة ويرفض كتابة `403`، ورمز كتابة مالك ينجح.",
          en: "Write a feature test: a read token reads the list and is denied writing 403; an owner write token succeeds.",
        },
        requirements: {
          ar: [
            "رموز بقدرات حقيقية في اختبار لا تجاوز مصادقة.",
            "تأكيد عقد `JSON` مورد لا حقول داخلية.",
          ],
          en: [
            "Real ability tokens in test, no auth bypass.",
            "Assert the resource JSON contract, no internal fields.",
          ],
        },
        hint: {
          ar: "`Sanctum::actingAs` بقدرات أو إصدار رمز فعلي لاختبار كامل.",
          en: "Sanctum::actingAs with abilities, or issuing a real token for a full test.",
        },
        solution: {
          language: "php",
          code: "<?php\nit('forbids a read token from writing via API', function () {\n    $user = User::factory()->create();\n    $token = $user->createToken('reader', ['posts:read'])->plainTextToken;\n\n    $this->withToken($token)->getJson('/api/v1/posts')->assertOk();\n    $this->withToken($token)->postJson('/api/v1/posts', [\n        'title' => 'Nope', 'slug' => 'nope', 'body' => str_repeat('x ', 30),\n    ])->assertForbidden();\n});",
          explanation: {
            ar: "قدرة رمز مفحوصة آليًا عند كل تغيير.",
            en: "Token ability checked automatically on every change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار قاعدة تحقق مخصصة",
          en: "Exercise: a custom validation rule test",
        },
        prompt: {
          ar: "اختبر قاعدة `NoLinks` وحدةً بمجموعة بيانات: عناوين نظيفة وروابط متنوعة وحالات حدية.",
          en: "Unit-test the NoLinks rule with a dataset: clean titles, varied links, and edge cases.",
        },
        requirements: {
          ar: [
            "مجموعة بيانات `dataset` لحالات كثيرة مقروءة.",
            "بلا إطار وقاعدة لسرعة وحدة.",
          ],
          en: [
            "A dataset for many readable cases.",
            "No framework or database, for unit speed.",
          ],
        },
        hint: {
          ar: "استدعِ القاعدة مباشرة واجمع رسائل فشلها.",
          en: "Call the rule directly and collect its failure messages.",
        },
        solution: {
          language: "php",
          code: "<?php\nit('rejects links in titles', function (string $title, bool $valid) {\n    $failures = [];\n    (new NoLinks)->validate('title', $title,\n        function ($m) use (&$failures) { $failures[] = $m; });\n    expect($failures)->toHaveCount($valid ? 0 : 1);\n})->with([\n    ['Hello Laravel', true],\n    ['Visit https://spam.example', false],\n    ['www.spam.example deals', false],\n]);",
          explanation: {
            ar: "قانون مجال محمي بحالات حدية موثقة.",
            en: "A domain law protected by documented edge cases.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ميزة تثبت سلوك طبقات، ووحدة تثبت منطقًا نقيًا سريعًا.",
      "قاعدة معزولة ومصانع تجعل قبول فاعلين آليًا حتميًا.",
      "وهميات لكل أثر خارجي: طابور وبريد وإشعار وتخزين ووقت.",
      "`Pest` صياغة فوق `PHPUnit`، اختيار فريق لا عقيدة.",
      "تغطية حرجة عميقة أهم من نسبة تجميلية، و`CI` يحرس دمجًا.",
    ],
    takeawaysEn: [
      "Feature tests prove layer behavior; unit tests prove fast pure logic.",
      "An isolated database and factories make actor acceptance automated and deterministic.",
      "Fakes for every external effect: queue, mail, notification, storage, time.",
      "Pest is syntax over PHPUnit, a team choice not doctrine.",
      "Deep critical coverage beats a cosmetic percentage; CI guards merging.",
    ],
    glossary: [
      {
        term: "Feature Test",
        definition: {
          ar: "اختبار يطلب تطبيقًا عبر طبقاته الحقيقية كعميل.",
          en: "A test requesting the app through its real layers as a client.",
        },
      },
      {
        term: "Unit Test",
        definition: {
          ar: "اختبار منطق معزول سريع بلا إطار وقاعدة.",
          en: "A fast isolated logic test without framework or database.",
        },
      },
      {
        term: "Fake",
        definition: {
          ar: "بديل وهمي لأثر خارجي يتيح تأكيدًا بلا تنفيذ حقيقي.",
          en: "A fake substitute for an external effect enabling assertion without real execution.",
        },
      },
      {
        term: "RefreshDatabase",
        definition: {
          ar: "سمة تهاجر قاعدة اختبار نظيفة لعزل حالات.",
          en: "A trait migrating a clean test database to isolate cases.",
        },
      },
      {
        term: "Flaky Test",
        definition: {
          ar: "اختبار يفشل عشوائيًا باعتماد ساعة أو شبكة أو ترتيب.",
          en: "A test failing randomly by depending on clock, network, or order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: مشغّل تأكيد صغير مثل Pest/PHPUnit.\n$tests = [];\nfunction it(string $name, callable $fn): void\n{\n    global $tests;\n    $tests[] = [$name, $fn];\n}\nfunction expect(mixed $actual): object\n{\n    return new class($actual) {\n        public function __construct(private mixed $actual) {}\n        public function toBe(mixed $expected): void\n        {\n            if ($this->actual !== $expected) {\n                throw new RuntimeException(\n                    'Expected ' . var_export($expected, true)\n                    . ', got ' . var_export($this->actual, true));\n            }\n        }\n    };\n}\n\nit('owner can update own post', fn() => expect(1 === 1)->toBe(true));\nit('stranger is forbidden', fn() => expect(2 === 1)->toBe(false));\n\n$passed = 0;\nforeach ($tests as [$name, $fn]) {\n    try {\n        $fn();\n        echo \"PASS {$name}\\n\";\n        $passed++;\n    } catch (Throwable $e) {\n        echo \"FAIL {$name}: {$e->getMessage()}\\n\";\n    }\n}\necho \"{$passed}/\" . count($tests) . \" passed\\n\";",
    quiz: [
      {
        questionAr:
          "إعادة هيكلة داخلية بريئة كسرت ثلاثين اختبارًا بلا تغير سلوك مستخدم. عيب الاختبارات؟",
        questionEn:
          "Innocent internal refactoring broke thirty tests with no user behavior change. The tests' flaw?",
        optionsAr: [
          "قليلة جدًا",
          "بطيئة فقط",
          "تثبت تنفيذًا لا سلوكًا وآثارًا ظاهرة",
          "بلا مصانع",
        ],
        optionsEn: [
          "Too few",
          "Only slow",
          "They prove implementation, not behavior and visible effects",
          "No factories",
        ],
        answer: 2,
        explanationAr: "اختبار سلوك يصمد إعادة هيكلة.",
        explanationEn: "Behavior tests survive refactoring.",
      },
      {
        questionAr: "اختبار يرسل بريدًا حقيقيًا أحيانًا ويفشل حسب شبكة. العلاج؟",
        questionEn:
          "A test sometimes sends real mail and fails depending on network. The cure?",
        optionsAr: [
          "إعادة تشغيل حتى ينجح",
          "حذف كل اختبارات بريد",
          "بريد أسرع",
          "وهميات إشعار وبريد وقاعدة معزولة لحتمية كاملة",
        ],
        optionsEn: [
          "Rerun until it passes",
          "Delete all mail tests",
          "Faster mail",
          "Notification/mail fakes and isolated database for full determinism",
        ],
        answer: 3,
        explanationAr: "خارجي في اختبار يعني وهمية دائمًا.",
        explanationEn: "External in a test always means a fake.",
      },
      {
        questionAr: "تغطية 95% لكن سياسة ملكية وخصم مال بلا اختبار. الحكم؟",
        questionEn:
          "95% coverage but ownership policy and money discount untested. The verdict?",
        optionsAr: [
          "رقم تجميلي؛ مسارات حرجة مكشوفة أهم من نسبة",
          "ممتاز بالنسبة",
          "احذف اختبارات أخرى لرفعها",
          "التغطية تلغي حاجة مراجعة",
        ],
        optionsEn: [
          "A cosmetic number; exposed critical paths matter more than percentage",
          "Excellent by percentage",
          "Delete other tests to raise it",
          "Coverage removes review need",
        ],
        answer: 0,
        explanationAr: "عمق حرج قبل نسبة شاملة.",
        explanationEn: "Critical depth before overall percentage.",
      },
      {
        questionAr:
          "حساب خصم بحدود كثيرة يحتاج اختبارًا سريعًا شامل حالات. النوع؟",
        questionEn:
          "A discount calculation with many boundaries needs fast comprehensive cases. The type?",
        optionsAr: [
          "نهاية لنهاية متصفح",
          "وحدة نقية بمجموعة بيانات",
          "ميزة بقاعدة وبريد حقيقي",
          "يدوي فقط",
        ],
        optionsEn: [
          "Browser end-to-end",
          "Pure unit with a dataset",
          "Feature with database and real mail",
          "Manual only",
        ],
        answer: 1,
        explanationAr: "منطق نقي يختبر معزولًا بسرعة وحالات.",
        explanationEn: "Pure logic tests isolated, fast, with cases.",
      },
    ],
  },
  {
    slug: "laravel-livewire-inertia-overview",
    titleAr: "لمحة `Livewire` و`Inertia`: تفاعلية حديثة بلا انفصال واجهة كامل",
    titleEn:
      "A Livewire and Inertia overview: modern interactivity without a fully separate frontend",
    summaryAr:
      "واجهة `Laravel` الحديثة طيف: `Blade` خادمي بسيط، و`Livewire` مكونات تفاعلية بـ`PHP` تحدّث بلا إعادة تحميل كاملة، و`Inertia` يربط `Vue`/`React` بمتحكمات `Laravel` بلا `API` منفصلة، وواجهة منفصلة تمامًا بـ`API` عند حاجة حقيقية. لمحة قرار لا تعمق إطار: متى تختار أيًا، وكلفة تعلم وتشغيل، وحدود كل خيار، حتى لا تقفز لأثقل حل لأبسط تفاعل.",
    summaryEn:
      "The modern Laravel frontend is a spectrum: simple server Blade, Livewire interactive components in PHP updating without full reloads, Inertia connecting Vue/React to Laravel controllers without a separate API, and a fully separate frontend via API when truly needed. A decision overview, not framework deep-dive: when to choose each, learning and operating cost, and each option's limits, so you never jump to the heaviest solution for the simplest interaction.",
    duration: "80 دقيقة",
    source: "https://laravel.com/docs/11.x/frontend",
    prerequisitesAr: [
      "قوالب `Blade` ومكونات و`Vite` من وحدة الأساسيات.",
      "`API` وموارد من الوحدة الثانية لفهم بديل الانفصال.",
      "فكرة مكون واجهة وحالة عميل من أي إطار سابق.",
    ],
    prerequisitesEn: [
      "Blade templates, components, and Vite from the foundations unit.",
      "API and resources from unit two to understand the separate alternative.",
      "Component and client-state ideas from any prior framework.",
    ],
    objectivesAr: [
      "مقارنة `Blade` و`Livewire` و`Inertia` وواجهة منفصلة بمعايير قرار.",
      "مكون `Livewire` تفاعلي بخصائص وأفعال وتحقق خادمي.",
      "صفحة `Inertia` بمتحكم وخصائص ومكون `Vue`/`React`.",
      "كلفة تعلم وتشغيل و`SEO` وأداء لكل خيار بصدق.",
      "اختيار أخف حل يكفي تفاعل منتجك وفريقك.",
    ],
    objectivesEn: [
      "Compare Blade, Livewire, Inertia, and separate frontend by decision criteria.",
      "An interactive Livewire component with properties, actions, and server validation.",
      "An Inertia page with controller, props, and a Vue/React component.",
      "Learning, operating, SEO, and performance cost of each option honestly.",
      "Choose the lightest solution sufficing your product interaction and team.",
    ],
    explanationAr: [
      "طيف تفاعلية لا معركة أطر: صفحة محتوى ونماذج تقليدية يكفيها `Blade` مع لمسات `Alpine.js`، ولوحة تحكم تفاعلية ببحث وتصفية فورية يناسبها `Livewire` بلا مغادرة `PHP`، وتطبيق غني الحالة بفريق `Vue`/`React` يناسبه `Inertia`، وعملاء متعددون موبايل وويب وشركاء يبررون `API` منفصلة. أثقل حل لأبسط تفاعل دين تعلم وتشغيل يدفع يوميًا.",
      "`Livewire` مكونات `PHP` بحالة وأفعال: خاصية بحث مرتبطة بحقل (`wire:model`)، وكل تغيير طلب خادمي يعيد عرض المكون ويبدل `DOM` بذكاء، بتحقق وصلاحيات خادمية كاملة. قوتها فريق `PHP` واحد بلا بناء واجهة منفصلة، وحدها طلب خادمي لكل تفاعل دقيق وحالة عميل غنية جدًا كمحرك ألعاب أو محرر معقد.",
      "`Inertia` بروتوكول يصل متحكمات `Laravel` بمكونات `Vue`/`React`: متحكم يعيد مكون صفحة وخصائص (`props`)، وتنقل عميل بلا إعادة تحميل، ونماذج بأخطاء تحقق خادمية، بلا بناء `API` ونسخ صلاحيات. قوتها تجربة تطبيق صفحة واحدة بفريق واجهة حقيقي ومنطق خادم واحد، وكلفتها مكدس `JavaScript` كامل تعلمًا وبناء واختبارًا.",
      "معايير قرار صادقة: مهارة فريق حالية، غنى حالة عميل، `SEO` محتوى عام، عملاء متعددون، زمن تسليم، وتشغيل. `Blade`/`Livewire` خادميان صديقا `SEO` افتراضيًا، و`Inertia` يحتاج عناية عرض خادمي لمحتوى عام، ومنفصلة تحتاج عقد `API` وإصدارًا ومصادقة رموز. ابدأ أخف، واصعد عند دليل حاجة لا موضة.",
    ],
    explanationEn: [
      "An interactivity spectrum, not a framework war: content pages and traditional forms suffice with Blade plus Alpine.js touches; an interactive dashboard with instant search and filtering suits Livewire without leaving PHP; a rich-state app with a Vue/React team suits Inertia; multiple mobile, web, and partner clients justify a separate API. The heaviest solution for the simplest interaction is learning and operating debt paid daily.",
      "Livewire is PHP components with state and actions: a search property bound to an input (wire:model), each change a server request re-rendering the component and smartly morphing the DOM, with full server validation and authorization. Its strength is one PHP team without a separate frontend build; its limit is a server request per fine interaction and very rich client state like a game engine or complex editor.",
      "Inertia is a protocol connecting Laravel controllers to Vue/React components: a controller returns a page component and props, client navigation without reloads, forms with server validation errors, without building an API and duplicating permissions. Its strength is SPA experience with a real frontend team and one server logic; its cost is a full JavaScript stack to learn, build, and test.",
      "Honest decision criteria: current team skill, client-state richness, public-content SEO, multiple clients, delivery time, and operations. Blade/Livewire are server-rendered and SEO-friendly by default; Inertia needs server-rendering care for public content; separate needs an API contract, versioning, and token auth. Start lightest, climb on evidence of need, not fashion.",
    ],
    sections: [
      {
        title: {
          ar: "مكون `Livewire` بحث فوري",
          en: "A Livewire instant-search component",
        },
        paragraphs: {
          ar: [
            "خاصية بحث مرتبطة بحقل مؤجلة، وعرض يعيد استعلامًا مرقّمًا بتحميل مسبق. كل منطق وصلاحية على خادم `PHP` مألوف.",
            "لاحظ لا `JavaScript` كتبته؛ `Livewire` يدير طلبات وتبديل `DOM` خلف الكواليس.",
          ],
          en: [
            "A debounced search property bound to an input; rendering re-queries paginated with eager loading. All logic and authorization on the familiar PHP server.",
            "Note you wrote no JavaScript; Livewire manages requests and DOM morphing behind the scenes.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// app/Livewire/PostSearch.php\nfinal class PostSearch extends Component\n{\n    #[Url]\n    public string $q = '';\n\n    public function render(): View\n    {\n        return view('livewire.post-search', [\n            'posts' => Post::published()\n                ->with('author')->search($this->q)\n                ->latest('published_at')->paginate(10),\n        ]);\n    }\n}\n\n// Blade: <input wire:model.live.debounce.300ms=\"q\" placeholder=\"Search posts\">",
          explanation: {
            ar: "مثال عملي: مكون `Livewire` بحث فوري",
            en: "Practical example: A Livewire instant-search component",
          },
          expectedOutput:
            "Typing filters the list live without full page reload",
        },
        table: {
          title: {
            ar: "قرار: أي واجهة `Laravel`؟",
            en: "Decision: which Laravel frontend?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مدونة ومحتوى عام ونماذج تقليدية",
                "`Blade` + `Alpine`",
                "أخف و`SEO` خادمي وفريق `PHP`",
              ],
              cellsEn: [
                "Blog, public content, traditional forms",
                "Blade + Alpine",
                "Lightest, server SEO, PHP team",
              ],
            },
            {
              cellsAr: [
                "لوحة تحكم بحث وتصفية فورية بفريق `PHP`",
                "`Livewire`",
                "تفاعلية بلا مكدس واجهة منفصل",
              ],
              cellsEn: [
                "Dashboard instant search/filter, PHP team",
                "Livewire",
                "Interactivity without a separate frontend stack",
              ],
            },
            {
              cellsAr: [
                "تطبيق غني حالة بفريق `React`/`Vue`",
                "`Inertia`",
                "تجربة `SPA` بمنطق خادم واحد بلا `API` مكررة",
              ],
              cellsEn: [
                "Rich-state app with React/Vue team",
                "Inertia",
                "SPA experience, one server logic, no duplicated API",
              ],
            },
            {
              cellsAr: [
                "موبايل وويب وشركاء خارجيون",
                "`API` منفصلة بـ`Sanctum`",
                "عقد واحد لعملاء متعددين مستقلين",
              ],
              cellsEn: [
                "Mobile, web, external partners",
                "Separate API with Sanctum",
                "One contract for multiple independent clients",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تأجيل وترقيم في بحث فوري",
            en: "Tip: debounce and pagination in instant search",
          },
          body: {
            ar: "طلب لكل ضغطة مفتاح إغراق خادم؛ تأجيل 300ms وترقيم وتحديد معدل بحث يحمي تجربة وأداء.",
            en: "A request per keystroke floods the server; 300ms debounce, pagination, and search rate limiting protect experience and performance.",
          },
        },
      },
      {
        title: {
          ar: "صفحة `Inertia` بمتحكم وخصائص",
          en: "An Inertia page with controller and props",
        },
        paragraphs: {
          ar: [
            "متحكم يعيد مكون صفحة وخصائص موارد، ومكون `Vue` يعرض وينتقل عميلًا. تحقق وصلاحيات خادمية كما `Blade`، بلا `API` منفصلة تنسخ قانونًا.",
            "بيانات مشتركة (`auth user` ورسائل حالة) تمرر وسيط `Inertia` لكل صفحة.",
          ],
          en: [
            "A controller returns a page component and resource props; a Vue component renders and navigates client-side. Server validation and authorization as in Blade, with no separate API duplicating law.",
            "Shared data (auth user, flash messages) passes via Inertia middleware to every page.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// Controller\npublic function index(Request $request): Response\n{\n    return Inertia::render('Posts/Index', [\n        'posts' => PostResource::collection(\n            Post::published()->with('author')->latest()->paginate(10)\n        ),\n        'filters' => $request->only('q'),\n    ]);\n}\n\n// resources/js/Pages/Posts/Index.vue يستقبل props.posts,\n// renders list, router.get for search without full reload.",
          explanation: {
            ar: "مثال عملي: صفحة `Inertia` بمتحكم وخصائص",
            en: "Practical example: An Inertia page with controller and props",
          },
          expectedOutput:
            "SPA navigation with Laravel routing, auth, and validation",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خصائص `Inertia` عقد عرض لا نموذج خام",
            en: "Note: Inertia props are a presentation contract, not raw models",
          },
          body: {
            ar: "مرر موارد وبيانات مقصودة فقط؛ نموذج خام يسرب حقولًا ويربط واجهة بمخطط قاعدة.",
            en: "Pass resources and intended data only; a raw model leaks fields and binds UI to schema.",
          },
        },
      },
      {
        title: { ar: "حدود كل خيار بصدق", en: "Each option's limits honestly" },
        paragraphs: {
          ar: [
            "`Livewire` طلب خادمي لكل تفاعل دقيق يثقل شبكة بطيئة وحالة غنية، و`Inertia` مكدس `JavaScript` كامل كلفة فريق وبناء، ومنفصلة عقد وإصدار ومصادقة مضاعفة. لا خيار بلا ثمن.",
            "قرار يراجع عند تغير فريق أو عملاء أو غنى حالة، لا عقيدة أبدية.",
          ],
          en: [
            "Livewire's server request per fine interaction burdens slow networks and rich state; Inertia's full JavaScript stack costs team and build; separate doubles contract, versioning, and auth. No option is free.",
            "A decision revisited when team, clients, or state richness change—not eternal doctrine.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حزم بدء تجعل اختيارًا ملموسًا:\nlaravel new app --breeze        # خيارات Blade / Livewire / Inertia\nphp artisan breeze:install livewire\nphp artisan breeze:install react   # Inertia + React\nphp artisan breeze:install vue     # Inertia + Vue",
          explanation: {
            ar: "مثال عملي: حدود كل خيار بصدق",
            en: "Practical example: Each option's limits honestly",
          },
          expectedOutput:
            "One auth foundation, frontend flavor by team and product",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقفز لأثقل حل موضة",
            en: "Warning: do not jump to the heaviest fashionable solution",
          },
          body: {
            ar: "واجهة منفصلة لمدونة فريق `PHP` دين تشغيل يومي؛ أخف حل يكفي تفاعلًا حقيقيًا مقاسًا.",
            en: "A separate frontend for a PHP-team blog is daily operating debt; the lightest solution sufficing measured real interaction.",
          },
        },
      },
      {
        title: {
          ar: "قرار عملي: ثلاث شاشات وثلاثة اختيارات مختلفة",
          en: "A practical decision: three screens, three different choices",
        },
        paragraphs: {
          ar: [
            "بدل حفظ تعريفات، خذ ثلاث شاشات من منصة المحتوى نفسها وقرر لكل واحدة. صفحة مقال عامة يقرأها زوار ومحركات بحث: Blade خادمي بسيط، لأن المحتوى ثابت تقريبًا وسرعة أول عرض وSEO أهم من التفاعلية. لوحة تحكم الكاتب فيها بحث فوري وتصفية وترقيم يتغير بلا إعادة تحميل، وفريقك PHP فقط: Livewire، لأن كل تفاعل طلب خادمي صغير يعيد عرض المكون، وتبقى الصلاحيات والتحقق على الخادم كما تعلمتها. محرر مقالات غني بسحب وإفلات ومعاينة حية وحالة عميل معقدة، وعندك مطور Vue: Inertia، لأن حالة المتصفح هنا هي المنتج نفسه وتستحق مكدس JavaScript كاملًا.",
            "لاحظ أن الاختيارات الثلاثة تعيش في تطبيق Laravel واحد بلا تناقض؛ الخطر ليس التنوع بل اختيار أثقل أداة لأبسط شاشة. اسأل عن كل شاشة أربعة أسئلة: هل تحتاج SEO؟ هل حالتها في المتصفح معقدة فعلًا؟ ما مهارة الفريق الحالية؟ وكم تفاعلًا دقيقًا في الدقيقة سيتحمل الخادم؟ إجاباتك ترسم الاختيار بنفسها. وابدأ دائمًا بالأخف الذي يجتاز الحاجة، لأن الصعود لاحقًا من Blade إلى Livewire أسهل بكثير من النزول من تطبيق منفصل كامل اكتشفت أنك لم تحتجه.",
          ],
          en: [
            "Instead of memorizing definitions, take three screens from the same content platform and decide for each. A public article page read by visitors and search engines: simple server-side Blade, because content is nearly static and first-render speed plus SEO matter more than interactivity. The author's dashboard with live search, filtering, and pagination changing without reload, and your team is PHP-only: Livewire, because each interaction is a small server request re-rendering the component, and authorization and validation stay on the server as you learned. A rich article editor with drag-and-drop, live preview, and complex client state, and you have a Vue developer: Inertia, because browser state here is the product itself and deserves a full JavaScript stack.",
            "Notice the three choices live in one Laravel application without contradiction; the danger is not variety but choosing the heaviest tool for the simplest screen. Ask four questions of every screen: does it need SEO? Is its browser state truly complex? What is the team's current skill? And how many fine-grained interactions per minute will the server bear? Your answers draw the choice themselves. Always start with the lightest option that passes the need, because climbing later from Blade to Livewire is far easier than descending from a full separate application you discovered you never needed.",
          ],
        },
        code: {
          language: "php",
          snippet: "<?php\n// Same Laravel app, three screens, three tools:\n// 1) Public article  -> Blade (SEO, static)\nRoute::get('/posts/{post:slug}', [PostController::class, 'show']);\n// 2) Author dashboard -> Livewire component (PHP team, live filter)\nRoute::get('/dashboard', PostSearch::class)->middleware('auth');\n// 3) Rich editor -> Inertia + Vue (complex client state)\nRoute::get('/editor/{post}', fn (Post $post) =>\n    Inertia::render('Editor', ['post' => new PostResource($post)]))\n    ->middleware('auth');",
          explanation: {
            ar: "ثلاثة مسارات في تطبيق واحد: Blade للمحتوى العام، ومكون Livewire للوحة تفاعلية بفريق PHP، وInertia لمحرر غني الحالة، وكلها خلف نفس المصادقة والسياسات.",
            en: "Three routes in one app: Blade for public content, a Livewire component for an interactive PHP-team dashboard, and Inertia for a state-rich editor, all behind the same auth and policies.",
          },
          expectedOutput: "GET /posts/my-article -> server-rendered HTML, indexable\n/dashboard typing -> list filters live, no full reload\n/editor/5 -> Vue app shell with post props from Laravel",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أثقل واجهة لأبسط تفاعل",
          en: "Mistake: the heaviest frontend for the simplest interaction",
        },
        body: {
          ar: "دين تعلم وبناء وتشغيل يومي بلا حاجة مقاسة؛ ابدأ أخف واصعد بدليل.",
          en: "Daily learning, build, and operating debt without measured need; start lightest, climb on evidence.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: صلاحيات واجهة فقط في `Livewire`/`Inertia`",
          en: "Mistake: UI-only authorization in Livewire/Inertia",
        },
        body: {
          ar: "فعل مكون أو طلب صفحة يطلب مباشرة؛ فحص سياسة خادمي في كل فعل وعملية.",
          en: "A component action or page request is called directly; server policy checks in every action and operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خصائص خام تسرب نموذجًا كاملًا",
          en: "Mistake: raw props leaking a whole model",
        },
        body: {
          ar: "حقول داخلية تصل عميلًا وتربطه بمخطط؛ موارد وبيانات مقصودة فقط.",
          en: "Internal fields reach the client and bind it to schema; resources and intended data only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث `Livewire` مرقّم",
          en: "Exercise: paginated Livewire search",
        },
        prompt: {
          ar: "ابنِ مكون بحث مقالات فوريًا مؤجلًا مرقّمًا بتحميل مسبق وحالة فارغة عربية.",
          en: "Build an instant post-search component, debounced and paginated with eager loading and an Arabic empty state.",
        },
        requirements: {
          ar: [
            "بحث في `URL` قابل مشاركة بسمة `Url`.",
            "لا استعلام لكل ضغطة مفتاح.",
          ],
          en: [
            "Shareable search in URL via the Url attribute.",
            "No query per keystroke.",
          ],
        },
        hint: {
          ar: "سمة ترقيم `Livewire` تحفظ صفحة عند بحث جديد بإعادة تعيين.",
          en: "Livewire pagination trait resets page on new search.",
        },
        solution: {
          language: "php",
          code: "<?php\nfinal class PostSearch extends Component\n{\n    use WithPagination;\n    #[Url] public string $q = '';\n\n    public function updatedQ(): void\n    {\n        $this->resetPage();\n    }\n\n    public function render(): View\n    {\n        return view('livewire.post-search', [\n            'posts' => Post::published()->with('author')\n                ->search($this->q)->latest('published_at')->paginate(10),\n        ]);\n    }\n}",
          explanation: {
            ar: "بحث فوري مهذب أداء وتجربة.",
            en: "Instant search polite in performance and experience.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار واجهة موثّق",
          en: "Exercise: a documented frontend decision",
        },
        prompt: {
          ar: "اكتب قرار واجهة لمنتجك بمعايير فريق وتفاعل وعملاء و`SEO` وكلفة، وبديل مرفوض وسبب.",
          en: "Write a frontend decision for your product by team, interaction, clients, SEO, and cost criteria, with a rejected alternative and reason.",
        },
        requirements: {
          ar: ["معايير مقاسة لا موضة إطار.", "شرط مراجعة قرار عند تغير حاجة."],
          en: [
            "Measured criteria, not framework fashion.",
            "A decision-review condition when needs change.",
          ],
        },
        hint: {
          ar: "جدول معايير يختصر نقاش فريق ويوثق مفاضلة.",
          en: "A criteria table shortens team debate and documents trade-offs.",
        },
        solution: {
          language: "markdown",
          code: "Decision: Livewire for admin dashboard.\nTeam: PHP only. Interaction: search/filter/forms. Clients: web only.\nSEO: admin private, blog stays Blade. Cost: no JS stack.\nRejected: separate React SPA (duplicated auth/API, team cost).\nReview if: mobile client or rich offline state appears.",
          explanation: {
            ar: "قرار قابل دفاع ومراجعة لا انطباع.",
            en: "A defensible, reviewable decision, not an impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طيف واجهة: `Blade` ثم `Livewire` ثم `Inertia` ثم منفصلة، بأخف كافٍ.",
      "`Livewire` تفاعلية `PHP` خادمية بلا مكدس واجهة منفصل.",
      "`Inertia` تجربة `SPA` بمتحكمات `Laravel` بلا `API` مكررة.",
      "صلاحيات وخصائص مقصودة خادمية في كل خيار.",
      "قرار بمعايير فريق وتفاعل وعملاء و`SEO` وكلفة، يراجع عند تغير.",
    ],
    takeawaysEn: [
      "A frontend spectrum: Blade, Livewire, Inertia, separate—lightest sufficient.",
      "Livewire is server PHP interactivity without a separate frontend stack.",
      "Inertia is SPA experience with Laravel controllers, no duplicated API.",
      "Server authorization and intended props in every option.",
      "Decide by team, interaction, clients, SEO, and cost; revisit on change.",
    ],
    glossary: [
      {
        term: "Livewire",
        definition: {
          ar: "مكونات تفاعلية بـ`PHP` تحدّث خادميًا بلا إعادة تحميل كاملة.",
          en: "Interactive PHP components updating server-side without full reloads.",
        },
      },
      {
        term: "Inertia",
        definition: {
          ar: "بروتوكول يصل متحكمات `Laravel` بمكونات `Vue`/`React`.",
          en: "A protocol connecting Laravel controllers to Vue/React components.",
        },
      },
      {
        term: "SPA",
        definition: {
          ar: "تطبيق صفحة واحدة بتنقل وحالة عميل غنية.",
          en: "A single-page application with client navigation and rich state.",
        },
      },
      {
        term: "Props",
        definition: {
          ar: "بيانات مقصودة يمررها متحكم لمكون صفحة واجهة.",
          en: "Intended data a controller passes to a frontend page component.",
        },
      },
      {
        term: "Alpine.js",
        definition: {
          ar: "تفاعلات خفيفة داخل `Blade` بلا إطار واجهة كامل.",
          en: "Light interactions inside Blade without a full frontend framework.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: اختيار واجهة أمامية بمعايير مقاسة.\nfunction chooseFrontend(array $needs): string\n{\n    if ($needs['multiple_clients']) {\n        return 'Separate API (Sanctum)';\n    }\n    if ($needs['rich_client_state'] && $needs['js_team']) {\n        return 'Inertia + Vue/React';\n    }\n    if ($needs['instant_interactions'] && $needs['php_team']) {\n        return 'Livewire';\n    }\n    return 'Blade + Alpine';\n}\n\n$cases = [\n    'blog' => ['multiple_clients' => false, 'rich_client_state' => false,\n        'js_team' => false, 'instant_interactions' => false, 'php_team' => true],\n    'dashboard' => ['multiple_clients' => false, 'rich_client_state' => false,\n        'js_team' => false, 'instant_interactions' => true, 'php_team' => true],\n    'saas' => ['multiple_clients' => false, 'rich_client_state' => true,\n        'js_team' => true, 'instant_interactions' => true, 'php_team' => true],\n    'platform' => ['multiple_clients' => true, 'rich_client_state' => true,\n        'js_team' => true, 'instant_interactions' => true, 'php_team' => true],\n];\nforeach ($cases as $name => $needs) {\n    echo $name, ': ', chooseFrontend($needs), PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "مدونة فريق `PHP` بنماذج تقليدية ومحتوى عام. أخف واجهة كافية؟",
        questionEn:
          "A PHP-team blog with traditional forms and public content. The lightest sufficient frontend?",
        optionsAr: [
          "واجهة منفصلة كاملة",
          "`Inertia` حتمًا",
          "تطبيق موبايل أولًا",
          "`Blade` مع لمسات `Alpine`",
        ],
        optionsEn: [
          "Fully separate frontend",
          "Inertia necessarily",
          "Mobile app first",
          "Blade with Alpine touches",
        ],
        answer: 3,
        explanationAr: "أخف حل يكفي تفاعلًا و`SEO` وفريقًا.",
        explanationEn:
          "Lightest solution sufficing interaction, SEO, and team.",
      },
      {
        questionAr:
          "لوحة تحكم بحث وتصفية فورية وفريق `PHP` بلا خبرة واجهة. الخيار الأنسب؟",
        questionEn:
          "A dashboard with instant search/filter and a PHP team without frontend experience. The fittest option?",
        optionsAr: [
          "`Livewire` تفاعلية `PHP` خادمية",
          "منفصلة `React` فورًا",
          "`Blade` بإعادة تحميل كل ضغطة",
          "بلا بحث",
        ],
        optionsEn: [
          "Livewire server PHP interactivity",
          "Separate React immediately",
          "Blade reloading per keystroke",
          "No search",
        ],
        answer: 0,
        explanationAr: "تفاعلية بلا مكدس واجهة منفصل.",
        explanationEn: "Interactivity without a separate frontend stack.",
      },
      {
        questionAr:
          "تطبيق غني حالة وفريق `React` ومنطق خادم `Laravel` واحد بلا عملاء خارجيين. الخيار؟",
        questionEn:
          "A rich-state app, React team, one Laravel server logic, no external clients. The option?",
        optionsAr: [
          "نسخ قانون صلاحيات في `API` منفصلة بلا حاجة",
          "`Inertia` بمتحكمات وخصائص",
          "`Blade` فقط قسرًا",
          "بلا واجهة",
        ],
        optionsEn: [
          "Duplicate permission law in a separate API needlessly",
          "Inertia with controllers and props",
          "Blade only by force",
          "No frontend",
        ],
        answer: 1,
        explanationAr: "تجربة `SPA` بلا `API` مكررة.",
        explanationEn: "SPA experience without a duplicated API.",
      },
      {
        questionAr:
          "زر حذف مخفي في مكون `Livewire` لكن فعله يقبل طلبًا مباشرًا من غير مالك. الخلل؟",
        questionEn:
          "A delete button hidden in a Livewire component but its action accepts a direct request from a non-owner. The flaw?",
        optionsAr: [
          "بحث غير مؤجل",
          "خصائص كثيرة",
          "صلاحية واجهة فقط؛ فحص سياسة خادمي في الفعل",
          "كاش قائمة",
        ],
        optionsEn: [
          "Undebounced search",
          "Too many props",
          "UI-only authorization; server policy check in the action",
          "List cache",
        ],
        answer: 2,
        explanationAr: "كل فعل مكون عملية خادمية تخوّل.",
        explanationEn:
          "Every component action is a server operation to authorize.",
      },
    ],
  },
  {
    slug: "laravel-container-architecture-providers",
    titleAr: "حاوية الخدمات والمعمارية: حقن ومزوّدون وواجهات وخدمات مجال",
    titleEn:
      "Service container and architecture: injection, providers, interfaces, and domain services",
    summaryAr:
      "حاوية خدمات `Laravel` قلب حقن تبعيات يبني كائنات ويربط واجهات بتنفيذات، ومزوّدون (`Providers`) يسجلون ويقلعون خدمات تطبيق، وواجهات (`Facades`) وصول ساكن مريح فوق حاوية. معمارية نظيفة بلا إفراط: متحكم رشيق، وخدمات مجال، ونماذج وعلاقات، ومستودعات عند حاجة حقيقية فقط. نبني هنا خدمة نشر مقال محقونة بواجهة إشعار قابلة استبدال واختبار، وربط مزوّد، وحدود طبقات تحفظ مشروعًا ينمو.",
    summaryEn:
      "Laravel's service container is a dependency-injection heart building objects and binding interfaces to implementations; providers register and boot application services; facades are convenient static access over the container. Clean architecture without excess: slim controllers, domain services, models and relations, repositories only on real need. Here we build a post-publishing service injected with a replaceable, testable notification interface, provider binding, and layer boundaries keeping a growing project sound.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/container",
    prerequisitesAr: [
      "حقن تبعيات وواجهات من كورس `PHP` ومتحكمات رشيقة.",
      "خدمات منطق أعمال خارج متحكم من درس توجيه.",
      "اختبار وحدات ووهميات من درس اختبار.",
    ],
    prerequisitesEn: [
      "Dependency injection and interfaces from the PHP course and slim controllers.",
      "Business-logic services outside controllers from the routing lesson.",
      "Unit tests and fakes from the testing lesson.",
    ],
    objectivesAr: [
      "حقن منشئ وفعل وفهم بناء حاوية تلقائي.",
      "ربط واجهة بتنفيذ في مزوّد وتبديله ببيئة واختبار.",
      "مزوّدون تسجيل وإقلاع واكتشاف أحداث وسياسات.",
      "واجهات `Facades` حدود راحة واختبار واعٍ.",
      "طبقات معمارية بلا إفراط: خدمة ومستودع عند حاجة فقط.",
    ],
    objectivesEn: [
      "Constructor and method injection and automatic container building.",
      "Bind an interface to an implementation in a provider; swap by environment and test.",
      "Providers for registration, boot, and event/policy discovery.",
      "Facades: convenience and testing boundaries, consciously.",
      "Architecture layers without excess: services, repositories only on need.",
    ],
    explanationAr: [
      "حاوية الخدمات تبني ما تطلبه توقيعاتك: متحكم يطلب خدمة نشر، وخدمة تطلب واجهة إشعار، فتبني الحاوية سلسلة كاملة بحقن منشئ. ربط واجهة بتنفيذ في مزوّد (`bind`/`singleton`) يجعل تبديل بريد حقيقي بوهمي اختبار أو مزوّد دفع بآخر تغيير سطر إعداد لا شيفرة منتشرة. حقن صريح بتوقيع أصدق من جلب ساكن خفي؛ تبعية معلنة تُقرأ وتُختبر.",
      "المزوّد (`Service Provider`) مكان تسجيل وإقلاع: `register` يربط حاوية فقط، و`boot` يستخدم خدمات مسجلة لأحداث وسياسات وعرض مشترك. مزوّد تطبيق واحد بسيط بداية، ومزوّد مجال عند نمو مسؤولية واضحة. تسجيل منطق أعمال في مزوّد أو استعلامات في `boot` لكل طلب أخطاء تبطئ وتخفي.",
      "الواجهات (`Facades`) ك`Cache::` و`DB::` وصول ساكن مريح لوكلاء حاوية، قابلة وهمية اختبار (`Cache::fake`)، لكن إفراطها في منطق مجال يخفي تبعيات عن توقيعات. قاعدة عملية: واجهات إطار في حدود تطبيق ومتحكمات مقبولة، وخدمات مجال بحقن صريح واجهاتها الخاصة. سحر مفهوم محدود أفضل من نقاء متعب أو فوضى خفية.",
      "معمارية `Laravel` نظيفة بلا كاتدرائية: متحكم ينسق، وطلب نموذج يتحقق ويخوّل، وخدمة مجال تنفذ عملية متعددة خطوات بمعاملة وحدث، ونموذج يمثل بيانات وعلاقات وقواعد قريبة. مستودع (`Repository`) فوق `Eloquent` لا يضاف افتراضيًا؛ يبرر عند تبديل مصدر بيانات حقيقي أو استعلامات معقدة متكررة تعزل. طبقة بلا ألم مقاس تعقيد سابق لأوانه.",
    ],
    explanationEn: [
      "The service container builds what your signatures ask: a controller asks a publishing service, the service asks a notification interface, and the container builds the whole chain by constructor injection. Binding an interface to an implementation in a provider (bind/singleton) makes swapping real mail for a test fake or one payment provider for another a one-line config change, not scattered code. Explicit signature injection is more honest than hidden static fetching; a declared dependency is read and tested.",
      "A service provider is the register-and-boot place: register only binds the container, boot uses registered services for events, policies, and shared view data. One simple app provider to start, a domain provider when a clear responsibility grows. Registering business logic in a provider or queries in boot per request are mistakes that slow and hide.",
      "Facades like Cache:: and DB:: are convenient static access to container proxies, fakeable in tests (Cache::fake), but excess in domain logic hides dependencies from signatures. Practical rule: framework facades at application boundaries and controllers are acceptable; domain services use explicit injection of their own interfaces. Understood, bounded magic beats tiring purity or hidden chaos.",
      "Clean Laravel architecture without a cathedral: a controller coordinates, a form request validates and authorizes, a domain service executes a multi-step operation with transaction and event, and a model represents data, relations, and nearby rules. A repository over Eloquent is not added by default; it is justified by a real data-source swap or complex repeated queries to isolate. A layer without measured pain is premature complexity.",
    ],
    sections: [
      {
        title: {
          ar: "خدمة نشر بواجهة إشعار محقونة",
          en: "A publishing service with injected notification interface",
        },
        paragraphs: {
          ar: [
            "خدمة تنفذ عملية نشر كاملة بمعاملة وحدث، وتطلب واجهة إشعار بتوقيعها فتستبدل في اختبار بوهمية بلا إطار بريد.",
            "متحكم ينسق فقط: طلب متحقق، خدمة، إعادة توجيه. قانون عملية في خدمة مختبرة وحدة وميزة.",
          ],
          en: [
            "A service executes complete publishing with transaction and event, asking a notification interface in its signature, replaceable in tests by a fake without mail framework.",
            "The controller only coordinates: validated request, service, redirect. Operation law lives in a service tested by unit and feature.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Services;\n\nuse App\\Contracts\\Notifier;\nuse App\\Events\\PostPublished;\nuse App\\Models\\Post;\nuse App\\Models\\User;\nuse Illuminate\\Support\\Facades\\DB;\n\nfinal class PublishPost\n{\n    public function __construct(private Notifier $notifier) {}\n\n    public function handle(User $author, array $data, array $tagIds): Post\n    {\n        $post = DB::transaction(function () use ($author, $data, $tagIds) {\n            $post = $author->posts()->create($data);\n            $post->tags()->sync($tagIds);\n            return $post;\n        });\n\n        event(new PostPublished($post));\n        $this->notifier->postPublished($post);\n        return $post;\n    }\n}",
          explanation: {
            ar: "مثال عملي: خدمة نشر بواجهة إشعار محقونة",
            en: "Practical example: A publishing service with injected notification interface",
          },
          expectedOutput:
            "Publishing logic testable with a fake notifier, no mail sent",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا المنطق معماريًا؟",
            en: "Decision: where does this logic live architecturally?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تنسيق طلب واستجابة وإعادة توجيه",
                "متحكم رشيق",
                "حد تطبيق لا منطق مجال",
              ],
              cellsEn: [
                "Request/response coordination and redirect",
                "Slim controller",
                "Application boundary, not domain logic",
              ],
            },
            {
              cellsAr: [
                "نشر مقال بمعاملة ووسوم وحدث وإشعار",
                "خدمة مجال محقونة",
                "عملية متعددة خطوات قابلة اختبار",
              ],
              cellsEn: [
                "Publishing with transaction, tags, event, notification",
                "Injected domain service",
                "Multi-step testable operation",
              ],
            },
            {
              cellsAr: [
                "ربط واجهة دفع بتنفيذ مزوّد",
                "مزوّد خدمة `register`",
                "تبديل إعداد لا شيفرة منتشرة",
              ],
              cellsEn: [
                "Binding a payment interface to a provider implementation",
                "Service provider register",
                "Config swap, not scattered code",
              ],
            },
            {
              cellsAr: [
                "استعلام قائمة بسيط مرة واحدة",
                "نموذج `Eloquent` مباشرة",
                "مستودع افتراضي تعقيد بلا ألم",
              ],
              cellsEn: [
                "A simple one-off list query",
                "Eloquent model directly",
                "Default repository is complexity without pain",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: واجهة عند حدود خارجية أولًا",
            en: "Tip: interfaces at external boundaries first",
          },
          body: {
            ar: "دفع وبريد وتخزين وبحث حدود تستبدل وتوهم؛ كلاس داخلي بسيط لا يحتاج واجهة احتياطًا.",
            en: "Payment, mail, storage, and search are boundaries to swap and fake; a simple internal class needs no just-in-case interface.",
          },
        },
      },
      {
        title: {
          ar: "ربط مزوّد وتبديل بيئة",
          en: "Provider binding and environment swap",
        },
        paragraphs: {
          ar: [
            "مزوّد يربط واجهة إشعار بتنفيذ بريد إنتاجًا وسجل تطويرًا، واختبار يربط وهمية. شيفرة خدمة لا تعرف تنفيذًا بعينه.",
            "`singleton` لخدمة حالة مشتركة آمنة، و`bind` لنسخة جديدة كل طلب حاوية؛ اختيار واعٍ لا افتراضي أعمى.",
          ],
          en: [
            "A provider binds the notification interface to mail in production and log in development; tests bind a fake. Service code knows no specific implementation.",
            "singleton for a safely shared-state service, bind for a fresh instance per container resolution—a conscious choice, not blind default.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// AppServiceProvider::register()\nuse App\\Contracts\\Notifier;\nuse App\\Services\\LogNotifier;\nuse App\\Services\\MailNotifier;\n\npublic function register(): void\n{\n    $this->app->bind(Notifier::class, fn () =>\n        app()->isProduction() ? new MailNotifier : new LogNotifier);\n}\n\n// In tests: $this->app->instance(Notifier::class, new FakeNotifier);",
          explanation: {
            ar: "مثال عملي: ربط مزوّد وتبديل بيئة",
            en: "Practical example: Provider binding and environment swap",
          },
          expectedOutput:
            "Same service, swapped notifier by environment and test",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `singleton` بحالة طلب يتسرب",
            en: "Warning: a singleton with request state leaks",
          },
          body: {
            ar: "خدمة مفردة تحمل بيانات مستخدم تتسرب بين طلبات خاصة مع `Octane`؛ مفرد بلا حالة طلب فقط.",
            en: "A singleton carrying user data leaks between requests, especially with Octane; singletons only without request state.",
          },
        },
      },
      {
        title: {
          ar: "حدود واجهات وطبقات بلا إفراط",
          en: "Facade and layer boundaries without excess",
        },
        paragraphs: {
          ar: [
            "واجهات إطار في متحكم وحدود مقبولة وموهومة اختبارًا، وخدمة مجال بحقن صريح. مستودع يضاف عند ألم مقاس لا طقس معماري.",
            "مراجعة معمارية تسأل: تبعية معلنة؟ طبقة تبرر ألمًا؟ عملية مختبرة بلا إطار كامل؟",
          ],
          en: [
            "Framework facades in controllers and boundaries are acceptable and fakeable; domain services use explicit injection. A repository is added on measured pain, not architectural ritual.",
            "Architecture review asks: declared dependency? Layer justified by pain? Operation testable without full framework?",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// حد متحكم: واجهات مقبولة، تنسيق فقط\npublic function store(StorePostRequest $request, PublishPost $publish): RedirectResponse\n{\n    $post = $publish->handle(\n        $request->user(),\n        $request->safe()->except('tag_ids'),\n        $request->validated('tag_ids', []),\n    );\n    return redirect()->route('posts.show', $post)\n        ->with('status', 'تم نشر المقال بنجاح.');\n}",
          explanation: {
            ar: "مثال عملي: حدود واجهات وطبقات بلا إفراط",
            en: "Practical example: Facade and layer boundaries without excess",
          },
          expectedOutput:
            "Slim controller, injected service, explicit dependencies",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حاوية تبني ما لا يحتاج ربطًا",
            en: "Note: the container builds what needs no binding",
          },
          body: {
            ar: "كلاس ملموس بتبعيات ملموسة يبنى تلقائيًا؛ ربط صريح لواجهات وتهيئة خاصة فقط.",
            en: "A concrete class with concrete dependencies builds automatically; explicit binding only for interfaces and special construction.",
          },
        },
      },
      {
        title: {
          ar: "تتبّع الحاوية وهي تبني خدمة النشر أمامك",
          en: "Watch the container build the publishing service in front of you",
        },
        paragraphs: {
          ar: [
            "الحاوية تبدو سحرًا حتى تتبّعها. عندما يصل طلب نشر، ينظر Laravel في توقيع دالة المتحكم فيجد أنها تطلب StorePostRequest وخدمة PublishPost. يبني الطلب ويتحقق منه، ثم يبني الخدمة: ينظر في منشئها فيجدها تطلب واجهة Notifier، وهي واجهة لا تُبنى مباشرة، فيرجع لربط المزوّد الذي يقول: في الإنتاج MailNotifier وفي التطوير LogNotifier، فيبني المناسب ويحقنه في الخدمة، ثم يحقن الخدمة في المتحكم. كل هذا من توقيعات معلنة فقط، بلا سطر بناء يدوي واحد منك. لهذا يقال إن التبعية المعلنة في التوقيع عقد تقرؤه الحاوية وتقرؤه أنت ويقرؤه الاختبار.",
            "والآن قيمة الواجهة عمليًا: في الاختبار تربط Notifier بوهمية تسجّل الرسائل بدل إرسالها، فتختبر عملية النشر كاملة بلا بريد حقيقي وبلا تعديل سطر في الخدمة. ولو غيّرت مزوّد البريد غدًا عدّلت الربط في المزوّد فقط. القاعدة التي تحميك من الإفراط: أنشئ واجهة عندما يوجد تنفيذان حقيقيان أو حاجة اختبار حقيقية، لا لكل كلاس احتياطًا؛ واجهة بتنفيذ واحد أبدي طبقة بلا فائدة. وبالمثل المستودع فوق Eloquent لا يُضاف حتى يؤلمك تكرار استعلامات معقدة فعلًا. المعمارية الجيدة هي أقل طبقات تحل ألمًا مقاسًا.",
          ],
          en: [
            "The container looks like magic until you trace it. When a publish request arrives, Laravel reads the controller method signature and finds it asks for StorePostRequest and the PublishPost service. It builds and validates the request, then builds the service: reading its constructor it finds a Notifier interface, which cannot be built directly, so it consults the provider binding saying MailNotifier in production and LogNotifier in development, builds the right one and injects it into the service, then injects the service into the controller. All of this from declared signatures alone, without one manual construction line from you. That is why a dependency declared in a signature is a contract read by the container, by you, and by the test.",
            "Now the interface's practical value: in tests you bind Notifier to a fake that records messages instead of sending, so you test the whole publishing operation with no real mail and no change to the service. If you switch mail providers tomorrow, you edit only the provider binding. The rule protecting you from excess: create an interface when two real implementations exist or a real testing need exists, not for every class just in case; an interface with one eternal implementation is a useless layer. Likewise a repository over Eloquent is not added until repeated complex queries actually hurt. Good architecture is the fewest layers solving measured pain.",
          ],
        },
        code: {
          language: "php",
          snippet: "<?php\n// Controller signature is the contract the container reads:\npublic function store(StorePostRequest $request, PublishPost $publish)\n{\n    $post = $publish->handle($request->user(), $request->validated());\n    return redirect()->route('posts.show', $post);\n}\n// Service declares its own dependency:\nfinal class PublishPost {\n    public function __construct(private Notifier $notifier) {}\n}\n// Test swaps the implementation, service untouched:\n$this->app->instance(Notifier::class, new FakeNotifier);",
          explanation: {
            ar: "الحاوية تقرأ التوقيعات وتبني السلسلة كاملة، والواجهة تتيح تبديل التنفيذ في الاختبار والتطوير والإنتاج دون لمس خدمة النشر.",
            en: "The container reads signatures and builds the whole chain, and the interface lets implementations swap across test, development, and production without touching the publishing service.",
          },
          expectedOutput: "production publish -> MailNotifier sends real mail\nlocal publish -> LogNotifier writes to log only\ntest publish -> FakeNotifier records, assertion passes, no mail",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات كاتدرائية بلا ألم مقاس",
          en: "Mistake: cathedral layers without measured pain",
        },
        body: {
          ar: "مستودع وواجهة لكل كلاس يعقدان تتبعًا واختبارًا؛ طبقة تبررها حاجة تبديل أو تعقيد حقيقي.",
          en: "A repository and interface per class complicate tracing and testing; a layer is justified by swap need or real complexity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبعيات خفية بواجهات ساكنة في مجال",
          en: "Mistake: hidden dependencies via static facades in domain",
        },
        body: {
          ar: "توقيع لا يعلن ما تحتاجه خدمة فيصعب اختبار واستبدال؛ حقن صريح لحدود مجال.",
          en: "A signature not declaring what a service needs makes testing and swapping hard; explicit injection for domain boundaries.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفرد بحالة مستخدم يتسرب طلبات",
          en: "Mistake: a singleton with user state leaking across requests",
        },
        body: {
          ar: "بيانات مستخدم تظهر لغيره خاصة مع عمليات طويلة؛ مفرد بلا حالة طلب أبدًا.",
          en: "User data appears to others, especially with long-lived processes; singletons never hold request state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: واجهة دفع قابلة تبديل",
          en: "Exercise: a swappable payment interface",
        },
        prompt: {
          ar: "عرّف واجهة بوابة دفع وتنفيذين وهمي وحقيقي هيكلي، واربطها بمزوّد حسب بيئة.",
          en: "Define a payment gateway interface with fake and structural real implementations; bind it in a provider by environment.",
        },
        requirements: {
          ar: [
            "خدمة طلب تطلب واجهة بتوقيعها فقط.",
            "اختبار بوهمية بلا شبكة دفع.",
          ],
          en: [
            "An order service asking only the interface in its signature.",
            "A test with the fake, no payment network.",
          ],
        },
        hint: {
          ar: "حد خارجي كلاسيكي يبرر واجهة وربطًا صريحًا.",
          en: "A classic external boundary justifying an interface and explicit binding.",
        },
        solution: {
          language: "php",
          code: "<?php\ninterface PaymentGateway\n{\n    public function charge(int $amountCents, string $token): string; // معرّف خصم\n}\n\nfinal class FakeGateway implements PaymentGateway\n{\n    public array $charges = [];\n    public function charge(int $amountCents, string $token): string\n    {\n        $this->charges[] = [$amountCents, $token];\n        return 'fake_'.count($this->charges);\n    }\n}",
          explanation: {
            ar: "دفع قابل اختبار وتبديل مزوّد بلا لمس مجال.",
            en: "Payment testable and provider-swappable without touching domain.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استخراج خدمة من متحكم سمين",
          en: "Exercise: extracting a service from a fat controller",
        },
        prompt: {
          ar: "انقل عملية نشر متعددة خطوات من متحكم لخدمة محقونة، وأبقِ متحكمًا منسقًا واختبارات خضراء.",
          en: "Move a multi-step publishing operation from a controller to an injected service, keeping the controller coordinating and tests green.",
        },
        requirements: {
          ar: [
            "سلوك خارجي ثابت تثبته اختبارات قبل وبعد.",
            "تبعيات خدمة معلنة بتوقيع منشئ.",
          ],
          en: [
            "External behavior fixed, proven by tests before and after.",
            "Service dependencies declared in constructor signature.",
          ],
        },
        hint: {
          ar: "اختبار ميزة قبل استخراج شبكة أمان إعادة هيكلة.",
          en: "A feature test before extraction is the refactoring safety net.",
        },
        solution: {
          language: "php",
          code: "<?php\n// قبل: store() 80 سطرًا بمعاملة ووسوم وحدث وبريد.\n// بعد: متحكم يفوّض لخدمة PublishPost (انظر درس),\n// feature tests unchanged and green — behavior preserved.",
          explanation: {
            ar: "إعادة هيكلة آمنة بلا تغير سلوك مستخدم.",
            en: "Safe refactoring with no user behavior change.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حاوية تبني سلسلة حقن من توقيعات معلنة.",
      "واجهة عند حدود خارجية تربط بمزوّد وتستبدل بيئة واختبارًا.",
      "مزوّد يسجل ويربط، ويقلع أحداثًا وسياسات بلا منطق أعمال.",
      "واجهات إطار بحدود، وحقن صريح في مجال.",
      "طبقة تبررها ألم مقاس؛ مستودع افتراضي تعقيد سابق لأوانه.",
    ],
    takeawaysEn: [
      "The container builds an injection chain from declared signatures.",
      "An interface at external boundaries binds in a provider and swaps by environment and test.",
      "A provider registers and binds, boots events and policies without business logic.",
      "Framework facades at boundaries, explicit injection in domain.",
      "A layer is justified by measured pain; a default repository is premature complexity.",
    ],
    glossary: [
      {
        term: "Service Container",
        definition: {
          ar: "حاوية حقن تبني كائنات وتربط واجهات بتنفيذات.",
          en: "A DI container building objects and binding interfaces to implementations.",
        },
      },
      {
        term: "Service Provider",
        definition: {
          ar: "كلاس تسجيل روابط حاوية وإقلاع خدمات تطبيق.",
          en: "A class registering container bindings and booting app services.",
        },
      },
      {
        term: "Facade",
        definition: {
          ar: "وصول ساكن مريح لوكيل حاوية قابل وهمية اختبار.",
          en: "Convenient static access to a container proxy, fakeable in tests.",
        },
      },
      {
        term: "Domain Service",
        definition: {
          ar: "خدمة تنفذ عملية مجال متعددة خطوات بتبعيات معلنة.",
          en: "A service executing a multi-step domain operation with declared dependencies.",
        },
      },
      {
        term: "Singleton Binding",
        definition: {
          ar: "ربط نسخة واحدة مشتركة، بلا حالة طلب أبدًا.",
          en: "Binding one shared instance, never with request state.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: حاوية DI تربط واجهة بتنفيذ.\ninterface Notifier\n{\n    public function send(string $message): void;\n}\nfinal class LogNotifier implements Notifier\n{\n    public function send(string $message): void\n    {\n        echo \"[log] {$message}\\n\";\n    }\n}\nfinal class PublishPost\n{\n    public function __construct(private Notifier $notifier) {}\n    public function handle(string $title): void\n    {\n        echo \"published: {$title}\\n\";\n        $this->notifier->send(\"Post published: {$title}\");\n    }\n}\n\n$bindings = [Notifier::class => fn(): Notifier => new LogNotifier()];\n$make = function (string $class) use ($bindings): object {\n    if (isset($bindings[$class])) {\n        return $bindings[$class]();\n    }\n    $ref = new ReflectionClass($class);\n    $args = array_map(\n        fn(ReflectionParameter $p): object => $GLOBALS['make']($p->getType()->getName()),\n        $ref->getConstructor()?->getParameters() ?? []\n    );\n    return $ref->newInstanceArgs($args);\n};\n$GLOBALS['make'] = $make;\n\n$make(PublishPost::class)->handle('Hello Laravel');",
    quiz: [
      {
        questionAr:
          "خدمة مجال تستدعي بريدًا ودفعًا ساكنًا خفيًا ويصعب اختبارها. الإصلاح المعماري؟",
        questionEn:
          "A domain service calls mail and payment statically hidden and is hard to test. The architectural fix?",
        optionsAr: [
          "واجهات حدود خارجية محقونة بتوقيع وربط مزوّد",
          "مزيد واجهات ساكنة",
          "نقل منطق لقالب",
          "حذف اختبارات",
        ],
        optionsEn: [
          "External-boundary interfaces injected by signature, bound in a provider",
          "More static facades",
          "Move logic to template",
          "Delete tests",
        ],
        answer: 0,
        explanationAr: "تبعية معلنة قابلة وهمية وتبديل.",
        explanationEn: "Declared dependencies are fakeable and swappable.",
      },
      {
        questionAr:
          "مستودع وواجهة لكل نموذج في مدونة بسيطة بلا تبديل مصدر بيانات. الحكم؟",
        questionEn:
          "A repository and interface per model in a simple blog with no data-source swap. The verdict?",
        optionsAr: [
          "نقاء إلزامي دائمًا",
          "تعقيد سابق لأوانه بلا ألم مقاس",
          "أسرع أداء حتمًا",
          "يلغي اختبارًا",
        ],
        optionsEn: [
          "Mandatory purity always",
          "Premature complexity without measured pain",
          "Necessarily faster",
          "Removes testing need",
        ],
        answer: 1,
        explanationAr: "طبقة تبررها حاجة حقيقية لا طقس.",
        explanationEn: "A layer is justified by real need, not ritual.",
      },
      {
        questionAr:
          "خدمة مفردة تحمل مستخدمًا حاليًا وتسربت بيانات بين طلبات مع عملية طويلة. الخلل؟",
        questionEn:
          "A singleton service holds the current user and data leaked between requests under a long-lived process. The flaw?",
        optionsAr: [
          "حاوية بطيئة",
          "واجهة ناقصة",
          "مفرد بحالة طلب؛ مفرد بلا حالة أو ربط لكل طلب",
          "مزوّد زائد",
        ],
        optionsEn: [
          "Slow container",
          "Missing interface",
          "Singleton with request state; stateless singleton or per-request binding",
          "Extra provider",
        ],
        answer: 2,
        explanationAr: "حالة طلب لا تعيش في مشترك طويل عمر.",
        explanationEn:
          "Request state never lives in a long-lived shared instance.",
      },
      {
        questionAr: "تبديل مزوّد دفع يتطلب تعديل عشرين ملفًا. غياب أي نمط؟",
        questionEn:
          "Swapping a payment provider requires editing twenty files. Which pattern is absent?",
        optionsAr: [
          "كاش وسوم",
          "ترقيم صفحات",
          "قوالب مكونات",
          "واجهة حد خارجي مربوطة بمزوّد واحد",
        ],
        optionsEn: [
          "Cache tags",
          "Pagination",
          "Component templates",
          "An external-boundary interface bound in one provider",
        ],
        answer: 3,
        explanationAr: "ربط واحد يبدل تنفيذًا بلا انتشار شيفرة.",
        explanationEn: "One binding swaps implementation without code scatter.",
      },
    ],
  },
  {
    slug: "laravel-performance-octane",
    titleAr:
      "الأداء و`Octane`: قياس و`N+1` وفهارس وكاش وعمال طوابير وعمليات طويلة",
    titleEn:
      "Performance and Octane: measurement, N+1, indexes, caching, queue workers, and long-lived processes",
    summaryAr:
      "أداء `Laravel` يبدأ قياسًا لا تخمينًا: عدد استعلامات وزمن صفحة وذاكرة، ثم إصلاح `N+1` وفهارس وترقيم وكاش وطوابير قبل أي قفزة معمارية. `Octane` يشغّل التطبيق عمليات طويلة (`Swoole`/`RoadRunner`/`FrankenPHP`) فيلغي إعادة إقلاع إطار كل طلب بثمن انضباط حالة صارم. نبني هنا خطة أداء منصة: قياس أساس، وإصلاحات مرتبة أثرًا، وضبط عمال وكاش إنتاج، وقرار `Octane` بوعي مخاطر تسرب حالة.",
    summaryEn:
      "Laravel performance starts with measurement, not guessing: query count, page time, and memory, then fixing N+1, indexes, pagination, caching, and queues before any architectural leap. Octane runs the app in long-lived processes (Swoole/RoadRunner/FrankenPHP), eliminating framework reboot per request at the price of strict state discipline. Here we build a platform performance plan: baseline measurement, impact-ordered fixes, production worker and cache tuning, and an Octane decision aware of state-leak risks.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/octane",
    prerequisitesAr: [
      "تحميل مسبق وكاش وطوابير من وحدات سابقة.",
      "نموذج طلب `PHP-FPM` قصير و`OPcache` من كورس `PHP`.",
      "قياس قبل تحسين مبدأ عام.",
    ],
    prerequisitesEn: [
      "Eager loading, cache, and queues from previous units.",
      "PHP-FPM short request model and OPcache from the PHP course.",
      "Measure-before-optimizing as a general principle.",
    ],
    objectivesAr: [
      "قياس أساس أداء: استعلامات وزمن وذاكرة بأدوات تطوير وإنتاج.",
      "إصلاح مرتب أثرًا: `N+1` وفهارس وترقيم وكاش وطوابير.",
      "ضبط إنتاج: `OPcache` وكاش إعداد ومسارات وعمال `FPM`/طوابير.",
      "قرار `Octane` وفهم عملية طويلة ومخاطر تسرب حالة.",
      "اختبار حمل بسيط وتحقق تحسن مقاس لا انطباع.",
    ],
    objectivesEn: [
      "Measure a performance baseline: queries, time, and memory with dev and production tools.",
      "Impact-ordered fixes: N+1, indexes, pagination, caching, queues.",
      "Production tuning: OPcache, config/route cache, FPM/queue workers.",
      "Decide on Octane, understanding long-lived processes and state-leak risks.",
      "Simple load testing and verifying measured improvement, not impression.",
    ],
    explanationAr: [
      "أداء بلا قياس أساس خرافة: سجل زمن صفحة وعدد استعلامات وذاكرة لسيناريوهات حقيقية بأدوات ك`Telescope` وشريط تصحيح وسجلات استعلام بطيء، ثم أصلح أكبر ألم مقاس وأعد قياسًا. ترتيب أثر معتاد: `N+1` وفهرس مفقود وترقيم غائب يهزمون أي ضبط خادم، وكاش وطابور يفصلان قراءة وبطيئًا، وأخيرًا معمارية عملية طويلة. تحسين بلا إعادة قياس ادعاء.",
      "إنتاج `Laravel` مضبوط أساسيات: `OPcache` مفعل، وكاش إعداد ومسارات وأحداث وعرض (`config:cache`/`route:cache`/`view:cache`) عند نشر، وبيئة إنتاج بلا تصحيح، وعمال `PHP-FPM` بعدد يناسب ذاكرة وحركة، وعمال طوابير بمشرف وأولويات. كاش إعداد يعني تغيير `.env` لا يظهر حتى إعادة بناء كاش — حادث نشر كلاسيكي يعرفه فريقك بتوثيق.",
      "`Octane` يبقي تطبيقك مقلعًا في عمليات طويلة عبر `Swoole` أو `RoadRunner` أو `FrankenPHP`، فيلغي كلفة إقلاع إطار واتصالات كل طلب ويرفع إنتاجية طلبات بدرجة كبيرة أحيانًا. الثمن انضباط حالة: مفرد بحالة مستخدم أو متغير ساكن أو اتصال عالق يتسرب بين طلبات، وذاكرة تنمو ببطء، وإعادة تشغيل عمال عند نشر وحدود طلبات. كود نظيف بلا حالة طلب مشتركة شرط لا رفاهية.",
      "قرار `Octane` بعد أساسيات مقاسة: إن كان إقلاع إطار عنق زجاجة مثبتًا وحركة عالية وفريق يضبط حالة ويراقب ذاكرة، فهو قفزة مشروعة؛ إن كان بطؤك `N+1` وفهارس وطوابير غائبة، ف`Octane` يسرّع تطبيقًا مريضًا قليلًا ويضيف مخاطر. اختبار حمل بسيط قبل وبعد على بيئة شبيهة إنتاج يثبت مكسبًا ويكشف تسربًا مبكرًا.",
    ],
    explanationEn: [
      "Performance without a baseline is myth: record page time, query count, and memory for real scenarios with tools like Telescope, a debug bar, and slow-query logs, then fix the largest measured pain and re-measure. Usual impact order: N+1, a missing index, and absent pagination beat any server tuning; cache and queues separate reads and slow work; finally long-lived process architecture. Optimization without re-measurement is a claim.",
      "Tuned Laravel production basics: OPcache enabled, config/route/event/view caches at deploy, production environment without debug, PHP-FPM workers sized to memory and traffic, and supervised priority queue workers. Config cache means .env changes do not appear until cache rebuild—a classic deploy incident your team knows by documentation.",
      "Octane keeps your app booted in long-lived processes via Swoole, RoadRunner, or FrankenPHP, eliminating framework boot and connection cost per request and sometimes raising request throughput greatly. The price is state discipline: a singleton with user state, a static variable, or a stuck connection leaks between requests, memory grows slowly, and workers restart on deploy and request limits. Clean code without shared request state is a condition, not a luxury.",
      "The Octane decision comes after measured basics: if framework boot is a proven bottleneck, traffic is high, and the team disciplines state and monitors memory, it is a legitimate leap; if your slowness is N+1, indexes, and absent queues, Octane slightly speeds a sick app and adds risks. Simple load testing before and after on a production-like environment proves gain and exposes leaks early.",
    ],
    sections: [
      {
        title: {
          ar: "قياس أساس وإصلاح `N+1` وفهرس",
          en: "Baseline measurement and N+1/index fixes",
        },
        paragraphs: {
          ar: [
            "سجل قبل: زمن واستعلامات قائمة وبحث. أصلح تحميلًا مسبقًا وفهرس عمود بحث وحالة، وأعد قياسًا بنفس بيانات وسيناريو.",
            "خطة استعلام قاعدة (`EXPLAIN`) تثبت استعمال فهرس لا أملًا.",
          ],
          en: [
            "Record before: list and search time and queries. Fix eager loading and an index on search/status columns, re-measure with same data and scenario.",
            "A database query plan (EXPLAIN) proves index use, not hope.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "php artisan route:cache && php artisan config:cache && php artisan view:cache\n# قس: عدد استعلام Telescope / debugbar + زمن صفحة، قبل وبعد\n# Migration: index posts(status, published_at), posts(slug) unique already",
          explanation: {
            ar: "مثال عملي: قياس أساس وإصلاح `N+1` وفهرس",
            en: "Practical example: Baseline measurement and N+1/index fixes",
          },
          expectedOutput:
            "List queries drop from hundreds to a handful; search uses index",
        },
        table: {
          title: {
            ar: "قرار: إصلاح أداء بأي ترتيب؟",
            en: "Decision: performance fixes in what order?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صفحة قائمة 200 استعلام",
                "تحميل مسبق وعدّادات أولًا",
                "`N+1` أكبر ألم مقاس عادة",
              ],
              cellsEn: [
                "List page with 200 queries",
                "Eager loading and counters first",
                "N+1 is usually the largest measured pain",
              ],
            },
            {
              cellsAr: [
                "بحث بطيء على عمود بلا فهرس",
                "فهرس وقياس خطة استعلام",
                "قاعدة تمسح جدولًا كاملًا",
              ],
              cellsEn: [
                "Slow search on an unindexed column",
                "Index and measure query plan",
                "Database scans a whole table",
              ],
            },
            {
              cellsAr: [
                "إقلاع إطار عنق مثبت وحركة عالية",
                "دراسة `Octane` بانضباط حالة",
                "عملية طويلة تلغي إعادة إقلاع",
              ],
              cellsEn: [
                "Proven framework-boot bottleneck, high traffic",
                "Evaluate Octane with state discipline",
                "Long-lived process removes reboot",
              ],
            },
            {
              cellsAr: [
                "بريد وصور تبطئ طلبات",
                "طوابير وعمال مراقبون",
                "بطيء خارجي خارج طلب",
              ],
              cellsEn: [
                "Mail and images slowing requests",
                "Queues and supervised workers",
                "Slow external work outside requests",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كاش إعداد يخفي تغيير `.env`",
            en: "Warning: config cache hides .env changes",
          },
          body: {
            ar: "بعد `config:cache` تغيير بيئة لا يظهر حتى إعادة بناء كاش؛ خط نشر يبني كاشًا دائمًا بعد تغيير.",
            en: "After config:cache, environment changes do not appear until cache rebuild; the deploy pipeline always rebuilds cache after changes.",
          },
        },
      },
      {
        title: {
          ar: "ضبط عمال `FPM` وطوابير إنتاج",
          en: "Tuning FPM and queue workers in production",
        },
        paragraphs: {
          ar: [
            "عدد عمال يوازن ذاكرة وحركة: عمال أكثر من ذاكرة انهيار، وأقل اختناق. عمال طوابير بأولويات ومهلات ومشرف يعيد ميتًا ويراقب تراكمًا.",
            "فصل طوابير أولوية: بريد حساس لا ينتظر معالجة صور ضخمة خلفه.",
          ],
          en: [
            "Worker count balances memory and traffic: more workers than memory crashes, fewer bottlenecks. Queue workers with priorities, timeouts, and a supervisor restarting dead ones and monitoring backlog.",
            "Separate priority queues: sensitive mail does not wait behind huge image processing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "php artisan queue:work redis --queue=high,default,media --tries=3 --timeout=90\n# Supervisor/systemd يبقي عمالًا أحياء؛ تنبيه على failed_jobs + عمق متأخر\n# PHP-FPM: pm.max_children sized by RAM / average worker memory, measured",
          explanation: {
            ar: "مثال عملي: ضبط عمال `FPM` وطوابير إنتاج",
            en: "Practical example: Tuning FPM and queue workers in production",
          },
          expectedOutput:
            "Workers supervised, prioritized, and sized by measurement",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب تراكم طابور كإشارة صحة",
            en: "Tip: monitor queue backlog as a health signal",
          },
          body: {
            ar: "تراكم متنامٍ يعني عمالًا أقل أو مهام أبطأ أو عطلًا خارجيًا؛ تنبيه قبل شكوى مستخدم.",
            en: "Growing backlog means too few workers, slower jobs, or an external fault; alert before user complaints.",
          },
        },
      },
      {
        title: {
          ar: "قرار `Octane` بانضباط حالة",
          en: "The Octane decision with state discipline",
        },
        paragraphs: {
          ar: [
            "تثبيت `Octane` بخادم مختار، وفحص كود بحثًا عن حالة ساكنة ومفردات طلب، وحدود طلبات عامل وإعادة تشغيل نشر، ومراقبة ذاكرة.",
            "اختبار حمل قبل وبعد على شبيه إنتاج يثبت مكسبًا ويكشف تسرب مستخدمين مبكرًا بسيناريو هويات متعاقبة.",
          ],
          en: [
            "Install Octane with a chosen server, audit code for static state and request singletons, worker request limits and deploy restarts, and memory monitoring.",
            "Load testing before and after on production-like proves gain and exposes user leakage early with sequential-identity scenarios.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "composer require laravel/octane\nphp artisan octane:install --server=frankenphp\nphp artisan octane:start --workers=4 --max-requests=500\n# On deploy: php artisan octane:reload",
          explanation: {
            ar: "مثال عملي: قرار `Octane` بانضباط حالة",
            en: "Practical example: The Octane decision with state discipline",
          },
          expectedOutput:
            "Higher throughput with bounded worker lifetime and reload on deploy",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: تسرب حالة بين مستخدمين كارثة",
            en: "Security: state leaking between users is a catastrophe",
          },
          body: {
            ar: "مفرد بحالة مستخدم في عملية طويلة يعرض بيانات غيره؛ فحص حالة واختبار هويات متعاقبة قبل `Octane` إنتاجًا.",
            en: "A singleton with user state in a long-lived process exposes another's data; state audit and sequential-identity tests before production Octane.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس أساس وإعادة قياس",
          en: "Mistake: optimizing without baseline and re-measurement",
        },
        body: {
          ar: "انطباع سرعة لا دليل؛ سيناريو وبيانات ثابتة قبل وبعد كل إصلاح.",
          en: "Speed impression is not evidence; fixed scenario and data before and after each fix.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: `Octane` بكود حالة طلب مشتركة",
          en: "Mistake: Octane with shared request-state code",
        },
        body: {
          ar: "تسرب مستخدمين وذاكرة نامية؛ فحص مفردات وساكنات واختبار هويات أولًا.",
          en: "User leakage and growing memory; audit singletons and statics and identity-test first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمال أكثر من ذاكرة خادم",
          en: "Mistake: more workers than server memory",
        },
        body: {
          ar: "انهيار وتبديل ذاكرة أبطأ من اختناق؛ حجم بقياس ذاكرة عامل وحركة.",
          en: "Crash and swapping slower than bottleneck; size by measured worker memory and traffic.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة أداء مقاسة",
          en: "Exercise: a measured performance plan",
        },
        prompt: {
          ar: "قِس قائمة وبحثًا ونشرًا قبل، وأصلح أكبر ألمين، وأعد قياسًا ووثّق فرقًا بأرقام.",
          en: "Measure list, search, and publish before; fix the two largest pains; re-measure and document the difference in numbers.",
        },
        requirements: {
          ar: [
            "سيناريو وبيانات ثابتة قبل وبعد.",
            "إصلاح مرتب أثر مقاس لا ذوق.",
          ],
          en: [
            "Fixed scenario and data before and after.",
            "Fixes ordered by measured impact, not taste.",
          ],
        },
        hint: {
          ar: "جدول قبل/بعد باستعلامات وزمن وذاكرة يختصر قصة أداء.",
          en: "A before/after table of queries, time, and memory summarizes the performance story.",
        },
        solution: {
          language: "markdown",
          code: "| Scenario | Queries before | Queries after | Time before | Time after |\n| Posts list | 61 | 5 | 480ms | 90ms |\n| Search | 1 (full scan) | 1 (index) | 900ms | 60ms |",
          explanation: {
            ar: "تحسن مثبت بأرقام قابلة إعادة فحص.",
            en: "Improvement proven by recheckable numbers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص حالة قبل `Octane`",
          en: "Exercise: a state audit before Octane",
        },
        prompt: {
          ar: "ابحث كودك عن ساكنات ومفردات حالة طلب واتصالات عالقة، وأصلح أو وثّق سلامة كل منها.",
          en: "Search your code for statics, request-state singletons, and stuck connections; fix or document each one's safety.",
        },
        requirements: {
          ar: [
            "قائمة فحص موقعة لكل موضع حالة مشتركة.",
            "اختبار هويات متعاقبة لا تسرب.",
          ],
          en: [
            "A signed checklist per shared-state location.",
            "Sequential-identity test with no leakage.",
          ],
        },
        hint: {
          ar: "بحث نصي عن `static` و`singleton` بداية فحص لا نهايته.",
          en: "Text search for static and singleton starts the audit, not ends it.",
        },
        solution: {
          language: "bash",
          code: 'grep -rn "static \\$" app/ || true\ngrep -rn "singleton" app/Providers/ || true\n# Then: sequential login A -> logout -> login B, assert no A data anywhere',
          explanation: {
            ar: "عملية طويلة آمنة بانضباط مثبت.",
            en: "A long-lived process safe by proven discipline.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس أساس ثم إصلاح أكبر ألم وإعادة قياس دائمًا.",
      "`N+1` وفهارس وترقيم وكاش وطوابير قبل معمارية قافزة.",
      "إنتاج مضبوط: `OPcache` وكاش نشر وعمال بحجم مقاس ومشرف.",
      "`Octane` عملية طويلة بمكسب إقلاع وثمن انضباط حالة صارم.",
      "تسرب حالة بين مستخدمين خط أحمر قبل أي سرعة.",
    ],
    takeawaysEn: [
      "Baseline, fix the largest pain, always re-measure.",
      "N+1, indexes, pagination, cache, and queues before leaping architecture.",
      "Tuned production: OPcache, deploy caches, measured-size supervised workers.",
      "Octane is long-lived processes with boot gain and strict state-discipline price.",
      "State leakage between users is a red line before any speed.",
    ],
    glossary: [
      {
        term: "Octane",
        definition: {
          ar: "تشغيل `Laravel` عمليات طويلة تلغي إعادة إقلاع إطار كل طلب.",
          en: "Running Laravel in long-lived processes eliminating framework reboot per request.",
        },
      },
      {
        term: "OPcache",
        definition: {
          ar: "ذاكرة بايت كود مترجم مشتركة لملفات `PHP`.",
          en: "Shared compiled-bytecode cache for PHP files.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "قياس أداء قبل تحسين بسيناريو وبيانات ثابتة.",
          en: "Performance measurement before optimization with fixed scenario and data.",
        },
      },
      {
        term: "Backlog",
        definition: {
          ar: "مهام طابور متراكمة تنتظر عمالًا، إشارة صحة.",
          en: "Queued jobs piled awaiting workers, a health signal.",
        },
      },
      {
        term: "State Leak",
        definition: {
          ar: "بقاء حالة طلب أو مستخدم لطلب تالٍ في عملية طويلة.",
          en: "Request or user state persisting to a later request in a long-lived process.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: أعداد استعلام أساس مقابل مصلحة وحجم عمال.\n$scenarios = [\n    'posts list' => ['queries_before' => 61, 'queries_after' => 5,\n        'ms_before' => 480, 'ms_after' => 90],\n    'search' => ['queries_before' => 1, 'queries_after' => 1,\n        'ms_before' => 900, 'ms_after' => 60],\n];\nforeach ($scenarios as $name => $m) {\n    printf(\"%s: queries %d -> %d, time %dms -> %dms (%.1fx faster)\\n\",\n        $name, $m['queries_before'], $m['queries_after'],\n        $m['ms_before'], $m['ms_after'], $m['ms_before'] / $m['ms_after']);\n}\n\n$ramMb = 4096;\n$workerMb = 128;\n$reservedMb = 1024;\nprintf(\"FPM workers by memory: %d\\n\", intdiv($ramMb - $reservedMb, $workerMb));",
    quiz: [
      {
        questionAr:
          "صفحة بطيئة وفريق يقترح `Octane` فورًا بلا قياس. الحكم المهني؟",
        questionEn:
          "A slow page and the team proposes Octane immediately without measurement. The professional verdict?",
        optionsAr: [
          "ثبّت `Octane` دائمًا أولًا",
          "قِس أساسًا وأصلح `N+1` وفهارس وطوابير قبل قفزة معمارية",
          "أضف خوادم بلا قياس",
          "عطّل كاشًا",
        ],
        optionsEn: [
          "Always install Octane first",
          "Measure a baseline and fix N+1, indexes, and queues before an architectural leap",
          "Add servers without measurement",
          "Disable cache",
        ],
        answer: 1,
        explanationAr: "أكبر ألم مقاس أولًا، معمارية أخيرًا.",
        explanationEn: "Largest measured pain first, architecture last.",
      },
      {
        questionAr:
          "بعد `Octane` ظهر اسم مستخدم سابق لمستخدم لاحق أحيانًا. التشخيص؟",
        questionEn:
          "After Octane, a previous user's name sometimes appears to a later user. Diagnosis?",
        optionsAr: [
          "كاش متصفح فقط حتمًا",
          "فهرس مفقود",
          "تسرب حالة طلب مشتركة في عملية طويلة",
          "ترقيم زائد",
        ],
        optionsEn: [
          "Certainly only browser cache",
          "Missing index",
          "Shared request-state leakage in a long-lived process",
          "Excess pagination",
        ],
        answer: 2,
        explanationAr: "مفرد أو ساكن بحالة مستخدم خط أحمر عملية طويلة.",
        explanationEn:
          "A singleton or static with user state is a long-lived red line.",
      },
      {
        questionAr: "غيّرت `.env` إنتاجًا ولم يتغير سلوك تطبيق. سبب كلاسيكي؟",
        questionEn:
          "You changed production .env and app behavior did not change. A classic cause?",
        optionsAr: [
          "قاعدة بيانات نائمة",
          "قالب مخزّن فقط",
          "عامل طابور",
          "كاش إعداد يحتاج إعادة بناء عند نشر",
        ],
        optionsEn: [
          "Sleeping database",
          "Only cached template",
          "Queue worker",
          "Config cache needs rebuild at deploy",
        ],
        answer: 3,
        explanationAr: "خط نشر يبني كاش إعداد بعد كل تغيير بيئة.",
        explanationEn:
          "The deploy pipeline rebuilds config cache after every environment change.",
      },
      {
        questionAr: "عمال `FPM` كثر ينهار خادم ذاكرة. ضبط سليم؟",
        questionEn:
          "Many FPM workers crash a memory-limited server. Sound tuning?",
        optionsAr: [
          "حجم عمال بذاكرة مقاسة وحركة، لا أكثر ممكن",
          "عمال بلا حد",
          "عامل واحد دائمًا",
          "إيقاف `OPcache`",
        ],
        optionsEn: [
          "Size workers by measured memory and traffic, not maximum possible",
          "Unlimited workers",
          "Always one worker",
          "Disable OPcache",
        ],
        answer: 0,
        explanationAr: "توازن ذاكرة وحركة بقياس لا حماس.",
        explanationEn:
          "Balance memory and traffic by measurement, not enthusiasm.",
      },
    ],
  },
];
