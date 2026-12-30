import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "cdc-incremental-sync-idempotency",
    titleAr:
      "التقاط تغييرات البيانات (CDC) والمزامنة التزايدية وعدم التكرار (Idempotency)",
    titleEn: "Change Data Capture (CDC), Incremental Sync, and Idempotency",
    summaryAr:
      "كيف تلتقط كل إدخال وتعديل وحذف من قاعدة المتجر لحظة حدوثه؟ تتعلم التقاط تغييرات البيانات (Change Data Capture, CDC) من سجل المعاملات، وتصمم خطًا لا يفسد عند إعادة تشغيله (Idempotent)، وتعالج التكرار والحذف والترتيب بأمثلة حرفية المخرجات.",
    summaryEn:
      "How do you capture every insert, update, and delete from the store database as it happens? You learn change data capture (CDC) from the transaction log, design a pipeline that cannot corrupt itself when rerun (idempotent), and handle duplicates, deletes, and ordering with literal-output examples.",
    duration: "75 دقيقة",
    source: "https://docs.airbyte.com/understanding-airbyte/cdc",
    prerequisitesAr: [
      "درس الإدخال والموصلات والمزامنة التزايدية.",
      "فكرة أن قاعدة البيانات تسجل كل تغيير في سجل معاملات (Transaction Log).",
    ],
    prerequisitesEn: [
      "The ingestion/connectors and incremental sync lesson.",
      "The idea that a database records every change in a transaction log.",
    ],
    objectivesAr: [
      "شرح CDC من سجل المعاملات وتمييزه عن الاستعلام بالمؤشر.",
      "تصميم معالجة إدخال وتعديل وحذف (Upsert وDelete) في الخام.",
      "بناء خط عديم الأثر عند التكرار (Idempotent) وإثباته بإعادة تشغيل.",
      "معالجة أحداث خارج الترتيب بمقارنة أوقات التحديث.",
      "اختيار بين CDC واستعلام تزايدي بمعايير زمن وحذف وكلفة.",
    ],
    objectivesEn: [
      "Explain CDC from the transaction log versus cursor polling.",
      "Design insert/update/delete handling (upsert and delete) in raw.",
      "Build an idempotent pipeline and prove it by rerunning.",
      "Handle out-of-order events by comparing update times.",
      "Choose CDC versus incremental polling on latency, deletes, cost.",
    ],
    explanationAr: [
      "المزامنة التزايدية بالاستعلام تسأل القاعدة دوريًا: «ما الذي تغير منذ آخر مرة؟» اعتمادًا على عمود وقت تحديث. تعمل جيدًا حتى تصطدم بثلاثة جدران: حذف لا يترك صفًا لتقرأه فيبقى الشبح، وتعديل لا يحدّث عمود الوقت فيختفي، واستعلام متكرر على جدول ضخم يثقل قاعدة الإنتاج التي تخدم العملاء. التقاط تغييرات البيانات (Change Data Capture, CDC) يقلب الفكرة: بدل سؤال القاعدة، نقرأ سجل معاملاتها (Transaction Log) — اليومية التي تكتبها القاعدة نفسها لكل إدخال وتعديل وحذف لأغراض الاسترداد — ونحوّل كل تغيير إلى حدث (Event) يصل المستودع بترتيبه ووقته. هكذا ترى الحذف حذفًا، والتعديل تعديلًا، دون استعلامات ثقيلة على الإنتاج، وبزمن تأخر قد يصل لثوانٍ بدل ساعة.",
      "لكن CDC ينقل التعقيد إلى وجهتك. الأحداث تصل أحيانًا مكررة عند إعادة المحاولة، وأحيانًا خارج الترتيب عند التوازي، وأحيانًا تحمل مخططًا جديدًا بعد ترقية التطبيق. الحل مبدأ واحد يحكم تصميمك كله: عدم التكرار في الأثر (Idempotency) — إعادة تشغيل الخط نفسه على المدخلات نفسها تعطي النتيجة نفسها، لا صفوفًا مضاعفة ولا إيرادًا مضروبًا في اثنين. أدواته: مفتاح طبيعي لكل صف (order_id)، وعملية إدراج أو تحديث (Upsert/Merge) بدل إدراج أعمى، ومقارنة وقت تحديث الحدث بالمحفوظ فلا يطغى قديم على جديد، وحفظ أحداث الخام كما وصلت لتستطيع إعادة البناء. خط لا يحتمل إعادة التشغيل خط لا يحتمل الإنتاج، لأن إعادة التشغيل ليست احتمالًا بل يقينًا مؤجلًا: شبكة تنقطع، نشر يفشل، مهندس يعيد يدويًا.",
      "متى لا تحتاج CDC؟ بيانات إعلانات يومية لا تستحق تعقيد سجل معاملات؛ استعلام تزايدي أو تحميل كامل يومي أبسط وأرخص. CDC يبرر نفسه عندما يهمك الحذف قانونيًا أو تشغيليًا، أو تحتاج حداثة دقائق، أو جدول المصدر ضخم والاستعلام عليه مؤلم. وكثير من أدوات الإدخال الحديثة — Fivetran وAirbyte بدرجات متفاوتة حسب المصدر — تقدم CDC كخيار داخل الموصل نفسه، فقرارك ضبطٌ وفهم لا بناء من الصفر. تحقق دائمًا من دعم مصدرك المحدد في الوثائق الرسمية، فالدعم يختلف باختلاف القاعدة وإصدارها وإعدادات سجلها.",
    ],
    explanationEn: [
      "Incremental polling asks the database periodically, 'what changed since last time?' based on an update-time column. It works until three walls: a delete leaves no row to read so the ghost remains, an update that does not touch the time column vanishes, and repeated polling of a huge table burdens the production database serving customers. Change data capture (CDC) flips the idea: instead of asking the database, read its transaction log — the journal the database itself writes for every insert, update, and delete for recovery — and turn each change into an event reaching the warehouse in order with its time. Deletes arrive as deletes, updates as updates, without heavy production queries, with latency possibly seconds instead of an hour.",
      "But CDC moves complexity to your destination. Events sometimes arrive duplicated on retry, sometimes out of order under parallelism, sometimes carrying a new schema after an app upgrade. The governing design principle is idempotency: rerunning the same pipeline on the same inputs yields the same result — no doubled rows, no revenue multiplied by two. Its tools: a natural key per row (order_id), upsert/merge instead of blind insert, comparing event update time against stored so old never overwrites new, and preserving raw events as arrived so you can rebuild. A pipeline that cannot survive rerunning cannot survive production, because rerunning is not a possibility but a deferred certainty: network drops, deploys fail, engineers rerun manually.",
      "When do you not need CDC? Daily ads data does not deserve transaction-log complexity; incremental polling or daily full load is simpler and cheaper. CDC justifies itself when deletes matter legally or operationally, when you need minute-level freshness, or when the source table is huge and polling hurts. Many modern ingestion tools — Fivetran and Airbyte to varying degrees per source — offer CDC as an option inside the connector itself, so your decision is configuration and understanding, not building from zero. Always verify support for your specific source in official docs, as it varies by database, version, and log settings.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — حدث حذف يصل ويُعالج",
          en: "From zero: an easy example first — a delete event arrives and is handled",
        },
        paragraphs: {
          ar: [
            "مثال سهل: طلب أُلغي فحُذف من قاعدة المتجر. بالاستعلام التزايدي لن ترى شيئًا ويبقى الطلب في مستودعك يضخم الإيراد. بـCDC يصلك حدث حذف صريح. النموذج الشائع في الخام: جدول أحداث يحتفظ بكل تغيير مع نوعه ووقته، ثم طبقة التحويل تبني الحالة الحالية بأخذ أحدث حدث لكل طلب واستبعاد المحذوف. الاستعلام أدناه محاكاة sqlite3 على أحداث خيالية لمتجر نور.",
            "لاحظ أننا لم نحذف من جدول الأحداث نفسه؛ الحذف حدث يُسجل لا ممحاة. هكذا تستطيع الإجابة عن «متى اختفى هذا الطلب ولماذا؟» بعد أشهر، وهو سؤال تدقيق وامتثال قبل أن يكون سؤال هندسة. الحالة الحالية مشتقة قابلة لإعادة البناء دائمًا من الأحداث المحفوظة.",
          ],
          en: [
            "Easy example: an order is cancelled and deleted from the store database. With incremental polling you see nothing and the order stays in your warehouse inflating revenue. With CDC an explicit delete event arrives. The common raw model: an events table keeping every change with type and time, then transformation builds current state by taking the latest event per order and excluding deleted ones. The query below is an sqlite3 simulation on fictional Noor events.",
            "Notice we did not delete from the events table itself; a delete is an event recorded, not an eraser. So you can answer 'when did this order disappear and why?' months later — an audit and compliance question before an engineering one. Current state is a derived view, always rebuildable from preserved events.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- أحداث CDC: أحدث حدث لكل طلب، واستبعاد المحذوف (محاكاة)\n-- order_events(order_id, op, amount, event_at) op: c/u/d\nWITH latest AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY event_at DESC) AS rn\n  FROM order_events\n)\nSELECT COUNT(*) AS live_orders, SUM(amount) AS revenue\nFROM latest WHERE rn = 1 AND op <> 'd';",
          explanation: {
            ar: "الأحداث الخيالية: طلب 1 أُنشئ 120، طلب 2 أُنشئ 80 ثم حُذف، طلب 4 أُنشئ 200. أحدث حدث للطلب 2 هو الحذف فيُستبعد، فيبقى طلبان وإيراد 320. بلا CDC كان الإيراد سيظهر 400 خطأً.",
            en: "Fictional events: order 1 created 120, order 2 created 80 then deleted, order 4 created 200. Order 2's latest event is the delete, so it is excluded: two live orders, revenue 320. Without CDC revenue would wrongly show 400.",
          },
          expectedOutput: "live_orders | revenue\n2           | 320.0",
        },
      },
      {
        title: {
          ar: "تصميم خط لا يفسد عند إعادة تشغيله",
          en: "Designing a pipeline that cannot corrupt itself on rerun",
        },
        paragraphs: {
          ar: [
            "اختبر أي خط بسؤال واحد: «لو شغّلته مرتين الآن، ماذا يتغير؟» الجواب الصحيح: لا شيء. يتحقق ذلك بثلاث آليات تعمل معًا: مفتاح طبيعي يعرّف الصف، ودمج (Merge/Upsert) يحدّث الموجود بدل تكراره، وحارس وقت يمنع حدثًا قديمًا من الكتابة فوق أحدث منه. أضف حفظ الخام كما وصل، فيصبح أي خطأ قابلًا للإصلاح بإعادة البناء لا بجراحة يدوية.",
            "الجدول التالي قرار اختيار آلية الالتقاط لكل مصدر. لاحظ أن الكلفة ليست مالًا فقط: تعقيد تشغيل ومهارات فريق وعبء على قاعدة الإنتاج كلها عملات قرار. أبسط آلية تحقق حداثتك وحذفك المطلوبين هي الصحيحة، والأقوى تقنيًا قد تكون خطأً تنظيميًا.",
          ],
          en: [
            "Test any pipeline with one question: 'If I run it twice right now, what changes?' The correct answer: nothing. Three mechanisms achieve it together: a natural key identifying the row, merge/upsert updating existing instead of duplicating, and a time guard preventing an old event overwriting a newer one. Add preserving raw as arrived, and any error becomes fixable by rebuild rather than manual surgery.",
            "The table below decides capture mechanism per source. Note cost is not only money: operational complexity, team skills, and load on the production database are all decision currencies. The simplest mechanism meeting your freshness and delete needs is the right one; the technically strongest may be an organizational mistake.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: CDC أم استعلام تزايدي أم تحميل كامل؟",
            en: "Decision table: CDC, incremental polling, or full load?",
          },
          headers: {
            ar: ["الحاجة", "الآلية", "المبرر"],
            en: ["Need", "Mechanism", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "حذف يجب أن ينعكس قانونيًا",
                "CDC من سجل المعاملات",
                "الحذف حدث صريح لا غياب صامت",
              ],
              cellsEn: [
                "Deletes must reflect legally",
                "CDC from transaction log",
                "Delete is an explicit event, not silent absence",
              ],
            },
            {
              cellsAr: [
                "حداثة دقائق وجدول مصدر ضخم",
                "CDC",
                "لا استعلامات ثقيلة على الإنتاج",
              ],
              cellsEn: [
                "Minute freshness, huge source table",
                "CDC",
                "No heavy queries on production",
              ],
            },
            {
              cellsAr: [
                "بيانات يومية صغيرة مستقرة",
                "تحميل كامل يومي",
                "أبسط صحيح دائمًا بلا حالة مؤشر",
              ],
              cellsEn: [
                "Small stable daily data",
                "Daily full load",
                "Simplest, always correct, no cursor state",
              ],
            },
            {
              cellsAr: [
                "تعديلات بمؤشر وقت صادق وحذف نادر",
                "استعلام تزايدي + مصالحة دورية",
                "توازن بساطة وكلفة مع شبكة أمان",
              ],
              cellsEn: [
                "Honest time cursor, rare deletes",
                "Incremental polling + periodic reconciliation",
                "Simplicity/cost balance with a safety net",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إثبات عدم التكرار بإعادة التشغيل",
          en: "Proving idempotency by rerunning",
        },
        paragraphs: {
          ar: [
            "الآن أثبت عمليًا: شغّل تحويل الإيراد من الدرس الأول مرتين على الخام نفسه — الذي فيه طلب مكرر أصلًا — وستحصل على 400 في المرتين لأن إزالة التكرار بالمفتاح والوقت تجعل الناتج مستقرًا. هذا هو الفرق بين خط يعتمد على «تشغيل واحد نظيف» وخط مصمم لواقع إعادة المحاولات. اجعل إعادة التشغيل اختبار قبول روتينيًا بعد كل تغيير منطق، لا مغامرة.",
            "حالة خارج الترتيب تستحق انتباهًا: حدث تعديل قديم يصل بعد أحدث منه بسبب توازي أو إعادة محاولة. حارس الوقت في الدمج — لا تحدّث إلا إن كان وقت الحدث أحدث من المحفوظ — يمنع رجوع البيانات بالزمن. وثّق قاعدة التعادل أيضًا: حدثان بنفس الوقت، أيهما يفوز؟ قرار صغير موثق يمنع نقاش حادث كبير.",
          ],
          en: [
            "Now prove it practically: run lesson one's revenue transform twice over the same raw — which already contains a duplicated order — and you get 400 both times, because key-and-time deduplication makes output stable. That is the difference between a pipeline depending on 'one clean run' and one designed for retry reality. Make rerunning a routine acceptance test after every logic change, not an adventure.",
            "Out-of-order deserves attention: an old update event arrives after a newer one due to parallelism or retry. The time guard in merge — update only if event time is newer than stored — prevents data travelling backwards in time. Document the tie rule too: two events with equal time, which wins? A small documented decision prevents a big incident debate.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إعادة تشغيل التحويل نفسه مرتين: الناتج مستقر (محاكاة)\n-- تشغيل 1 وتشغيل 2 على الخام ذاته بالمكرر فيه\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY _loaded_at DESC) AS rn\n  FROM raw_orders\n)\nSELECT COUNT(*) AS orders, SUM(amount) AS revenue\nFROM deduped WHERE rn = 1 AND status = 'completed';",
          explanation: {
            ar: "الناتج 3 طلبات و400 في كل تشغيل مهما تكرر، لأن المفتاح order_id مع أحدث وقت تحميل يعرّف نسخة واحدة فائزة. الاستقرار هذا هو تعريف عدم التكرار عمليًا.",
            en: "Output is 3 orders and 400 on every run however often repeated, because order_id key with latest load time defines one winning copy. This stability is idempotency in practice.",
          },
          expectedOutput:
            "orders | revenue\n3      | 400.0  -- identical on rerun",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: سجل المعاملات له إعدادات وكلفة",
            en: "Warning: the transaction log has settings and cost",
          },
          body: {
            ar: "تفعيل CDC قد يتطلب إعدادات احتفاظ بالسجل وصلاحيات خاصة في قاعدة المصدر، وسجلًا متراكمًا إن توقف المستهلك. نسّق مع مالك القاعدة قبل التفعيل وراقب تأخر الاستهلاك.",
            en: "Enabling CDC may require log-retention settings and special permissions in the source database, and an accumulating log if the consumer stalls. Coordinate with the database owner before enabling, and monitor consumption lag.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدراج أعمى بلا مفتاح ولا دمج",
          en: "Mistake: blind insert with no key or merge",
        },
        body: {
          ar: "كل إعادة محاولة تضاعف الصفوف والإيراد. مفتاح طبيعي ودمج من اليوم الأول.",
          en: "Every retry doubles rows and revenue. Natural key and merge from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف فعلي من جدول الأحداث الخام",
          en: "Mistake: physically deleting from the raw events table",
        },
        body: {
          ar: "تفقد سجل التدقيق وقدرة إعادة البناء. الحذف حدث يُحفظ ويُفسَّر في التحويل.",
          en: "You lose audit trail and rebuildability. Delete is an event preserved and interpreted in transformation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CDC لكل مصدر بلا حاجة",
          en: "Mistake: CDC for every source without need",
        },
        body: {
          ar: "تعقيد تشغيل بلا مقابل لبيانات يومية. أبسط آلية تحقق الحاجة هي الصحيحة.",
          en: "Operational complexity with no payoff for daily data. The simplest mechanism meeting the need is right.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم معالجة أحداث طلب",
          en: "Exercise: design order-event handling",
        },
        prompt: {
          ar: "صمم قواعد معالجة أحداث إنشاء وتعديل وحذف لطلب، شاملة تكرار حدث ووصول قديم بعد جديد.",
          en: "Design handling rules for order create/update/delete events, including a duplicated event and an old event arriving after a newer one.",
        },
        requirements: {
          ar: [
            "قاعدة لكل نوع حدث بمفتاح وحارس وقت.",
            "نتيجة إعادة تشغيل كاملة: لا تغير.",
          ],
          en: [
            "A rule per event type with key and time guard.",
            "Full rerun result: no change.",
          ],
        },
        hint: {
          ar: "فكر كدمج مشروط بالوقت لا كإدراج.",
          en: "Think conditional merge by time, not insert.",
        },
        solution: {
          language: "bash",
          code: "cat > cdc-rules.txt <<'EOF'\nkey: order_id; guard: apply only if event_at > stored.event_at\nc/u -> upsert current state; d -> mark deleted, keep event in raw\nduplicate event -> same key+time, merge is a no-op\nold-after-new -> time guard rejects it\nfull rerun -> identical output (idempotent)\nEOF\ncat cdc-rules.txt",
          explanation: {
            ar: "قواعد مكتوبة كهذه تُترجم مباشرة إلى SQL دمج واختبارات قبول.",
            en: "Written rules like these translate directly into merge SQL and acceptance tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر آلية لكل مصدر وبرر",
          en: "Exercise: choose a mechanism per source",
        },
        prompt: {
          ar: "اختر: (1) إعلانات يومية، (2) طلبات بحذف قانوني وحداثة دقائق، (3) كتالوج منتجات صغير.",
          en: "Choose for: (1) daily ads, (2) orders with legal deletes and minute freshness, (3) small product catalogue.",
        },
        requirements: {
          ar: [
            "آلية لكل مصدر من جدول الدرس.",
            "كلفة تشغيل مذكورة لا حداثة فقط.",
          ],
          en: [
            "A mechanism per source from the lesson table.",
            "Operational cost mentioned, not only freshness.",
          ],
        },
        hint: {
          ar: "الحذف والحداثة يبرران CDC؛ الصغر والاستقرار يبرران الكامل.",
          en: "Deletes and freshness justify CDC; smallness and stability justify full load.",
        },
        solution: {
          language: "bash",
          code: "cat > capture-choices.txt <<'EOF'\nads daily        -> full load daily (simple, always correct)\norders legal     -> CDC (explicit deletes, minute freshness)\nproduct catalogue-> full load (small, stable, no cursor state)\nEOF\ncat capture-choices.txt",
          explanation: {
            ar: "اختيار لكل مصدر بمعاييره، لا آلية واحدة مفروضة على الجميع.",
            en: "Per-source choice by its criteria, not one mechanism imposed on all.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CDC يقرأ سجل معاملات القاعدة فيرى الإدخال والتعديل والحذف أحداثًا صريحة.",
      "الاستعلام التزايدي أبسط لكنه أعمى عن الحذف والمؤشرات الجامدة.",
      "عدم التكرار: إعادة التشغيل تعطي النتيجة نفسها بمفتاح ودمج وحارس وقت.",
      "الحذف حدث يُحفظ في الخام ويُفسَّر في التحويل لا ممحاة.",
      "أبسط آلية تحقق حداثتك وحذفك هي الاختيار الصحيح.",
    ],
    takeawaysEn: [
      "CDC reads the database transaction log, seeing insert/update/delete as explicit events.",
      "Incremental polling is simpler but blind to deletes and frozen cursors.",
      "Idempotency: reruns give identical results via key, merge, and time guard.",
      "Delete is an event preserved in raw and interpreted in transformation, not an eraser.",
      "The simplest mechanism meeting your freshness and delete needs is right.",
    ],
    glossary: [
      {
        term: "التقاط تغييرات البيانات (CDC)",
        definition: {
          ar: "قراءة سجل معاملات القاعدة لتحويل كل تغيير إلى حدث.",
          en: "Reading the database transaction log to turn each change into an event.",
        },
      },
      {
        term: "سجل المعاملات (Transaction Log)",
        definition: {
          ar: "يومية القاعدة لكل إدخال وتعديل وحذف لأغراض الاسترداد.",
          en: "The database journal of every insert, update, delete for recovery.",
        },
      },
      {
        term: "عدم التكرار في الأثر (Idempotency)",
        definition: {
          ar: "إعادة التشغيل على المدخلات نفسها تعطي النتيجة نفسها.",
          en: "Rerunning on the same inputs yields the same result.",
        },
      },
      {
        term: "الدمج (Upsert/Merge)",
        definition: {
          ar: "إدراج الجديد وتحديث الموجود بمفتاح بدل التكرار.",
          en: "Insert new and update existing by key instead of duplicating.",
        },
      },
      {
        term: "الحدث (Event)",
        definition: {
          ar: "سجل تغيير واحد بنوعه ووقته ومفتاحه.",
          en: "A single change record with type, time, and key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- أحدث حدث لكل طلب بلا محذوف (محاكاة CDC)\nSELECT COUNT(*) live_orders, SUM(amount) revenue FROM (\n SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY event_at DESC) rn FROM order_events)\nWHERE rn=1 AND op<>'d'; -- 2 | 320.0",
    quiz: [
      {
        questionAr:
          "طلب محذوف من المصدر ما زال يضخم إيراد المستودع. آلية الالتقاط؟",
        questionEn:
          "An order deleted at source still inflates warehouse revenue. Capture mechanism?",
        optionsAr: [
          "استعلام تزايدي أعمى عن الحذف؛ الحل CDC",
          "المستودع يحتاج ذاكرة أكبر ليتذكر الحذف تلقائيًا دون أي إعداد",
          "اللوحة تعرض بيانات من سنة أخرى بسبب لون الرسم البياني فقط",
          "العملاء يعيدون إنشاء الطلب نفسه كل ليلة دون علم فريق البيانات",
        ],
        optionsEn: [
          "Incremental polling blind to deletes; CDC is the fix",
          "The warehouse needs more memory to remember deletes automatically unaided",
          "The dashboard shows another year's data because of chart colour only",
          "Customers recreate the same order nightly without the data team knowing",
        ],
        answer: 0,
        explanationAr:
          "الحذف لا يترك صفًا يقرأه الاستعلام؛ سجل المعاملات يراه حدثًا.",
        explanationEn:
          "A delete leaves no row for polling; the transaction log sees it as an event.",
      },
      {
        questionAr: "شغّلت الخط مرتين فتضاعف الإيراد. المبدأ المنتهك؟",
        questionEn:
          "You ran the pipeline twice and revenue doubled. Violated principle?",
        optionsAr: [
          "جمال اللوحات وتناسق ألوانها عبر الصفحات المختلفة كلها تقريبًا",
          "عدم التكرار في الأثر (Idempotency)",
          "سرعة الشبكة بين المكتب والمستودع السحابي في ساعات الذروة",
          "عدد الموظفين في فريق البيانات مقارنة بحجم الشركة الكلي",
        ],
        optionsEn: [
          "Dashboard beauty and colour consistency across all pages",
          "Idempotency",
          "Network speed between office and cloud warehouse at peak hours",
          "Data team headcount compared with overall company size",
        ],
        answer: 1,
        explanationAr:
          "إعادة التشغيل يقين مؤجل؛ خط لا يحتملها لا يحتمل الإنتاج.",
        explanationEn:
          "Rerunning is a deferred certainty; a pipeline that cannot survive it cannot survive production.",
      },
      {
        questionAr: "حدث تعديل قديم وصل بعد أحدث منه. الحماية؟",
        questionEn:
          "An old update event arrives after a newer one. Protection?",
        optionsAr: [
          "قبول كل حدث بترتيب وصوله دائمًا لأن الشبكة لا تخطئ أبدًا في الترتيب",
          "حذف الجدول كله وإعادة بنائه يدويًا عند كل حدث متأخر يصل",
          "حارس وقت: لا تحديث إلا بأحدث من المحفوظ",
          "تجاهل أوقات الأحداث والاعتماد على حجم الصف وحده في القرار",
        ],
        optionsEn: [
          "Accept every event in arrival order because networks never reorder",
          "Drop the whole table and rebuild manually at every late event",
          "Time guard: update only if newer than stored",
          "Ignore event times and decide by row size alone",
        ],
        answer: 2,
        explanationAr: "الترتيب بالوصول غير مضمون؛ وقت الحدث هو الحقيقة.",
        explanationEn:
          "Arrival order is not guaranteed; event time is the truth.",
      },
      {
        questionAr: "إعلانات يومية صغيرة مستقرة. آلية الالتقاط الأنسب؟",
        questionEn: "Small stable daily ads data. Best capture mechanism?",
        optionsAr: [
          "CDC لحظي بسجل معاملات معقد ومراقبة تأخر على مدار الساعة",
          "استعلام كل ثانية على واجهة الإعلانات رغم حدود المعدل الصارمة",
          "إدخال يدوي في جدول بيانات يرسله موظف كل صباح بالبريد",
          "تحميل كامل يومي بسيط وصحيح دائمًا",
        ],
        optionsEn: [
          "Real-time CDC with complex log and round-the-clock lag monitoring",
          "Polling the ads API every second despite strict rate limits",
          "Manual spreadsheet entry emailed by an employee each morning",
          "Daily full load: simple and always correct",
        ],
        answer: 3,
        explanationAr:
          "أبسط آلية تحقق الحاجة هي الصحيحة؛ التعقيد بلا مقابل خطأ.",
        explanationEn:
          "The simplest mechanism meeting the need is right; complexity without payoff is error.",
      },
    ],
  },
  {
    slug: "cloud-warehouse-snowflake-bigquery-duckdb",
    titleAr:
      "المستودع السحابي من الصفر (Cloud Warehouse): Snowflake وBigQuery وDuckDB",
    titleEn: "The Cloud Warehouse from Zero: Snowflake, BigQuery, and DuckDB",
    summaryAr:
      "ما المستودع السحابي ولماذا يختلف عن قاعدة بيانات التطبيق؟ تتعلم فصل التخزين عن الحوسبة، والتخزين العمودي (Columnar Storage)، وتقارن Snowflake وBigQuery وDuckDB بمعايير عملية، وتشغّل استعلامًا تحليليًا وتقرأ كلفته ومنطقه.",
    summaryEn:
      "What is a cloud warehouse and why does it differ from an application database? You learn storage/compute separation and columnar storage, compare Snowflake, BigQuery, and DuckDB on practical criteria, and run an analytical query reading its logic and cost shape.",
    duration: "75 دقيقة",
    source: "https://docs.snowflake.com/en/user-guide/intro-key-concepts",
    prerequisitesAr: [
      "دروس الخريطة والإدخال وCDC.",
      "فكرة جدول وصف وعمود واستعلام SELECT أساسي.",
    ],
    prerequisitesEn: [
      "Stack map, ingestion, and CDC lessons.",
      "Idea of table, row, column, and a basic SELECT.",
    ],
    objectivesAr: [
      "التمييز بين قاعدة معاملات OLTP ومستودع تحليلي OLAP.",
      "شرح فصل التخزين عن الحوسبة وأثره في الكلفة والتوسع.",
      "شرح التخزين العمودي ولماذا يسرّع التجميعات.",
      "مقارنة Snowflake وBigQuery وDuckDB بقرار مبرر لحالة.",
      "قراءة خطة استعلام بسيطة وتقدير ما يُمسح من بيانات.",
    ],
    objectivesEn: [
      "Distinguish OLTP transaction databases from OLAP analytical warehouses.",
      "Explain storage/compute separation and its cost/scaling effect.",
      "Explain columnar storage and why it speeds aggregations.",
      "Compare Snowflake, BigQuery, DuckDB with a justified decision.",
      "Read a simple query plan and estimate data scanned.",
    ],
    explanationAr: [
      "قاعدة بيانات التطبيق (OLTP: معالجة معاملات عبر الإنترنت) مصممة لآلاف عمليات صغيرة سريعة: إنشاء طلب، خصم مخزون، تسجيل دخول، كل عملية تلمس صفوفًا قليلة وتحتاج اتساقًا فوريًا. المستودع التحليلي (OLAP: معالجة تحليلية عبر الإنترنت) مصمم لأسئلة عكسية تمامًا: «إيراد كل شهر ومدينة وقناة لثلاث سنوات» يمسح ملايين الصفوف ويجمعها، ولا يعدّل صفًا واحدًا. تشغيل السؤال الثاني على قاعدة التطبيق يبطئ العملاء؛ وتشغيل الأول على المستودع بطيء ومكلف. لذلك تنقل المنظومة الحديثة نسخة تحليلية إلى مستودع متخصص وتترك قاعدة التطبيق لعملها. هذا الفصل — لا الأداة بعينها — هو قرار المعمارية الأول.",
      "سر المستودع السحابي مبدأان. أولًا فصل التخزين عن الحوسبة (Storage/Compute Separation): البيانات في تخزين كائني رخيص دائم، وقوة الحساب تُستأجر عند الاستعلام وتُطفأ بعده، فيدفع فريق صغير كلفة ساعات تحليل لا خادمًا يعمل طوال الشهر، ويتوسع الحساب لاستعلام ضخم ثم ينكمش. ثانيًا التخزين العمودي (Columnar Storage): تُحفظ قيم كل عمود متجاورة مضغوطة، فاستعلام يجمع عمود المبلغ فقط يقرأ ذلك العمود وحده لا كل أعمدة الصف، ومع ضغط عالٍ لقيم متشابهة يقل ما يُمسح جذريًا. أضف التقسيم (Partitioning) حسب التاريخ مثلًا فيُتخطى ما خارج نطاق السؤال، والتجميع العنقودي (Clustering) لترتيب الصفوف بما يُصفّى به غالبًا، وتصبح أسئلة على مليارات الصفوف عملية يومية.",
      "ثلاثة أسماء تمثل طيفًا. Snowflake مستودع سحابي مستقل عن مزود سحابة بعينه، بمفهوم مستودعات حساب افتراضية (Virtual Warehouses) تُشغَّل وتُقاس وتُطفأ، وشائع في الشركات متوسطة وكبيرة. BigQuery مستودع Google السحابي بلا خوادم تديرها، ونماذج تسعيره تاريخيًا مرتبطة بما يُمسح أو بسعة محجوزة — تحقق من الحالي رسميًا. DuckDB محرك تحليلي مفتوح يعمل داخل عملية واحدة على جهازك أو خادم واحد، بلا حساب سحابي، ممتاز للتعلم والتطوير المحلي وبيانات حتى حجم محترم، ويقرأ ملفات Parquet وCSV مباشرة. SQL بينها متقارب مع فروق لهجات، فمهارتك تنتقل؛ قرارك يبنى على حجم وكلفة وتشغيل وبيئة فريق لا على حماس مؤتمر.",
    ],
    explanationEn: [
      "An application database (OLTP, online transaction processing) is built for thousands of small fast operations: create order, decrement stock, log in — each touching few rows needing instant consistency. An analytical warehouse (OLAP, online analytical processing) is built for the opposite questions: 'revenue by month, city, and channel for three years' scans millions of rows and aggregates them, modifying none. Running the second question on the app database slows customers; running the first on the warehouse is slow and costly. So the modern stack moves an analytical copy into a specialized warehouse and leaves the app database to its job. This separation — not any specific tool — is the first architecture decision.",
      "Two principles power the cloud warehouse. First, storage/compute separation: data lives in cheap durable object storage, compute is rented during a query and switched off after, so a small team pays for analysis hours not a server running all month, and compute scales up for a huge query then shrinks. Second, columnar storage: each column's values are stored adjacently and compressed, so a query summing only the amount column reads that column alone, not every column of every row, and high compression of similar values radically reduces scanning. Add partitioning by date so out-of-range data is skipped, and clustering to order rows by common filters, and questions over billions of rows become daily routine.",
      "Three names span a spectrum. Snowflake is a cloud warehouse independent of any single cloud provider, with virtual warehouses you start, size, and stop, common in mid-size and large companies. BigQuery is Google's serverless cloud warehouse, its pricing historically tied to data scanned or reserved capacity — verify current terms officially. DuckDB is an open analytical engine running in a single process on your machine or one server, no cloud account, excellent for learning, local development, and respectably sized data, reading Parquet and CSV files directly. SQL across them is similar with dialect differences, so your skill transfers; decide on volume, cost, operations, and team environment, not conference enthusiasm.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — سؤال تحليلي على طلبات نور",
          en: "From zero: an easy example first — an analytical question over Noor's orders",
        },
        paragraphs: {
          ar: [
            "مثال سهل: إيراد كل يوم من طلبات مكتملة بعد إزالة التكرار. لاحظ أن الاستعلام يقرأ أعمدة قليلة (تاريخ، حالة، مبلغ، معرّف) ويجمع — نمط OLAP النموذجي الذي يبرع فيه التخزين العمودي. في محاكاة sqlite3 أدناه البيانات صغيرة، لكن شكل الاستعلام هو نفسه على مستودع بمليارات الصفوف.",
            "تنبيه تعليمي مقصود: لو جمعت الخام مباشرة دون إزالة تكرار لحصلت على إيراد يوم 2026-01-01 بقيمة 280 من 3 صفوف فيها المكرر، بدل 200 الصحيحة من طلبين. المستودع السريع فوق منطق خاطئ يعطيك خطأً سريعًا؛ السرعة لا تعوض النمذجة، وهذا جسرنا لوحدة dbt القادمة.",
          ],
          en: [
            "Easy example: daily revenue from completed orders after deduplication. The query reads few columns (date, status, amount, id) and aggregates — the classic OLAP pattern columnar storage excels at. In the sqlite3 simulation below data is tiny, but the query shape is identical on a warehouse with billions of rows.",
            "A deliberate teaching warning: summing raw directly without dedup gives 2026-01-01 revenue 280 from 3 rows including the duplicate, instead of the correct 200 from 2 orders. A fast warehouse over wrong logic gives you fast errors; speed never compensates for modelling — our bridge to the dbt unit ahead.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إيراد يومي بعد إزالة التكرار (محاكاة sqlite3)\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY _loaded_at DESC) AS rn\n  FROM raw_orders\n)\nSELECT ordered_at, COUNT(*) AS orders, SUM(amount) AS revenue\nFROM deduped\nWHERE rn = 1 AND status = 'completed'\nGROUP BY ordered_at ORDER BY ordered_at;",
          explanation: {
            ar: "يوم 2026-01-01: طلبان وإيراد 200 (120+80). يوم 2026-01-02: طلب وإيراد 200. المجموع 400 يطابق درسنا الأول: تطابق عبر الاستعلامات علامة منطق سليم.",
            en: "2026-01-01: 2 orders, revenue 200 (120+80). 2026-01-02: 1 order, revenue 200. Total 400 matches lesson one: agreement across queries signals sound logic.",
          },
          expectedOutput:
            "ordered_at | orders | revenue\n2026-01-01 | 2      | 200.0\n2026-01-02 | 1      | 200.0",
        },
      },
      {
        title: {
          ar: "اختيار المستودع بمعايير لا بانطباع",
          en: "Choosing a warehouse by criteria, not impression",
        },
        paragraphs: {
          ar: [
            "اسأل قبل الاسم: كم حجم البيانات ونموها؟ كم استعلامًا متزامنًا ومن؟ أين تعيش بقية بنيتك السحابية؟ ما مهارات الفريق؟ هل تحتاج مشاركة بيانات مع شركاء؟ هل يكفي محرك محلي لمرحلتك؟ شركة ناشئة ببيانات غيغابايتات قد تبدأ بـDuckDB أو مستودع سحابي صغير وتتعلم، وشركة بمئات المحللين المتزامنين تحتاج عزل أحمال (Workload Isolation) حتى لا يخنق استعلام ثقيل لوحات الإدارة.",
            "كلفة المستودع سلوك قبل أن تكون سعرًا: استعلام SELECT * على جدول ضخم بلا تصفية يمسح كل شيء ويدفع ثمنه في نماذج المسح أو يحجز حسابًا طويلًا في نماذج الوقت. عادات كتابة SQL — أعمدة محددة، تصفية تاريخ مبكرة، تجميع قبل الربط — تخفض الفاتورة أكثر من أي تفاوض شراء. سنفصل حوكمة الكلفة في درس لاحق؛ هنا ازرع العادة.",
          ],
          en: [
            "Ask before naming: how much data and growth? How many concurrent queries from whom? Where does the rest of your cloud live? Team skills? Data sharing with partners? Is a local engine enough for your stage? A startup with gigabytes may start with DuckDB or a small cloud warehouse and learn; a company with hundreds of concurrent analysts needs workload isolation so one heavy query does not choke executive dashboards.",
            "Warehouse cost is behaviour before price: SELECT * over a huge table with no filter scans everything and pays for it under scan-based models or holds compute long under time-based ones. SQL habits — named columns, early date filters, aggregate before joining — cut the bill more than any procurement negotiation. Cost governance gets its own lesson later; plant the habit here.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: Snowflake أم BigQuery أم DuckDB؟",
            en: "Decision table: Snowflake, BigQuery, or DuckDB?",
          },
          headers: {
            ar: ["الحالة", "الميل", "المبرر"],
            en: ["Situation", "Lean", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "تعلم وتطوير محلي وبيانات متوسطة",
                "DuckDB",
                "بلا حساب سحابي، سريع، يقرأ ملفات مباشرة",
              ],
              cellsEn: [
                "Learning, local dev, medium data",
                "DuckDB",
                "No cloud account, fast, reads files directly",
              ],
            },
            {
              cellsAr: [
                "بنية Google Cloud وفريق يريد بلا خوادم",
                "BigQuery",
                "تكامل سحابي وإدارة صفرية للبنية",
              ],
              cellsEn: [
                "Google Cloud estate, serverless preference",
                "BigQuery",
                "Cloud integration, zero infrastructure management",
              ],
            },
            {
              cellsAr: [
                "أحمال متعددة الفرق وعزل حساب صارم",
                "Snowflake",
                "مستودعات افتراضية منفصلة لكل حمل",
              ],
              cellsEn: [
                "Multi-team workloads, strict compute isolation",
                "Snowflake",
                "Separate virtual warehouses per workload",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة متزامنة كثيرة",
                "سحابي كبير أيًا كان",
                "توسع وعزل وحوكمة ناضجة مطلوبة",
              ],
              cellsEn: [
                "Huge data, high concurrency",
                "A large cloud warehouse either way",
                "Scale, isolation, mature governance required",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متوسط قيمة الطلب ولماذا يهم تعريفه",
          en: "Average order value and why its definition matters",
        },
        paragraphs: {
          ar: [
            "مقياس ثانٍ من البيانات نفسها: متوسط قيمة الطلب (Average Order Value, AOV) يساوي الإيراد مقسومًا على الطلبات المكتملة بعد إزالة التكرار: 400 على 3 يساوي 133.33. بسيط حسابيًا، خطير تعريفيًا: هل يشمل المسترد؟ هل يقسم على طلبات أم عملاء؟ كل مقياس في منظومتك يحتاج تعريفًا مكتوبًا بهذا الوضوح قبل أن يصل لوحة.",
            "لاحظ أن المستودع أجاب سؤالين مختلفين من جدول خام واحد دون نسخ بيانات أو تعديلها. هذه مرونة ELT: الخام واحد، والأسئلة تتعدد في طبقة التحويل. عندما تتكاثر الأسئلة والتعريفات تبدأ الحاجة لتنظيمها كنماذج مختبرة موثقة — وهو عمل dbt في الوحدة الثانية.",
          ],
          en: [
            "A second metric from the same data: average order value (AOV) equals revenue over completed deduped orders: 400 over 3 is 133.33. Arithmetically simple, definitionally dangerous: does it include refunds? Divide by orders or customers? Every metric in your stack needs a written definition this clear before reaching a dashboard.",
            "Notice the warehouse answered two different questions from one raw table without copying or modifying data. That is ELT flexibility: one raw, many questions in the transformation layer. As questions and definitions multiply, they need organizing as tested documented models — dbt's job in unit two.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- متوسط قيمة الطلب من مكتمل بلا تكرار (محاكاة)\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (\n    PARTITION BY order_id ORDER BY _loaded_at DESC) AS rn\n  FROM raw_orders\n)\nSELECT ROUND(AVG(amount), 2) AS aov, COUNT(*) AS orders\nFROM deduped WHERE rn = 1 AND status = 'completed';",
          explanation: {
            ar: "المتوسط 133.33 من 3 طلبات. اكتب التعريف بجانب الرقم دائمًا: مكتمل فقط، بلا تكرار، قبل أو بعد الاسترداد؟",
            en: "Average 133.33 over 3 orders. Always write the definition beside the number: completed only, deduplicated, before or after refunds?",
          },
          expectedOutput: "aov    | orders\n133.33 | 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تنبيه: لا تحليلات ثقيلة على قاعدة الإنتاج",
            en: "Warning: no heavy analytics on the production database",
          },
          body: {
            ar: "استعلام تجميعي على قاعدة المتجر وقت الذروة قد يبطئ إتمام الشراء للعملاء. انسخ تحليليًا إلى المستودع واترك الإنتاج لمعاملاته.",
            en: "An aggregation query on the store database at peak may slow checkout for customers. Copy analytically to the warehouse and leave production to its transactions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SELECT * عادة يومية",
          en: "Mistake: SELECT * as a daily habit",
        },
        body: {
          ar: "يمسح أعمدة لا تحتاجها ويدفع كلفتها ويخفي قصد الاستعلام. سمِّ أعمدتك دائمًا.",
          en: "Scans columns you do not need, pays for them, hides query intent. Always name columns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستودع عملاق لبيانات صغيرة",
          en: "Mistake: a giant warehouse for tiny data",
        },
        body: {
          ar: "كلفة وتعقيد بلا مقابل. ابدأ بحجم مرحلتك واترك مسار نمو واضحًا.",
          en: "Cost and complexity with no payoff. Start at your stage's size with a clear growth path.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط OLTP وOLAP في نظام واحد",
          en: "Mistake: mixing OLTP and OLAP in one system",
        },
        body: {
          ar: "تحليلات تخنق معاملات العملاء أو العكس. افصل الأحمال معماريًا.",
          en: "Analytics choke customer transactions or vice versa. Separate workloads architecturally.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر مستودعًا لثلاث شركات",
          en: "Exercise: choose a warehouse for three companies",
        },
        prompt: {
          ar: "اختر وبرر: (1) متعلم فردي، (2) شركة على Google Cloud بمحللين كثيرين، (3) مؤسسة بفرق متعددة وعزل أحمال صارم.",
          en: "Choose and justify: (1) solo learner, (2) Google Cloud company with many analysts, (3) enterprise with multiple teams and strict workload isolation.",
        },
        requirements: {
          ar: [
            "اختيار لكل حالة بمعيار من الجدول.",
            "ذكر ما ستتحقق منه رسميًا قبل الشراء.",
          ],
          en: [
            "A choice per case with a table criterion.",
            "State what you will verify officially before buying.",
          ],
        },
        hint: {
          ar: "الحجم والتزامن والبيئة قبل الاسم.",
          en: "Volume, concurrency, environment before the name.",
        },
        solution: {
          language: "bash",
          code: "cat > warehouse-choices.txt <<'EOF'\nsolo learner      -> DuckDB local, zero cloud account\nGCP many analysts -> BigQuery serverless, verify pricing model\nenterprise teams  -> Snowflake virtual warehouses per workload\nbefore buying: verify current pricing/features in official docs\nEOF\ncat warehouse-choices.txt",
          explanation: {
            ar: "قرارات مبررة بمعايير قابلة للمراجعة عندما تتغير الظروف.",
            en: "Decisions justified by criteria reviewable when circumstances change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أعد كتابة استعلام مكلف",
          en: "Exercise: rewrite an expensive query",
        },
        prompt: {
          ar: "أعد كتابة SELECT * FROM orders بلا تصفية إلى استعلام إيراد آخر 30 يومًا بأعمدة مسماة وتصفية مبكرة.",
          en: "Rewrite SELECT * FROM orders with no filter into last-30-days revenue with named columns and early filtering.",
        },
        requirements: {
          ar: ["أعمدة مسماة فقط وتصفية تاريخ.", "تعليل ما قلّ مسحه ولماذا."],
          en: [
            "Named columns only and a date filter.",
            "Explain what scanning reduced and why.",
          ],
        },
        hint: {
          ar: "التخزين العمودي يكافئ تسمية الأعمدة والتقسيم يكافئ تصفية التاريخ.",
          en: "Columnar storage rewards named columns; partitioning rewards date filters.",
        },
        solution: {
          language: "sql",
          code: "-- إيراد آخر 30 يومًا: أعمدة مسماة وتصفية مبكرة\nSELECT ordered_at, SUM(amount) AS revenue\nFROM deduped_orders\nWHERE status = 'completed'\n  AND ordered_at >= CURRENT_DATE - INTERVAL '30' DAY\nGROUP BY ordered_at ORDER BY ordered_at;",
          explanation: {
            ar: "أعمدة أقل وصفوف أقل بفضل التقسيم تعني مسحًا وكلفة أقل ونتيجة أوضح قصدًا.",
            en: "Fewer columns and rows via partitioning mean less scanning, lower cost, clearer intent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OLTP لمعاملات صغيرة سريعة، وOLAP لأسئلة تجميعية ضخمة؛ افصلهما.",
      "فصل التخزين عن الحوسبة يجعل الكلفة على قدر الاستخدام والتوسع مرنًا.",
      "التخزين العمودي والتقسيم يقللان ما يُمسح في كل سؤال.",
      "DuckDB للتعلم والمحلي، وSnowflake/BigQuery للسحابة بأحمالها.",
      "كلفة المستودع سلوك SQL قبل أن تكون سعر اشتراك.",
    ],
    takeawaysEn: [
      "OLTP for small fast transactions, OLAP for huge aggregations; separate them.",
      "Storage/compute separation makes cost follow usage with elastic scale.",
      "Columnar storage and partitioning reduce what each question scans.",
      "DuckDB for learning/local, Snowflake/BigQuery for cloud workloads.",
      "Warehouse cost is SQL behaviour before subscription price.",
    ],
    glossary: [
      {
        term: "المستودع السحابي (Cloud Warehouse)",
        definition: {
          ar: "قاعدة تحليلية سحابية بتخزين وحوسبة منفصلين.",
          en: "A cloud analytical database with separated storage and compute.",
        },
      },
      {
        term: "OLTP",
        definition: {
          ar: "معالجة معاملات صغيرة سريعة لقاعدة التطبيق.",
          en: "Small fast transaction processing for the app database.",
        },
      },
      {
        term: "OLAP",
        definition: {
          ar: "معالجة تحليلية تجميعية على صفوف ضخمة.",
          en: "Aggregating analytical processing over huge row counts.",
        },
      },
      {
        term: "التخزين العمودي (Columnar Storage)",
        definition: {
          ar: "حفظ قيم كل عمود متجاورة مضغوطة لتسريع التجميع.",
          en: "Storing each column's values adjacently compressed to speed aggregation.",
        },
      },
      {
        term: "التقسيم (Partitioning)",
        definition: {
          ar: "تنظيم البيانات بمفتاح كالتاريخ لتخطي ما خارج السؤال.",
          en: "Organizing data by a key like date to skip out-of-scope parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- إيراد يومي OLAP من خام نور (محاكاة)\nSELECT ordered_at, SUM(amount) revenue FROM deduped_orders\nWHERE status='completed' GROUP BY ordered_at; -- 200 + 200",
    quiz: [
      {
        questionAr:
          "استعلام إيراد ثلاث سنوات يبطئ إتمام شراء العملاء. السبب المعماري؟",
        questionEn:
          "A three-year revenue query slows customer checkout. Architectural cause?",
        optionsAr: [
          "تحليل OLAP يعمل على قاعدة OLTP الإنتاجية",
          "ألوان واجهة المتجر ثقيلة على متصفحات العملاء في ساعات الذروة المسائية",
          "عدد المنتجات في الكتالوج أكبر مما يحتمله أي متجر إلكتروني حديث",
          "فريق التسويق أرسل حملة بريدية كبيرة في اليوم نفسه مصادفة",
        ],
        optionsEn: [
          "OLAP analytics running on the OLTP production database",
          "Store interface colours are heavy on customer browsers at evening peak",
          "The catalogue has more products than any modern online store can hold",
          "Marketing coincidentally sent a large email campaign the same day",
        ],
        answer: 0,
        explanationAr:
          "أحمال مختلفة الطبيعة تحتاج أنظمة منفصلة: نسخة تحليلية للمستودع.",
        explanationEn:
          "Workloads of different nature need separate systems: an analytical copy in the warehouse.",
      },
      {
        questionAr: "لماذا يسرّع التخزين العمودي جمع عمود المبلغ؟",
        questionEn:
          "Why does columnar storage speed summing the amount column?",
        optionsAr: [
          "لأنه يخزن البيانات في ذاكرة المتصفح عند كل محلل يعمل على اللوحة",
          "يقرأ عمود المبلغ وحده مضغوطًا لا كل الأعمدة",
          "لأنه يلغي الحاجة إلى كتابة SQL أصلًا في أي استعلام تحليلي حديث",
          "لأنه يضاعف عدد الصفوف فيبدو الجمع أسرع بصريًا على الشاشة فقط",
        ],
        optionsEn: [
          "Because it stores data in each analyst's browser memory",
          "It reads only the compressed amount column, not all columns",
          "Because it removes the need to write SQL in any modern analytical query",
          "Because it doubles row counts so summing merely looks faster on screen",
        ],
        answer: 1,
        explanationAr: "قراءة أقل بيانات مضغوطة تعني مسحًا وكلفة ووقتًا أقل.",
        explanationEn:
          "Reading less compressed data means less scanning, cost, and time.",
      },
      {
        questionAr: "متعلم فردي ببيانات متوسطة بلا حساب سحابي. البداية الأنسب؟",
        questionEn: "Solo learner, medium data, no cloud account. Best start?",
        optionsAr: [
          "مستودع مؤسسي متعدد الفرق بعزل أحمال صارم وحوكمة معقدة كاملة",
          "قاعدة إنتاج متجر حقيقي للتجريب عليها مباشرة وقت الذروة اليومية",
          "DuckDB محليًا مع SQL نفسه تقريبًا",
          "جداول ورقية يدوية حتى تكبر البيانات بما يكفي لأي أداة رقمية",
        ],
        optionsEn: [
          "An enterprise multi-team warehouse with strict isolation and full governance",
          "A real store production database to experiment on at daily peak",
          "DuckDB locally with nearly the same SQL",
          "Manual paper tables until data grows enough for any digital tool",
        ],
        answer: 2,
        explanationAr: "حجم المرحلة يحدد الأداة؛ المهارة تنتقل لاحقًا للسحابة.",
        explanationEn:
          "Stage size determines the tool; the skill transfers to cloud later.",
      },
      {
        questionAr:
          "فاتورة مستودع قفزت بعد استعلامات SELECT * بلا تصفية. الدرس؟",
        questionEn:
          "Warehouse bill jumped after unfiltered SELECT * queries. Lesson?",
        optionsAr: [
          "المستودعات ترفع أسعارها عشوائيًا كل أسبوع دون إشعار أي عميل",
          "الحل حذف كل البيانات القديمة فورًا دون سؤال أصحاب اللوحات عنها",
          "المحللون يحتاجون شاشات أكبر ليرتكبوا أخطاء أقل في كتابة الاستعلام",
          "الكلفة سلوك SQL: أعمدة مسماة وتصفية مبكرة",
        ],
        optionsEn: [
          "Warehouses raise prices randomly weekly without notifying customers",
          "Delete all old data immediately without asking dashboard owners",
          "Analysts need bigger monitors to make fewer query-writing mistakes",
          "Cost is SQL behaviour: named columns, early filters",
        ],
        answer: 3,
        explanationAr:
          "ما تمسحه تدفع ثمنه؛ عادات الاستعلام تخفض الفاتورة فعليًا.",
        explanationEn:
          "What you scan you pay for; query habits genuinely cut the bill.",
      },
    ],
  },
];
