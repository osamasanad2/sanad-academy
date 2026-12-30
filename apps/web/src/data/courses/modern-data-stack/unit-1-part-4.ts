import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit1Part4Lessons: CourseLesson[] = [
  {
    slug: "unit-1-project-ingest-store-warehouse",
    titleAr:
      "مشروع الوحدة الأولى: إدخال متجر نور إلى مستودع موثوق (Unit 1 Project)",
    titleEn: "Unit 1 Project: Ingesting Noor Store into a Trusted Warehouse",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة: تصمم إدخال ثلاثة مصادر لمتجر نور، تختار مستودعًا، تكتب عقود بيانات وفحوص قبول، وتسلّم طبقة خام موثقة جاهزة للتحويل بـdbt في الوحدة الثانية، بمعايير قبول واضحة.",
    summaryEn:
      "An applied project assembling the unit: design ingestion for Noor's three sources, choose a warehouse, write data contracts and acceptance checks, and deliver a documented raw layer ready for dbt transformation in unit two, with clear acceptance criteria.",
    duration: "90 دقيقة",
    source: "https://docs.airbyte.com/",
    prerequisitesAr: [
      "دروس الوحدة الأولى كلها: خريطة وإدخال وCDC ومستودع وSQL وعقود.",
      "قدرة كتابة SQL تجميعي أساسي وقراءة YAML.",
    ],
    prerequisitesEn: [
      "All unit-one lessons: map, ingestion, CDC, warehouse, SQL, contracts.",
      "Basic aggregating SQL and reading YAML.",
    ],
    objectivesAr: [
      "تصميم إدخال متكامل لثلاثة مصادر بآليات وترددات مبررة.",
      "اختيار مستودع بمعايير حجم وتزامن وبيئة وتوثيق القرار.",
      "كتابة عقود بيانات وفحوص قبول آلية للطبقة الخام.",
      "إثبات عدم تكرار خطك بإعادة تشغيل وفحص تطابق أرقام.",
      "تسليم وثيقة معمارية قصيرة بمالكين وحداثة وتنبيهات.",
    ],
    objectivesEn: [
      "Design complete ingestion for three sources with justified mechanisms and frequencies.",
      "Choose a warehouse by volume, concurrency, environment, and document the decision.",
      "Write data contracts and automated acceptance checks for the raw layer.",
      "Prove pipeline idempotency by rerun and number reconciliation.",
      "Deliver a short architecture document with owners, freshness, and alerts.",
    ],
    explanationAr: [
      "مشروع الوحدة ليس تمرينًا إضافيًا بل محاكاة تسليم حقيقي: متجر نور يريد طبقة خام موثوقة في مستودع، جاهزة لبناء نماذج dbt فوقها في الوحدة الثانية، بلا أرقام لوحات بعد. مدخلاتك ثلاثة مصادر: قاعدة متجر فيها طلبات وعملاء ومنتجات بحذف يهم قانونيًا، واجهة إعلانات يومية، بوابة دفع فيها حقول حساسة. مخرجاتك وثيقة معمارية وإعدادات مفاهيمية وعقود وفحوص قبول، لا كود إنتاج كامل. معيار نجاحك أن يستطيع مهندس آخر قراءة تسليمك وفهم كل قرار وسببه ومالكه وحداثته دون سؤالك، وأن تنجح فحوص قبولك على بيانات المثال بأرقامها المعروفة.",
      "قراراتك المتوقعة الناضجة: طلبات بـCDC أو تزايدي مع مصالحة إن تعذر CDC، مع تبرير الحذف والحداثة؛ إعلانات بتحميل يومي كامل لبساطتها؛ دفع بإخفاء حقول حساسة قبل التحميل ثم ELT؛ مستودع يطابق حجمك — DuckDB محليًا للتعلم أو سحابي صغير — مع مسار نمو مكتوب؛ حسابات قراءة فقط وتنبيه فشل ومالك لكل مصدر؛ عقود بدلالات صريحة خاصة للمبلغ والحالة والإنفاق. كل قرار بلا بديل مذكور وسبب رفضه ناقص؛ الهندسة اختيار بين بدائل موثقة لا إعلان ذوق.",
      "فحوص القبول قلب التسليم: أعداد صفوف وحداثة وتكرار لكل خام، اختبارات عقد لقيم حالة ومبالغ سالبة ومعرّفات فارغة، إعادة تشغيل تحويل إيراد مرتين بناتج مستقر 400، وتطابق مجموع قيمة العملاء مع الإيراد الكلي. إن فشل فحص فتسليمك لم يكتمل مهما بدت الوثيقة جميلة. بهذه العقلية — قرار موثق وفحص آلي ومالك مسمى — تنتقل للوحدة الثانية حيث نحوّل الخام الموثوق إلى نماذج أعمال مختبرة بـdbt.",
    ],
    explanationEn: [
      "The unit project is not an extra exercise but a real delivery simulation: Noor wants a trusted raw layer in a warehouse, ready for dbt models in unit two, with no dashboard numbers yet. Inputs are three sources: a store database with orders, customers, products and legally relevant deletes; a daily ads API; a payment gateway with sensitive fields. Outputs are an architecture document, conceptual configurations, contracts, and acceptance checks — not full production code. Success means another engineer can read your delivery and understand every decision, reason, owner, and freshness without asking you, and your acceptance checks pass on the example data with its known numbers.",
      "Expected mature decisions: orders via CDC or incremental with reconciliation if CDC is unavailable, justified by deletes and freshness; ads via daily full load for simplicity; payments with sensitive fields masked pre-load then ELT; a warehouse matching your size — local DuckDB for learning or a small cloud one — with a written growth path; read-only accounts, failure alerts, and an owner per source; contracts with explicit semantics especially for amount, status, and spend. A decision without a named alternative and rejection reason is incomplete; engineering is choosing among documented alternatives, not declaring taste.",
      "Acceptance checks are the delivery's heart: row counts, freshness, and duplicates per raw table; contract tests for status values, negative amounts, null ids; rerunning the revenue transform twice with stable output 400; customer-value sum reconciling to total revenue. If a check fails, your delivery is incomplete however beautiful the document. With this mindset — documented decision, automated check, named owner — you move to unit two, transforming trusted raw into tested business models with dbt.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — هيكل التسليم في صفحة واحدة",
          en: "From zero: an easy example first — the delivery structure on one page",
        },
        paragraphs: {
          ar: [
            "ابدأ بهيكل التسليم قبل التفاصيل: مصادر وآلياتها، مستودع وقراره، عقود، فحوص قبول، مالكون وتنبيهات، مخاطر وبدائل مرفوضة. الهيكل أدناه قالب عملك؛ املأه بقرارات متجر نور المبررة لا بنسخ حرفي، فالمقيّم يبحث عن تبرير يناسب الحالة لا عن قالب محفوظ.",
            "تجهيز عملي: إن أردت تنفيذًا محليًا فثبّت Python واستخدم sqlite3 المدمج محاكاةً، أو DuckDB إن توفر لك، واكتب SQL فحوصك وشغّله على بيانات المثال. لا حسابات سحابية مدفوعة مطلوبة لإتمام المشروع؛ المفاهيم والإعدادات المفاهيمية هي المُقيَّمة، وأي أداة SaaS تذكرها وثّق أن أسعارها وميزاتها تُتحقق رسميًا عند التنفيذ الفعلي.",
          ],
          en: [
            "Start with delivery structure before details: sources and mechanisms, warehouse and its decision, contracts, acceptance checks, owners and alerts, risks and rejected alternatives. The skeleton below is your working template; fill it with justified Noor decisions, not literal copying — assessment looks for case-fitting justification, not a memorized template.",
            "Practical setup: for local execution install Python and use built-in sqlite3 as simulation, or DuckDB if available, write your check SQL and run it on the example data. No paid cloud accounts are required to complete the project; concepts and conceptual configurations are assessed, and any SaaS tool you name should note prices/features are verified officially at real implementation time.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل تسليم مشروع الوحدة الأولى (قالب عمل)\n# 1 sources: mechanism, frequency, owner, alert\n# 2 warehouse: choice, criteria, growth path\n# 3 contracts: schema, semantics, freshness\n# 4 acceptance: counts, freshness, contract tests, rerun\n# 5 risks: rejected alternatives and why",
          explanation: {
            ar: "خمسة أقسام تغطي قرارًا وفحصًا وملكية ومخاطر. تسليم ينقصه قسم فحوص القبول وثيقة نوايا لا هندسة قابلة للتحقق.",
            en: "Five sections covering decision, checks, ownership, and risks. A delivery missing acceptance checks is a statement of intent, not verifiable engineering.",
          },
          expectedOutput:
            "delivery sections: sources warehouse contracts acceptance risks",
        },
      },
      {
        title: {
          ar: "معايير قبول المشروع وتقييمه",
          en: "Project acceptance criteria and assessment",
        },
        paragraphs: {
          ar: [
            "قيّم نفسك قبل التسليم بالجدول التالي بصدق: كل معيار إما متحقق بدليل مكتوب أو ناقص يُذكر صراحة. ذكر النقص المعروف مع خطة سدّه نضج مهني؛ إخفاؤه خلف وثيقة جميلة هو ما ينهار في الإنتاج. أوزان مقترحة: قرارات إدخال ومستودع 30، عقود ودلالات 25، فحوص قبول وإعادة تشغيل 30، توثيق وملكية وتنبيهات 15.",
            "أخطاء تسليم شائعة: آلية واحدة لكل المصادر بلا تبرير، مستودع عملاق لبيانات تعليمية، عقد بلا دلالات مبلغ، لا فحص إعادة تشغيل، مالك مكتوب «الفريق» بلا اسم أو دور مسؤول. راجع تسليمك ضد هذه القائمة تحديدًا قبل اعتباره منتهيًا، فهي أخطاء رأيناها في كل درس من الوحدة مجمعة في مشروع واحد.",
          ],
          en: [
            "Assess yourself honestly against the table before delivery: each criterion is either met with written evidence or explicitly missing. Naming a known gap with a closure plan is professional maturity; hiding it behind a beautiful document is what collapses in production. Suggested weights: ingestion/warehouse decisions 30, contracts/semantics 25, acceptance checks/rerun 30, documentation/ownership/alerts 15.",
            "Common delivery mistakes: one mechanism for all sources unjustified, a giant warehouse for learning data, a contract without amount semantics, no rerun check, owner written as 'the team' with no named responsible role. Review your delivery against this exact list before calling it done — these are the unit's lesson mistakes gathered into one project.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول تسليم الوحدة الأولى",
            en: "Decision table: Unit-one delivery acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "دليل التحقق", "وزن"],
            en: ["Criterion", "Evidence", "Weight"],
          },
          rows: [
            {
              cellsAr: [
                "إدخال لكل مصدر بآلية وتردد ومالك",
                "جدول مصادر مبرر ببدائل مرفوضة",
                "30",
              ],
              cellsEn: [
                "Ingestion per source: mechanism, frequency, owner",
                "Justified source table with rejected alternatives",
                "30",
              ],
            },
            {
              cellsAr: [
                "عقود بدلالات مبلغ وحالة وإنفاق",
                "YAML عقد لكل خام بمالك وحداثة",
                "25",
              ],
              cellsEn: [
                "Contracts with amount/status/spend semantics",
                "Contract YAML per raw table with owner/freshness",
                "25",
              ],
            },
            {
              cellsAr: [
                "فحوص قبول وإعادة تشغيل مستقرة",
                "مخرجات فحوص وإيراد 400 مرتين",
                "30",
              ],
              cellsEn: [
                "Acceptance checks and stable rerun",
                "Check outputs and revenue 400 twice",
                "30",
              ],
            },
            {
              cellsAr: [
                "توثيق وتنبيهات ومسار نمو",
                "وثيقة معمارية قصيرة مقروءة لغيرك",
                "15",
              ],
              cellsEn: [
                "Documentation, alerts, growth path",
                "Short architecture doc readable by others",
                "15",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فحص القبول النهائي على بيانات نور",
          en: "Final acceptance check on Noor's data",
        },
        paragraphs: {
          ar: [
            "شغّل فحصك الشامل أخيرًا: خام ستة صفوف لخمسة طلبات مميزة، أحدث تحميل 2026-01-04، إيراد مكتمل بلا تكرار 400 من 3 طلبات، واختبارات عقد بأصفار. هذه الأرقام الأربعة توقيع تسليمك؛ أي انحراف عنها يعني خطأ منطق أو بيانات قبل أن يعني اختلاف رأي هندسي.",
            "بعد نجاح الفحص اكتب فقرة انتقال للوحدة الثانية: ما النماذج التي ستبنيها فوق هذا الخام؟ طلبات منظفة، عملاء، إيراد يومي، قيمة عميل. تسمية النماذج القادمة الآن تختبر أن طبقتك الخام كافية فعلًا لما بعدها، وهو اختبار أي تسليم مرحلي ناضج.",
          ],
          en: [
            "Run your comprehensive check last: raw six rows for five distinct orders, latest load 2026-01-04, completed deduped revenue 400 over 3 orders, contract tests at zeros. These four numbers are your delivery signature; any deviation means logic or data error before engineering opinion difference.",
            "After checks pass, write a transition paragraph to unit two: which models will you build over this raw? Cleaned orders, customers, daily revenue, customer value. Naming upcoming models now tests that your raw layer truly suffices for what follows — the test of any mature phased delivery.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- فحص قبول شامل لخام نور (محاكاة sqlite3)\nSELECT COUNT(*) AS raw_rows,\n       COUNT(DISTINCT order_id) AS distinct_orders,\n       MAX(_loaded_at) AS latest_load,\n       SUM(status NOT IN ('completed','pending','refunded')) AS bad_status\nFROM raw_orders;",
          explanation: {
            ar: "ستة صفوف، خمسة طلبات مميزة، أحدث تحميل 2026-01-04، وصفر حالات خارج العقد. مع إيراد 400 المستقر عند إعادة التشغيل يكتمل توقيع القبول.",
            en: "Six rows, five distinct orders, latest load 2026-01-04, zero out-of-contract statuses. With stable rerun revenue 400, the acceptance signature is complete.",
          },
          expectedOutput:
            "raw_rows | distinct_orders | latest_load | bad_status\n6        | 5               | 2026-01-04  | 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اذكر نقصك المعروف صراحة",
            en: "Tip: state your known gaps explicitly",
          },
          body: {
            ar: "تسليم يذكر «CDC غير متاح في مصدرنا فاستخدمنا تزايديًا مع مصالحة أسبوعية» أقوى مهنيًا من ادعاء كمال ينكشف عند أول سؤال.",
            en: "A delivery stating 'CDC unavailable in our source, so incremental plus weekly reconciliation' is professionally stronger than claimed perfection collapsing at the first question.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: آلية إدخال واحدة لكل المصادر",
          en: "Mistake: one ingestion mechanism for all sources",
        },
        body: {
          ar: "حذف قانوني ويومية مستقرة وحساسية دفع حالات مختلفة تستحق قرارات مختلفة مبررة.",
          en: "Legal deletes, stable daily data, and payment sensitivity are different cases deserving different justified decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وثيقة جميلة بلا فحوص قبول",
          en: "Mistake: beautiful document, no acceptance checks",
        },
        body: {
          ar: "نوايا لا هندسة. أرقام فحص ومخرجات إعادة تشغيل هي الدليل.",
          en: "Intent, not engineering. Check numbers and rerun outputs are the evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مالك مكتوب «الفريق»",
          en: "Mistake: owner written as 'the team'",
        },
        body: {
          ar: "مسؤولية الجميع مسؤولية لا أحد عند الفشل الليلي. دور مسمى مسؤول لكل مصدر.",
          en: "Everyone's responsibility is nobody's at a night failure. A named responsible role per source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: جدول قرارات المصادر",
          en: "Project exercise: source decision table",
        },
        prompt: {
          ar: "سلّم جدول قرارات مصادر نور الثلاثة: آلية وتردد ومالك وتنبيه وبديل مرفوض وسبب رفضه.",
          en: "Deliver Noor's three-source decision table: mechanism, frequency, owner, alert, rejected alternative and rejection reason.",
        },
        requirements: {
          ar: [
            "ثلاثة مصادر بقرارات متمايزة مبررة.",
            "بديل مرفوض مذكور لكل مصدر.",
          ],
          en: [
            "Three sources with distinct justified decisions.",
            "A rejected alternative named per source.",
          ],
        },
        hint: {
          ar: "حذف وحداثة وحساسية تقود القرارات الثلاثة.",
          en: "Deletes, freshness, and sensitivity drive the three decisions.",
        },
        solution: {
          language: "bash",
          code: "cat > source-decisions.txt <<'EOF'\norders   CDC (legal deletes, minute freshness) owner data-eng, alert on lag\n         rejected: polling only (blind to deletes)\nads      daily full load (small, stable) owner marketing-ops\n         rejected: CDC (complexity without payoff)\npayments mask sensitive pre-load, then ELT hourly owner data-eng\n         rejected: raw load of card fields (compliance)\nEOF\ncat source-decisions.txt",
          explanation: {
            ar: "قرارات متمايزة ببدائل مرفوضة هي توقيع تفكير هندسي لا قالب محفوظ.",
            en: "Distinct decisions with rejected alternatives sign engineering thinking, not a memorized template.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع: حزمة فحوص القبول",
          en: "Project exercise: acceptance check pack",
        },
        prompt: {
          ar: "سلّم حزمة فحوص: أعداد وحداثة وتكرار واختبارات عقد وإعادة تشغيل إيراد، بمخرجاتها المتوقعة على بيانات نور.",
          en: "Deliver a check pack: counts, freshness, duplicates, contract tests, revenue rerun, with expected outputs on Noor's data.",
        },
        requirements: {
          ar: ["مخرج متوقع حرفي لكل فحص.", "إعادة تشغيل بناتج مستقر مذكورة."],
          en: [
            "Literal expected output per check.",
            "Stable rerun output stated.",
          ],
        },
        hint: {
          ar: "أرقامك المرجعية: 6 صفوف، 5 طلبات، إيراد 400، أصفار عقد.",
          en: "Your reference numbers: 6 rows, 5 orders, revenue 400, contract zeros.",
        },
        solution: {
          language: "sql",
          code: "-- حزمة قبول نور: توقعات حرفية\n-- raw_rows=6 distinct_orders=5 latest_load=2026-01-04\n-- bad_status=0 negative_amounts=0 null_ids=0\n-- revenue run1=400 run2=400 (idempotent)\nSELECT COUNT(*) raw_rows, COUNT(DISTINCT order_id) distinct_orders\nFROM raw_orders;",
          explanation: {
            ar: "فحوص بتوقعات حرفية قابلة للتنفيذ والمساءلة لا انطباعات جودة عامة.",
            en: "Checks with literal expectations are executable and accountable, not general quality impressions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسليم مرحلي ناضج: قرار موثق وفحص آلي ومالك مسمى لكل مصدر.",
      "قرارات المصادر تتمايز بالحذف والحداثة والحساسية لا بقالب واحد.",
      "فحوص القبول بأرقام حرفية توقيع التسليم لا زخرفة وثيقة.",
      "ذكر النقص المعروف مع خطة سدّه قوة مهنية لا ضعف.",
      "طبقة خام موثوقة هي أساس نماذج dbt في الوحدة الثانية.",
    ],
    takeawaysEn: [
      "A mature phased delivery: documented decision, automated check, named owner per source.",
      "Source decisions differ by deletes, freshness, and sensitivity, not one template.",
      "Acceptance checks with literal numbers are the delivery signature, not document decoration.",
      "Stating known gaps with a closure plan is professional strength.",
      "A trusted raw layer is the foundation for dbt models in unit two.",
    ],
    glossary: [
      {
        term: "فحص القبول (Acceptance Check)",
        definition: {
          ar: "تحقق آلي بمخرج متوقع حرفي قبل اعتماد التسليم.",
          en: "Automated verification with literal expected output before accepting delivery.",
        },
      },
      {
        term: "المصالحة (Reconciliation)",
        definition: {
          ar: "مقارنة دورية بين مصدر ومستودع لكشف فجوات الالتقاط.",
          en: "Periodic source-vs-warehouse comparison revealing capture gaps.",
        },
      },
      {
        term: "وثيقة المعمارية (Architecture Document)",
        definition: {
          ar: "قرارات وبدائل ومالكون وحداثة في وثيقة قصيرة مقروءة.",
          en: "Decisions, alternatives, owners, and freshness in a short readable document.",
        },
      },
      {
        term: "مسار النمو (Growth Path)",
        definition: {
          ar: "خطة انتقال لأداة أو حجم أكبر عند تجاوز عتبات معروفة.",
          en: "Plan to move to a larger tool or scale past known thresholds.",
        },
      },
      {
        term: "التسليم المرحلي (Phased Delivery)",
        definition: {
          ar: "تسليم طبقة مكتملة قابلة للفحص قبل بناء ما فوقها.",
          en: "Delivering a complete checkable layer before building above it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قبول وحدة 1: raw=6 distinct=5 latest=2026-01-04\n# revenue=400 stable on rerun, contract zeros",
    quiz: [
      {
        questionAr:
          "تسليم وثيقته جميلة لكن بلا فحوص قبول بأرقام. الحكم المهني؟",
        questionEn:
          "A delivery with a beautiful document but no numeric acceptance checks. Professional verdict?",
        optionsAr: [
          "نوايا غير قابلة للتحقق، تسليم ناقص",
          "تسليم ممتاز لأن جودة الوثيقة تعوض غياب أي دليل رقمي قابل للفحص",
          "تسليم مقبول إن كانت الألوان والخطوط متناسقة عبر كل الصفحات تقريبًا",
          "تسليم كامل ما دام الفريق متحمسًا وواثقًا من عمله دون أي أرقام",
        ],
        optionsEn: [
          "Unverifiable intent; an incomplete delivery",
          "Excellent delivery because document quality compensates for missing numeric evidence",
          "Acceptable if colours and fonts are consistent across nearly all pages",
          "Complete as long as the team is enthusiastic and confident without numbers",
        ],
        answer: 0,
        explanationAr:
          "الهندسة القابلة للمساءلة تحتاج فحوصًا بمخرجات متوقعة حرفية.",
        explanationEn:
          "Accountable engineering needs checks with literal expected outputs.",
      },
      {
        questionAr: "مصدر دفع بحقول بطاقات في مشروعك. القرار المتوقع؟",
        questionEn:
          "Payment source with card fields in your project. Expected decision?",
        optionsAr: [
          "تحميل الخام كاملًا لأن قاعدة الخام لا تُمس تتفوق على الامتثال دائمًا",
          "إخفاء الحساس قبل التحميل ثم ELT",
          "حذف مصدر الدفع من المشروع وعدم تحليل أي بيانات دفع مستقبلًا أبدًا",
          "إرسال الحقول الحساسة بالبريد للمحللين ليتعاملوا معها بحذر شخصي",
        ],
        optionsEn: [
          "Load full raw because the untouched-raw rule always beats compliance",
          "Mask sensitive fields pre-load, then ELT",
          "Remove payments from the project and never analyse payment data again",
          "Email sensitive fields to analysts to handle with personal care",
        ],
        answer: 1,
        explanationAr:
          "الامتثال يسبق راحة ELT؛ ما لا يدخل المستودع لا يتسرب منه.",
        explanationEn:
          "Compliance precedes ELT convenience; what never lands cannot leak.",
      },
      {
        questionAr: "مالك مصدر مكتوب «الفريق» في تسليمك. المشكلة؟",
        questionEn:
          "A source owner written as 'the team' in your delivery. Problem?",
        optionsAr: [
          "الكلمة قصيرة جدًا ولا تملأ خانة الجدول بشكل جمالي متناسق كافٍ",
          "الفريق كلمة إنجليزية الأصل يجب استبدالها بمصطلح عربي أطول دائمًا",
          "لا مسؤول مسمى عند فشل ليلي",
          "المالك يجب أن يكون أداة لا بشرًا في كل منظومة بيانات حديثة ناضجة",
        ],
        optionsEn: [
          "The word is too short to fill the table cell aesthetically enough",
          "It is a loanword that must always be replaced by a longer Arabic term",
          "No named responsible person at a night failure",
          "Owners must be tools not humans in every mature modern data stack",
        ],
        answer: 2,
        explanationAr: "مسؤولية الجميع عمليًا مسؤولية لا أحد وقت الحادث.",
        explanationEn:
          "Everyone's responsibility is practically nobody's during an incident.",
      },
      {
        questionAr: "إعادة تشغيل تحويل الإيراد أعطت 800 بدل 400. الاستنتاج؟",
        questionEn:
          "Rerunning the revenue transform gave 800 instead of 400. Conclusion?",
        optionsAr: [
          "المبيعات تضاعفت فعلًا ويجب إعلان النمو فورًا للإدارة والمستثمرين",
          "المستودع أصبح أسرع فتضاعفت الأرقام تلقائيًا بفضل الأداء المحسن",
          "الحل تشغيل الخط مرة واحدة فقط والتعهد بعدم إعادته أبدًا مهما حدث",
          "الخط غير عديم الأثر؛ إصلاح قبل التسليم",
        ],
        optionsEn: [
          "Sales truly doubled and growth should be announced to management now",
          "The warehouse got faster so numbers doubled automatically from performance",
          "Run the pipeline only once and pledge never to rerun whatever happens",
          "Pipeline is not idempotent; fix before delivery",
        ],
        answer: 3,
        explanationAr:
          "إعادة التشغيل يقين مؤجل؛ ناتج غير مستقر يعني تكرارًا غير معالج.",
        explanationEn:
          "Rerunning is a deferred certainty; unstable output means unhandled duplication.",
      },
    ],
  },
];
