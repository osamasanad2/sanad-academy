import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "data-quality-great-expectations-observability",
    titleAr:
      "جودة البيانات ومراقبتها (Data Quality & Observability): Great Expectations من الصفر",
    titleEn: "Data Quality and Observability: Great Expectations from Zero",
    summaryAr:
      "اختبارات dbt تحرس نماذجك، فمن يحرس المنظومة كلها عبر الزمن؟ تتعلم أبعاد جودة البيانات، وتوقعات Great Expectations القابلة للقراءة البشرية، ومراقبة البيانات (Data Observability) للحداثة والحجم والتوزيع والمخطط، وتصمم تنبيهات بلا ضجيج.",
    summaryEn:
      "dbt tests guard your models; who guards the whole stack over time? You learn data-quality dimensions, human-readable Great Expectations expectations, data observability for freshness, volume, distribution, and schema, and design alerts without noise.",
    duration: "80 دقيقة",
    source: "https://docs.greatexpectations.io/",
    prerequisitesAr: [
      "وحدتا الإدخال وdbt باختباراتهما وعقودهما.",
      "فكرة اختبار يرجع صفوفًا مخالفة.",
    ],
    prerequisitesEn: [
      "Ingestion and dbt units with their tests and contracts.",
      "Idea of a test returning violating rows.",
    ],
    objectivesAr: [
      "تسمية أبعاد جودة: اكتمال ودقة وحداثة واتساق وتفرد.",
      "كتابة توقعات Great Expectations لجدول طلبات بلغة مقروءة.",
      "تصميم مراقبة حداثة وحجم وتوزيع ومخطط عبر الزمن.",
      "تمييز تنبيه مفيد من ضجيج بعتبات ومالك وسياق.",
      "بناء خطة استجابة حادث جودة: كشف واحتواء وإصلاح وإعلان.",
    ],
    objectivesEn: [
      "Name quality dimensions: completeness, accuracy, freshness, consistency, uniqueness.",
      "Write Great Expectations expectations for orders in readable language.",
      "Design freshness, volume, distribution, schema monitoring over time.",
      "Distinguish useful alerts from noise via thresholds, owner, context.",
      "Build a quality-incident response: detect, contain, fix, announce.",
    ],
    explanationAr: [
      "جودة البيانات ليست شعورًا بل أبعاد قابلة قياس: اكتمال (Completeness) لا قيم مفقودة حيث يجب وجودها، دقة (Accuracy) قيم تطابق الواقع، حداثة (Freshness) عمر أحدث بيانات ضمن وعد، اتساق (Consistency) تعريفات ومجاميع متفقة عبر جداول، تفرد (Uniqueness) مفاتيح لا تتكرر، وصلاحية (Validity) قيم داخل نطاقات وقوائم معقولة. اختبارات dbt في الوحدة الثانية غطت كثيرًا داخل النماذج؛ مراقبة المنظومة تسأل عبر الزمن والمصادر: هل حجم اليوم شاذ عن نمط أسابيع؟ هل توزيع حالة الطلب انقلب فجأة؟ هل مخطط مصدر تغير ليلًا؟ جودة لحظية بلا ذاكرة تفوت انحرافًا بطيئًا يقتل ثقة تدريجيًا.",
      "Great Expectations إطار جودة يعبر عن فحوصه بتوقعات (Expectations) مقروءة للبشر: «أتوقع عمود order_id فريدًا وغير فارغ»، «أتوقع amount بين صفر ومليون»، «أتوقع status ضمن قائمة». تجمع التوقعات في مجموعة (Expectation Suite) تعمل على دفعة بيانات (Batch) وتنتج نتيجة موثقة بصفوف مخالفة وأمثلة. قيمته الكبرى لغة مشتركة بين مهندس ومالك أعمال: توقع يقرأه مدير مبيعات ويفهمه ويعترض على عتبته قبل أن يصبح كودًا غامضًا. يكمل dbt لا ينافسه بالضرورة: dbt يختبر نماذج تحويله، وGreat Expectations يفحص دفعات مصادر وملفات وجداول خارج نماذجك أيضًا. اختر موضع كل فحص بلا ازدواج ضجيجي.",
      "مراقبة البيانات (Data Observability) تطبيق فكرة ملاحظة الأنظمة على البيانات: إشارات مستمرة لأعطال لم تتوقعها. أركان عملية: حداثة كل مصدر وسوق، حجم صفوف مقابل نمط تاريخي، توزيع قيم أعمدة مهمة، تغير مخطط، ونسب يحدد أثر كسر. تنبيه مفيد يحمل سياقًا: ماذا كسر، منذ متى، ما اللوحات المتأثرة، من المالك، ورابط دليل. تنبيه بلا سياق يتكرر يصبح ضجيجًا يتجاهله الجميع حتى الحادث الحقيقي. عتبات ذكية تراعي نمط أسبوع وعطلات وموسمية متجر؛ حجم أحد منخفض طبيعي لا حادث، وحجم ثلاثاء منهار حادث ولو تشابه الرقمان.",
    ],
    explanationEn: [
      "Data quality is not a feeling but measurable dimensions: completeness (no missing values where required), accuracy (values match reality), freshness (latest data age within promise), consistency (definitions and sums agreeing across tables), uniqueness (keys never repeat), validity (values inside sensible ranges and lists). Unit-two dbt tests covered much inside models; stack monitoring asks across time and sources: is today's volume anomalous versus weekly pattern? Did order-status distribution suddenly flip? Did a source schema change overnight? Momentary quality without memory misses slow drift killing trust gradually.",
      "Great Expectations is a quality framework expressing checks as human-readable expectations: 'expect order_id unique and not null', 'expect amount between zero and a million', 'expect status in a list'. Expectations group into a suite run on a data batch producing documented results with violating rows and examples. Its great value is shared language between engineer and business owner: an expectation a sales manager reads, understands, and disputes its threshold before it becomes obscure code. It complements dbt rather than necessarily competing: dbt tests its transformation models; Great Expectations also checks source batches, files, and tables outside your models. Place each check without noisy duplication.",
      "Data observability applies systems-observability thinking to data: continuous signals for failures you did not predict. Practical pillars: freshness of each source and mart, row volume versus historical pattern, distribution of important column values, schema change, and lineage determining break impact. A useful alert carries context: what broke, since when, which dashboards affected, who owns it, evidence link. Context-free repeating alerts become noise everyone ignores until the real incident. Smart thresholds respect weekly pattern, holidays, and store seasonality; low Sunday volume is natural, collapsed Tuesday volume is an incident even if numbers look similar.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — توقعات طلبات يقرأها مدير مبيعات",
          en: "From zero: an easy example first — order expectations a sales manager can read",
        },
        paragraphs: {
          ar: [
            "مثال سهل: مجموعة توقعات لجدول طلبات نور بلغة شبه طبيعية في كود Python مفاهيمي. كل توقع جملة يفهمها مالك أعمال: مفتاح فريد، مبلغ موجب معقول، حالة مغلقة، تاريخ لا مستقبلي. تشغيلها على دفعة يعطي نجاحًا أو صفوفًا مخالفة بأمثلة، لا رسالة خطأ غامضة.",
            "لاحظ عتبة مبلغ قصوى مليون: ليست قانون طبيعة بل قرار أعمال عن طلب معقول لمتجر نور؛ طلب بمليونين إما صفقة استثنائية تستحق نظرة بشرية أو خطأ وحدة عملة. التوقع الجيد يمسك الشاذ ليحكم بشر لا ليدين تلقائيًا.",
          ],
          en: [
            "Easy example: an expectation suite for Noor's orders in near-natural language as conceptual Python. Each expectation is a sentence a business owner understands: unique key, sensible positive amount, closed status, non-future date. Running it on a batch yields pass or violating rows with examples, not a cryptic error.",
            "Note the million amount ceiling: not a law of nature but a business decision about a plausible Noor order; a two-million order is either an exceptional deal deserving human eyes or a currency-unit error. Good expectations catch anomalies for human judgement, not automatic condemnation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# توقعات جودة طلبات نور (Great Expectations مفاهيمي)\n# كل توقع جملة يقرأها مالك أعمال ومهندس معًا\nexpect_column_values_to_be_unique('order_id')\nexpect_column_values_to_not_be_null('order_id')\nexpect_column_values_to_be_between('amount', 0, 1_000_000)\nexpect_column_values_to_be_in_set(\n    'status', ['completed', 'pending', 'refunded'])",
          explanation: {
            ar: "أربعة توقعات تغطي تفردًا واكتمالًا وصلاحية مبلغ وحالة. على بيانات نور تنجح كلها؛ أي كسر مستقبلي يظهر بصفوفه المخالفة وسياقه.",
            en: "Four expectations covering uniqueness, completeness, amount and status validity. On Noor's data all pass; any future break shows violating rows with context.",
          },
          expectedOutput: "expectations: 4 passed, 0 failed (Noor batch)",
        },
      },
      {
        title: {
          ar: "مراقبة عبر الزمن: حجم وتوزيع ومخطط",
          en: "Monitoring over time: volume, distribution, schema",
        },
        paragraphs: {
          ar: [
            "فحص دفعة واحدة لا يرى انحرافًا بطيئًا. راقب حجم صفوف يومي مقابل نمط يوم أسبوع، وتوزيع حالات طلب مقابل أسابيع سابقة، وحداثة كل مصدر وسوق، وتغير مخطط أي مصدر. مثال: نسبة مسترد قفزت من 3% إلى 30% ليلًا — إما أزمة منتج حقيقية أو كسر دلالة حالة؛ كلا الاحتمالين يستحق تنبيهًا بسياق ونسب متأثر ومالك، لا اكتشافًا في اجتماع شهري.",
            "عتبات التنبيه تصمم بضجيج مقبول محسوب: تنبيه أسبوعي كاذب يدرب تجاهلًا يقتل الحادث الحقيقي. ابدأ بعتبات واسعة موثقة، راجع تنبيهات شهر، شدد تدريجيًا بدليل. الجدول التالي إشارات مراقبة وردها الأول؛ لاحظ أن كل إشارة بمالك وسياق أثر لا رقم وحيد صارخ.",
          ],
          en: [
            "One batch check cannot see slow drift. Monitor daily row volume versus weekday pattern, order-status distribution versus prior weeks, freshness of each source and mart, and any source schema change. Example: refund ratio jumps 3% to 30% overnight — either a real product crisis or status-semantics break; both deserve a contextual alert with affected lineage and owner, not discovery in a monthly meeting.",
            "Alert thresholds are designed with calculated acceptable noise: a weekly false alert trains ignoring that kills the real incident. Start with wide documented thresholds, review a month of alerts, tighten gradually with evidence. The table lists monitoring signals and first response; each signal has owner and impact context, not a lone screaming number.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: إشارات مراقبة بيانات وردها الأول",
            en: "Decision table: Data observability signals and first response",
          },
          headers: {
            ar: ["الإشارة", "احتمالان", "الرد الأول"],
            en: ["Signal", "Two possibilities", "First response"],
          },
          rows: [
            {
              cellsAr: [
                "حجم صفوف انهار الثلاثاء",
                "عطل إدخال أو إغلاق متجر فعلي",
                "فحص إدخال وحداثة وتنبيه مالك مصدر",
              ],
              cellsEn: [
                "Tuesday row volume collapsed",
                "Ingestion fault or actual store closure",
                "Check ingestion/freshness, alert source owner",
              ],
            },
            {
              cellsAr: [
                "نسبة مسترد قفزت عشرة أضعاف",
                "أزمة منتج أو كسر دلالة حالة",
                "احتواء لوحات متأثرة وتحقق مصدر",
              ],
              cellsEn: [
                "Refund ratio jumped tenfold",
                "Product crisis or status-semantics break",
                "Contain affected dashboards, verify source",
              ],
            },
            {
              cellsAr: [
                "مخطط مصدر تغير ليلًا",
                "ترقية معلنة أو كسر عقد صامت",
                "اختبارات عقد ونسب أثر قبل نشر",
              ],
              cellsEn: [
                "Source schema changed overnight",
                "Announced upgrade or silent contract break",
                "Contract tests and impact lineage before publishing",
              ],
            },
            {
              cellsAr: [
                "حداثة سوق تجاوزت اتفاقية",
                "مرحلة ليلية فاشلة أو بطيئة",
                "سجل منسق وشارة قدم وإعلان مستهلكين",
              ],
              cellsEn: [
                "Mart freshness breached SLA",
                "Failed or slow nightly stage",
                "Orchestrator log, staleness badge, consumer notice",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استجابة حادث جودة بلا ذعر",
          en: "Quality-incident response without panic",
        },
        paragraphs: {
          ar: [
            "حادث جودة يدار بأربع خطوات: كشف بتنبيه سياقي، احتواء بإيقاف نشر أو شارة قدم أو تجميد تفعيل متأثر، إصلاح سبب جذري وملء رجعي أو إعادة بناء من خام، إعلان مستهلكين بما تغير ومتى عاد موثوقًا. فحص جودة بسيط على خام نور — حالات خارج عقد ومبالغ سالبة وتكرار — أصفار وواحد معروف، وهو خط أساسك الصحي الذي تقارن به أي انحراف مستقبلي.",
            "وثّق كل حادث بلا لوم أشخاص: إشارة كاشفة، زمن اكتشاف، أثر، سبب، إصلاح، فحص جديد يمنع تكرارًا صامتًا. حادث بلا فحص وقائي جديد درس مدفوع الثمن أهدرته؛ منظومة ناضجة تزداد اختباراتها من حوادثها لا أعذارها.",
          ],
          en: [
            "A quality incident runs four steps: detect via contextual alert, contain by stopping publishing or staleness badge or freezing affected activation, fix root cause with backfill or rebuild from raw, announce to consumers what changed and when trust returned. A simple quality check on Noor raw — out-of-contract statuses, negative amounts, duplication — gives zeros and one known duplicate, your healthy baseline against which future drift compares.",
            "Document every incident without blaming people: detecting signal, detection time, impact, cause, fix, new check preventing silent recurrence. An incident without a new preventive check is a paid lesson wasted; a mature stack grows tests from its incidents, not excuses.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- خط أساس جودة خام نور (محاكاة sqlite3)\nSELECT SUM(status NOT IN ('completed','pending','refunded')) AS bad_status,\n       SUM(amount < 0) AS negative_amounts,\n       COUNT(*) - COUNT(DISTINCT order_id) AS duplicate_rows\nFROM raw_orders;",
          explanation: {
            ar: "صفر حالات سيئة وصفر مبالغ سالبة وتكرار واحد معروف يعالجه التنظيف. أي تغير عن خط الأساس هذا إشارة مراقبة تستحق سياقًا ومالكًا.",
            en: "Zero bad statuses, zero negative amounts, one known duplicate staging handles. Any change from this baseline is a monitoring signal deserving context and owner.",
          },
          expectedOutput:
            "bad_status | negative_amounts | duplicate_rows\n0          | 0                | 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: تنبيه بلا سياق ضجيج",
            en: "Warning: a context-free alert is noise",
          },
          body: {
            ar: "«فشل فحص» وحده لا يصلح شيئًا. تنبيه مفيد: ماذا كسر، منذ متى، ما المتأثر، من المالك، أين الدليل.",
            en: "'Check failed' alone fixes nothing. A useful alert: what broke, since when, what is affected, who owns it, where is evidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحوص لحظية بلا ذاكرة نمط",
          en: "Mistake: momentary checks with no pattern memory",
        },
        body: {
          ar: "انحراف بطيء وحجم شاذ يفوتان. راقب حداثة وحجمًا وتوزيعًا عبر زمن.",
          en: "Slow drift and anomalous volume are missed. Monitor freshness, volume, distribution over time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبات ضيقة تنتج ضجيجًا أسبوعيًا",
          en: "Mistake: tight thresholds producing weekly noise",
        },
        body: {
          ar: "تجاهل مدرب يقتل حادثًا حقيقيًا. عتبات واسعة أولًا وتشديد بدليل.",
          en: "Trained ignoring kills the real incident. Wide thresholds first, tighten with evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حادث بلا فحص وقائي جديد",
          en: "Mistake: incident with no new preventive check",
        },
        body: {
          ar: "درس مدفوع أهدر وتكرار صامت قادم. كل حادث يولد اختبارًا أو تنبيهًا.",
          en: "Paid lesson wasted, silent recurrence coming. Every incident births a test or alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توقعات جدول عملاء",
          en: "Exercise: customer-table expectations",
        },
        prompt: {
          ar: "اكتب توقعات Great Expectations لعملاء: مفتاح فريد، بريد غير فارغ بصيغة معقولة، مدينة ضمن قائمة خدمة.",
          en: "Write Great Expectations for customers: unique key, non-null plausible email, city in served list.",
        },
        requirements: {
          ar: ["توقعات مقروءة لمالك أعمال.", "عتبة أو قائمة مبررة لكل توقع."],
          en: [
            "Expectations readable by a business owner.",
            "Justified threshold or list per expectation.",
          ],
        },
        hint: {
          ar: "صيغة بريد تقريبية تكفي لالتقاط كسر واضح لا تحقق كامل.",
          en: "Approximate email format suffices to catch clear breakage, not full verification.",
        },
        solution: {
          language: "python",
          code: "# توقعات عملاء نور (تمرين محلول)\nexpect_column_values_to_be_unique('customer_id')\nexpect_column_values_to_not_be_null('email')\nexpect_column_values_to_match_regex('email', r'^[^@]+@[^@]+$')\nexpect_column_values_to_be_in_set('city', ['Cairo','Riyadh','Dubai'])",
          explanation: {
            ar: "توقعات بلغة مشتركة تعني مالك أعمال يشارك تعريف الجودة لا يتلقاها.",
            en: "Shared-language expectations mean the business owner co-defines quality, not receives it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة استجابة حادث توزيع",
          en: "Exercise: distribution-incident response plan",
        },
        prompt: {
          ar: "نسبة مسترد قفزت 3% إلى 30% ليلًا. اكتب كشفًا واحتواء وإصلاحًا وإعلانًا وفحصًا وقائيًا.",
          en: "Refund ratio jumped 3% to 30% overnight. Write detect, contain, fix, announce, preventive check.",
        },
        requirements: {
          ar: [
            "أربع خطوات استجابة كاملة بمالكين.",
            "فحص وقائي جديد مذكور صراحة.",
          ],
          en: [
            "Four complete response steps with owners.",
            "New preventive check stated explicitly.",
          ],
        },
        hint: {
          ar: "احتوِ لوحات وتفعيلًا قبل معرفة سبب كامل.",
          en: "Contain dashboards and activation before full cause is known.",
        },
        solution: {
          language: "bash",
          code: "cat > incident-plan.txt <<'EOF'\ndetect: distribution alert with lineage + owner\ncontain: staleness badge, freeze refund-based activation\nfix: verify source semantics vs product crisis; backfill if break\nannounce: affected dashboards, corrected numbers, trust restored\nprevent: refund-ratio distribution check with documented threshold\nEOF\ncat incident-plan.txt",
          explanation: {
            ar: "استجابة مرتبة تحمي مستهلكين أثناء التحقق لا بعده فقط.",
            en: "Ordered response protects consumers during verification, not only after.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جودة أبعاد مقاسة: اكتمال ودقة وحداثة واتساق وتفرد وصلاحية.",
      "توقعات مقروءة لغة مشتركة بين مهندس ومالك أعمال.",
      "مراقبة عبر زمن: حداثة وحجم وتوزيع ومخطط ونسب أثر.",
      "تنبيه بسياق ومالك وعتبة مدروسة أو ضجيج يتجاهل.",
      "حادث يدار كشفًا واحتواء وإصلاحًا وإعلانًا وفحصًا وقائيًا.",
    ],
    takeawaysEn: [
      "Quality is measured dimensions: completeness, accuracy, freshness, consistency, uniqueness, validity.",
      "Readable expectations are shared language between engineer and business owner.",
      "Monitoring over time: freshness, volume, distribution, schema, impact lineage.",
      "Contextual alert with owner and considered threshold, or ignored noise.",
      "Incidents run detect, contain, fix, announce, preventive check.",
    ],
    glossary: [
      {
        term: "التوقع (Expectation)",
        definition: {
          ar: "فحص جودة مقروء بشريًا على دفعة بيانات.",
          en: "A human-readable quality check on a data batch.",
        },
      },
      {
        term: "مراقبة البيانات (Data Observability)",
        definition: {
          ar: "إشارات مستمرة لحداثة وحجم وتوزيع ومخطط وأثر.",
          en: "Continuous signals for freshness, volume, distribution, schema, impact.",
        },
      },
      {
        term: "الانحراف (Drift)",
        definition: {
          ar: "تغير بطيء في حجم أو توزيع عبر زمن.",
          en: "Slow change in volume or distribution over time.",
        },
      },
      {
        term: "الاحتواء (Containment)",
        definition: {
          ar: "إيقاف نشر أو تجميد تفعيل متأثر أثناء إصلاح.",
          en: "Stopping publishing or freezing affected activation during repair.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قيم صحية معروفة تقارن بها انحرافات مستقبلية.",
          en: "Known healthy values against which future drift compares.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# جودة نور: bad_status=0 negative=0 duplicates=1 known\n# monitor freshness/volume/distribution/schema with owner alerts",
    quiz: [
      {
        questionAr:
          "نسبة مسترد قفزت 3% إلى 30% ليلًا بلا تنبيه حتى اجتماع شهري. غياب ماذا؟",
        questionEn:
          "Refund ratio jumped 3% to 30% overnight, no alert until monthly meeting. Missing what?",
        optionsAr: [
          "مراقبة توزيع عبر زمن بتنبيه سياقي",
          "ألوان لوحة أجمل تجعل قفزة المسترد تبدو طبيعية ومبهجة للإدارة",
          "اجتماعات أسبوعية أطول لمراجعة كل رقم يدويًا دون أي أتمتة مراقبة",
          "حذف عمود الحالة من كل الجداول حتى لا تقفز نسبه مستقبلًا أبدًا",
        ],
        optionsEn: [
          "Distribution monitoring over time with contextual alert",
          "Prettier dashboard colours making the refund jump look natural and cheerful",
          "Longer weekly meetings manually reviewing every number with no monitoring automation",
          "Deleting the status column everywhere so its ratios never jump again",
        ],
        answer: 0,
        explanationAr: "فحص لحظي لا يرى انحراف توزيع؛ ذاكرة نمط وتنبيه يريانه.",
        explanationEn:
          "Momentary checks miss distribution drift; pattern memory and alerts see it.",
      },
      {
        questionAr: "قيمة توقعات Great Expectations المقروءة بشريًا؟",
        questionEn: "Value of human-readable Great Expectations expectations?",
        optionsAr: [
          "إلغاء حاجة أي اختبار آخر في dbt أو إدخال أو عقود بيانات نهائيًا",
          "لغة جودة مشتركة بين مهندس ومالك أعمال",
          "ضمان دقة كل قيمة مستقبلية تلقائيًا دون أي مراقبة أو مالك مسؤول",
          "استبدال المستودع والنماذج كلها بملفات توقعات فقط دون بيانات فعلية",
        ],
        optionsEn: [
          "Removing need for any other dbt, ingestion, or contract tests forever",
          "Shared quality language between engineer and business owner",
          "Guaranteeing every future value's accuracy automatically with no monitoring or owner",
          "Replacing warehouse and models entirely with expectation files and no actual data",
        ],
        answer: 1,
        explanationAr:
          "مالك يقرأ توقعًا ويعترض عتبته يشارك تعريف جودة لا يتلقاها.",
        explanationEn:
          "An owner reading and disputing thresholds co-defines quality rather than receiving it.",
      },
      {
        questionAr: "تنبيهات كاذبة أسبوعية والفريق يتجاهلها. إصلاح منهجي؟",
        questionEn:
          "Weekly false alerts and the team ignores them. Methodical fix?",
        optionsAr: [
          "تنبيهات أكثر عددًا وأعلى صوتًا حتى يستحيل تجاهل أي منها أبدًا",
          "إلغاء كل مراقبة جودة والعودة لاكتشاف حوادث في اجتماعات شهرية",
          "عتبات أوسع وسياق ومراجعة وتشديد بدليل",
          "لوم الفريق علنًا على التجاهل دون تغيير عتبات أو سياق أي تنبيه",
        ],
        optionsEn: [
          "More numerous louder alerts so none can ever be ignored",
          "Cancelling all quality monitoring, returning to monthly-meeting discovery",
          "Wider thresholds, context, review, evidence-based tightening",
          "Publicly blaming the team for ignoring without changing thresholds or context",
        ],
        answer: 2,
        explanationAr: "ضجيج يدرب عمى؛ عتبة وسياق ومراجعة يعيدان قيمة إشارة.",
        explanationEn:
          "Noise trains blindness; thresholds, context, and review restore signal value.",
      },
      {
        questionAr: "حادث جودة أصلح دون فحص وقائي جديد. الحكم؟",
        questionEn:
          "A quality incident fixed with no new preventive check. Verdict?",
        optionsAr: [
          "إغلاق مثالي لأن الإصلاح وحده يكفي دائمًا دون أي وقاية مستقبلية",
          "نضج تشغيلي لأن الفحوص الجديدة تزيد ضجيج تنبيهات بلا أي فائدة",
          "دليل أن الحادث كان فريدًا كونيًا لن يتكرر بأي شكل مشابه أبدًا",
          "درس مدفوع أهدر؛ تكرار صامت مرجح",
        ],
        optionsEn: [
          "Perfect closure because fixing alone always suffices without future prevention",
          "Operational maturity because new checks only add alert noise with no benefit",
          "Proof the incident was cosmically unique and will never recur similarly",
          "Paid lesson wasted; silent recurrence likely",
        ],
        answer: 3,
        explanationAr: "منظومة ناضجة تزداد اختباراتها من حوادثها لا أعذارها.",
        explanationEn:
          "A mature stack grows tests from its incidents, not excuses.",
      },
    ],
  },
  {
    slug: "bi-metabase-looker-dashboards",
    titleAr: "ذكاء الأعمال واللوحات (BI Dashboards): Metabase وLooker من الصفر",
    titleEn:
      "Business Intelligence and Dashboards: Metabase and Looker from Zero",
    summaryAr:
      "أسواق موثوقة بلا عرض لا قرار. تتعلم بناء لوحات ذكاء أعمال (Business Intelligence) تجيب أسئلة لا تزين جدرانًا، وتقارن Metabase مفتوح المصدر بـLooker وطبقته الدلالية، وتصمم لوحة مبيعات نور بمقاييس معرّفة وحداثة مرئية وصلاحيات.",
    summaryEn:
      "Trusted marts without presentation make no decisions. You learn building BI dashboards that answer questions, not decorate walls, compare open-source Metabase with Looker and its semantic layer, and design Noor's sales dashboard with defined metrics, visible freshness, and permissions.",
    duration: "75 دقيقة",
    source: "https://www.metabase.com/docs/latest/",
    prerequisitesAr: [
      "أسواق dbt موثوقة من الوحدة الثانية ومراقبة جودة.",
      "مقاييس إيراد ومتوسط قيمة طلب وقيمة عميل بتعريفاتها.",
    ],
    prerequisitesEn: [
      "Trusted dbt marts from unit two and quality monitoring.",
      "Revenue, AOV, and customer-value metrics with definitions.",
    ],
    objectivesAr: [
      "تصميم لوحة بسؤال قرار لكل رسم ومالك لكل مقياس.",
      "مقارنة Metabase وLooker بمعايير كلفة ودلالة وحوكمة.",
      "بناء استعلام لوحة فوق سوق لا خام بتعريف مقياس واحد.",
      "إظهار حداثة وتعريف ومالك بجانب كل رقم مهم.",
      "ضبط صلاحيات لوحة ومشاركة دون تسريب بيانات حساسة.",
    ],
    objectivesEn: [
      "Design a dashboard with a decision question per chart and owner per metric.",
      "Compare Metabase and Looker on cost, semantics, governance.",
      "Build a dashboard query over a mart, not raw, with one metric definition.",
      "Show freshness, definition, and owner beside every important number.",
      "Configure dashboard permissions and sharing without leaking sensitive data.",
    ],
    explanationAr: [
      "لوحة ذكاء أعمال (BI Dashboard) واجهة قرار لا معرض رسوم. كل رسم يجب أن يجيب سؤالًا يغير فعلًا: هل إيراد اليوم على مسار هدف؟ أي مدينة أو قناة تقود نموًا أو هبوطًا؟ هل متوسط قيمة الطلب يتدهور؟ رسم بلا قرار مرتبط زخرفة تستهلك انتباهًا وكلفة استعلام. ابدأ لوحتك من قرارات مستخدميها وترددها — مدير يومي يحتاج نبضًا، وفريق تسويق أسبوعي يحتاج قنوات، وإدارة شهرية تحتاج اتجاهًا وهدفًا — ثم اختر مقاييس من أسواق موثوقة بتعريفات مكتوبة، لا استعلامات خام مرتجلة داخل أداة العرض تعيد تعريف إيراد بصمت.",
      "أداتان بفلسفتين. Metabase مفتوح المصدر سهل البدء: أسئلة بصرية وSQL، لوحات ومشاركة، استضافة ذاتية أو سحابية، مناسب فرق صغيرة ومتوسطة تريد قيمة سريعة. Looker من Google بطبقة دلالية (Semantic Layer) اسمها LookML تعرّف مقاييس وأبعادًا مركزيًا في كود مراجع، فيبني مستخدمون استكشافات بتعريفات موحدة محوكمة، مناسب مؤسسات كبيرة بتعقيد تعريفات وصلاحيات. تحقق من عروض وأسعار وميزات حالية رسميًا عند قرار؛ المفاهيم الثابتة هنا تعريف مقياس واحد وحوكمة وصلاحيات وحداثة مرئية أيًا كانت الأداة. الدرس التالي يفصل الطبقة الدلالية نفسها.",
      "ثقة اللوحة تفاصيل مرئية: حداثة بيانات بشارة وقت آخر تحديث، تعريف مقياس عند تمرير أو رابط توثيق، مالك يجيب سؤال رقم، وصلاحيات تمنع تسريب هامش أو رواتب أو بيانات عميل لمن لا يحتاجها. مشاركة رابط عام للوحة حساسة حادث أمني لا كرم معلوماتي. وكلفة لوحة استعلاماتها: رسوم كثيرة تحدث كل دقيقة على أسواق ضخمة فاتورة مستودع صامتة؛ حدّث بتردد قرار المستخدم لا أسرع ممكن، وخزّن نتائج مؤقتًا (Cache) حيث يناسب. لوحة سريعة موثوقة محدودة الصلاحيات منتج؛ لوحة بطيئة غامضة مفتوحة للجميع مخاطرة مزخرفة.",
    ],
    explanationEn: [
      "A BI dashboard is a decision interface, not a chart gallery. Every chart must answer a question that changes an action: is today's revenue on target track? Which city or channel drives growth or decline? Is AOV deteriorating? A chart with no linked decision is decoration consuming attention and query cost. Start your dashboard from users' decisions and cadence — a daily manager needs pulse, weekly marketing needs channels, monthly executives need trend and target — then choose metrics from trusted marts with written definitions, not improvised raw queries inside the BI tool silently redefining revenue.",
      "Two tools, two philosophies. Metabase is open source and easy to start: visual questions and SQL, dashboards and sharing, self-hosted or cloud, fit for small and mid-size teams wanting fast value. Looker from Google has a semantic layer called LookML defining metrics and dimensions centrally in reviewed code, so users build explorations with unified governed definitions, fit for large enterprises with definition and permission complexity. Verify current offerings, pricing, and features officially at decision time; durable concepts here are one metric definition, governance, permissions, and visible freshness whatever the tool. The next lesson details the semantic layer itself.",
      "Dashboard trust is visible detail: data freshness badge with last-update time, metric definition on hover or docs link, an owner answering number questions, and permissions preventing margin, salary, or customer data leaking to those not needing it. Publicly sharing a sensitive dashboard link is a security incident, not information generosity. Dashboard cost is its queries: many charts refreshing every minute over huge marts are a silent warehouse bill; refresh at user decision cadence, not fastest possible, and cache results where fitting. A fast, trusted, permission-scoped dashboard is a product; a slow, opaque, open-to-all dashboard is decorated risk.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — لوحة مبيعات نور بثلاثة أسئلة قرار",
          en: "From zero: an easy example first — Noor sales dashboard with three decision questions",
        },
        paragraphs: {
          ar: [
            "مثال سهل: لوحة مبيعات بثلاثة رسوم قرار فقط. إيراد يومي مقابل هدف لمدير يومي، إيراد بمدينة لقرار توسع، ومتوسط قيمة طلب باتجاه لقرار تسعير وعروض. كل رسم بسؤال ومالك وتعريف وحداثة. ثلاثة أسئلة تجاب بثقة تتفوق على ثلاثين رسمًا يتأملها الجميع ولا يتصرف بناء عليها أحد.",
            "استعلام رسم المدينة فوق سوق لا خام: دبي 200 والقاهرة 120 والرياض 80 من حقائق وبعد عملاء. إن احتاج رسم منطقًا جديدًا فمكانه نموذج dbt مختبَر يغذّي كل لوحة، لا حساب مخفي داخل رسم واحد يختلف عن جاره.",
          ],
          en: [
            "Easy example: a sales dashboard with only three decision charts. Daily revenue versus target for a daily manager, revenue by city for an expansion decision, and AOV trend for pricing/promotion decisions. Each chart with question, owner, definition, freshness. Three confidently answered questions beat thirty charts everyone contemplates and nobody acts on.",
            "The city chart query runs over the mart, not raw: Dubai 200, Cairo 120, Riyadh 80 from facts and customer dimension. If a chart needs new logic, its place is a tested dbt model feeding every dashboard, not a hidden calculation inside one chart differing from its neighbour.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- رسم إيراد بمدينة فوق سوق موثوق (محاكاة ناتج)\n-- مصدر: fct_orders + dim_customers، تعريف: مكتمل فقط\nSELECT city, SUM(revenue_amount) AS revenue\nFROM fct_orders JOIN dim_customers USING (customer_id)\nGROUP BY city ORDER BY revenue DESC;",
          explanation: {
            ar: "ناتج معروف يطابق أسواق الوحدة الثانية: دبي 200، قاهرة 120، رياض 80. تعريف وحداثة ومالك يظهرون بجانب الرسم في اللوحة الحقيقية.",
            en: "Known output matching unit-two marts: Dubai 200, Cairo 120, Riyadh 80. Definition, freshness, and owner display beside the chart in the real dashboard.",
          },
          expectedOutput: "Dubai 200.0 | Cairo 120.0 | Riyadh 80.0",
        },
      },
      {
        title: {
          ar: "Metabase أم Looker؟ قرار حوكمة وكلفة",
          en: "Metabase or Looker? Governance and cost decision",
        },
        paragraphs: {
          ar: [
            "قارن بتعقيد تعريفات وصلاحيات ومهارات فريق وكلفة كلية لا بسعر ترخيص وحده. فريق صغير بمقاييس قليلة واضحة يبدأ Metabase بسرعة ويستثمر في أسواق وتعريفات؛ مؤسسة بمئات مستخدمين وتعريفات متنازعة وصلاحيات صفوف معقدة تستفيد طبقة Looker الدلالية وحوكمتها. أداة قوية بلا تعريفات منضبطة تنتج فوضى أسرع فقط.",
            "مهما اخترت افرض قواعد لوحات: مصدر سوق معتمد فقط، تعريف ومالك وحداثة مرئية، صلاحيات أقل امتياز، تحديث بتردد قرار، ومراجعة دورية لحذف لوحات مهجورة. كتالوج لوحات مهجورة بلا مالكين مقبرة ثقة تشبه كتالوج جداول مهجورًا حذرنا منه.",
          ],
          en: [
            "Compare by definition/permission complexity, team skills, and total cost, not licence price alone. A small team with few clear metrics starts Metabase fast and invests in marts and definitions; an enterprise with hundreds of users, disputed definitions, and complex row permissions benefits from Looker's semantic layer and governance. A powerful tool without disciplined definitions only produces chaos faster.",
            "Whatever you choose, enforce dashboard rules: certified mart sources only, visible definition/owner/freshness, least-privilege permissions, decision-cadence refresh, periodic review deleting abandoned dashboards. A catalog of abandoned ownerless dashboards is a trust graveyard like the abandoned table catalog we warned against.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار أداة ذكاء أعمال",
            en: "Decision table: Choosing a BI tool",
          },
          headers: {
            ar: ["الحالة", "الميل", "المبرر"],
            en: ["Situation", "Lean", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير قيمة سريعة وميزانية محدودة",
                "Metabase",
                "مفتوح وسهل بدء واستضافة مرنة",
              ],
              cellsEn: [
                "Small team, fast value, limited budget",
                "Metabase",
                "Open, easy start, flexible hosting",
              ],
            },
            {
              cellsAr: [
                "مؤسسة تعريفات متنازعة وصلاحيات معقدة",
                "Looker",
                "طبقة دلالية مركزية وحوكمة ناضجة",
              ],
              cellsEn: [
                "Enterprise, disputed definitions, complex permissions",
                "Looker",
                "Central semantic layer, mature governance",
              ],
            },
            {
              cellsAr: [
                "مقاييس قليلة واضحة وأسواق قوية",
                "أي أداة منضبطة",
                "التعريف والمالك أهم من الشعار",
              ],
              cellsEn: [
                "Few clear metrics, strong marts",
                "Either disciplined tool",
                "Definition and owner matter more than logo",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة بمشاركة واسعة",
                "الأقوى صلاحيات ومراجعة",
                "تسريب لوحة حادث أمني لا كرم",
              ],
              cellsEn: [
                "Sensitive data, wide sharing",
                "Strongest permissions/audit",
                "Dashboard leak is a security incident, not generosity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حداثة وصلاحيات وكلفة تحديث",
          en: "Freshness, permissions, and refresh cost",
        },
        paragraphs: {
          ar: [
            "لوحة بلا شارة حداثة تعرض أمس بثقة اليوم. اعرض آخر تحديث ناجح وحالة اتفاقية حداثة بجانب عنوان اللوحة، واربط تعريف كل مقياس بتوثيق dbt أو طبقة دلالية. صلاحيات بمجموعات أدوار لا أفراد متناثرين، ومراجعة ربع سنوية لمن يرى هامشًا وبيانات عميل. أمن اللوحة جزء من جودة منتجها لا إضافة لاحقة بعد تسريب.",
            "كلفة تحديث احسبها: رسوم لوحة تنفيذية تحدث كل دقيقة على سوق ضخم قد تكلف مستودعًا أكثر من قيمتها إن قرارها شهري. حدّث عند جاهزية بيانات ليلية وافتح عند طلب مع تخزين مؤقت، وقس استعلامات لوحات ثقيلة كما تقيس نماذج. رقم سريع قديم بشارة صادقة أفضل من رقم لحظي غامض بفاتورة صادمة.",
          ],
          en: [
            "A dashboard without a freshness badge presents yesterday with today's confidence. Show last successful update and freshness-SLA status beside the dashboard title, link each metric definition to dbt docs or the semantic layer. Permissions by role groups, not scattered individuals, with quarterly review of who sees margin and customer data. Dashboard security is part of product quality, not a post-leak addition.",
            "Calculate refresh cost: executive charts refreshing every minute over a huge mart may cost more warehouse than their value if the decision is monthly. Refresh at nightly data readiness and on open with caching; measure heavy dashboard queries as you measure models. An honestly badged slightly old number beats a mysterious real-time number with a shocking bill.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بطاقة ثقة لوحة مبيعات نور (توضيحي)\n# updated: 2026-01-04 07:00, freshness SLA: met\n# revenue definition: completed orders only, deduped\n# owner: analytics team; source: fct_orders mart\n# permissions: sales + management roles only",
          explanation: {
            ar: "خمسة أسطر ثقة بجانب أرقام: حداثة وتعريف ومالك ومصدر وصلاحيات. غياب أي منها سؤال يجب أن يسأله قارئ لوحة ناضج.",
            en: "Five trust lines beside numbers: freshness, definition, owner, source, permissions. Missing any is a question a mature dashboard reader should ask.",
          },
          expectedOutput:
            "dashboard trust card: freshness definition owner source permissions",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: رسم بلا قرار زخرفة",
            en: "Rule: a chart without a decision is decoration",
          },
          body: {
            ar: "لكل رسم اكتب قراره ومالكه وتردد مراجعته. رسم لا يغير فعلًا احذفه ووفّر انتباهًا وكلفة استعلام.",
            en: "For each chart write its decision, owner, and review cadence. A chart changing no action: delete it, save attention and query cost.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق مقياس مخفي داخل رسم",
          en: "Mistake: metric logic hidden inside a chart",
        },
        body: {
          ar: "تعريفات تتكاثر وتتنازع. منطق في سوق أو طبقة دلالية مختبَرة موثقة.",
          en: "Definitions multiply and dispute. Logic in a tested documented mart or semantic layer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة حساسة برابط عام",
          en: "Mistake: sensitive dashboard via public link",
        },
        body: {
          ar: "تسريب هامش أو عميل حادث أمني. صلاحيات أدوار ومراجعة دورية.",
          en: "Margin or customer leak is a security incident. Role permissions and periodic review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث لحظي لقرار شهري",
          en: "Mistake: real-time refresh for a monthly decision",
        },
        body: {
          ar: "فاتورة مستودع بلا قيمة قرار. حدّث بتردد القرار وخزّن مؤقتًا.",
          en: "Warehouse bill with no decision value. Refresh at decision cadence, cache.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم لوحة قرارات",
          en: "Exercise: design a decision dashboard",
        },
        prompt: {
          ar: "صمم لوحة متجر بثلاثة رسوم: سؤال قرار ومالك وتعريف مقياس وحداثة وتردد مراجعة لكل رسم.",
          en: "Design a store dashboard with three charts: decision question, owner, metric definition, freshness, review cadence per chart.",
        },
        requirements: {
          ar: ["ثلاثة رسوم قرار لا زخرفة.", "تعريف ومالك وحداثة لكل رقم."],
          en: [
            "Three decision charts, no decoration.",
            "Definition, owner, freshness per number.",
          ],
        },
        hint: {
          ar: "ابدأ من قرار مستخدم وتردده لا من رسم جميل.",
          en: "Start from user decision and cadence, not a pretty chart.",
        },
        solution: {
          language: "bash",
          code: "cat > dashboard-design.txt <<'EOF'\n1 daily revenue vs target | manager daily | completed only\n2 revenue by city | expansion monthly | fct+dim, owner analytics\n3 AOV trend | pricing weekly | revenue/completed orders\nfreshness badge + definition links + role permissions on all\nEOF\ncat dashboard-design.txt",
          explanation: {
            ar: "لوحة قرارات موثقة الثقة تتفوق على معرض رسوم مجهول الملكية.",
            en: "A documented-trust decision dashboard beats an ownerless chart gallery.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر أداة BI وبرر",
          en: "Exercise: choose a BI tool and justify",
        },
        prompt: {
          ar: "اختر Metabase أو Looker لشركتين: ناشئة صغيرة، ومؤسسة بتعريفات متنازعة وصلاحيات معقدة. برر وتحقق رسميًا مما ستفحصه.",
          en: "Choose Metabase or Looker for two companies: small startup, and enterprise with disputed definitions and complex permissions. Justify and state official verification.",
        },
        requirements: {
          ar: [
            "اختيار متمايز لكل حالة بمعايير.",
            "تحقق رسمي من أسعار وميزات مذكور.",
          ],
          en: [
            "Distinct choice per case with criteria.",
            "Official price/feature verification stated.",
          ],
        },
        hint: {
          ar: "تعقيد تعريفات وصلاحيات ومهارات فريق تحسم.",
          en: "Definition/permission complexity and team skills decide.",
        },
        solution: {
          language: "bash",
          code: "cat > bi-choices.txt <<'EOF'\nstartup small -> Metabase: fast value, open, flexible hosting\nenterprise disputed definitions -> Looker: semantic layer governance\nboth: verify current pricing/features in official docs\nEOF\ncat bi-choices.txt",
          explanation: {
            ar: "قرار أداة بمعايير حالة لا حماس شعار أو سعر ترخيص وحده.",
            en: "Tool decision by case criteria, not logo enthusiasm or licence price alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لوحة واجهة قرار؛ رسم بلا فعل يغيره زخرفة تحذف.",
      "Metabase قيمة سريعة مفتوحة، Looker حوكمة دلالية مؤسسية.",
      "مصدر لوحة سوق معتمد وتعريف مقياس واحد لا خام مرتجل.",
      "حداثة وتعريف ومالك وصلاحيات مرئية بجانب كل رقم مهم.",
      "تحديث بتردد قرار لا أسرع ممكن؛ كلفة لوحة استعلاماتها.",
    ],
    takeawaysEn: [
      "Dashboard is a decision interface; a chart changing no action is deleted decoration.",
      "Metabase: fast open value. Looker: enterprise semantic governance.",
      "Dashboard source is a certified mart, one metric definition, not improvised raw.",
      "Freshness, definition, owner, permissions visible beside important numbers.",
      "Refresh at decision cadence, not fastest possible; dashboard cost is its queries.",
    ],
    glossary: [
      {
        term: "ذكاء الأعمال (Business Intelligence)",
        definition: {
          ar: "عرض مقاييس ولوحات لدعم قرارات أعمال.",
          en: "Presenting metrics and dashboards to support business decisions.",
        },
      },
      {
        term: "اللوحة (Dashboard)",
        definition: {
          ar: "واجهة رسوم ومقاييس تجيب أسئلة قرار بتردد معين.",
          en: "Chart/metric interface answering decision questions at a cadence.",
        },
      },
      {
        term: "شارة الحداثة (Freshness Badge)",
        definition: {
          ar: "عرض آخر تحديث ناجح وحالة اتفاقية حداثة بجانب أرقام.",
          en: "Showing last successful update and SLA status beside numbers.",
        },
      },
      {
        term: "صلاحيات الأدوار (Role Permissions)",
        definition: {
          ar: "منح رؤية حسب دور وظيفي لا أفراد متناثرين.",
          en: "Granting visibility by job role, not scattered individuals.",
        },
      },
      {
        term: "التخزين المؤقت (Cache)",
        definition: {
          ar: "حفظ نتائج استعلام لإعادة عرض سريعة رخيصة.",
          en: "Storing query results for fast cheap redisplay.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- لوحة نور: revenue by city from mart\n-- Dubai 200 Cairo 120 Riyadh 80, freshness badge shown",
    quiz: [
      {
        questionAr: "رسم جميل لا يغير أي قرار ولا مالك له. الحكم؟",
        questionEn:
          "A beautiful chart changing no decision with no owner. Verdict?",
        optionsAr: [
          "زخرفة تحذف وتوفر انتباهًا وكلفة",
          "أصل استراتيجي يجب تكثير أمثاله في كل لوحة إدارة مستقبلية دائمًا",
          "دليل نضج BI لأن كثرة الرسوم تعني عمق تحليل بلا أي شك منطقي",
          "مقياس رسمي ما دام ألوانه متناسقة مع هوية الشركة البصرية المعتمدة",
        ],
        optionsEn: [
          "Decoration to delete, saving attention and cost",
          "Strategic asset to multiply in every future executive dashboard always",
          "Proof of BI maturity because many charts mean deep analysis undoubtedly",
          "Official metric as long as colours match approved brand identity",
        ],
        answer: 0,
        explanationAr:
          "لوحة واجهة قرار؛ ما لا يغير فعلًا يستهلك انتباهًا واستعلامًا.",
        explanationEn:
          "Dashboard is a decision interface; what changes no action consumes attention and queries.",
      },
      {
        questionAr: "مؤسسة تعريفات مقاييس متنازعة وصلاحيات معقدة. ميل أداة؟",
        questionEn:
          "Enterprise with disputed metric definitions and complex permissions. Tool lean?",
        optionsAr: [
          "جداول شخصية لكل محلل بتعريفه الخاص حتى يستقل الجميع تمامًا",
          "Looker لطبقته الدلالية وحوكمته",
          "لوحات عامة بروابط مفتوحة لتقليل نزاع صلاحيات بلا أي حوكمة",
          "حذف كل المقاييس المتنازعة وعدم قياس أي شيء حتى يتفق الجميع",
        ],
        optionsEn: [
          "Personal spreadsheets per analyst with own definitions for full independence",
          "Looker for its semantic layer and governance",
          "Public open-link dashboards to reduce permission disputes with no governance",
          "Deleting all disputed metrics and measuring nothing until everyone agrees",
        ],
        answer: 1,
        explanationAr: "تعريف مركزي محوكم يعالج نزاع تعريفات وصلاحيات مؤسسيًا.",
        explanationEn:
          "Central governed definitions address enterprise definition and permission disputes.",
      },
      {
        questionAr: "لوحة تعرض أرقام أمس بلا شارة حداثة. الخطر؟",
        questionEn:
          "A dashboard presents yesterday's numbers with no freshness badge. Danger?",
        optionsAr: [
          "لا خطر لأن الأرقام القديمة تصبح صحيحة تلقائيًا مع مرور الوقت عليها",
          "ألوان اللوحة ستبهت تلقائيًا لتنبه المستخدمين دون أي إعداد تقني",
          "قرار بثقة اليوم على بيانات قديمة صامتًا",
          "المستودع سيعلن القدم بنفسه في اجتماع الإدارة القادم حتمًا دائمًا",
        ],
        optionsEn: [
          "No danger because old numbers become correct automatically over time",
          "Dashboard colours fade automatically alerting users with no configuration",
          "Deciding with today's confidence on silently stale data",
          "The warehouse will announce staleness itself at the next executive meeting",
        ],
        answer: 2,
        explanationAr: "حداثة مرئية جزء ثقة رقم؛ غيابها كذب صامت بالسياق.",
        explanationEn:
          "Visible freshness is part of number trust; its absence is silent contextual falsehood.",
      },
      {
        questionAr: "لوحة قرار شهري تحدث كل دقيقة على سوق ضخم. المشكلة؟",
        questionEn:
          "Monthly-decision dashboard refreshing every minute over a huge mart. Problem?",
        optionsAr: [
          "الأرقام تصبح أدق رياضيًا كل دقيقة بفضل تكرار الحساب نفسه مرارًا",
          "المستخدمون سيتخذون قرارات شهرية كل دقيقة تلقائيًا بفضل التحديث",
          "الصلاحيات تتحسن تلقائيًا مع كثرة تحديث رسوم اللوحة التنفيذية",
          "كلفة مستودع بلا قيمة قرار مقابلة",
        ],
        optionsEn: [
          "Numbers become mathematically more accurate by recomputing repeatedly",
          "Users will automatically make monthly decisions every minute from refreshing",
          "Permissions improve automatically with frequent executive chart refreshes",
          "Warehouse cost with no corresponding decision value",
        ],
        answer: 3,
        explanationAr: "تردد تحديث يطابق تردد قرار؛ أسرع ممكن فاتورة لا قيمة.",
        explanationEn:
          "Refresh cadence matches decision cadence; fastest possible is bill, not value.",
      },
    ],
  },
];
