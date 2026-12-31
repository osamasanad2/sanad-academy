import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "incremental-models-backfills",
    titleAr: "النماذج التزايدية والملء الرجعي (Incremental Models & Backfills)",
    titleEn: "Incremental Models and Backfills",
    summaryAr:
      "جدول حقائق بمليارات الصفوف لا يعاد بناؤه كاملًا كل ساعة. تتعلم النماذج التزايدية في dbt (Incremental Models) باستراتيجيات دمج وحذف-إدراج، ونوافذ نظر خلفي (Lookback) للبيانات المتأخرة، وملء رجعي (Backfill) آمن عند إصلاح منطق أو وصول تاريخ.",
    summaryEn:
      "A billion-row fact table is not rebuilt fully every hour. You learn dbt incremental models with merge and delete-insert strategies, lookback windows for late data, and safe backfills when fixing logic or receiving history.",
    duration: "80 دقيقة",
    source: "https://docs.getdbt.com/docs/build/incremental-models",
    prerequisitesAr: [
      "دروس dbt والنمذجة واللقطات.",
      "مفهوم عدم التكرار وإعادة التشغيل من وحدة الإدخال.",
    ],
    prerequisitesEn: [
      "dbt, modelling, and snapshots lessons.",
      "Idempotency and rerun concepts from the ingestion unit.",
    ],
    objectivesAr: [
      "ضبط نموذج تزايدي بمفتاح فريد واستراتيجية دمج.",
      "تصميم نافذة نظر خلفي تلتقط متأخرًا دون إعادة كاملة.",
      "تنفيذ ملء رجعي محدود النطاق بأمان وقابلية إعادة.",
      "تشخيص تزايدي فاسد: تكرار أو فجوة أو منطق قديم عالق.",
      "اختيار بين إعادة كاملة وتزايدي بمعايير حجم وكلفة وصحة.",
    ],
    objectivesEn: [
      "Configure an incremental model with unique key and merge strategy.",
      "Design a lookback window catching late data without full rebuild.",
      "Execute a safely scoped, rerunnable backfill.",
      "Diagnose broken incremental: duplication, gaps, or stuck old logic.",
      "Choose full rebuild versus incremental by volume, cost, correctness.",
    ],
    explanationAr: [
      "النموذج التزايدي (Incremental Model) في dbt يبني الجدول كاملًا أول مرة، ثم في التشغيلات التالية يعالج فقط الصفوف الجديدة أو المتغيرة ويدمجها في الجدول القائم. مفتاحه الفريد (Unique Key) يعرّف الصف، واستراتيجيته تحدد الدمج: دمج (Merge) يحدّث الموجود ويدرج الجديد بمفتاحه، وحذف-إدراج (Delete+Insert) يحذف نطاقًا كيوم ثم يدرج حسابه الجديد — مناسب عندما تعيد حساب أيام كاملة. الشرط التزايدي في SQL يصفّي المصدر لما بعد آخر معالجة غالبًا بوقت حدث أو تحميل. المكسب كلفة وزمن هائلان على جداول ضخمة؛ الثمن تعقيد صحة يجب إدارته بوعي لا إنكاره.",
      "أعداء التزايدي ثلاثة. بيانات متأخرة (Late-Arriving Data): طلب أمس يصل اليوم بعد إغلاق نافذتك فيضيع إن صفّيت بصرامة؛ علاجها نافذة نظر خلفي (Lookback Window) تعيد معالجة آخر أيام قليلة كل تشغيل بدمج عديم الأثر فيلتقط المتأخر ويصحح المعدّل. منطق جديد عالق: غيّرت تعريف إيراد فالتزايدي يطبقه على الجديد فقط ويبقى التاريخ بالمنطق القديم خليطًا صامتًا؛ علاجه ملء رجعي أو إعادة كاملة موثقة. مفتاح غير فريد فعلًا: دمج بمفتاح مكرر يضاعف أو يفشل؛ اختبار فريد على المفتاح شرط تشغيل لا زخرفة. تزايدي بلا نظر خلفي واختبارات وخطط ملء رجعي دين صحة مؤجل.",
      "الملء الرجعي (Backfill) إعادة معالجة نطاق تاريخي محدد: إصلاح منطق شهر، وصول تاريخ مصدر جديد، تصحيح حادث إدخال. آمن عندما يكون محدود النطاق، عديم الأثر عند التكرار، مختبَرًا قبل وبعد بتطابق مجاميع، ومجدولًا بعيدًا عن ذروة أحمال اللوحات، وموثقًا بسبب ونطاق ومالك. إعادة كاملة (Full Refresh) أبسط وأصح دائمًا متى احتملها الحجم والزمن؛ لا تتزايد لمجرد الإعجاب بالتقنية. قاعدة عملية: ابدأ كاملًا، وقس زمن وكلفة البناء، وتزايد عندما يوجع القياس فعلًا، مع نظر خلفي واختبارات من أول يوم تزايدي.",
    ],
    explanationEn: [
      "An incremental model in dbt builds the table fully first time, then subsequent runs process only new or changed rows and merge them into the existing table. Its unique key identifies rows; its strategy defines merging: merge updates existing and inserts new by key, delete+insert deletes a range like a day then inserts its recomputation — fit when recomputing whole days. The incremental SQL condition filters source to after last processing, usually by event or load time. Gains are huge cost and time on large tables; the price is correctness complexity to manage consciously, not deny.",
      "Incremental has three enemies. Late-arriving data: yesterday's order arrives today after your window closed and is lost under strict filtering; cure is a lookback window reprocessing the last few days every run with idempotent merge, catching late and correcting updated rows. Stuck new logic: you change the revenue definition and incremental applies it only to new data, history remaining old-logic in a silent mixture; cure is backfill or documented full refresh. A not-actually-unique key: merging on duplicated keys multiplies or fails; a unique test on the key is an operating condition, not decoration. Incremental without lookback, tests, and backfill plans is deferred correctness debt.",
      "A backfill reprocesses a defined historical range: fixing a month's logic, receiving new source history, correcting an ingestion incident. Safe when scope-limited, idempotent on repeat, tested before/after by sum reconciliation, scheduled away from dashboard peak loads, and documented with reason, range, owner. Full refresh is simpler and always correct whenever volume and time allow; do not go incremental from technology admiration. Practical rule: start full, measure build time and cost, go incremental when measurement truly hurts, with lookback and tests from the first incremental day.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — حقائق طلبات تتزايد بنظر خلفي",
          en: "From zero: an easy example first — order facts incrementing with lookback",
        },
        paragraphs: {
          ar: [
            "مثال سهل: fct_orders تزايدي بمفتاح order_id واستراتيجية دمج، يعالج طلبات آخر ثلاثة أيام كل تشغيل (نظر خلفي) فيلتقط متأخرًا ومعدّلًا ويعيد كتابتهما بلا تكرار. أول تشغيل بناء كامل، وما بعده دمج نافذة. لاحظ أن النظر الخلفي ليس إهدارًا بل ثمن صحة محسوب بأيام قليلة لا بتاريخ كامل.",
            "شرط التزايد في dbt يُكتب بحارس is_incremental حتى يعمل النموذج كاملًا أول مرة ومصفّى بعدها. اختبر النموذج بإعادة تشغيله مرتين على النافذة نفسها: الناتج مستقر بلا مضاعفة، وهو إثبات عدم أثر تزايديك قبل ثقة لوحاتك به.",
          ],
          en: [
            "Easy example: fct_orders incremental with order_id key and merge strategy, processing the last three days each run (lookback) to catch late and updated orders rewriting them without duplication. First run full build, afterwards window merge. Lookback is not waste but a correctness price paid in few days, not full history.",
            "The incremental condition in dbt is guarded by is_incremental so the model runs full first time and filtered afterwards. Test by running twice over the same window: stable output without doubling proves your incremental idempotency before dashboards trust it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- fct_orders تزايدي بنظر خلفي 3 أيام (dbt مفاهيمي)\n-- config: materialized='incremental', unique_key='order_id',\n--         incremental_strategy='merge'\nselect order_id, customer_id, ordered_at, amount\nfrom {{ ref('stg_orders') }}\nwhere status = 'completed'\n{% if is_incremental() %}\n  and ordered_at >= (select max(ordered_at) from {{ this }})\n                     - interval '3' day\n{% endif %}",
          explanation: {
            ar: "أول تشغيل بلا شرط فيبني كاملًا؛ بعدها نافذة ثلاثة أيام قبل أحدث تاريخ محفوظ تدمج بمفتاح الطلب. متأخر أمس يُلتقط ومعدّل يُصحح ومكرر لا يتضاعف.",
            en: "First run unconditioned builds fully; afterwards a three-day window before latest stored date merges by order key. Yesterday's late row is caught, updates corrected, duplicates never doubled.",
          },
          expectedOutput:
            "incremental merge: window=3d key=order_id stable on rerun",
        },
      },
      {
        title: {
          ar: "اختيار استراتيجية ونطاق ملء رجعي",
          en: "Choosing strategy and backfill scope",
        },
        paragraphs: {
          ar: [
            "استراتيجية الدمج لصفوف بمفتاح فريد تتعدل فرديًا، وحذف-إدراج عندما تعيد حساب فترة كاملة كيوم إيراد يتلقى تصحيحات كثيرة فيستبدل اليوم كله بنظافة. ملء رجعي يحدد نطاقه بأضيق ما يصلح المشكلة: شهر منطق خاطئ يملأ شهرًا لا ثلاث سنوات، ويدوّن سببًا ونطاقًا وتطابق مجاميع قبل وبعد. ملء واسع بلا حاجة كلفة ومخاطرة بلا مقابل.",
            "الجدول التالي قرار إعادة كاملة مقابل تزايدي. لاحظ أن الصحة ترجح الكاملة متى احتملتها الكلفة؛ التزايدي تحسين كلفة بثمن تعقيد، لا ترقية صحة. فريق يبدأ تزايديًا لجدول صغير يشتري تعقيدًا لم يحتج شراءه بعد.",
          ],
          en: [
            "Merge strategy for uniquely keyed rows updating individually; delete+insert when recomputing a whole period like a revenue day receiving many corrections, cleanly replacing the day. Backfill scopes to the narrowest range fixing the problem: a month of wrong logic backfills a month, not three years, documenting reason, range, and before/after sum reconciliation. Wide backfill without need is cost and risk without payoff.",
            "The table below decides full rebuild versus incremental. Correctness favours full whenever cost allows; incremental is a cost optimization at complexity price, not a correctness upgrade. A team starting incremental for a small table buys complexity it did not yet need.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: إعادة كاملة أم تزايدي؟",
            en: "Decision table: Full rebuild or incremental?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "المبرر"],
            en: ["Situation", "Choice", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "جدول صغير يبنى بدقائق",
                "إعادة كاملة",
                "أبسط وأصح دائمًا بلا تعقيد تزايدي",
              ],
              cellsEn: [
                "Small table building in minutes",
                "Full rebuild",
                "Simplest, always correct, no incremental complexity",
              ],
            },
            {
              cellsAr: [
                "حقائق ضخمة بناء كاملها ساعات",
                "تزايدي بنظر خلفي",
                "كلفة وزمن يوجعان فعلًا بالقياس",
              ],
              cellsEn: [
                "Huge facts, full build takes hours",
                "Incremental with lookback",
                "Cost/time truly hurt by measurement",
              ],
            },
            {
              cellsAr: [
                "منطق تعريف تغير اليوم",
                "ملء رجعي أو كاملة",
                "التاريخ بالمنطق القديم خليط صامت",
              ],
              cellsEn: [
                "Definition logic changed today",
                "Backfill or full",
                "History on old logic is a silent mixture",
              ],
            },
            {
              cellsAr: [
                "بيانات متأخرة شائعة أيامًا",
                "نظر خلفي أوسع من التأخر",
                "نافذة أضيق من التأخر تفقد صفوفًا",
              ],
              cellsEn: [
                "Late data commonly days late",
                "Lookback wider than lateness",
                "Window narrower than lateness loses rows",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ملء رجعي آمن خطوة بخطوة",
          en: "A safe backfill step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو: اكتشفت أن إيراد يناير شمل مستردًا خطأً لمنطق قديم. ملء آمن: وثّق سببًا ونطاق يناير ومالكًا، التقط مجموع يناير قبل، أعد معالجة يناير فقط بمنطق مصحح ودمج عديم الأثر، اختبر تطابقًا وعدم تكرار بإعادة تشغيل، قارن مجموعًا بعد وفسّر فرقه، وأعلن للمستهلكين تغير أرقام يناير وسببه. إعلان التغير جزء من الإصلاح لا مجاملة؛ أرقام تاريخية تتغير صامتًا تهدم ثقة بنيتها الاختبارات.",
            "جدول الملء بعيدًا عن ذروة لوحات ومراقبًا بمالك حاضر، واحتفظ بخطة تراجع: نسخة أو إعادة بناء من خام محفوظ. خامك الموثوق من الوحدة الأولى هو شبكة أمان كل ملء رجعي؛ بلا خام محفوظ يصبح إصلاح التاريخ مقامرة لا هندسة.",
          ],
          en: [
            "Scenario: January revenue wrongly included refunds under old logic. Safe backfill: document reason, January scope, owner; capture January sum before; reprocess January only with corrected logic and idempotent merge; test reconciliation and rerun stability; compare after-sum and explain its difference; announce January number changes and reason to consumers. Announcing change is part of the fix, not courtesy; silently changing historical numbers demolishes trust tests built.",
            "Schedule backfills away from dashboard peaks with an owner present, and keep a rollback plan: a copy or rebuild from preserved raw. Your trusted raw from unit one is every backfill's safety net; without preserved raw, fixing history is gambling, not engineering.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ملء رجعي آمن: سجل تنفيذ توضيحي\n# scope: 2026-01 only, reason: refund logic fix, owner: analytics-eng\n# before: jan_revenue=12500  after: jan_revenue=11800 (refunds excluded)\n# rerun check: stable, no duplicates; consumers notified",
          explanation: {
            ar: "نطاق ضيق وسبب ومجاميع قبل وبعد وإعادة تشغيل مستقرة وإعلان مستهلكين: خمسة عناصر تجعل الملء إصلاحًا موثوقًا لا تغييرًا غامضًا.",
            en: "Narrow scope, reason, before/after sums, stable rerun, consumer announcement: five elements making backfill a trusted fix, not a mysterious change.",
          },
          expectedOutput: "backfill jan: 12500 -> 11800 stable, notified",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: منطق جديد على تزايدي بلا ملء خليط صامت",
            en: "Warning: new logic on incremental without backfill is a silent mixture",
          },
          body: {
            ar: "تغيير تعريف مقياس في نموذج تزايدي يطبق على الجديد فقط ويترك التاريخ قديمًا. كل تغيير منطق يسأل فورًا: ملء رجعي أم إعادة كاملة؟",
            en: "Changing a metric definition in an incremental model applies to new data only, leaving history old. Every logic change immediately asks: backfill or full refresh?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تزايدي بلا نظر خلفي",
          en: "Mistake: incremental with no lookback",
        },
        body: {
          ar: "متأخر ومعدّل يضيعان صامتًا. نافذة أوسع من تأخرك المعتاد بدمج عديم الأثر.",
          en: "Late and updated rows vanish silently. Window wider than usual lateness, idempotent merge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح تزايدي غير فريد فعلًا",
          en: "Mistake: incremental key not actually unique",
        },
        body: {
          ar: "دمج يضاعف أو يفشل. اختبار فريد على المفتاح شرط تشغيل.",
          en: "Merge multiplies or fails. Unique test on the key is an operating condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملء رجعي واسع صامت بلا إعلان",
          en: "Mistake: wide silent backfill unannounced",
        },
        body: {
          ar: "كلفة ومخاطرة وأرقام تاريخية تتغير غامضًا. نطاق ضيق وتوثيق وإعلان.",
          en: "Cost, risk, mysteriously changing historical numbers. Narrow scope, document, announce.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اضبط نموذجًا تزايديًا",
          en: "Exercise: configure an incremental model",
        },
        prompt: {
          ar: "اضبط fct_orders تزايديًا: مفتاح واستراتيجية ونظر خلفي مبرر بتأخر بيانات يومين واختبار مفتاح.",
          en: "Configure fct_orders incremental: key, strategy, lookback justified by two-day data lateness, key test.",
        },
        requirements: {
          ar: [
            "نظر خلفي أوسع من التأخر المذكور.",
            "اختبار فريد على مفتاح الدمج.",
          ],
          en: [
            "Lookback wider than stated lateness.",
            "Unique test on merge key.",
          ],
        },
        hint: {
          ar: "تأخر يومين يعني نظرًا ثلاثة أيام على الأقل بهامش أمان.",
          en: "Two-day lateness means at least three-day lookback with safety margin.",
        },
        solution: {
          language: "sql",
          code: "-- إعداد تزايدي مبرر (تمرين محلول)\n-- materialized='incremental', unique_key='order_id'\n-- strategy='merge', lookback=3 days (lateness 2d + margin)\n-- test: unique + not_null on order_id\nselect * from {{ ref('stg_orders') }} where status='completed'",
          explanation: {
            ar: "إعداد بأرقام مبررة بتأخر حقيقي لا نسخ قالب أعمى.",
            en: "Configuration with numbers justified by real lateness, not blind template copying.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة ملء رجعي شهر",
          en: "Exercise: one-month backfill plan",
        },
        prompt: {
          ar: "اكتب خطة ملء يناير بعد إصلاح منطق استرداد: نطاق ومجاميع قبل وبعد وإعادة تشغيل وإعلان وتراجع.",
          en: "Write a January backfill plan after refund-logic fix: scope, before/after sums, rerun, announcement, rollback.",
        },
        requirements: {
          ar: ["خمسة عناصر ملء آمن كاملة.", "خطة تراجع من خام محفوظ مذكورة."],
          en: [
            "Five safe-backfill elements complete.",
            "Rollback plan from preserved raw stated.",
          ],
        },
        hint: {
          ar: "وثّق، قس قبل، عالج نطاقًا، اختبر، أعلن.",
          en: "Document, measure before, process scope, test, announce.",
        },
        solution: {
          language: "bash",
          code: "cat > backfill-plan.txt <<'EOF'\nscope: 2026-01, reason: refund logic, owner: analytics-eng\nbefore sum captured; reprocess Jan only, idempotent merge\nrerun stable + reconciliation tests pass\nannounce Jan change to dashboard consumers\nrollback: rebuild from preserved raw if needed\nEOF\ncat backfill-plan.txt",
          explanation: {
            ar: "خطة كهذه تجعل تغيير التاريخ إصلاحًا معلنًا موثوقًا لا مفاجأة.",
            en: "A plan like this makes changing history an announced trusted fix, not a surprise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تزايدي يعالج الجديد والمتغير فقط بمفتاح واستراتيجية دمج.",
      "نظر خلفي أوسع من تأخر بياناتك يلتقط المتأخر والمعدّل.",
      "منطق جديد بلا ملء رجعي خليط تاريخ صامت خطير.",
      "ملء آمن: نطاق ضيق ومجاميع قبل وبعد وإعلان وتراجع.",
      "ابدأ إعادة كاملة وتزايد عندما يوجع القياس فعلًا.",
    ],
    takeawaysEn: [
      "Incremental processes only new/changed rows by key and merge strategy.",
      "Lookback wider than your data lateness catches late and updated rows.",
      "New logic without backfill is a dangerous silent history mixture.",
      "Safe backfill: narrow scope, before/after sums, announcement, rollback.",
      "Start full; go incremental when measurement truly hurts.",
    ],
    glossary: [
      {
        term: "النموذج التزايدي (Incremental Model)",
        definition: {
          ar: "بناء كامل أولًا ثم معالجة جديد ومتغير فقط ودمجه.",
          en: "Full build first, then processing only new/changed rows and merging.",
        },
      },
      {
        term: "نافذة النظر الخلفي (Lookback Window)",
        definition: {
          ar: "إعادة معالجة أيام أخيرة لالتقاط متأخر ومعدّل.",
          en: "Reprocessing recent days to catch late and updated data.",
        },
      },
      {
        term: "الملء الرجعي (Backfill)",
        definition: {
          ar: "إعادة معالجة نطاق تاريخي محدد لإصلاح أو تاريخ جديد.",
          en: "Reprocessing a defined historical range for a fix or new history.",
        },
      },
      {
        term: "استراتيجية الدمج (Merge Strategy)",
        definition: {
          ar: "تحديث موجود وإدراج جديد بمفتاح فريد.",
          en: "Updating existing and inserting new by unique key.",
        },
      },
      {
        term: "البيانات المتأخرة (Late-Arriving Data)",
        definition: {
          ar: "صفوف تصل بعد إغلاق نافذة معالجتها المعتادة.",
          en: "Rows arriving after their usual processing window closed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- fct_orders تزايدي merge بنظر 3 أيام\n-- rerun stable, late rows caught, no duplicates",
    quiz: [
      {
        questionAr:
          "طلب متأخر يومين يضيع من نموذج تزايدي بلا نظر خلفي. الإصلاح؟",
        questionEn:
          "A two-days-late order vanishes from incremental with no lookback. Fix?",
        optionsAr: [
          "نظر خلفي أوسع من التأخر بدمج عديم الأثر",
          "إلغاء النموذج التزايدي والعودة لجداول ورقية يدوية أسبوعية دائمًا",
          "مطالبة العملاء بعدم الطلب متأخرًا أبدًا حتى لا تتأخر بياناتهم علينا",
          "توسيع اللوحة بصريًا حتى لا يلاحظ أحد غياب الطلب المتأخر عنها",
        ],
        optionsEn: [
          "Lookback wider than lateness with idempotent merge",
          "Cancel incremental and return to weekly manual paper tables forever",
          "Demand customers never order late so their data never arrives late",
          "Enlarge the dashboard visually so nobody notices the missing late order",
        ],
        answer: 0,
        explanationAr:
          "نافذة إعادة معالجة تلتقط المتأخر وتصحح المعدّل بلا مضاعفة.",
        explanationEn:
          "A reprocessing window catches late and corrects updated rows without doubling.",
      },
      {
        questionAr: "غيّرت تعريف إيراد في نموذج تزايدي دون ملء رجعي. النتيجة؟",
        questionEn:
          "You changed revenue definition in an incremental model without backfill. Result?",
        optionsAr: [
          "تحديث تلقائي كامل لكل التاريخ لأن dbt يقرأ نيتك من تغيير الكود",
          "خليط صامت: جديد بمنطق وتاريخ بآخر",
          "لا أثر إطلاقًا لأن التعريفات لا تؤثر في أرقام محفوظة سابقًا أبدًا",
          "إعادة بناء قاعدة تطبيق المتجر كلها بمنطق الإيراد الجديد تلقائيًا",
        ],
        optionsEn: [
          "Automatic full history update because dbt reads intent from code change",
          "Silent mixture: new data one logic, history another",
          "No effect because definitions never affect previously stored numbers",
          "Automatic rebuild of the whole store app database with new logic",
        ],
        answer: 1,
        explanationAr:
          "التزايدي يعالج الجديد فقط؛ التاريخ يحتاج ملءًا أو إعادة كاملة.",
        explanationEn:
          "Incremental processes new only; history needs backfill or full refresh.",
      },
      {
        questionAr: "جدول صغير يبنى كاملًا بدقيقتين. اختيارك الافتراضي؟",
        questionEn:
          "A small table fully builds in two minutes. Default choice?",
        optionsAr: [
          "تزايدي معقد بنظر خلفي واسع وملء رجعي مجدول احتياطًا بلا حاجة",
          "لقطات لكل عمود مع استراتيجيات فحص متعددة متزامنة بلا معيار قيمة",
          "إعادة كاملة أبسط وأصح دائمًا",
          "إيقاف البناء نهائيًا لأن دقيقتين زمن طويل لا يحتمله أي فريق حديث",
        ],
        optionsEn: [
          "Complex incremental with wide lookback and scheduled backfills needlessly",
          "Snapshots of every column with multiple check strategies, no value criterion",
          "Full rebuild: simplest and always correct",
          "Stop building forever because two minutes is unbearable for modern teams",
        ],
        answer: 2,
        explanationAr:
          "التزايدي تحسين كلفة بثمن تعقيد؛ لا تشتره قبل أن يوجع القياس.",
        explanationEn:
          "Incremental is cost optimization at complexity price; do not buy before measurement hurts.",
      },
      {
        questionAr:
          "ملء رجعي غيّر أرقام يناير صامتًا فاشتكى مدير. العنصر الناقص؟",
        questionEn:
          "A backfill silently changed January numbers and a manager complained. Missing element?",
        optionsAr: [
          "ألوان أجمل في لوحة يناير حتى يبدو التغيير مقصودًا ومبهجًا بصريًا",
          "ملء أوسع يشمل كل السنوات حتى يختفي فرق يناير في الضجيج الكلي",
          "حذف لوحة يناير من كل التقارير حتى لا يسأل عنها أحد مستقبلًا",
          "إعلان مستهلكين بسبب ونطاق وفرق أرقام",
        ],
        optionsEn: [
          "Prettier January dashboard colours so change looks intentional and cheerful",
          "Wider backfill over all years so January difference hides in total noise",
          "Deleting January dashboard from all reports so nobody asks again",
          "Consumer announcement with reason, scope, number difference",
        ],
        answer: 3,
        explanationAr: "إعلان التغير جزء من الإصلاح؛ صمت التاريخ يهدم الثقة.",
        explanationEn:
          "Announcing change is part of the fix; silent history demolishes trust.",
      },
    ],
  },
  {
    slug: "orchestration-airflow-dagster",
    titleAr:
      "التنسيق من الصفر (Orchestration): Airflow وDagster وجدولة المنظومة",
    titleEn:
      "Orchestration from Zero: Airflow, Dagster, and Scheduling the Stack",
    summaryAr:
      "من يشغّل الإدخال ثم dbt ثم الاختبارات ثم اللوحات بالترتيب الصحيح كل ليلة ويعيد المحاولة عند الفشل وينبّه المالك؟ تتعلم التنسيق (Orchestration)، ورسوم مهام Airflow وDagster، والاعتماديات وإعادة المحاولة والتنبيهات، وتصمم جدول منظومة نور الكامل.",
    summaryEn:
      "Who runs ingestion, then dbt, then tests, then dashboards in correct order every night, retries on failure, and alerts the owner? You learn orchestration, Airflow and Dagster task graphs, dependencies, retries, and alerting, and design Noor's complete stack schedule.",
    duration: "80 دقيقة",
    source:
      "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
    prerequisitesAr: [
      "وحدة dbt: نماذج واختبارات ولقطات وتزايدي.",
      "فكرة خط أنابيب بمراحل معتمدة على بعضها.",
    ],
    prerequisitesEn: [
      "dbt unit: models, tests, snapshots, incremental.",
      "Idea of a pipeline with interdependent stages.",
    ],
    objectivesAr: [
      "شرح دور المنسق وتمييزه عن أدوات الإدخال والتحويل.",
      "تصميم رسم مهام بترتيب اعتماديات صحيح لمنظومة كاملة.",
      "ضبط إعادة محاولة ومهلة وتنبيه فشل بمالك مسمى.",
      "مقارنة Airflow وDagster بفلسفة مهام مقابل أصول.",
      "تشخيص تشغيل ليلي فاشل من سجل مهامه وترتيبه.",
    ],
    objectivesEn: [
      "Explain the orchestrator's role versus ingestion/transform tools.",
      "Design a task graph with correct dependency order for a full stack.",
      "Configure retries, timeouts, and failure alerts with named owner.",
      "Compare Airflow and Dagster: task-centric versus asset-centric philosophy.",
      "Diagnose a failed nightly run from its task log and order.",
    ],
    explanationAr: [
      "التنسيق (Orchestration) قائد أوركسترا المنظومة: لا يعزف آلة بنفسه — لا يستخرج ولا يحوّل ولا يعرض — لكنه يقرر من يعمل متى وبأي ترتيب وماذا عند الفشل. بدونه تعمل المراحل بجداول مستقلة متصادمة: dbt يبني قبل وصول إدخال الليلة فينشر أرقام أمس بثقة، أو لوحة تتحدث قبل اختبارات فاشلة. المنسق يرتب الاعتماديات: إدخال مصادر، فحص حداثة وعقود، بناء dbt باختباراته ولقطاته، فحوص جودة، تحديث BI، تفعيل عكسي، وكل مرحلة تنتظر نجاح ما قبلها فعلًا لا مرور وقت مفترض. الانتظار بالاعتماد لا بالساعة هو جوهر التنسيق الناضج.",
      "أداتان بفلسفتين. Apache Airflow الأقدم والأوسع انتشارًا: تعرّف رسم مهام موجهًا بلا دورات (DAG) في Python، مهام ومشغّلات (Operators) وجدولة وإعادة محاولة، ونظام بيئي ضخم من التكاملات؛ قوته انتشار ومعرفة سوق، وثمنه تشغيل بنية ومراقبتها إن استضفته ذاتيًا أو خدمة مُدارة. Dagster أحدث بفلسفة أصول (Asset-Centric): تعرّف الأصول البياناتية نفسها — جدول، نموذج، ملف — واعتمادياتها، فيفهم المنسق ما البيانات لا المهام فقط، مع فحوص أصول ونسب مدمجين. لا فائز مطلقًا: فريق بمهارات Airflow وتكاملاته يبقى، وفريق يبني جديدًا بمنظومة أصول حديثة قد يفضل Dagster. تحقق من حالة المشاريع وخدماتها المُدارة رسميًا عند القرار، فالمشهد يتطور.",
      "موثوقية التشغيل الليلي تصمم لا تتمنى: إعادة محاولة (Retry) محدودة بتراجع زمني لأعطال عابرة كحد معدل واجهة، ومهلة (Timeout) تمنع مهمة عالقة من حجز الليلة، وتنبيه فشل لمالك مسمى بقناة يراها فعلًا، وسجل تشغيل يبين أي مهمة فشلت وما تعطل تبعًا لها، وعدم تكرار أثر يجعل إعادة تشغيل الليلة آمنة. اتفاقية مستوى خدمة حداثة (Freshness SLA) تعلن: بيانات جاهزة قبل السابعة صباحًا مثلًا، وخرقها حادث يدار لا مفاجأة تكتشف في اجتماع. منسق بلا تنبيهات ومالكين تقويم جميل لا نظام موثوقية.",
    ],
    explanationEn: [
      "Orchestration is the stack's conductor: it plays no instrument itself — extracts nothing, transforms nothing, renders nothing — but decides who runs when, in what order, and what happens on failure. Without it stages run on independent colliding schedules: dbt builds before tonight's ingestion lands, publishing yesterday's numbers confidently, or a dashboard refreshes before failing tests. The orchestrator orders dependencies: source ingestion, freshness/contract checks, dbt build with tests and snapshots, quality checks, BI refresh, reverse ETL — each stage waiting for actual predecessor success, not assumed elapsed time. Waiting by dependency, not by clock, is mature orchestration's essence.",
      "Two tools, two philosophies. Apache Airflow, oldest and most widespread: define a directed acyclic graph (DAG) of tasks in Python, with operators, scheduling, retries, and a huge integration ecosystem; its strength is adoption and market knowledge, its price operating infrastructure if self-hosted, or a managed service. Dagster is newer and asset-centric: define the data assets themselves — table, model, file — and their dependencies, so the orchestrator understands what the data is, not only tasks, with built-in asset checks and lineage. No absolute winner: a team with Airflow skills and integrations stays; a team building fresh with a modern asset stack may prefer Dagster. Verify project and managed-service status officially at decision time; the landscape evolves.",
      "Nightly-run reliability is designed, not wished: bounded retries with backoff for transient faults like API rate limits, timeouts preventing a hung task holding the night hostage, failure alerts to a named owner on a channel they actually see, run logs showing which task failed and what it blocked, and idempotency making rerunning the night safe. A freshness SLA declares data ready before 7am, say, and breaching it is a managed incident, not a meeting surprise. An orchestrator without alerts and owners is a pretty calendar, not a reliability system.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — ليلة منظومة نور مرتبة بالاعتماد",
          en: "From zero: an easy example first — Noor's stack night ordered by dependency",
        },
        paragraphs: {
          ar: [
            "مثال سهل: رسم مهام ليلة نور بست مراحل متسلسلة الاعتماد. إدخال مصادر، فحص حداثة وعقود، dbt build بنماذج واختبارات ولقطات، فحوص جودة، تحديث لوحات، تفعيل جماهير. كل سهم يعني انتظر نجاحًا فعليًا؛ فشل الإدخال يوقف الليلة بتنبيه بدل بناء أرقام قديمة بثقة زائفة.",
            "لاحظ أن التفعيل العكسي آخر مرحلة بعد جودة ولوحات: إرسال جمهور مكسور لنظام علاقات عملاء أخطر من لوحة قديمة لأنه يتصل بعملاء حقيقيين. ترتيب المراحل قرار مخاطر قبل أن يكون قرار تقنية.",
          ],
          en: [
            "Easy example: Noor's nightly task graph in six dependency-chained stages. Source ingestion, freshness/contract checks, dbt build with models/tests/snapshots, quality checks, dashboard refresh, audience activation. Each arrow means wait for actual success; ingestion failure stops the night with an alert instead of building stale numbers with false confidence.",
            "Note reverse ETL is last, after quality and dashboards: sending a broken audience to a CRM is more dangerous than a stale dashboard because it contacts real customers. Stage order is a risk decision before a technology one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# رسم مهام ليلة نور (مفاهيمي بأسلوب Airflow)\n# كل مهمة تنتظر نجاح سابقتها فعليًا لا وقتًا مفترضًا\ningest_sources >> check_freshness >> dbt_build\n# dbt_build: نماذج + اختبارات + لقطات بترتيب DAG داخلي\ndbt_build >> quality_checks >> refresh_bi >> reverse_etl\n# فشل أي مرحلة: تنبيه مالك، ولا نشر لما بعدها",
          explanation: {
            ar: "سلسلة اعتماد واحدة واضحة: إدخال، فحص، بناء مختبَر، جودة، عرض، تفعيل. بساطة السلسلة فضيلة؛ تعقيد متوازٍ يبرر فقط باستقلال حقيقي بين فروع.",
            en: "One clear dependency chain: ingest, check, tested build, quality, BI, activation. Chain simplicity is a virtue; parallel complexity is justified only by true branch independence.",
          },
          expectedOutput:
            "nightly DAG: ingest -> check -> dbt -> quality -> bi -> activation",
        },
      },
      {
        title: {
          ar: "Airflow أم Dagster؟ فلسفة قبل ميزات",
          en: "Airflow or Dagster? Philosophy before features",
        },
        paragraphs: {
          ar: [
            "قارن بفلسفة ومهارات فريق وتشغيل لا بقائمة ميزات. Airflow مهام ومشغلات ونظام بيئي واسع ومعرفة سوق عميقة؛ Dagster أصول وفحوص ونسب مدمجة وتجربة تطوير حديثة. فريق يشغّل Airflow بنجاح لا يهاجر لحماس؛ فريق جديد بلا إرث يقيّم الاثنين بمشروع تجريبي صغير على منظومته الفعلية لا بعروض بائعين.",
            "خدمات مُدارة للمنسقين تخفف تشغيل البنية مقابل اشتراك وقيود بيئة؛ تحقق رسميًا من عروض وأسعار وقت قرارك. معيار خفي حاسم: كيف يبدو تشخيص فشل ليلي في واجهة الأداة لمهندس مناوب متعب؟ جرّب الفشل في التجربة لا النجاح فقط.",
          ],
          en: [
            "Compare by philosophy, team skills, and operations, not feature lists. Airflow: tasks, operators, vast ecosystem, deep market knowledge. Dagster: assets, built-in checks and lineage, modern developer experience. A team running Airflow successfully does not migrate for enthusiasm; a new team without legacy evaluates both with a small pilot on its actual stack, not vendor demos.",
            "Managed orchestrator services relieve infrastructure operations for subscription and environment constraints; verify offerings and pricing officially at decision time. A decisive hidden criterion: how does diagnosing a night failure look in the tool's interface to a tired on-call engineer? Pilot the failure, not only success.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار منسق المنظومة",
            en: "Decision table: Choosing the stack orchestrator",
          },
          headers: {
            ar: ["المعيار", "يميل Airflow", "يميل Dagster"],
            en: ["Criterion", "Leans Airflow", "Leans Dagster"],
          },
          rows: [
            {
              cellsAr: [
                "فريق بمهارات وتكاملات قائمة",
                "نعم: إرث يعمل لا يهاجر لحماس",
                "لا: هجرة بلا مقابل واضح",
              ],
              cellsEn: [
                "Team with existing skills/integrations",
                "Yes: working legacy does not migrate for enthusiasm",
                "No: migration without clear payoff",
              ],
            },
            {
              cellsAr: [
                "منظومة جديدة بفلسفة أصول",
                "ممكن بمهام تقليدية",
                "نعم: أصول وفحوص ونسب مدمجة",
              ],
              cellsEn: [
                "New stack, asset philosophy",
                "Possible with traditional tasks",
                "Yes: assets, checks, lineage built in",
              ],
            },
            {
              cellsAr: [
                "سوق توظيف ومعرفة منتشرة",
                "نعم: انتشار واسع تاريخيًا",
                "ينمو؛ تحقق من سوقك المحلي",
              ],
              cellsEn: [
                "Hiring market and widespread knowledge",
                "Yes: historically broad adoption",
                "Growing; verify your local market",
              ],
            },
            {
              cellsAr: [
                "تشغيل بنية ذاتيًا",
                "عبء معروف يحتاج فريقًا",
                "عبء أيضًا؛ قارن خدمات مُدارة",
              ],
              cellsEn: [
                "Self-hosted infrastructure",
                "Known burden needing a team",
                "Also a burden; compare managed services",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تشخيص ليلة فاشلة وإعادة آمنة",
          en: "Diagnosing a failed night and safe rerun",
        },
        paragraphs: {
          ar: [
            "سجل ليلة فاشلة توضيحي: إدخال إعلانات فشل بحد معدل بعد ثلاث محاولات، فتوقف ما بعده بتنبيه مالك تسويق، بينما نجح إدخال طلبات مستقل. تشخيصك: فشل عابر أم بنيوي؟ حد معدل متكرر يعني تردد أو حجم طلب يحتاج ضبطًا لا إعادة محاولة أعنف. إعادة تشغيل الليلة بعد الإصلاح آمنة لأن كل مرحلة عديمة الأثر: إدخال يدمج، dbt يبني مختبَرًا، تفعيل يرسل جمهورًا محددًا بمفتاح لا رسائل مكررة.",
            "اتفاقية حداثة معلنة — جاهز قبل السابعة — تجعل فشل الليلة حادثًا يقاس بزمن اكتشاف وإصلاح، لا انطباع فوضى. راجع أسبوعيًا: كم ليلة خرقت الاتفاقية؟ أي مرحلة أبطأ؟ أي تنبيه تكرر حتى صار ضجيجًا؟ موثوقية المنظومة منتج يدار بمراجعة لا أمل ينتظر.",
          ],
          en: [
            "Illustrative failed-night log: ads ingestion failed on rate limit after three retries, downstream stopped with a marketing-owner alert, while independent orders ingestion succeeded. Your diagnosis: transient or structural? Repeated rate limiting means frequency or request volume needs tuning, not fiercer retries. Rerunning the night after fixing is safe because every stage is idempotent: ingestion merges, dbt builds tested, activation sends a keyed audience not duplicate messages.",
            "A declared freshness SLA — ready before 7am — makes night failure an incident measured by detection and repair time, not chaos impression. Review weekly: how many nights breached SLA? Which stage is slowest? Which alert repeated into noise? Stack reliability is a managed product, not awaited hope.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجل ليلة فاشلة توضيحي الشكل\n# ingest_orders   success  128 rows\n# ingest_ads      FAILED   rate limit, retries=3, owner alerted\n# dbt_build       skipped  (dependency failed)\n# refresh_bi      skipped  freshness SLA at risk, badge shown",
          explanation: {
            ar: "فشل إعلانات أوقف المعتمد عليه بتنبيه وشارة قدم، ونجاح طلبات لم ينشر نصف حقيقة. هذا سلوك منسق ناضج: توقف صريح بدل نشر صامت ناقص.",
            en: "Ads failure stopped dependents with alert and staleness badge; orders success did not publish half-truth. Mature orchestrator behaviour: explicit stop instead of silent partial publishing.",
          },
          expectedOutput:
            "ingest_ads FAILED, downstream skipped, owner alerted",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: انتظر بالاعتماد لا بالساعة",
            en: "Rule: wait by dependency, not by clock",
          },
          body: {
            ar: "جدولة dbt بعد ساعة من الإدخال أملًا أن يكون انتهى مقامرة ليلية. اعتماد صريح ينتظر نجاحًا فعليًا مهما طال أو قصر.",
            en: "Scheduling dbt an hour after ingestion hoping it finished is a nightly gamble. Explicit dependency waits for actual success however long or short.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جداول مستقلة متصادمة بلا اعتماديات",
          en: "Mistake: independent colliding schedules, no dependencies",
        },
        body: {
          ar: "بناء قبل وصول بيانات ونشر قديم بثقة. سلسلة اعتماد صريحة لكل ليلة.",
          en: "Building before data lands, publishing stale confidently. Explicit dependency chain every night.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة محاولة بلا حد ولا تراجع",
          en: "Mistake: unbounded retries with no backoff",
        },
        body: {
          ar: "حد معدل يزداد سوءًا بضرب الواجهة أعنف. محاولات محدودة بتراجع وتنبيه.",
          en: "Rate limits worsen by hammering the API harder. Bounded retries with backoff and alert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه لقناة لا يراها مالك",
          en: "Mistake: alerts to a channel no owner sees",
        },
        body: {
          ar: "فشل صامت عمليًا رغم إعداد تنبيه شكلي. مالك مسمى وقناة مجربة بتمرين فشل.",
          en: "Practically silent failure despite formal alert config. Named owner, channel tested by failure drill.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم رسم مهام منظومة",
          en: "Exercise: design a stack task graph",
        },
        prompt: {
          ar: "صمم رسم مهام ليلة كاملة لمتجر نور بمراحل واعتماديات ومالك لكل مرحلة واتفاقية حداثة معلنة.",
          en: "Design a full nightly task graph for Noor with stages, dependencies, owner per stage, declared freshness SLA.",
        },
        requirements: {
          ar: [
            "ترتيب اعتماد صحيح وتفعيل أخيرًا.",
            "مالك واتفاقية حداثة صريحان.",
          ],
          en: [
            "Correct dependency order, activation last.",
            "Explicit owners and freshness SLA.",
          ],
        },
        hint: {
          ar: "إدخال، فحص، بناء مختبَر، جودة، عرض، تفعيل.",
          en: "Ingest, check, tested build, quality, BI, activation.",
        },
        solution: {
          language: "bash",
          code: "cat > nightly-dag.txt <<'EOF'\ningest (data-eng) -> freshness/contract checks (data-eng)\n-> dbt build+tests+snapshots (analytics-eng)\n-> quality checks (analytics-eng) -> refresh BI (analytics)\n-> reverse ETL audiences (marketing-ops)\nSLA: ready before 07:00; breach = incident + staleness badge\nEOF\ncat nightly-dag.txt",
          explanation: {
            ar: "رسم بمالكين واتفاقية حداثة نظام موثوقية لا تقويم مهام.",
            en: "A graph with owners and freshness SLA is a reliability system, not a task calendar.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص فشلًا ليليًا متكررًا",
          en: "Exercise: diagnose a recurring night failure",
        },
        prompt: {
          ar: "إدخال إعلانات يفشل بحد معدل ثلاث ليال أسبوعيًا رغم إعادة محاولة. شخّص بنيويًا واقترح إصلاحًا لا إعادة أعنف.",
          en: "Ads ingestion fails on rate limit three nights weekly despite retries. Diagnose structurally, propose a fix, not fiercer retries.",
        },
        requirements: {
          ar: [
            "سبب بنيوي محدد: تردد أو حجم طلب.",
            "إصلاح قابل قياس ومراجعة اتفاقية حداثة.",
          ],
          en: [
            "Specific structural cause: frequency or request volume.",
            "Measurable fix and freshness-SLA review.",
          ],
        },
        hint: {
          ar: "حد معدل متكرر رسالة ضبط لا حظ سيئ.",
          en: "Repeated rate limiting is a tuning message, not bad luck.",
        },
        solution: {
          language: "bash",
          code: "cat > incident-review.txt <<'EOF'\ncause: hourly ads pulls exceed API quota; data is daily anyway\nfix: daily pull after ads day closes, smaller requests, backoff\nmeasure: failure nights/week and SLA breaches before/after\nowner: marketing-ops, alert channel tested\nEOF\ncat incident-review.txt",
          explanation: {
            ar: "تشخيص بنيوي يصلح سببًا لا يعيد ضرب واجهة محدودة المعدل أعنف.",
            en: "Structural diagnosis fixes cause instead of hammering a rate-limited API harder.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنسق يقود الترتيب والفشل ولا يستخرج ولا يحوّل ولا يعرض.",
      "انتظر بالاعتماد الصريح لا بجداول ساعة متصادمة أملًا.",
      "Airflow مهام ونظام بيئي واسع، Dagster أصول وفحوص مدمجة.",
      "إعادة محدودة بتراجع ومهلة وتنبيه مالك واتفاقية حداثة.",
      "إعادة تشغيل ليلة آمنة لأن كل مرحلة عديمة الأثر.",
    ],
    takeawaysEn: [
      "The orchestrator conducts order and failure; it extracts, transforms, renders nothing.",
      "Wait by explicit dependency, not colliding clock schedules and hope.",
      "Airflow: tasks and vast ecosystem. Dagster: assets and built-in checks.",
      "Bounded retries with backoff, timeouts, owner alerts, freshness SLA.",
      "Rerunning a night is safe because every stage is idempotent.",
    ],
    glossary: [
      {
        term: "التنسيق (Orchestration)",
        definition: {
          ar: "قيادة ترتيب مراحل المنظومة واعتمادياتها وفشلها.",
          en: "Conducting stack stage order, dependencies, and failure handling.",
        },
      },
      {
        term: "رسم المهام (DAG)",
        definition: {
          ar: "خريطة مهام موجهة بلا دورات بترتيب اعتماد.",
          en: "Directed acyclic task map in dependency order.",
        },
      },
      {
        term: "إعادة المحاولة (Retry)",
        definition: {
          ar: "تكرار محدود بتراجع زمني لعطل عابر.",
          en: "Bounded repetition with backoff for transient faults.",
        },
      },
      {
        term: "اتفاقية حداثة (Freshness SLA)",
        definition: {
          ar: "وعد زمن جاهزية بيانات وخرقه حادث مدار.",
          en: "Data-readiness time promise whose breach is a managed incident.",
        },
      },
      {
        term: "الأصل البياناتي (Data Asset)",
        definition: {
          ar: "جدول أو نموذج أو ملف يعرفه المنسق باعتمادياته.",
          en: "A table, model, or file the orchestrator knows with dependencies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# ليلة نور: ingest -> check -> dbt build -> quality -> BI -> activation\n# SLA ready before 07:00, owner alert on failure",
    quiz: [
      {
        questionAr:
          "dbt يبني قبل وصول إدخال الليلة فينشر أرقام أمس. غياب ماذا؟",
        questionEn:
          "dbt builds before tonight's ingestion lands, publishing yesterday's numbers. Missing what?",
        optionsAr: [
          "اعتماد صريح ينتظر نجاح الإدخال فعليًا",
          "ألوان أجمل في لوحة الصباح حتى تبدو الأرقام القديمة مقصودة ومريحة",
          "خادم أسرع لبناء dbt حتى ينتهي قبل الإدخال بوقت أطول كل ليلة",
          "اجتماع صباحي أطول لشرح لماذا الأرقام قديمة دون إصلاح الترتيب",
        ],
        optionsEn: [
          "Explicit dependency waiting for actual ingestion success",
          "Prettier morning dashboard colours so stale numbers look intentional",
          "A faster dbt server finishing even earlier before ingestion nightly",
          "A longer morning meeting explaining staleness without fixing order",
        ],
        answer: 0,
        explanationAr: "الانتظار بالساعة أمل؛ الاعتماد ينتظر نجاحًا فعليًا.",
        explanationEn:
          "Clock waiting is hope; dependency waits for actual success.",
      },
      {
        questionAr: "حد معدل واجهة يتكرر رغم إعادة محاولة أعنف. التشخيص؟",
        questionEn: "API rate limit recurs despite fiercer retries. Diagnosis?",
        optionsAr: [
          "حظ سيئ مستمر يجب تحمله بصبر حتى تتغير الواجهة من تلقاء نفسها",
          "سبب بنيوي: تردد أو حجم طلب يحتاج ضبطًا",
          "إعادة المحاولة تحتاج عنفًا أكبر وضربًا أسرع للواجهة المحدودة المعدل",
          "المنسق يحتاج ألوان واجهة جديدة حتى يبدو الفشل أقل إزعاجًا للفريق",
        ],
        optionsEn: [
          "Persistent bad luck to endure until the API changes itself",
          "Structural cause: frequency or request volume needs tuning",
          "Retries need more violence, hammering the rate-limited API faster",
          "The orchestrator needs new interface colours so failure looks calmer",
        ],
        answer: 1,
        explanationAr: "حد المعدل رسالة ضبط؛ الضرب الأعنف يفاقم السبب نفسه.",
        explanationEn:
          "Rate limiting is a tuning message; hammering worsens the very cause.",
      },
      {
        questionAr: "لماذا التفعيل العكسي آخر مرحلة ليلية؟",
        questionEn: "Why is reverse ETL the last nightly stage?",
        optionsAr: [
          "لأنه أبطأ مرحلة دائمًا في كل منظومة بيانات حديثة بلا أي استثناء",
          "لأن أدوات التفعيل ترفض تقنيًا العمل قبل منتصف الليل في كل السحابات",
          "جمهور مكسور يتصل بعملاء حقيقيين أخطر من لوحة قديمة",
          "لأن فريق التسويق يفضل رؤية اسمه أخيرًا في سجل التشغيل الليلي",
        ],
        optionsEn: [
          "Because it is always the slowest stage in every modern stack without exception",
          "Because activation tools technically refuse pre-midnight work in all clouds",
          "A broken audience contacts real customers, worse than a stale dashboard",
          "Because marketing prefers seeing its name last in the nightly log",
        ],
        answer: 2,
        explanationAr:
          "ترتيب المراحل قرار مخاطر: ما يمس العملاء ينتظر كل فحوص الجودة.",
        explanationEn:
          "Stage order is a risk decision: what touches customers waits for all quality checks.",
      },
      {
        questionAr: "فريق جديد بلا إرث يقارن Airflow وDagster. منهج سليم؟",
        questionEn:
          "A new team without legacy compares Airflow and Dagster. Sound method?",
        optionsAr: [
          "اختيار الأحدث اسمًا لأن الحداثة تضمن ملاءمة كل فريق وكل منظومة",
          "اختيار الأقدم انتشارًا دون فحص مهارات الفريق أو فلسفة أصوله أبدًا",
          "قراءة عروض بائعين فقط واعتبار شرائح التسويق دليل تشغيل كافيًا",
          "تجربة صغيرة على منظومته تشمل تشخيص فشل",
        ],
        optionsEn: [
          "Pick the newest name because novelty guarantees fit for every team/stack",
          "Pick the oldest adoption without checking team skills or asset philosophy",
          "Read vendor decks only, treating marketing slides as operating evidence",
          "Small pilot on its own stack including failure diagnosis",
        ],
        answer: 3,
        explanationAr:
          "فلسفة ومهارات وتجربة فشل حقيقية تحسم لا شعارات ولا حداثة.",
        explanationEn:
          "Philosophy, skills, and real failure experience decide, not logos or novelty.",
      },
    ],
  },
];
