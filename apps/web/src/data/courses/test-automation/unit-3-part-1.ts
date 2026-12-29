import type { CourseLesson } from "@/data/course-types";

export const testAutomationUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "test-data-factories-seeding-isolation",
    titleAr: "بيانات الاختبار: مصانع (Factories) وبذرة (Seeding) وعزل وتنظيف",
    titleEn: "Test data: factories, seeding, isolation, and cleanup",
    summaryAr:
      "بيانات مصنوعة واقعية الشكل بمصانع وFaker ببذرة حتمية، بذرة أساسية صغيرة وبيانات لكل اختبار، عزل متوازٍ وتنظيف أو تصفير بيئة، وحماية خصوصية بلا بيانات إنتاج حقيقية أبدًا.",
    summaryEn:
      "Fabricated realistic-shaped data with factories and seeded Faker, small baseline seed plus per-test data, parallel isolation and cleanup or environment reset, and privacy protection with never any real production data.",
    duration: "90 دقيقة",
    source: "https://fakerjs.dev/guide/",
    prerequisitesAr: [
      "تكامل وPlaywright وعزل من الوحدتين السابقتين.",
      "كائنات ودوال TypeScript.",
    ],
    prerequisitesEn: [
      "Integration, Playwright, and isolation from the previous units.",
      "TypeScript objects and functions.",
    ],
    objectivesAr: [
      "بناء مصنع بيانات (Factory) بقيم افتراضية صالحة وتجاوزات.",
      "توليد بيانات واقعية بـFaker ببذرة حتمية قابلة لإعادة.",
      "فصل بذرة أساسية ثابتة عن بيانات خاصة بكل اختبار.",
      "عزل بيانات متوازية وتنظيف ما صنعه الاختبار.",
      "حماية الخصوصية: لا بيانات إنتاج حقيقية في اختبار أبدًا.",
    ],
    objectivesEn: [
      "Build a data factory with valid defaults and overrides.",
      "Generate realistic data with Faker under a deterministic seed.",
      "Separate fixed baseline seed from per-test data.",
      "Isolate parallel data and clean up what a test created.",
      "Protect privacy: never real production data in tests.",
    ],
    explanationAr: [
      "مصنع البيانات (Factory) دالة تبني كائنًا صالحًا بقيم افتراضية معقولة وتقبل تجاوزات (Overrides) للحقل المقصود فقط؛ اختبار خصم يحدد السعر ويترك الباقي افتراضيًا، فتقرأ نيته من سطر واحد بدل كائن عشرين حقلًا مكررًا.",
      "‏Faker‏ يولّد أسماء وبريدًا وعناوين واقعية الشكل، وببذرة (Seed) ثابتة تصبح حتمية قابلة لإعادة إنتاج فشل. واقعية الشكل تكشف قص نصوص وترميز عربي، وعشوائية بلا بذرة تصنع تقلّبًا مقنّعًا.",
      "بذرة أساسية (Baseline Seed) صغيرة ثابتة: فئات ومنتجات مرجعية وحسابات أدوار. وبيانات كل اختبار خاصة به يصنعها وينظفها أو يعزلها بمعرف فريد. خلطهما يجعل اختبارًا يعدّل مرجعًا فيكسر عشرين غيره.",
      "بيانات إنتاج حقيقية في اختبار كارثة خصوصية وأمن: أسماء وبريد وعناوين أشخاص حقيقيين تتسرب لمستودعات وتقارير. مصنوعة دائمًا، وإن لزم شكل واقعي فتوليد أو إخفاء هوية صارم بمراجعة قانونية.",
    ],
    explanationEn: [
      "A data factory is a function building a valid object with sensible defaults, accepting overrides for only the intended field; a discount test sets the price and leaves the rest default, so its intent reads in one line instead of a repeated twenty-field object.",
      "Faker generates realistic-shaped names, emails, and addresses, and with a fixed seed becomes deterministic and failure-reproducible. Realistic shape reveals text truncation and Arabic encoding issues; unseeded randomness creates disguised flakiness.",
      "A small fixed baseline seed: categories, reference products, role accounts. Per-test data is private, created and cleaned by the test or isolated by unique identifier. Mixing them lets one test mutate a reference and break twenty others.",
      "Real production data in tests is a privacy and security disaster: real people's names, emails, and addresses leak into repositories and reports. Always fabricated; if realistic shape is required, generate it or apply strict anonymization with legal review.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مصنع منتج صغير: افتراضي صالح وتجاوز سعر واحد لاختبار خصم.",
            "شرح سطرًا سطرًا: (1) نوع منتج بأربعة حقول: معرف واسم وسعر ومخزون. (2) سطر فارغ. (3) عداد معرفات يمنح كل منتج مصنع معرفًا فريدًا. (4) دالة مصنع تقبل تجاوزات جزئية اختيارية وتعيد منتجًا كاملًا. (5) قيم افتراضية صالحة ثم نشر التجاوزات فوقها فتغلب المقصودة. (6) إغلاق المصنع. (7) سطر فارغ. (8) منتج غالٍ بتجاوز سعر فقط؛ بقية الحقول افتراضية صالحة. (9) تعليق يوضح أن نية الاختبار في التجاوز وحده.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small product factory: valid default and one price override for a discount test.",
            "Line by line: (1) A product type with four fields: id, name, price, stock. (2) A blank line. (3) An id counter giving each factory product a unique id. (4) Factory function accepting optional partial overrides, returning a complete product. (5) Valid defaults, then overrides spread over them so intended values win. (6) Close the factory. (7) A blank line. (8) An expensive product overriding price only; other fields valid defaults. (9) A comment noting test intent lives in the override alone.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'type Product = { id: number; name: string; price: number; stock: number };\n\nlet nextId = 1;\nfunction makeProduct(overrides: Partial<Product> = {}): Product {\n  return { id: nextId++, name: "كتاب TypeScript", price: 120, stock: 10, ...overrides };\n}\n\nconst expensive = makeProduct({ price: 600 });\n// expensive: منتج صالح كامل بسعر مقصود فقط',
          explanation: {
            ar: "مصنع بيانات بنية مقروءة من تجاوز واحد.",
            en: "Data factory with intent readable from one override.",
          },
          expectedOutput: "منتج صالح كامل بسعر 600 ومعرف فريد",
        },
      },
      {
        title: {
          ar: "Faker ببذرة: واقعية حتمية",
          en: "Seeded Faker: deterministic realism",
        },
        paragraphs: {
          ar: [
            "بذرة ثابتة في إعداد المجموعة تجعل أسماء وبريد كل تشغيل متطابقة، فيُعاد إنتاج فشل ظهر باسم طويل أو بريد خاص. بذرة مختلفة دوريًا في تشغيل مجدول توسّع اكتشاف أشكال دون تقلّب دمج.",
            "بيانات عربية واقعية من Faker بlocale عربي تكشف اتجاه نص وقصّ أسماء وترميزًا، ما لا تكشفه أسماء لاتينية قصيرة مثالية.",
          ],
          en: [
            "A fixed seed in suite setup makes names and emails identical every run, reproducing a failure triggered by a long name or special email. A periodically different seed in scheduled runs widens shape discovery without merge flakiness.",
            "Realistic Arabic data from Faker's Arabic locale reveals text direction, name truncation, and encoding that short perfect Latin names never do.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { faker } from "@faker-js/faker/locale/ar";\n\nfaker.seed(20260101); // بذرة ثابتة: تشغيل قابل لإعادة الإنتاج\nfunction makeCustomer(overrides = {}) {\n  return {\n    name: faker.person.fullName(),\n    email: faker.internet.email(),\n    city: faker.location.city(),\n    ...overrides,\n  };\n}',
          explanation: {
            ar: "عميل عربي واقعي الشكل ببذرة حتمية وتجاوزات.",
            en: "Realistic-shaped Arabic customer with deterministic seed and overrides.",
          },
          expectedOutput: "بيانات عربية واقعية متطابقة كل تشغيل",
        },
        table: {
          title: {
            ar: "قرار: أي بيانات لهذا الاختبار؟",
            en: "Decision: which data for this test?",
          },
          headers: {
            ar: ["الاحتياج", "المصدر", "لماذا"],
            en: ["Need", "Source", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كائن صالح بتعديل حقل",
                "مصنع بتجاوز",
                "نية مقروءة وافتراضي صالح",
              ],
              cellsEn: [
                "Valid object, one field changed",
                "Factory with override",
                "Readable intent, valid default",
              ],
            },
            {
              cellsAr: [
                "أشكال واقعية متنوعة",
                "Faker ببذرة",
                "واقعية حتمية قابلة لإعادة",
              ],
              cellsEn: [
                "Varied realistic shapes",
                "Seeded Faker",
                "Deterministic reproducible realism",
              ],
            },
            {
              cellsAr: ["مرجعيات مشتركة ثابتة", "بذرة أساسية", "تُقرأ ولا تُعدَّل"],
              cellsEn: [
                "Shared fixed references",
                "Baseline seed",
                "Read, never mutated",
              ],
            },
            {
              cellsAr: [
                "حالة خاصة متوازية",
                "بيانات فريدة معزولة",
                "لا تصادم ولا تسرب",
              ],
              cellsEn: [
                "Private parallel state",
                "Unique isolated data",
                "No collision, no leak",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بذرة أساسية وبيانات اختبار خاصة",
          en: "Baseline seed and private per-test data",
        },
        paragraphs: {
          ar: [
            "أساسية ثابتة تُزرع مرة ببيئة: فئات وثلاثة منتجات مرجعية وحسابات أدوار. خاصة بكل اختبار: طلباته وسلته وحسابه عند الحاجة، بمعرفات فريدة وتنظيف أو عزل. قراءة مرجع آمنة، وتعديله ممنوع على اختبار.",
            "تصفير بيئة اختبار دوريًا أو عند بدء مجموعة يعيد أساسية نظيفة ويمنع تراكم قمامة تشوّش عدًّا وتقارير.",
          ],
          en: [
            "A fixed baseline seeded once per environment: categories, three reference products, role accounts. Private per test: its orders, cart, and account when needed, with unique identifiers and cleanup or isolation. Reading a reference is safe; mutating it is forbidden for a test.",
            "Resetting the test environment periodically or at suite start restores a clean baseline and prevents garbage accumulation polluting counts and reports.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// بذرة أساسية: مرجعيات ثابتة تُقرأ ولا تُعدَّل\nawait seedBaseline({ categories: ["كتب", "أدوات"], referenceProducts: 3 });\n\n// بيانات خاصة: طلب فريد لهذا الاختبار وحده\nconst order = await createOrderViaApi(makeCustomer(), [makeProduct({ price: 600 })]);',
          explanation: {
            ar: "مرجع ثابت وبيانات خاصة فريدة منفصلان بوضوح.",
            en: "Fixed reference and unique private data clearly separated.",
          },
          expectedOutput: "لا اختبار يعدّل مرجع غيره",
        },
      },
      {
        title: {
          ar: "تنظيف وعزل متوازٍ بمعرفات فريدة",
          en: "Cleanup and parallel isolation with unique identifiers",
        },
        paragraphs: {
          ar: [
            "معرف فريد لكل اختبار في بريد وأسماء وطلبات يجعل تصادم متوازٍ مستحيلًا عمليًا، وتنظيف ما صُنع في afterEach أو تراجع معاملة يعيد بيئة نظيفة. تنظيف يفشل يجب ألا يخفي فشل اختبار أصلي.",
            "بيئة لكل عامل متوازٍ عند بيانات ثقيلة: مخطط قاعدة أو حساب منفصل، كلفة إعداد مقابل سرعة توازٍ آمنة.",
          ],
          en: [
            "A unique identifier per test in emails, names, and orders makes parallel collision practically impossible; cleaning what was created in afterEach or transaction rollback restores a clean environment. Cleanup failure must not hide the original test failure.",
            "An environment per parallel worker for heavy data: separate database schema or account—setup cost traded for safe parallel speed.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const unique = `t${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;\nconst customer = makeCustomer({ email: `customer-${unique}@example.test` });\n// بعد الاختبار: حذف ما صُنع أو تراجع معاملة",
          explanation: {
            ar: "معرف فريد يمنع تصادم بيانات متوازية.",
            en: "Unique identifier preventing parallel data collisions.",
          },
          expectedOutput: "بيانات معزولة قابلة للتنظيف بلا تصادم",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن وخصوصية: لا بيانات إنتاج أبدًا",
            en: "Security and privacy: never production data",
          },
          body: {
            ar: "نسخ قاعدة إنتاج لبيئة اختبار تسريب أسماء وبريد وعناوين حقيقيين. مصنوعة بمصانع وFaker دائمًا.",
            en: "Copying a production database to a test environment leaks real names, emails, and addresses. Always fabricated with factories and Faker.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات إنتاج منسوخة",
          en: "Mistake: copied production data",
        },
        body: {
          ar: "خصوصية وأمن منتهكان وتسرب لمستودعات؛ مصنوعة دائمًا بمصانع.",
          en: "Privacy and security violated, leaking into repositories; always fabricated by factories.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عشوائية بلا بذرة",
          en: "Mistake: unseeded randomness",
        },
        body: {
          ar: "فشل باسم عشوائي لا يُعاد إنتاجه تقلّب مقنّع؛ بذرة ثابتة للدمج.",
          en: "A failure from a random name that cannot reproduce is disguised flakiness; fixed seed for merges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل بذرة أساسية مشتركة",
          en: "Mistake: mutating shared baseline seed",
        },
        body: {
          ar: "اختبار يغيّر مرجعًا فيكسر غيره متوازيًا؛ خاصة معزولة للتعديل.",
          en: "One test changes a reference and breaks others in parallel; private isolated data for mutation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنع طلب",
          en: "Exercise: order factory",
        },
        prompt: {
          ar: "اكتب makeOrder بتجاوزات حالة وإجمالي، وافتراضيات صالحة ومعرف فريد.",
          en: "Write makeOrder with status and total overrides, valid defaults, and a unique id.",
        },
        requirements: {
          ar: ["تجاوز جزئي اختياري.", "حالة افتراضية مؤكدة."],
          en: ["Optional partial override.", "Default confirmed status."],
        },
        hint: {
          ar: "على نمط makeProduct في مثال الدرس.",
          en: "Following the makeProduct pattern from the lesson example.",
        },
        solution: {
          language: "typescript",
          code: 'let nextOrderId = 1;\nfunction makeOrder(overrides = {}) {\n  return { id: nextOrderId++, status: "confirmed", total: 540, ...overrides };\n}\nconst cancelled = makeOrder({ status: "cancelled" });',
          explanation: {
            ar: "طلب صالح بنية حالة واحدة مقروءة.",
            en: "A valid order with one readable status intent.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عميل عربي ببذرة",
          en: "Exercise: seeded Arabic customer",
        },
        prompt: {
          ar: "ولّد عميلًا عربيًا بـFaker وبذرة ثابتة، وتحقق أن تشغيلين يعطيان الاسم نفسه.",
          en: "Generate an Arabic customer with Faker and a fixed seed; verify two runs give the same name.",
        },
        requirements: {
          ar: ["locale عربي وبذرة معلنة.", "تجاوز بريد فريد للتوازي."],
          en: [
            "Arabic locale and declared seed.",
            "Unique email override for parallelism.",
          ],
        },
        hint: {
          ar: "أعد تعيين البذرة قبل كل توليد للمقارنة.",
          en: "Reset the seed before each generation to compare.",
        },
        solution: {
          language: "typescript",
          code: "faker.seed(42);\nconst first = makeCustomer();\nfaker.seed(42);\nconst second = makeCustomer();\nexpect(second.name).toBe(first.name);",
          explanation: {
            ar: "حتمية بذرة مثبتة بتوليدين متطابقين.",
            en: "Seed determinism proven by two identical generations.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصنع افتراضي صالح وتجاوز مقصود مقروء النية.",
      "Faker واقعية شكل ببذرة حتمية لا تقلّب مقنّع.",
      "بذرة أساسية تُقرأ وخاصة معزولة تُعدَّل وتنظّف.",
      "بيانات مصنوعة دائمًا، إنتاج حقيقي أبدًا.",
    ],
    takeawaysEn: [
      "A factory is a valid default plus an intended override with readable intent.",
      "Faker is realistic shape with a deterministic seed, not disguised flakiness.",
      "Baseline seed is read; private isolated data is mutated and cleaned.",
      "Always fabricated data, never real production.",
    ],
    glossary: [
      {
        term: "Factory",
        termAr: "مصنع البيانات",
        definition: {
          ar: "دالة تبني كائنًا صالحًا افتراضيًا وتقبل تجاوزات مقصودة.",
          en: "A function building a valid default object accepting intended overrides.",
        },
      },
      {
        term: "Override",
        termAr: "التجاوز",
        definition: {
          ar: "قيمة مقصودة تحل فوق افتراضية مصنع لحقل محدد.",
          en: "An intended value replacing a factory default for a specific field.",
        },
      },
      {
        term: "Seed",
        termAr: "البذرة",
        definition: {
          ar: "رقم يثبّت توليدًا عشوائيًا فيجعله حتميًا قابلًا لإعادة.",
          en: "A number fixing random generation, making it deterministic and reproducible.",
        },
      },
      {
        term: "Baseline Seed",
        termAr: "البذرة الأساسية",
        definition: {
          ar: "بيانات مرجعية ثابتة صغيرة تُزرع مرة وتُقرأ دون تعديل.",
          en: "Small fixed reference data seeded once and read without mutation.",
        },
      },
    ],
    code: 'import { faker } from "@faker-js/faker/locale/ar";\n\nfaker.seed(20260101); // بذرة ثابتة: تشغيل قابل لإعادة الإنتاج\nfunction makeCustomer(overrides = {}) {\n  return {\n    name: faker.person.fullName(),\n    email: faker.internet.email(),\n    city: faker.location.city(),\n    ...overrides,\n  };\n}',
    quiz: [
      {
        questionAr: "اختبار خصم يبني منتجًا بعشرين حقلًا مكررًا. التحسين؟",
        questionEn:
          "A discount test builds a product with twenty repeated fields. Improvement?",
        optionsAr: [
          "نسخ الكائن أسرع بتعليق أطول",
          "حذف حقول حتى ينكسر النوع",
          "مصنع بافتراضي صالح وتجاوز سعر فقط",
          "بيانات إنتاج حقيقية جاهزة",
        ],
        optionsEn: [
          "Copy the object faster with a longer comment",
          "Delete fields until the type breaks",
          "A factory with valid defaults and a price override only",
          "Ready real production data",
        ],
        answer: 2,
        explanationAr: "نية الاختبار في التجاوز وحده.",
        explanationEn: "Test intent lives in the override alone.",
      },
      {
        questionAr: "فشل ظهر باسم Faker عشوائي طويل ولا يتكرر. السبب والعلاج؟",
        questionEn:
          "A failure appeared with a long random Faker name and does not repeat. Cause and cure?",
        optionsAr: [
          "Faker معطوب ويجب حذفه",
          "الأسماء الطويلة ممنوعة في منتج حقيقي",
          "زد إعادة محاولة حتى يختفي",
          "عشوائية بلا بذرة؛ ثبّت بذرة لإعادة إنتاج حتمية",
        ],
        optionsEn: [
          "Faker is broken and must be removed",
          "Long names are forbidden in a real product",
          "Add retries until it vanishes",
          "Unseeded randomness; fix a seed for deterministic reproduction",
        ],
        answer: 3,
        explanationAr: "بذرة ثابتة تحول عشوائية لأداة تشخيص.",
        explanationEn: "A fixed seed turns randomness into a diagnostic tool.",
      },
      {
        questionAr:
          "اختبار يعدّل منتجًا مرجعيًا في بذرة أساسية فيفشل غيره. القاعدة؟",
        questionEn:
          "A test mutates a reference product in the baseline seed, failing others. The rule?",
        optionsAr: [
          "أساسية تُقرأ فقط، وتعديل في بيانات خاصة معزولة",
          "شغّل الاختبارات تسلسليًا للأبد",
          "احذف البذرة الأساسية كلها",
          "زد حجم البذرة حتى يضيع الأثر",
        ],
        optionsEn: [
          "Baseline is read-only; mutate private isolated data",
          "Run tests serially forever",
          "Delete the whole baseline seed",
          "Grow the seed until the effect hides",
        ],
        answer: 0,
        explanationAr: "مرجع مشترك قابل للتعديل عدو عزل.",
        explanationEn: "A mutable shared reference is isolation's enemy.",
      },
      {
        questionAr: "نسخ قاعدة إنتاج لبيئة اختبار لواقعية أعلى. الحكم؟",
        questionEn:
          "Copying the production database to a test environment for higher realism. Verdict?",
        optionsAr: [
          "مقبول إن كانت البيئة داخلية فقط",
          "مرفوض: خصوصية وأمن أشخاص حقيقيين؛ بيانات مصنوعة واقعية الشكل",
          "مطلوب لاختبار جاد دائمًا",
          "آمن بعد حذف كلمات المرور فقط",
        ],
        optionsEn: [
          "Acceptable if the environment is merely internal",
          "Rejected: real people's privacy and security; fabricated realistic-shaped data instead",
          "Always required for serious testing",
          "Safe after deleting only passwords",
        ],
        answer: 1,
        explanationAr: "واقعية الشكل تولّد، وهوية حقيقية لا تُنسخ.",
        explanationEn:
          "Realistic shape is generated; real identity is never copied.",
      },
    ],
  },
  {
    slug: "flaky-tests-diagnosis-quarantine",
    titleAr:
      "الاختبارات المتقلبة (Flaky Tests): تشخيص وعزل مؤقت (Quarantine) وإصلاح جذري",
    titleEn: "Flaky tests: diagnosis, quarantine, and root-cause fixing",
    summaryAr:
      "عدو الثقة الأول: أسباب تقلّب من توقيت وحالة مشتركة وبيانات وشبكة، إعادة إنتاج وتسجيل بذرة وتتبّع، عزل مؤقت بمالك وتاريخ انتهاء، وسياسة إعادة محاولة لا تخفي عطلًا حقيقيًا.",
    summaryEn:
      "Trust's first enemy: flakiness causes from timing, shared state, data, and network; reproduction with seed and trace recording; temporary quarantine with owner and expiry; and a retry policy that never hides a real defect.",
    duration: "90 دقيقة",
    source: "https://playwright.dev/docs/test-retries",
    prerequisitesAr: [
      "مجموعة كاملة الطبقات من الدروس السابقة.",
      "قراءة تتبّع Playwright وتقارير.",
    ],
    prerequisitesEn: [
      "A full layered suite from previous lessons.",
      "Reading Playwright traces and reports.",
    ],
    objectivesAr: [
      "تعريف تقلّب وتمييزه عن فشل حقيقي متقطع منتج.",
      "تصنيف أسباب: توقيت وحالة وبيانات وشبكة وترتيب.",
      "إعادة إنتاج تقلّب بتكرار وبذرة وتتبّع محفوظ.",
      "عزل مؤقت (Quarantine) بمالك وتذكرة وتاريخ انتهاء.",
      "ضبط إعادة محاولة تشخّص ولا تخفي عطلًا.",
    ],
    objectivesEn: [
      "Define flakiness and distinguish it from intermittent real product failure.",
      "Classify causes: timing, state, data, network, and order.",
      "Reproduce flakiness by repetition, seed, and saved trace.",
      "Quarantine temporarily with owner, ticket, and expiry date.",
      "Configure retries that diagnose and never hide a defect.",
    ],
    explanationAr: [
      "الاختبار المتقلب (Flaky Test) ينجح ويفشل على الكود نفسه دون تغيير. خطره ليس زمنه بل ثقته: فريق تعوّد تجاهل أحمر متقلب سيتجاهل أحمر حقيقيًا يومًا، فتموت قيمة المجموعة كلها ولو بقيت تعمل.",
      "أسباب مصنفة: توقيت (انتظار ناقص أو نوم ثابت)، حالة مشتركة (حساب أو قاعدة يتسربان)، بيانات (عشوائية بلا بذرة أو تاريخ اليوم)، شبكة وخدمات خارجية، وترتيب تنفيذ واعتماد على سابق. التصنيف يقود إصلاحًا جذريًا لا إعادة تشغيل عمياء.",
      "إعادة الإنتاج قبل الإصلاح: كرّر الاختبار عشرات مرات، ثبّت بذرة بيانات، واحفظ تتبّع كل فشل. تقلّب لا يُعاد إنتاجه لا يُصلح بل يُخفى، وسيعود في أسوأ لحظة إصدار.",
      "العزل المؤقت (Quarantine) إخراج اختبار متقلب من بوابة الدمج مؤقتًا مع بقائه يعمل مجدولًا، بمالك وتذكرة وتاريخ انتهاء قصير. عزل بلا انتهاء حذف مقنّع، واختبار معزول منسي تغطية وهمية.",
    ],
    explanationEn: [
      "A flaky test passes and fails on the same code with no change. Its danger is not its time but trust: a team habituated to ignoring flaky red will one day ignore real red, and the whole suite's value dies while it still runs.",
      "Causes classify: timing (insufficient waiting or fixed sleep), shared state (leaking account or database), data (unseeded randomness or today's date), network and external services, and execution order depending on a predecessor. Classification leads to root-cause fixing, not blind rerunning.",
      "Reproduce before fixing: repeat the test dozens of times, fix the data seed, and save every failure's trace. Flakiness not reproduced is not fixed, only hidden, and returns at the worst release moment.",
      "Quarantine removes a flaky test from the merge gate temporarily while it keeps running scheduled, with an owner, ticket, and short expiry date. Quarantine without expiry is disguised deletion; a forgotten quarantined test is imaginary coverage.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "إعادة تشغيل اختبار مشتبه عشرين مرة لكشف تقلّبه قبل أي إصلاح.",
            "شرح سطرًا سطرًا: (1) نشغّل اختبار إتمام شراء مكررًا عشرين مرة بالأمر نفسه. (2) تعليق بالنتيجة: نجاح وفشل على كود لم يتغير. (3) تعليق بالحكم: تقلّب مثبت يحتاج تشخيصًا جذريًا لا نسيانًا.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "Repeating a suspect test twenty times to expose its flakiness before any fix.",
            "Line by line: (1) Run the checkout test repeated twenty times with one command. (2) Comment with the result: passes and failures on unchanged code. (3) Comment with the verdict: proven flakiness needing root-cause diagnosis, not forgetting.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx playwright test checkout.spec.ts --repeat-each=20\n# النتيجة: 17 ناجحًا و3 فاشلة على الكود نفسه\n# هذا تقلّب مثبت، لا فشل عابر يُعاد تشغيله وينسى",
          explanation: {
            ar: "تكرار مثبت للتقلب قبل التشخيص والإصلاح.",
            en: "Repetition proving flakiness before diagnosis and fixing.",
          },
          expectedOutput: "17 passed, 3 failed — تقلّب مثبت على كود واحد",
        },
      },
      {
        title: {
          ar: "تشخيص بالأسباب: توقيت وحالة وبيانات",
          en: "Diagnosis by cause: timing, state, and data",
        },
        paragraphs: {
          ar: [
            "تتبّع فشل يريك زرًا لم يجهز (توقيت: انتظر ادعاء ويب لا نوم)، أو سلة فيها منتج اختبار سابق (حالة: عزل حساب)، أو اسم Faker طويل قصّ زرًا (بيانات: بذرة وحالة حدّية صريحة). كل سبب إصلاح مختلف جذريًا.",
            "فشل متقطع قد يكون عطل منتج حقيقيًا متقطعًا: سباق طلبات أو خادم ينهار تحت توازٍ. لا تفترض تقلّب اختبار حتى تستبعد عطل منتج؛ التسمية المتسرعة تخفي أعطالًا.",
          ],
          en: [
            "A failure trace shows a button not ready (timing: await a web assertion, not sleep), a cart holding a previous test's product (state: isolate the account), or a long Faker name truncating a button (data: seed plus explicit boundary case). Each cause has a radically different fix.",
            "Intermittent failure may be a real intermittent product defect: a request race or a server collapsing under parallelism. Never assume test flakiness until product defect is excluded; hasty labeling hides bugs.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "تصنيف تقلّب من تتبّع فشل:\n- زر غير جاهز عند النقر ← توقيت: ادعاء ويب منتظر\n- سلة بمنتج غريب ← حالة مشتركة: عزل حساب\n- اسم طويل قصّ تخطيطًا ← بيانات: بذرة وحالة حدّية\n- 500 متقطع من خادم ← عطل منتج محتمل: حقّق أولًا",
          explanation: {
            ar: "أربعة أسباب بأربعة إصلاحات جذرية مختلفة.",
            en: "Four causes with four different root-cause fixes.",
          },
          expectedOutput: "سبب مصنف قبل أي تغيير كود",
        },
        table: {
          title: {
            ar: "قرار: أي إصلاح لهذا التقلّب؟",
            en: "Decision: which fix for this flakiness?",
          },
          headers: {
            ar: ["العرض", "السبب المرجح", "الإصلاح الجذري"],
            en: ["Symptom", "Likely cause", "Root-cause fix"],
          },
          rows: [
            {
              cellsAr: [
                "عنصر غير جاهز أحيانًا",
                "توقيت وانتظار ناقص",
                "ادعاء ويب منتظر لا نوم",
              ],
              cellsEn: [
                "Element sometimes not ready",
                "Timing, insufficient wait",
                "Awaiting web assertion, not sleep",
              ],
            },
            {
              cellsAr: [
                "بيانات اختبار سابق تظهر",
                "حالة مشتركة متسربة",
                "عزل حساب وبيانات فريدة",
              ],
              cellsEn: [
                "Previous test data appears",
                "Leaked shared state",
                "Isolated account, unique data",
              ],
            },
            {
              cellsAr: [
                "فشل باسم أو تاريخ معين",
                "بيانات عشوائية أو زمن",
                "بذرة ثابتة وتجميد ساعة",
              ],
              cellsEn: [
                "Failure on a specific name or date",
                "Random data or time",
                "Fixed seed, frozen clock",
              ],
            },
            {
              cellsAr: [
                "500 متقطع تحت توازٍ",
                "عطل منتج محتمل",
                "تحقيق خادم قبل تسمية تقلّب",
              ],
              cellsEn: [
                "Intermittent 500 under parallelism",
                "Possible product defect",
                "Investigate server before labeling flaky",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة محاولة تشخّص ولا تخفي",
          en: "Retries that diagnose and never hide",
        },
        paragraphs: {
          ar: [
            "إعادة محاولة واحدة في CI مع تتبّع أول فشل تصنيف عملي: نجاح بعد فشل يُبلَّغ متقلبًا في تقرير لا يمر صامتًا. إعادة محلية صفر تجبرك رؤية الفشل فورًا أثناء تطوير.",
            "إعادة محاولة كثيرة حتى نجاح سياسة إخفاء: عطل حقيقي متقطع يمر، وتقلّب يتجذر. قِس نسبة تقلّب واجعلها بوابة جودة كما في درس التغطية.",
          ],
          en: [
            "One retry in CI with first-failure trace is practical classification: pass after failure is reported flaky in the report, never passing silently. Zero local retries force you to see failure immediately during development.",
            "Many retries until green is a hiding policy: a real intermittent defect passes and flakiness entrenches. Measure flaky rate and gate on it, as in the coverage lesson.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// playwright.config.ts (مقتطف)\nexport default defineConfig({\n  retries: process.env.CI ? 1 : 0,\n  use: { trace: "on-first-retry" },\n  reporter: process.env.CI ? "github" : "list",\n});\n// نجاح بعد إعادة = متقلب مبلغ، لا نجاح صامت',
          explanation: {
            ar: "إعادة واحدة بتتبّع وتبليغ تقلّب صريح.",
            en: "One retry with trace and explicit flaky reporting.",
          },
          expectedOutput: "متقلبون مبلغون في تقرير CI بالاسم",
        },
      },
      {
        title: {
          ar: "عزل مؤقت بمالك وانتهاء",
          en: "Quarantine with owner and expiry",
        },
        paragraphs: {
          ar: [
            "اختبار متقلب يعطّل دمجات فريق كامل يُعزل من البوابة فورًا لكنه يعمل مجدولًا كل ليلة، بتذكرة ومالك وتاريخ انتهاء أسبوعين. إصلاح جذري يعيده للبوابة، وانتهاء بلا إصلاح قرار حذف أو تصعيد صريح لا نسيان.",
            "قائمة معزولين مرئية بمقاييس: عدد وأعمار ومالكون. عزل ينمو بلا حد مؤشر مجموعة تحتضر ثقةً.",
          ],
          en: [
            "A flaky test blocking a whole team's merges is quarantined from the gate immediately but keeps running scheduled nightly, with a ticket, owner, and two-week expiry. A root-cause fix returns it to the gate; expiry without fix is an explicit delete-or-escalate decision, not forgetting.",
            "A visible quarantine list with metrics: count, ages, owners. Unbounded quarantine growth signals a suite dying in trust.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'test.fixme("checkout with coupon @quarantine", async ({ page }) => {\n  // مالك: فريق الدفع — تذكرة QA-123 — انتهاء عزل: 2026-01-15\n  // سبب: سباق تطبيق كوبون، يعمل مجدولًا ليليًا حتى الإصلاح\n});',
          explanation: {
            ar: "عزل موثق بمالك وتذكرة وتاريخ انتهاء وسبب.",
            en: "Documented quarantine with owner, ticket, expiry, and cause.",
          },
          expectedOutput: "بوابة محررة وعزل مرئي لا منسي",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة تشغيل حتى نجاح إخفاء عطل",
            en: "Warning: rerunning until green hides defects",
          },
          body: {
            ar: "كل إعادة صامتة تعلّم الفريق تجاهل أحمر. بلّغ متقلبًا بالاسم وعالج سببه الجذري أو اعزله بمالك وانتهاء.",
            en: "Every silent rerun teaches the team to ignore red. Report flaky by name and fix its root cause or quarantine with owner and expiry.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة صامتة حتى نجاح",
          en: "Mistake: silent rerun until green",
        },
        body: {
          ar: "ثقة تموت وعطل متقطع يمر؛ بلّغ متقلبًا بالاسم دائمًا.",
          en: "Trust dies and intermittent defects pass; always report flaky by name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عزل بلا مالك أو انتهاء",
          en: "Mistake: quarantine without owner or expiry",
        },
        body: {
          ar: "حذف مقنّع وتغطية وهمية منسية؛ مالك وتذكرة وتاريخ قصير.",
          en: "Disguised deletion and forgotten imaginary coverage; owner, ticket, short date.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسمية عطل منتج تقلّبًا",
          en: "Mistake: labeling a product defect flaky",
        },
        body: {
          ar: "سباق خادم حقيقي يُخفى باسم مريح؛ استبعد عطل منتج أولًا.",
          en: "A real server race hidden under a comfortable name; exclude product defect first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إصلاح توقيت",
          en: "Exercise: fix timing",
        },
        prompt: {
          ar: "استبدل waitForTimeout(2000) قبل نقر زر دفع بادعاء ويب منتظر جاهزيته.",
          en: "Replace waitForTimeout(2000) before clicking a payment button with an awaiting web assertion of readiness.",
        },
        requirements: {
          ar: ["لا نوم ثابت.", "زر ظاهر ومفعّل قبل نقر."],
          en: ["No fixed sleep.", "Button visible and enabled before click."],
        },
        hint: {
          ar: "‏toBeEnabled‏ ادعاء ويب يعيد المحاولة.",
          en: "toBeEnabled is a retrying web assertion.",
        },
        solution: {
          language: "typescript",
          code: 'const pay = page.getByRole("button", { name: "ادفع الآن" });\nawait expect(pay).toBeEnabled();\nawait pay.click();',
          explanation: {
            ar: "انتظار شرط جاهزية محدد بدل زمن أعمى.",
            en: "Waiting for a specific readiness condition instead of blind time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة عزل موثقة",
          en: "Exercise: documented quarantine plan",
        },
        prompt: {
          ar: "اكتب خطة عزل اختبار متقلب: سبب مصنف ومالك وتذكرة وانتهاء وشرط عودة للبوابة.",
          en: "Write a quarantine plan for a flaky test: classified cause, owner, ticket, expiry, and gate-return condition.",
        },
        requirements: {
          ar: ["تشغيل مجدول أثناء العزل.", "عودة بعد تكرار ناجح مثبت."],
          en: [
            "Scheduled runs during quarantine.",
            "Return after proven repeated success.",
          ],
        },
        hint: {
          ar: "عشرون تكرارًا ناجحًا شرط عودة عملي.",
          en: "Twenty successful repetitions is a practical return condition.",
        },
        solution: {
          language: "markdown",
          code: "- الاختبار: checkout with coupon\n- السبب: سباق تطبيق كوبون (توقيت)\n- مالك: فريق الدفع، تذكرة QA-123، انتهاء: أسبوعان\n- أثناء العزل: تشغيل ليلي مجدول وتتبّع كل فشل\n- عودة للبوابة: إصلاح جذري + 20 تكرارًا ناجحًا",
          explanation: {
            ar: "عزل مؤقت مسؤول لا حذف منسي.",
            en: "Responsible temporary quarantine, not forgotten deletion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التقلّب يقتل الثقة قبل أن يهدر الزمن.",
      "صنّف سببًا: توقيت وحالة وبيانات وشبكة وترتيب.",
      "أعد إنتاج بتكرار وبذرة وتتبّع قبل إصلاح.",
      "عزل بمالك وانتهاء، وإعادة تبلّغ ولا تخفي.",
    ],
    takeawaysEn: [
      "Flakiness kills trust before it wastes time.",
      "Classify the cause: timing, state, data, network, order.",
      "Reproduce by repetition, seed, and trace before fixing.",
      "Quarantine with owner and expiry; retries report, never hide.",
    ],
    glossary: [
      {
        term: "Flaky Test",
        termAr: "الاختبار المتقلب",
        definition: {
          ar: "ينجح ويفشل على كود نفسه دون تغيير فيدمر الثقة.",
          en: "Passes and fails on the same code unchanged, destroying trust.",
        },
      },
      {
        term: "Quarantine",
        termAr: "العزل المؤقت",
        definition: {
          ar: "إخراج متقلب من بوابة دمج مؤقتًا بمالك وتاريخ انتهاء.",
          en: "Temporarily removing a flaky test from the merge gate with owner and expiry.",
        },
      },
      {
        term: "Root Cause",
        termAr: "السبب الجذري",
        definition: {
          ar: "أصل فشل حقيقي يعالج بدل إعادة تشغيل تخفيه.",
          en: "The true origin of failure, treated instead of reruns hiding it.",
        },
      },
      {
        term: "Retry",
        termAr: "إعادة المحاولة",
        definition: {
          ar: "تشغيل اختبار فاشل مجددًا لتصنيف تقلّب مع تبليغ صريح.",
          en: "Running a failed test again to classify flakiness with explicit reporting.",
        },
      },
    ],
    code: "تصنيف تقلّب من تتبّع فشل:\n- زر غير جاهز عند النقر ← توقيت: ادعاء ويب منتظر\n- سلة بمنتج غريب ← حالة مشتركة: عزل حساب\n- اسم طويل قصّ تخطيطًا ← بيانات: بذرة وحالة حدّية\n- 500 متقطع من خادم ← عطل منتج محتمل: حقّق أولًا",
    quiz: [
      {
        questionAr: "اختبار يفشل مرة من عشر على كود ثابت. أخطر أثر؟",
        questionEn:
          "A test fails once in ten on fixed code. Most dangerous effect?",
        optionsAr: [
          "زمن تشغيل أطول قليلًا فقط",
          "تقرير أطول بسطر واحد",
          "حاجة لخوادم أكثر حتمًا",
          "الفريق يتعلم تجاهل أحمر فيفوت عطلًا حقيقيًا",
        ],
        optionsEn: [
          "Slightly longer runtime only",
          "A report one line longer",
          "Certainly needing more servers",
          "The team learns to ignore red and misses a real defect",
        ],
        answer: 3,
        explanationAr: "الثقة عملة المجموعة الحقيقية.",
        explanationEn: "Trust is the suite's real currency.",
      },
      {
        questionAr: "تتبّع يري سلة بمنتج اختبار سابق. تصنيف وإصلاح؟",
        questionEn:
          "A trace shows a cart with a previous test's product. Classification and fix?",
        optionsAr: [
          "حالة مشتركة متسربة؛ عزل حساب وبيانات فريدة",
          "توقيت؛ نوم أطول قبل فحص سلة",
          "بيانات؛ بذرة Faker مختلفة",
          "شبكة؛ إعادة محاولة أكثر",
        ],
        optionsEn: [
          "Leaked shared state; isolate account and unique data",
          "Timing; longer sleep before checking cart",
          "Data; a different Faker seed",
          "Network; more retries",
        ],
        answer: 0,
        explanationAr: "العرض يشير لسبب جذري محدد.",
        explanationEn: "The symptom points to a specific root cause.",
      },
      {
        questionAr: "سياسة إعادة محاولة سليمة في CI؟",
        questionEn: "A sound CI retry policy?",
        optionsAr: [
          "إعادة حتى نجاح بصمت مهما تكرر",
          "إعادة واحدة بتتبّع وتبليغ متقلب بالاسم",
          "لا إعادة ولا تتبّع ولا تبليغ",
          "حذف أي اختبار يفشل مرة",
        ],
        optionsEn: [
          "Retry silently until green however often",
          "One retry with trace and flaky reported by name",
          "No retry, trace, or reporting",
          "Delete any test failing once",
        ],
        answer: 1,
        explanationAr: "إعادة تشخّص ولا تخفي.",
        explanationEn: "Retries diagnose, never hide.",
      },
      {
        questionAr: "عزل مؤقت بلا مالك ولا تاريخ انتهاء منذ سنة. الحكم؟",
        questionEn: "Quarantine with no owner or expiry for a year. Verdict?",
        optionsAr: [
          "عزل نموذجي صبور",
          "تغطية كاملة ما دام الكود موجودًا",
          "حذف مقنّع وتغطية وهمية؛ قرار إصلاح أو حذف صريح",
          "سياسة إعادة محاولة مثالية",
        ],
        optionsEn: [
          "Model patient quarantine",
          "Full coverage as long as code exists",
          "Disguised deletion and imaginary coverage; explicit fix-or-delete decision",
          "Ideal retry policy",
        ],
        answer: 2,
        explanationAr: "عزل مسؤول مؤقت بمالك وانتهاء قصير.",
        explanationEn:
          "Responsible quarantine is temporary with owner and short expiry.",
      },
    ],
  },
  {
    slug: "parallel-sharding-ci-github-actions",
    titleAr: "التوازي والتجزئة (Sharding) والتكامل المستمر بـGitHub Actions",
    titleEn:
      "Parallelism, sharding, and continuous integration with GitHub Actions",
    summaryAr:
      "إشارة سريعة موثوقة قبل الدمج: عمال متوازون وتجزئة مجموعة على أجهزة، سير عمل GitHub Actions بتخزين مؤقت ومتصفحات وآثار فشل، وبوابات حماية فرع تمنع دمج أحمر.",
    summaryEn:
      "A fast reliable signal before merge: parallel workers and suite sharding across machines, a GitHub Actions workflow with caching, browsers, and failure artifacts, and branch protection gates preventing red merges.",
    duration: "95 دقيقة",
    source: "https://playwright.dev/docs/ci",
    prerequisitesAr: [
      "مجموعة مستقرة وعزل بيانات وتقلّب مضبوط من الدروس السابقة.",
      "Git وفروع وطلبات دمج أساسية.",
    ],
    prerequisitesEn: [
      "A stable suite with data isolation and controlled flakiness from previous lessons.",
      "Git, branches, and pull requests basics.",
    ],
    objectivesAr: [
      "تشغيل اختبارات بعاملين متوازيين بأمان عزل بيانات.",
      "تجزئة مجموعة (Sharding) على أجهزة CI متوازية.",
      "كتابة سير عمل GitHub Actions بتثبيت وتخزين مؤقت.",
      "رفع آثار فشل: تتبّع ولقطات وتقرير عند الحاجة.",
      "حماية فرع رئيسي بفحوص مطلوبة قبل دمج.",
    ],
    objectivesEn: [
      "Run tests with parallel workers under safe data isolation.",
      "Shard a suite across parallel CI machines.",
      "Write a GitHub Actions workflow with install and caching.",
      "Upload failure artifacts: traces, screenshots, and report.",
      "Protect the main branch with required checks before merge.",
    ],
    explanationAr: [
      "التوازي (Parallelism) عمال متعددون على جهاز واحد، والتجزئة (Sharding) تقسيم مجموعة على أجهزة CI متعددة؛ معًا ينهاران زمن إشارة من ساعة لعشر دقائق. شرطهما عزل بيانات وحالة كامل، وإلا اشتريت سرعة بتقلّب.",
      "سير عمل GitHub Actions يثبّت اعتماديات بمخزن مؤقت (Cache) لقفل الحزم، ومتصفحات Playwright بمخزنها، ويشغّل طبقات بترتيب سريع أولًا: وحدة ثم تكامل ثم رحلات. فشل مبكر رخيص يوفّر زمن طبقات غالية.",
      "آثار الفشل (Artifacts) تتبّع ولقطات وتقرير HTML تُرفع عند فشل فقط وتبقى أيامًا معدودة؛ تشخيص CI دون إعادة إنتاج محلية عمياء. آثار ناجحة ضخمة دائمًا هدر تخزين وخصوصية.",
      "حماية الفرع (Branch Protection) تجعل فحوصًا خضراء شرط دمج لا اقتراحًا اجتماعيًا؛ أحمر يمنع دمجًا حتى إصلاح أو عزل موثق. بوابة بلا حماية فرع زينة يتجاوزها مستعجل.",
    ],
    explanationEn: [
      "Parallelism is multiple workers on one machine; sharding splits a suite across multiple CI machines; together they collapse signal time from an hour to ten minutes. Their condition is complete data and state isolation, else you buy speed with flakiness.",
      "A GitHub Actions workflow installs dependencies with a lockfile cache and Playwright browsers with their cache, running layers fast-first: unit, then integration, then journeys. Cheap early failure saves expensive layer time.",
      "Failure artifacts—traces, screenshots, HTML report—upload only on failure and persist a few days; CI diagnosis without blind local reproduction. Always uploading huge success artifacts wastes storage and privacy.",
      "Branch protection makes green checks a merge condition, not a social suggestion; red blocks merging until a fix or documented quarantine. A gate without branch protection is decoration a hurried person bypasses.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "سير عمل صغير: تثبيت وتشغيل وحدة عند كل دفع وطلب دمج.",
            "شرح سطرًا سطرًا: (1) اسم سير العمل Tests يظهر في فحوص طلب الدمج. (2) يعمل عند دفع وطلب دمج معًا. (3) قسم وظائف سير العمل. (4) وظيفة وحدة باسم unit. (5) تعمل على أحدث Ubuntu في GitHub. (6) خطوات الوظيفة المتسلسلة. (7) جلب كود المستودع عند الالتزام المفحوص. (8) تثبيت Node بإصدار مثبت ومخزن اعتماديات مؤقت. (9) خيارات Node: إصدار 22 وتخزين npm مؤقت. (10) تثبيت نظيف من قفل حزم بـnpm ci حتمي. (11) تشغيل اختبارات وحدة مرة واحدة برمز خروج للبوابة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small workflow: install and run unit tests on every push and pull request.",
            "Line by line: (1) Workflow name Tests shown in pull-request checks. (2) Runs on both push and pull request. (3) The workflow jobs section. (4) A unit job named unit. (5) Runs on GitHub's latest Ubuntu. (6) The job's sequential steps. (7) Check out repository code at the tested commit. (8) Install Node with a pinned version and dependency cache. (9) Node options: version 22 and npm caching. (10) Clean deterministic install from the lockfile with npm ci. (11) Run unit tests once with an exit code for the gate.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "name: Tests\non: [push, pull_request]\njobs:\n  unit:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run test:run",
          explanation: {
            ar: "أصغر سير عمل CI حتمي بتخزين مؤقت.",
            en: "Smallest deterministic CI workflow with caching.",
          },
          expectedOutput: "فحص Tests أخضر على طلب الدمج",
        },
      },
      {
        title: {
          ar: "تجزئة رحلات على أجهزة متوازية",
          en: "Sharding journeys across parallel machines",
        },
        paragraphs: {
          ar: [
            "مصفوفة أجهزة بأربعة أجزاء، كل جهاز يشغّل ربع رحلات بـ--shard=i/4، وتقارير جزئية تدمج تقريرًا واحدًا. توازن أجزاء بزمن تاريخي لا عدد ملفات، فملف ثقيل واحد يطيل جزءه.",
            "تجزئة بلا عزل بيانات تصادم حسابات وقواعد مشتركة؛ معرف جزء وعامل في بيانات مصنوعة شرط سرعة آمنة.",
          ],
          en: [
            "A four-machine matrix, each running a quarter of journeys with --shard=i/4, partial reports merged into one. Balance shards by historical time, not file count, since one heavy file lengthens its shard.",
            "Sharding without data isolation collides shared accounts and databases; shard and worker identifiers in fabricated data are the safe-speed condition.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "strategy:\n  matrix:\n    shard: [1, 2, 3, 4]\nsteps:\n  - run: npx playwright install --with-deps chromium\n  - run: npx playwright test --shard=${{ matrix.shard }}/4",
          explanation: {
            ar: "أربعة أجزاء متوازية كل بربع الرحلات.",
            en: "Four parallel shards each with a quarter of journeys.",
          },
          expectedOutput: "زمن رحلات يقترب من ربع التسلسلي",
        },
        table: {
          title: {
            ar: "قرار: أين يعمل هذا الفحص؟",
            en: "Decision: where does this check run?",
          },
          headers: {
            ar: ["الفحص", "الموضع", "لماذا"],
            en: ["Check", "Placement", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وحدة وأنواع",
                "بوابة دمج أولًا",
                "رخيص سريع يفشل مبكرًا",
              ],
              cellsEn: [
                "Unit and types",
                "Merge gate first",
                "Cheap and fast, fails early",
              ],
            },
            {
              cellsAr: [
                "رحلات حرجة",
                "بوابة دمج مجزأة",
                "إشارة كاملة بزمن معقول",
              ],
              cellsEn: [
                "Critical journeys",
                "Sharded merge gate",
                "Complete signal in reasonable time",
              ],
            },
            {
              cellsAr: [
                "متصفحات كلها وطفرات",
                "ليلي مجدول",
                "عميق بطيء لا يعطّل دمجًا",
              ],
              cellsEn: [
                "All browsers and mutation",
                "Nightly scheduled",
                "Deep and slow, blocks no merge",
              ],
            },
            {
              cellsAr: ["تتبّع فشل", "أثر عند فشل فقط", "تشخيص دون هدر تخزين"],
              cellsEn: [
                "Failure trace",
                "Artifact on failure only",
                "Diagnosis without storage waste",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "آثار فشل وتقرير مدمج",
          en: "Failure artifacts and merged report",
        },
        paragraphs: {
          ar: [
            "عند فشل جزء تُرفع تتبّعاته ولقطاته وتقريره آثارًا بأيام احتفاظ قصيرة، فيشخّص مطور من رابط طلب الدمج مباشرة. تقرير مدمج من أجزاء يعرض مجموعة كاملة لا أربعة تقارير متناثرة.",
            "آثار فيها بيانات اختبار مصنوعة فقط؛ لقطة بيئة حقيقية أو حالة مصادقة في أثر تسريب يجب منعه بتصميم بيئة.",
          ],
          en: [
            "When a shard fails, its traces, screenshots, and report upload as artifacts with short retention, so a developer diagnoses from the pull-request link directly. A merged report from shards shows one whole suite, not four scattered reports.",
            "Artifacts hold fabricated test data only; a real-environment screenshot or auth state in an artifact is a leak prevented by environment design.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "- uses: actions/upload-artifact@v4\n  if: failure()\n  with:\n    name: playwright-traces-${{ matrix.shard }}\n    path: test-results/\n    retention-days: 7",
          explanation: {
            ar: "آثار تتبّع عند فشل فقط باحتفاظ أسبوع.",
            en: "Trace artifacts only on failure, retained one week.",
          },
          expectedOutput: "تشخيص فشل CI من رابط طلب الدمج",
        },
      },
      {
        title: {
          ar: "بوابات وحماية فرع وترتيب طبقات",
          en: "Gates, branch protection, and layer order",
        },
        paragraphs: {
          ar: [
            "طبقات بترتيب كلفة: تنسيق وأنواع ووحدة دقائق، تكامل، ثم رحلات مجزأة. فشل رخيص مبكر يلغي غاليًا لاحقًا فيوفر زمنًا ومال CI. فحوص مطلوبة في حماية فرع رئيسي تمنع دمج أحمر ولو وافق مراجع.",
            "تشغيل مجدول ليلي بمجموعة كاملة ومتصفحات كلها وطفرات وحدات حرجة؛ بوابة دمج سريعة وفحص عميق ليلي توازن سرعة وعمق.",
          ],
          en: [
            "Layers ordered by cost: format, types, and unit in minutes; integration; then sharded journeys. Cheap early failure cancels expensive later work, saving CI time and money. Required checks in main-branch protection block red merges even if a reviewer approves.",
            "A nightly scheduled run with the full suite, all browsers, and critical-module mutation; a fast merge gate plus deep nightly check balances speed and depth.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'on:\n  pull_request:\n  schedule:\n    - cron: "0 2 * * *" # فحص ليلي عميق\n# حماية فرع: فحوص unit وintegration وe2e مطلوبة قبل دمج',
          explanation: {
            ar: "بوابة دمج سريعة وفحص ليلي عميق مجدول.",
            en: "Fast merge gate and scheduled deep nightly check.",
          },
          expectedOutput: "أحمر يمنع دمجًا فعليًا لا اجتماعيًا",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توازٍ بلا عزل شراء تقلّب",
            en: "Warning: parallelism without isolation buys flakiness",
          },
          body: {
            ar: "عمال وأجزاء يتشاركون حسابًا أو قاعدة يتصادمون عشوائيًا. عزل بيانات شرط سرعة، لا تحسين لاحق.",
            en: "Workers and shards sharing an account or database collide randomly. Data isolation is a speed condition, not a later improvement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توازٍ بحالة مشتركة",
          en: "Mistake: parallelism with shared state",
        },
        body: {
          ar: "تصادم حسابات وقواعد تقلّب عشوائي؛ عزل لكل عامل وجزء.",
          en: "Account and database collisions flake randomly; isolate per worker and shard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة بلا حماية فرع",
          en: "Mistake: a gate without branch protection",
        },
        body: {
          ar: "مستعجل يدمج أحمر اجتماعيًا؛ فحوص مطلوبة تمنع فعليًا.",
          en: "A hurried person merges red socially; required checks block actually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: آثار ضخمة دائمًا",
          en: "Mistake: huge artifacts always",
        },
        body: {
          ar: "تخزين وخصوصية مهدوران؛ عند فشل فقط وباحتفاظ قصير.",
          en: "Storage and privacy wasted; on failure only with short retention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تجزئة بجزأين",
          en: "Exercise: two-way sharding",
        },
        prompt: {
          ar: "عدّل مصفوفة تجزئة لجزأين واشرح توازن زمن لا عدد ملفات.",
          en: "Adjust a sharding matrix to two shards and explain balancing by time, not file count.",
        },
        requirements: {
          ar: ["مصفوفة [1,2] وshard i/2.", "توازن بزمن تاريخي."],
          en: ["Matrix [1,2] and shard i/2.", "Balance by historical time."],
        },
        hint: {
          ar: "ملف رحلات ثقيل يطيل جزأه وحده.",
          en: "One heavy journey file lengthens its shard alone.",
        },
        solution: {
          language: "yaml",
          code: "strategy:\n  matrix:\n    shard: [1, 2]\nsteps:\n  - run: npx playwright test --shard=${{ matrix.shard }}/2",
          explanation: {
            ar: "جزآن متوازيان متوازنان بزمن فعلي.",
            en: "Two parallel shards balanced by actual time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترتيب طبقات سير عمل",
          en: "Exercise: workflow layer order",
        },
        prompt: {
          ar: "رتّب وظائف: رحلات ووحدة وأنواع وتكامل بكلفة تصاعدية وبرّر إلغاء غالٍ عند فشل رخيص.",
          en: "Order jobs—journeys, unit, types, integration—by rising cost and justify cancelling expensive work on cheap failure.",
        },
        requirements: {
          ar: ["اعتماديات needs بين وظائف.", "فشل مبكر يوفّر زمن CI."],
          en: [
            "needs dependencies between jobs.",
            "Early failure saves CI time.",
          ],
        },
        hint: {
          ar: "أنواع ووحدة أولًا ثم تكامل ثم رحلات.",
          en: "Types and unit first, then integration, then journeys.",
        },
        solution: {
          language: "yaml",
          code: 'jobs:\n  fast: { runs-on: ubuntu-latest, steps: [{ run: "npm run type-check && npm run test:run" }] }\n  integration: { needs: fast, runs-on: ubuntu-latest, steps: [{ run: "npm run test:integration" }] }\n  e2e: { needs: integration, runs-on: ubuntu-latest, steps: [{ run: "npx playwright test" }] }',
          explanation: {
            ar: "طبقات كلفة متصاعدة باعتماديات صريحة.",
            en: "Rising-cost layers with explicit dependencies.",
          },
        },
      },
    ],
    takeawaysAr: [
      "توازٍ وتجزئة ينهاران زمن إشارة بشرط عزل كامل.",
      "سير عمل حتمي بتخزين مؤقت وطبقات رخيصة أولًا.",
      "آثار فشل فقط لتشخيص من طلب الدمج.",
      "حماية فرع تجعل أخضر شرط دمج فعليًا.",
    ],
    takeawaysEn: [
      "Parallelism and sharding collapse signal time under complete isolation.",
      "Deterministic workflow with caching and cheap layers first.",
      "Failure-only artifacts for diagnosis from the pull request.",
      "Branch protection makes green an actual merge condition.",
    ],
    glossary: [
      {
        term: "Sharding",
        termAr: "التجزئة",
        definition: {
          ar: "تقسيم مجموعة اختبارات على أجهزة متوازية كل بجزء.",
          en: "Splitting a test suite across parallel machines, each with a shard.",
        },
      },
      {
        term: "Continuous Integration",
        termAr: "التكامل المستمر",
        definition: {
          ar: "تشغيل فحوص آلية عند كل دفع وطلب دمج بإشارة سريعة.",
          en: "Running automated checks on every push and pull request with fast signal.",
        },
      },
      {
        term: "Artifact",
        termAr: "الأثر",
        definition: {
          ar: "ملفات محفوظة من تشغيل CI كتتبّع وتقرير لتشخيص فشل.",
          en: "Files saved from a CI run like traces and reports for failure diagnosis.",
        },
      },
      {
        term: "Branch Protection",
        termAr: "حماية الفرع",
        definition: {
          ar: "قواعد تمنع دمجًا دون فحوص مطلوبة خضراء ومراجعة.",
          en: "Rules blocking merge without required green checks and review.",
        },
      },
    ],
    code: "strategy:\n  matrix:\n    shard: [1, 2, 3, 4]\nsteps:\n  - run: npx playwright install --with-deps chromium\n  - run: npx playwright test --shard=${{ matrix.shard }}/4",
    quiz: [
      {
        questionAr: "مجموعة رحلات ساعة تعطل دمجات. حل متوازن؟",
        questionEn: "An hour-long journey suite blocks merges. Balanced fix?",
        optionsAr: [
          "توازٍ وتجزئة بعزل بيانات وحرج فقط في بوابة",
          "حذف رحلات حرجة كلها",
          "إعادة محاولة حتى نجاح أسرع",
          "تشغيلها يدويًا عند إصدار فقط",
        ],
        optionsEn: [
          "Parallelism and sharding with data isolation, critical only in the gate",
          "Delete all critical journeys",
          "Retry until faster green",
          "Run manually only at release",
        ],
        answer: 0,
        explanationAr: "سرعة بعزل وتركيز لا بحذف حارس.",
        explanationEn: "Speed by isolation and focus, not deleting the guard.",
      },
      {
        questionAr:
          "عمال متوازون يتشاركون حساب سلة واحدًا فيتقلبون. الشرط الناقص؟",
        questionEn:
          "Parallel workers share one cart account and flake. Missing condition?",
        optionsAr: [
          "خوادم أقوى فقط",
          "عزل بيانات وحساب لكل عامل أو اختبار",
          "نوم أطول بين اختبارات",
          "إلغاء توازٍ نهائيًا بلا بديل",
        ],
        optionsEn: [
          "Stronger servers only",
          "Data and account isolation per worker or test",
          "Longer sleep between tests",
          "Abolish parallelism with no alternative",
        ],
        answer: 1,
        explanationAr: "حالة مشتركة قابلة للتعديل عدو توازٍ.",
        explanationEn: "Shared mutable state is parallelism's enemy.",
      },
      {
        questionAr: "أين ترفع تتبّعات فشل CI؟",
        questionEn: "Where do CI failure traces upload?",
        optionsAr: [
          "مستودع كود دائمًا بكل تشغيل",
          "لا مكان، يعاد إنتاج محليًا عمياء",
          "آثار عند فشل فقط باحتفاظ قصير لتشخيص طلب دمج",
          "بريد فريق كامل بمرفقات ضخمة",
        ],
        optionsEn: [
          "Code repository always, every run",
          "Nowhere; blind local reproduction",
          "Artifacts on failure only with short retention for pull-request diagnosis",
          "Whole-team email with huge attachments",
        ],
        answer: 2,
        explanationAr: "تشخيص متاح دون هدر أو تسريب.",
        explanationEn: "Diagnosis available without waste or leak.",
      },
      {
        questionAr: "فحوص حمراء ودُمج طلب بموافقة مراجع مستعجل. الناقص؟",
        questionEn:
          "Checks red yet a pull request merged with a hurried reviewer's approval. What is missing?",
        optionsAr: [
          "اختبارات أكثر بلا بوابة",
          "تقرير أجمل لونًا",
          "إعادة محاولة تلقائية حتى أخضر",
          "حماية فرع بفحوص مطلوبة تمنع دمج أحمر فعليًا",
        ],
        optionsEn: [
          "More tests without a gate",
          "A prettier-colored report",
          "Automatic retry until green",
          "Branch protection with required checks actually blocking red merges",
        ],
        answer: 3,
        explanationAr: "بوابة بلا حماية اقتراح اجتماعي.",
        explanationEn: "A gate without protection is a social suggestion.",
      },
    ],
  },
  {
    slug: "reporting-traces-debugging-observability",
    titleAr:
      "التقارير والتتبّع والتشخيص: رؤية مجموعة (Suite Observability) بلا تخمين",
    titleEn:
      "Reporting, traces, and debugging: suite observability without guessing",
    summaryAr:
      "تقارير HTML وJUnit وAllure، خطوات مسماة ومرفقات، تشخيص محلي بوضع واجهة ومفتش، مقاييس مجموعة من زمن وتقلّب وبطء، وتحويل فشل إلى تذكرة قابلة لإعادة إنتاج.",
    summaryEn:
      "HTML, JUnit, and Allure reports; named steps and attachments; local debugging with UI mode and inspector; suite metrics for duration, flakiness, and slowness; and turning a failure into a reproducible ticket.",
    duration: "85 دقيقة",
    source: "https://playwright.dev/docs/test-reporters",
    prerequisitesAr: [
      "CI وتجزئة وتقلّب من الدروس السابقة.",
      "قراءة تقارير وتتبّع Playwright.",
    ],
    prerequisitesEn: [
      "CI, sharding, and flakiness from previous lessons.",
      "Reading Playwright reports and traces.",
    ],
    objectivesAr: [
      "اختيار مراسلين: HTML بشري وJUnit آلي وAllure تاريخي.",
      "تسمية خطوات اختبار ومرفقات تشخيص مفيدة.",
      "تشخيص محلي بوضع واجهة ومفتش وتتبّع.",
      "قياس مجموعة: أبطأ اختبارات وتقلّب وزمن إشارة.",
      "كتابة تذكرة فشل قابلة لإعادة إنتاج بأدلة.",
    ],
    objectivesEn: [
      "Choose reporters: human HTML, machine JUnit, historical Allure.",
      "Name test steps and useful diagnostic attachments.",
      "Debug locally with UI mode, inspector, and trace.",
      "Measure the suite: slowest tests, flakiness, signal time.",
      "Write a reproducible failure ticket with evidence.",
    ],
    explanationAr: [
      "المراسل (Reporter) يحوّل نتائج لجمهور: HTML تفاعلي لبشر بتتبّع ولقطات، وJUnit XML لأدوات CI ولوحات، وAllure لتاريخ واتجاهات عبر تشغيلات. مراسل واحد لكل جمهور، لا تقرير واحد يحاول إرضاء الجميع فيفشل.",
      "خطوات مسماة (Test Steps) داخل رحلة طويلة تقسمها مراحل مقروءة في تقرير: تسجيل دخول، إضافة سلة، دفع. فشل يشير لمرحلة لا لاختبار ثلاثين سطرًا غامضًا. مرفقات كاستجابة API أو حالة سلة ترفق أدلة لا أسرارًا.",
      "تشخيص محلي بوضع واجهة (UI Mode) يعيد خطوات زمنيًا ويرى DOM وشبكة كل خطوة، ومفتش (Inspector) يوقف عند سطر ويجرب محددات حية. تخمين من سجل نصي آخر ملاذ لا أول أداة.",
      "رؤية مجموعة (Observability) مقاييس اتجاه: زمن إشارة، أبطأ عشرة اختبارات، نسبة تقلّب، وعزل مؤقت وأعماره. مجموعة بلا مقاييس تتدهور صامتة حتى تصبح عبئًا يحذفه فريق محبط.",
    ],
    explanationEn: [
      "A reporter translates results for an audience: interactive HTML for humans with traces and screenshots, JUnit XML for CI tools and dashboards, Allure for history and trends across runs. One reporter per audience, not one report trying to please everyone and failing.",
      "Named test steps divide a long journey into readable report phases: login, add to cart, pay. Failure points at a phase, not a vague thirty-line test. Attachments like an API response or cart state attach evidence, never secrets.",
      "Local debugging with UI mode replays steps in time, seeing each step's DOM and network; the inspector pauses at a line and tries locators live. Guessing from a text log is the last resort, not the first tool.",
      "Suite observability is trend metrics: signal time, ten slowest tests, flaky rate, quarantine count and ages. A suite without metrics decays silently until it becomes a burden a frustrated team deletes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "رحلة بخطوات مسماة تظهر مراحلها في تقرير HTML عند فشل.",
            "شرح سطرًا سطرًا: (1) نستورد test وexpect من Playwright. (2) سطر فارغ. (3) اختبار رحلة شراء ضيف كاملة. (4) خطوة مسماة: إضافة منتج للسلة مرحلة تقرير مستقلة. (5) انتقال لصفحة منتجات داخل الخطوة. (6) نقر زر إضافة بدوره واسمه. (7) إغلاق خطوة الإضافة. (8) خطوة مسماة ثانية: دفع وتأكيد. (9) انتقال لإتمام شراء برابط دوره واسمه. (10) تأكيد طلب ظاهر بادعاء ويب منتظر. (11) إغلاق خطوة الدفع. (12) إغلاق الاختبار؛ فشل يشير لمرحلته بالاسم.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A journey with named steps whose phases appear in the HTML report on failure.",
            "Line by line: (1) Import test and expect from Playwright. (2) A blank line. (3) A complete guest purchase journey test. (4) Named step: add product to cart as an independent report phase. (5) Navigate to products inside the step. (6) Click the add button by role and name. (7) Close the add step. (8) Second named step: pay and confirm. (9) Go to checkout by link role and name. (10) Order confirmation visible via awaiting web assertion. (11) Close the pay step. (12) Close the test; failure points at its phase by name.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { expect, test } from "@playwright/test";\n\ntest("guest completes purchase", async ({ page }) => {\n  await test.step("add product to cart", async () => {\n    await page.goto("/products");\n    await page.getByRole("button", { name: "أضف كتاب TypeScript إلى السلة" }).click();\n  });\n  await test.step("pay and confirm", async () => {\n    await page.getByRole("link", { name: "إتمام الشراء" }).click();\n    await expect(page.getByText("تم تأكيد الطلب")).toBeVisible();\n  });\n});',
          explanation: {
            ar: "خطوات مسماة تقسم رحلة لمراحل تقرير مقروءة.",
            en: "Named steps dividing a journey into readable report phases.",
          },
          expectedOutput: "تقرير بمرحلتين وفشل يشير لمرحلته",
        },
      },
      {
        title: {
          ar: "مراسلون لجماهير مختلفة",
          en: "Reporters for different audiences",
        },
        paragraphs: {
          ar: [
            "HTML محلي وCI لتشخيص بشر، وJUnit لدمج أدوات ولوحات، وAllure لتاريخ اتجاهات وتقلّب عبر أسابيع. تهيئة واحدة تجمعها، وكل جمهور يقرأ صيغته دون تحويل يدوي.",
            "تقرير بلا تتبّع فشل نصف تشخيص؛ اربط مراسل HTML بآثار تتبّع ولقطات محفوظة عند فشل فقط.",
          ],
          en: [
            "HTML locally and in CI for human diagnosis, JUnit for tool and dashboard integration, Allure for trend and flakiness history across weeks. One configuration combines them; each audience reads its format without manual conversion.",
            "A report without failure traces is half a diagnosis; link the HTML reporter to trace and screenshot artifacts saved on failure only.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// playwright.config.ts (مقتطف)\nreporter: [\n  ["html", { open: "never" }],\n  ["junit", { outputFile: "test-results/junit.xml" }],\n  ["allure-playwright"],\n],',
          explanation: {
            ar: "ثلاثة مراسلين لبشر وآلات وتاريخ اتجاهات.",
            en: "Three reporters for humans, machines, and trend history.",
          },
          expectedOutput: "تقارير بشرية وآلية وتاريخية من تشغيل واحد",
        },
        table: {
          title: {
            ar: "قرار: أي تقرير أو أداة لهذا الجمهور؟",
            en: "Decision: which report or tool for this audience?",
          },
          headers: {
            ar: ["الجمهور أو الحاجة", "الأداة", "لماذا"],
            en: ["Audience or need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["مطور يشخّص فشلًا", "HTML وتتبّع", "خطوات ولقطات وشبكة"],
              cellsEn: [
                "Developer diagnosing failure",
                "HTML and trace",
                "Steps, screenshots, network",
              ],
            },
            {
              cellsAr: ["لوحة CI آلية", "JUnit XML", "صيغة أدوات قياسية"],
              cellsEn: [
                "Automated CI dashboard",
                "JUnit XML",
                "Standard tool format",
              ],
            },
            {
              cellsAr: [
                "اتجاه تقلّب أسابيع",
                "Allure تاريخي",
                "مقارنة تشغيلات عبر زمن",
              ],
              cellsEn: [
                "Flakiness trend over weeks",
                "Historical Allure",
                "Run comparison across time",
              ],
            },
            {
              cellsAr: ["محدد جديد حي", "مفتش Inspector", "تجربة على صفحة حية"],
              cellsEn: ["New live locator", "Inspector", "Try on a live page"],
            },
          ],
        },
      },
      {
        title: {
          ar: "تشخيص محلي: واجهة ومفتش وتتبّع",
          en: "Local debugging: UI mode, inspector, and trace",
        },
        paragraphs: {
          ar: [
            "وضع واجهة يعيد خطوات اختبار زمنيًا بلقطة وDOM وشبكة لكل خطوة، فيرى مطور زرًا مغطى أو طلبًا فاشلًا دون إعادة تشغيل عمياء. مفتش يوقف تنفيذًا ويجرب محددات على صفحة حية قبل كتابتها كودًا.",
            "تتبّع CI يفتح محليًا بالأداة نفسها؛ مشهد فشل خادم يعاد على جهاز مطور بلا بيئة مطابقة مستحيلة.",
          ],
          en: [
            "UI mode replays test steps in time with screenshot, DOM, and network per step, so a developer sees a covered button or failed request without blind reruns. The inspector pauses execution and tries locators on a live page before writing them as code.",
            "A CI trace opens locally with the same tool; a server failure scene replays on a developer machine without an impossible identical environment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx playwright test --ui                 # إعادة خطوات زمنية تفاعلية\nnpx playwright test --debug              # مفتش وإيقاف وتجربة محددات\nnpx playwright show-trace trace.zip      # تتبّع CI محليًا",
          explanation: {
            ar: "ثلاث أدوات تشخيص بلا تخمين سجلات.",
            en: "Three diagnosis tools without log guessing.",
          },
          expectedOutput: "سبب فشل مرئي خطوة بخطوة",
        },
      },
      {
        title: {
          ar: "مقاييس مجموعة واتجاهات تدهور",
          en: "Suite metrics and decay trends",
        },
        paragraphs: {
          ar: [
            "لوحة مجموعة أسبوعية: زمن إشارة، أبطأ عشرة، تقلّب، عزل وأعمار، وأعطال هاربة. اتجاه صاعد بطء أو تقلّب يعالج صغيرًا قبل أن يصبح مجموعة ساعة لا يثق بها أحد.",
            "مالك مجموعة دوري يراجع مقاييس ويحذف اختبارات بلا قيمة ويصلح بطيئة؛ مجموعة بلا مالك تتضخم وتتدهور بلا قرار.",
          ],
          en: [
            "A weekly suite dashboard: signal time, ten slowest, flakiness, quarantine and ages, escaped defects. A rising slowness or flakiness trend is treated small before becoming an hour-long suite nobody trusts.",
            "A rotating suite owner reviews metrics, deletes valueless tests, and fixes slow ones; an ownerless suite bloats and decays without decisions.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "لوحة مجموعة أسبوعية:\n- زمن إشارة دمج: 9 دقائق (هدف < 10)\n- أبطأ اختبار: شراء دولي 48 ثانية\n- تقلّب: 0.6% (هدف < 1%)\n- عزل مؤقت: اختباران، أقدمهما 9 أيام",
          explanation: {
            ar: "مقاييس اتجاه بأهداف ومالك مراجعة دوري.",
            en: "Trend metrics with targets and a periodic review owner.",
          },
          expectedOutput: "تدهور مرئي صغيرًا قبل أن يكبر",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مرفق دليل لا سر",
            en: "Tip: attach evidence, not secrets",
          },
          body: {
            ar: "أرفق استجابة API مصنوعة وحالة سلة لتقرير، ولا ترفق رموز مصادقة أو بيانات شخصية حقيقية أبدًا.",
            en: "Attach a fabricated API response and cart state to a report; never attach auth tokens or real personal data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير نجاح/فشل فقط",
          en: "Mistake: pass/fail-only reporting",
        },
        body: {
          ar: "بلا خطوات وتتبّع يصبح تشخيص تخمينًا؛ مراحل مسماة وأدلة فشل.",
          en: "Without steps and trace, diagnosis is guessing; named phases and failure evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرفقات بأسرار",
          en: "Mistake: attachments with secrets",
        },
        body: {
          ar: "رموز وبيانات حقيقية في تقارير مشتركة تسريب؛ مصنوعة ومنقاة فقط.",
          en: "Tokens and real data in shared reports leak; fabricated and scrubbed only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجموعة بلا مقاييس أو مالك",
          en: "Mistake: a suite without metrics or owner",
        },
        body: {
          ar: "بطء وتقلّب يتدهوران صامتًا حتى حذف محبط؛ لوحة ومالك دوري.",
          en: "Slowness and flakiness decay silently until frustrated deletion; dashboard and rotating owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطوات رحلة إرجاع",
          en: "Exercise: return journey steps",
        },
        prompt: {
          ar: "قسّم رحلة إرجاع منتج لثلاث خطوات مسماة: فتح طلب وطلب إرجاع وتأكيد.",
          en: "Divide a product-return journey into three named steps: open order, request return, confirm.",
        },
        requirements: {
          ar: ["خطوة لكل مرحلة تقرير.", "ادعاء تأكيد أخير منتظر."],
          en: [
            "A step per report phase.",
            "Final awaiting confirmation assertion.",
          ],
        },
        hint: {
          ar: "على نمط خطوات مثال الدرس.",
          en: "Following the lesson example's step pattern.",
        },
        solution: {
          language: "typescript",
          code: 'await test.step("open order", async () => { await page.goto("/orders/1"); });\nawait test.step("request return", async () => {\n  await page.getByRole("button", { name: "طلب إرجاع" }).click();\n});\nawait test.step("confirm return", async () => {\n  await expect(page.getByText("تم استلام طلب الإرجاع")).toBeVisible();\n});',
          explanation: {
            ar: "مراحل إرجاع مقروءة في تقرير فشل.",
            en: "Readable return phases in a failure report.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تذكرة فشل قابلة لإعادة",
          en: "Exercise: reproducible failure ticket",
        },
        prompt: {
          ar: "اكتب تذكرة فشل: اختبار وبيئة وبذرة وتتبّع وخطوات إعادة ومتوقع وفعلي.",
          en: "Write a failure ticket: test, environment, seed, trace, reproduction steps, expected and actual.",
        },
        requirements: {
          ar: ["أدلة مرفقة بلا أسرار.", "تكرار يثبت تقلّبًا أو ثباتًا."],
          en: [
            "Attached evidence without secrets.",
            "Repetition proving flaky or consistent.",
          ],
        },
        hint: {
          ar: "من يعيد الإنتاج من التذكرة وحده نجح كاتبها.",
          en: "If someone reproduces from the ticket alone, its writer succeeded.",
        },
        solution: {
          language: "markdown",
          code: "- الاختبار: guest completes purchase (Chromium، CI)\n- بذرة بيانات: 20260101، تكرار: 3 فشل من 20\n- تتبّع: رابط أثر CI، لقطة خطوة دفع\n- إعادة: npx playwright test checkout --repeat-each=20\n- متوقع: تأكيد طلب، فعلي: زر دفع مغطى بنافذة كوبون",
          explanation: {
            ar: "تذكرة يعيد منها غيرك الفشل دون سؤالك.",
            en: "A ticket from which others reproduce the failure without asking you.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراسل لكل جمهور: بشر وآلات وتاريخ اتجاهات.",
      "خطوات مسماة ومرفقات أدلة بلا أسرار.",
      "واجهة ومفتش وتتبّع تشخيص بلا تخمين.",
      "مقاييس ومالك يمنعان تدهور مجموعة صامتًا.",
    ],
    takeawaysEn: [
      "A reporter per audience: humans, machines, trend history.",
      "Named steps and evidence attachments without secrets.",
      "UI mode, inspector, and trace diagnose without guessing.",
      "Metrics and an owner prevent silent suite decay.",
    ],
    glossary: [
      {
        term: "Reporter",
        termAr: "المراسل",
        definition: {
          ar: "محول نتائج اختبار لصيغة جمهور: HTML أو JUnit أو تاريخ.",
          en: "A converter of test results to an audience format: HTML, JUnit, or history.",
        },
      },
      {
        term: "Test Step",
        termAr: "خطوة الاختبار",
        definition: {
          ar: "مرحلة مسماة داخل رحلة تظهر مستقلة في تقرير.",
          en: "A named phase inside a journey appearing independently in a report.",
        },
      },
      {
        term: "UI Mode",
        termAr: "وضع الواجهة",
        definition: {
          ar: "تشغيل تفاعلي يعيد خطوات اختبار زمنيًا بـDOM وشبكة.",
          en: "Interactive running replaying test steps in time with DOM and network.",
        },
      },
      {
        term: "Observability",
        termAr: "قابلية الملاحظة",
        definition: {
          ar: "مقاييس واتجاهات تكشف صحة مجموعة وتدهورها مبكرًا.",
          en: "Metrics and trends revealing suite health and decay early.",
        },
      },
    ],
    code: '// playwright.config.ts (مقتطف)\nreporter: [\n  ["html", { open: "never" }],\n  ["junit", { outputFile: "test-results/junit.xml" }],\n  ["allure-playwright"],\n],',
    quiz: [
      {
        questionAr: "فشل رحلة ثلاثين سطرًا بلا مراحل في تقرير. التحسين؟",
        questionEn:
          "A thirty-line journey fails with no phases in the report. Improvement?",
        optionsAr: [
          "تقرير أطول بسجلات خام فقط",
          "خطوات مسماة تقسمها مراحل وتتبّع فشل مرفق",
          "حذف رحلة واستبدالها بلقطة",
          "إعادة محاولة أكثر بصمت",
        ],
        optionsEn: [
          "A longer report of raw logs only",
          "Named steps dividing it into phases plus an attached failure trace",
          "Delete the journey, replace with a screenshot",
          "More silent retries",
        ],
        answer: 1,
        explanationAr: "مرحلة مسماة تشير لموضع كسر فورًا.",
        explanationEn:
          "A named phase points at the break location immediately.",
      },
      {
        questionAr: "لوحة CI تحتاج نتائج آلية وتاريخ تقلّب أسابيع. مراسلان؟",
        questionEn:
          "A CI dashboard needs machine results and weeks of flakiness history. Reporters?",
        optionsAr: [
          "HTML وحده لكل جمهور قسرًا",
          "سجل نصي يقرأه بشر فقط",
          "JUnit للآلات وAllure لتاريخ اتجاهات",
          "لقطات شاشة بلا بيانات",
        ],
        optionsEn: [
          "HTML alone forced on every audience",
          "A text log only humans read",
          "JUnit for machines and Allure for trend history",
          "Screenshots without data",
        ],
        answer: 2,
        explanationAr: "صيغة لكل جمهور وحاجة.",
        explanationEn: "A format per audience and need.",
      },
      {
        questionAr: "مجموعة تبطأ وتتقلب تدريجيًا بلا انتباه. الناقص؟",
        questionEn:
          "A suite gradually slows and flakes unnoticed. What is missing?",
        optionsAr: [
          "اختبارات أكثر بلا قياس",
          "خوادم أسرع تخفي كل شيء",
          "حذف تقارير لتقليل ضجيج",
          "مقاييس اتجاه ومالك دوري يراجع ويعالج صغيرًا",
        ],
        optionsEn: [
          "More tests without measurement",
          "Faster servers hiding everything",
          "Deleting reports to reduce noise",
          "Trend metrics and a rotating owner reviewing and treating small",
        ],
        answer: 3,
        explanationAr: "تدهور مرئي مبكرًا يعالج رخيصًا.",
        explanationEn: "Early visible decay is treated cheaply.",
      },
      {
        questionAr: "مرفق تقرير فيه رمز مصادقة جلسة. الحكم؟",
        questionEn:
          "A report attachment contains a session auth token. Verdict?",
        optionsAr: [
          "تسريب اعتماد؛ أدلة مصنوعة منقاة فقط",
          "تشخيص أغنى يستحق المخاطرة",
          "آمن إن كان تقريرًا داخليًا فقط",
          "مطلوب لإعادة إنتاج فشل",
        ],
        optionsEn: [
          "Credential leak; fabricated scrubbed evidence only",
          "Richer diagnosis worth the risk",
          "Safe if merely an internal report",
          "Required to reproduce failure",
        ],
        answer: 0,
        explanationAr: "أدلة بلا أسرار قاعدة تقارير مشتركة.",
        explanationEn: "Evidence without secrets is a shared-report rule.",
      },
    ],
  },
];
