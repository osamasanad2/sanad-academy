import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "testing-pyspark-pipelines",
    titleAr: "اختبار خطوط PySpark: ثقة قبل حجم",
    titleEn: "Testing PySpark Pipelines: Confidence Before Volume",
    summaryAr:
      "كود يعمل على عينة لا يعني منطقًا صحيحًا على إنتاج: اختبارات وحدة لتحويلات نقية، وبيانات صغيرة متوقعة يدويًا، واختبارات تكامل وحدود. تبني هرم اختبار عمليًا لخطوط Spark.",
    summaryEn:
      "Code running on a sample does not mean correct logic in production: unit tests for pure transformations, small hand-expected data, integration and boundary tests. Build a practical test pyramid for Spark pipelines.",
    duration: "80 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/api/python/getting_started/testing_pyspark.html",
    prerequisitesAr: [
      "تحويلات DataFrame وفحوص جودة وحجر.",
      "أساسيات اختبار برمجي: تأكيد وتوقع.",
    ],
    prerequisitesEn: [
      "DataFrame transformations, quality checks, quarantine.",
      "Software testing basics: assertion and expectation.",
    ],
    objectivesAr: [
      "هيكلة تحويلات دوال نقية قابلة اختبار بلا قراءة وكتابة.",
      "كتابة اختبار وحدة بعينة صغيرة وناتج متوقع يدوي كامل.",
      "اختبار حدود: فراغ وتكرار وانحراف وحالة فارغة ومفتاح يتيم.",
      "مقارنة DataFrames بترتيب حاسم وتسامح أعداد عشرية واعٍ.",
      "هرم اختبار: وحدة كثيرة وتكامل أقل وفحص إنتاجي بجودة بيانات.",
    ],
    objectivesEn: [
      "Structure transformations as pure functions testable without read/write.",
      "Write a unit test with a small sample and fully hand-expected output.",
      "Test boundaries: null, duplication, skew, empty input, orphan keys.",
      "Compare DataFrames with decisive ordering and conscious float tolerance.",
      "Test pyramid: many unit, fewer integration, production data-quality checks.",
    ],
    explanationAr: [
      "التحويل النقي (Pure Transformation) دالة تأخذ DataFrame وتعيد DataFrame بلا قراءة ملفات أو كتابة أو متغيرات عالمية؛ اختباره عينة صغيرة وناتج متوقع. خط إنتاجي مقسم دوال نقية (تنظيف، ربط، تجميع) وطبقة رقيقة للقراءة والكتابة والجدولة يُختبر منطقُه سريعًا محليًا، بينما خط وحش واحد يخلط كل شيء لا يُختبر إلا بتشغيل كامل بطيء هش.",
      "اختبار وحدة جيد: مدخل صغير يغطي حالة عادية وحدودًا (فراغ، سالب، تكرار مفتاح، حالة غريبة)، وناتج متوقع مكتوب يدويًا صفًا صفًا، ومقارنة بعد ترتيب حاسم لأن صفوف DataFrame بلا ترتيب مضمون. أعداد عشرية تقارن بتسامح أو تقريب معلن. جلسة Spark محلية واحدة مشتركة لاختبارات الوحدة تختصر زمن بدء، وبيانات اختبار داخل الكود لا ملفات غامضة بلا شرح.",
      "هرم الاختبار: وحدة كثيرة سريعة لمنطق تحويلات، وتكامل أقل لقراءة وكتابة وربط مصادر حقيقية الشكل بعينة، وفحوص جودة إنتاجية على بيانات فعلية ببوابات الدرس السابق. اختبار أداء على حجم واقعي دوري لا مع كل تغيير صغير. واختبار انحدار لكل خطأ إنتاجي: أعد إنتاج العينة الفاشلة اختبارًا قبل إصلاح، فيبقى الدرس حارسًا دائمًا.",
    ],
    explanationEn: [
      "A pure transformation is a function taking a DataFrame and returning one, with no file reading, writing, or globals; testing it is a small sample and expected output. A pipeline split into pure functions (clean, join, aggregate) plus a thin read/write/schedule layer has logic tested fast locally, while one monster pipeline mixing everything can only be tested by slow fragile full runs.",
      "A good unit test: small input covering normal case and boundaries (null, negative, duplicated key, strange status), hand-written expected output row by row, comparison after decisive ordering because DataFrame rows have no guaranteed order. Floats compare with declared tolerance or rounding. One shared local Spark session for unit tests cuts startup time, and test data lives in code, not unexplained mysterious files.",
      "Test pyramid: many fast unit tests for transformation logic, fewer integration tests for read/write and real-shaped source joins on samples, and production data-quality checks on actual data with the previous lesson's gates. Performance testing at realistic volume periodically, not with every small change. And a regression test for every production bug: reproduce the failing sample as a test before fixing, so the lesson guards permanently.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: دالة نقية واختبارها",
          en: "From zero: a pure function and its test",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) دالة clean_orders نقية بمرشح مكتملة وموجبة. (2) عينة 4 صفوف فيها ملغي وسالب. (3) متوقع صفان EG 120 وSA 200. (4) مقارنة مرتبة بالمعرّف. الاختبار يثبت منطق تنظيف بلا ملفات ولا عنقود.",
            "المخرجات متوقعة موثقة عند تشغيل pytest مع PySpark مثبت. بلا Spark محلي، منطق العينة يتحقق بمحاكاة Python كما فعلنا، لكن اختبارًا حقيقيًا يحتاج جلسة Spark محلية في بيئة تطويرك أو تكاملك المستمر.",
          ],
          en: [
            "An easy example line by line: (1) pure clean_orders function filtering completed and positive. (2) 4-row sample with cancelled and negative. (3) expected two rows EG 120 and SA 200. (4) comparison ordered by id. The test proves cleaning logic with no files or cluster.",
            "Output is documented expected output when running pytest with PySpark installed. Without local Spark, sample logic verifies by Python simulation as we have done, but a real test needs a local Spark session in your dev or CI environment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import functions as F\n\ndef clean_orders(df):\n    # دالة نقية: DataFrame داخل وخارج، بلا قراءة أو كتابة\n    return df.filter((F.col("status")=="completed") & (F.col("amount")>0))\n\ndef test_clean_orders(spark):\n    df = spark.createDataFrame([\n        (1,"EG",120.0,"completed"),(2,"EG",-5.0,"completed"),\n        (3,"SA",200.0,"completed"),(4,"SA",50.0,"cancelled")],\n        ["id","country","amount","status"])\n    rows = [(r.id, r.country, r.amount) for r in clean_orders(df).orderBy("id").collect()]\n    assert rows == [(1,"EG",120.0), (3,"SA",200.0)]',
          explanation: {
            ar: "سطرًا سطرًا: (1-3) دالة نقية بمرشح موثق. (4-8) اختبار بعينة حدود: سالب وملغي مستبعدان. (9) جمع مرتب حاسم لملخص اختبار صغير. (10) تأكيد متوقع يدوي كامل؛ فشل يعني منطقًا تغير.",
            en: "Line by line: (1-3) pure function with documented filter. (4-8) boundary sample test: negative and cancelled excluded. (9) decisively ordered collect of small test result. (10) full hand-expected assertion; failure means logic changed.",
          },
          expectedOutput: "1 passed (documented expected pytest result)",
        },
      },
      {
        title: {
          ar: "حدود تختبرها دائمًا لا صدفة",
          en: "Boundaries you always test, not by chance",
        },
        paragraphs: {
          ar: [
            "قائمة حدود خط بيانات: مدخل فارغ، وكل صفوف فاشلة جودة، وفراغ مفتاح ربط، وتكرار مفتاح بعد، وقيمة متطرفة منحرفة، وتاريخ حدود نافذة، وحالة نصية بحالة أحرف مختلفة. كل حد اختبار صغير أو فحص جودة إنتاجي؛ خطأ إنتاجي جديد يضيف حده للقائمة اختبار انحدار قبل إصلاحه.",
            "اختبار تكامل بعينة شكل مصدر حقيقي يكشف مخططًا وصيغة وقراءة، لكنه لا يثبت منطقًا بعمق وحدة؛ واختبار وحدة لا يثبت مصدرًا حقيقيًا. الهرم توازن لا استبدال.",
          ],
          en: [
            "Data-pipeline boundary list: empty input, all rows quality-failed, null join key, duplicated dimension key, extreme skewed value, window-boundary date, differently-cased status text. Each boundary is a small test or production quality check; a new production bug adds its boundary as a regression test before fixing.",
            "An integration test with real-source-shaped sample catches schema, format, and reading, but does not prove logic at unit depth; a unit test does not prove a real source. The pyramid is balance, not substitution.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مستوى اختبار لهذا الخطر؟",
            en: "Decision: which test level for this risk?",
          },
          headers: {
            ar: ["الخطر", "المستوى", "لماذا"],
            en: ["Risk", "Level", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منطق تنظيف وتجميع ونافذة",
                "وحدة بعينة صغيرة متوقعة",
                "سريع وحاسم ويعزل سبب فشل",
              ],
              cellsEn: [
                "Cleaning, aggregation, window logic",
                "Unit with small expected sample",
                "Fast, decisive, isolates failure cause",
              ],
            },
            {
              cellsAr: [
                "قراءة صيغة ومخطط مصدر وكتابة مقسمة",
                "تكامل بعينة شكل حقيقي",
                "يثبت حدود منظومة لا منطقًا عميقًا",
              ],
              cellsEn: [
                "Source format/schema reading, partitioned write",
                "Integration with real-shaped sample",
                "Proves system boundaries, not deep logic",
              ],
            },
            {
              cellsAr: [
                "بيانات إنتاج تنحرف أو تتأخر",
                "فحوص جودة وبوابات حية",
                "واقع لا عينة اختبار يقرر",
              ],
              cellsEn: [
                "Production data deviating or delayed",
                "Live quality checks and gates",
                "Reality, not test sample, decides",
              ],
            },
            {
              cellsAr: [
                "بطء على حجم واقعي وانحراف",
                "اختبار أداء دوري بحجم ممثل",
                "كلفة عالية لا مع كل تغيير صغير",
              ],
              cellsEn: [
                "Slowness at realistic volume and skew",
                "Periodic performance test, representative volume",
                "High cost, not with every small change",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقارنة نتائج بلا هشاشة",
          en: "Comparing results without brittleness",
        },
        paragraphs: {
          ar: [
            "صفوف بلا ترتيب مضمون: رتب بمفتاح حاسم قبل مقارنة أو قارن كمجموعات. أعمدة زائدة أو ترتيب أعمدة مختلف قد يكسر مقارنة شكلية؛ حدد أعمدة متوقعة صراحة. أعداد عشرية بتقريب أو تسامح معلن. طوابع زمنية مولدة تستبعد من مقارنة أو تثبت بمدخل محقون. اختبار هش يفشل عشوائيًا يعلّم الفريق تجاهل أحمره، كتنبيه كاذب تمامًا.",
            "بيانات اختبار صغيرة مقروءة داخل الاختبار توثق قصدها؛ ملف عينة ضخم غامض يجعل فشلًا لغزًا. إن احتجت ملفًا، وثّق توليده ومتوقعه.",
          ],
          en: [
            "Rows have no guaranteed order: sort by decisive key before comparing or compare as sets. Extra columns or different column order can break shape comparison; declare expected columns explicitly. Floats with declared rounding or tolerance. Generated timestamps are excluded from comparison or fixed by injected input. A flaky test failing randomly teaches the team to ignore its red, exactly like a false alert.",
            "Small readable test data inside the test documents its intent; a huge mysterious sample file makes failure a puzzle. If you need a file, document its generation and expectation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة حاسمة: ترتيب وأعمدة وتقريب معلن (هيكل اختبار)\nactual = (result.select("country", F.round("revenue", 2).alias("revenue"))\n                .orderBy("country").collect())\nexpected = [("EG", 200.0), ("SA", 200.0)]\nassert [(r.country, r.revenue) for r in actual] == expected',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) اختيار أعمدة متوقعة وتقريب وترتيب حاسم وجمع صغير. (3) متوقع يدوي. (4) تأكيد مساواة كاملة؛ لا هشاشة ترتيب أو أعمدة زائدة.",
            en: "Line by line: (1-2) select expected columns, round, decisive order, small collect. (3) hand expected. (4) full equality assertion; no order or extra-column brittleness.",
          },
          expectedOutput:
            "(documented test structure; passes when logic matches expected)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبار انحدار قبل إصلاح خطأ إنتاجي",
            en: "Tip: regression test before fixing a production bug",
          },
          body: {
            ar: "أعد إنتاج العينة الفاشلة اختبارًا أحمر، أصلح حتى يخضر، فيحرس الدرس خطك دائمًا.",
            en: "Reproduce the failing sample as a red test, fix until green, and the lesson guards your pipeline permanently.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار بتشغيل خط كامل فقط",
          en: "Mistake: testing only by full pipeline runs",
        },
        body: {
          ar: "بطيء وهش ولا يعزل سببًا؛ دوال نقية واختبارات وحدة سريعة أولًا.",
          en: "Slow, fragile, does not isolate cause; pure functions and fast unit tests first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة صفوف بلا ترتيب حاسم",
          en: "Mistake: comparing rows without decisive ordering",
        },
        body: {
          ar: "ترتيب DataFrame غير مضمون؛ اختبار هش يفشل عشوائيًا ويفقد ثقة فريق.",
          en: "DataFrame order is not guaranteed; flaky tests fail randomly and lose team trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عينة اختبار سعيدة فقط بلا حدود",
          en: "Mistake: happy-only test sample without boundaries",
        },
        body: {
          ar: "فراغ وتكرار وفارغ وانحراف أخطاء إنتاج حقيقية؛ غطها عمدًا.",
          en: "Null, duplication, empty, and skew are real production errors; cover them deliberately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبر تجميعًا بحدود",
          en: "Exercise: test aggregation with boundaries",
        },
        prompt: {
          ar: "اكتب اختبار دالة revenue_by_country بعينة فيها دولة مكررة وملغي وفراغ مبلغ، ومتوقع يدوي مرتب، واشرح معالجة الفراغ في الدالة أو قبلها.",
          en: "Write a test for revenue_by_country with duplicated country, cancelled, and null amount sample, ordered hand-expected, explaining null handling in or before the function.",
        },
        requirements: {
          ar: ["عينة حدود ومتوقع كامل مرتب.", "قرار فراغ موثق لا صامت."],
          en: [
            "Boundary sample and complete ordered expected.",
            "Documented null decision, not silent.",
          ],
        },
        hint: {
          ar: "نظّف قبل تجميع أو اجمع بشرط صريح؛ وثّق أيهما.",
          en: "Clean before aggregating or aggregate with explicit condition; document which.",
        },
        solution: {
          language: "python",
          code: 'def test_revenue(spark):\n    df = spark.createDataFrame([\n        (1,"EG",120.0,"completed"),(2,"EG",80.0,"completed"),\n        (3,"SA",200.0,"cancelled"),(4,"SA",None,"completed")],\n        ["id","country","amount","status"])\n    # تنظيف قبل تجميع: ملغي وفراغ مستبعدان بقرار موثق\n    rows = [(r.country, r.revenue) for r in revenue_by_country(clean_orders(df)).orderBy("country").collect()]\n    assert rows == [("EG", 200.0)]',
          explanation: {
            ar: "حدود مغطاة ومتوقع حاسم وقرار فراغ معلن في بنية الخط.",
            en: "Boundaries covered, decisive expected, null decision declared in pipeline structure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هرم اختبار لخطك",
          en: "Exercise: test pyramid for your pipeline",
        },
        prompt: {
          ar: "صمم هرمًا لخط مبيعات: 5 اختبارات وحدة، و2 تكامل، و3 فحوص جودة إنتاجية، واختبار أداء دوري، كل بعنوان خطر يغطيه.",
          en: "Design a pyramid for a sales pipeline: 5 unit tests, 2 integration, 3 production quality checks, and a periodic performance test, each titled by the risk it covers.",
        },
        requirements: {
          ar: [
            "أعداد ومستويات كما طلبت بعناوين خطر.",
            "لا اختبار أداء مع كل تغيير صغير بتعليل كلفة.",
          ],
          en: [
            "Counts and levels as requested with risk titles.",
            "No performance test per small change, cost-justified.",
          ],
        },
        hint: {
          ar: "وحدة منطق، تكامل حدود، جودة واقع، أداء حجم.",
          en: "Unit logic, integration boundaries, quality reality, performance volume.",
        },
        solution: {
          language: "bash",
          code: "cat > pyramid.txt <<'EOF'\nunit: clean, join-key, aggregate, window, quarantine-reason\nintegration: read parquet schema, partitioned write read-back\nquality: freshness, fail-ratio gate, distribution deviation\nperformance: monthly realistic-volume skew/shuffle regression\nEOF\ncat pyramid.txt",
          explanation: {
            ar: "هرم متوازن يغطي منطقًا وحدودًا وواقعًا وحجمًا بكلفة معقولة.",
            en: "Balanced pyramid covering logic, boundaries, reality, and volume at reasonable cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دوال تحويل نقية تُختبر بعينات صغيرة متوقعة يدويًا بسرعة.",
      "حدود فراغ وتكرار وفارغ وانحراف تغطية عمدية لا صدفة سعيدة.",
      "مقارنة بترتيب حاسم وأعمدة محددة وتسامح عشري معلن بلا هشاشة.",
      "هرم: وحدة كثيرة وتكامل أقل وجودة حية وأداء دوري بحجم ممثل.",
      "كل خطأ إنتاجي اختبار انحدار قبل إصلاح يحرس الدرس دائمًا.",
    ],
    takeawaysEn: [
      "Pure transformation functions test fast with small hand-expected samples.",
      "Null, duplication, empty, and skew boundaries covered deliberately, not happy chance.",
      "Comparison with decisive order, declared columns, float tolerance — no brittleness.",
      "Pyramid: many unit, fewer integration, live quality, periodic representative-volume performance.",
      "Every production bug becomes a regression test before fixing, guarding the lesson permanently.",
    ],
    glossary: [
      {
        term: "الدالة النقية (Pure Function)",
        definition: {
          ar: "تحويل DataFrame بلا قراءة أو كتابة أو حالة عالمية.",
          en: "DataFrame transformation with no read, write, or global state.",
        },
      },
      {
        term: "اختبار الوحدة (Unit Test)",
        definition: {
          ar: "فحص منطق صغير بعينة ومتوقع حاسم.",
          en: "Checking small logic with a sample and decisive expected output.",
        },
      },
      {
        term: "اختبار الانحدار (Regression Test)",
        definition: {
          ar: "اختبار يمنع عودة خطأ إنتاجي سابق.",
          en: "Test preventing a previous production bug returning.",
        },
      },
      {
        term: "اختبار التكامل (Integration Test)",
        definition: {
          ar: "فحص حدود قراءة وكتابة ومصادر بشكل حقيقي.",
          en: "Checking read/write/source boundaries in real shape.",
        },
      },
      {
        term: "الهشاشة (Flakiness)",
        definition: {
          ar: "فشل اختبار عشوائي بلا تغير منطق يفقد الثقة.",
          en: "Random test failure without logic change, destroying trust.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# دالة نقية قابلة اختبار (هيكل موثق)\ndef clean_orders(df):\n    return df.filter((F.col('status')=='completed')&(F.col('amount')>0))",
    quiz: [
      {
        questionAr: "أي بنية خط تُختبر منطقها أسرع وأوضح؟",
        questionEn:
          "Which pipeline structure tests its logic fastest and clearest?",
        optionsAr: [
          "دوال تحويل نقية وطبقة رقيقة قراءة وكتابة وجدولة",
          "وحش واحد يقرأ ويربط ويكتب ويجدول معًا، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
          "بلا دوال، نسخ كود في كل خط",
          "اختبار يدوي بعد نشر فقط",
        ],
        optionsEn: [
          "Pure transformation functions plus thin read/write/schedule layer",
          "One monster reading, joining, writing, scheduling together, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
          "No functions, copied code in every pipeline",
          "Manual testing only after publishing",
        ],
        answer: 0,
        explanationAr: "نقاء التحويل يعزل منطقًا لعينة صغيرة ومتوقع حاسم.",
        explanationEn:
          "Transformation purity isolates logic for small sample and decisive expected output.",
      },
      {
        questionAr: "اختبار يقارن collect بلا ترتيب ويفشل عشوائيًا. العلة؟",
        questionEn:
          "A test compares collect without ordering and fails randomly. The flaw?",
        optionsAr: [
          "pytest لا يدعم Spark",
          "ترتيب صفوف DataFrame غير مضمون؛ رتب بمفتاح حاسم أو قارن مجموعات",
          "العينة صغيرة أكثر من اللازم دائمًا، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "الأعمدة كثيرة حتمًا",
        ],
        optionsEn: [
          "pytest does not support Spark",
          "DataFrame row order is not guaranteed; sort by decisive key or compare sets",
          "Sample always too small, even if that duplicates rows or publishes unreliable numbers to consumers",
          "Too many columns certainly",
        ],
        answer: 1,
        explanationAr: "هشاشة ترتيب تصنع أحمر كاذبًا يفقد ثقة الفريق.",
        explanationEn:
          "Ordering brittleness creates false red destroying team trust.",
      },
      {
        questionAr: "خطأ إنتاجي جديد أصلحته. خطوة اختبار مهنية قبل إصلاح؟",
        questionEn:
          "A new production bug you fixed. Professional test step before fixing?",
        optionsAr: [
          "نسيانه بعد نجاح إصلاح",
          "حذف اختبارات قريبة",
          "إعادة إنتاج عينته اختبار انحدار أحمر ثم إصلاح حتى يخضر",
          "زيادة منفذين في اختبار",
        ],
        optionsEn: [
          "Forget it after successful fix",
          "Delete nearby tests",
          "Reproduce its sample as red regression test, fix until green",
          "Add executors in test",
        ],
        answer: 2,
        explanationAr: "درس محفوظ حارسًا دائمًا ضد عودة الخطأ.",
        explanationEn:
          "Lesson preserved as permanent guard against bug return.",
      },
      {
        questionAr: "أي خطر يغطيه فحص جودة حي لا اختبار وحدة؟",
        questionEn:
          "Which risk does a live quality check cover, not a unit test?",
        optionsAr: [
          "منطق مرشح تنظيف",
          "ترتيب نافذة وكسر تعادل",
          "تجميع عينة صغيرة",
          "مصدر إنتاج تأخر أو توزيع انحرف فعليًا",
        ],
        optionsEn: [
          "Cleaning filter logic",
          "Window ordering and tiebreaker",
          "Small-sample aggregation",
          "Production source actually delayed or distribution deviated",
        ],
        answer: 3,
        explanationAr: "واقع بيانات حية لا عينة اختبار يقرر حداثة وتوزيعًا.",
        explanationEn:
          "Live data reality, not test sample, decides freshness and distribution.",
      },
    ],
  },
  {
    slug: "deployment-packaging-config-security",
    titleAr: "النشر والتغليف والإعدادات والأمن لخطوط Spark",
    titleEn:
      "Deployment, Packaging, Configuration, and Security for Spark Pipelines",
    summaryAr:
      "من دفتر تجريب إلى وظيفة إنتاج: تغليف كود وتبعيات، وإعدادات ببيئات، وأسرار لا تسكن الكود، وصلاحيات أقل امتياز، وجدولة ومراقبة وإعادة محاولة آمنة بلا تكرار نشر.",
    summaryEn:
      "From experiment notebook to production job: packaging code and dependencies, environment configuration, secrets never living in code, least-privilege permissions, scheduling, monitoring, and safe retries without duplicate publishing.",
    duration: "85 دقيقة",
    source: "https://spark.apache.org/docs/latest/submitting-applications.html",
    prerequisitesAr: [
      "مديرو عنقود وأوضاع نشر واختبار وجودة.",
      "معنى متغير بيئة وسر وصلاحية كمفاهيم.",
    ],
    prerequisitesEn: [
      "Cluster managers, deploy modes, testing, quality.",
      "Environment variable, secret, and permission concepts.",
    ],
    objectivesAr: [
      "تغليف تطبيق PySpark وتبعياته بإصدارات مثبتة قابلة إعادة إنتاج.",
      "فصل إعدادات بيئات تطوير واختبار وإنتاج عن الكود.",
      "حماية أسرار بمدير أسرار وصلاحيات أقل امتياز وتدقيق وصول.",
      "جدولة وظيفة بمعرّف تشغيل وعدم تكرار أثر (Idempotency) وإعادة محاولة آمنة.",
      "مراقبة نجاح ومدة وحداثة وجودة وتنبيه مالك بمسار تصعيد.",
    ],
    objectivesEn: [
      "Package a PySpark application and dependencies with pinned reproducible versions.",
      "Separate development, test, and production configuration from code.",
      "Protect secrets with a secret manager, least-privilege permissions, and access audit.",
      "Schedule a job with run identity, idempotency, and safe retries without duplicate effects.",
      "Monitor success, duration, freshness, and quality, alerting an owner with escalation path.",
    ],
    explanationAr: [
      "تطبيق إنتاجي حزمة قابلة إعادة إنتاج: كود في مستودع بوسم إصدار، وتبعيات مثبتة الإصدارات (مكتبات Python وموصلات وملفات JAR)، وصورة حاوية أو أرشيف بيئة عند الحاجة، وأمر إطلاق موثق. «يعمل على جهازي» ليست خطة نشر؛ بيئة منفذين تختلف عن حاسوبك مكتبات وإصدارات وشبكة وصلاحيات. اختبر الحزمة في بيئة تشبه إنتاجًا قبل موعد حاسم.",
      "الإعدادات خارج الكود: مسارات مدخل ومخرج، وعتبات جودة، وموارد عنقود، وتاريخ تشغيل وسيطًا صريحًا لا «اليوم» ضمنيًا غامضًا عند إعادة تشغيل تاريخية. بيئات تطوير واختبار وإنتاج بقيم مختلفة وكود واحد. الأسرار (كلمات مرور ومفاتيح) في مدير أسرار (Secret Manager) تُحقن وقت تشغيل ولا تسكن مستودعًا أو سجلًا أو أمر إطلاق مكشوفًا؛ وصلاحيات هوية الوظيفة أقل امتياز: تقرأ مدخلها وتكتب مخرجها فقط، بتدقيق وصول.",
      "جدولة إنتاجية بمعرّف تشغيل وتاريخ منطقي، وعدم تكرار أثر (Idempotency): إعادة تشغيل اليوم نفسه تنتج النتيجة نفسها بلا صفوف مضاعفة، بكتابة قسم تاريخ استبدالًا أو دمج مفتاح. إعادة محاولة عابرة للفشل المؤقت بحدود وتراجع زمني، لا حلقة لا نهائية تخفي مرضًا. مراقبة نجاح ومدة وحداثة وجودة وكلفة، وتنبيه مالك بمسار تصعيد ووقت استجابة متوقع؛ وظيفة صامتة فاشلة أخطر من صاخبة.",
    ],
    explanationEn: [
      "A production application is a reproducible package: code in a repository with version tag, pinned dependencies (Python libraries, connectors, JAR files), a container image or environment archive when needed, and a documented launch command. 'Works on my machine' is not a deployment plan; executor environments differ from your laptop in libraries, versions, network, and permissions. Test the package in a production-like environment before a critical date.",
      "Configuration lives outside code: input/output paths, quality thresholds, cluster resources, and run date as an explicit argument, not an implicit vague 'today' during historical reruns. Development, test, and production environments with different values and one codebase. Secrets (passwords, keys) live in a secret manager injected at runtime, never in a repository, log, or exposed launch command; job identity permissions are least-privilege: read its input and write its output only, with access auditing.",
      "Production scheduling has run identity and logical date, and idempotency: rerunning the same day produces the same result without duplicated rows, via date-partition replacement or key merge. Transient-failure retries are bounded with backoff, not an infinite loop hiding disease. Monitor success, duration, freshness, quality, and cost, alerting an owner with escalation path and expected response time; a silently failing job is more dangerous than a noisy one.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تطبيق بوسائط إعداد صريحة",
          en: "From zero: an application with explicit configuration arguments",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) قراءة وسائط تاريخ ومسارات من إطلاق. (2) تحقق مبكر من وسائط إلزامية. (3) جلسة باسم يحمل تاريخ تشغيل. (4) قراءة قسم تاريخ محدد لا كل البيانات. (5) كتابة استبدال قسم التاريخ نفسه لعدم تكرار أثر. لاحظ غياب أي سر أو مسار إنتاجي ثابت داخل الكود.",
            "المخرجات متوقعة موثقة شكلًا. جرّب إعادة تشغيل تاريخ نفسه وتوقع نتيجة واحدة لا مضاعفة؛ هذه خاصية تختبرها قبل إنتاج لا تكتشفها بعده.",
          ],
          en: [
            "An easy example line by line: (1) read date and path arguments from launch. (2) validate required arguments early. (3) session named with run date. (4) read a specific date partition, not all data. (5) write replacing that same date partition for idempotency. Notice no secret or fixed production path inside code.",
            "Output is documented expected shape. Try rerunning the same date and predict one result, not duplication; this property is tested before production, not discovered after.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import argparse\nfrom pyspark.sql import SparkSession, functions as F\n\nparser = argparse.ArgumentParser()\nparser.add_argument("--run-date", required=True)   # تاريخ منطقي صريح\nparser.add_argument("--input", required=True)\nparser.add_argument("--output", required=True)\nargs = parser.parse_args()\nspark = SparkSession.builder.appName(f"daily-sales-{args.run_date}").getOrCreate()\ndf = spark.read.parquet(args.input).filter(F.col("date") == args.run_date)\n# كتابة قسم التاريخ استبدالًا: إعادة تشغيل لا تضاعف صفوفًا\n(df.write.mode("overwrite").partitionBy("date")\n   .option("partitionOverwriteMode", "dynamic").parquet(args.output))\nprint("published", args.run_date, df.count())',
          explanation: {
            ar: "سطرًا سطرًا: (1-6) وسائط تاريخ ومسارات إلزامية خارج الكود. (7) جلسة باسم تشغيل. (8) قراءة تاريخ محدد. (9-11) كتابة استبدال ديناميكي لقسم التاريخ وطباعة نشر؛ إعادة تشغيل آمنة بلا مضاعفة.",
            en: "Line by line: (1-6) required date/path arguments outside code. (7) session named by run. (8) read specific date. (9-11) dynamic partition-overwrite write and publish print; safe rerun without duplication.",
          },
          expectedOutput:
            "published 2026-01-01 <row-count>  (documented shape)",
        },
      },
      {
        title: {
          ar: "أسرار وصلاحيات: أقل امتياز دائمًا",
          en: "Secrets and permissions: least privilege always",
        },
        paragraphs: {
          ar: [
            "هوية وظيفة تقرأ كل البحيرة وتكتب كل مكان قنبلة تسرب وخطأ. امنح قراءة مدخل محدد وكتابة مخرج محدد، وافصل بيئات بحسابات ومسارات، وراجع صلاحيات دوريًا وسجل وصولًا. سر في مستودع يبقى في تاريخ Git حتى بعد حذفه؛ عند تسرب، دوّر السر فورًا واعتبره مكشوفًا، لا تكتفِ بحذف سطر.",
            "بيانات شخصية وحساسة تقلل وتقنّع وتشفر نقلًا وتخزينًا حسب سياسة منظمتك وقانون منطقتك؛ لا تجمع عمودًا لا تحتاجه لمجرد توفره.",
          ],
          en: [
            "A job identity reading the whole lake and writing everywhere is a leak and error bomb. Grant specific input read and output write, separate environments by accounts and paths, review permissions periodically, and log access. A secret in a repository remains in Git history even after deletion; on leak, rotate the secret immediately and treat it exposed — deleting a line is not enough.",
            "Personal and sensitive data is minimized, masked, and encrypted in transit and at rest per your organization's policy and regional law; do not collect a column you do not need merely because it exists.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا العنصر؟",
            en: "Decision: where does this element live?",
          },
          headers: {
            ar: ["العنصر", "المكان الصحيح", "لماذا"],
            en: ["Element", "Right place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كلمة مرور قاعدة بيانات",
                "مدير أسرار يحقن وقت تشغيل",
                "لا مستودع ولا سجل ولا أمر مكشوف",
              ],
              cellsEn: [
                "Database password",
                "Secret manager injected at runtime",
                "No repository, log, or exposed command",
              ],
            },
            {
              cellsAr: [
                "مسار مخرج يختلف ببيئة",
                "إعداد بيئة أو وسيط إطلاق",
                "كود واحد لبيئات متعددة بلا تعديل",
              ],
              cellsEn: [
                "Output path differing by environment",
                "Environment config or launch argument",
                "One codebase for many environments unmodified",
              ],
            },
            {
              cellsAr: [
                "تاريخ تشغيل إعادة تاريخية",
                "وسيط صريح بمعرّف تشغيل",
                "إعادة حتمية لا «اليوم» غامض",
              ],
              cellsEn: [
                "Historical rerun date",
                "Explicit argument with run identity",
                "Deterministic rerun, not vague 'today'",
              ],
            },
            {
              cellsAr: [
                "إصدارات مكتبات وموصلات",
                "ملف تبعيات مثبت وحزمة موثقة",
                "إعادة إنتاج بيئة منفذين بلا مفاجآت",
              ],
              cellsEn: [
                "Library and connector versions",
                "Pinned dependency file, documented package",
                "Reproducible executor environment without surprises",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جدولة ومراقبة وتصعيد: وظيفة لها مالك",
          en: "Scheduling, monitoring, escalation: a job with an owner",
        },
        paragraphs: {
          ar: [
            "جدول بمهلة واعتماديات مصدر لا توقيت أعمى: ابدأ عند اكتمال مدخل وحداثته، لا ساعة ثابتة تصارع تأخر مصدر. راقب نجاحًا ومدة وصفوفًا وجودة وحداثة وكلفة موارد؛ تنبيه بمالك ومسار تصعيد ودليل تشغيل (Runbook) بخطوات فحص وإعادة آمنة. إعادة محاولة مؤقتة محدودة بتراجع، وفشل جودة لا يعاد تلقائيًا كأنه عطل شبكة عابر.",
            "سجل تشغيل بمعرّف وتاريخ منطقي ونسخة كود وإعدادات وعدد صفوف وبوابات جودة يجعل تدقيق «ماذا نشر أمس ولماذا» ممكنًا بعد أشهر.",
          ],
          en: [
            "Schedule by deadline and source dependencies, not blind clock: start when input is complete and fresh, not a fixed hour fighting source delay. Monitor success, duration, rows, quality, freshness, and resource cost; alert an owner with escalation path and a runbook of inspection and safe-rerun steps. Bounded transient retries with backoff; quality failure is not auto-retried as if a passing network glitch.",
            "A run log with identity, logical date, code version, configuration, row counts, and quality gates makes auditing 'what published yesterday and why' possible months later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل تشغيل قابل تدقيق: هوية ونسخة وصفوف وجودة (هيكل موثق)\nrun_log = {"run_id": "daily-sales-2026-01-01", "code_version": "v1.4.0",\n  "logical_date": "2026-01-01", "rows_in": None, "rows_out": None,\n  "quality_gate": "pass", "duration_min": None}\nprint(run_log)  # يملأ من تشغيل فعلي ويحفظ مع مخرجاته',
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق تدقيق. (2-4) هوية ونسخة وتاريخ وصفوف وبوابة ومدة. (5) طباعة هيكل؛ قيم فعلية من تشغيلك تحفظ بسجل مراقبة.",
            en: "Line by line: (1) audit comment. (2-4) identity, version, date, rows, gate, duration. (5) structure print; actual values from your run saved to monitoring log.",
          },
          expectedOutput:
            "{'run_id': 'daily-sales-2026-01-01', 'code_version': 'v1.4.0', ...}",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سر مسرب يُدوَّر فورًا",
            en: "Security: a leaked secret is rotated immediately",
          },
          body: {
            ar: "حذف سر من كود لا يمحوه من تاريخ Git أو نسخ أخرى. اعتبره مكشوفًا ودوّره وراجع وصولًا.",
            en: "Deleting a secret from code does not erase it from Git history or other copies. Treat it exposed, rotate it, review access.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار ومسارات إنتاج ثابتة داخل كود",
          en: "Mistake: secrets and fixed production paths inside code",
        },
        body: {
          ar: "تسرب وكسر بيئات وإعادة تاريخية مستحيلة؛ أسرار بمدير وإعداد خارجي ووسائط صريحة.",
          en: "Leaks, broken environments, impossible historical reruns; secret manager, external config, explicit arguments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل تضاعف صفوف منشورة",
          en: "Mistake: rerun duplicating published rows",
        },
        body: {
          ar: "غياب عدم تكرار أثر؛ استبدال قسم تاريخ أو دمج مفتاح واختبار إعادة قبل إنتاج.",
          en: "No idempotency; date-partition replacement or key merge, rerun-tested before production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وظيفة مجدولة صامتة بلا مالك وتنبيه",
          en: "Mistake: scheduled job silent with no owner or alert",
        },
        body: {
          ar: "فشل صامت ينشر قدمًا أو فراغًا؛ مراقبة حداثة وجودة وتصعيد ودليل تشغيل.",
          en: "Silent failure publishes staleness or emptiness; freshness/quality monitoring, escalation, runbook.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعد هيكلة إعدادات خط",
          en: "Exercise: restructure pipeline configuration",
        },
        prompt: {
          ar: "خط فيه مسار إنتاج ثابت وكلمة مرور في كود وتاريخ اليوم ضمني. أعد كتابته بوسائط ومدير أسرار مفترض وتاريخ منطقي، واشرح كل نقل.",
          en: "Pipeline has fixed production path, password in code, implicit today date. Rewrite with arguments, assumed secret manager, logical date; explain each move.",
        },
        requirements: {
          ar: [
            "لا سر أو مسار ثابت أو تاريخ ضمني باقيًا.",
            "شرح مكان كل عنصر ولماذا.",
          ],
          en: [
            "No remaining secret, fixed path, or implicit date.",
            "Explain each element's place and why.",
          ],
        },
        hint: {
          ar: "كود واحد وإعداد بيئة وسر محقون وتاريخ وسيط.",
          en: "One codebase, environment config, injected secret, date argument.",
        },
        solution: {
          language: "python",
          code: 'import argparse, os\nparser = argparse.ArgumentParser()\nparser.add_argument("--run-date", required=True)\nparser.add_argument("--input", required=True)\nparser.add_argument("--output", required=True)\nargs = parser.parse_args()\n# السر يحقن من مدير أسرار وقت تشغيل، لا يكتب هنا أبدًا\ndb_password = os.environ["DB_PASSWORD"]  # قيمة محقونة لا ثابتة في كود',
          explanation: {
            ar: "إعداد خارجي وسر محقون وتاريخ حتمي يجعل بيئات وإعادة تاريخية ممكنة.",
            en: "External config, injected secret, deterministic date enable environments and historical reruns.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبر عدم تكرار أثر",
          en: "Exercise: test idempotency",
        },
        prompt: {
          ar: "صمم اختبارًا يشغّل خط تاريخ واحد مرتين ويؤكد عدد صفوف ومجاميع ثابتة، واشرح آلية استبدال قسم أو دمج مفتاح تحقق ذلك.",
          en: "Design a test running one-date pipeline twice asserting constant row counts and sums; explain partition-replacement or key-merge mechanism achieving it.",
        },
        requirements: {
          ar: ["تشغيلان وتأكيد ثبات صريح.", "آلية عدم تكرار مسماة ومبررة."],
          en: [
            "Two runs and explicit constancy assertion.",
            "Named, justified idempotency mechanism.",
          ],
        },
        hint: {
          ar: "استبدال قسم تاريخ يعيد كتابة اليوم نفسه لا يضيف إليه.",
          en: "Date-partition replacement rewrites the same day, not appends to it.",
        },
        solution: {
          language: "bash",
          code: "cat > idempotent.txt <<'EOF'\nrun pipeline for 2026-01-01; record rows+revenue\nrun same date again; assert rows+revenue unchanged\nmechanism: dynamic partition overwrite by logical date\nEOF\ncat idempotent.txt",
          explanation: {
            ar: "إعادة آمنة مثبتة باختبار لا أمل عند فشل إنتاجي.",
            en: "Safe rerun proven by test, not hoped for during production failure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حزمة بإصدارات مثبتة وأمر إطلاق موثق قابلة إعادة إنتاج ببيئة إنتاج.",
      "إعدادات خارج كود وتاريخ منطقي وسيط صريح لبيئات وإعادة تاريخية.",
      "أسرار بمدير أسرار وصلاحيات أقل امتياز وتدقيق وتدوير عند تسرب.",
      "عدم تكرار أثر وإعادة محاولة محدودة وجدولة باعتماديات مصدر.",
      "مراقبة نجاح وحداثة وجودة وكلفة بمالك وتصعيد ودليل تشغيل.",
    ],
    takeawaysEn: [
      "Pinned-version package and documented launch command, reproducible in production environment.",
      "Configuration outside code and explicit logical-date argument for environments and historical reruns.",
      "Secrets in a secret manager, least-privilege permissions, audit, rotation on leak.",
      "Idempotency, bounded retries, scheduling by source dependencies.",
      "Success, freshness, quality, and cost monitoring with owner, escalation, runbook.",
    ],
    glossary: [
      {
        term: "عدم تكرار الأثر (Idempotency)",
        definition: {
          ar: "إعادة تشغيل تنتج نتيجة نفسها بلا مضاعفة.",
          en: "Rerunning produces the same result without duplication.",
        },
      },
      {
        term: "مدير الأسرار (Secret Manager)",
        definition: {
          ar: "حفظ أسرار وحقنها وقت تشغيل بصلاحيات وتدقيق.",
          en: "Storing secrets and injecting at runtime with permissions and audit.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "صلاحيات بقدر مهمة محددة فقط لا أوسع.",
          en: "Permissions only as broad as the specific task, no wider.",
        },
      },
      {
        term: "دليل التشغيل (Runbook)",
        definition: {
          ar: "خطوات فحص وتصعيد وإعادة آمنة عند فشل.",
          en: "Inspection, escalation, and safe-rerun steps on failure.",
        },
      },
      {
        term: "التاريخ المنطقي (Logical Date)",
        definition: {
          ar: "تاريخ عمل التشغيل المعلن لا ساعة تنفيذ فعلية.",
          en: "Declared business date of a run, not actual execution clock.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# وسائط صريحة بلا أسرار في كود (هيكل موثق)\nparser.add_argument('--run-date', required=True)\nparser.add_argument('--input', required=True)\nparser.add_argument('--output', required=True)",
    quiz: [
      {
        questionAr: "سر كلمة مرور ظهر في مستودع Git ثم حذفته. التصرف الصحيح؟",
        questionEn:
          "A password secret appeared in a Git repository then you deleted it. Correct action?",
        optionsAr: [
          "اعتبره مكشوفًا ودوّره فورًا وراجع وصولًا وتاريخًا",
          "انتهى الخطر بحذف السطر",
          "غيّر اسم المتغير فقط",
          "انشره في سجل تشغيل للشفافية",
        ],
        optionsEn: [
          "Treat exposed, rotate immediately, review access and history",
          "Danger ended by deleting the line",
          "Only rename the variable",
          "Publish it in run log for transparency",
        ],
        answer: 0,
        explanationAr: "تاريخ Git ونسخ أخرى تحتفظ بالسر؛ التدوير وحده يبطله.",
        explanationEn:
          "Git history and other copies retain the secret; only rotation invalidates it.",
      },
      {
        questionAr:
          "إعادة تشغيل تاريخ نفسه ضاعفت إيرادًا منشورًا. الخاصية المفقودة؟",
        questionEn:
          "Rerunning the same date doubled published revenue. Missing property?",
        optionsAr: [
          "بث جدول صغير",
          "عدم تكرار أثر بكتابة استبدال قسم أو دمج مفتاح",
          "علامة مائية أطول، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "أقسام خلط أكثر",
        ],
        optionsEn: [
          "Broadcasting a small table",
          "Idempotency via partition replacement or key merge",
          "Longer watermark, because the default setting alone always suffices without tuning or monitoring",
          "More shuffle partitions",
        ],
        answer: 1,
        explanationAr: "إعادة آمنة تنتج نتيجة نفسها لا إضافة ثانية.",
        explanationEn:
          "Safe rerun produces the same result, not a second addition.",
      },
      {
        questionAr: "أين يعيش مسار مخرج يختلف بين اختبار وإنتاج؟",
        questionEn:
          "Where does an output path differing between test and production live?",
        optionsAr: [
          "ثابتًا إنتاجيًا داخل كود، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
          "في اسم جدول مصدر",
          "إعداد بيئة أو وسيط إطلاق خارج كود واحد",
          "في تعليق فقط",
        ],
        optionsEn: [
          "Fixed production value inside code, while ignoring skew, shuffle, and executor and driver memory limits",
          "In source table name",
          "Environment config or launch argument outside one codebase",
          "In a comment only",
        ],
        answer: 2,
        explanationAr: "كود واحد وإعداد متغير يمنع نسخًا متباعدة وحوادث بيئات.",
        explanationEn:
          "One codebase with variable config prevents divergent copies and environment accidents.",
      },
      {
        questionAr:
          "وظيفة فشلت صامتة أسبوعًا وتقرير قديم يبدو جديدًا. نقص منظومة؟",
        questionEn:
          "Job failed silently a week, stale report looks new. System gap?",
        optionsAr: [
          "عمود جديد في مخطط، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "منفذون أكثر فقط",
          "تلميح بث إضافي",
          "مراقبة حداثة ونجاح وتنبيه مالك وتصعيد ودليل تشغيل",
        ],
        optionsEn: [
          "New schema column, in development, production, streaming, and batch alike, always",
          "More executors only",
          "Extra broadcast hint",
          "Freshness/success monitoring, owner alert, escalation, runbook",
        ],
        answer: 3,
        explanationAr: "صمت فشل أخطر من ضجيجه؛ حداثة وتنبيه يكشفانه فورًا.",
        explanationEn:
          "Silent failure is more dangerous than noisy; freshness and alerting expose it immediately.",
      },
    ],
  },
];
