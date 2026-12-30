import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "fact-table-types",
    titleAr:
      "أنواع جداول الحقائق (Fact Table Types): معاملة ولقطة ومتراكم وبلا حقائق",
    titleEn: "Fact Table Types: Transaction, Snapshot, Accumulating, Factless",
    summaryAr:
      "ليست كل الحقائق مبيعات لحظية. أربعة أنواع: حقيقة المعاملة (Transaction) لكل حدث، واللقطة الدورية (Periodic Snapshot) لحالة كل فترة، والمتراكمة (Accumulating Snapshot) لرحلة عملية بمراحل، وبلا حقائق عددية (Factless) لتسجيل وقوع حدث أو تغطية. اختيار النوع يتبع سؤال العمل وحبيبيته.",
    summaryEn:
      "Not all facts are instant sales. Four types: transaction facts per event, periodic snapshots of state per period, accumulating snapshots for a process journey with milestones, and factless facts recording event occurrence or coverage. Type choice follows the business question and its grain.",
    duration: "90 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الدروس السابقة: الحبيبية والقياسات وأنواع جمعها.",
      "فكرة رصيد المخزون اليومي.",
    ],
    prerequisitesEn: [
      "Previous lessons: grain, measures, additivity.",
      "The idea of daily inventory balance.",
    ],
    objectivesAr: [
      "التمييز بين أنواع الحقائق الأربعة بسؤال كل منها وحبيبيته.",
      "تصميم لقطة مخزون دورية بقياسات جمعية جزئيًا صحيحة.",
      "تصميم حقيقة متراكمة لرحلة طلب بمراحل وتواريخ متعددة.",
      "استخدام حقيقة بلا قياسات لتسجيل حضور أو تغطية ترويج.",
    ],
    objectivesEn: [
      "Distinguish the four fact types by question and grain.",
      "Design a periodic inventory snapshot with correct semi-additive measures.",
      "Design an accumulating fact for an order journey with milestones and multiple dates.",
      "Use a factless fact to record attendance or promotion coverage.",
    ],
    explanationAr: [
      "حقيقة المعاملة (Transaction Fact) صف لكل حدث لحظي: بند بيع، دفعة، نقرة. حبيبيتها الحدث، وقياساتها جمعية كليًا غالبًا، وهي الأكثر شيوعًا. اللقطة الدورية (Periodic Snapshot) صف لكل كيان في كل فترة منتظمة: رصيد مخزون كل منتج وفرع كل يوم، أو رصيد حساب كل عميل كل شهر، حتى لو لم يحدث شيء ذلك اليوم. قياساتها جمعية جزئيًا: تجمع عبر المنتجات لا عبر الأيام. سؤالها حالة في لحظة واتجاه عبر الزمن، لا أحداث.",
      "الحقيقة المتراكمة (Accumulating Snapshot) صف واحد لرحلة عملية كاملة يتحدث مع تقدم مراحلها: طلب أُنشئ ثم دُفع ثم شُحن ثم سُلم، بأعمدة تاريخ لكل مرحلة وقياسات مدد بينها. حبيبيتها العملية الواحدة، وصفها يعيش ويتحدث حتى اكتمال الرحلة، فيجيب أسئلة عنق الزجاجة: أين تتأخر الطلبات وكم تستغرق كل مرحلة؟ تختلف عن المعاملة بأن الحدث الواحد هنا له صفوف كثيرة هناك وصف واحد متطور هنا.",
      "الحقيقة بلا قياسات (Factless Fact) صف يسجل وقوع حدث أو تغطية بلا رقم: طالب حضر محاضرة، منتج كان ضمن ترويج في يوم وفرع حتى لو لم يبع. قياسها الضمني العد: COUNT للصفوف يجيب كم حضر وكم يوم تغطية. قيمتها في تسجيل ما لم يحدث أيضًا: منتجات مروجة بلا مبيعات تكشف ترويجًا فاشلًا لا تراه حقائق المبيعات وحدها. اختيار النوع يبدأ دائمًا من جملة الحبيبية وسؤال العمل، وكثير من المستودعات الناضجة تجمع الأنواع الأربعة حول أبعاد متوافقة واحدة.",
    ],
    explanationEn: [
      "A transaction fact is one row per instant event: sales line, payment, click. Its grain is the event, measures usually fully additive, and it is the most common. A periodic snapshot is one row per entity per regular period: inventory balance per product and branch per day, or account balance per customer per month, even if nothing happened that day. Its measures are semi-additive: summing across products, not days. Its question is state at a moment and trend over time, not events.",
      "An accumulating snapshot is one row for a whole process journey, updated as milestones progress: order created, paid, shipped, delivered, with a date column per milestone and duration measures between them. Its grain is the single process, its row lives and updates until the journey completes, answering bottleneck questions: where do orders stall and how long does each stage take? It differs from transaction facts in that one journey has many rows there and one evolving row here.",
      "A factless fact row records an event occurrence or coverage with no number: a student attended a lecture, a product was on promotion in a day and branch even if it did not sell. Its implicit measure is counting: COUNT of rows answers how many attended and how many coverage days. Its value includes recording what did not happen: promoted products with no sales expose a failed promotion invisible to sales facts alone. Type choice always starts from the grain sentence and business question, and many mature warehouses combine all four types around one set of conformed dimensions.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: لقطة مخزون دورية بلا جمع عبر الأيام",
          en: "Easy example: periodic inventory snapshot without summing across days",
        },
        paragraphs: {
          ar: [
            "(1) لقطة رصيد كل منتج في كل يوم، حتى يوم بلا حركة. (2) سؤال صحيح: رصيد آخر يوم مجمعًا عبر المنتجات. (3) سؤال خاطئ نتجنبه: جمع أرصدة الأيام. لاحظ أن الصف موجود ليوم السبت بلا بيع؛ اللقطة تسجل الحالة لا الحدث.",
            "قارن بحقيقة معاملة: يوم بلا بيع لا صف له هناك، وله صف هنا. هذا الفرق وحده يحدد النوع أحيانًا.",
          ],
          en: [
            "(1) Balance snapshot per product per day, even a no-movement day. (2) Correct question: latest-day balance summed across products. (3) Wrong question we avoid: summing balances across days. Notice a Saturday row exists with no sale; the snapshot records state, not event.",
            "Compare with transaction facts: a no-sale day has no row there, and has one here. That difference alone sometimes decides the type.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- لقطة دورية: صف لكل منتج في كل يوم\nCREATE TABLE fact_inventory_daily (\n  date_key INTEGER, product TEXT, qty_on_hand INTEGER\n);\nINSERT INTO fact_inventory_daily VALUES\n (20260101,'Keyboard',50),(20260101,'Mouse',30),\n (20260102,'Keyboard',48),(20260102,'Mouse',30),\n (20260103,'Keyboard',48),(20260103,'Mouse',29);\n-- رصيد آخر يوم عبر المنتجات (صحيح)\nSELECT date_key, SUM(qty_on_hand) AS total_units FROM fact_inventory_daily\nWHERE date_key = (SELECT MAX(date_key) FROM fact_inventory_daily)\nGROUP BY date_key;",
          explanation: {
            ar: "آخر يوم 3 يناير مجموع الرصيد 77 وحدة عبر المنتجين. لم نجمع الأيام الثلاثة لأن الرصيد جمعي جزئيًا.",
            en: "Latest day, 3 January, total balance 77 units across both products. We never summed the three days because balance is semi-additive.",
          },
          expectedOutput: "20260103 | 77",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اللقطة لا تُجمع عبر الزمن أبدًا",
            en: "Warning: snapshots never sum across time",
          },
          body: {
            ar: "جمع رصيد ثلاثة أيام رقم بلا معنى؛ خذ الأخير أو المتوسط أو التغير بين فترتين.",
            en: "Summing three days' balances is meaningless; take latest, average, or change between periods.",
          },
        },
      },
      {
        title: {
          ar: "متراكمة وبلا حقائق: رحلة طلب وتغطية ترويج",
          en: "Accumulating and factless: order journey and promotion coverage",
        },
        paragraphs: {
          ar: [
            "حقيقة متراكمة: صف طلب واحد بتواريخ مراحل ومدة شحن محسوبة. وحقيقة بلا قياسات: منتج مروج في فرع ويوم، عدّ صفوفها يجيب تغطية الترويج، وربطها بالمبيعات يكشف مروجًا بلا بيع. نوعان مختلفان تمامًا يجمعهما أن سؤالهما لا تجيبه حقيقة معاملة وحدها.",
            "لاحظ تحديث الصف المتراكم مع كل مرحلة: استثناء مقصود لقاعدة عدم تحديث الحقائق، لأن حبيبيته الرحلة الكاملة.",
          ],
          en: [
            "Accumulating fact: one order row with milestone dates and computed shipping duration. Factless fact: product promoted in branch and day; counting its rows answers promotion coverage, and joining to sales exposes promoted-but-unsold. Two entirely different types united by questions transaction facts alone cannot answer.",
            "Notice the accumulating row updates at each milestone: a deliberate exception to never updating facts, because its grain is the whole journey.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- حقيقة متراكمة: صف واحد لرحلة طلب بمراحلها\nCREATE TABLE fact_order_journey (\n  order_id INTEGER PRIMARY KEY, created_date TEXT, paid_date TEXT,\n  shipped_date TEXT, delivered_date TEXT\n);\nINSERT INTO fact_order_journey VALUES\n (100,'2026-01-01','2026-01-01','2026-01-03','2026-01-05'),\n (101,'2026-01-02','2026-01-04','2026-01-04',NULL);\nSELECT order_id,\n  CAST(julianday(shipped_date)-julianday(paid_date) AS INTEGER) AS days_paid_to_shipped\nFROM fact_order_journey ORDER BY order_id;",
          explanation: {
            ar: "الطلب 100 استغرق يومين من الدفع للشحن، و101 صفر يوم. مدد المراحل قياسات عنق الزجاجة مباشرة.",
            en: "Order 100 took two days from payment to shipping, 101 zero days. Milestone durations are direct bottleneck measures.",
          },
          expectedOutput: "100 | 2\n101 | 0",
        },
        table: {
          title: {
            ar: "قرار: أي نوع حقيقة لسؤالك؟",
            en: "Decision: which fact type for your question?",
          },
          headers: {
            ar: ["السؤال", "النوع", "الحبيبية"],
            en: ["Question", "Type", "Grain"],
          },
          rows: [
            {
              cellsAr: [
                "كم بعنا لكل منتج هذا الشهر؟",
                "معاملة",
                "صف لكل بند بيع",
              ],
              cellsEn: [
                "How much sold per product this month?",
                "Transaction",
                "Row per sales line",
              ],
            },
            {
              cellsAr: [
                "رصيد مخزون كل فرع آخر كل يوم؟",
                "لقطة دورية",
                "صف لكل منتج وفرع ويوم",
              ],
              cellsEn: [
                "Inventory balance per branch each day-end?",
                "Periodic snapshot",
                "Row per product, branch, day",
              ],
            },
            {
              cellsAr: [
                "أين تتأخر الطلبات بين الدفع والشحن؟",
                "متراكمة",
                "صف لكل رحلة طلب",
              ],
              cellsEn: [
                "Where do orders stall between payment and shipping?",
                "Accumulating",
                "Row per order journey",
              ],
            },
            {
              cellsAr: [
                "منتجات مروجة لم تبع إطلاقًا؟",
                "بلا قياسات + مبيعات",
                "صف لكل منتج وفرع ويوم ترويج",
              ],
              cellsEn: [
                "Promoted products that never sold?",
                "Factless + sales",
                "Row per product, branch, promotion day",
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
          ar: "خطأ: جمع لقطات الرصيد عبر الأيام",
          en: "Mistake: summing balance snapshots across days",
        },
        body: {
          ar: "رقم ضخم بلا معنى تجاري؛ الأخير أو المتوسط أو التغير هي الأسئلة الصحيحة.",
          en: "A huge meaningless business number; latest, average, or change are the right questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رحلة طلب كمعاملات مبعثرة فقط",
          en: "Mistake: order journey as scattered transactions only",
        },
        body: {
          ar: "حساب مدد المراحل يصبح ربطًا ذاتيًا مؤلمًا؛ المتراكمة صف واحد بتواريخ مراحل.",
          en: "Milestone durations become painful self-joins; accumulating is one row with milestone dates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل ما لم يحدث",
          en: "Mistake: ignoring what did not happen",
        },
        body: {
          ar: "مروج بلا بيع وحضور غائب لا تراهما حقائق الأحداث؛ بلا قياسات تسجل التغطية والوقوع.",
          en: "Promoted-unsold and absent attendance are invisible to event facts; factless records coverage and occurrence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم الأنواع الأربعة لمكتبة",
          en: "Exercise: design all four types for a library",
        },
        prompt: {
          ar: "لمكتبة عامة صمم حقيقة من كل نوع: جملة حبيبية وقياسات وأبعاد لكل، وسؤال عمل يجيبه كل نوع.",
          en: "For a public library design one fact of each type: grain sentence, measures, dimensions, and a business question each answers.",
        },
        requirements: {
          ar: ["أربعة أنواع مميزة الحبيبية.", "سؤال عمل حقيقي لكل نوع."],
          en: [
            "Four types with distinct grains.",
            "A real business question per type.",
          ],
        },
        hint: {
          ar: "إعارة حدث، ومخزون رفوف حالة، ورحلة حجز مراحل، وحضور فعالية وقوع.",
          en: "Loan is an event, shelf stock is state, reservation journey is milestones, event attendance is occurrence.",
        },
        solution: {
          language: "sql",
          code: "-- معاملة: صف لكل إعارة كتاب | قياس أيام الإعارة\n-- لقطة دورية: صف لكل كتاب وفرع ويوم | قياس نسخ متاحة\n-- متراكمة: صف لكل حجز بمراحل طلب وتجهيز واستلام\n-- بلا قياسات: صف لكل عضو وفعالية حضرها | عدّ الحضور\nSELECT 'four fact types designed' AS done;",
          explanation: {
            ar: "نفس المؤسسة تحتاج الأنواع الأربعة حول أبعاد متوافقة واحدة.",
            en: "One institution needs all four types around one conformed dimension set.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مروج بلا بيع",
          en: "Exercise: promoted but unsold",
        },
        prompt: {
          ar: "بجدول تغطية ترويج بلا قياسات وجدول مبيعات، اكتب استعلامًا يكشف منتجات مروجة لم تبع، وفسر قرارًا تجاريًا يبنى عليه.",
          en: "With a factless promotion-coverage table and a sales table, write a query exposing promoted products that never sold, and interpret a business decision built on it.",
        },
        requirements: {
          ar: ["ربط أيسر من التغطية للمبيعات.", "تفسير قرار لا وصف أرقام فقط."],
          en: [
            "Left join from coverage to sales.",
            "Decision interpretation, not just number description.",
          ],
        },
        hint: {
          ar: "المروج موجود في التغطية وغائب من المبيعات.",
          en: "Promoted exists in coverage and is absent from sales.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE fact_promo_coverage (product TEXT, branch TEXT, promo_day TEXT);\nCREATE TABLE fact_sales (product TEXT, amount REAL);\nINSERT INTO fact_promo_coverage VALUES ('Keyboard','Nasr City','2026-01-01'),('Mouse','Nasr City','2026-01-01');\nINSERT INTO fact_sales VALUES ('Keyboard',800);\nSELECT c.product, c.branch FROM fact_promo_coverage c\nLEFT JOIN fact_sales s ON s.product=c.product WHERE s.product IS NULL;",
          explanation: {
            ar: "الفأرة مروجة بلا بيع: راجع سعر الترويج أو موضع العرض قبل تكرار الحملة.",
            en: "Mouse promoted with no sale: review promotion price or display placement before repeating the campaign.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعاملة حدث لحظي، واللقطة حالة دورية، والمتراكمة رحلة، وبلا قياسات وقوع وتغطية.",
      "قياسات اللقطة جمعية جزئيًا لا تجمع عبر الزمن.",
      "المتراكمة صف يتحدث بمراحل حتى اكتمال الرحلة.",
      "بلا قياسات تكشف ما لم يحدث كالمروج بلا بيع.",
      "الأنواع الأربعة تتكامل حول أبعاد متوافقة واحدة.",
    ],
    takeawaysEn: [
      "Transaction is instant event, snapshot periodic state, accumulating journey, factless occurrence and coverage.",
      "Snapshot measures are semi-additive, never summed over time.",
      "Accumulating rows update through milestones until journey completion.",
      "Factless exposes what did not happen, like promoted-unsold.",
      "All four types complement around one conformed dimension set.",
    ],
    glossary: [
      {
        term: "حقيقة المعاملة (Transaction Fact)",
        definition: {
          ar: "صف لكل حدث لحظي كبند بيع أو دفعة.",
          en: "One row per instant event like a sales line or payment.",
        },
      },
      {
        term: "اللقطة الدورية (Periodic Snapshot)",
        definition: {
          ar: "صف لكل كيان في كل فترة يسجل الحالة كرصيد مخزون.",
          en: "One row per entity per period recording state like inventory balance.",
        },
      },
      {
        term: "الحقيقة المتراكمة (Accumulating Snapshot)",
        definition: {
          ar: "صف واحد لرحلة عملية يتحدث بتواريخ مراحلها.",
          en: "One row per process journey updated with milestone dates.",
        },
      },
      {
        term: "حقيقة بلا قياسات (Factless Fact)",
        definition: {
          ar: "صف وقوع أو تغطية بلا رقم، قياسه العد.",
          en: "An occurrence or coverage row with no number; counting is its measure.",
        },
      },
      {
        term: "مرحلة العملية (Milestone)",
        definition: {
          ar: "نقطة تقدم في رحلة كالدفع والشحن والتسليم.",
          en: "A progress point in a journey like payment, shipping, delivery.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- لقطة دورية: صف لكل منتج في كل يوم\nCREATE TABLE fact_inventory_daily (\n  date_key INTEGER, product TEXT, qty_on_hand INTEGER\n);\nINSERT INTO fact_inventory_daily VALUES\n (20260101,'Keyboard',50),(20260101,'Mouse',30),\n (20260102,'Keyboard',48),(20260102,'Mouse',30),\n (20260103,'Keyboard',48),(20260103,'Mouse',29);\n-- رصيد آخر يوم عبر المنتجات (صحيح)\nSELECT date_key, SUM(qty_on_hand) AS total_units FROM fact_inventory_daily\nWHERE date_key = (SELECT MAX(date_key) FROM fact_inventory_daily)\nGROUP BY date_key;",
    quiz: [
      {
        questionAr: "رصيد حساب كل عميل آخر كل شهر حتى بلا حركة. النوع؟",
        questionEn:
          "Account balance per customer at each month-end even with no movement. Type?",
        optionsAr: [
          "معاملة",
          "متراكمة",
          "لقطة دورية",
          "بلا قياسات، اعتمادًا على ذاكرة الفريق الحالي",
        ],
        optionsEn: [
          "Transaction",
          "Accumulating, relying on the current team's memory",
          "Periodic snapshot",
          "Factless",
        ],
        answer: 2,
        explanationAr: "حالة دورية منتظمة لا حدث لحظي.",
        explanationEn: "Regular periodic state, not an instant event.",
      },
      {
        questionAr: "أين تتأخر الطلبات بين إنشاء ودفع وشحن وتسليم؟ النوع؟",
        questionEn:
          "Where do orders stall between creation, payment, shipping, delivery? Type?",
        optionsAr: [
          "متراكمة بصف لكل رحلة وتواريخ مراحل",
          "لقطة رصيد يومية، وهو خيار شائع عند ضغط الوقت",
          "معاملة بيع فقط",
          "بلا أبعاد",
        ],
        optionsEn: [
          "Accumulating, one row per journey with milestone dates",
          "Daily balance snapshot, a common choice under time pressure",
          "Sales transaction only",
          "No dimensions",
        ],
        answer: 0,
        explanationAr: "مدد المراحل تحتاج صف رحلة واحدًا متطورًا.",
        explanationEn: "Milestone durations need one evolving journey row.",
      },
      {
        questionAr: "منتجات ضمن ترويج لم تبع. ما الذي يكشفها؟",
        questionEn: "Products on promotion that never sold. What exposes them?",
        optionsAr: [
          "حقائق المبيعات وحدها",
          "حذف الترويج من التحليل، ما لم يتغير حجم العمل مستقبلًا",
          "جمع أرصدة المخزون",
          "حقيقة تغطية بلا قياسات تربط بالمبيعات يسارًا",
        ],
        optionsEn: [
          "Sales facts alone",
          "Removing promotion from analysis, unless workload changes later",
          "Summing inventory balances",
          "Factless coverage fact left-joined to sales",
        ],
        answer: 3,
        explanationAr: "ما لم يحدث يحتاج تسجيل تغطية صريحًا.",
        explanationEn: "What did not happen needs explicit coverage recording.",
      },
      {
        questionAr: "جمع أرصدة مخزون 30 يومًا لمنتج واحد. الحكم؟",
        questionEn:
          "Summing 30 days of inventory balance for one product. Verdict?",
        optionsAr: [
          "صحيح دائمًا",
          "عبث: الرصيد جمعي جزئيًا لا يجمع عبر الزمن",
          "صحيح في الشتاء فقط",
          "يحتاج ضربًا في السعر، لأن التكلفة تبدو أقل اليوم",
        ],
        optionsEn: [
          "Always correct",
          "Nonsense: balance is semi-additive, never summed over time",
          "Correct only in winter",
          "Needs multiplying by price, because cost looks lower today, which skips many steps for now",
        ],
        answer: 1,
        explanationAr: "الأخير أو المتوسط أو التغير هي أسئلة الرصيد.",
        explanationEn: "Latest, average, or change are balance questions.",
      },
    ],
  },
  {
    slug: "etl-vs-elt-loading-patterns",
    titleAr: "التحميل (ETL vs ELT): أنماط الاستخراج والتحويل والتحميل التزايدي",
    titleEn:
      "ETL vs ELT: Extraction, Transformation, and Incremental Loading Patterns",
    summaryAr:
      "كيف تصل البيانات من المصدر إلى النجمة كل ليلة بلا إعادة بناء العالم؟ الفرق بين ETL وELT، والتحميل الكامل مقابل التزايدي (Incremental) بعلامة مائية (Watermark)، وقابلية إعادة التشغيل بأمان (Idempotency) حتى لا يضاعف فشل وإعادة محاولة أرقامك.",
    summaryEn:
      "How does data reach the star nightly without rebuilding the world? ETL versus ELT, full versus incremental loading with a watermark, and idempotency so failure and retry never double your numbers.",
    duration: "90 دقيقة",
    source: "https://docs.getdbt.com/docs/build/models",
    prerequisitesAr: [
      "الوحدة الأولى والثانية حتى الآن: طبقات ونجمة وSCD.",
      "فكرة مهمة مجدولة ليلية.",
    ],
    prerequisitesEn: [
      "Units 1 and 2 so far: layers, star, SCD.",
      "The idea of a nightly scheduled job.",
    ],
    objectivesAr: [
      "التمييز بين ETL وELT وموضع التحويل في كل ومتى يصلح.",
      "تنفيذ تحميل تزايدي بعلامة مائية أعلى معرف أو وقت تحديث.",
      "جعل التحميل قابلًا لإعادة التشغيل بلا مضاعفة بحذف وإدراج أو دمج.",
      "ترتيب تحميل الأبعاد قبل الحقائق وسبب ذلك.",
    ],
    objectivesEn: [
      "Distinguish ETL from ELT, where transformation happens, and when each fits.",
      "Implement incremental loading with a high-water mark on ID or update time.",
      "Make loading idempotent with delete-insert or merge, never doubling.",
      "Order dimension loading before facts and explain why.",
    ],
    explanationAr: [
      "ETL اختصار Extract, Transform, Load: استخراج من المصدر، تحويل وتنظيف خارج المستودع في أداة وسيطة، ثم تحميل النظيف. ELT يعكس الترتيب: استخراج وتحميل الخام إلى منطقة التجهيز أولًا، ثم التحويل داخل المستودع نفسه بـSQL، وهو نمط dbt الحديث لأن محركات مثل Snowflake وBigQuery وDuckDB قوية حسابيًا ورخيصة التوسع، ولأن الخام المحفوظ يتيح إعادة التحويل عند تغير القواعد. ETL ما زال يصلح حين يجب تنقية بيانات حساسة قبل دخول المستودع أو تحويلات معقدة خارج SQL. السؤال المهني ليس أيهما أحدث، بل أين يصح التحويل لبياناتك وحوكمتك.",
      "التحميل الكامل (Full Load) يعيد نسخ الجدول كله كل مرة: بسيط وصحيح للجداول الصغيرة والأبعاد المرجعية، ومستحيل اقتصاديًا لحقائق بمئات الملايين. التحميل التزايدي (Incremental Load) يجلب الجديد فقط منذ آخر نجاح، بعلامة مائية عليا (High-Water Mark): أعلى معرف أو أحدث وقت تحديث تم تحميله، فيطلب ما بعده. شرطه مصدر يعطي معرفًا متزايدًا أو وقت تحديث موثوقًا، وخطرته تحديثات قديمة الصفوف بلا وقت تحديث فتفلت من الشبكة، وهنا يأتي دور CDC في الدرس التالي.",
      "قابلية إعادة التشغيل بأمان (Idempotency) تعني أن تشغيل التحميل مرتين يعطي نتيجة مرة واحدة. تفشل مهمة ليلية في المنتصف وتعيدها صباحًا: بلا idempotency تتضاعف مبيعات الليلة في التقارير. أنماط تحقيقها: حذف نافذة الفترة ثم إدراجها من جديد، أو دمج MERGE بمفتاح العمل يحدث الموجود ويدرج الجديد، أو كتابة قسم فترة كامل واستبداله. وترتيب التحميل ثابت: أبعاد أولًا حتى توجد المفاتيح، ثم حقائق تبحث عنها، ثم فحوص جودة ومطابقة قبل نشر اللوحات.",
    ],
    explanationEn: [
      "ETL is Extract, Transform, Load: extract from source, transform and clean outside the warehouse in an intermediate tool, then load the clean result. ELT reverses the order: extract and load raw into staging first, then transform inside the warehouse itself with SQL — the modern dbt pattern, because engines like Snowflake, BigQuery, and DuckDB are computationally strong and cheap to scale, and preserved raw allows re-transformation when rules change. ETL still fits when sensitive data must be cleansed before entering the warehouse or transformations are complex outside SQL. The professional question is not which is newer, but where transformation belongs for your data and governance.",
      "Full load recopies the whole table every time: simple and correct for small tables and reference dimensions, economically impossible for facts of hundreds of millions. Incremental load fetches only the new since last success, via a high-water mark: the highest ID or latest update time already loaded, requesting what follows. It requires a source giving increasing IDs or trustworthy update times; its danger is old-row updates with no update timestamp slipping the net — where CDC enters next lesson.",
      "Idempotency means running the load twice gives the result of once. A nightly job fails midway and you rerun it in the morning: without idempotency, tonight's sales double in reports. Patterns achieving it: delete the period window then reinsert it, MERGE on business key updating existing and inserting new, or writing a whole period partition and replacing it. Load order is fixed: dimensions first so keys exist, then facts looking them up, then quality checks and reconciliation before dashboards publish.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: تحميل تزايدي بعلامة مائية",
          en: "Easy example: incremental load with a watermark",
        },
        paragraphs: {
          ar: [
            "(1) مصدر مبيعات بمعرفات متزايدة، وحملنا حتى المعرف 2. (2) التحميل التالي يطلب ما فوق العلامة المائية فقط فيجلب 3 و4. (3) نحدث العلامة إلى 4. لاحظ أننا لم نمس الصفوف القديمة؛ كلفة الليلة بحجم جديدها لا بحجم تاريخها كله.",
            "إن وصل صف بمعرف قديم متأخر، العلامة بالمعرف تفوته؛ لذلك علامة وقت التحديث أو نافذة إعادة نظر قصيرة أأمن عمليًا.",
          ],
          en: [
            "(1) A sales source with increasing IDs; we loaded up to ID 2. (2) The next load requests only above the watermark, fetching 3 and 4. (3) We advance the watermark to 4. Notice old rows were untouched; tonight's cost is sized by its new data, not its whole history.",
            "If a late row arrives with an old ID, an ID watermark misses it; an update-time watermark or a short lookback window is safer in practice.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- تحميل تزايدي: جديد ما بعد العلامة المائية فقط\nCREATE TABLE src_sales (sale_id INTEGER PRIMARY KEY, amount REAL);\nINSERT INTO src_sales VALUES (1,80),(2,30),(3,50),(4,700);\nCREATE TABLE fact_sales (sale_id INTEGER PRIMARY KEY, amount REAL);\nINSERT INTO fact_sales SELECT * FROM src_sales WHERE sale_id <= 2;  -- تحميل أمس\nCREATE TABLE load_state (table_name TEXT, watermark INTEGER);\nINSERT INTO load_state VALUES ('fact_sales', 2);\n-- تحميل الليلة: ما بعد العلامة فقط\nINSERT INTO fact_sales SELECT * FROM src_sales\nWHERE sale_id > (SELECT watermark FROM load_state WHERE table_name='fact_sales');\nUPDATE load_state SET watermark = (SELECT MAX(sale_id) FROM fact_sales)\nWHERE table_name='fact_sales';\nSELECT COUNT(*) AS fact_rows, SUM(amount) AS total FROM fact_sales;",
          explanation: {
            ar: "أربع حقائق بمجموع 860؛ تحميل الليلة جلب صفين جديدين فقط والعلامة تقدمت إلى 4.",
            en: "Four facts totaling 860; tonight's load fetched only two new rows and the watermark advanced to 4.",
          },
          expectedOutput: "4 | 860",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العلامة المائية تتقدم بعد النجاح فقط",
            en: "Tip: advance the watermark only after success",
          },
          body: {
            ar: "تقديم العلامة قبل اكتمال التحميل يعني فشلًا يفقد بيانات للأبد؛ حدثها آخر خطوة داخل نفس المعاملة.",
            en: "Advancing the watermark before load completion means a failure loses data forever; update it last, inside the same transaction.",
          },
        },
      },
      {
        title: {
          ar: "إعادة تشغيل آمنة: حذف نافذة وإدراجها",
          en: "Safe rerun: delete the window and reinsert",
        },
        paragraphs: {
          ar: [
            "تحميل يوم 2026-01-02 فشل جزئيًا وأعيد تشغيله. النمط الآمن: احذف حقائق ذلك اليوم من الهدف ثم أدرجها من المصدر من جديد، فيعطي التشغيل الثاني نتيجة الأول تمامًا. بلا حذف، الإدراج الثاني يضاعف اليوم. المفتاح الأساسي على معرف البيع حماية إضافية ترفض التكرار صراحة بدل قبوله بصمت.",
            "في dbt يسمى هذا نموذجًا تزايديًا باستراتيجية حذف وإدراج أو دمج، تعلن فيه المفتاح الفريد ونافذة الفترة.",
          ],
          en: [
            "Loading 2026-01-02 failed partially and was rerun. The safe pattern: delete that day's facts from the target, then reinsert from source, so the second run gives exactly the first result. Without deletion, the second insert doubles the day. A primary key on sale ID is extra protection rejecting duplicates explicitly instead of silently accepting them.",
            "In dbt this is an incremental model with delete-insert or merge strategy, declaring the unique key and period window.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إعادة تشغيل آمنة ليوم واحد: حذف النافذة ثم إدراجها\nCREATE TABLE src_sales (sale_id INTEGER PRIMARY KEY, sale_day TEXT, amount REAL);\nINSERT INTO src_sales VALUES (1,'2026-01-01',80),(2,'2026-01-02',50),(3,'2026-01-02',70);\nCREATE TABLE fact_sales (sale_id INTEGER PRIMARY KEY, sale_day TEXT, amount REAL);\nINSERT INTO fact_sales SELECT * FROM src_sales;  -- تشغيل أول كامل\n-- إعادة تشغيل يوم 2026-01-02 بأمان\nDELETE FROM fact_sales WHERE sale_day='2026-01-02';\nINSERT INTO fact_sales SELECT * FROM src_sales WHERE sale_day='2026-01-02';\nSELECT sale_day, COUNT(*) AS rows_count, SUM(amount) AS total\nFROM fact_sales GROUP BY sale_day ORDER BY sale_day;",
          explanation: {
            ar: "يوم 2 يناير صفان بمجموع 120 لا أربعة بمجموع 240؛ إعادة التشغيل لم تضاعف شيئًا.",
            en: "2 January has two rows totaling 120, not four totaling 240; the rerun doubled nothing.",
          },
          expectedOutput: "2026-01-01 | 1 | 80\n2026-01-02 | 2 | 120",
        },
        table: {
          title: {
            ar: "قرار: نمط التحميل لكل جدول",
            en: "Decision: load pattern per table",
          },
          headers: {
            ar: ["الجدول", "النمط", "لماذا"],
            en: ["Table", "Pattern", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بُعد مرجعي صغير",
                "كامل كل ليلة",
                "بساطة وصحة بلا تعقيد تزايدي",
              ],
              cellsEn: [
                "Small reference dimension",
                "Full nightly",
                "Simplicity and correctness, no incremental complexity",
              ],
            },
            {
              cellsAr: [
                "حقائق مبيعات ضخمة متزايدة",
                "تزايدي بعلامة مائية",
                "كلفة بحجم الجديد لا التاريخ",
              ],
              cellsEn: [
                "Huge growing sales facts",
                "Incremental with watermark",
                "Cost sized by new data, not history",
              ],
            },
            {
              cellsAr: [
                "مصدر يحدث صفوفًا قديمة بلا وقت تحديث",
                "CDC أو إعادة نظر واسعة",
                "العلامة وحدها تفوت التحديثات",
              ],
              cellsEn: [
                "Source updating old rows, no update time",
                "CDC or wide lookback",
                "Watermark alone misses updates",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة قبل دخول المستودع",
                "ETL بتنقية خارجية",
                "حوكمة تمنع الخام الحساس داخليًا",
              ],
              cellsEn: [
                "Sensitive data before warehouse entry",
                "ETL with external cleansing",
                "Governance bars sensitive raw inside",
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
          ar: "خطأ: تحميل كامل لحقائق ضخمة كل ليلة",
          en: "Mistake: full-loading huge facts nightly",
        },
        body: {
          ar: "كلفة وزمن ينموان مع التاريخ حتى تفشل النافذة الليلية؛ التزايدي بحجم الجديد.",
          en: "Cost and time grow with history until the nightly window fails; incremental is sized by new data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل تضاعف البيانات",
          en: "Mistake: reruns that double data",
        },
        body: {
          ar: "فشل جزئي ثم إعادة بلا idempotency ينفخ التقارير؛ احذف النافذة أو ادمج بالمفتاح.",
          en: "Partial failure then rerun without idempotency inflates reports; delete the window or merge by key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حقائق قبل أبعادها",
          en: "Mistake: facts before their dimensions",
        },
        body: {
          ar: "بحث المفاتيح يفشل أو يرتبط بالمجهول جماعيًا؛ الأبعاد أولًا دائمًا.",
          en: "Key lookup fails or mass-joins Unknown; dimensions always first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: علامة وقت تحديث",
          en: "Exercise: update-time watermark",
        },
        prompt: {
          ar: "مصدر عملاء بعمود updated_at. اكتب تحميلًا تزايديًا يجلب ما حدث بعد علامة محفوظة، مع نافذة إعادة نظر يوم واحد، واشرح فائدة إعادة النظر.",
          en: "A customer source with updated_at column. Write an incremental load fetching changes after a saved watermark, with a one-day lookback window, and explain lookback's benefit.",
        },
        requirements: {
          ar: [
            "علامة محفوظة في جدول حالة.",
            "دمج أو حذف وإدراج يمنع التكرار مع إعادة النظر.",
          ],
          en: [
            "Watermark saved in a state table.",
            "Merge or delete-insert preventing duplicates despite lookback.",
          ],
        },
        hint: {
          ar: "إعادة النظر تلتقط المتأخر، وidempotency تمنع مضاعفته.",
          en: "Lookback catches the late; idempotency prevents doubling it.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE src_customer (natural_key INTEGER PRIMARY KEY, city TEXT, updated_at TEXT);\nINSERT INTO src_customer VALUES (7,'Cairo','2026-01-01'),(8,'Giza','2026-01-03');\nCREATE TABLE stg_customer_change AS\nSELECT * FROM src_customer WHERE updated_at >= date('2026-01-02','-1 day');\nSELECT * FROM stg_customer_change ORDER BY natural_key;",
          explanation: {
            ar: "إعادة نظر يوم تلتقط تحديثات وصلت متأخرة حول حد العلامة، والدمج بالمفتاح يمنع تكرارها.",
            en: "One-day lookback catches updates arriving late around the watermark boundary; key merge prevents their duplication.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رتب خط تحميل ليلي",
          en: "Exercise: order a nightly load pipeline",
        },
        prompt: {
          ar: "رتب وبرر: فحوص جودة، تحميل حقائق، استخراج خام، تحميل أبعاد SCD2، نشر لوحات، مطابقة مجاميع. ماذا يحدث إن قدمت النشر على الفحوص؟",
          en: "Order and justify: quality checks, fact loading, raw extraction, SCD2 dimension loading, dashboard publishing, total reconciliation. What happens if publishing precedes checks?",
        },
        requirements: {
          ar: [
            "ترتيب كامل مبرر خطوة خطوة.",
            "أثر تقديم النشر على ثقة الأرقام.",
          ],
          en: [
            "Complete order justified step by step.",
            "Effect of publishing early on number trust.",
          ],
        },
        hint: {
          ar: "خام ثم أبعاد ثم حقائق ثم فحص ثم نشر.",
          en: "Raw, then dimensions, then facts, then checks, then publish.",
        },
        solution: {
          language: "sql",
          code: "-- 1 استخراج خام للتجهيز 2 أبعاد SCD2 3 حقائق ببحث مفاتيح\n-- 4 فحوص جودة ومطابقة 5 نشر لوحات بعد نجاح الفحوص فقط\nSELECT 'extract, dimensions, facts, checks, publish' AS pipeline;",
          explanation: {
            ar: "نشر قبل فحص يعني لوحات بأرقام قد تسحب بعد ساعة؛ الثقة تخسر أسرع مما تبنى.",
            en: "Publishing before checks means dashboards with numbers retracted an hour later; trust is lost faster than built.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ETL يحول خارجًا وELT يحول داخل المستودع بـSQL كنمط dbt.",
      "الكامل للصغير والتزايدي بعلامة مائية للضخم المتزايد.",
      "العلامة تتقدم بعد نجاح التحميل فقط.",
      "idempotency: إعادة التشغيل نتيجة مرة واحدة لا مضاعفة.",
      "أبعاد ثم حقائق ثم فحوص ثم نشر، بهذا الترتيب.",
    ],
    takeawaysEn: [
      "ETL transforms outside; ELT transforms inside with SQL, the dbt pattern.",
      "Full for small, incremental with watermark for huge and growing.",
      "The watermark advances only after load success.",
      "Idempotency: rerunning gives once's result, never doubling.",
      "Dimensions, facts, checks, publish — in that order.",
    ],
    glossary: [
      {
        term: "ETL",
        definition: {
          ar: "استخراج وتحويل خارج المستودع ثم تحميل النظيف.",
          en: "Extract, transform outside the warehouse, load clean.",
        },
      },
      {
        term: "ELT",
        definition: {
          ar: "تحميل الخام أولًا ثم التحويل داخل المستودع بـSQL.",
          en: "Load raw first, then transform inside the warehouse with SQL.",
        },
      },
      {
        term: "التحميل التزايدي (Incremental Load)",
        definition: {
          ar: "جلب الجديد فقط منذ آخر نجاح بعلامة مائية.",
          en: "Fetching only the new since last success via a watermark.",
        },
      },
      {
        term: "العلامة المائية العليا (High-Water Mark)",
        definition: {
          ar: "أعلى معرف أو أحدث وقت تم تحميله بنجاح.",
          en: "The highest ID or latest time successfully loaded.",
        },
      },
      {
        term: "قابلية إعادة التشغيل (Idempotency)",
        definition: {
          ar: "تشغيل التحميل مرتين يعطي نتيجة مرة واحدة.",
          en: "Running the load twice gives the result of once.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- تحميل تزايدي: جديد ما بعد العلامة المائية فقط\nCREATE TABLE src_sales (sale_id INTEGER PRIMARY KEY, amount REAL);\nINSERT INTO src_sales VALUES (1,80),(2,30),(3,50),(4,700);\nCREATE TABLE fact_sales (sale_id INTEGER PRIMARY KEY, amount REAL);\nINSERT INTO fact_sales SELECT * FROM src_sales WHERE sale_id <= 2;  -- تحميل أمس\nCREATE TABLE load_state (table_name TEXT, watermark INTEGER);\nINSERT INTO load_state VALUES ('fact_sales', 2);\n-- تحميل الليلة: ما بعد العلامة فقط\nINSERT INTO fact_sales SELECT * FROM src_sales\nWHERE sale_id > (SELECT watermark FROM load_state WHERE table_name='fact_sales');\nUPDATE load_state SET watermark = (SELECT MAX(sale_id) FROM fact_sales)\nWHERE table_name='fact_sales';\nSELECT COUNT(*) AS fact_rows, SUM(amount) AS total FROM fact_sales;",
    quiz: [
      {
        questionAr: "حقائق بمئتي مليون صف تنمو يوميًا. نمط التحميل؟",
        questionEn:
          "Facts of two hundred million rows growing daily. Load pattern?",
        optionsAr: [
          "كامل كل ليلة",
          "يدوي عند الطلب",
          "حذف التاريخ شهريًا، دون اعتبار لتاريخ البيانات",
          "تزايدي بعلامة مائية",
        ],
        optionsEn: [
          "Full every night",
          "Manual on request",
          "Deleting history monthly, without considering data history",
          "Incremental with watermark",
        ],
        answer: 3,
        explanationAr: "الكلفة بحجم الجديد لا بحجم التاريخ كله.",
        explanationEn: "Cost sized by new data, not all history.",
      },
      {
        questionAr: "فشلت مهمة ليلية جزئيًا وأعدت تشغيلها فتضاعف اليوم. الغائب؟",
        questionEn:
          "Nightly job failed partially, rerun doubled the day. What was missing?",
        optionsAr: [
          "خادم أسرع",
          "لوحات أكثر",
          "idempotency بحذف نافذة أو دمج بالمفتاح",
          "أعمدة إضافية، كما تقترح بعض الأدوات افتراضيًا",
        ],
        optionsEn: [
          "A faster server, as some tools suggest by default",
          "More dashboards",
          "Idempotency via window delete or key merge",
          "Extra columns",
        ],
        answer: 2,
        explanationAr: "إعادة التشغيل الآمنة تصميم لا أمنية.",
        explanationEn: "Safe rerun is design, not hope.",
      },
      {
        questionAr: "متى يفضل ETL على ELT؟",
        questionEn: "When is ETL preferred over ELT?",
        optionsAr: [
          "دائمًا لأنه أقدم",
          "تنقية حساسة يجب أن تسبق دخول المستودع",
          "حين تكون البيانات صغيرة فقط",
          "حين نحب الأدوات الوسيطة",
        ],
        optionsEn: [
          "Always, because it is older",
          "Sensitive cleansing must precede warehouse entry",
          "Only when data is small",
          "When we like intermediate tools",
        ],
        answer: 1,
        explanationAr: "الحوكمة قد تفرض التحويل قبل التحميل.",
        explanationEn: "Governance may force transformation before loading.",
      },
      {
        questionAr: "ترتيب التحميل الصحيح؟",
        questionEn: "Correct load order?",
        optionsAr: [
          "أبعاد ثم حقائق ثم فحوص ثم نشر",
          "حقائق ثم أبعاد ثم نشر ثم فحوص",
          "نشر ثم كل شيء",
          "فحوص قبل استخراج الخام",
        ],
        optionsEn: [
          "Dimensions, facts, checks, publish",
          "Facts, dimensions, publish, checks",
          "Publish, then everything",
          "Checks before raw extraction",
        ],
        answer: 0,
        explanationAr: "المفاتيح توجد قبل بحثها، والفحص قبل النشر.",
        explanationEn: "Keys exist before lookup; checks precede publishing.",
      },
    ],
  },
];
