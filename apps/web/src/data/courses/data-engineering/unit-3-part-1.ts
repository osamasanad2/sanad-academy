import type { CourseLesson } from "@/data/course-types";

export const dataEngineeringUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "pipeline-testing-cicd",
    titleAr:
      "اختبار الخطوط والنشر المستمر (Testing & CI/CD): وحدات وبيانات وبيئات بلا كسر إنتاج",
    titleEn:
      "Pipeline testing and CI/CD: unit, data, and environments without breaking production",
    summaryAr:
      "تختبر خطوط متجر سند كبرمجية: اختبارات وحدة للتحويلات، اختبارات بيانات dbt، بيئات تطوير وإنتاج منفصلة، وبوابة CI تمنع دمج كاسر، ونشر تدريجي قابل للتراجع.",
    summaryEn:
      "You test Sanad Store pipelines as software: unit tests for transforms, dbt data tests, separate dev and production environments, a CI gate blocking breaking merges, and gradual reversible deployment.",
    duration: "90 دقيقة",
    source: "https://docs.getdbt.com/docs/build/data-tests",
    prerequisitesAr: [
      "الدرس السابق: التنسيق (Orchestration) بـApache Airflow: DAG وجدولة واعتماديات وإعادة وملء خلفي (Backfill).",
      "dbt وAirflow وخطوط ETL.",
    ],
    prerequisitesEn: [
      "Previous lesson: Orchestration with Apache Airflow: DAGs, scheduling, dependencies, retries, and backfill.",
      "dbt, Airflow, ETL pipelines.",
    ],
    objectivesAr: [
      "اختبارات وحدة لتحويلات نقية بمداخل صغيرة.",
      "اختبارات بيانات على مخطط وقواعد وحداثة.",
      "فصل بيئات تطوير واختبار وإنتاج ببيانات آمنة.",
      "بوابة CI: تنسيق واختبار وبناء قبل الدمج.",
      "نشر تدريجي وتراجع سريع عند كسر.",
    ],
    objectivesEn: [
      "Unit tests for pure transforms with small inputs.",
      "Data tests on schema, rules, and freshness.",
      "Separate dev, test, production with safe data.",
      "CI gate: lint, test, build before merge.",
      "Gradual deployment and fast rollback on breakage.",
    ],
    explanationAr: [
      "خط البيانات برمجية تنكسر كبرمجية وتختبر كبرمجية: تحويل نقي يختبر وحدة بصفوف صغيرة معروفة النتيجة، وتكامل يختبر خطًا كاملًا على عينة، وبيانات تختبر قواعد على الحقيقي. هرم اختبار: وحدات سريعة كثيرة وقمة تكامل قليلة بطيئة.",
      "بيئة تطوير ببيانات عينة أو مقنعة (Masked) لا إنتاج حقيقي على لابتوب. فصل البيئات بمخططات أو مشاريع منفصلة وصلاحيات، وتهيئة بمتغيرات تجعل نفس الشيفرة تعمل في الكل بلا تعديل.",
      "CI بوابة آلية عند كل طلب دمج: تنسيق وفحص أنواع واختبارات وحدة وبناء dbt على عينة. كسر يمنع الدمج قبل وصوله إنتاجًا. بوابة بطيئة مزعجة تُتجاوز؛ اجعلها دقائق لا ساعة.",
      "نشر خط تغيير جذري تدريجيًا: تشغيل ظل (Shadow) يقارن جديدًا بقديم على نفس البيانات دون نشر، ثم تبديل ومراقبة وتراجع جاهز. رقم تقرير يتغير بلا تفسير عند نشر هو كسر حتى يثبت العكس.",
    ],
    explanationEn: [
      "A data pipeline is software, breaks like software, tests like software: pure transforms unit-tested with small known-result rows, integration testing a whole pipeline on a sample, data tests checking rules on the real thing. A test pyramid: many fast units, few slow integration tests on top.",
      "A dev environment with sampled or masked data, never real production on a laptop. Environments separated by schemas or projects and permissions; environment-variable config lets the same code run everywhere unmodified.",
      "CI is an automated gate per merge request: formatting, type checks, unit tests, dbt build on a sample. Breakage blocks merge before production. A slow annoying gate gets bypassed; keep it minutes, not an hour.",
      "Deploy a radical pipeline change gradually: shadow run comparing new versus old on same data without publishing, then switch, monitor, keep rollback ready. A report number changing unexplained at deploy is breakage until proven otherwise.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختبار وحدة تحويل",
          en: "Start here: an easy example first—a transform unit test",
        },
        paragraphs: {
          ar: [
            "دالة تنظيف تختبر بثلاثة صفوف: سليم وفارغ ومرتجع. نتيجة معروفة قبل التشغيل هي الاختبار.",
            "غيّر قاعدة الدالة عمدًا ولاحظ الاختبار يفشل؛ اختبار لا يفشل أبدًا لا يحمي.",
          ],
          en: [
            "A cleaning function tested with three rows: good, null, refund. Known expected result before running is the test.",
            "Deliberately break the function's rule and watch the test fail; a test that never fails protects nothing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nfrom decimal import Decimal\ndef clean_row(row):\n    if row[\"amount\"] is None: return None\n    return {**row, \"amount\": Decimal(row[\"amount\"]), \"product\": row[\"product\"].strip()}\ndef test_clean_row():\n    assert clean_row({'sale_date':'2026-12-27','amount':'150.00','product':' Book '})['amount'] == Decimal('150.00')\n    assert clean_row({'sale_date':'2026-12-27','amount':None,'product':'Book'}) is None\n    assert clean_row({'sale_date':'2026-12-27','amount':'-50.00','product':'Book'})['amount'] == Decimal('-50.00')\ntest_clean_row()\nprint(\"1 passed\")",
          explanation: {
            ar: "(1) دالة اختبار pytest. (2) صف سليم مبلغه عشري دقيق. (3) فارغ يعيد None قرارًا موثقًا. (4) مرتجع سالب يبقى حقيقة عمل لا يحذف. ثلاث حالات تحرس قاعدة التنظيف كلها.",
            en: "(1) A pytest test function. (2) Good row, exact decimal amount. (3) Null returns None, documented decision. (4) Negative refund stays as business truth. Three cases guard the whole cleaning rule.",
          },
          expectedOutput: "1 passed",
        },
        table: {
          title: {
            ar: "قرار: أي اختبار لأي خطر؟",
            en: "Decision: which test for which risk?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة تحويل منطقية",
                "اختبار وحدة سريع",
                "مداخل صغيرة نتيجة معروفة",
              ],
              cellsEn: [
                "Transform logic rule",
                "Fast unit test",
                "Small inputs, known result",
              ],
            },
            {
              cellsAr: [
                "مخطط مصدر يتغير",
                "اختبار عقد واستقبال",
                "كسر عند الباب",
              ],
              cellsEn: [
                "Source schema changes",
                "Contract and intake test",
                "Breakage at the door",
              ],
            },
            {
              cellsAr: [
                "رقم تقرير يتغير بنشر",
                "تشغيل ظل ومقارنة",
                "فرق مفسر قبل تبديل",
              ],
              cellsEn: [
                "Report number changes at deploy",
                "Shadow run and compare",
                "Explained difference before switch",
              ],
            },
            {
              cellsAr: [
                "خط كامل على عينة واقعية",
                "تكامل CI بعينة",
                "اعتماديات حقيقية مصغرة",
              ],
              cellsEn: [
                "Whole pipeline on realistic sample",
                "CI integration on sample",
                "Real dependencies, miniaturized",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بوابة CI عند كل دمج",
          en: "CI gate on every merge",
        },
        paragraphs: {
          ar: [
            "سير عمل GitHub Actions أو ما يعادله: تثبيت واختبار وحدة وبناء dbt عينة وفحص تنسيق. أحمر يعني لا دمج.",
            "أسرار CI في مخزن أسرار المنصة لا في ملف سير العمل، وصلاحيات نشر بأقل امتياز.",
          ],
          en: [
            "A GitHub Actions workflow or equivalent: install, unit test, sample dbt build, format check. Red means no merge.",
            "CI secrets in the platform secret store, not the workflow file; deploy permissions least-privilege.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "name: data-ci\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: pip install -r requirements.txt\n      - run: pytest -q\n      - run: dbt build --target ci_sample",
          explanation: {
            ar: "(1-2) يعمل عند كل طلب دمج. (5) بيئة نظيفة قابلة تكرار. (7-10) جلب شيفرة وتثبيت واختبارات وحدة وبناء dbt على عينة CI. أي فشل يوقف الدمج.",
            en: "(1-2) Runs on every pull request. (5) Clean reproducible environment. (7-10) Checkout, install, unit tests, dbt build on CI sample. Any failure blocks merge.",
          },
          expectedOutput:
            "CI: pytest passed, dbt build passed -> merge allowed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيانات إنتاج حقيقية في تطوير خطر",
            en: "Warning: real production data in dev is a hazard",
          },
          body: {
            ar: "عينة مقنعة أو مولدة للتطوير والاختبار؛ بيانات عملاء حقيقية على أجهزة وبيئات واسعة تسريب ينتظر حدوثه.",
            en: "Masked or generated samples for dev and test; real customer data on wide devices and environments is a leak waiting to happen.",
          },
        },
      },
      {
        title: {
          ar: "تشغيل ظل ومقارنة قبل تبديل",
          en: "Shadow run and comparison before switching",
        },
        paragraphs: {
          ar: [
            "منطق إيراد جديد يعمل ظلًا أسبوعًا يقارن يوميًا بالقديم؛ فروق مفسرة موثقة أو كسر يصلح قبل أن يراه مدير.",
            "تبديل بنقطة قرار وتراجع بخطوة واحدة معدة سلفًا لا ارتجالًا وقت حادث.",
          ],
          en: [
            "New revenue logic shadow-runs a week compared daily with old; differences explained and documented or breakage fixed before a manager sees it.",
            "Switch at a decision point with one-step rollback prepared in advance, not improvised during an incident.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT day, old_revenue, new_revenue,\n  new_revenue - old_revenue AS diff\nFROM shadow_compare\nWHERE ABS(new_revenue - old_revenue) > 0.01\nORDER BY day;",
          explanation: {
            ar: "(1-2) إيراد قديم وجديد وفرقهما يوميًا. (3-4) من جدول مقارنة الظل حيث فرق يتجاوز قرشًا. صفر صفوف أو فروق مفسرة شرط التبديل.",
            en: "(1-2) Old and new revenue with daily difference. (3-4) From shadow-compare table where difference exceeds a cent. Zero rows or explained differences gate the switch.",
          },
          expectedOutput:
            "2 days differ: explained by refund-timing rule change, documented",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار على إنتاج مباشرة",
          en: "Mistake: testing directly on production",
        },
        body: {
          ar: "كسر يصل مديرًا فورًا؛ بيئات منفصلة وعينة آمنة وبوابة CI.",
          en: "Breakage reaches managers instantly; separate environments, safe sample, CI gate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة CI بطيئة تُتجاوز",
          en: "Mistake: slow CI gate that gets bypassed",
        },
        body: {
          ar: "ساعة انتظار تعلم الفريق التجاوز؛ دقائق سريعة أو لا حماية فعلية.",
          en: "An hour's wait teaches bypassing; fast minutes or no real protection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبديل منطق بلا ظل ومقارنة",
          en: "Mistake: switching logic without shadow comparison",
        },
        body: {
          ar: "رقم يتغير بلا تفسير يهدم ثقة؛ ظل وفروق مفسرة وتراجع جاهز.",
          en: "Unexplained number change destroys trust; shadow, explained diffs, ready rollback.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هرم اختبار",
          en: "Exercise: test pyramid",
        },
        prompt: {
          ar: "اكتب اختبارات وحدة لتحويل واختبار بيانات dbt وبناء عينة CI لخط متجر مصغر.",
          en: "Write unit tests for a transform, a dbt data test, and CI sample build for a mini store pipeline.",
        },
        requirements: {
          ar: ["حالات سليم وفاسد وحدي.", "بوابة تمنع دمجًا كاسرًا مثبتة."],
          en: [
            "Good, bad, and edge cases.",
            "Gate proven to block a breaking merge.",
          ],
        },
        hint: {
          ar: "ابدأ بدالة نقية واحدة.",
          en: "Start with one pure function.",
        },
        solution: {
          language: "bash",
          code: "pytest -q && dbt build --target ci_sample",
          explanation: {
            ar: "أمر واحد يجمع وحدة وبيانات كما تفعل بوابة CI.",
            en: "One command combines unit and data tests as the CI gate does.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة ظل وتراجع",
          en: "Exercise: shadow and rollback plan",
        },
        prompt: {
          ar: "وثق خطة تبديل منطق إيراد: مدة ظل ومعيار فرق مقبول وخطوة تراجع ومالك قرار.",
          en: "Document a revenue-logic switch plan: shadow duration, acceptable difference criterion, rollback step, decision owner.",
        },
        requirements: {
          ar: ["معيار رقمي لا شعور.", "تراجع بخطوة واحدة مجربة."],
          en: ["Numeric criterion, not feeling.", "One-step tested rollback."],
        },
        hint: {
          ar: "فرق مفسر موثق يختلف عن فرق صفر.",
          en: "Explained documented difference differs from zero difference.",
        },
        solution: {
          language: "text",
          code: "Shadow 7 days. Switch if diffs explained and <0.1% unexplained. Rollback: repoint publish view to old model. Owner: data lead.",
          explanation: {
            ar: "خطة مكتوبة قبل التبديل تمنع ارتجال الحادث.",
            en: "A plan written before switching prevents incident improvisation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خط برمجية يختبر وحدة وبيانات وتكاملًا.",
      "بيئات منفصلة بعينة مقنعة لا إنتاج حقيقي.",
      "بوابة CI سريعة تمنع دمجًا كاسرًا.",
      "ظل ومقارنة قبل تبديل منطق جذري.",
      "تراجع جاهز بخطوة قبل أي نشر.",
    ],
    takeawaysEn: [
      "Pipelines are software: unit, data, integration tests.",
      "Separate environments with masked samples, not real production.",
      "A fast CI gate blocks breaking merges.",
      "Shadow and compare before radical logic switches.",
      "Rollback ready in one step before any deploy.",
    ],
    glossary: [
      {
        term: "Unit test",
        termAr: "اختبار وحدة",
        definition: {
          ar: "فحص دالة صغيرة بمدخل ونتيجة معروفين.",
          en: "Checking a small function with known input and result.",
        },
      },
      {
        term: "CI gate",
        termAr: "بوابة تكامل مستمر",
        definition: {
          ar: "فحوص آلية تمنع دمجًا كاسرًا.",
          en: "Automated checks blocking breaking merges.",
        },
      },
      {
        term: "Shadow run",
        termAr: "تشغيل ظل",
        definition: {
          ar: "جديد يعمل مقارنًا بقديم دون نشر.",
          en: "New logic runs compared to old without publishing.",
        },
      },
      {
        term: "Masked data",
        termAr: "بيانات مقنعة",
        definition: {
          ar: "بيانات واقعية الشكل مخفية الهوية للاختبار.",
          en: "Realistic-shaped, identity-hidden test data.",
        },
      },
      {
        term: "Rollback",
        termAr: "تراجع",
        definition: {
          ar: "عودة سريعة لإصدار سابق عند كسر.",
          en: "Fast return to prior version on breakage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: tests\n# pytest -q  (unit)  &&  dbt build --target ci_sample  (data)\ndef test_refund_kept():\n    row = clean_row({'sale_date': '2026-12-27', 'amount': '-50.00', 'product': 'Book'})\n    assert row['amount'] == Decimal('-50.00')",
    quiz: [
      {
        questionAr: "منطق إيراد جديد سيبدل غدًا بلا مقارنة. الخطر؟",
        questionEn: "New revenue logic switches tomorrow uncompared. Risk?",
        optionsAr: [
          "رقم يتغير بلا تفسير يهدم ثقة ولا تراجع جاهز",
          "سرعة زائدة",
          "اختبارات كثيرة",
          "وثائق زائدة",
        ],
        optionsEn: [
          "Unexplained number change destroying trust, no ready rollback",
          "Excess speed",
          "Too many tests",
          "Too much documentation",
        ],
        answer: 0,
        explanationAr: "ظل ومقارنة وتراجع شرط تبديل جذري.",
        explanationEn: "Shadow, comparison, rollback gate radical switches.",
      },
      {
        questionAr: "مطور يختبر ببيانات عملاء حقيقية على لابتوبه. الحكم؟",
        questionEn:
          "A developer tests with real customer data on their laptop. Verdict?",
        optionsAr: [
          "واقعية محمودة",
          "خطر خصوصية؛ عينة مقنعة أو مولدة",
          "مقبول إن كان سريعًا",
          "مطلوب للدقة",
        ],
        optionsEn: [
          "Praiseworthy realism",
          "Privacy hazard; masked or generated sample",
          "Acceptable if fast",
          "Required for accuracy",
        ],
        answer: 1,
        explanationAr: "واقعية الشكل لا تتطلب هوية حقيقية.",
        explanationEn: "Realistic shape needs no real identity.",
      },
      {
        questionAr: "بوابة CI تأخذ ساعة فيتجاوزها الفريق. الإصلاح؟",
        questionEn: "CI gate takes an hour so the team bypasses it. Fix?",
        optionsAr: [
          "إلغاؤها رسميًا",
          "تجاوز أسرع",
          "تسريعها لدقائق بعينة وهرم اختبار",
          "اختبارات أقل بلا بديل",
        ],
        optionsEn: [
          "Officially abolish it",
          "Faster bypass",
          "Speed it to minutes with samples and test pyramid",
          "Fewer tests, no alternative",
        ],
        answer: 2,
        explanationAr: "حماية بطيئة لا حماية فعلية.",
        explanationEn: "Slow protection is no real protection.",
      },
      {
        questionAr: "أين يختبر تحويل نقي أرخص وأسرع؟",
        questionEn: "Where is a pure transform tested cheapest and fastest?",
        optionsAr: [
          "إنتاج كامل",
          "تقرير مدير",
          "تشغيل ظل شهر",
          "اختبار وحدة بصفوف صغيرة معروفة النتيجة",
        ],
        optionsEn: [
          "Full production",
          "Manager report",
          "Month-long shadow",
          "Unit test with small known-result rows",
        ],
        answer: 3,
        explanationAr: "النقاء يجعل الوحدة اختبارًا في أجزاء ثانية.",
        explanationEn: "Purity makes unit tests run in fractions of a second.",
      },
    ],
  },
  {
    slug: "observability-lineage-slas",
    titleAr:
      "المراقبة والسلالة (Observability & Lineage): حداثة وحجم وانحراف واتفاق مستوى خدمة (SLA)",
    titleEn:
      "Observability and lineage: freshness, volume, drift, and service-level agreements (SLA)",
    summaryAr:
      "تراقب خطوط متجر سند قبل أن يشتكي مدير: مقاييس حداثة وحجم وجودة وانحراف توزيع، وسلالة OpenLineage تتبع أثر كسر، واتفاقيات SLA بمواعيد ومالكين وتنبيهات معايرة.",
    summaryEn:
      "You monitor Sanad Store pipelines before a manager complains: freshness, volume, quality, and distribution-drift metrics, OpenLineage tracing breakage impact, and SLAs with deadlines, owners, and calibrated alerts.",
    duration: "90 دقيقة",
    source: "https://openlineage.io/docs/",
    prerequisitesAr: [
      "الدرس السابق: اختبار الخطوط والنشر المستمر (Testing & CI/CD): وحدات وبيانات وبيئات بلا كسر إنتاج.",
      "جودة بيانات وتنسيق Airflow.",
    ],
    prerequisitesEn: [
      "Previous lesson: Pipeline testing and CI/CD: unit, data, and environments without breaking production.",
      "Data quality and Airflow orchestration.",
    ],
    objectivesAr: [
      "تعريف مقاييس خط: حداثة وحجم وجودة وزمن تشغيل.",
      "كشف انحراف حجم وتوزيع بعتبات موسمية.",
      "تتبع سلالة من مصدر لتقرير بأداة OpenLineage.",
      "اتفاق SLA بموعد ومالك وتصعيد.",
      "تنبيهات قابلة للفعل بلا إزعاج مُنهك.",
    ],
    objectivesEn: [
      "Define pipeline metrics: freshness, volume, quality, runtime.",
      "Detect volume and distribution drift with seasonal thresholds.",
      "Trace lineage source-to-report with OpenLineage.",
      "SLA with deadline, owner, escalation.",
      "Actionable alerts without fatiguing noise.",
    ],
    explanationAr: [
      "مراقبة الخط أربعة أسئلة دائمة: هل وصل في موعده (حداثة)؟ هل حجمه طبيعي (Volume)؟ هل جودته ضمن عتبات؟ هل زمن تشغيله يتدهور؟ مقاييس مسجلة كل تشغيل تحول «الخط يعمل غالبًا» إلى أرقام تنذر قبل الكسر.",
      "انحراف (Drift) تغير صامت في توزيع: نسبة مرتجعات تقفز أو مدينة تختفي أو متوسط مبلغ يتضاعف. مقارنة بموسمية يوم أسبوع تكشف شذوذًا لا تكشفه عتبة ثابتة عمياء عن إيقاع العمل.",
      "السلالة (Lineage) خريطة من مصدر عبر نماذج إلى تقرير: عند كسر مصدر تعرف أي تقارير تأثرت ومن تنبه، وعند رقم مشبوه تتبع منبعه. OpenLineage معيار مفتوح تجمعه أدوات كdbt وAirflow آليًا بدل رسم يدوي يتقادم.",
      "SLA اتفاق مستوى خدمة: بيانات مبيعات جاهزة 06:00 بجودة كذا، مالك مسؤول، تصعيد عند خرق. بلا SLA كل تأخير رأي؛ معه خرق مقاس بمسؤولية ومتابعة تحسين.",
    ],
    explanationEn: [
      "Pipeline observability is four standing questions: arrived on time (freshness)? Volume normal? Quality within thresholds? Runtime degrading? Metrics recorded per run turn 'pipeline usually works' into numbers warning before breakage.",
      "Drift is silent distribution change: refund ratio jumps, a city vanishes, average amount doubles. Comparison against weekday seasonality catches anomalies a fixed threshold blind to business rhythm misses.",
      "Lineage maps source through models to report: when a source breaks you know affected reports and whom to alert; when a number is suspect you trace its origin. OpenLineage is an open standard dbt and Airflow emit automatically instead of hand-drawn maps going stale.",
      "An SLA is a service-level agreement: sales data ready 06:00 at stated quality, accountable owner, escalation on breach. Without an SLA every delay is opinion; with it, breach is measured with accountability and improvement follow-up.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — لوحة صحة خط في استعلام",
          en: "Start here: an easy example first—pipeline health in one query",
        },
        paragraphs: {
          ar: [
            "حداثة وحجم وجودة اليوم في سطر واحد من جدول مقاييس تشغيل. صحة مرئية قبل أي أداة فاخرة.",
            "قارن بمتوسط أسبوع لنفس يوم الأسبوع؛ انحراف يظهر فورًا.",
          ],
          en: [
            "Today's freshness, volume, quality in one line from a run-metrics table. Visible health before any fancy tool.",
            "Compare with same-weekday weekly average; drift shows instantly.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT run_day, rows_loaded, minutes_late, quality_pass_rate\nFROM pipeline_runs\nWHERE pipeline = 'sanad_daily'\nORDER BY run_day DESC LIMIT 7;",
          explanation: {
            ar: "(1) مقاييس كل تشغيل: حجم وتأخر ونسبة جودة. (2) من جدول مقاييس يسجله كل تشغيل. (3-4) خط واحد وآخر سبعة أيام اتجاهًا مرئيًا قبل أن يصبح كسرًا.",
            en: "(1) Per-run metrics: volume, lateness, quality rate. (2) From a metrics table each run records. (3-4) One pipeline, last seven days as visible trend before breakage.",
          },
          expectedOutput:
            "run_day    | rows_loaded | minutes_late | quality_pass_rate\n2026-12-27 | 1240        | 0            | 0.998\n2026-12-26 | 1198        | 12           | 0.997",
        },
        table: {
          title: {
            ar: "قرار: تنبيه أم تقرير صحة؟",
            en: "Decision: alert or health report?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خرق SLA يهدد قرار صباحي",
                "تنبيه فوري مالك",
                "فعل قبل اجتماع",
              ],
              cellsEn: [
                "SLA breach threatening morning decision",
                "Immediate owner alert",
                "Act before the meeting",
              ],
            },
            {
              cellsAr: [
                "انحراف بسيط داخل عتبة",
                "تقرير صحة أسبوعي",
                "اتجاه بلا إزعاج",
              ],
              cellsEn: [
                "Slight drift within threshold",
                "Weekly health report",
                "Trend without noise",
              ],
            },
            {
              cellsAr: [
                "زمن تشغيل يتدهور تدريجيًا",
                "تنبيه اتجاه مبكر",
                "إصلاح قبل خرق",
              ],
              cellsEn: [
                "Gradually degrading runtime",
                "Early trend alert",
                "Fix before breach",
              ],
            },
            {
              cellsAr: ["جودة تنخفض ببطء", "تصعيد مالك مصدر", "تدهور بنيوي"],
              cellsEn: [
                "Slowly declining quality",
                "Escalate to source owner",
                "Structural deterioration",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كشف انحراف موسمي",
          en: "Seasonal drift detection",
        },
        paragraphs: {
          ar: [
            "حجم اليوم مقابل متوسط نفس يوم الأسبوع لأربعة أسابيع: هبوط 60% يوم عمل عادي شذوذ، وهبوط عطلة متوقع. عتبة تفهم الإيقاع.",
            "تنبيه انحراف يحمل قيمة ومتوقعًا ونسبة حتى يقرر المناوب بسرعة.",
          ],
          en: [
            "Today's volume versus same-weekday four-week average: a 60% drop on a normal workday is anomaly; a holiday drop expected. A threshold understanding rhythm.",
            "A drift alert carries actual, expected, and ratio so the on-call decides fast.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH expected AS (\n  SELECT AVG(rows_loaded) AS avg_rows FROM pipeline_runs\n  WHERE pipeline='sanad_daily' AND EXTRACT(ISODOW FROM run_day)=EXTRACT(ISODOW FROM CURRENT_DATE)\n    AND run_day < CURRENT_DATE AND run_day >= CURRENT_DATE - 28\n)\nSELECT t.rows_loaded, e.avg_rows,\n  t.rows_loaded / NULLIF(e.avg_rows,0) AS ratio\nFROM pipeline_runs t, expected e\nWHERE t.pipeline='sanad_daily' AND t.run_day = CURRENT_DATE;",
          explanation: {
            ar: "(1-5) متوسط حجم نفس يوم الأسبوع لآخر أربعة أسابيع متوقعًا. (6-7) حجم اليوم ونسبته للمتوقع. (8-9) تشغيل اليوم فقط. نسبة خارج 0.5-1.5 مثلًا تنبيه انحراف معاير.",
            en: "(1-5) Expected volume: same-weekday average over four weeks. (6-7) Today's volume and ratio to expected. (8-9) Today's run only. Ratio outside, say, 0.5–1.5 is a calibrated drift alert.",
          },
          expectedOutput:
            "rows_loaded | avg_rows | ratio\n1240        | 1210     | 1.02",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تنبيهات مزعجة تُتجاهل كالصمت",
            en: "Warning: noisy alerts get ignored like silence",
          },
          body: {
            ar: "تنبيه بلا فعل واضح أو بعتبة عمياء يعلم الفريق التجاهل؛ كل تنبيه قيمة ومتوقع وخطوة تالية ومالك.",
            en: "An alert with no clear action or blind threshold teaches ignoring; every alert carries actual, expected, next step, and owner.",
          },
        },
      },
      {
        title: {
          ar: "سلالة وSLA بمالك وتصعيد",
          en: "Lineage and SLA with owner and escalation",
        },
        paragraphs: {
          ar: [
            "سلالة OpenLineage من Airflow وdbt تربط مصدر طلبات بنماذج وتقرير إيراد؛ كسر مصدر ينبه مالكي تقارير متأثرة تحديدًا لا الشركة كلها.",
            "SLA مكتوب بموعد وجودة ومالك وتصعيد بعد خرقين متتاليين لمراجعة سبب جذري.",
          ],
          en: [
            "OpenLineage from Airflow and dbt links orders source through models to revenue report; a source break alerts affected report owners specifically, not the whole company.",
            "Written SLA with deadline, quality, owner, and escalation after two consecutive breaches to root-cause review.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "sla: sanad_daily_sales\nready_by: '06:00 Africa/Cairo'\nquality: {completeness_min: 0.999, freshness_max_late_min: 30}\nowner: data-team\nescalation: two consecutive breaches -> root-cause review with source owner\nlineage: openlineage from airflow+dbt to revenue_report",
          explanation: {
            ar: "(1-2) اسم وموعد جاهزية بمنطقة زمنية. (3) عتبات جودة وحداثة رقمية. (4-5) مالك وتصعيد بخرقين لمراجعة جذرية. (6) سلالة آلية حتى التقرير المتأثر.",
            en: "(1-2) Name and ready-by deadline with timezone. (3) Numeric quality and freshness thresholds. (4-5) Owner and two-breach escalation to root-cause review. (6) Automated lineage to affected report.",
          },
          expectedOutput: "SLA today: ready 05:42, completeness 0.999 -> met",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراقبة نجاح تشغيل فقط",
          en: "Mistake: monitoring only run success",
        },
        body: {
          ar: "تشغيل ناجح ببيانات ناقصة صامت؛ حداثة وحجم وجودة مع النجاح.",
          en: "Successful run with silently incomplete data; freshness, volume, quality alongside success.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبة ثابتة عمياء عن موسمية",
          en: "Mistake: fixed threshold blind to seasonality",
        },
        body: {
          ar: "عطلة تنذر وذروة تمر؛ متوقع موسمي بنفس يوم الأسبوع.",
          en: "Holidays alarm, peaks pass; seasonal expected by weekday.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلالة مرسومة يدويًا تتقادم",
          en: "Mistake: hand-drawn lineage going stale",
        },
        body: {
          ar: "خريطة أمس تضلل تحقيق اليوم؛ سلالة آلية من أدوات التنفيذ.",
          en: "Yesterday's map misleads today's investigation; automated lineage from execution tools.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مقاييس تشغيل",
          en: "Exercise: run metrics",
        },
        prompt: {
          ar: "أضف تسجيل مقاييس لكل تشغيل خط: حجم وحداثة وجودة وزمن، واستعلم اتجاه أسبوع.",
          en: "Add per-run metrics logging: volume, freshness, quality, runtime; query a week's trend.",
        },
        requirements: {
          ar: ["جدول مقاييس بمالك خط.", "اتجاه سبعة أيام مرئي."],
          en: [
            "Metrics table with pipeline owner.",
            "Visible seven-day trend.",
          ],
        },
        hint: {
          ar: "سجل في نهاية كل تشغيل ناجح وفاشل.",
          en: "Log at end of every run, success and failure.",
        },
        solution: {
          language: "sql",
          code: "INSERT INTO pipeline_runs VALUES ('sanad_daily', CURRENT_DATE, 1240, 0, 0.998, 420);",
          explanation: {
            ar: "سطر مقاييس لكل تشغيل يحول صحة الخط لبيانات قابلة سؤال.",
            en: "One metrics row per run turns pipeline health into queryable data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: SLA وسلالة",
          en: "Exercise: SLA and lineage",
        },
        prompt: {
          ar: "اكتب SLA لخط مبيعات وتتبع سلالته من مصدر لتقرير وحدد من ينبه عند كسر مصدر.",
          en: "Write an SLA for the sales pipeline, trace its lineage source-to-report, name who is alerted on source break.",
        },
        requirements: {
          ar: ["موعد وجودة ومالك وتصعيد.", "تقارير متأثرة مسماة."],
          en: [
            "Deadline, quality, owner, escalation.",
            "Named affected reports.",
          ],
        },
        hint: {
          ar: "ابدأ من تقرير المدير وارجع للمصدر.",
          en: "Start from the manager's report back to source.",
        },
        solution: {
          language: "text",
          code: "SLA ready 06:00 Cairo, completeness>=99.9%, owner data-team. Lineage: orders_api -> stg_orders -> fact_sales -> revenue_report.",
          explanation: {
            ar: "SLA وسلالة معًا يجعلان الكسر مسؤولية محددة لا ضبابًا.",
            en: "SLA plus lineage make breakage specific accountability, not fog.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حداثة وحجم وجودة وزمن مقاييس كل تشغيل.",
      "انحراف يقارن بموسمية لا عتبة عمياء.",
      "سلالة آلية تربط كسرًا بتقارير متأثرة.",
      "SLA موعد وجودة ومالك وتصعيد مكتوب.",
      "تنبيه بقيمة ومتوقع وخطوة ومالك.",
    ],
    takeawaysEn: [
      "Freshness, volume, quality, runtime per run.",
      "Drift compares seasonally, not blind thresholds.",
      "Automated lineage links breakage to affected reports.",
      "SLA: deadline, quality, owner, written escalation.",
      "Alerts with actual, expected, next step, owner.",
    ],
    glossary: [
      {
        term: "Observability",
        termAr: "قابلية مراقبة",
        definition: {
          ar: "مقاييس تكشف صحة خط قبل شكوى.",
          en: "Metrics revealing pipeline health before complaints.",
        },
      },
      {
        term: "Lineage",
        termAr: "سلالة",
        definition: {
          ar: "خريطة مصدر عبر تحويلات إلى تقرير.",
          en: "Map from source through transforms to report.",
        },
      },
      {
        term: "SLA",
        termAr: "اتفاق مستوى خدمة",
        definition: {
          ar: "موعد وجودة ومالك وتصعيد متفق عليها.",
          en: "Agreed deadline, quality, owner, escalation.",
        },
      },
      {
        term: "Drift",
        termAr: "انحراف",
        definition: {
          ar: "تغير صامت في حجم أو توزيع بيانات.",
          en: "Silent change in data volume or distribution.",
        },
      },
      {
        term: "Freshness",
        termAr: "حداثة",
        definition: {
          ar: "جاهزية البيانات في موعدها المعلن.",
          en: "Data ready by its declared deadline.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: pipeline health\nSELECT run_day, rows_loaded, minutes_late, quality_pass_rate\nFROM pipeline_runs WHERE pipeline = 'sanad_daily'\nORDER BY run_day DESC LIMIT 7;",
    quiz: [
      {
        questionAr: "تشغيل نجح لكن صفوف اليوم نصف المعتاد. مراقبة كاشفة؟",
        questionEn:
          "Run succeeded but today's rows are half usual. Revealing monitoring?",
        optionsAr: [
          "حجم مقابل متوقع موسمي ينبه انحرافًا",
          "حالة نجاح فقط",
          "زمن تشغيل فقط",
          "اسم خط",
        ],
        optionsEn: [
          "Volume versus seasonal expected alerting drift",
          "Success status only",
          "Runtime only",
          "Pipeline name",
        ],
        answer: 0,
        explanationAr: "نجاح تشغيل لا يعني اكتمال بيانات.",
        explanationEn: "Run success does not mean data completeness.",
      },
      {
        questionAr: "مصدر طلبات انكسر. من تنبه تحديدًا؟",
        questionEn: "Orders source broke. Whom exactly do you alert?",
        optionsAr: [
          "الشركة كلها",
          "مالكو تقارير متأثرة عبر سلالة آلية",
          "لا أحد حتى يسأل مدير",
          "منتج المصدر فقط دائمًا",
        ],
        optionsEn: [
          "The whole company",
          "Affected report owners via automated lineage",
          "Nobody until a manager asks",
          "Only source producer always",
        ],
        answer: 1,
        explanationAr: "سلالة تحول كسرًا لتنبيه محدد قابل فعل.",
        explanationEn:
          "Lineage turns breakage into specific actionable alerts.",
      },
      {
        questionAr: "تنبيهات يومية كاذبة والفريق يتجاهلها. الإصلاح؟",
        questionEn: "Daily false alerts; team ignores them. Fix?",
        optionsAr: [
          "تنبيهات أكثر",
          "إلغاء مراقبة",
          "عتبات موسمية وقيمة ومتوقع وخطوة ومالك لكل تنبيه",
          "تنبيه أبكر",
        ],
        optionsEn: [
          "More alerts",
          "Abolish monitoring",
          "Seasonal thresholds; actual, expected, next step, owner per alert",
          "Earlier alerts",
        ],
        answer: 2,
        explanationAr: "تنبيه قابل فعل يعاير ويحمل سياق قرار.",
        explanationEn:
          "Actionable alerts are calibrated and carry decision context.",
      },
      {
        questionAr: "تأخر خط ثلاث مرات بلا عواقب أو مالك. الغائب؟",
        questionEn:
          "Pipeline late three times, no consequence or owner. Missing?",
        optionsAr: [
          "أداة أسرع فقط",
          "جدولة أبكر فقط",
          "بيانات أكثر",
          "SLA بموعد ومالك وتصعيد خرق",
        ],
        optionsEn: [
          "Only a faster tool",
          "Only earlier schedule",
          "More data",
          "SLA with deadline, owner, breach escalation",
        ],
        answer: 3,
        explanationAr: "بلا اتفاق مقاس التأخير رأي لا خرق مسؤول.",
        explanationEn:
          "Without a measured agreement, lateness is opinion, not accountable breach.",
      },
    ],
  },
  {
    slug: "security-privacy-governance",
    titleAr:
      "أمن البيانات والخصوصية والحوكمة (Security, Privacy & Governance): أقل امتياز وإخفاء وحق حذف",
    titleEn:
      "Data security, privacy, and governance: least privilege, masking, and deletion rights",
    summaryAr:
      "تحمي بيانات عملاء متجر سند عبر الخط كله: تصنيف حساسية وأقل امتياز وإخفاء وتشفير وتدقيق وصول وحق حذف واحتفاظ، وحوكمة مالكين وكتالوج يجعل البيانات موثوقة قابلة اكتشاف.",
    summaryEn:
      "You protect Sanad Store customer data across the whole pipeline: sensitivity classification, least privilege, masking, encryption, access audit, deletion rights and retention, and governance with owners and a catalog making data trustworthy and discoverable.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/security",
    prerequisitesAr: [
      "الدرس السابق: المراقبة والسلالة (Observability & Lineage): حداثة وحجم وانحراف واتفاق مستوى خدمة (SLA).",
      "جودة ومراقبة وخطوط إنتاج.",
    ],
    prerequisitesEn: [
      "Previous lesson: Observability and lineage: freshness, volume, drift, and service-level agreements (SLA).",
      "Quality, observability, production pipelines.",
    ],
    objectivesAr: [
      "تصنيف بيانات بحساسية ومالك لكل مجموعة.",
      "أقل امتياز وصول بحسب دور وغرض.",
      "إخفاء وتعمية بيانات شخصية في تحليل واختبار.",
      "تشفير نقل وتخزين وإدارة أسرار ومفاتيح.",
      "حق حذف واحتفاظ وتدقيق وصول موثق.",
    ],
    objectivesEn: [
      "Classify data by sensitivity with an owner per dataset.",
      "Least-privilege access by role and purpose.",
      "Mask and anonymize personal data in analytics and testing.",
      "Encrypt in transit and at rest; manage secrets and keys.",
      "Deletion rights, retention, and documented access audit.",
    ],
    explanationAr: [
      "تصنيف البيانات أول أمن: عام وداخلي وحساس وشخصي (PII كبريد وهاتف وعنوان). كل مجموعة بمالك مسؤول وغرض معالجة معلن؛ بيانات بلا مالك بلا حماية حقيقية وبلا من يقرر حذفها.",
      "أقل امتياز (Least Privilege): محلل يرى مجمعات مقنعة لا بريد عملاء خامًا، وخط تحميل يكتب جدولًا واحدًا لا مستودعًا كاملًا، ووصول مؤقت ينتهي. صلاحية واسعة مريحة اليوم تسريب ضخم غدًا.",
      "إخفاء (Masking) يستبدل حساسًا بقيمة غير كاشفة مع بقاء شكل تحليلي: بريد مقنع ومدينة بدل عنوان دقيق. تعمية (Anonymization) إزالة هوية لا تعود. تحليل واختبار يعملان بمقنع غالبًا بلا حاجة لهوية.",
      "حوكمة (Governance) كتالوج بيانات بمالك ووصف وجودة وسلالة وتصنيف، وسياسات احتفاظ وحذف وتدقيق وصول. هدفها ثقة واكتشاف آمن لا بيروقراطية: محلل يجد جدولًا موثوقًا بدل نسخة ظل غير محمية.",
    ],
    explanationEn: [
      "Data classification is security first: public, internal, sensitive, personal (PII like email, phone, address). Every dataset has an accountable owner and declared processing purpose; ownerless data has no real protection and nobody deciding its deletion.",
      "Least privilege: an analyst sees masked aggregates, not raw customer emails; a load pipeline writes one table, not the whole warehouse; temporary access expires. Broad convenient permission today is a huge leak tomorrow.",
      "Masking replaces sensitive values with non-revealing ones keeping analytical shape: masked email, city instead of exact address. Anonymization irreversibly removes identity. Analytics and testing usually work masked with no identity need.",
      "Governance is a data catalog with owner, description, quality, lineage, classification, plus retention, deletion, and access-audit policies. Its goal is trust and safe discovery, not bureaucracy: an analyst finds a trusted table instead of an unprotected shadow copy.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عرض مقنع للمحلل",
          en: "Start here: an easy example first—a masked analyst view",
        },
        paragraphs: {
          ar: [
            "عرض يخفي بريدًا ويعمم مدينة ويبقي مقاييس. محلل يعمل بلا هوية عملاء.",
            "قارن ما يراه المحلل بما في الجدول الخام؛ الفرق هو أقل امتياز عمليًا.",
          ],
          en: [
            "A view masking email, generalizing city, keeping measures. The analyst works without customer identity.",
            "Compare what the analyst sees versus raw table; the difference is least privilege in practice.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE VIEW analytics.customers_masked AS\nSELECT customer_id,\n  CONCAT(LEFT(email, 1), '***@', SPLIT_PART(email, '@', 2)) AS email_masked,\n  city,\n  DATE_TRUNC('month', created_at) AS signup_month\nFROM raw.customers;",
          explanation: {
            ar: "(1) عرض تحليلي منفصل عن الخام. (2) معرف داخلي بلا اسم. (3) بريد مقنع بحرف أول ونطاق. (4-5) مدينة وشهر تسجيل معممان. تحليل سلوك ممكن وهوية محمية.",
            en: "(1) Analytics view separate from raw. (2) Internal id, no name. (3) Email masked to first letter and domain. (4-5) Generalized city and signup month. Behavior analysis possible, identity protected.",
          },
          expectedOutput:
            "customer_id | email_masked | city  | signup_month\n77          | s***@example.com | Cairo | 2026-11-01",
        },
        table: {
          title: {
            ar: "قرار: خام أم مقنع أم مجمع؟",
            en: "Decision: raw, masked, or aggregated?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحليل سلوك شراء",
                "مقنع بمعرف داخلي",
                "بلا هوية مباشرة",
              ],
              cellsEn: [
                "Purchase behavior analysis",
                "Masked with internal id",
                "No direct identity",
              ],
            },
            {
              cellsAr: [
                "تقرير إيراد مدينة",
                "مجمع بلا أفراد",
                "لا حاجة صف عميل",
              ],
              cellsEn: [
                "City revenue report",
                "Aggregated, no individuals",
                "No customer-row need",
              ],
            },
            {
              cellsAr: [
                "دعم عميل بعينه بطلب",
                "خام بوصول مؤقت مدقق",
                "غرض محدد وينتهي",
              ],
              cellsEn: [
                "Supporting a specific customer on request",
                "Raw, temporary audited access",
                "Specific purpose, expires",
              ],
            },
            {
              cellsAr: ["اختبار خط", "مولد أو مقنع", "شكل واقعي بلا هوية"],
              cellsEn: [
                "Pipeline testing",
                "Generated or masked",
                "Realistic shape, no identity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أدوار وصول وتدقيق",
          en: "Access roles and audit",
        },
        paragraphs: {
          ar: [
            "أدوار بمجموعات لا أفراد: محللون قراءة مقنع، مهندسو بيانات كتابة مرحلي، خدمة تحميل جدولها فقط. كل وصول حساس مسجل بمن ومتى ولماذا.",
            "مراجعة صلاحيات دورية تسحب ما لم يعد يلزم؛ صلاحية منسية باب مفتوح.",
          ],
          en: [
            "Roles by group, not individuals: analysts read masked, data engineers write staging, load service only its table. Every sensitive access logged with who, when, why.",
            "Periodic permission review revokes what's no longer needed; forgotten permission is an open door.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "GRANT SELECT ON analytics.customers_masked TO ROLE analysts;\nGRANT INSERT, UPDATE ON staging.orders TO ROLE loader_service;\nREVOKE ALL ON raw.customers FROM ROLE analysts;",
          explanation: {
            ar: "(1) محللون يقرأون مقنعًا فقط. (2) خدمة تحميل تكتب مرحليها فقط. (3) سحب صريح لخام حساس من محللين. أقل امتياز مكتوب بصلاحيات لا نية حسنة.",
            en: "(1) Analysts read masked only. (2) Load service writes only its staging. (3) Explicit revoke of sensitive raw from analysts. Least privilege written as permissions, not good intentions.",
          },
          expectedOutput:
            "grants applied; analysts cannot select raw.customers",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: تشفير وأسرار خارج الشيفرة",
            en: "Security: encryption and secrets outside code",
          },
          body: {
            ar: "TLS نقلًا وتشفير تخزين ومفاتيح مدارة وأسرار بيئة أو مدير أسرار؛ بيانات حساسة بلا تشفير أو سر في Git تسريب ينتظر وقتًا فقط.",
            en: "TLS in transit, encryption at rest, managed keys, secrets in environment or secret manager; sensitive data unencrypted or a secret in Git is a leak awaiting time.",
          },
        },
      },
      {
        title: {
          ar: "حذف واحتفاظ عبر الخط كله",
          en: "Deletion and retention across the whole pipeline",
        },
        paragraphs: {
          ar: [
            "طلب حذف عميل يمتد خامًا ومستودعًا ونسخًا وإصدارات بحيرة وملفات اختبار، بتوثيق إتمام ومهلة قانونية. حذف جدول واحد وترك نسخ ادعاء لا امتثال.",
            "احتفاظ بمدة معلنة لكل تصنيف: خام تشغيلي أقصر، مجمعات مجهولة أطول، حذف آلي عند انتهاء.",
          ],
          en: [
            "A customer deletion request spans raw, warehouse, backups, lake versions, and test files, with documented completion and legal deadline. Deleting one table leaving copies is a claim, not compliance.",
            "Retention with declared duration per classification: operational raw shorter, anonymous aggregates longer, automatic deletion at expiry.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Deletion runbook: customer_id=77\n1) raw.customers delete  2) warehouse dims/facts anonymize\n3) lake versions expire  4) backups age out per policy\n5) test fixtures purge   6) completion logged with date+owner",
          explanation: {
            ar: "(1-2) حذف خام وتعمية مستودع. (3-4) انتهاء إصدارات ونسخ بسياسة. (5-6) تطهير اختبار وتوثيق إتمام بمالك وتاريخ. حذف شامل قابل إثبات.",
            en: "(1-2) Raw delete and warehouse anonymization. (3-4) Version and backup expiry by policy. (5-6) Test purge and completion logged with owner and date. Provably complete deletion.",
          },
          expectedOutput: "deletion completed and logged for customer 77",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محلل يقرأ خامًا شخصيًا",
          en: "Mistake: analyst reading raw personal data",
        },
        body: {
          ar: "حاجة تحليل لا تبرر هوية؛ مقنع أو مجمع بأقل امتياز.",
          en: "Analytics need doesn't justify identity; masked or aggregated least privilege.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف جدول وترك نسخ",
          en: "Mistake: deleting one table, leaving copies",
        },
        body: {
          ar: "حق حذف لم يتم وإثبات مستحيل؛ حذف شامل موثق عبر الخط.",
          en: "Deletion right unfulfilled, proof impossible; documented end-to-end deletion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات بلا مالك وتصنيف",
          en: "Mistake: data without owner and classification",
        },
        body: {
          ar: "لا حماية ولا احتفاظ ولا قرار حذف؛ مالك وتصنيف لكل مجموعة.",
          en: "No protection, retention, or deletion decision; owner and classification per dataset.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عرض مقنع وصلاحيات",
          en: "Exercise: masked view and permissions",
        },
        prompt: {
          ar: "ابنِ عرض عملاء مقنعًا وامنح محللين قراءته واسحب خامًا واختبر رفض وصول خام.",
          en: "Build a masked customers view, grant analysts read, revoke raw, test raw access denial.",
        },
        requirements: {
          ar: ["هوية مخفية ومقاييس باقية.", "رفض خام مثبت باختبار."],
          en: ["Identity hidden, measures kept.", "Raw denial proven by test."],
        },
        hint: {
          ar: "GRANT على عرض لا جدول خام.",
          en: "GRANT on view, not raw table.",
        },
        solution: {
          language: "sql",
          code: "GRANT SELECT ON analytics.customers_masked TO ROLE analysts;\n-- as analyst: SELECT * FROM raw.customers; -- must fail: permission denied",
          explanation: {
            ar: "رفض مثبت خير من افتراض حماية.",
            en: "Proven denial beats assumed protection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة حذف شامل",
          en: "Exercise: end-to-end deletion plan",
        },
        prompt: {
          ar: "وثق خطة حذف عميل عبر خام ومستودع وبحيرة ونسخ واختبار بمالك ومهلة وإثبات.",
          en: "Document customer deletion across raw, warehouse, lake, backups, tests with owner, deadline, proof.",
        },
        requirements: {
          ar: ["كل نسخة مسماة بمكانها.", "إثبات إتمام موثق."],
          en: ["Every copy named by location.", "Documented completion proof."],
        },
        hint: {
          ar: "تتبع سلالة العميل عبر الخط.",
          en: "Trace the customer through pipeline lineage.",
        },
        solution: {
          language: "text",
          code: "Owner: data-team. Deadline: 30 days. Scope: raw, warehouse, lake versions, backups, fixtures. Proof: deletion log entry.",
          explanation: {
            ar: "خطة شاملة تجعل حق الحذف عملية لا أمنية.",
            en: "A complete plan makes deletion rights an operation, not a wish.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصنيف ومالك لكل مجموعة بيانات.",
      "أقل امتياز بصلاحيات مكتوبة ومراجعة دورية.",
      "مقنع ومجمع للتحليل، خام لغرض مدقق مؤقت.",
      "تشفير وأسرار خارج شيفرة دائمًا.",
      "حذف شامل موثق واحتفاظ معلن لكل تصنيف.",
    ],
    takeawaysEn: [
      "Classification and owner per dataset.",
      "Least privilege as written permissions, reviewed periodically.",
      "Masked/aggregated for analytics; raw for temporary audited purpose.",
      "Encryption and secrets outside code always.",
      "Documented end-to-end deletion; declared retention per classification.",
    ],
    glossary: [
      {
        term: "PII",
        termAr: "بيانات شخصية",
        definition: {
          ar: "معلومات تعرّف فردًا كبريد وهاتف وعنوان.",
          en: "Information identifying an individual: email, phone, address.",
        },
      },
      {
        term: "Least privilege",
        termAr: "أقل امتياز",
        definition: {
          ar: "أدنى وصول لازم لغرض محدد وينتهي.",
          en: "Minimum access for a specific purpose, expiring.",
        },
      },
      {
        term: "Masking",
        termAr: "إخفاء",
        definition: {
          ar: "استبدال حساس بقيمة غير كاشفة بشكل تحليلي.",
          en: "Replacing sensitive values non-revealingly, keeping analytical shape.",
        },
      },
      {
        term: "Governance",
        termAr: "حوكمة",
        definition: {
          ar: "مالكون وكتالوج وسياسات ثقة واكتشاف آمن.",
          en: "Owners, catalog, policies for trust and safe discovery.",
        },
      },
      {
        term: "Retention",
        termAr: "احتفاظ",
        definition: {
          ar: "مدة حفظ معلنة ثم حذف آلي.",
          en: "Declared keeping duration, then automatic deletion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: masked view\nCREATE VIEW analytics.customers_masked AS\nSELECT customer_id, city, DATE_TRUNC('month', created_at) AS signup_month\nFROM raw.customers;",
    quiz: [
      {
        questionAr: "محلل يحتاج سلوك شراء لا هوية. الوصول الصحيح؟",
        questionEn:
          "Analyst needs purchase behavior, not identity. Correct access?",
        optionsAr: [
          "عرض مقنع بمعرف داخلي",
          "خام كامل ببريد وهاتف",
          "نسخة لابتوب",
          "صلاحية مدير",
        ],
        optionsEn: [
          "Masked view with internal id",
          "Full raw with email and phone",
          "Laptop copy",
          "Admin permission",
        ],
        answer: 0,
        explanationAr: "أقل امتياز يعطي غرضًا بلا هوية زائدة.",
        explanationEn:
          "Least privilege serves purpose without excess identity.",
      },
      {
        questionAr: "حذفت عميلًا من مستودع وبقي خام ونسخ. الامتثال؟",
        questionEn:
          "Customer deleted from warehouse but raw and backups remain. Compliance?",
        optionsAr: [
          "تام",
          "ناقص: حذف شامل موثق عبر كل نسخة",
          "تام إن لم يشتكِ",
          "يحتاج حذف تقرير فقط",
        ],
        optionsEn: [
          "Complete",
          "Incomplete: documented deletion across every copy",
          "Complete if no complaint",
          "Only report deletion needed",
        ],
        answer: 1,
        explanationAr: "حق حذف يشمل النسخ لا واجهة واحدة.",
        explanationEn: "Deletion rights cover copies, not one surface.",
      },
      {
        questionAr: "مجموعة بيانات بلا مالك ولا تصنيف. الخطر البنيوي؟",
        questionEn: "Dataset with no owner or classification. Structural risk?",
        optionsAr: [
          "بطء استعلام",
          "أعمدة كثيرة",
          "لا حماية ولا احتفاظ ولا قرار حذف مسؤول",
          "حجم كبير",
        ],
        optionsEn: [
          "Slow queries",
          "Many columns",
          "No protection, retention, or accountable deletion decision",
          "Large size",
        ],
        answer: 2,
        explanationAr: "الملكية والتصنيف أساس كل حماية لاحقة.",
        explanationEn:
          "Ownership and classification ground all later protection.",
      },
      {
        questionAr: "سر قاعدة في سكربت Git. أول إجراء؟",
        questionEn: "Database secret in a Git script. First action?",
        optionsAr: [
          "حذف سطر فقط",
          "إخفاء مستودع",
          "تجاهل إن كان خاصًا",
          "تدويره فورًا ثم نقله لمدير أسرار وتنظيف تاريخ",
        ],
        optionsEn: [
          "Delete line only",
          "Hide repository",
          "Ignore if private",
          "Rotate immediately, move to secret manager, clean history",
        ],
        answer: 3,
        explanationAr: "ما دخل Git مسرب حتى بعد الحذف.",
        explanationEn: "Whatever entered Git is leaked even after deletion.",
      },
    ],
  },
  {
    slug: "performance-cost-optimization",
    titleAr:
      "الأداء والكلفة (Performance & Cost): تقسيم وتقليم (Pruning) وملفات صغيرة ومسح محسوب",
    titleEn:
      "Performance and cost: partitioning, pruning, small files, and measured scanning",
    summaryAr:
      "تجعل استعلامات متجر سند سريعة ورخيصة بقياس لا تخمين: تقسيم وتقليم أقسام وتجميع وترتيب وملفات مضغوطة وذاكرة نتائج، وكلفة مسح لكل استعلام وميزانية فريق.",
    summaryEn:
      "You make Sanad Store queries fast and cheap by measurement, not guessing: partitioning and pruning, clustering and ordering, compacted files, result caching, per-query scan cost, and team budgets.",
    duration: "90 دقيقة",
    source:
      "https://cloud.google.com/bigquery/docs/best-practices-performance-overview",
    prerequisitesAr: [
      "الدرس السابق: أمن البيانات والخصوصية والحوكمة (Security, Privacy & Governance): أقل امتياز وإخفاء وحق حذف.",
      "بحيرة ومستودع واستعلامات SQL.",
    ],
    prerequisitesEn: [
      "Previous lesson: Data security, privacy, and governance: least privilege, masking, and deletion rights.",
      "Lakehouse, warehouse, SQL queries.",
    ],
    objectivesAr: [
      "قياس مسح وزمن استعلام قبل تحسينه.",
      "تقسيم بتاريخ وتقليم أقسام بمرشح صريح.",
      "تجميع وترتيب بمفاتيح استعلام شائعة.",
      "ضغط ملفات صغيرة وإدارة حجم قسم.",
      "كلفة لكل استعلام وميزانية وتنبيه فريق.",
    ],
    objectivesEn: [
      "Measure query scan and time before optimizing.",
      "Partition by date and prune with explicit filters.",
      "Cluster and order by common query keys.",
      "Compact small files and manage partition size.",
      "Per-query cost, budgets, and team alerts.",
    ],
    explanationAr: [
      "تحسين بلا قياس تخمين مكلف: سجل زمن استعلام ومسح بايتات وصفوف قبل تغيير، ثم غيّر عاملًا واحدًا وقارن. أغلب كلفة مستودع سحابي مسح بيانات؛ استعلام يمسح TB ليجيب عن يوم واحد تصميم لا قدر.",
      "التقسيم (Partitioning) بتاريخ يخزن كل يوم منفصلًا، ومرشح تاريخ صريح يقلم (Pruning) بقية الأيام فلا تُمسح. مرشح ملفوف بدالة على عمود التقسيم قد يعطل التقليم؛ اكتب مرشحًا مباشرًا على العمود.",
      "التجميع والترتيب (Clustering) داخل القسم بمفتاح استعلام شائع كمدينة أو منتج يجعل مرشحاته تتخطى كتلا. اختيار مفاتيح من استعلامات حقيقية مسجلة لا حدس، وكثرة مفاتيح تفتت بلا فائدة.",
      "كلفة لكل استعلام مرئية لفريقها بميزانية وتنبيه تصنع سلوكًا رشيدًا أسرع من محاضرات: لوحة تعرض أغلى استعلامات ومالكيها ومسحها، وتحسين يقاس بمال موفر لا انطباع سرعة.",
    ],
    explanationEn: [
      "Optimization without measurement is expensive guessing: record query time, bytes scanned, and rows before changing, then change one factor and compare. Most cloud warehouse cost is data scanning; a query scanning TB to answer one day is design, not fate.",
      "Partitioning by date stores each day separately; an explicit date filter prunes other days unscanned. A filter wrapped in a function on the partition column can defeat pruning; filter the column directly.",
      "Clustering and ordering within partitions by a common query key like city or product lets its filters skip blocks. Choose keys from logged real queries, not intuition; too many keys fragment without benefit.",
      "Per-query cost visible to its team with budget and alerts creates rational behavior faster than lectures: a dashboard of costliest queries, owners, and scans; optimization measured in money saved, not speed impressions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مرشح يقلم أقسامًا",
          en: "Start here: an easy example first—a filter that prunes partitions",
        },
        paragraphs: {
          ar: [
            "استعلام يوم واحد على جدول مقسم بتاريخ. قارن مسحه باستعلام بلا مرشح ولاحظ الفرق.",
            "غيّر المرشح لدالة على التاريخ ولاحظ احتمال فقد تقليم في خطة التنفيذ.",
          ],
          en: [
            "One-day query on a date-partitioned table. Compare its scan with an unfiltered query and notice the difference.",
            "Wrap the filter in a function on date and watch possible pruning loss in the execution plan.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT product_id, SUM(amount) AS revenue\nFROM fact_sales\nWHERE sale_date = DATE '2026-12-27'\nGROUP BY product_id;",
          explanation: {
            ar: "(1) مقياس بحسب منتج. (2) حقيقة مقسمة بتاريخ. (3) مرشح تاريخ مباشر يقلم كل الأقسام عدا يومًا. (4) تجميع على المقلم فقط؛ مسح وكلفة بجزء صغير من الكل.",
            en: "(1) Measure by product. (2) Date-partitioned fact. (3) Direct date filter prunes all partitions but one day. (4) Aggregate only pruned data; scan and cost a small fraction of all.",
          },
          expectedOutput:
            "scanned 38 MB (1 partition) vs 14 GB unfiltered (example)",
        },
        table: {
          title: {
            ar: "قرار: أي تحسين لأي ألم؟",
            en: "Decision: which optimization for which pain?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استعلام يوم يمسح سنوات",
                "تقسيم تاريخ ومرشح مباشر",
                "تقليم أقسام",
              ],
              cellsEn: [
                "Day query scans years",
                "Date partition, direct filter",
                "Partition pruning",
              ],
            },
            {
              cellsAr: [
                "مرشح مدينة بطيء داخل قسم",
                "تجميع وترتيب بمدينة",
                "تخطي كتل",
              ],
              cellsEn: [
                "Slow city filter in partition",
                "Cluster/order by city",
                "Block skipping",
              ],
            },
            {
              cellsAr: [
                "قراءة بحيرة متدهورة تدريجيًا",
                "ضغط ملفات صغيرة",
                "ملفات كبيرة مرتبة",
              ],
              cellsEn: [
                "Gradually degrading lake reads",
                "Compact small files",
                "Large ordered files",
              ],
            },
            {
              cellsAr: [
                "تقرير نفسه كل ساعة",
                "جدول مجمع أو ذاكرة نتيجة",
                "لا إعادة مسح خام",
              ],
              cellsEn: [
                "Same report hourly",
                "Aggregate table or result cache",
                "No raw rescan",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قياس قبل وبعد بعامل واحد",
          en: "Measure before and after, one factor",
        },
        paragraphs: {
          ar: [
            "سجل مسح وزمن استعلام غالٍ، أضف تقسيمًا أو تجميعًا، أعد قياس نفس الاستعلام. تحسين مثبت برقم يقنع ويبقى.",
            "استعلامات متكررة بنفس نتيجة ترشح لذاكرة نتائج أو جدول مجمع جاهز بدل إعادة مسح خام.",
          ],
          en: [
            "Record an expensive query's scan and time, add partitioning or clustering, remeasure the same query. Number-proven optimization convinces and lasts.",
            "Repeated queries with the same result candidate for result cache or a ready aggregate table instead of rescanning raw.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- before: full scan 14 GB, 48s\n-- add partition by sale_date + cluster by product_id\n-- after: same query, scanned 38 MB, 0.8s\nSELECT query, bytes_scanned, duration_ms, user_email\nFROM query_history ORDER BY bytes_scanned DESC LIMIT 10;",
          explanation: {
            ar: "(1-3) قبل وبعد موثقان بمسح وزمن لنفس الاستعلام. (4-5) سجل استعلامات بأغلى مسح ومالك؛ قائمة تحسين مرتبة بأثر مالي لا حدس.",
            en: "(1-3) Before/after documented with scan and time for the same query. (4-5) Query history by costliest scan and owner; an improvement list ordered by financial impact, not intuition.",
          },
          expectedOutput:
            "top query: 14 GB scanned by dashboard_refresh (example)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: قس، غيّر عاملًا، قارن",
            en: "Rule: measure, change one factor, compare",
          },
          body: {
            ar: "تحسينات متزامنة كثيرة تخفي أيها نفع وأيها ضر؛ عامل واحد وقياس قبل وبعد علم تشغيل لا ذوق.",
            en: "Many simultaneous optimizations hide which helped or hurt; one factor with before/after measurement is operations science, not taste.",
          },
        },
      },
      {
        title: {
          ar: "ملفات صغيرة وجدول مجمع",
          en: "Small files and aggregate tables",
        },
        paragraphs: {
          ar: [
            "ضغط ملفات بحيرة صغيرة وترتيبها، وجدول مجمع يومي يجيب تقارير شائعة بلا مسح حقيقة ضخمة كل مرة. تجميع مسبق مقايضة تخزين صغير بمسح متكرر كبير.",
            "جدول مجمع يوثق حبيبيته وحداثته حتى لا يجيب سؤالًا أدق من حبيبيته بصمت خاطئ.",
          ],
          en: [
            "Compact small lake files and order them; a daily aggregate table answers common reports without scanning the huge fact each time. Pre-aggregation trades small storage for large repeated scans.",
            "An aggregate table documents grain and freshness so it never silently answers a finer-grained question wrongly.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE agg_daily_category AS\nSELECT sale_date, category, SUM(amount) AS revenue, COUNT(*) AS orders\nFROM fact_sales GROUP BY sale_date, category;",
          explanation: {
            ar: "(1) جدول مجمع جاهز لتقارير شائعة. (2-3) حبيبية يوم وفئة بمقاييس مجمعة من الحقيقة مرة واحدة. تقرير يومي يقرأ صغيرًا بدل مسح ضخم متكرر.",
            en: "(1) Ready aggregate table for common reports. (2-3) Day-category grain aggregated from the fact once. Daily reports read small instead of repeatedly scanning huge.",
          },
          expectedOutput: "agg table: 365 x categories rows vs fact millions",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس قبل",
          en: "Mistake: optimizing without before-measurement",
        },
        body: {
          ar: "لا تعرف نفعًا من ضرر؛ مسح وزمن موثقان قبل أي تغيير.",
          en: "You can't tell help from harm; documented scan and time before any change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرشح ملفوف يعطل تقليمًا",
          en: "Mistake: wrapped filter defeating pruning",
        },
        body: {
          ar: "دالة على عمود قسم تمسح الكل؛ مرشح مباشر على العمود.",
          en: "Function on partition column scans all; direct column filter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلفة استعلام خفية عن فريق",
          en: "Mistake: query cost hidden from team",
        },
        body: {
          ar: "مسح ضخم يتكرر بلا مالك؛ لوحة أغلى استعلامات وميزانية تنبيه.",
          en: "Huge scans repeat ownerless; costliest-query dashboard and budget alerts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقليم مثبت",
          en: "Exercise: proven pruning",
        },
        prompt: {
          ar: "قارن مسح استعلام بيوم واحد مقابل بلا مرشح على جدول مقسم ووثق الرقمين.",
          en: "Compare scan of a one-day query versus unfiltered on a partitioned table; document both numbers.",
        },
        requirements: {
          ar: ["نفس استعلام عدا مرشح تاريخ.", "مسح وزمن موثقان."],
          en: ["Same query except date filter.", "Documented scan and time."],
        },
        hint: {
          ar: "خطة تنفيذ أو إحصاءات مسح من المحرك.",
          en: "Execution plan or engine scan statistics.",
        },
        solution: {
          language: "sql",
          code: "SELECT SUM(amount) FROM fact_sales WHERE sale_date = DATE '2026-12-27';\nSELECT SUM(amount) FROM fact_sales;",
          explanation: {
            ar: "فرق مسح برقم يحول تقليمًا من نظرية لدليل.",
            en: "Scan difference in numbers turns pruning from theory into evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أغلى استعلامات",
          en: "Exercise: costliest queries",
        },
        prompt: {
          ar: "استخرج أغلى عشرة استعلامات مسحًا واقترح تحسينًا واحدًا مقاسًا لأعلاها.",
          en: "Extract ten costliest queries by scan; propose one measured optimization for the top.",
        },
        requirements: {
          ar: ["مالك لكل استعلام غالٍ.", "تحسين بعامل واحد وقياس متوقع."],
          en: [
            "Owner per costly query.",
            "One-factor optimization with expected measurement.",
          ],
        },
        hint: {
          ar: "سجل استعلامات المستودع مصدرك.",
          en: "Warehouse query history is your source.",
        },
        solution: {
          language: "sql",
          code: "SELECT user_email, SUM(bytes_scanned) AS scanned FROM query_history GROUP BY user_email ORDER BY scanned DESC LIMIT 10;",
          explanation: {
            ar: "كلفة بمالك تصنع تحسينًا مسؤولًا لا لومًا عامًا.",
            en: "Cost with owners creates accountable optimization, not general blame.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قس مسحًا وزمنًا قبل تحسين وبعده.",
      "تقسيم تاريخ ومرشح مباشر يقلم أقسامًا.",
      "تجميع بمفاتيح استعلام حقيقية مسجلة.",
      "ضغط ملفات وجداول مجمعة ضد مسح متكرر.",
      "كلفة بمالك وميزانية تصنع رشادًا.",
    ],
    takeawaysEn: [
      "Measure scan and time before and after optimizing.",
      "Date partitioning and direct filters prune partitions.",
      "Cluster by logged real query keys.",
      "Compaction and aggregates against repeated scanning.",
      "Cost with owners and budgets creates rationality.",
    ],
    glossary: [
      {
        term: "Partition pruning",
        termAr: "تقليم أقسام",
        definition: {
          ar: "تخطي أقسام لا تطابق مرشحًا فلا تمسح.",
          en: "Skipping partitions not matching a filter, unscanned.",
        },
      },
      {
        term: "Clustering",
        termAr: "تجميع وترتيب",
        definition: {
          ar: "ترتيب داخل قسم بمفتاح استعلام لتخطي كتل.",
          en: "Ordering within partitions by query key to skip blocks.",
        },
      },
      {
        term: "Bytes scanned",
        termAr: "بايتات ممسوحة",
        definition: {
          ar: "حجم بيانات قرأه استعلام وكلفته الأساسية.",
          en: "Data volume a query read; its core cost.",
        },
      },
      {
        term: "Aggregate table",
        termAr: "جدول مجمع",
        definition: {
          ar: "نتائج مجمعة جاهزة لتقارير شائعة.",
          en: "Ready aggregated results for common reports.",
        },
      },
      {
        term: "Compaction",
        termAr: "ضغط ملفات",
        definition: {
          ar: "دمج صغيرة كثيرة في كبيرة مرتبة.",
          en: "Merging many small files into large ordered ones.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: pruning\nSELECT product_id, SUM(amount) AS revenue\nFROM fact_sales\nWHERE sale_date = DATE '2026-12-27'\nGROUP BY product_id;",
    quiz: [
      {
        questionAr: "استعلام يوم واحد يمسح ثلاث سنوات. الإصلاح الأول؟",
        questionEn: "One-day query scans three years. First fix?",
        optionsAr: [
          "تقسيم بتاريخ ومرشح تاريخ مباشر يقلم",
          "ذاكرة أكبر",
          "استعلام أبطأ",
          "حذف تاريخ قديم فورًا",
        ],
        optionsEn: [
          "Date partitioning with direct date filter pruning",
          "Bigger memory",
          "Slower query",
          "Immediately deleting old history",
        ],
        answer: 0,
        explanationAr: "تقليم يمنع مسح ما لا يلزم أصلًا.",
        explanationEn: "Pruning prevents scanning what's unneeded at all.",
      },
      {
        questionAr:
          "مرشح WHERE DATE(created_at)=... على قسم تاريخ بطيء. السبب؟",
        questionEn:
          "WHERE DATE(created_at)=... on a date partition is slow. Cause?",
        optionsAr: [
          "تاريخ غير مهم",
          "دالة على عمود القسم قد تعطل التقليم",
          "تجميع زائد",
          "مفتاح بديل",
        ],
        optionsEn: [
          "Date unimportant",
          "Function on partition column can defeat pruning",
          "Excess aggregation",
          "Surrogate key",
        ],
        answer: 1,
        explanationAr: "مرشح مباشر على عمود القسم شرط تقليم.",
        explanationEn:
          "Direct filter on partition column is pruning's condition.",
      },
      {
        questionAr: "تحسينات خمسة طبقت معًا وتحسن الرقم. المشكلة المنهجية؟",
        questionEn:
          "Five optimizations applied together; number improved. Methodological problem?",
        optionsAr: [
          "تحسن ممنوع",
          "قياس زائد",
          "لا تعرف أيها نفع أو ضر للتراجع الانتقائي",
          "عامل واحد بطيء دائمًا",
        ],
        optionsEn: [
          "Improvement forbidden",
          "Excess measurement",
          "You don't know which helped or hurt for selective rollback",
          "One factor always slow",
        ],
        answer: 2,
        explanationAr: "عامل واحد وقياس يجعلان أثرًا قابل عزو.",
        explanationEn: "One factor plus measurement makes impact attributable.",
      },
      {
        questionAr: "تقرير نفسه يمسح حقيقة ضخمة كل ساعة. الحل البنيوي؟",
        questionEn: "Same report scans huge fact hourly. Structural solution?",
        optionsAr: [
          "مسح أسرع بشعار",
          "حذف تقرير",
          "أقسام أكثر بلا مرشح",
          "جدول مجمع بحبيبية التقرير أو ذاكرة نتيجة",
        ],
        optionsEn: [
          "Faster scan by slogan",
          "Delete report",
          "More partitions without filter",
          "Aggregate table at report grain or result cache",
        ],
        answer: 3,
        explanationAr: "تجميع مسبق يستبدل مسحًا متكررًا بقراءة صغيرة.",
        explanationEn:
          "Pre-aggregation replaces repeated scanning with small reads.",
      },
    ],
  },
];
