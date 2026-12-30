import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "staging-intermediate-marts-modeling",
    titleAr:
      "نمذجة البيانات في dbt: تنظيف ووسيط وأسواق (Staging, Intermediate & Marts)",
    titleEn: "Data Modelling in dbt: Staging, Intermediate, and Marts",
    summaryAr:
      "كيف تنظم عشرات النماذج دون فوضى؟ تتعلم طبقات التنظيف (Staging) والوسيط (Intermediate) والأسواق (Marts)، وحبة الجدول (Grain)، وجداول الحقائق والأبعاد (Facts & Dimensions)، وتبني سوق مبيعات لمتجر نور من خام إلى مقياس موثوق.",
    summaryEn:
      "How do you organize dozens of models without chaos? You learn staging, intermediate, and marts layers, table grain, facts and dimensions, and build a Noor sales mart from raw to trusted metric.",
    duration: "80 دقيقة",
    source:
      "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview",
    prerequisitesAr: [
      "دروس dbt من الصفر والاختبارات والتوثيق.",
      "سؤال الحبة من درس SQL التحليلي.",
    ],
    prerequisitesEn: [
      "dbt from zero and tests/docs lessons.",
      "The grain question from analytical SQL.",
    ],
    objectivesAr: [
      "توزيع نموذج على طبقة صحيحة بقاعدة قرار واضحة.",
      "تحديد حبة كل جدول وكتابتها في توثيقه.",
      "التمييز بين جدول حقائق وبعد وتصميمهما لمتجر نور.",
      "بناء سوق مبيعات: حقائق طلبات وأبعاد عملاء ومنتجات.",
      "تجنب إعادة منطق مكررة بنماذج وسيطة مشتركة.",
    ],
    objectivesEn: [
      "Assign a model to the correct layer by a clear decision rule.",
      "Determine each table's grain and write it in its documentation.",
      "Distinguish fact and dimension tables and design them for Noor.",
      "Build a sales mart: order facts, customer/product dimensions.",
      "Avoid duplicated logic via shared intermediate models.",
    ],
    explanationAr: [
      "تنظيم نماذج dbt ثلاث طبقات بقواعد صارمة بسيطة. التنظيف (Staging) نموذج لكل جدول مصدر: إعادة تسمية وتحويل أنواع وإزالة تكرار خفيفة، بلا منطق أعمال وبلا ربط بين مصادر — هدفه عزل الخام. الوسيط (Intermediate) منطق مشترك يعاد استخدامه: ربط طلبات بعملاء، حساب قيمة عميل، تجميعات وسيطة تخدم أسواقًا عدة، بلا عرض مباشر للمستخدمين. الأسواق (Marts) جداول أعمال نهائية يقرأها BI: حقائق (Facts) بأحداث قابلة للقياس كطلب وبيع، وأبعاد (Dimensions) بسياق وصفي كعميل ومنتج ومدينة. قاعدة القرار: يلمس مصدرًا واحدًا؟ تنظيف. منطق مشترك خفي؟ وسيط. يقرأه مستخدم أعمال؟ سوق. طبقة خاطئة اليوم فوضى صيانة غدًا.",
      "الحبة (Grain) أهم جملة في توثيق أي جدول: ماذا يمثل الصف الواحد بدقة؟ صف fct_orders طلب واحد، وصف revenue_daily يوم واحد، وصف customer_ltv عميل واحد. معظم أخطاء المجاميع حبة مفهومة خطأ: ربط حقائق بحبة طلب بجدول بحبة بند طلب يضاعف الإيراد، وتجميع جدول يومي كأنه طلبي يفسد المتوسطات. اكتب الحبة في وصف النموذج واختبر مفتاحها فريدًا غير فارغ؛ جدول بلا حبة معلنة قنبلة صامتة في يد كل محلل جديد.",
      "الحقائق والأبعاد نمط نمذجة أبعاد (Dimensional Modelling) عريق ما زال يحكم أسواق BI: حقيقة تحمل مقاييس رقمية ومفاتيح أبعاد وتاريخًا، وبعد يحمل صفات تصفية وتجميع. سوق مبيعات نور: fct_orders بحبة طلب ومقياس مبلغ ومفاتيح عميل ومنتج وتاريخ، وdim_customers بمدينة وقناة اكتساب، وdim_products بفئة وسعر قائمة. لوحة تسأل إيرادًا بمدينة وفئة وشهر فتربط حقيقة ببعدين وتجمع — نمط يفهمه كل أداة BI ومحلل. لا تبالغ في التطبيع داخل السوق؛ السوق مصمم لأسئلة سريعة واضحة لا لنقاء نظري، بينما الخام والتنظيف يحفظان الأصل والتفصيل.",
    ],
    explanationEn: [
      "dbt model organization has three layers with simple strict rules. Staging: one model per source table — renaming, type casting, light deduplication, no business logic, no cross-source joins — its purpose isolating raw. Intermediate: shared reusable logic — joining orders to customers, computing customer value, intermediate aggregations serving several marts — never shown directly to users. Marts: final business tables BI reads — facts with measurable events like order and sale, dimensions with descriptive context like customer, product, city. Decision rule: touches one source? Staging. Hidden shared logic? Intermediate. Read by business users? Mart. Wrong layer today is maintenance chaos tomorrow.",
      "Grain is the most important sentence in any table's documentation: exactly what does one row represent? An fct_orders row is one order, revenue_daily one day, customer_ltv one customer. Most sum errors are misunderstood grain: joining order-grain facts to an order-line-grain table multiplies revenue, aggregating a daily table as if order-level corrupts averages. Write grain in the model description and test its key unique and not-null; a table with no declared grain is a silent bomb in every new analyst's hands.",
      "Facts and dimensions are the venerable dimensional-modelling pattern still governing BI marts: a fact carries numeric measures, dimension keys, and date; a dimension carries filter/group attributes. Noor's sales mart: fct_orders at order grain with amount measure and customer/product/date keys, dim_customers with city and acquisition channel, dim_products with category and list price. A dashboard asking revenue by city, category, and month joins fact to two dimensions and aggregates — a pattern every BI tool and analyst understands. Do not over-normalize inside the mart; marts are designed for fast clear questions, not theoretical purity, while raw and staging preserve origin and detail.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — سوق مبيعات صغير من ثلاث طبقات",
          en: "From zero: an easy example first — a miniature sales mart in three layers",
        },
        paragraphs: {
          ar: [
            "مثال سهل بمسار واحد كامل: raw_orders مصدرًا، stg_orders تنظيفًا بلا منطق أعمال، int_customer_orders وسيطًا يجمع لكل عميل، ثم fct_orders وcustomer_ltv سوقين يقرأهما BI. لاحظ أن منطق المكتمل فقط يعيش في الحقائق لا التنظيف، لأن التنظيف يجب أن يبقى صورة أمينة للمصدر لكل استخدام مستقبلي لا لرأي إيراد واحد.",
            "أسماء النماذج تعلن طبقتها: stg_ وint_ وfct_/dim_. محلل يرى الاسم فيعرف هل يقرأه في لوحة أم يبني فوقه أم يتركه داخليًا. اتفاقية تسمية صارمة رخيصة اليوم تمنع أسئلة ملكية واستخدام لا تنتهي غدًا.",
          ],
          en: [
            "Easy example with one complete path: raw_orders as source, stg_orders staging with no business logic, int_customer_orders intermediate aggregating per customer, then fct_orders and customer_ltv as marts BI reads. Note completed-only logic lives in facts, not staging, because staging must stay a faithful source picture for every future use, not one revenue opinion.",
            "Model names declare their layer: stg_, int_, fct_/dim_. An analyst sees the name and knows whether to read it in a dashboard, build on it, or leave it internal. A strict naming convention, cheap today, prevents endless ownership and usage questions tomorrow.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- fct_orders: حبة الصف طلب مكتمل واحد (dbt)\nselect\n    order_id,\n    customer_id,\n    ordered_at,\n    amount as revenue_amount\nfrom {{ ref('stg_orders') }}\nwhere status = 'completed'",
          explanation: {
            ar: "حقيقة بحبة طلب مكتمل: ثلاثة صفوف لمتجر نور بمبالغ 120 و80 و200. منطق المكتمل هنا موثق ومختبَر، والتنظيف قبله بقي أمينًا للمصدر بكل حالاته.",
            en: "A fact at completed-order grain: three Noor rows of 120, 80, 200. Completed logic lives here documented and tested; staging before it stayed faithful to the source with all statuses.",
          },
          expectedOutput: "fct_orders: 3 rows, revenue sum 400",
        },
      },
      {
        title: {
          ar: "قرار الطبقة والحبة قبل الكتابة",
          en: "Layer and grain decisions before writing",
        },
        paragraphs: {
          ar: [
            "قبل كتابة أي نموذج أجب سؤالين: أي طبقة؟ وما حبة الصف؟ الجدول التالي يوزع أمثلة شائعة. نموذج يعيد تسمية أعمدة مصدر تنظيف، وربط طلبات بعملاء لحساب قيمة وسيط أو سوق حسب إعادة الاستخدام والعرض، وإيراد يومي للوحة سوق. إجابة مكتوبة في وصف النموذج تحسم نقاشات مراجعة كود كثيرة قبل بدئها.",
            "فخ إعادة المنطق: ثلاثة نماذج تحسب إيرادًا مكتملًا بثلاث صيغ متقاربة تختلف عند الاسترداد. نموذج وسيط أو حقيقة واحدة مشتركة تجعل تعريف الإيراد مكانًا واحدًا يراجع ويختبر. كل تكرار منطق دين ثقة مستقبلي بفائدة مركبة.",
          ],
          en: [
            "Before writing any model answer two questions: which layer? What is the row grain? The table distributes common examples. Renaming source columns is staging; joining orders to customers for value is intermediate or mart depending on reuse and exposure; daily revenue for a dashboard is a mart. A written answer in the model description settles many code-review debates before they start.",
            "The logic-duplication trap: three models compute completed revenue in three near-identical formulas differing on refunds. One shared intermediate or fact makes the revenue definition a single reviewed, tested place. Every logic duplication is future trust debt at compound interest.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي طبقة لهذا النموذج؟",
            en: "Decision table: Which layer for this model?",
          },
          headers: {
            ar: ["النموذج", "الطبقة", "المبرر"],
            en: ["Model", "Layer", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "إعادة تسمية أعمدة raw_orders",
                "تنظيف stg_",
                "مصدر واحد بلا منطق أعمال",
              ],
              cellsEn: [
                "Renaming raw_orders columns",
                "Staging stg_",
                "One source, no business logic",
              ],
            },
            {
              cellsAr: [
                "قيمة عميل تخدم سوقين",
                "وسيط int_",
                "منطق مشترك خفي يعاد استخدامه",
              ],
              cellsEn: [
                "Customer value serving two marts",
                "Intermediate int_",
                "Hidden shared reusable logic",
              ],
            },
            {
              cellsAr: [
                "إيراد يومي تقرأه لوحة إدارة",
                "سوق fct_/mart",
                "مستخدم أعمال يقرأه مباشرة",
              ],
              cellsEn: [
                "Daily revenue read by executive dashboard",
                "Mart",
                "Business users read it directly",
              ],
            },
            {
              cellsAr: [
                "صفات عميل ومدينته للتصفية",
                "بعد dim_",
                "سياق وصفي لا مقياس حدث",
              ],
              cellsEn: [
                "Customer attributes and city for filtering",
                "Dimension dim_",
                "Descriptive context, not event measure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سؤال سوق كامل: إيراد بمدينة",
          en: "A complete mart question: revenue by city",
        },
        paragraphs: {
          ar: [
            "الآن سؤال BI نموذجي فوق السوق: إيراد كل مدينة بربط fct_orders بـdim_customers وتجميع. الناتج دبي 200 والقاهرة 120 والرياض 80 بمجموع 400 المتطابق. بساطة الاستعلام ثمرة نمذجة سابقة جيدة؛ سوق مصمم جيدًا يجعل أسئلة الأعمال قصيرة واضحة، وسوق رديء يجعل كل لوحة مشروع هندسة عكسية.",
            "اختبر سوقك بأسئلة حقيقية قبل إعلانه جاهزًا: إيراد بمدينة وشهر وفئة، عملاء جدد مقابل عائدين، متوسط قيمة طلب بقناة. إن احتاج سؤال شائع ربطًا ملتويًا أو منطقًا جديدًا في أداة BI فالسوق ناقص؛ أضف النموذج في dbt مختبَرًا موثقًا لا حسابًا مخفيًا في لوحة واحدة.",
          ],
          en: [
            "Now a classic BI question over the mart: revenue by city joining fct_orders to dim_customers and aggregating. Output Dubai 200, Cairo 120, Riyadh 80, reconciling to 400. Query simplicity is the fruit of prior good modelling; a well-designed mart makes business questions short and clear, a poor mart makes every dashboard a reverse-engineering project.",
            "Test your mart with real questions before declaring it ready: revenue by city, month, category; new versus returning customers; AOV by channel. If a common question needs a convoluted join or new logic inside the BI tool, the mart is incomplete; add the model in dbt, tested and documented, not a hidden calculation in one dashboard.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إيراد بمدينة فوق السوق (محاكاة sqlite3)\nSELECT c.city, SUM(f.amount) AS revenue\nFROM (SELECT * FROM raw_orders WHERE status='completed'\n      AND order_id IN (1,2,4)) f\nJOIN raw_customers c ON c.customer_id = f.customer_id\nGROUP BY c.city ORDER BY revenue DESC;",
          explanation: {
            ar: "محاكاة مبسطة لناتج السوق: دبي 200، القاهرة 120، الرياض 80. في dbt الحقيقي يقرأ الاستعلام fct_orders وdim_customers بـref لا الخام.",
            en: "Simplified simulation of mart output: Dubai 200, Cairo 120, Riyadh 80. In real dbt the query reads fct_orders and dim_customers via ref, not raw.",
          },
          expectedOutput:
            "city   | revenue\nDubai  | 200.0\nCairo  | 120.0\nRiyadh | 80.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: اكتب الحبة في وصف كل نموذج",
            en: "Rule: write grain in every model description",
          },
          body: {
            ar: "«صف واحد = طلب مكتمل واحد» جملة تمنع فئات كاملة من أخطاء ربط وتجميع. نموذج بلا حبة معلنة لا يمر مراجعة كود.",
            en: "'One row = one completed order' prevents whole classes of join and aggregation errors. A model with no declared grain does not pass code review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق أعمال متناثر في BI",
          en: "Mistake: business logic scattered in BI",
        },
        body: {
          ar: "كل لوحة بتعريف إيرادها الخاص. المنطق في dbt مختبَر، وBI يعرض فقط.",
          en: "Each dashboard with its own revenue definition. Logic in dbt tested; BI only presents.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حبة غير معلنة أو مختلطة",
          en: "Mistake: undeclared or mixed grain",
        },
        body: {
          ar: "مجاميع تنفجر أو تتوسط خطأ بصمت. حبة مكتوبة ومفتاح مختبَر لكل جدول.",
          en: "Sums explode or average wrongly in silence. Written grain and tested key per table.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف يصفّي حالات أعمال",
          en: "Mistake: staging filtering business statuses",
        },
        body: {
          ar: "يفقد استخدامات مستقبلية تحتاج المسترد والمنتظر. التنظيف أمين للمصدر.",
          en: "Loses future uses needing refunded/pending. Staging stays faithful to source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وزع نماذج على طبقات",
          en: "Exercise: assign models to layers",
        },
        prompt: {
          ar: "وزع وبرر: stg_products، int_order_items_joined، dim_products، revenue_by_channel للوحة.",
          en: "Assign and justify: stg_products, int_order_items_joined, dim_products, revenue_by_channel for a dashboard.",
        },
        requirements: {
          ar: ["طبقة لكل نموذج بقاعدة قرار الدرس.", "حبة مكتوبة لكل نموذج."],
          en: [
            "A layer per model by the lesson decision rule.",
            "Written grain per model.",
          ],
        },
        hint: {
          ar: "مصدر واحد تنظيف، مشترك خفي وسيط، مستخدم سوق.",
          en: "One source staging, hidden shared intermediate, user-facing mart.",
        },
        solution: {
          language: "bash",
          code: "cat > layers.txt <<'EOF'\nstg_products          staging, grain: one product\nint_order_items_joined intermediate, grain: one order item\ndim_products          dimension, grain: one product\nrevenue_by_channel    mart, grain: one channel-day\nEOF\ncat layers.txt",
          explanation: {
            ar: "توزيع مبرر بحبة معلنة يمنع فوضى نموذجية عند نمو المشروع.",
            en: "Justified assignment with declared grain prevents modelling chaos as projects grow.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم سوق مبيعات صغيرًا",
          en: "Exercise: design a miniature sales mart",
        },
        prompt: {
          ar: "صمم fct_orders وdim_customers وdim_products: حبة ومفاتيح ومقاييس وصفات واختبارات مفتاح.",
          en: "Design fct_orders, dim_customers, dim_products: grain, keys, measures, attributes, key tests.",
        },
        requirements: {
          ar: [
            "حقيقة بمقياس ومفاتيح أبعاد.",
            "بعدان بصفات تصفية واختبارات فريد.",
          ],
          en: [
            "Fact with measure and dimension keys.",
            "Two dimensions with filter attributes and unique tests.",
          ],
        },
        hint: {
          ar: "الحقيقة حدث ومقياس، والبعد سياق وتصفية.",
          en: "Fact is event and measure; dimension is context and filter.",
        },
        solution: {
          language: "bash",
          code: "cat > mart-design.txt <<'EOF'\nfct_orders grain=completed order, measure=amount, keys=customer/product/date\ndim_customers grain=customer, attrs=city/channel, test unique customer_id\ndim_products grain=product, attrs=category/list_price, test unique product_id\nEOF\ncat mart-design.txt",
          explanation: {
            ar: "تصميم سوق على ورقة قبل كود يختصر مراجعات ويمنع حبة مختلطة.",
            en: "Mart design on paper before code shortens reviews and prevents mixed grain.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنظيف لمصدر واحد، وسيط لمنطق مشترك خفي، سوق لمستخدم الأعمال.",
      "الحبة جملة إلزامية في وصف كل جدول مع اختبار مفتاحها.",
      "حقائق أحداث ومقاييس، أبعاد سياق وتصفية وتجميع.",
      "تعريف مقياس واحد في نموذج مشترك لا نسخ في كل لوحة.",
      "سوق جيد يجعل أسئلة BI قصيرة؛ اختبره بأسئلة حقيقية.",
    ],
    takeawaysEn: [
      "Staging for one source, intermediate for hidden shared logic, mart for business users.",
      "Grain is a mandatory sentence in every table description with key tests.",
      "Facts are events/measures; dimensions are context/filter/grouping.",
      "One metric definition in a shared model, not copies per dashboard.",
      "A good mart makes BI questions short; test it with real questions.",
    ],
    glossary: [
      {
        term: "التنظيف (Staging)",
        definition: {
          ar: "طبقة عزل لكل مصدر بلا منطق أعمال.",
          en: "Isolation layer per source with no business logic.",
        },
      },
      {
        term: "الوسيط (Intermediate)",
        definition: {
          ar: "منطق مشترك خفي يعاد استخدامه بين الأسواق.",
          en: "Hidden shared logic reused across marts.",
        },
      },
      {
        term: "السوق (Mart)",
        definition: {
          ar: "جداول أعمال نهائية يقرأها BI مباشرة.",
          en: "Final business tables BI reads directly.",
        },
      },
      {
        term: "الحقيقة (Fact)",
        definition: {
          ar: "جدول أحداث بمقاييس رقمية ومفاتيح أبعاد.",
          en: "Event table with numeric measures and dimension keys.",
        },
      },
      {
        term: "البعد (Dimension)",
        definition: {
          ar: "جدول سياق وصفي للتصفية والتجميع.",
          en: "Descriptive context table for filtering and grouping.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- سوق نور: fct_orders حبة طلب مكتمل\nselect city, sum(revenue) from fct_orders join dim_customers using(customer_id) group by city",
    quiz: [
      {
        questionAr: "نموذج يعيد تسمية أعمدة مصدر واحد فقط. طبقته؟",
        questionEn: "A model only renames one source's columns. Its layer?",
        optionsAr: [
          "تنظيف Staging بلا منطق أعمال",
          "سوق نهائي يقرأه المديرون مباشرة في لوحاتهم اليومية دون أي وسيط",
          "وسيط معقد لأنه يلمس أعمدة كثيرة في جدول مصدر واحد كبير الحجم",
          "خارج المشروع تمامًا لأن إعادة التسمية لا تستحق نموذجًا موثقًا أبدًا",
        ],
        optionsEn: [
          "Staging with no business logic",
          "Final mart executives read directly in daily dashboards unaided",
          "Complex intermediate because it touches many columns in one big source",
          "Outside the project because renaming never deserves a documented model",
        ],
        answer: 0,
        explanationAr: "مصدر واحد بلا منطق أعمال تعريف التنظيف وعزله للمصدر.",
        explanationEn:
          "One source, no business logic defines staging and its source isolation.",
      },
      {
        questionAr: "ربطت حبة طلب بجدول حبة بند طلب فتضاعف الإيراد. السبب؟",
        questionEn:
          "You joined order-grain to order-line-grain and revenue multiplied. Cause?",
        optionsAr: [
          "المستودع ضاعف الأرقام تشجيعًا لأداء المتجر الممتاز هذا الأسبوع",
          "اختلاف حبة لم يُحسب في الربط والتجميع",
          "العملاء اشتروا كل طلب مرتين فعلًا دون أن يلاحظ فريق العمليات ذلك",
          "ألوان اللوحة جعلت الإيراد يبدو مضاعفًا بصريًا فقط لا رقميًا",
        ],
        optionsEn: [
          "The warehouse doubled numbers to encourage the store's great week",
          "Grain mismatch unaccounted in join and aggregation",
          "Customers truly bought each order twice unnoticed by operations",
          "Dashboard colours made revenue merely look doubled visually",
        ],
        answer: 1,
        explanationAr: "كل طلب تكرر بعدد بنوده فنفخ المجموع؛ الحبة تحكم الربط.",
        explanationEn:
          "Each order repeated per line item, inflating the sum; grain governs joins.",
      },
      {
        questionAr: "ثلاث لوحات بثلاثة تعريفات إيراد متقاربة. الإصلاح البنيوي؟",
        questionEn:
          "Three dashboards with three similar revenue definitions. Structural fix?",
        optionsAr: [
          "اجتماع أسبوعي طويل لتذكير الجميع بالتعريف الصحيح شفهيًا كل مرة",
          "تغيير أسماء اللوحات حتى لا يقارن أحد أرقامها ببعضها مستقبلًا",
          "تعريف واحد في نموذج dbt مشترك مختبَر",
          "حذف لوحتين وإبقاء الأجمل لونًا دون فحص تعريفها أو منطقها",
        ],
        optionsEn: [
          "A long weekly meeting reminding everyone verbally of the right definition",
          "Renaming dashboards so nobody compares their numbers again",
          "One definition in a shared tested dbt model",
          "Deleting two dashboards, keeping the prettiest without checking its logic",
        ],
        answer: 2,
        explanationAr:
          "منطق مكرر دين ثقة؛ مكان واحد يراجع ويختبر ويغذّي الجميع.",
        explanationEn:
          "Duplicated logic is trust debt; one place reviewed, tested, feeding all.",
      },
      {
        questionAr: "صفات مدينة وقناة اكتساب عميل للتصفية. نوع الجدول؟",
        questionEn:
          "Customer city and acquisition channel attributes for filtering. Table type?",
        optionsAr: [
          "حقيقة Fact لأن المدينة حدث يقع في زمن محدد كل يوم تقريبًا",
          "مصدر خام لأن الصفات تأتي من نظام التطبيق مباشرة دون تغيير",
          "اختبار مفرد لأن التصفية بالمدينة سؤال أعمال محدد بذاته دائمًا",
          "بعد Dimension سياقي",
        ],
        optionsEn: [
          "A fact because city is an event occurring at a specific daily time",
          "A raw source because attributes come unchanged from the app system",
          "A singular test because filtering by city is itself a business question",
          "A contextual dimension",
        ],
        answer: 3,
        explanationAr: "الأبعاد سياق تصفية وتجميع؛ الحقائق أحداث ومقاييس.",
        explanationEn:
          "Dimensions are filter/group context; facts are events and measures.",
      },
    ],
  },
  {
    slug: "dbt-snapshots-scd-type-2",
    titleAr: "لقطات dbt والأبعاد بطيئة التغير (Snapshots & SCD Type 2)",
    titleEn: "dbt Snapshots and Slowly Changing Dimensions (SCD Type 2)",
    summaryAr:
      "عميل انتقل من القاهرة إلى دبي: هل يعاد كتابة تاريخ مبيعاته؟ تتعلم الأبعاد بطيئة التغير من النوع الثاني (SCD Type 2)، ولقطات dbt (Snapshots) التي تحفظ تاريخ كل تغيير بفترات صلاحية، وتستعلم عن حالة عميل في أي تاريخ ماضٍ.",
    summaryEn:
      "A customer moved from Cairo to Dubai: should their sales history be rewritten? You learn slowly changing dimensions type 2 (SCD Type 2), dbt snapshots preserving every change with validity periods, and querying a customer's state at any past date.",
    duration: "75 دقيقة",
    source: "https://docs.getdbt.com/docs/build/snapshots",
    prerequisitesAr: [
      "دروس dbt والنمذجة طبقات وحقائق وأبعاد.",
      "فكرة أن بعد العميل يصف سياقًا يتغير عبر الزمن.",
    ],
    prerequisitesEn: [
      "dbt and modelling lessons: layers, facts, dimensions.",
      "Idea that a customer dimension describes context changing over time.",
    ],
    objectivesAr: [
      "التمييز بين SCD نوع 1 كتابة فوق ونوع 2 حفظ تاريخ.",
      "ضبط لقطة dbt بمفتاح واستراتيجية وقت أو فحص أعمدة.",
      "استعلام حالة بعد في تاريخ ماضٍ بفترات الصلاحية.",
      "ربط حقائق ببعد تاريخي دون مضاعفة صفوف.",
      "اختيار ما يستحق لقطة وما لا يستحق بمعايير قيمة وكلفة.",
    ],
    objectivesEn: [
      "Distinguish SCD type 1 overwrite from type 2 history preservation.",
      "Configure a dbt snapshot with key and timestamp/check strategy.",
      "Query dimension state at a past date via validity periods.",
      "Join facts to a historical dimension without multiplying rows.",
      "Choose what deserves snapshotting by value and cost criteria.",
    ],
    explanationAr: [
      "بعد العميل يتغير: مدينة، شريحة، مدير حساب. سؤال النمذجة: عندما ينتقل عميل من القاهرة إلى دبي، هل تظهر مبيعاته التاريخية في تقارير المدينة تحت دبي أم تبقى قاهرة وقت حدوثها؟ النوع الأول من الأبعاد بطيئة التغير (SCD Type 1) يكتب فوق القديم: بسيط، ويعيد كتابة التاريخ ضمنيًا — مقبول لتصحيح خطأ إملائي، كارثي لتحليل «مبيعات كل مدينة كما كانت». النوع الثاني (SCD Type 2) يحتفظ بصف لكل نسخة بفترة صلاحية: صالح من (Valid From) إلى صالح حتى (Valid To)، والنسخة الحالية نهايتها فارغة أو مستقبل بعيد. هكذا تجيب عن الحاضر والماضي معًا دون كذب على أيهما.",
      "لقطات dbt (Snapshots) تبني النوع الثاني آليًا: تعرّف مفتاحًا فريدًا واستراتيجية كشف تغيير — وقت تحديث (Timestamp) إن كان المصدر صادقًا فيه، أو فحص أعمدة (Check) بمقارنة قيم محددة — فيقارن dbt كل تشغيل بالمحفوظ: جديد يُدرج، متغير يُغلق صفه القديم بوقت نهاية ويُفتح صف جديد، ثابت يُترك. أعمدة dbt القياسية dbt_valid_from وdbt_valid_to وdbt_updated_at تحمل الفترة. شرط لا يقبل المساومة: اللقطة يجب أن تعمل بانتظام منذ اليوم الأول؛ تاريخ لم تلتقطه وقت حدوثه لا تستطيع اختراعه لاحقًا إن كان المصدر يكتب فوقه. اللقطة آلة زمن تعمل للأمام فقط.",
      "ربط الحقائق ببعد تاريخي يحتاج انضباط فترة: طلب بتاريخ معين يرتبط بنسخة العميل الصالحة في ذلك التاريخ، بشرط تاريخ الطلب بين بداية النسخة ونهايتها، لا بكل النسخ فيتضاعف. هذا ربط بفترة (Point-in-Time Join) أبطأ من ربط مفتاح بسيط لكنه الصحيح تاريخيًا. بديل شائع في أسواق كبيرة: مفتاح بديل (Surrogate Key) لكل نسخة بعد تحمل الحقيقة مفتاح نسختها وقت الحدث. اختر ما يستحق لقطة بمعيار: هل سيُسأل عن قيمته الماضية في قرار أو تدقيق؟ مدينة وشريحة وسعر غالبًا نعم؛ لون تفضيل واجهة غالبًا لا.",
    ],
    explanationEn: [
      "A customer dimension changes: city, segment, account manager. The modelling question: when a customer moves Cairo to Dubai, do historical sales appear under Dubai in city reports or stay Cairo as at the time? SCD type 1 overwrites: simple, implicitly rewriting history — acceptable for a spelling fix, disastrous for 'sales by city as it was' analysis. SCD type 2 keeps a row per version with a validity period: valid from, valid to, current version's end empty or far future. You answer present and past together without lying about either.",
      "dbt snapshots build type 2 automatically: define a unique key and change-detection strategy — timestamp if the source is honest about it, or check comparing specified columns — and each run dbt compares against stored: new inserted, changed closes its old row with an end time and opens a new row, unchanged left alone. Standard dbt_valid_from, dbt_valid_to, dbt_updated_at columns carry the period. A non-negotiable condition: snapshots must run regularly from day one; history not captured when it happened cannot be invented later if the source overwrites it. A snapshot is a forward-only time machine.",
      "Joining facts to a historical dimension needs period discipline: an order on a date links to the customer version valid on that date, with order date between version start and end — not to all versions multiplying it. This point-in-time join is slower than a simple key join but historically correct. A common large-mart alternative: a surrogate key per dimension version, with facts carrying their version's key from event time. Choose what deserves snapshotting by criterion: will its past value be asked in a decision or audit? City, segment, price usually yes; interface colour preference usually no.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — عميل ينتقل وتبقى نسختاه",
          en: "From zero: an easy example first — a customer moves, both versions remain",
        },
        paragraphs: {
          ar: [
            "مثال سهل: عميل 10 في القاهرة منذ يناير، انتقل إلى دبي في مارس. لقطة باستراتيجية فحص عمود المدينة تنتج صفين: قاهرة صالحة يناير إلى مارس، ودبي صالحة من مارس بلا نهاية. سؤال «مدينة العميل في فبراير؟» يجيب القاهرة، و«مدينته الآن؟» دبي، وكلاهما صحيح في زمنه.",
            "ضبط اللقطة مفاهيميًا: مفتاح customer_id، استراتيجية check على city وsegment، ومخطط وجهة للقطات. شغّلها بجدول منتظم — يوميًا غالبًا — لأن تغييرين بين تشغيلين قد يلخصان في نسخة واحدة تضيع الوسيطة؛ تردد اللقطة يحدد دقة تاريخك.",
          ],
          en: [
            "Easy example: customer 10 in Cairo since January, moved to Dubai in March. A snapshot checking the city column produces two rows: Cairo valid January to March, Dubai valid from March with no end. 'Customer's city in February?' answers Cairo; 'city now?' Dubai — both correct in their time.",
            "Snapshot configuration conceptually: key customer_id, check strategy on city and segment, a snapshots destination schema. Run it regularly — daily usually — because two changes between runs may collapse into one version losing the intermediate; snapshot frequency determines your history's resolution.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- لقطة عملاء: إعداد مفاهيمي dbt snapshot\n-- unique_key: customer_id\n-- strategy: check, check_cols: [city, segment]\n-- الناتج: صف لكل نسخة بفترتي dbt_valid_from/to\nselect customer_id, city, dbt_valid_from, dbt_valid_to\nfrom {{ ref('customers_snapshot') }}\nwhere customer_id = 10 order by dbt_valid_from",
          explanation: {
            ar: "صفان للعميل 10: قاهرة بفترة مغلقة ودبي بفترة مفتوحة. غياب تاريخ نهاية يعني النسخة الحالية باتفاقية dbt الشائعة.",
            en: "Two rows for customer 10: Cairo with closed period, Dubai open. Missing end date means the current version by common dbt convention.",
          },
          expectedOutput:
            "10 | Cairo | 2026-01-01 | 2026-03-01\n10 | Dubai | 2026-03-01 | (null = current)",
        },
      },
      {
        title: {
          ar: "ربط بفترة دون مضاعفة",
          en: "Point-in-time join without multiplication",
        },
        paragraphs: {
          ar: [
            "طلب للعميل 10 في فبراير بمبلغ 120 يجب أن يُنسب للقاهرة تاريخيًا ولو سكن دبي اليوم. ربط بفترة يشترط تاريخ الطلب داخل صلاحية النسخة فيختار صفًا واحدًا. ربط بالمفتاح فقط كان سيطابق النسختين ويضاعف الطلب في مجاميع المدينة — انفجار ربط تاريخي يمسكه اختبار تطابق مجموع المدن مع إيراد الحقائق.",
            "الجدول التالي قرار نوع البعد لكل صفة. لاحظ أن الجدول الواحد قد يمزج: تصحيح إملاء اسم نوع أول، ومدينة وشريحة نوع ثانٍ، في لقطة تفحص أعمدة مختارة فقط. النمذجة قرار لكل صفة بسؤال ماضيها لا قالب واحد للجدول كله.",
          ],
          en: [
            "A February order for customer 10 of 120 must attribute historically to Cairo even if they live in Dubai today. A point-in-time join requires order date inside version validity, choosing one row. Key-only joining would match both versions and duplicate the order in city sums — a historical join explosion caught by reconciling city sums to facts revenue.",
            "The table below decides dimension type per attribute. One table may mix: name spelling correction type 1, city and segment type 2, in a snapshot checking selected columns only. Modelling is a per-attribute decision by its past-question, not one template for the whole table.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: SCD نوع 1 أم نوع 2 لكل صفة؟",
            en: "Decision table: SCD type 1 or type 2 per attribute?",
          },
          headers: {
            ar: ["الصفة", "النوع", "المبرر"],
            en: ["Attribute", "Type", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "تصحيح إملاء اسم عميل",
                "نوع 1 كتابة فوق",
                "القديم خطأ لا تاريخ يستحق حفظًا",
              ],
              cellsEn: [
                "Customer name spelling fix",
                "Type 1 overwrite",
                "Old value was error, not history worth keeping",
              ],
            },
            {
              cellsAr: [
                "مدينة أو شريحة عميل",
                "نوع 2 لقطة",
                "تقارير الماضي بسياق وقتها",
              ],
              cellsEn: [
                "Customer city or segment",
                "Type 2 snapshot",
                "Past reports need at-the-time context",
              ],
            },
            {
              cellsAr: [
                "سعر منتج عبر الزمن",
                "نوع 2 لقطة",
                "تحليل هامش تاريخي وتدقيق تسعير",
              ],
              cellsEn: [
                "Product price over time",
                "Type 2 snapshot",
                "Historical margin analysis, pricing audit",
              ],
            },
            {
              cellsAr: ["تفضيل لون واجهة", "لا لقطة", "لا قرار يسأل عن ماضيه"],
              cellsEn: [
                "Interface colour preference",
                "No snapshot",
                "No decision asks about its past",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استعلام حالة في تاريخ ماضٍ",
          en: "Querying state at a past date",
        },
        paragraphs: {
          ar: [
            "استعلم عن مدينة العميل 10 في 2026-02-15 بشرط الفترة: بداية قبل التاريخ ونهاية بعده أو فارغة. الناتج القاهرة رغم أن حالته اليوم دبي. هذا الاستعلام الصغير هو ثمرة اللقطة كلها: إجابة ماضية صادقة لا إعادة كتابة تاريخ بأثر رجعي.",
            "وثّق اتفاقيات فترتك: نهاية فارغة تعني حاليًا، والحدود شاملة بداية حصرية نهاية غالبًا، حتى لا يطابق تاريخ حدي نسختين أو صفرًا. اختبر حالة حدية بتاريخ انتقال بالضبط في اختبار مفرد، فالأخطاء التاريخية تسكن الحدود.",
          ],
          en: [
            "Query customer 10's city on 2026-02-15 with the period condition: start before the date and end after it or empty. Output Cairo although today is Dubai. This small query is the snapshot's whole fruit: an honest past answer, not retroactive history rewriting.",
            "Document your period conventions: empty end means current, bounds usually start-inclusive end-exclusive, so a boundary date matches neither two versions nor zero. Test the exact move-date boundary in a singular test; historical errors live at boundaries.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مدينة عميل في تاريخ ماضٍ (محاكاة على لقطة خيالية)\nSELECT city FROM customers_snapshot\nWHERE customer_id = 10\n  AND dbt_valid_from <= DATE '2026-02-15'\n  AND (dbt_valid_to IS NULL OR dbt_valid_to > DATE '2026-02-15');",
          explanation: {
            ar: "الناتج Cairo لأن نسخة القاهرة صالحة في فبراير. شرط النهاية الفارغة يلتقط النسخة الحالية عند سؤال عن اليوم.",
            en: "Output Cairo because the Cairo version was valid in February. The empty-end condition captures the current version when asking about today.",
          },
          expectedOutput: "city\nCairo",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: اللقطة آلة زمن للأمام فقط",
            en: "Warning: snapshots are a forward-only time machine",
          },
          body: {
            ar: "ابدأ اللقطات مبكرًا ولو قبل الحاجة الظاهرة؛ تاريخ لم يُلتقط وقت حدوثه من مصدر يكتب فوقه ضاع نهائيًا.",
            en: "Start snapshots early, even before apparent need; history not captured as it happened from an overwriting source is lost forever.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط حقائق ببعد تاريخي بالمفتاح فقط",
          en: "Mistake: joining facts to historical dimension by key only",
        },
        body: {
          ar: "كل نسخة تطابق فتتضاعف الحقائق. شرط فترة أو مفتاح بديل نسخة إلزامي.",
          en: "Every version matches, multiplying facts. Period condition or version surrogate key is mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطة تبدأ بعد سنوات من التغييرات",
          en: "Mistake: starting snapshots years after changes",
        },
        body: {
          ar: "الماضي غير الملتقط ضاع من مصدر كاتب فوقه. ابدأ مبكرًا بتردد منتظم.",
          en: "Uncaptured past is lost from an overwriting source. Start early, run regularly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطة كل عمود بلا معيار",
          en: "Mistake: snapshotting every column without criteria",
        },
        body: {
          ar: "ضجيج نسخ بلا قيمة قرار. افحص ما سيُسأل عن ماضيه فقط.",
          en: "Version noise with no decision value. Check only what past-questions will ask.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم لقطة منتجات",
          en: "Exercise: design a product snapshot",
        },
        prompt: {
          ar: "صمم لقطة dim_products: مفتاح واستراتيجية وأعمدة فحص وتردد، وبرر كل اختيار بسؤال ماضٍ.",
          en: "Design a dim_products snapshot: key, strategy, check columns, frequency, justifying each by a past-question.",
        },
        requirements: {
          ar: [
            "أعمدة فحص مبررة بقرار أو تدقيق.",
            "تردد مرتبط بدقة تاريخ مطلوبة.",
          ],
          en: [
            "Check columns justified by decision or audit.",
            "Frequency tied to required history resolution.",
          ],
        },
        hint: {
          ar: "سعر وفئة يستحقان تاريخًا؛ وصف تسويقي غالبًا لا.",
          en: "Price and category deserve history; marketing description usually not.",
        },
        solution: {
          language: "yaml",
          code: "# لقطة منتجات (تمرين محلول)\nsnapshots:\n  - name: products_snapshot\n    config:\n      unique_key: product_id\n      strategy: check\n      check_cols: [list_price, category]\n# run daily: price history resolution = 1 day",
          explanation: {
            ar: "لقطة مركزة على ما يهم الماضي لا نسخ ضجيج كل تغيير.",
            en: "A snapshot focused on what the past matters for, not noise-copying every change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ربط بفترة واختبار تطابق",
          en: "Exercise: point-in-time join and reconciliation",
        },
        prompt: {
          ar: "اكتب ربط طلبات بلقطة عملاء بشرط فترة، واختبار تطابق مجموع مدن مع إيراد حقائق.",
          en: "Write orders-to-customer-snapshot join with period condition, plus city-sum vs facts-revenue reconciliation test.",
        },
        requirements: {
          ar: ["شرط فترة كامل بحدود موثقة.", "اختبار تطابق يمسك مضاعفة نسخ."],
          en: [
            "Complete period condition with documented bounds.",
            "Reconciliation test catching version multiplication.",
          ],
        },
        hint: {
          ar: "تاريخ الطلب داخل صلاحية النسخة، ونهاية فارغة للحالية.",
          en: "Order date inside version validity; empty end for current.",
        },
        solution: {
          language: "sql",
          code: "-- ربط بفترة: طلب لنسخة عميله وقت الطلب\nSELECT o.order_id, s.city, o.amount\nFROM fct_orders o\nJOIN customers_snapshot s\n  ON s.customer_id = o.customer_id\n AND o.ordered_at >= s.dbt_valid_from\n AND (s.dbt_valid_to IS NULL OR o.ordered_at < s.dbt_valid_to);",
          explanation: {
            ar: "كل طلب لنسخة واحدة تاريخية، ومجموع المدن يطابق الإيراد بلا مضاعفة.",
            en: "Each order to one historical version; city sums reconcile to revenue without multiplication.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نوع 1 يكتب فوق التاريخ، نوع 2 يحفظ نسخًا بفترات صلاحية.",
      "لقطات dbt تبني النوع الثاني بمفتاح واستراتيجية وقت أو فحص.",
      "اللقطة للأمام فقط؛ ابدأ مبكرًا وشغّل بانتظام.",
      "ربط الحقائق ببعد تاريخي بشرط فترة لا بالمفتاح وحده.",
      "القط ما سيُسأل عن ماضيه في قرار أو تدقيق فقط.",
    ],
    takeawaysEn: [
      "Type 1 overwrites history; type 2 preserves versions with validity periods.",
      "dbt snapshots build type 2 by key and timestamp/check strategy.",
      "Snapshots are forward-only; start early and run regularly.",
      "Join facts to historical dimensions by period, not key alone.",
      "Snapshot only what past-questions in decisions or audits will ask.",
    ],
    glossary: [
      {
        term: "البعد بطيء التغير (SCD)",
        definition: {
          ar: "بعد تتغير صفاته عبر الزمن ويحتاج سياسة تاريخ.",
          en: "A dimension whose attributes change over time needing a history policy.",
        },
      },
      {
        term: "اللقطة (Snapshot)",
        definition: {
          ar: "بناء dbt لنسخ بعد تاريخية بفترات صلاحية.",
          en: "dbt construction of historical dimension versions with validity periods.",
        },
      },
      {
        term: "فترة الصلاحية (Validity Period)",
        definition: {
          ar: "من صالح من إلى صالح حتى لكل نسخة بعد.",
          en: "Valid-from to valid-to span per dimension version.",
        },
      },
      {
        term: "الربط بفترة (Point-in-Time Join)",
        definition: {
          ar: "ربط حدث بنسخة البعد الصالحة وقت الحدث.",
          en: "Joining an event to the dimension version valid at event time.",
        },
      },
      {
        term: "المفتاح البديل (Surrogate Key)",
        definition: {
          ar: "معرّف مولّد لكل نسخة بعد تحمل الحقيقة مفتاح نسختها.",
          en: "Generated id per dimension version; facts carry their version's key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- مدينة عميل 10 في فبراير من اللقطة\nselect city from customers_snapshot where customer_id=10\nand dbt_valid_from <= date '2026-02-15'\nand (dbt_valid_to is null or dbt_valid_to > date '2026-02-15'); -- Cairo",
    quiz: [
      {
        questionAr:
          "عميل انتقل مدينة وتقرير مبيعات الماضي تغير بأثر رجعي. السبب؟",
        questionEn:
          "A customer moved city and past sales reports changed retroactively. Cause?",
        optionsAr: [
          "بعد نوع 1 كتب فوق المدينة القديمة",
          "المستودع يعيد حساب التاريخ عشوائيًا كل ليلة دون أي منطق نمذجة",
          "العملاء غيروا مدنهم فعلًا في الماضي بآلة زمن حقيقية غير معلنة",
          "ألوان تقرير المدينة جعلت الأرقام تبدو منتقلة بصريًا فقط لا رقميًا",
        ],
        optionsEn: [
          "Type 1 dimension overwrote the old city",
          "The warehouse randomly recomputes history nightly with no modelling logic",
          "Customers truly changed their past cities via an unannounced time machine",
          "City report colours merely made numbers look moved visually",
        ],
        answer: 0,
        explanationAr: "الكتابة فوق الصفة تعيد تفسير كل حقائق الماضي بالحاضر.",
        explanationEn:
          "Overwriting the attribute reinterprets all past facts by the present.",
      },
      {
        questionAr:
          "بدأت لقطات اليوم لمصدر يكتب فوق تاريخه منذ سنوات. ماذا تستطيع؟",
        questionEn:
          "You start snapshots today for a source overwriting its history for years. What can you do?",
        optionsAr: [
          "استرجاع كل النسخ الماضية تلقائيًا من اسم الجدول الحالي وحده بدقة",
          "حفظ المستقبل فقط؛ الماضي غير الملتقط ضاع",
          "إعادة بناء الماضي من ألوان اللوحات القديمة المحفوظة في البريد",
          "سؤال العملاء عن كل تغيير تاريخي واستكمال اللقطة يدويًا بلا فجوات",
        ],
        optionsEn: [
          "Automatically recover all past versions from the current table name alone",
          "Preserve the future only; uncaptured past is lost",
          "Rebuild the past from old dashboard colours saved in email",
          "Ask customers about every historical change and complete it gaplessly",
        ],
        answer: 1,
        explanationAr: "اللقطة آلة زمن للأمام؛ ما لم يُلتقط وقت حدوثه لا يُخترع.",
        explanationEn:
          "Snapshots are forward-only; what was not captured as it happened cannot be invented.",
      },
      {
        questionAr: "ربط طلبات بلقطة عملاء بالمفتاح فقط ضاعف الإيراد. الإصلاح؟",
        questionEn:
          "Joining orders to customer snapshot by key only doubled revenue. Fix?",
        optionsAr: [
          "حذف نسخ العملاء القديمة كلها والاكتفاء بالحالية في كل التقارير",
          "تقسيم الإيراد على اثنين يدويًا في اللوحة لتعويض المضاعفة الظاهرة",
          "شرط فترة: تاريخ الطلب داخل صلاحية النسخة",
          "إلغاء تقارير المدينة نهائيًا حتى لا يظهر الخطأ لأي مدير مستقبلًا",
        ],
        optionsEn: [
          "Delete all old customer versions, keeping current for every report",
          "Manually halve revenue in the dashboard to offset visible doubling",
          "Period condition: order date inside version validity",
          "Cancel city reports forever so the error never shows to managers",
        ],
        answer: 2,
        explanationAr:
          "كل نسخة طابقت الطلب؛ الفترة تختار النسخة الصحيحة الواحدة.",
        explanationEn:
          "Every version matched the order; the period selects the one correct version.",
      },
      {
        questionAr: "صفة تفضيل لون واجهة لا قرار يسأل عن ماضيها. لقطة؟",
        questionEn:
          "Interface colour preference, no decision asks its past. Snapshot?",
        optionsAr: [
          "نعم دائمًا لأن كل عمود في أي جدول يستحق تاريخًا كاملًا بلا استثناء",
          "نعم بشرط تشغيل اللقطة كل ثانية لالتقاط أدق تغيرات اللون الممكنة",
          "لا، لكن احذف العمود من المصدر حتى لا يغري أحدًا بتحليله مستقبلًا",
          "لا؛ ضجيج نسخ بلا قيمة قرار",
        ],
        optionsEn: [
          "Yes always, every column in any table deserves full history without exception",
          "Yes, running snapshots every second to capture finest colour changes",
          "No, but delete the column at source so nobody analyses it again",
          "No; version noise with no decision value",
        ],
        answer: 3,
        explanationAr:
          "معيار اللقطة سؤال ماضٍ في قرار أو تدقيق، لا إمكانية تقنية.",
        explanationEn:
          "Snapshot criterion is a past-question in decision or audit, not technical possibility.",
      },
    ],
  },
];
