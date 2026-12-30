import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit2Part4Lessons: CourseLesson[] = [
  {
    slug: "unit-2-project-dbt-store-marts",
    titleAr:
      "مشروع الوحدة الثانية: أسواق متجر نور بـdbt وتنسيق ليلي (Unit 2 Project)",
    titleEn:
      "Unit 2 Project: Noor Store Marts with dbt and Nightly Orchestration",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة: تبني مشروع dbt كاملًا لمتجر نور — مصادر وتنظيف ووسيط وأسواق ولقطات وتزايدي واختبارات وتوثيق — وتنسقه ليليًا، وتسلّم أرقامًا موثقة النسب جاهزة لذكاء الأعمال في الوحدة الثالثة.",
    summaryEn:
      "An applied project assembling the unit: build a complete dbt project for Noor — sources, staging, intermediate, marts, snapshots, incremental, tests, docs — orchestrate it nightly, and deliver lineage-documented numbers ready for BI in unit three.",
    duration: "100 دقيقة",
    source: "https://docs.getdbt.com/docs/build/projects",
    prerequisitesAr: [
      "وحدة dbt كاملة: نماذج واختبارات ونمذجة ولقطات وتزايدي وتنسيق.",
      "تسليم وحدة أولى: خام موثوق وعقود وفحوص قبول.",
    ],
    prerequisitesEn: [
      "Complete dbt unit: models, tests, modelling, snapshots, incremental, orchestration.",
      "Unit-one delivery: trusted raw, contracts, acceptance checks.",
    ],
    objectivesAr: [
      "بناء مشروع dbt بطبقات تنظيف ووسيط وأسواق وحبة معلنة.",
      "تغطية نماذج باختبارات عامة ومفردة وحداثة مصادر.",
      "إضافة لقطة عملاء ونموذج حقائق تزايدي بنظر خلفي.",
      "تنسيق بناء ليلي باعتماديات وتنبيهات واتفاقية حداثة.",
      "تسليم توثيق ونسب وأرقام قبول حرفية قابلة للدفاع.",
    ],
    objectivesEn: [
      "Build a dbt project with staging/intermediate/marts and declared grain.",
      "Cover models with generic/singular tests and source freshness.",
      "Add a customer snapshot and incremental fact model with lookback.",
      "Orchestrate nightly build with dependencies, alerts, freshness SLA.",
      "Deliver docs, lineage, and defensible literal acceptance numbers.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية محاكاة تسليم مهندس تحليلات: خام نور الموثوق من الوحدة الأولى يتحول إلى أسواق أعمال مختبرة موثقة منسقة ليليًا، جاهزة للوحات وتفعيل الوحدة الثالثة. مخرجاتك مشروع dbt مفاهيمي كامل البنية: مصادر بحداثة ومالكين، تنظيف لكل مصدر، وسيط مشترك، حقائق طلبات تزايدية بنظر خلفي، أبعاد عملاء بلقطة تاريخية ومنتجات، مقاييس إيراد يومي وقيمة عميل، اختبارات عامة ومفردة وتطابق، توثيق بحبة ودلالات، ورسم مهام ليلي باتفاقية حداثة. معيار النجاح أن يقرأ محلل جديد توثيقك فيفهم كل رقم ونسبه ومالكه دون سؤالك، وتنجح فحوص قبولك بأرقام نور المعروفة.",
      "قرارات متوقعة ناضجة: تنظيف أمين للمصدر بلا منطق أعمال، تعريف إيراد واحد في حقائق مكتملة فقط، لقطة مدينة وشريحة عملاء لا كل عمود، تزايدي بمفتاح طلب ونظر خلفي أوسع من تأخر بياناتك، اختبارات مفتاح وحالة وعلاقات وتطابق مجموع قيمة عملاء مع إيراد، حداثة مصدر بتحذير وخطأ، تنسيق باعتماد لا ساعة وتفعيل مستقبلي آخرًا. كل قرار ببديل مرفوض وسبب؛ مشروع بلا بدائل موثقة قالب منسوخ لا هندسة حالة.",
      "أرقام قبولك الحرفية توقيع التسليم: تنظيف طلبات خمسة صفوف من خام ستة، حقائق مكتملة ثلاثة بإيراد 400، إيراد يومي 200 و200، قيمة عملاء 200 و120 و80 بمجموع متطابق، متوسط قيمة طلب 133.33، اختبارات عقد بأصفار، إعادة بناء مستقرة بلا مضاعفة. انحراف أي رقم خطأ منطق يصلح قبل التسليم لا اختلاف رأي يبرر بعده. بهذه الأسواق الموثوقة تنتقل لوحدة ثالثة تسأل: كيف نعرض ونفعّل ونحكم كلفة وأمنًا دون كسر الثقة المبنية؟",
    ],
    explanationEn: [
      "The unit-two project simulates an analytics-engineer delivery: Noor's trusted raw from unit one becomes tested, documented, nightly-orchestrated business marts ready for unit three's dashboards and activation. Outputs are a conceptually complete dbt project: sources with freshness and owners, staging per source, shared intermediate, incremental order facts with lookback, customer dimension with historical snapshot and products dimension, daily-revenue and customer-value metrics, generic/singular/reconciliation tests, docs with grain and semantics, and a nightly task graph with freshness SLA. Success means a new analyst reads your docs and understands every number, lineage, and owner without asking you, and acceptance checks pass with Noor's known numbers.",
      "Expected mature decisions: staging faithful to source with no business logic, one revenue definition in completed-only facts, customer city/segment snapshot not every column, incremental by order key with lookback wider than data lateness, key/status/relationship tests plus customer-value-to-revenue reconciliation, source freshness warn/error, orchestration by dependency not clock with future activation last. Every decision with a rejected alternative and reason; a project without documented alternatives is a copied template, not case engineering.",
      "Literal acceptance numbers are your delivery signature: staging orders five rows from six raw, completed facts three with revenue 400, daily revenue 200 and 200, customer values 200, 120, 80 reconciling in sum, AOV 133.33, contract tests at zeros, stable rebuild without doubling. Any number's deviation is a logic error fixed before delivery, not an opinion difference justified after. With these trusted marts you move to unit three asking: how do we present, activate, and govern cost and security without breaking built trust?",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — هيكل مشروع dbt التسليمي",
          en: "From zero: an easy example first — the dbt project delivery structure",
        },
        paragraphs: {
          ar: [
            "ابدأ بهيكل المشروع قبل كتابة نموذج: مجلدات تنظيف ووسيط وأسواق ولقطات واختبارات مفردة، وYAML مصادر واختبارات وتوثيق بجانب كل نموذج. الهيكل أدناه قالب عملك؛ املأه بقرارات نور المبررة وحبة معلنة لكل جدول، فالمقيّم يبحث عن تبرير حالة لا نسخ قالب.",
            "تنفيذ محلي اختياري: dbt بسطر أوامر مع DuckDB أو sqlite محاكاة لSQL، أو خدمة مُدارة إن توفرت؛ لا حساب مدفوع مطلوب. المُقيَّم بنية وقرارات واختبارات وأرقام قبول، وأي أداة SaaS تذكرها وثّق التحقق الرسمي من أسعارها وميزاتها عند تنفيذ حقيقي.",
          ],
          en: [
            "Start with project structure before writing a model: staging, intermediate, marts, snapshots, singular-test folders, and source/test/docs YAML beside each model. The skeleton below is your working template; fill it with justified Noor decisions and declared grain per table — assessment seeks case justification, not template copying.",
            "Optional local execution: dbt CLI with DuckDB or sqlite SQL simulation, or a managed service if available; no paid account required. Assessed are structure, decisions, tests, and acceptance numbers; any SaaS tool named should note official price/feature verification at real implementation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل مشروع dbt متجر نور (قالب عمل)\n# models/staging: stg_orders, stg_customers, stg_products\n# models/intermediate: int_customer_orders\n# models/marts: fct_orders (incremental), dim_customers,\n#               dim_products, revenue_daily, customer_ltv\n# snapshots: customers_snapshot (city, segment)\n# tests: singular reconciliation + revenue logic",
          explanation: {
            ar: "هيكل يعلن طبقات وحبة ومسؤوليات قبل سطر SQL واحد. مشروع يبدأ بنموذج مقياس مباشرة من خام ينتهي فوضى اعتماديات مهما صح رقمه الأول.",
            en: "Structure declaring layers, grain, and responsibilities before one SQL line. A project starting with a metric model straight from raw ends in dependency chaos however correct its first number.",
          },
          expectedOutput:
            "dbt project: staging intermediate marts snapshots tests",
        },
      },
      {
        title: {
          ar: "معايير قبول مشروع الوحدة الثانية",
          en: "Unit-two project acceptance criteria",
        },
        paragraphs: {
          ar: [
            "قيّم نفسك بالجدول قبل التسليم بدليل مكتوب لكل معيار أو نقص معلن بخطة سد. أوزان مقترحة: بنية طبقات وحبة 25، اختبارات وحداثة وتطابق 30، لقطة وتزايدي ونظر خلفي 20، تنسيق وتوثيق ونسب 25. أخطاء شائعة: منطق أعمال في تنظيف، تعريفا إيراد، لقطة كل عمود، تزايدي بلا نظر خلفي، توثيق بلا حبة، تنسيق بساعة لا اعتماد.",
            "راجع تسليمك ضد قائمة أخطاء الوحدة مجمعة: ref دائمًا، اختبار مفتاح وحالة وعلاقات، أحمر دائم ممنوع، ربط بفترة للقطة، منطق جديد بملء رجعي، تنبيه مالك مجرب. مشروع يجتاز هذه القائمة بأدلة أرقام جاهز فعلًا لذكاء أعمال يثق به مدير.",
          ],
          en: [
            "Assess yourself against the table before delivery with written evidence per criterion or declared gap with closure plan. Suggested weights: layer structure/grain 25, tests/freshness/reconciliation 30, snapshot/incremental/lookback 20, orchestration/docs/lineage 25. Common mistakes: business logic in staging, two revenue definitions, snapshotting every column, incremental without lookback, docs without grain, clock orchestration not dependency.",
            "Review your delivery against the unit's gathered mistake list: always ref, key/status/relationship tests, no permanent red, period join for snapshots, new logic with backfill, tested owner alerts. A project passing this list with numeric evidence is truly ready for BI a manager can trust.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول تسليم الوحدة الثانية",
            en: "Decision table: Unit-two delivery acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "دليل التحقق", "وزن"],
            en: ["Criterion", "Evidence", "Weight"],
          },
          rows: [
            {
              cellsAr: [
                "طبقات وحبة معلنة لكل جدول",
                "هيكل مشروع ووصف نموذج بحبة",
                "25",
              ],
              cellsEn: [
                "Layers and declared grain per table",
                "Project structure, model descriptions with grain",
                "25",
              ],
            },
            {
              cellsAr: [
                "اختبارات وحداثة وتطابق مجاميع",
                "YAML اختبارات ومخرجات قبول حرفية",
                "30",
              ],
              cellsEn: [
                "Tests, freshness, sum reconciliation",
                "Test YAML and literal acceptance outputs",
                "30",
              ],
            },
            {
              cellsAr: [
                "لقطة وتزايدي بنظر خلفي",
                "إعدادات مبررة وإعادة تشغيل مستقرة",
                "20",
              ],
              cellsEn: [
                "Snapshot and incremental with lookback",
                "Justified configs, stable rerun",
                "20",
              ],
            },
            {
              cellsAr: [
                "تنسيق ليلي وتوثيق ونسب",
                "رسم مهام واتفاقية حداثة وصفحات توثيق",
                "25",
              ],
              cellsEn: [
                "Nightly orchestration, docs, lineage",
                "Task graph, freshness SLA, docs pages",
                "25",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فحص قبول أرقام الأسواق النهائي",
          en: "Final mart-numbers acceptance check",
        },
        paragraphs: {
          ar: [
            "شغّل فحص قبولك الشامل أخيرًا على محاكاة بيانات نور: حقائق مكتملة ثلاثة بإيراد 400 ومتوسط 133.33، وقيمة عملاء متطابقة المجموع. هذه الأرقام مع تنظيف خمسة وإيراد يومي 200/200 واختبارات أصفار توقيع تسليمك الكامل؛ أي انحراف يوقف التسليم حتى إصلاح منطق.",
            "اكتب فقرة انتقال لوحدة ثالثة: أي لوحات ستقرأ أي أسواق؟ أي جماهير تفعيل من قيمة عميل وشريحة؟ ما مخاطر كلفة وأمن تراقبها؟ تسمية مستهلكي أسواقك الآن تختبر كفاية نمذجتك لما بعدها، وهو اختبار تسليم مرحلي ناضج ثانٍ على التوالي.",
          ],
          en: [
            "Run your comprehensive acceptance check last on Noor simulation data: completed facts three with revenue 400 and AOV 133.33, customer values reconciling in sum. These numbers with staging five, daily 200/200, and zero tests are your full delivery signature; any deviation stops delivery until logic is fixed.",
            "Write a unit-three transition paragraph: which dashboards read which marts? Which activation audiences from customer value and segment? What cost/security risks will you watch? Naming your marts' consumers now tests modelling sufficiency for what follows — a second consecutive mature phased-delivery test.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- قبول أسواق نور: إيراد ومتوسط من حقائق مكتملة (محاكاة)\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id\n    ORDER BY _loaded_at DESC) AS rn FROM raw_orders)\nSELECT COUNT(*) AS fact_orders, SUM(amount) AS revenue,\n       ROUND(AVG(amount),2) AS aov\nFROM deduped WHERE rn=1 AND status='completed';",
          explanation: {
            ar: "ثلاثة طلبات حقائق وإيراد 400 ومتوسط 133.33: أرقام قبول حرفية تربط مشروعك كله ببيانات مثال معروفة قابلة إعادة حساب يدويًا.",
            en: "Three fact orders, revenue 400, AOV 133.33: literal acceptance numbers tying your whole project to known example data recomputable by hand.",
          },
          expectedOutput:
            "fact_orders | revenue | aov\n3           | 400.0   | 133.33",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سلّم نقصًا معلنًا لا كمالًا مدعى",
            en: "Tip: deliver declared gaps, not claimed perfection",
          },
          body: {
            ar: "«لقطة بدأت اليوم فلا تاريخ مدينة قبلها» جملة نضج تحمي قرارات مستقبلية من افتراض تاريخ غير موجود.",
            en: "'Snapshot started today, so no city history before it' is a maturity sentence protecting future decisions from assuming nonexistent history.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس مباشرة من خام بلا طبقات",
          en: "Mistake: metric straight from raw, no layers",
        },
        body: {
          ar: "اعتماديات فوضى ومنطق مكرر وثقة هشة. تنظيف ووسيط وسوق بقواعدها.",
          en: "Dependency chaos, duplicated logic, fragile trust. Staging, intermediate, mart by their rules.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام قبول بلا إعادة حساب يدوي",
          en: "Mistake: acceptance numbers never hand-recomputed",
        },
        body: {
          ar: "خطأ منطق يمر بتوقيع تسليم. أرقام نور الصغيرة مصممة لتحقق يدوي كامل.",
          en: "Logic error passes with delivery signature. Noor's small numbers are designed for full hand verification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنسيق بساعة وتنبيه غير مجرب",
          en: "Mistake: clock orchestration, untested alerts",
        },
        body: {
          ar: "نشر قديم وفشل صامت عمليًا. اعتماد صريح وتمرين فشل قبل التسليم.",
          en: "Stale publishing and practically silent failure. Explicit dependency and failure drill before delivery.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: خريطة نماذج واعتماديات",
          en: "Project exercise: model and dependency map",
        },
        prompt: {
          ar: "سلّم خريطة نماذج مشروعك من مصادر إلى مقاييس بطبقة وحبة ومالك لكل نموذج.",
          en: "Deliver your project model map from sources to metrics with layer, grain, owner per model.",
        },
        requirements: {
          ar: [
            "كل نموذج بطبقة وحبة معلنة.",
            "أسهم اعتماد من خام إلى مقياس بلا قفزات.",
          ],
          en: [
            "Every model with layer and declared grain.",
            "Dependency arrows raw-to-metric with no jumps.",
          ],
        },
        hint: {
          ar: "مصدر، تنظيف، وسيط، حقائق/أبعاد، مقاييس.",
          en: "Source, staging, intermediate, facts/dimensions, metrics.",
        },
        solution: {
          language: "bash",
          code: "cat > model-map.txt <<'EOF'\nraw_orders -> stg_orders (grain order) -> fct_orders (completed order)\nraw_customers -> stg_customers -> dim_customers + customers_snapshot\nfct_orders -> revenue_daily (day), customer_ltv (customer)\nowners: analytics-eng models, data-eng sources, analytics metrics\nEOF\ncat model-map.txt",
          explanation: {
            ar: "خريطة نماذج بحبة ومالكين وثيقة تسليم يقرأها فريق كامل بثقة.",
            en: "A model map with grain and owners is a delivery document a whole team reads confidently.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع: حزمة قبول حرفية",
          en: "Project exercise: literal acceptance pack",
        },
        prompt: {
          ar: "سلّم حزمة قبول: أعداد طبقات وإيراد ومتوسط وتطابق واختبارات وإعادة بناء مستقرة بمخرجات حرفية.",
          en: "Deliver an acceptance pack: layer counts, revenue, AOV, reconciliation, tests, stable rebuild with literal outputs.",
        },
        requirements: {
          ar: [
            "كل رقم متوقع حرفيًا قبل التشغيل.",
            "إعادة بناء مستقرة مذكورة بدليل.",
          ],
          en: [
            "Every number literally expected before running.",
            "Stable rebuild stated with evidence.",
          ],
        },
        hint: {
          ar: "مرجعك: تنظيف 5، حقائق 3، إيراد 400، متوسط 133.33.",
          en: "Your reference: staging 5, facts 3, revenue 400, AOV 133.33.",
        },
        solution: {
          language: "bash",
          code: "cat > acceptance.txt <<'EOF'\nstg_orders=5 fct_orders=3 revenue=400 aov=133.33\nrevenue_daily=200,200 customer_ltv sum=400 reconciles\ncontract tests zeros; rebuild stable, no doubling\nfreshness SLA ready before 07:00, owner alerts tested\nEOF\ncat acceptance.txt",
          explanation: {
            ar: "حزمة قبول حرفية تجعل تسليمك قابل مساءلة لا انطباع جودة عامًا.",
            en: "A literal acceptance pack makes delivery accountable, not a general quality impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسليم مهندس تحليلات: طبقات وحبة واختبارات وتوثيق وتنسيق معًا.",
      "تعريف إيراد واحد مختبَر يغذّي كل مقياس ولوحة قادمة.",
      "لقطة وتزايدي بنظر خلفي قرارات مبررة لا زخارف تقنية.",
      "أرقام قبول حرفية توقيع تسليم يوقف انحرافها الإطلاق.",
      "أسواق موثوقة جاهزة لعرض وتفعيل وحوكمة وحدة ثالثة.",
    ],
    takeawaysEn: [
      "Analytics-engineer delivery: layers, grain, tests, docs, orchestration together.",
      "One tested revenue definition feeds every upcoming metric and dashboard.",
      "Snapshot and incremental-with-lookback are justified decisions, not tech decoration.",
      "Literal acceptance numbers are a delivery signature whose deviation stops release.",
      "Trusted marts ready for unit-three presentation, activation, governance.",
    ],
    glossary: [
      {
        term: "مشروع dbt (dbt Project)",
        definition: {
          ar: "بنية نماذج واختبارات ولقطات وتوثيق بطبقات منظمة.",
          en: "Structure of models, tests, snapshots, docs in organized layers.",
        },
      },
      {
        term: "حزمة القبول (Acceptance Pack)",
        definition: {
          ar: "فحوص بأرقام متوقعة حرفية توقّع التسليم.",
          en: "Checks with literal expected numbers signing the delivery.",
        },
      },
      {
        term: "خريطة النماذج (Model Map)",
        definition: {
          ar: "اعتماديات وطبقة وحبة ومالك لكل نموذج.",
          en: "Dependencies, layer, grain, owner per model.",
        },
      },
      {
        term: "تمرين فشل (Failure Drill)",
        definition: {
          ar: "محاكاة فشل مقصودة لاختبار تنبيهات ومالكين.",
          en: "Deliberate failure simulation testing alerts and owners.",
        },
      },
      {
        term: "النسب الموثق (Documented Lineage)",
        definition: {
          ar: "تتبع رقم من مقياس إلى مصدره بأوصاف ومالكين.",
          en: "Tracing a number from metric to source with descriptions and owners.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قبول وحدة 2: stg=5 fct=3 revenue=400 aov=133.33\n# tests zeros, rebuild stable, SLA 07:00",
    quiz: [
      {
        questionAr: "تسليم أسواق أرقامه لا تطابق قبولًا حرفيًا معروفًا. الحكم؟",
        questionEn:
          "A mart delivery whose numbers mismatch known literal acceptance. Verdict?",
        optionsAr: [
          "إيقاف تسليم وإصلاح منطق قبل أي لوحة",
          "تسليم مقبول إن بدت الوثيقة جميلة والفريق واثقًا من عمله عمومًا",
          "تعديل أرقام القبول لتناسب الناتج الحالي حتى يمر التسليم بسلاسة",
          "بناء لوحات فوقها بسرعة حتى ينسى الجميع اختلاف الأرقام الأصلي",
        ],
        optionsEn: [
          "Stop delivery, fix logic before any dashboard",
          "Acceptable if the document looks beautiful and team feels confident",
          "Adjust acceptance numbers to fit current output so delivery passes smoothly",
          "Build dashboards over it quickly so everyone forgets the original mismatch",
        ],
        answer: 0,
        explanationAr:
          "أرقام قبول صغيرة مصممة لتحقق يدوي؛ انحرافها خطأ منطق لا رأي.",
        explanationEn:
          "Small acceptance numbers are designed for hand verification; deviation is logic error, not opinion.",
      },
      {
        questionAr: "منطق أعمال إيراد داخل نموذج تنظيف. المشكلة البنيوية؟",
        questionEn:
          "Revenue business logic inside a staging model. Structural problem?",
        optionsAr: [
          "اسم النموذج يصبح أطول من المعتاد في قائمة ملفات المشروع اليومية",
          "تنظيف يجب أن يبقى أمينًا للمصدر لكل استخدام",
          "المستودع يرفض تقنيًا أي منطق داخل ملفات تبدأ ببادئة تنظيف دائمًا",
          "اللوحات تصبح أجمل لونًا عندما يعيش المنطق في طبقة التنظيف وحدها",
        ],
        optionsEn: [
          "Model name becomes longer than usual in the project file list",
          "Staging must stay faithful to source for every use",
          "Warehouse technically rejects logic in staging-prefixed files always",
          "Dashboards become prettier when logic lives in staging alone",
        ],
        answer: 1,
        explanationAr:
          "تصفية أعمال مبكرة تفقد استخدامات مستقبلية وتخفي تعريف مقياس.",
        explanationEn:
          "Early business filtering loses future uses and hides metric definition.",
      },
      {
        questionAr:
          "لقطة عملاء بدأت اليوم ومدير يطلب مدينة عميل قبل سنة. الرد الصادق؟",
        questionEn:
          "Customer snapshot started today; a manager asks a customer's city a year ago. Honest answer?",
        optionsAr: [
          "تخمين المدينة الحالية وتقديمها كحقيقة تاريخية مؤكدة للمدير بثقة",
          "إعادة بناء الماضي من ألوان لوحات قديمة محفوظة في بريد الفريق",
          "لا تاريخ ملتقط قبل بدء اللقطة؛ نعلن الحد",
          "سؤال العميل وحده واعتبار ذاكرته مصدرًا رسميًا موثقًا للتقارير",
        ],
        optionsEn: [
          "Guess current city and present it as confirmed historical fact confidently",
          "Rebuild the past from old dashboard colours saved in team email",
          "No captured history before snapshot start; declare the limit",
          "Ask the customer alone and treat memory as official reporting source",
        ],
        answer: 2,
        explanationAr:
          "اللقطة للأمام فقط؛ إعلان حدها نضج يحمي قرارات من تاريخ مخترع.",
        explanationEn:
          "Snapshots are forward-only; declaring the limit protects decisions from invented history.",
      },
      {
        questionAr: "تنسيق ليلي بجداول ساعة وتنبيه لم يجرب أبدًا. تقييمك؟",
        questionEn:
          "Nightly orchestration by clock schedules, alert never tested. Assessment?",
        optionsAr: [
          "نظام موثوقية ممتاز لأن الجداول تبدو منتظمة في تقويم الأداة الجميل",
          "مقبول ما دام الفريق لم يشتكِ بعد من أي رقم قديم في اجتماع صباحي",
          "أفضل من الاعتماديات لأن الساعة لا تخطئ أبدًا في أي منظومة بيانات",
          "نشر قديم وفشل صامت محتملان؛ إصلاح باعتماد وتمرين",
        ],
        optionsEn: [
          "Excellent reliability because schedules look regular in the pretty tool calendar",
          "Acceptable while nobody complained about stale numbers in a morning meeting",
          "Better than dependencies because clocks never err in any data stack",
          "Stale publishing and silent failure likely; fix with dependency and drill",
        ],
        answer: 3,
        explanationAr:
          "اعتماد صريح وتنبيه مجرب بفشل مقصود شرطان لموثوقية حقيقية.",
        explanationEn:
          "Explicit dependency and failure-tested alerts are conditions for real reliability.",
      },
    ],
  },
];
