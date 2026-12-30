import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "semantic-layer-metrics-layer",
    titleAr:
      "الطبقة الدلالية وطبقة المقاييس (Semantic & Metrics Layer) من الصفر",
    titleEn: "The Semantic and Metrics Layer from Zero",
    summaryAr:
      "لماذا يختلف إيراد لوحة عن إيراد تقرير رغم المصدر نفسه؟ تتعلم الطبقة الدلالية (Semantic Layer) التي تعرّف مقاييس وأبعادًا مرة واحدة في كود محوكم، وعلاقتها بنماذج dbt وأدوات BI، وتصمم مقاييس نور الأساسية بتعريفات لا تتنازع.",
    summaryEn:
      "Why does dashboard revenue differ from report revenue despite the same source? You learn the semantic layer defining metrics and dimensions once in governed code, its relation to dbt models and BI tools, and design Noor's core metrics with undisputed definitions.",
    duration: "75 دقيقة",
    source: "https://docs.getdbt.com/docs/build/semantic-models",
    prerequisitesAr: [
      "درس ذكاء الأعمال ولوحات وأسواق dbt.",
      "مقاييس إيراد ومتوسط قيمة طلب وقيمة عميل.",
    ],
    prerequisitesEn: [
      "BI dashboards lesson and dbt marts.",
      "Revenue, AOV, and customer-value metrics.",
    ],
    objectivesAr: [
      "شرح مشكلة تعريفات مقاييس متنازعة وحل طبقة دلالية.",
      "تعريف مقياس وبعد وعلاقة في نموذج دلالي مفاهيمي.",
      "التمييز بين سوق dbt وطبقة دلالية وأداة عرض وحدود كل.",
      "تصميم مقاييس نور: إيراد وطلبات ومتوسط وقيمة عميل.",
      "حوكمة تغيير تعريف مقياس بإصدار وإعلان وأثر تاريخي.",
    ],
    objectivesEn: [
      "Explain disputed metric definitions and the semantic-layer solution.",
      "Define metric, dimension, and relationship in a conceptual semantic model.",
      "Distinguish dbt mart, semantic layer, and BI tool boundaries.",
      "Design Noor metrics: revenue, orders, AOV, customer value.",
      "Govern metric-definition change with versioning, announcement, historical impact.",
    ],
    explanationAr: [
      "مشكلة كل شركة تنمو: إيراد لوحة تسويق يختلف عن إيراد تقرير مالية عن إيراد عرض مدير، وكلها من المستودع نفسه. السبب نادرًا كذب؛ إنه تعريفات ضمنية مختلفة: مكتمل فقط أم شامل منتظر؟ قبل استرداد أم بعده؟ بتاريخ طلب أم دفع؟ الطبقة الدلالية (Semantic Layer) تحل بنيويًا: تعريف مركزي محوكم في كود مراجع لكل مقياس (Metric) وبعد (Dimension) وعلاقة بين جداول، فتستعلم أدوات BI وتطبيقات وواجهات برمجة عن «إيراد بمدينة وشهر» فتحسب الطبقة SQL الصحيح بتعريف واحد. التعريف ينتقل من رؤوس ولوحات متناثرة إلى أصل هندسي مختبَر موثق مالك.",
      "علاقتها بجاراتها دقيقة: أسواق dbt تجهز جداول حقائق وأبعاد نظيفة بحبة معلنة، والطبقة الدلالية تعرّف فوقها مقاييس وأبعادًا قابلة استكشاف، وأداة BI تعرض وتستكشف بلا إعادة تعريف. أدوات تجسدها بدرجات: LookML في Looker، ونماذج دلالية ومقاييس في dbt Semantic Layer، وحلول مستقلة أخرى تتطور بسرعة — تحقق رسميًا من حالة ونضج أي خيار عند قرارك. لا تحتاج كل شركة طبقة مستقلة من اليوم الأول؛ مقاييس قليلة في أسواق موثقة قد تكفي حتى يتكاثر مستهلكون وتنازع تعريفات، عندها تصبح الطبقة استثمار ثقة لا موضة معمارية.",
      "تعريف مقياس ناضج أكثر من صيغة: اسم ووصف أعمال، حساب دقيق، حبة وبعد زمني، فلاتر ضمنية، مالك، وحدة وعملة، وحداثة. إيراد نور: مجموع مبلغ طلبات مكتملة بلا تكرار بتاريخ طلب، بعملة واحدة قبل شحن، مالكه تحليلات. تغيير تعريف — شمول مسترد مثلًا — إصدار جديد معلن بأثر تاريخي محسوب، لا تعديل صامت يجعل اتجاهًا يقفز غامضًا. مقياس بلا مالك ووصف في طبقة دلالية مجرد صيغة مركزية للفوضى نفسها؛ الحوكمة الخفيفة هي المنتج والأداة وسيلته.",
    ],
    explanationEn: [
      "Every growing company's problem: marketing dashboard revenue differs from finance report revenue from a manager's deck, all from the same warehouse. Rarely lying; implicitly different definitions: completed only or including pending? Before or after refunds? By order date or payment date? The semantic layer solves structurally: a central governed definition in reviewed code for each metric, dimension, and table relationship, so BI tools, apps, and APIs query 'revenue by city and month' and the layer computes correct SQL with one definition. Definition moves from heads and scattered dashboards to a tested, documented, owned engineering asset.",
      "Its neighbour boundaries are precise: dbt marts prepare clean fact/dimension tables with declared grain, the semantic layer defines explorable metrics and dimensions over them, and the BI tool presents and explores without redefining. Tools embody it in degrees: LookML in Looker, semantic models and metrics in dbt Semantic Layer, and other independent solutions evolving fast — verify any option's status and maturity officially at decision time. Not every company needs an independent layer from day one; few metrics in documented marts may suffice until consumers and definition disputes multiply, when the layer becomes a trust investment, not architecture fashion.",
      "A mature metric definition is more than a formula: business name and description, exact calculation, grain and time dimension, implicit filters, owner, unit and currency, freshness. Noor revenue: sum of completed deduped order amount by order date, single currency pre-shipping, owned by analytics. Changing a definition — including refunds, say — is a new announced version with computed historical impact, not a silent edit making a trend jump mysteriously. A metric without owner and description in a semantic layer is merely a centralized formula for the same chaos; light governance is the product, the tool its means.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — تعريف إيراد واحد يستعلم عنه الجميع",
          en: "From zero: an easy example first — one revenue definition everyone queries",
        },
        paragraphs: {
          ar: [
            "مثال سهل: نموذج دلالي مفاهيمي لحقائق طلبات نور يعرّف مقياس إيراد وبعد مدينة وعلاقة ببعد عملاء. مستخدم يسأل إيرادًا بمدينة فيولد النظام SQL ربط وتجميع بتعريف مكتمل فقط. لاحظ أن المستخدم لم يكتب منطق استرداد أو تكرار؛ التعريف المركزي حمله عنه بثقة موثقة.",
            "مقياس متوسط قيمة طلب يعرّف نسبة إيراد إلى طلبات مكتملة من المقياسين نفسيهما، لا صيغة مستقلة قد تنحرف. مقاييس مشتقة من مقاييس معرّفة تحفظ اتساقًا حسابيًا عبر كل عرض وتقرير.",
          ],
          en: [
            "Easy example: a conceptual semantic model over Noor order facts defining a revenue metric, city dimension, and relationship to customer dimension. A user asks revenue by city and the system generates join/aggregation SQL with completed-only definition. The user wrote no refund or duplication logic; the central definition carried it with documented trust.",
            "AOV is defined as revenue over completed orders from those same two metrics, not an independent formula that can drift. Metrics derived from defined metrics preserve arithmetic consistency across every presentation and report.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# نموذج دلالي مفاهيمي لحقائق طلبات نور\nsemantic_model: fct_orders\n  grain: one completed order\n  measures:\n    - name: revenue\n      expr: sum(revenue_amount)  # مكتمل فقط، بلا تكرار\n    - name: orders\n      expr: count(order_id)\n  dimensions:\n    - name: ordered_at  # بعد زمني بتاريخ الطلب\n    - name: city        # عبر علاقة dim_customers",
          explanation: {
            ar: "تعريف مركزي واحد: إيراد وطلبات وبعدا زمن ومدينة فوق حبة معلنة. كل أداة تستعلم عنه تحصل الرقم نفسه بتعريفه نفسه.",
            en: "One central definition: revenue, orders, time and city dimensions over declared grain. Every tool querying it gets the same number with the same definition.",
          },
          expectedOutput: "semantic metrics: revenue orders by ordered_at city",
        },
      },
      {
        title: {
          ar: "متى تحتاج طبقة دلالية فعلًا؟",
          en: "When do you actually need a semantic layer?",
        },
        paragraphs: {
          ar: [
            "إشارات حاجة حقيقية: مقاييس متنازعة بين فرق، مستهلكون متعددون من لوحات وتطبيقات وواجهات، تعريفات معقدة بفلاتر ضمنية، وصلاحيات مقاييس حساسة. غيابها مع مقاييس قليلة وفريق صغير يعني أسواق موثقة تكفي مؤقتًا. الجدول التالي قرار توقيت؛ شراء طبقة قبل مشكلة تعريفات تعقيد مبكر، وتأخيرها بعد نزاع أرقام شهري كلفة ثقة متراكمة.",
            "حوكمة طبقة دلالية خفيفة مستمرة: مالك مقياس، مراجعة كود تعريف، اختبار تطابق مقياس مع سوقه، إعلان تغيير وإصدار، وحذف مقاييس مهجورة. طبقة بلا مالكين تتحول مقبرة تعريفات مركزية أخطر لأن الجميع يثق بها ضمنيًا.",
          ],
          en: [
            "Real-need signals: metrics disputed between teams, multiple consumers across dashboards/apps/APIs, complex definitions with implicit filters, sensitive-metric permissions. Their absence with few metrics and a small team means documented marts suffice temporarily. The table decides timing; buying a layer before a definition problem is premature complexity, delaying it after monthly number disputes is accumulated trust cost.",
            "Light continuous semantic governance: metric owner, definition code review, metric-to-mart reconciliation tests, change announcement and versioning, deleting abandoned metrics. A layer without owners becomes a centralized definition graveyard, more dangerous because everyone implicitly trusts it.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: توقيت طبقة دلالية",
            en: "Decision table: Semantic-layer timing",
          },
          headers: {
            ar: ["الحالة", "القرار", "المبرر"],
            en: ["Situation", "Decision", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "مقاييس قليلة فريق صغير متفق",
                "أسواق موثقة تكفي الآن",
                "تعقيد مبكر بلا مشكلة تعريفات",
              ],
              cellsEn: [
                "Few metrics, small agreeing team",
                "Documented marts suffice now",
                "Premature complexity, no definition problem",
              ],
            },
            {
              cellsAr: [
                "نزاع أرقام شهري بين فرق",
                "طبقة دلالية أولوية",
                "تعريف واحد محوكم ينهي نزاعًا بنيويًا",
              ],
              cellsEn: [
                "Monthly number disputes between teams",
                "Semantic layer priority",
                "One governed definition ends structural dispute",
              ],
            },
            {
              cellsAr: [
                "لوحات وتطبيقات وواجهات تستهلك مقاييس",
                "طبقة دلالية",
                "مستهلكون متعددون يحتاجون تعريفًا واحدًا",
              ],
              cellsEn: [
                "Dashboards, apps, APIs consuming metrics",
                "Semantic layer",
                "Multiple consumers need one definition",
              ],
            },
            {
              cellsAr: [
                "مقاييس حساسة بصلاحيات دقيقة",
                "طبقة بصلاحيات مقياس",
                "حوكمة وصول مركزية لا لكل لوحة",
              ],
              cellsEn: [
                "Sensitive metrics, fine permissions",
                "Layer with metric permissions",
                "Central access governance, not per dashboard",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استعلام مقياس بتعريف واحد",
          en: "Querying a metric with one definition",
        },
        paragraphs: {
          ar: [
            "استعلم إيرادًا بمدينة عبر تعريفنا المركزي فيعطي دبي 200 وقاهرة 120 ورياض 80، واستعلم متوسط قيمة طلب فيعطي 133.33 من إيراد 400 على 3 طلبات. أرقام مألوفة الآن بضمان بنيوي: أي أداة أخرى تستعلم التعريف نفسه تحصل الأرقام نفسها، واختلاف مستقبلي يعني كسر طبقة أو سوق يكشف باختبار تطابق لا نزاع اجتماع.",
            "غيّر تعريف إيراد لشمول منتظر تجريبيًا: يصبح 460 من 4 طلبات. قفزة كهذه إن نشرت صامتًا تبدو نموًا؛ بإصدار معلن وأثر تاريخي محسوب تصبح قرار تعريف مفهومًا. حوكمة تغيير مقياس لا تقل أهمية عن تعريفه الأول.",
          ],
          en: [
            "Query revenue by city through our central definition: Dubai 200, Cairo 120, Riyadh 80. Query AOV: 133.33 from revenue 400 over 3 orders. Familiar numbers now with structural guarantee: any other tool querying the same definition gets the same numbers, and future difference means a layer or mart break revealed by reconciliation tests, not a meeting dispute.",
            "Experimentally change revenue definition to include pending: it becomes 460 over 4 orders. Such a jump published silently looks like growth; with announced version and computed historical impact it becomes an understood definition decision. Metric-change governance matters as much as first definition.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مقاييس من تعريف مركزي واحد (محاكاة ناتج)\n-- revenue = sum completed deduped amount = 400\n-- orders = count completed = 3\nSELECT 400.0 AS revenue, 3 AS orders,\n       ROUND(400.0 / 3, 2) AS aov;",
          explanation: {
            ar: "متوسط مشتق من مقياسين معرّفين فيبقى متسقًا حسابيًا في كل عرض. تغيير تعريف أي منهما ينتقل باتساق معلن لا انحراف صامت.",
            en: "AOV derived from two defined metrics stays arithmetically consistent in every presentation. Changing either definition propagates with announced consistency, not silent drift.",
          },
          expectedOutput: "revenue | orders | aov\n400.0   | 3      | 133.33",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: طبقة بلا مالكين مقبرة مركزية",
            en: "Warning: a layer without owners is a centralized graveyard",
          },
          body: {
            ar: "تعريفات مركزية مهجورة أخطر من متناثرة لأن الجميع يثق بها ضمنيًا. مالك ومراجعة وحذف مهجور شروط تشغيل طبقة.",
            en: "Abandoned centralized definitions are more dangerous than scattered ones because everyone implicitly trusts them. Owners, review, and deleting abandoned metrics are layer operating conditions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعريف مقياس في كل لوحة على حدة",
          en: "Mistake: defining a metric separately in each dashboard",
        },
        body: {
          ar: "نزاع أرقام بنيوي حتمي. تعريف مركزي واحد محوكم يغذّي الجميع.",
          en: "Inevitable structural number disputes. One central governed definition feeds all.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير تعريف صامت بلا إصدار",
          en: "Mistake: silent definition change without versioning",
        },
        body: {
          ar: "قفزة اتجاه غامضة تبدو نموًا. إعلان وأثر تاريخي محسوب دائمًا.",
          en: "Mysterious trend jump looking like growth. Announce with computed historical impact always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقة دلالية قبل مشكلة تعريفات",
          en: "Mistake: semantic layer before a definition problem",
        },
        body: {
          ar: "تعقيد مبكر بلا مقابل. أسواق موثقة تكفي حتى إشارات حاجة حقيقية.",
          en: "Premature complexity without payoff. Documented marts suffice until real-need signals.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عرّف مقاييس نور الأربعة",
          en: "Exercise: define Noor's four metrics",
        },
        prompt: {
          ar: "عرّف إيرادًا وطلبات ومتوسط قيمة طلب وقيمة عميل: حساب ووصف ومالك وبعد زمني وفلاتر ضمنية.",
          en: "Define revenue, orders, AOV, customer value: calculation, description, owner, time dimension, implicit filters.",
        },
        requirements: {
          ar: [
            "تعريف كامل لكل مقياس لا صيغة فقط.",
            "متوسط مشتق من مقياسين معرّفين.",
          ],
          en: [
            "Complete definition per metric, not formula only.",
            "AOV derived from two defined metrics.",
          ],
        },
        hint: {
          ar: "اكتب ما يستبعده التعريف كما تكتب ما يشمله.",
          en: "Write what the definition excludes as you write what it includes.",
        },
        solution: {
          language: "yaml",
          code: "# مقاييس نور المركزية (تمرين محلول)\nmetrics:\n  - {name: revenue, expr: sum(amount), filter: completed_deduped,\n     time: ordered_at, owner: analytics, currency: single_pre_shipping}\n  - {name: orders, expr: count(order_id), filter: completed_deduped}\n  - {name: aov, expr: revenue / orders}  # مشتق متسق\n  - {name: customer_ltv, expr: sum(amount) per customer, filter: completed}",
          explanation: {
            ar: "تعريفات كاملة بمالك وفلاتر تنهي نزاع أرقام قبل اجتماعه.",
            en: "Complete definitions with owner and filters end number disputes before their meeting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار توقيت طبقة دلالية",
          en: "Exercise: semantic-layer timing decision",
        },
        prompt: {
          ar: "قرر لشركتين: ناشئة بمقاييس قليلة متفق عليها، ومؤسسة بنزاع أرقام شهري ومستهلكين متعددين.",
          en: "Decide for two companies: startup with few agreed metrics, enterprise with monthly disputes and multiple consumers.",
        },
        requirements: {
          ar: [
            "قرار متمايز بإشارات حاجة حقيقية.",
            "حوكمة مالكين مذكورة عند اعتماد طبقة.",
          ],
          en: [
            "Distinct decision by real-need signals.",
            "Owner governance stated when adopting a layer.",
          ],
        },
        hint: {
          ar: "مشكلة تعريفات موجودة أم متخيلة مستقبلًا؟",
          en: "Is the definition problem present or imagined future?",
        },
        solution: {
          language: "bash",
          code: "cat > semantic-timing.txt <<'EOF'\nstartup few agreed metrics -> documented marts suffice now\nenterprise disputes + many consumers -> semantic layer priority\nadopt with metric owners, review, versioned changes\nEOF\ncat semantic-timing.txt",
          explanation: {
            ar: "توقيت مبني على إشارات مشكلة حقيقية لا موضة معمارية.",
            en: "Timing based on real problem signals, not architecture fashion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقة دلالية تعريف مقياس مركزي محوكم في كود مراجع.",
      "أسواق تجهز جداول، طبقة تعرّف مقاييس، BI يعرض بلا إعادة تعريف.",
      "مقياس ناضج وصف وحساب ومالك وفلاتر وبعد زمني ووحدة.",
      "تغيير تعريف إصدار معلن بأثر تاريخي لا تعديل صامت.",
      "اعتمد طبقة عند نزاع ومستهلكين متعددين لا قبل مشكلة.",
    ],
    takeawaysEn: [
      "Semantic layer is central governed metric definition in reviewed code.",
      "Marts prepare tables, layer defines metrics, BI presents without redefining.",
      "A mature metric has description, calculation, owner, filters, time dimension, unit.",
      "Definition change is an announced version with historical impact, not silent edit.",
      "Adopt a layer at disputes and multiple consumers, not before a problem.",
    ],
    glossary: [
      {
        term: "الطبقة الدلالية (Semantic Layer)",
        definition: {
          ar: "تعريفات مقاييس وأبعاد مركزية محوكمة فوق أسواق.",
          en: "Central governed metric/dimension definitions over marts.",
        },
      },
      {
        term: "المقياس (Metric)",
        definition: {
          ar: "حساب أعمال معرّف بوصف ومالك وفلاتر وبعد زمني.",
          en: "Business calculation defined with description, owner, filters, time dimension.",
        },
      },
      {
        term: "البعد الدلالي (Dimension)",
        definition: {
          ar: "صفة تجميع وتصفية معرّفة مركزيًا لاستكشاف مقاييس.",
          en: "Centrally defined grouping/filter attribute for metric exploration.",
        },
      },
      {
        term: "إصدار تعريف (Definition Version)",
        definition: {
          ar: "تغيير مقياس معلن بأثر تاريخي محسوب ومالك.",
          en: "Announced metric change with computed historical impact and owner.",
        },
      },
      {
        term: "فلتر ضمني (Implicit Filter)",
        definition: {
          ar: "شرط داخل تعريف مقياس كالمكتمل فقط موثق صراحة.",
          en: "Condition inside a metric definition, like completed-only, documented explicitly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مقاييس نور: revenue=400 orders=3 aov=133.33\n# one governed definition for every consumer",
    quiz: [
      {
        questionAr:
          "إيراد تسويق يختلف عن إيراد مالية من مستودع نفسه. السبب البنيوي الأرجح؟",
        questionEn:
          "Marketing revenue differs from finance revenue from the same warehouse. Likeliest structural cause?",
        optionsAr: [
          "تعريفات ضمنية مختلفة بلا طبقة دلالية موحدة",
          "المستودع يغير أرقامه حسب هوية قارئ اللوحة تشجيعًا لكل فريق على حدة",
          "ألوان لوحات الفريقين مختلفة فتبدو الأرقام متباينة بصريًا فقط لا فعليًا",
          "العملاء يدفعون مبالغ مختلفة لتسويق ومالية في الوقت نفسه سرًا دائمًا",
        ],
        optionsEn: [
          "Different implicit definitions with no unified semantic layer",
          "Warehouse changes numbers by dashboard reader identity to encourage each team",
          "Team dashboard colours differ so numbers merely look divergent visually",
          "Customers secretly pay different amounts to marketing and finance simultaneously",
        ],
        answer: 0,
        explanationAr:
          "فلاتر وتواريخ واسترداد ضمنية مختلفة تنتج أرقامًا متنازعة من مصدر واحد.",
        explanationEn:
          "Different implicit filters, dates, and refund handling produce disputed numbers from one source.",
      },
      {
        questionAr:
          "ناشئة مقاييس قليلة متفق عليها بلا نزاع. طبقة دلالية مستقلة الآن؟",
        questionEn:
          "Startup, few agreed metrics, no disputes. Independent semantic layer now?",
        optionsAr: [
          "نعم فورًا لأن كل شركة حديثة تحتاج كل طبقة معمارية ممكنة من اليوم الأول",
          "لا؛ أسواق موثقة تكفي حتى إشارات حاجة",
          "نعم بشرط حذف الأسواق والتعريفات الحالية كلها والبدء من فراغ كامل",
          "لا، واحذف تعريفات المقاييس الحالية أيضًا حتى لا تقيد مستقبل الشركة",
        ],
        optionsEn: [
          "Yes immediately because every modern company needs every possible layer day one",
          "No; documented marts suffice until need signals",
          "Yes, deleting all current marts and definitions to start from complete emptiness",
          "No, and delete current metric definitions too so they never constrain the future",
        ],
        answer: 1,
        explanationAr: "تعقيد قبل مشكلة تعريفات كلفة بلا مقابل ثقة.",
        explanationEn:
          "Complexity before a definition problem is cost without trust payoff.",
      },
      {
        questionAr: "تعريف إيراد تغير لشمول منتظر فقفز الاتجاه صامتًا. الخطأ؟",
        questionEn:
          "Revenue definition changed to include pending and trend jumped silently. Error?",
        optionsAr: [
          "شمول منتظر ممنوع رياضيًا في أي تعريف إيراد بأي شركة في العالم",
          "القفزة نمو حقيقي يجب الاحتفال به دون أي تحقق من تعريف أو منطق",
          "تغيير بلا إصدار معلن وأثر تاريخي محسوب",
          "اللوحة تحتاج ألوانًا أهدأ حتى تبدو قفزة الاتجاه طبيعية ومريحة",
        ],
        optionsEn: [
          "Including pending is mathematically forbidden in any revenue definition worldwide",
          "The jump is real growth to celebrate without checking definition or logic",
          "Change without announced version and computed historical impact",
          "Dashboard needs calmer colours so the trend jump looks natural and comfortable",
        ],
        answer: 2,
        explanationAr:
          "تغيير تعريف قرار مشروع إن أعلن وحسب أثره؛ صمته كذب سياقي.",
        explanationEn:
          "Definition change is legitimate if announced with impact computed; silence is contextual falsehood.",
      },
      {
        questionAr: "حدود سوق dbt وطبقة دلالية وBI الصحيحة؟",
        questionEn: "Correct boundaries of dbt mart, semantic layer, and BI?",
        optionsAr: [
          "كل أداة تعرّف مقاييسها مستقلة حتى تتنافس التعريفات وتتطور بحرية",
          "BI يبني جداول خام وdbt يعرض لوحات وطبقة دلالية تستخرج مصادر",
          "لا حدود إطلاقًا؛ خلط الطبقات يمنح مرونة قصوى بلا أي كلفة ثقة",
          "سوق جداول، طبقة تعريفات، عرض بلا إعادة تعريف",
        ],
        optionsEn: [
          "Each tool defines metrics independently so definitions compete and evolve freely",
          "BI builds raw tables, dbt renders dashboards, semantic layer extracts sources",
          "No boundaries at all; mixing layers gives maximum flexibility at no trust cost",
          "Mart tables, layer definitions, presentation without redefining",
        ],
        answer: 3,
        explanationAr: "حدود واضحة تمنع إعادة تعريف متناثرة وتحفظ نسبًا وثقة.",
        explanationEn:
          "Clear boundaries prevent scattered redefinition and preserve lineage and trust.",
      },
    ],
  },
  {
    slug: "reverse-etl-census-hightouch-activation",
    titleAr:
      "التفعيل العكسي (Reverse ETL): Census وHightouch وإعادة البيانات لأدوات العمل",
    titleEn:
      "Reverse ETL Activation: Census, Hightouch, and Pushing Data Back to Operational Tools",
    summaryAr:
      "بيانات موثوقة في مستودع لا تغير عملًا وحدها. تتعلم التفعيل العكسي (Reverse ETL) الذي يدفع جماهير ومقاييس محسوبة إلى CRM وأدوات تسويق ودعم، وتقارن Census وHightouch، وتصمم تفعيلًا آمنًا بموافقة وخصوصية وعدم تكرار.",
    summaryEn:
      "Trusted warehouse data alone changes no business. You learn reverse ETL pushing computed audiences and metrics into CRM, marketing, and support tools, compare Census and Hightouch, and design safe activation with consent, privacy, and idempotency.",
    duration: "80 دقيقة",
    source: "https://docs.getcensus.com/",
    prerequisitesAr: [
      "أسواق ومقاييس موثوقة وطبقة دلالية ومراقبة جودة.",
      "فكرة CRM وأدوات تسويق تستهلك جماهير عملاء.",
    ],
    prerequisitesEn: [
      "Trusted marts/metrics, semantic layer, quality monitoring.",
      "Idea of CRM and marketing tools consuming customer audiences.",
    ],
    objectivesAr: [
      "شرح اتجاه تفعيل عكسي وتمييزه عن إدخال تقليدي.",
      "تصميم جمهور محسوب من سوق بمعايير وموافقة وخصوصية.",
      "مقارنة Census وHightouch بمعايير وجهات وحوكمة وتشغيل.",
      "ضبط مزامنة عديمة الأثر وحذف من جمهور عند خروج معيار.",
      "قياس أثر تفعيل بتجربة أو مقارنة مضبوطة لا انطباع.",
    ],
    objectivesEn: [
      "Explain reverse-ETL direction versus traditional ingestion.",
      "Design a computed audience from a mart with criteria, consent, privacy.",
      "Compare Census and Hightouch on destinations, governance, operations.",
      "Configure idempotent sync and audience removal on criteria exit.",
      "Measure activation impact with controlled comparison, not impression.",
    ],
    explanationAr: [
      "الإدخال التقليدي ينقل بيانات أنظمة العمل إلى المستودع للتحليل؛ التفعيل العكسي (Reverse ETL) يعكس الاتجاه: مقاييس وجماهير محسوبة في المستودع — قيمة عميل، شريحة خطر مغادرة، آخر شراء — تُدفع إلى أنظمة عمل تتصرف بها: نظام علاقات عملاء CRM يرى شريحة، أداة بريد ترسل حملة لجمهور، دعم يرى قيمة عميل عند تذكرة. هنا تتحول منظومة البيانات من تقارير عن الماضي إلى أفعال في الحاضر، وتتضاعف قيمة أسواقك الموثوقة ومقاييسك المعرفة. وتتضاعف مخاطرتها أيضًا: جمهور مكسور لا يعرض رقمًا خاطئًا بل يراسل عملاء حقيقيين خطأً، لذلك التفعيل آخر مرحلة ليلية بعد كل فحوص جودة كما صممنا في التنسيق.",
      "أداتان تمثلان السوق: Census وHightouch، كلتاهما تزامن نماذج مستودع إلى وجهات تشغيلية كثيرة بجدولة ومراقبة وسجل مزامنة، بفروق وجهات وحوكمة وتجربة وتسعير تتغير — تحقق رسميًا عند قرارك. مفاهيم ثابتة أهم من فروق لحظية: نموذج مصدر من سوق معتمد لا خام، مفتاح مطابقة عميل ثابت بين مستودع ووجهة، مزامنة عديمة الأثر تحدّث ولا تكرر، حذف أو خروج من جمهور عندما يفقد عميل معياره، وموافقة تسويقية وخصوصية تحكم من يراسل أصلًا. تفعيل بلا موافقة وحذف وخصوصية ليس نموًا بل مخاطرة قانونية وسمعة.",
      "قياس أثر تفعيل يفرق بين قصص نجاح وعلم: جمهور حملة استرداد عملاء خطر مغادرة يقاس بمجموعة مقارنة محتجبة (Holdout) لا يصلها التفعيل، فيعرف أثر سببي تقريبي لا مجرد مبيعات لاحقة كانت ستحدث أصلًا. ابدأ تفعيلًا واحدًا عالي قيمة منخفض مخاطرة — شريحة قيمة عميل في CRM لدعم مبيعات مثلًا — بمالك وفحوص وقياس، ثم توسع. تفعيل كل مقياس لكل أداة من اليوم الأول فوضى رسائل وكلفة ومخاطرة بلا تعلم منظم.",
    ],
    explanationEn: [
      "Traditional ingestion moves operational-system data into the warehouse for analysis; reverse ETL reverses direction: metrics and audiences computed in the warehouse — customer value, churn-risk segment, last purchase — are pushed into operational systems that act on them: CRM sees a segment, email tool sends a campaign to an audience, support sees customer value on a ticket. Here the data stack turns from past reports into present actions, multiplying trusted marts' and defined metrics' value. Risk multiplies too: a broken audience does not display a wrong number, it wrongly contacts real customers — hence activation is the last nightly stage after all quality checks, as designed in orchestration.",
      "Two tools represent the market: Census and Hightouch, both syncing warehouse models to many operational destinations with scheduling, monitoring, and sync logs, differing in destinations, governance, experience, and pricing that change — verify officially at decision time. Durable concepts matter more than momentary differences: source model from a certified mart not raw, stable customer match key between warehouse and destination, idempotent sync updating without duplicating, removal from audience when a customer exits criteria, and marketing consent and privacy governing who is contacted at all. Activation without consent, removal, and privacy is not growth but legal and reputation risk.",
      "Measuring activation impact separates success stories from science: a churn-risk win-back campaign audience is measured against a holdout comparison group not receiving activation, estimating causal effect rather than later sales that would have happened anyway. Start with one high-value, low-risk activation — customer-value segment in CRM for sales support, say — with owner, checks, and measurement, then expand. Activating every metric to every tool from day one is message chaos, cost, and risk without organized learning.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — جمهور عملاء قيمة عالية إلى CRM",
          en: "From zero: an easy example first — a high-value customer audience to CRM",
        },
        paragraphs: {
          ar: [
            "مثال سهل: جمهور عملاء قيمة حياتهم 150 فأكثر من سوق قيمة عميل نور. العميل 12 بقيمة 200 وحده يجتاز العتبة، فيدفع إلى CRM بشريحة قيمة عالية. لاحظ أن مصدر جمهور سوق معتمد بتعريف قيمة موثق، ومفتاح مطابقة customer_id، وموافقة تسويقية شرط إرسال لا تفصيل لاحق.",
            "عتبة 150 قرار أعمال لا قانون: اخترها بحجم جمهور قابل خدمة وقيمة متوقعة، وراجعها بنتائج حملة ومجموعة مقارنة. جمهور صغير جدًا لا يتعلم منه، وضخم بلا معيار رسالة مزعجة مكلفة.",
          ],
          en: [
            "Easy example: an audience of customers with lifetime value at least 150 from Noor's customer-value mart. Only customer 12 at 200 passes, pushed to CRM as high-value segment. Audience source is a certified mart with documented value definition, match key customer_id, and marketing consent is a sending condition, not a later detail.",
            "The 150 threshold is a business decision, not law: choose it by serviceable audience size and expected value, review it with campaign results and holdout comparison. Too-small audiences teach nothing; huge criterion-free ones are costly annoying messages.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- جمهور قيمة عالية من سوق معتمد (محاكاة ناتج)\n-- شرط: قيمة >= 150 وموافقة تسويقية صريحة\nSELECT customer_id, ltv, 'high_value' AS segment\nFROM customer_ltv\nWHERE ltv >= 150 AND marketing_consent = true;",
          explanation: {
            ar: "عميل واحد يجتاز قيمة وموافقة معًا في مثالنا الصغير. غياب موافقة يستبعد ولو علت القيمة؛ خصوصية شرط بوابة لا فلتر اختياري.",
            en: "One customer passes value and consent together in our small example. Missing consent excludes however high the value; privacy is a gate condition, not optional filter.",
          },
          expectedOutput:
            "customer_id | ltv   | segment\n12          | 200.0 | high_value",
        },
      },
      {
        title: {
          ar: "مزامنة آمنة: خروج وتكرار وخصوصية",
          en: "Safe sync: exit, duplication, and privacy",
        },
        paragraphs: {
          ar: [
            "جمهور حي يدخل ويخرج: عميل هبطت قيمته أو سحب موافقته يجب أن يزال من شريحة وجهة لا يبقى يراسل للأبد. مزامنة عديمة الأثر بمفتاح مطابقة تحدّث صفات ولا تنشئ نسخ عميل مكررة في CRM عند إعادة تشغيل. سجل مزامنة يبين أضيف وحدّث وأزيل وفشل، ومالك يراجع فشل وجهة قبل حملة مجدولة. هذه التفاصيل التشغيلية فرق تفعيل محترف وإرسال جماعي مرتجل.",
            "قارن Census وHightouch بوجهاتك الفعلية وحوكمة موافقة وحذف وسجل وكلفة حجم مزامنة ومهارات فريق، بتجربة جمهور صغير آمن تشمل خروج عميل وسحب موافقة لا نجاح إضافة فقط. تحقق رسميًا من ميزات وأسعار وقت قرارك فالسوق يتحرك.",
          ],
          en: [
            "A living audience enters and exits: a customer whose value dropped or consent withdrawn must be removed from the destination segment, not messaged forever. Idempotent sync by match key updates attributes without creating duplicate CRM customers on rerun. Sync logs show added, updated, removed, failed, and an owner reviews destination failures before a scheduled campaign. These operational details separate professional activation from improvised mass sending.",
            "Compare Census and Hightouch on your actual destinations, consent/removal governance, logs, sync-volume cost, and team skills, piloting a small safe audience including customer exit and consent withdrawal, not only successful addition. Verify features and pricing officially at decision time; the market moves.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: قرارات تفعيل آمن",
            en: "Decision table: Safe activation decisions",
          },
          headers: {
            ar: ["القرار", "القاعدة", "المبرر"],
            en: ["Decision", "Rule", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "مصدر جمهور",
                "سوق معتمد بتعريف موثق",
                "خام مرتجل يراسل عملاء خطأً",
              ],
              cellsEn: [
                "Audience source",
                "Certified mart, documented definition",
                "Improvised raw wrongly contacts customers",
              ],
            },
            {
              cellsAr: [
                "موافقة تسويقية",
                "شرط بوابة قبل أي إرسال",
                "خصوصية وقانون وسمعة لا فلتر اختياري",
              ],
              cellsEn: [
                "Marketing consent",
                "Gate condition before any sending",
                "Privacy, law, reputation — not optional filter",
              ],
            },
            {
              cellsAr: [
                "خروج من معيار",
                "إزالة من وجهة بمزامنة تالية",
                "جمهور حي لا قائمة أبدية متراكمة",
              ],
              cellsEn: [
                "Criteria exit",
                "Remove from destination next sync",
                "Living audience, not ever-accumulating list",
              ],
            },
            {
              cellsAr: [
                "إعادة تشغيل مزامنة",
                "عديمة أثر بمفتاح مطابقة",
                "لا نسخ عميل مكررة في CRM",
              ],
              cellsEn: [
                "Sync rerun",
                "Idempotent by match key",
                "No duplicate customers in CRM",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قياس أثر بمجموعة مقارنة",
          en: "Measuring impact with a holdout group",
        },
        paragraphs: {
          ar: [
            "حملة استرداد لجمهور خطر مغادرة بلا مجموعة مقارنة قصة لا دليل: مبيعات لاحقة قد تحدث بلا حملة. احتجب عشوائيًا جزءًا مؤهلًا لا يتلقى تفعيلًا وقارن شراء واحتفاظًا بفترة محددة، مع احترام موافقة وعدم حرمان خدمة أساسية. أثر صغير صادق يقود توسيعًا أو إيقافًا؛ أثر ضخم مدعى بلا مقارنة يقود إنفاقًا واثقًا على وهم.",
            "وثّق تجربة تفعيل قبل إطلاق: جمهور ومعيار وموافقة ومجموعة مقارنة ومقياس نجاح وفترة وقرار توسيع أو إيقاف بعتبة. كتابة قبل نتائج تمنع انتقاء مقياس فائز بعد رؤية أرقام، وهي نزاهة قياس أساسية في كل منظومة بيانات ناضجة.",
          ],
          en: [
            "A win-back campaign to a churn-risk audience without a holdout group is a story, not evidence: later sales might happen without the campaign. Randomly hold out an eligible portion receiving no activation and compare purchase and retention over a defined period, respecting consent and never withholding essential service. A small honest effect guides expansion or stopping; a huge claimed effect without comparison guides confident spending on illusion.",
            "Document an activation experiment before launch: audience, criteria, consent, holdout, success metric, period, and expand/stop decision threshold. Writing before results prevents selecting a winning metric after seeing numbers — basic measurement integrity in every mature data stack.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تجربة تفعيل موثقة قبل إطلاق (توضيحي)\n# audience: churn_risk, consent=true, source=certified mart\n# holdout: 20% eligible randomly withheld from campaign\n# metric: 30d repeat purchase rate, expand if lift > threshold\n# owner: marketing-ops + analytics; sync log reviewed pre-send",
          explanation: {
            ar: "جمهور وموافقة ومقارنة ومقياس وقرار مكتوبة قبل نتائج. قياس بهذا الانضباط يحول تفعيلًا من حماس حملات إلى تعلم منظم.",
            en: "Audience, consent, holdout, metric, and decision written before results. Measurement with this discipline turns activation from campaign enthusiasm into organized learning.",
          },
          expectedOutput:
            "activation experiment: holdout 20%, metric 30d repeat purchase",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: جمهور مكسور يراسل بشرًا حقيقيين",
            en: "Warning: a broken audience contacts real humans",
          },
          body: {
            ar: "خطأ لوحة رقم خاطئ؛ خطأ تفعيل رسالة خاطئة لعميل وخصوصية منتهكة. فحوص جودة وموافقة وحذف قبل أي مزامنة وجهة.",
            en: "A dashboard error is a wrong number; an activation error is a wrong message to a customer and violated privacy. Quality, consent, and removal checks before any destination sync.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفعيل من خام أو تعريف مرتجل",
          en: "Mistake: activating from raw or improvised definition",
        },
        body: {
          ar: "عملاء خطأ يراسلون بثقة. سوق معتمد وتعريف مقياس موثق فقط.",
          en: "Wrong customers contacted confidently. Certified mart and documented metric definition only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمهور لا يخرج منه أحد",
          en: "Mistake: an audience nobody ever exits",
        },
        body: {
          ar: "سحب موافقة وهبوط قيمة يراسلان للأبد. إزالة مزامنة شرط تشغيل.",
          en: "Consent withdrawal and value drop messaged forever. Sync removal is an operating condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نجاح حملة بلا مجموعة مقارنة",
          en: "Mistake: campaign success with no holdout group",
        },
        body: {
          ar: "مبيعات كانت ستحدث تنسب لحملة وهمًا. مقارنة محتجبة وقياس مسبق التوثيق.",
          en: "Would-have-happened sales credited to campaign illusion. Holdout comparison, pre-documented measurement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم جمهور تفعيل آمنًا",
          en: "Exercise: design a safe activation audience",
        },
        prompt: {
          ar: "صمم جمهور استرداد خطر مغادرة: مصدر سوق ومعيار وموافقة ومفتاح مطابقة وخروج وسجل مزامنة ومالك.",
          en: "Design a churn-risk win-back audience: mart source, criteria, consent, match key, exit, sync log, owner.",
        },
        requirements: {
          ar: [
            "موافقة وخروج صريحان لا إضافة فقط.",
            "مصدر سوق معتمد ومفتاح مطابقة ثابت.",
          ],
          en: [
            "Explicit consent and exit, not addition only.",
            "Certified mart source and stable match key.",
          ],
        },
        hint: {
          ar: "فكر دورة حياة جمهور كاملة: دخول وتحديث وخروج.",
          en: "Think full audience lifecycle: enter, update, exit.",
        },
        solution: {
          language: "bash",
          code: "cat > activation-design.txt <<'EOF'\nsource: certified customer mart, churn_risk segment\ncriteria: risk high + marketing_consent=true\nmatch key: customer_id, idempotent sync to CRM/email\nexit: remove on risk drop or consent withdrawal\nowner: marketing-ops; sync log reviewed before campaign\nEOF\ncat activation-design.txt",
          explanation: {
            ar: "تصميم دورة حياة كاملة يفرق تفعيلًا محترفًا عن قائمة إرسال متراكمة.",
            en: "Full-lifecycle design separates professional activation from an accumulating mailing list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة قياس أثر تفعيل",
          en: "Exercise: activation impact measurement plan",
        },
        prompt: {
          ar: "اكتب خطة قياس حملة جمهور بمجموعة مقارنة ومقياس وفترة وعتبة توسيع أو إيقاف قبل إطلاق.",
          en: "Write a campaign measurement plan with holdout, metric, period, expand/stop threshold before launch.",
        },
        requirements: {
          ar: ["مقارنة محتجبة عشوائية مؤهلة.", "عتبة قرار مكتوبة قبل نتائج."],
          en: [
            "Random eligible holdout comparison.",
            "Decision threshold written before results.",
          ],
        },
        hint: {
          ar: "وثّق قبل أن ترى أرقامًا تختار مقياسًا فائزًا.",
          en: "Document before seeing numbers that select a winning metric.",
        },
        solution: {
          language: "bash",
          code: "cat > measure-plan.txt <<'EOF'\naudience eligible + consent; holdout 20% random withheld\nmetric: 30d repeat purchase; period fixed pre-launch\nexpand if lift exceeds threshold and complaints within limit\nstop otherwise; owner analytics + marketing-ops\nEOF\ncat measure-plan.txt",
          explanation: {
            ar: "قياس مسبق التوثيق نزاهة تعلم لا انتقاء نتيجة مبهجة لاحقًا.",
            en: "Pre-documented measurement is learning integrity, not later selecting a cheerful result.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تفعيل عكسي يدفع مقاييس وجماهير محسوبة لأنظمة عمل تتصرف.",
      "مصدر سوق معتمد وموافقة بوابة ومفتاح مطابقة وخروج مزامنة.",
      "Census وHightouch يقارنان بوجهات وحوكمة وتجربة خروج آمنة.",
      "جمهور مكسور يراسل بشرًا؛ جودة قبل تفعيل آخر مرحلة ليلية.",
      "أثر يقاس بمجموعة مقارنة موثقة قبل إطلاق لا بقصص.",
    ],
    takeawaysEn: [
      "Reverse ETL pushes computed metrics/audiences to operational systems that act.",
      "Certified mart source, consent gate, match key, and sync exit.",
      "Census and Hightouch compared on destinations, governance, safe-exit pilot.",
      "Broken audiences contact humans; quality before activation, last nightly stage.",
      "Impact measured by pre-documented holdout, not stories.",
    ],
    glossary: [
      {
        term: "التفعيل العكسي (Reverse ETL)",
        definition: {
          ar: "دفع جماهير ومقاييس مستودع إلى أنظمة عمل تشغيلية.",
          en: "Pushing warehouse audiences/metrics into operational systems.",
        },
      },
      {
        term: "الجمهور (Audience)",
        definition: {
          ar: "مجموعة عملاء بمعيار محسوب وموافقة لغرض تفعيل.",
          en: "Customer set by computed criteria and consent for activation.",
        },
      },
      {
        term: "مفتاح المطابقة (Match Key)",
        definition: {
          ar: "معرّف ثابت يطابق عميل مستودع بسجل وجهة.",
          en: "Stable id matching warehouse customer to destination record.",
        },
      },
      {
        term: "المجموعة المحتجبة (Holdout)",
        definition: {
          ar: "جزء مؤهل لا يتلقى تفعيلًا لقياس أثر سببي.",
          en: "Eligible portion receiving no activation to measure causal effect.",
        },
      },
      {
        term: "الموافقة التسويقية (Marketing Consent)",
        definition: {
          ar: "إذن صريح يراسل العميل تسويقيًا شرط بوابة إرسال.",
          en: "Explicit permission to market to a customer, a sending gate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- جمهور قيمة عالية: customer 12 ltv 200 consent true\n-- sync to CRM idempotent, exit on criteria/consent loss",
    quiz: [
      {
        questionAr:
          "جمهور تفعيل من خام بتعريف مرتجل راسل عملاء خطأ. الإصلاح البنيوي؟",
        questionEn:
          "Activation audience from raw with improvised definition contacted wrong customers. Structural fix?",
        optionsAr: [
          "مصدر سوق معتمد وتعريف موثق وفحوص قبل مزامنة",
          "رسالة اعتذار أجمل لونًا بعد كل حملة خاطئة حتى يعتاد العملاء عليها",
          "توسيع الجمهور أكثر حتى يختفي الخطأ في حجم إرسال ضخم عام",
          "حذف سجل المزامنة حتى لا يعرف أحد أي عملاء رُوسلوا خطأً أبدًا",
        ],
        optionsEn: [
          "Certified mart source, documented definition, checks before sync",
          "Prettier apology message after each wrong campaign until customers habituate",
          "Widening the audience so error hides in huge general sending volume",
          "Deleting sync logs so nobody knows which customers were wrongly contacted",
        ],
        answer: 0,
        explanationAr:
          "تفعيل يمس بشرًا؛ مصدر وتعريف وفحوص جودة بوابات لا تحسينات.",
        explanationEn:
          "Activation touches humans; source, definition, and quality checks are gates, not enhancements.",
      },
      {
        questionAr:
          "عميل سحب موافقة تسويقية وما زال يتلقى حملات جمهور. غياب ماذا؟",
        questionEn:
          "A customer withdrew marketing consent yet still receives audience campaigns. Missing what?",
        optionsAr: [
          "ألوان بريد أهدأ تجعل الرسائل غير المرغوبة مقبولة نفسيًا للعميل",
          "خروج وإزالة مزامنة عند فقد موافقة أو معيار",
          "جمهور أكبر يخفف شعور عميل واحد بين آلاف متلقين آخرين صامتين",
          "حذف سجل موافقات حتى لا يثبت سحبها في أي مراجعة مستقبلية",
        ],
        optionsEn: [
          "Calmer email colours making unwanted messages psychologically acceptable",
          "Exit and sync removal on consent or criteria loss",
          "Larger audience diluting one customer's feeling among thousands of silent others",
          "Deleting consent records so withdrawal cannot be proven in future review",
        ],
        answer: 1,
        explanationAr:
          "جمهور حي يدخل ويخرج؛ موافقة شرط بوابة مستمر لا لحظة إضافة.",
        explanationEn:
          "Living audiences enter and exit; consent is a continuous gate, not an addition moment.",
      },
      {
        questionAr:
          "حملة جمهور حققت مبيعات لاحقة عالية بلا مقارنة. استنتاج أثر؟",
        questionEn:
          "An audience campaign saw high later sales with no comparison. Effect conclusion?",
        optionsAr: [
          "أثر مؤكد ضخم يجب توسيع إنفاقه فورًا بلا أي قياس إضافي منظم",
          "المستودع أثبت سببية تلقائيًا لأن الجمهور جاء من سوق موثوق معتمد",
          "لا دليل سببي؛ مبيعات قد تحدث بلا حملة",
          "المجموعات المقارنة ممنوعة أخلاقيًا في كل قياس تسويقي حديث دائمًا",
        ],
        optionsEn: [
          "Confirmed huge effect; expand spending immediately with no organized measurement",
          "Warehouse proved causality automatically because audience came from certified mart",
          "No causal evidence; sales might happen without campaign",
          "Holdout groups are ethically forbidden in all modern marketing measurement always",
        ],
        answer: 2,
        explanationAr: "مقارنة محتجبة تفصل أثر حملة عما كان سيحدث أصلًا.",
        explanationEn:
          "Holdout comparison separates campaign effect from what would have happened anyway.",
      },
      {
        questionAr: "لماذا التفعيل آخر مرحلة في تنسيق ليلي؟",
        questionEn: "Why is activation the last nightly orchestration stage?",
        optionsAr: [
          "لأنه أبطأ مرحلة تقنيًا في كل منظومة بيانات حديثة بلا استثناء يذكر",
          "لأن أدوات وجهة ترفض مزامنة قبل منتصف ليل في كل سحابة معروفة",
          "لأن فريق تسويق يصل متأخرًا دائمًا ولا يراجع سجلات مزامنة صباحًا",
          "ينتظر كل فحوص جودة لأنه يتصل بعملاء حقيقيين",
        ],
        optionsEn: [
          "Because it is technically slowest in every modern stack without exception",
          "Because destination tools refuse pre-midnight sync in every known cloud",
          "Because marketing always arrives late and never reviews morning sync logs",
          "It waits for all quality checks because it contacts real customers",
        ],
        answer: 3,
        explanationAr: "ترتيب مراحل قرار مخاطر؛ ما يمس بشرًا ينتظر ثقة كاملة.",
        explanationEn:
          "Stage order is risk decision; what touches humans waits for full trust.",
      },
    ],
  },
];
