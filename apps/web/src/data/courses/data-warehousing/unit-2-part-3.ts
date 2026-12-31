import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "change-data-capture-cdc",
    titleAr:
      "التقاط تغييرات البيانات (Change Data Capture, CDC): إدراج وتحديث وحذف",
    titleEn: "Change Data Capture (CDC): Inserts, Updates, and Deletes",
    summaryAr:
      "حين يحدث المصدر صفوفًا قديمة ويحذفها بلا وقت تحديث موثوق، تفوت العلامة المائية الحقيقة. CDC يلتقط كل تغيير من سجل معاملات المصدر (Transaction Log) بترتيبه: إدراج وتحديث وحذف، فيصل المستودع مرآة أمينة. تتعلم أنماطه وتطبيقه على أبعاد SCD وحقائق، ومخاطر الحذف والترتيب.",
    summaryEn:
      "When the source updates and deletes old rows with no trustworthy update time, the watermark misses truth. CDC captures every change from the source transaction log in order — insert, update, delete — making the warehouse a faithful mirror. Learn its patterns, applying it to SCD dimensions and facts, and delete and ordering risks.",
    duration: "90 دقيقة",
    source:
      "https://debezium.io/documentation/reference/stable/architecture.html",
    prerequisitesAr: [
      "الدرس السابق: التحميل التزايدي وحدود العلامة المائية.",
      "فكرة سجل معاملات قاعدة البيانات بعمومها.",
    ],
    prerequisitesEn: [
      "Previous lesson: incremental loading and watermark limits.",
      "A general idea of a database transaction log.",
    ],
    objectivesAr: [
      "شرح لماذا يفوت التزايدي بالعلامة تحديثات وحذفًا صامتًا.",
      "وصف CDC من سجل المعاملات بأدوات مثل Debezium وموضعه من التجهيز.",
      "تطبيق أحداث تغيير على بُعد SCD2 وحقائق بترتيب صحيح.",
      "التعامل مع الحذف في المستودع: حذف فعلي أم علم حذف وتاريخ.",
    ],
    objectivesEn: [
      "Explain why watermark incrementals miss silent updates and deletes.",
      "Describe log-based CDC with tools like Debezium and its place before staging.",
      "Apply change events to an SCD2 dimension and facts in correct order.",
      "Handle deletes in the warehouse: physical delete or delete flag with history.",
    ],
    explanationAr: [
      "التقاط تغييرات البيانات (Change Data Capture, CDC) تقنية تسجيل كل تغيير يحدث في مصدر: إدراج صف، تحديث عمود، حذف صف، بترتيب حدوثه وقيمه قبل وبعد. أنضج أنماطه قراءة سجل المعاملات (Transaction Log) الذي تكتبه قاعدة البيانات أصلًا لضمان متانتها، بأدوات مثل Debezium تنشر الأحداث إلى Kafka أو ملفات، فلا عبء استعلام على المصدر ولا فوات تحديث صامت. أنماط أبسط: أعمدة وقت تحديث وعلم حذف يديرها التطبيق، أو مقارنة لقطات دورية، وكلها أضعف ضمانًا من السجل.",
      "لماذا تحتاجه؟ علامة مائية على معرف تلتقط الإدراجات الجديدة وتفوت تحديث مدينة عميل قديم وحذف طلب ملغى، فينحرف المستودع عن المصدر بصمت حتى تكشفه مطابقة بعد شهور. CDC يصلح هذا: حدث تحديث مدينة يغذي رقصة SCD2 إغلاقًا وفتحًا، وحدث حذف طلب يزيل حقيقته أو يعلمها محذوفة بحسب سياسة التاريخ. وترتيب الأحداث مقدس: تطبيق تحديث قبل إدراجه أو حذف قبل تحديثه يفسد الحالة، لذلك تحمل الأحداث رقم تسلسل سجل (Log Sequence Number) يطبق بترتيبه.",
      "قرار الحذف في المستودع سياسة عمل: حذف فعلي يطابق المصدر ويمحو التاريخ، وعلم حذف (Delete Flag) مع تاريخ حذف يحفظ أثرًا للتدقيق والتحليل التاريخي، وحذف لأسباب خصوصية وقانون قد يفرض محوًا فعليًا شاملًا حتى من التاريخ. لا تقرر وحدك؛ وثّق سياسة لكل جدول مع مالك البيانات. وبداية CDC تحتاج لقطة أولية (Initial Snapshot) كاملة ثم أحداث ما بعدها، مع نقطة تسلسل دقيقة تصل اللقطة بالأحداث بلا فجوة ولا تكرار.",
    ],
    explanationEn: [
      "Change Data Capture records every change in a source: row insert, column update, row delete, in occurrence order with before and after values. Its most mature pattern reads the transaction log the database already writes for durability, with tools like Debezium publishing events to Kafka or files — no query burden on the source and no missed silent update. Simpler patterns: application-managed update-time and delete-flag columns, or periodic snapshot comparison, all weaker guarantees than the log.",
      "Why need it? A watermark on ID catches new inserts and misses an old customer's city update and a cancelled order's deletion, so the warehouse drifts from the source silently until reconciliation exposes it months later. CDC fixes this: a city-update event feeds the SCD2 close-and-open dance, and an order-delete event removes its fact or flags it deleted per history policy. Event order is sacred: applying an update before its insert or a delete before its update corrupts state, so events carry a log sequence number applied in order.",
      "Warehouse delete handling is business policy: physical delete mirrors the source and erases history; a delete flag with deletion date preserves audit and historical analysis; privacy or legal deletion may force full physical erasure even from history. Never decide alone; document a policy per table with the data owner. CDC startup needs a full initial snapshot then subsequent events, with an exact sequence point joining snapshot to events with no gap or duplication.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: أحداث تغيير تطبق بترتيبها",
          en: "Easy example: change events applied in order",
        },
        paragraphs: {
          ar: [
            "(1) جدول أحداث CDC فيه إدراج عميلة ثم تحديث مدينتها ثم حذف طلب. (2) نطبق بترتيب رقم التسلسل: تحديث البُعد وحذف الحقيقة بعلم. (3) النتيجة مرآة أمينة للمصدر مع أثر حذف موثق. لاحظ أن حدث التحديث يحمل القيمة قبل وبعد، فيعرف المستودع ما تغير بالضبط.",
            "جرّب تطبيق الحذف قبل التحديث ذهنيًا ولاحظ كيف تضيع الحالة الوسيطة وتفسد سلسلة SCD2.",
          ],
          en: [
            "(1) A CDC event table holds a customer insert, her city update, then an order delete. (2) Apply in sequence-number order: update the dimension, flag-delete the fact. (3) The result mirrors the source faithfully with a documented deletion trace. Notice the update event carries before and after values, so the warehouse knows exactly what changed.",
            "Try applying the delete before the update mentally and see how the intermediate state is lost and the SCD2 chain corrupts.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- أحداث CDC بترتيب تسلسل السجل\nCREATE TABLE cdc_events (seq INTEGER PRIMARY KEY, op TEXT, entity TEXT, detail TEXT);\nINSERT INTO cdc_events VALUES\n (1,'INSERT','customer 7','Sara, Cairo'),\n (2,'UPDATE','customer 7','city Cairo -> Giza'),\n (3,'DELETE','order 100','cancelled');\nCREATE TABLE dim_customer_current (natural_key INTEGER PRIMARY KEY, city TEXT);\nINSERT INTO dim_customer_current VALUES (7,'Cairo');\nCREATE TABLE fact_sales (order_id INTEGER PRIMARY KEY, amount REAL, is_deleted INTEGER);\nINSERT INTO fact_sales VALUES (100,110,0),(101,700,0);\n-- تطبيق الحدث 2 ثم 3 بترتيبهما\nUPDATE dim_customer_current SET city='Giza' WHERE natural_key=7;\nUPDATE fact_sales SET is_deleted=1 WHERE order_id=100;\nSELECT (SELECT city FROM dim_customer_current WHERE natural_key=7) AS sara_city,\n       SUM(CASE WHEN is_deleted=0 THEN amount ELSE 0 END) AS active_revenue\nFROM fact_sales;",
          explanation: {
            ar: "مدينة سارة جيزة والإيراد النشط 700 بعد علم حذف الطلب الملغى؛ مرآة أمينة مع أثر موثق لا محو صامت.",
            en: "Sara's city is Giza and active revenue 700 after flag-deleting the cancelled order; a faithful mirror with documented trace, not silent erasure.",
          },
          expectedOutput: "Giza | 700",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب الأحداث مقدس",
            en: "Warning: event order is sacred",
          },
          body: {
            ar: "تطبيق تحديث قبل إدراجه أو حذف قبل تحديثه يفسد الحالة؛ طبّق دائمًا برقم تسلسل السجل تصاعديًا.",
            en: "Applying an update before its insert or a delete before its update corrupts state; always apply by ascending log sequence number.",
          },
        },
      },
      {
        title: {
          ar: "CDC يغذي SCD2: من حدث إلى نسخة",
          en: "CDC feeding SCD2: from event to version",
        },
        paragraphs: {
          ar: [
            "حدث تحديث مدينة بتاريخ سريان يتحول رقصة نوع 2: إغلاق نسخة وفتح أخرى. قيمة CDC هنا أنه يلتقط التغيير لحظة حدوثه بقيمه قبل وبعد، فلا يفوت تحديثًا صامتًا كما تفعل علامة معرف. وفي بيئات لحظية تصل الأحداث خلال ثوانٍ فيقترب المستودع من الزمن الحقيقي، بكلفة تشغيل وتعقيد يجب أن يبررهما سؤال عمل لحظي حقيقي.",
            "ليس كل مستودع يحتاج CDC لحظيًا؛ تحميل ليلي بعلامة موثوقة ومطابقة دورية يكفي كثيرين. اشترِ التعقيد بحاجة مثبتة.",
          ],
          en: [
            "A city-update event with effective date becomes the Type 2 dance: close one version, open another. CDC's value is capturing change at occurrence with before and after values, missing no silent update as an ID watermark does. In streaming setups events arrive within seconds and the warehouse nears real time, at operating cost and complexity a real real-time business question must justify.",
            "Not every warehouse needs streaming CDC; nightly loading with a trustworthy watermark and periodic reconciliation suffices for many. Buy complexity with proven need.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- حدث CDC واحد يغذي رقصة SCD2\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER,\n  city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER);\nINSERT INTO dim_customer VALUES (1,7,'Cairo','2025-01-01','9999-12-31',1);\n-- حدث: UPDATE city Cairo->Giza بتاريخ 2026-01-01\nUPDATE dim_customer SET effective_to='2025-12-31', is_current=0\nWHERE natural_key=7 AND is_current=1;\nINSERT INTO dim_customer VALUES (2,7,'Giza','2026-01-01','9999-12-31',1);\nSELECT customer_key, city, effective_from, effective_to, is_current\nFROM dim_customer ORDER BY customer_key;",
          explanation: {
            ar: "نسختان متصلتا الفترات من حدث واحد ملتقط؛ تاريخ المدينة محفوظ كما حدث بلا فوات.",
            en: "Two contiguous-period versions from one captured event; city history preserved as it happened, nothing missed.",
          },
          expectedOutput:
            "1 | Cairo | 2025-01-01 | 2025-12-31 | 0\n2 | Giza | 2026-01-01 | 9999-12-31 | 1",
        },
        table: {
          title: {
            ar: "قرار: علامة مائية أم CDC؟",
            en: "Decision: watermark or CDC?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إدراجات جديدة فقط بمعرف متزايد",
                "علامة مائية",
                "بساطة كافية بلا تعقيد سجل",
              ],
              cellsEn: [
                "New inserts only, increasing ID",
                "Watermark",
                "Sufficient simplicity, no log complexity",
              ],
            },
            {
              cellsAr: [
                "تحديثات وحذف صامت بلا وقت تحديث",
                "CDC من سجل المعاملات",
                "التقاط كامل بترتيب وقيم قبل وبعد",
              ],
              cellsEn: [
                "Silent updates and deletes, no update time",
                "Log-based CDC",
                "Complete capture, ordered, before/after values",
              ],
            },
            {
              cellsAr: [
                "حاجة لحظية مثبتة بلوحات تشغيل",
                "CDC متدفق",
                "ثوانٍ لا ليلة كاملة، بكلفة مبررة",
              ],
              cellsEn: [
                "Proven real-time need, operational dashboards",
                "Streaming CDC",
                "Seconds, not a full night, at justified cost",
              ],
            },
            {
              cellsAr: [
                "حذف خصوصية قانوني",
                "محو فعلي شامل موثق",
                "القانون يفرض النسيان لا علم حذف",
              ],
              cellsEn: [
                "Legal privacy deletion",
                "Documented full physical erasure",
                "Law mandates forgetting, not a delete flag",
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
          ar: "خطأ: علامة معرف لمصدر يحدث ويحذف صامتًا",
          en: "Mistake: ID watermark for a silently updating and deleting source",
        },
        body: {
          ar: "انحراف صامت عن المصدر يكشف بعد شهور بمطابقة مؤلمة؛ CDC أو إعادة نظر ومطابقة دورية.",
          en: "Silent drift from source exposed months later by painful reconciliation; CDC or lookback plus periodic reconciliation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق أحداث بلا ترتيب تسلسل",
          en: "Mistake: applying events without sequence order",
        },
        body: {
          ar: "حالات وسيطة تضيع وسلاسل SCD تفسد؛ رقم التسلسل ترتيب التطبيق الإلزامي.",
          en: "Intermediate states vanish and SCD chains corrupt; sequence number is the mandatory apply order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة حذف بلا مالك بيانات",
          en: "Mistake: delete policy with no data owner",
        },
        body: {
          ar: "محو تاريخ يحتاجه التدقيق أو إبقاء ما يفرض القانون محوه؛ وثّق السياسة لكل جدول.",
          en: "Erasing history audit needs, or keeping what law mandates erasing; document policy per table.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لقطة أولية ثم أحداث",
          en: "Exercise: initial snapshot then events",
        },
        prompt: {
          ar: "اشرح خطوات بدء CDC لجدول عملاء: لقطة أولية ونقطة تسلسل وأحداث لاحقة، وكيف تمنع فجوة أو تكرارًا بين اللقطة والأحداث.",
          en: "Explain CDC startup steps for a customer table: initial snapshot, sequence point, subsequent events, and how you prevent gap or duplication between snapshot and events.",
        },
        requirements: {
          ar: [
            "خطوات مرتبة بنقطة تسلسل صريحة.",
            "منع فجوة وتكرار بآلية مذكورة.",
          ],
          en: [
            "Ordered steps with an explicit sequence point.",
            "Gap and duplication prevention by a named mechanism.",
          ],
        },
        hint: {
          ar: "اللقطة عند تسلسل معروف، والأحداث من بعده فقط.",
          en: "Snapshot at a known sequence; events only after it.",
        },
        solution: {
          language: "sql",
          code: "-- 1 لقطة كاملة عند رقم تسلسل سجل معروف S\n-- 2 أحداث CDC من S+1 فصاعدًا بترتيب التسلسل\n-- 3 idempotency بمفتاح وتسلسل تمنع تكرار أي حدث أعيد\nSELECT 'snapshot at S, events after S' AS cdc_startup;",
          explanation: {
            ar: "نقطة التسلسل جسر اللقطة بالأحداث بلا فجوة ولا ازدواج.",
            en: "The sequence point bridges snapshot to events with no gap or duplication.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة حذف لثلاثة جداول",
          en: "Exercise: delete policy for three tables",
        },
        prompt: {
          ar: "قرر وبرر حذفًا فعليًا أم علم حذف: طلب ملغى، عميل طلب محو بياناته قانونيًا، منتج أوقف بيعه. من يملك القرار في كل؟",
          en: "Decide and justify physical delete or delete flag: cancelled order, customer legally requesting data erasure, discontinued product. Who owns each decision?",
        },
        requirements: {
          ar: [
            "سياسة وتعليل ومالك قرار لكل جدول.",
            "تمييز القانوني عن التجاري عن التاريخي.",
          ],
          en: [
            "Policy, justification, and decision owner per table.",
            "Distinguishing legal, commercial, and historical cases.",
          ],
        },
        hint: {
          ar: "القانون يمحو، والتاريخ يعلم، والإيقاف وصف لا حذف.",
          en: "Law erases, history flags, discontinuation is description, not deletion.",
        },
        solution: {
          language: "sql",
          code: "-- طلب ملغى: علم حذف وتاريخ (تدقيق وتحليل إلغاء)\n-- محو قانوني: حذف فعلي شامل موثق (مالك: قانون وخصوصية)\n-- منتج موقف: وصف حالة في البُعد لا حذف (تاريخ مبيعاته باقٍ)\nSELECT 'policies documented' AS done;",
          explanation: {
            ar: "سياسة الحذف قرار حوكمة موثق لا اختيار مهندس منفرد.",
            en: "Delete policy is a documented governance decision, not a lone engineer's choice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CDC يلتقط إدراجًا وتحديثًا وحذفًا بترتيب السجل وقيم قبل وبعد.",
      "العلامة المائية تفوت التحديث والحذف الصامتين.",
      "أحداث CDC تغذي SCD2 إغلاقًا وفتحًا بلا فوات.",
      "الحذف سياسة موثقة: فعلي أو علم أو محو قانوني.",
      "بداية CDC لقطة أولية بنقطة تسلسل تصلها بالأحداث.",
    ],
    takeawaysEn: [
      "CDC captures insert, update, delete in log order with before/after values.",
      "Watermarks miss silent updates and deletes.",
      "CDC events feed SCD2 close-and-open with nothing missed.",
      "Deletion is documented policy: physical, flag, or legal erasure.",
      "CDC startup is an initial snapshot joined to events by sequence point.",
    ],
    glossary: [
      {
        term: "التقاط تغييرات البيانات (CDC)",
        definition: {
          ar: "تسجيل كل إدراج وتحديث وحذف في مصدر بترتيبه.",
          en: "Recording every insert, update, and delete in a source in order.",
        },
      },
      {
        term: "سجل المعاملات (Transaction Log)",
        definition: {
          ar: "سجل قاعدة البيانات الداخلي لضمان متانة التغييرات.",
          en: "The database's internal log guaranteeing change durability.",
        },
      },
      {
        term: "رقم تسلسل السجل (Log Sequence Number)",
        definition: {
          ar: "موضع الحدث في السجل يحدد ترتيب تطبيقه الإلزامي.",
          en: "An event's log position fixing its mandatory apply order.",
        },
      },
      {
        term: "علم الحذف (Delete Flag)",
        definition: {
          ar: "علامة وتاريخ حذف يحفظان الأثر بدل المحو الفعلي.",
          en: "A deletion mark and date preserving trace instead of physical erasure.",
        },
      },
      {
        term: "اللقطة الأولية (Initial Snapshot)",
        definition: {
          ar: "نسخة كاملة بداية CDC تصل بالأحداث بنقطة تسلسل.",
          en: "A full starting copy for CDC joined to events by sequence point.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- أحداث CDC بترتيب تسلسل السجل\nCREATE TABLE cdc_events (seq INTEGER PRIMARY KEY, op TEXT, entity TEXT, detail TEXT);\nINSERT INTO cdc_events VALUES\n (1,'INSERT','customer 7','Sara, Cairo'),\n (2,'UPDATE','customer 7','city Cairo -> Giza'),\n (3,'DELETE','order 100','cancelled');\nCREATE TABLE dim_customer_current (natural_key INTEGER PRIMARY KEY, city TEXT);\nINSERT INTO dim_customer_current VALUES (7,'Cairo');\nCREATE TABLE fact_sales (order_id INTEGER PRIMARY KEY, amount REAL, is_deleted INTEGER);\nINSERT INTO fact_sales VALUES (100,110,0),(101,700,0);\n-- تطبيق الحدث 2 ثم 3 بترتيبهما\nUPDATE dim_customer_current SET city='Giza' WHERE natural_key=7;\nUPDATE fact_sales SET is_deleted=1 WHERE order_id=100;\nSELECT (SELECT city FROM dim_customer_current WHERE natural_key=7) AS sara_city,\n       SUM(CASE WHEN is_deleted=0 THEN amount ELSE 0 END) AS active_revenue\nFROM fact_sales;",
    quiz: [
      {
        questionAr:
          "مصدر يحدث مدن عملاء قدامى ويحذف طلبات بلا وقت تحديث. الأداة؟",
        questionEn:
          "Source updates old customers' cities and deletes orders with no update time. Tool?",
        optionsAr: [
          "CDC من سجل المعاملات",
          "علامة معرف متزايد فقط",
          "تحميل كامل سنوي",
          "تجاهل التحديثات",
        ],
        optionsEn: [
          "Log-based CDC",
          "Increasing-ID watermark only",
          "Yearly full load",
          "Ignoring updates",
        ],
        answer: 0,
        explanationAr: "السجل يلتقط الصامت كله بترتيبه.",
        explanationEn: "The log captures all the silent, in order.",
      },
      {
        questionAr: "تطبيق حدث حذف قبل حدث تحديث سابق له تسلسليًا. الخطر؟",
        questionEn:
          "Applying a delete event before an earlier-sequenced update. Danger?",
        optionsAr: [
          "لا خطر إطلاقًا، اعتمادًا على تجربة سابقة مختلفة",
          "فساد حالة وسلسلة تاريخ",
          "تسريع التحميل",
          "تحسين الجودة",
        ],
        optionsEn: [
          "No danger at all, based on a different past experience",
          "Corrupted state and history chain",
          "Faster loading",
          "Improved quality",
        ],
        answer: 1,
        explanationAr: "ترتيب التسلسل شرط صحة الحالة.",
        explanationEn: "Sequence order is a state-correctness condition.",
      },
      {
        questionAr: "عميل طلب محو بياناته بحق قانوني. سياسة المستودع؟",
        questionEn: "Customer legally requests data erasure. Warehouse policy?",
        optionsAr: [
          "علم حذف فقط وإبقاء كل شيء، وهو ما يختصر خطوات كثيرة الآن",
          "تجاهل الطلب",
          "محو فعلي شامل موثق حتى من التاريخ",
          "نقل البيانات لجدول آخر",
        ],
        optionsEn: [
          "Delete flag only, keeping everything, which skips many steps for now",
          "Ignoring the request",
          "Documented full physical erasure, even from history",
          "Moving data to another table",
        ],
        answer: 2,
        explanationAr: "القانون يفرض النسيان لا التظاهر بالحذف.",
        explanationEn: "Law mandates forgetting, not pretending to delete.",
      },
      {
        questionAr: "بداية CDC الصحيحة؟",
        questionEn: "Correct CDC startup?",
        optionsAr: [
          "أحداث فقط بلا لقطة، ما دامت الأسئلة محدودة اليوم",
          "لقطة كل ساعة للأبد",
          "حذف المصدر أولًا",
          "لقطة أولية عند نقطة تسلسل ثم أحداث ما بعدها",
        ],
        optionsEn: [
          "Events only, no snapshot",
          "Hourly snapshots forever",
          "Deleting the source first, while questions stay limited today",
          "Initial snapshot at a sequence point, then later events",
        ],
        answer: 3,
        explanationAr: "نقطة التسلسل تمنع فجوة وتكرارًا بين اللقطة والأحداث.",
        explanationEn:
          "The sequence point prevents gap and duplication between snapshot and events.",
      },
    ],
  },
  {
    slug: "unit2-project-load-history-warehouse",
    titleAr: "مشروع الوحدة الثانية: تحميل تاريخي كامل لمتجر النور",
    titleEn: "Unit 2 Project: Full Historical Load for Noor Store",
    summaryAr:
      "مشروع يجمع الوحدة: مفاتيح بديلة وبُعد تاريخ وأبعاد SCD2 وحقائق بأنواعها وتحميل تزايدي آمن الإعادة وأحداث CDC، في خط تحميل ليلي واحد موثق الترتيب والفحوص. تسليمك مستودع صغير يحفظ التاريخ كما حدث ويجيب كما كان وكما هو الآن.",
    summaryEn:
      "A project gathering the unit: surrogate keys, date dimension, SCD2 dimensions, typed facts, idempotent incremental loading, and CDC events in one documented nightly pipeline with ordered steps and checks. Your delivery: a mini warehouse preserving history as it happened, answering as-was and as-is.",
    duration: "150 دقيقة",
    source: "https://docs.getdbt.com/docs/build/snapshots",
    prerequisitesAr: [
      "دروس الوحدة الثانية كلها ومشروع الوحدة الأولى.",
      "SQLite أو DuckDB يعمل محليًا.",
    ],
    prerequisitesEn: [
      "All Unit 2 lessons and the Unit 1 project.",
      "SQLite or DuckDB running locally.",
    ],
    objectivesAr: [
      "بناء خط تحميل مرتب: خام، أبعاد SCD2، حقائق، فحوص، نشر.",
      "تنفيذ تحميل تزايدي آمن الإعادة بعلامة مائية وحذف نافذة.",
      "تطبيق حدث CDC تحديث مدينة وحذف طلب بسياسة موثقة.",
      "الإجابة عن سؤالي كما كان وكما هو الآن من نفس النموذج.",
    ],
    objectivesEn: [
      "Build an ordered pipeline: raw, SCD2 dimensions, facts, checks, publish.",
      "Implement idempotent incremental loading with watermark and window delete.",
      "Apply a CDC city-update and order-delete event under documented policy.",
      "Answer as-was and as-is questions from the same model.",
    ],
    explanationAr: [
      "متجر النور كبر: عميلة انتقلت مدينة، وطلب ألغي، ومبيعات تصل كل ليلة، وإدارة تسأل كما كان وكما هو الآن. مشروعك خط تحميل كامل صغير: منطقة تجهيز خام تستقبل دفعات وأحداث تغيير، أبعاد بمفاتيح بديلة وبُعد تاريخ وبُعد عميل SCD2، حقائق مبيعات معاملة ولقطة مخزون دورية، تحميل تزايدي بعلامة مائية آمن الإعادة بحذف نافذة، وفحوص سلامة قبل أي نشر: نسخة حالية واحدة، صفر يتامى، مطابقة مجاميع مصدر.",
      "الترتيب هو الدرس: خام أولًا شاهدًا أمينًا، أبعاد ثانيًا حتى توجد مفاتيح ونسخ، حقائق ثالثًا ببحث مفتاح بتاريخ الحقيقة، فحوص رابعًا، نشر أخيرًا. كل خطوة قابلة لإعادة التشغيل: إعادة ليلة كاملة تعطي أرقامها نفسها لا ضعفها. وثّق سياساتك: مدينة العميل SCD2، تصحيح الاسم SCD1، حذف الطلب علم حذف، ومحو الخصوصية فعلي شامل. هذه الوثيقة مع الكود هي التسليم المهني.",
      "معيار قبولك قائمة تحقق: حبيبيات معلنة لكل حقيقة، فحوص بمخرجات محفوظة، سؤالا كما كان وكما هو الآن برقمين مفسرين، وإعادة تشغيل مثبتة بلا مضاعفة. من يبني هذا الصغير بوعي يستطيع نقله إلى dbt على Snowflake أو BigQuery: النماذج واللقطات والفحوص مفاهيم واحدة بأدوات أكبر. الوحدة التالية تضيف الجودة العميقة والمقاييس والأداء فوق هذا الأساس التاريخي السليم.",
    ],
    explanationEn: [
      "Noor Store grew: a customer moved city, an order was cancelled, sales arrive nightly, and management asks as-was and as-is. Your project is a complete mini pipeline: raw staging receiving batches and change events, dimensions with surrogate keys, a date dimension, an SCD2 customer dimension, transaction sales facts and a periodic inventory snapshot, watermark incremental loading made idempotent by window delete, and integrity checks before any publishing: one current version, zero orphans, source-total reconciliation.",
      "Order is the lesson: raw first as faithful witness, dimensions second so keys and versions exist, facts third with by-fact-date key lookup, checks fourth, publishing last. Every step is rerunnable: replaying a whole night gives its same numbers, not double. Document your policies: customer city SCD2, name correction SCD1, order deletion as delete flag, privacy erasure as full physical. This document with the code is the professional delivery.",
      "Your acceptance standard is a checklist: declared grains per fact, checks with saved outputs, as-was and as-is questions with two interpreted numbers, and a proven rerun with no doubling. Whoever builds this mini consciously can transfer it to dbt on Snowflake or BigQuery: models, snapshots, and checks are one set of concepts in bigger tools. Next unit adds deep quality, metrics, and performance over this sound historical foundation.",
    ],
    sections: [
      {
        title: {
          ar: "البناء: أبعاد SCD2 وحقائق ببحث بتاريخ",
          en: "Build: SCD2 dimensions and facts with by-date lookup",
        },
        paragraphs: {
          ar: [
            "(1) بُعد عميل بنسختين لسارة قاهرة ثم جيزة. (2) حقائق مبيعات ترتبط بمفتاح نسخة فترة كل بيع لا الحالية. (3) سؤال كما كان يجمع بحسب مدينة النسخة، وكما هو الآن بحسب مدينة النسخة الحالية عبر المفتاح الطبيعي. رقمان مختلفان مشروعان من نموذج واحد.",
            "لاحظ أن حقيقة 2025 لم تتغير حين انتقلت سارة؛ ثبات الماضي هو قيمة المشروع كله.",
          ],
          en: [
            "(1) Customer dimension with two Sara versions, Cairo then Giza. (2) Sales facts joining the version key of each sale's period, not current. (3) As-was groups by version city; as-is groups by current version's city via natural key. Two different legitimate numbers from one model.",
            "Notice the 2025 fact never changed when Sara moved; past stability is the whole project's value.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- بُعد عميل SCD2 وحقائق مرتبطة بنسخة فترة البيع\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER,\n  customer_name TEXT, city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER);\nINSERT INTO dim_customer VALUES\n (1,7,'Sara','Cairo','2025-01-01','2025-12-31',0),\n (2,7,'Sara','Giza','2026-01-01','9999-12-31',1),\n (3,8,'Omar','Giza','2025-01-01','9999-12-31',1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL, is_deleted INTEGER);\nINSERT INTO fact_sales VALUES (1,160,0),(2,90,0),(3,700,0);\n-- كما كان: مدينة وقت البيع\nSELECT c.city, SUM(f.amount) AS revenue_as_was FROM fact_sales f\nJOIN dim_customer c ON c.customer_key=f.customer_key\nWHERE f.is_deleted=0 GROUP BY c.city ORDER BY c.city;",
          explanation: {
            ar: "كما كان: قاهرة 160 وجيزة 790. مبيعات سارة القديمة بقيت قاهرية رغم انتقالها، وهذا هو التاريخ الصادق.",
            en: "As-was: Cairo 160, Giza 790. Sara's old sales stayed Cairene despite her move; that is honest history.",
          },
          expectedOutput: "Cairo | 160\nGiza | 790",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثبات الماضي اختبار نجاح مشروعك",
            en: "Tip: past stability is your project's success test",
          },
          body: {
            ar: "أعد تشغيل تقرير العام الماضي بعد انتقالات اليوم؛ إن تغير الرقم بلا تصحيح موثق فتاريخك مكسور.",
            en: "Rerun last year's report after today's moves; if the number changed without a documented correction, your history is broken.",
          },
        },
      },
      {
        title: {
          ar: "فحوص القبول وإعادة التشغيل المثبتة",
          en: "Acceptance checks and proven rerun",
        },
        paragraphs: {
          ar: [
            "فحصان قبل النشر: نسخة حالية واحدة لكل عميل، وصفر حقائق يتيمة. وإعادة تشغيل ليلة بحذف نافذتها وإدراجها تعطي المجموع نفسه. هذه الأدلة المحفوظة مع التسليم تفرق بين مشروع يعمل صدفة ومشروع يوثق به.",
            "سؤال كما هو الآن في التمرين يكمل الصورة برقم ثانٍ مشروع من نفس الجداول.",
          ],
          en: [
            "Two checks before publishing: one current version per customer, zero orphan facts. Rerunning a night by deleting and reinserting its window gives the same total. This saved evidence with delivery separates a project working by luck from one trusted.",
            "The as-is question in the exercise completes the picture with a second legitimate number from the same tables.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- فحصا قبول: نسخة حالية واحدة وصفر يتامى\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER, is_current INTEGER);\nINSERT INTO dim_customer VALUES (1,7,0),(2,7,1),(3,8,1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,90),(3,700);\nSELECT MAX(current_count) AS max_current_per_customer FROM (\n  SELECT natural_key, COUNT(*) AS current_count FROM dim_customer\n  WHERE is_current=1 GROUP BY natural_key);\nSELECT COUNT(*) AS orphan_facts FROM fact_sales f\nLEFT JOIN dim_customer c ON c.customer_key=f.customer_key\nWHERE c.customer_key IS NULL;",
          explanation: {
            ar: "أقصى نسخ حالية لكل عميل واحد، وصفر يتامى؛ بنية سليمة تستحق النشر.",
            en: "Maximum current versions per customer is one, zero orphans; a sound structure deserving publication.",
          },
          expectedOutput: "1\n0",
        },
        table: {
          title: {
            ar: "قائمة تحقق قبول مشروع الوحدة الثانية",
            en: "Unit 2 project acceptance checklist",
          },
          headers: {
            ar: ["البند", "معيار القبول", "الدليل"],
            en: ["Item", "Acceptance criterion", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "الترتيب",
                "خام، أبعاد، حقائق، فحوص، نشر",
                "خطوات موثقة مرقمة",
              ],
              cellsEn: [
                "Order",
                "Raw, dimensions, facts, checks, publish",
                "Numbered documented steps",
              ],
            },
            {
              cellsAr: [
                "التاريخ",
                "SCD2 بفترات متصلة ونسخة حالية واحدة",
                "فحص سلامة محفوظ",
              ],
              cellsEn: [
                "History",
                "SCD2 contiguous periods, one current version",
                "Saved integrity check",
              ],
            },
            {
              cellsAr: [
                "إعادة التشغيل",
                "ليلة معادة بلا مضاعفة",
                "مجموع قبل وبعد متطابق",
              ],
              cellsEn: [
                "Rerun",
                "Night replayed with no doubling",
                "Identical before/after totals",
              ],
            },
            {
              cellsAr: [
                "السياسات",
                "حذف وتصحيح وخصوصية موثقة",
                "وثيقة سياسات لكل جدول",
              ],
              cellsEn: [
                "Policies",
                "Delete, correction, privacy documented",
                "Policy document per table",
              ],
            },
            {
              cellsAr: [
                "السؤالان",
                "كما كان وكما هو الآن مفسرين",
                "رقمان باستعلامين",
              ],
              cellsEn: [
                "Two questions",
                "As-was and as-is interpreted",
                "Two numbers, two queries",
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
          ar: "خطأ: مشروع يعمل مرة واحدة صدفة",
          en: "Mistake: a project working once by luck",
        },
        body: {
          ar: "بلا إعادة تشغيل مثبتة وفحوص محفوظة، أول فشل ليلي يكشف هشاشة التصميم.",
          en: "Without proven rerun and saved checks, the first nightly failure exposes design fragility.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حقائق ترتبط بالنسخة الحالية دائمًا",
          en: "Mistake: facts always joining the current version",
        },
        body: {
          ar: "يمحو تاريخ SCD2 الذي بنيته؛ البحث بتاريخ الحقيقة إلزامي.",
          en: "It erases the SCD2 history you built; by-fact-date lookup is mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسات حذف وتصحيح ضمنية",
          en: "Mistake: implicit delete and correction policies",
        },
        body: {
          ar: "كل مهندس يقرر وحده فتتناقض الجداول؛ وثّق السياسة ومالكها لكل جدول.",
          en: "Each engineer decides alone and tables conflict; document policy and owner per table.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: سؤال كما هو الآن",
          en: "Project exercise: the as-is question",
        },
        prompt: {
          ar: "بجداول مثال البناء، اكتب استعلام كما هو الآن: إيراد بحسب مدينة العميل الحالية، وقارنه برقم كما كان وفسر الفرق تجاريًا.",
          en: "With the build example tables, write the as-is query: revenue by customer's current city, compare with as-was, and interpret the difference commercially.",
        },
        requirements: {
          ar: [
            "ربط عبر المفتاح الطبيعي للنسخة الحالية.",
            "تفسير فرق الرقمين بسؤالين مختلفين.",
          ],
          en: [
            "Join via natural key to the current version.",
            "Interpreting the two numbers as two different questions.",
          ],
        },
        hint: {
          ar: "كل مبيعات سارة تصبح جيزة في كما هو الآن.",
          en: "All Sara's sales become Giza in as-is.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER, city TEXT, is_current INTEGER);\nINSERT INTO dim_customer VALUES (1,7,'Cairo',0),(2,7,'Giza',1),(3,8,'Giza',1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,90),(3,700);\nSELECT cur.city AS current_city, SUM(f.amount) AS revenue_as_is\nFROM fact_sales f\nJOIN dim_customer ver ON ver.customer_key=f.customer_key\nJOIN dim_customer cur ON cur.natural_key=ver.natural_key AND cur.is_current=1\nGROUP BY cur.city;",
          explanation: {
            ar: "كما هو الآن جيزة 950 كلها؛ سؤال أين عملاؤنا الآن، مقابل كما كان قاهرة 160 وجيزة 790 لسؤال أين حدث البيع.",
            en: "As-is: Giza 950 entirely, answering where customers are now, versus as-was Cairo 160 and Giza 790 answering where sales happened.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع: وثيقة خط التحميل",
          en: "Project exercise: pipeline document",
        },
        prompt: {
          ar: "اكتب وثيقة خط تحميلك: خطوات مرتبة، سياسة كل عمود SCD، سياسة حذف، فحوص قبول، وخطة إعادة تشغيل ليلة فاشلة.",
          en: "Write your pipeline document: ordered steps, SCD policy per column, delete policy, acceptance checks, and a failed-night rerun plan.",
        },
        requirements: {
          ar: [
            "كل بند من قائمة التحقق موثق.",
            "خطة إعادة تشغيل بلا مضاعفة صريحة.",
          ],
          en: [
            "Every checklist item documented.",
            "Explicit rerun plan with no doubling.",
          ],
        },
        hint: {
          ar: "اكتب لمن سيشغل الخط بعدك في الثالثة فجرًا.",
          en: "Write for whoever operates the pipeline after you at 3 a.m.",
        },
        solution: {
          language: "sql",
          code: "-- خط: خام -> أبعاد SCD2 -> حقائق ببحث تاريخ -> فحوص -> نشر\n-- مدينة SCD2، تصحيح اسم SCD1، حذف طلب علم، خصوصية محو فعلي\n-- إعادة ليلة: حذف نافذتها وإدراجها، مجموع قبل/بعد متطابق\nSELECT 'pipeline documented' AS done;",
          explanation: {
            ar: "وثيقة التشغيل في الثالثة فجرًا هي اختبار جودة التوثيق الحقيقي.",
            en: "The 3 a.m. operations document is documentation quality's real test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خط مرتب: خام، أبعاد، حقائق، فحوص، نشر.",
      "SCD2 وبحث بتاريخ الحقيقة يحفظان الماضي ثابتًا.",
      "إعادة تشغيل مثبتة بلا مضاعفة شرط ثقة.",
      "سياسات حذف وتصحيح موثقة بمالك لكل جدول.",
      "كما كان وكما هو الآن سؤالان مشروعان برقمين.",
    ],
    takeawaysEn: [
      "Ordered pipeline: raw, dimensions, facts, checks, publish.",
      "SCD2 with by-fact-date lookup keeps the past stable.",
      "Proven rerun with no doubling is a trust condition.",
      "Delete and correction policies documented with an owner per table.",
      "As-was and as-is are two legitimate questions with two numbers.",
    ],
    glossary: [
      {
        term: "خط التحميل (Pipeline)",
        definition: {
          ar: "خطوات مرتبة تنقل البيانات من الخام إلى النشر.",
          en: "Ordered steps moving data from raw to publishing.",
        },
      },
      {
        term: "كما كان (As-Was)",
        definition: {
          ar: "تحليل بوصف وقت الحدث كما حدث تاريخيًا.",
          en: "Analysis with description as it was at event time.",
        },
      },
      {
        term: "كما هو الآن (As-Is)",
        definition: {
          ar: "تحليل بوصف اليوم الحالي مطبقًا على كل التاريخ.",
          en: "Analysis with today's description applied across history.",
        },
      },
      {
        term: "نافذة الفترة (Period Window)",
        definition: {
          ar: "مدى تاريخي محدد يحذف ويعاد تحميله بأمان.",
          en: "A bounded date range safely deleted and reloaded.",
        },
      },
      {
        term: "دليل القبول (Acceptance Evidence)",
        definition: {
          ar: "مخرجات فحوص محفوظة تثبت سلامة التسليم.",
          en: "Saved check outputs proving delivery soundness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- بُعد عميل SCD2 وحقائق مرتبطة بنسخة فترة البيع\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER,\n  customer_name TEXT, city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER);\nINSERT INTO dim_customer VALUES\n (1,7,'Sara','Cairo','2025-01-01','2025-12-31',0),\n (2,7,'Sara','Giza','2026-01-01','9999-12-31',1),\n (3,8,'Omar','Giza','2025-01-01','9999-12-31',1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL, is_deleted INTEGER);\nINSERT INTO fact_sales VALUES (1,160,0),(2,90,0),(3,700,0);\n-- كما كان: مدينة وقت البيع\nSELECT c.city, SUM(f.amount) AS revenue_as_was FROM fact_sales f\nJOIN dim_customer c ON c.customer_key=f.customer_key\nWHERE f.is_deleted=0 GROUP BY c.city ORDER BY c.city;",
    quiz: [
      {
        questionAr: "ترتيب خط التحميل الصحيح في المشروع؟",
        questionEn: "Correct pipeline order in the project?",
        optionsAr: [
          "حقائق، نشر، أبعاد، فحوص، خام",
          "خام، أبعاد، حقائق، فحوص، نشر",
          "نشر، فحوص، حقائق، أبعاد، خام",
          "أبعاد، نشر، خام، حقائق، فحوص",
        ],
        optionsEn: [
          "Facts, publish, dimensions, checks, raw",
          "Raw, dimensions, facts, checks, publish",
          "Publish, checks, facts, dimensions, raw",
          "Dimensions, publish, raw, facts, checks",
        ],
        answer: 1,
        explanationAr: "مفاتيح قبل بحثها وفحص قبل نشرها.",
        explanationEn: "Keys before lookup, checks before publishing.",
      },
      {
        questionAr:
          "تقرير العام الماضي تغير بعد انتقال عميلة اليوم بلا تصحيح موثق. الحكم؟",
        questionEn:
          "Last year's report changed after a customer's move today with no documented correction. Verdict?",
        optionsAr: [
          "طبيعي دائمًا",
          "تحسن جودة",
          "خطأ في التقويم، دون التفكير في إعادة التشغيل",
          "تاريخ مكسور: حقائق ترتبط بالحالي خطأ",
        ],
        optionsEn: [
          "Always normal",
          "Quality improvement, without thinking about reruns",
          "Calendar error",
          "Broken history: facts wrongly join current",
        ],
        answer: 3,
        explanationAr: "ثبات الماضي اختبار SCD2 الأساسي.",
        explanationEn: "Past stability is SCD2's fundamental test.",
      },
      {
        questionAr: "إعادة تشغيل ليلة فاشلة بأمان تكون؟",
        questionEn: "Safely rerunning a failed night is?",
        optionsAr: [
          "حذف نافذة الليلة وإدراجها بمجموع متطابق",
          "إدراج الليلة فوق نفسها، كما يحدث في مشاريع صغيرة مؤقتة",
          "حذف المستودع كله",
          "تجاهل الليلة للأبد",
        ],
        optionsEn: [
          "Deleting the night's window and reinserting, identical total",
          "Inserting the night over itself, as in small temporary projects",
          "Deleting the whole warehouse",
          "Ignoring the night forever",
        ],
        answer: 0,
        explanationAr: "idempotency مثبتة بمجموع قبل وبعد.",
        explanationEn: "Idempotency proven by before/after totals.",
      },
      {
        questionAr: "كما كان وكما هو الآن رقمان مختلفان. أيهما الصحيح؟",
        questionEn:
          "As-was and as-is are two different numbers. Which is correct?",
        optionsAr: [
          "الأكبر دائمًا، بافتراض غياب أي تدقيق لاحق",
          "الأحدث دائمًا",
          "كلاهما، كل لسؤاله المعلن",
          "لا واحد منهما",
        ],
        optionsEn: [
          "Always the larger, assuming no later audit",
          "Always the newer",
          "Both, each for its declared question",
          "Neither",
        ],
        answer: 2,
        explanationAr: "الصحيح رقم يطابق سؤال الإدارة المعلن.",
        explanationEn:
          "The correct number matches the declared management question.",
      },
    ],
  },
];
