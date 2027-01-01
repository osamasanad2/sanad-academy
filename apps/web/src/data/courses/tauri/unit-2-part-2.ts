import type { CourseLesson } from "@/data/course-types";

export const tauriUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "tauri-ipc-deep-dive",
    titleAr:
      "عمق `IPC`: تسلسل وأداء وبيانات ثنائية وحدود الجسر التي يجب ألا تتجاوزها",
    titleEn:
      "IPC in depth: serialization, performance, binary data, and bridge limits you must not cross",
    summaryAr:
      "الجسر بين الواجهة والنواة ليس استدعاء دالة عاديًا: كل عبور تسلسل ونسخ وجدولة، وكل حمولة ضخمة أو استدعاءات متلاطمة تظهر بطئًا وتجميدًا. نفهم هنا كلفة `IPC` الحقيقية، ونقل البيانات الثنائية بكفاءة، وتجميع الاستدعاءات، ومهلات وإلغاء العمليات الطويلة، ومتى يكون الحل إعادة تصميم العقد لا تحسين الجسر. من يفهم حدود الجسر يصمم أوامر قليلة غنية بدل آلاف الاستدعاءات الفقيرة.",
    summaryEn:
      "The bridge between UI and core is not an ordinary function call: every crossing serializes, copies, and schedules, and every huge payload or storm of calls appears as slowness and freezing. We understand IPC's real cost here, efficient binary data transfer, call batching, timeouts and cancelling long operations, and when the solution is redesigning the contract, not optimizing the bridge. Whoever understands bridge limits designs few rich commands instead of thousands of poor calls.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/concept/inter-process-communication/",
    prerequisitesAr: [
      "أوامر وأحداث وقنوات من الدروس السابقة؛ وتجربة بطء أو حمولة كبيرة واجهتها أو تتوقعها.",
      "فهم التسلسل `JSON` وكلفته النسبية مقارنة باستدعاء دالة داخل عملية واحدة.",
      "قياس قبل تحسين: استعداد لأدوات قياس زمن بسيطة في الواجهة والنواة.",
    ],
    prerequisitesEn: [
      "Commands, events, and channels from previous lessons; and experience of slowness or large payloads faced or expected.",
      "Understanding JSON serialization and its relative cost versus an in-process function call.",
      "Measure before optimizing: readiness for simple timing tools in UI and core.",
    ],
    objectivesAr: [
      "تقدير كلفة عبور الجسر وقياسها بدل تخمينها.",
      "تجميع استدعاءات صغيرة متتابعة في أوامر غنية قليلة.",
      "نقل بيانات ثنائية كبيرة بالطريق الصحيح بدل `JSON` منتفخ.",
      "إلغاء عمليات طويلة ومهلات تحمي الواجهة من انتظار أبدي.",
      "إعادة تصميم عقد يخنق الجسر بدل تحسينات تجميلية حوله.",
    ],
    objectivesEn: [
      "Estimate and measure bridge-crossing cost instead of guessing it.",
      "Batch small sequential calls into few rich commands.",
      "Transfer large binary data the right way instead of bloated JSON.",
      "Cancel long operations and use timeouts protecting the UI from eternal waiting.",
      "Redesign a contract choking the bridge instead of cosmetic optimizations around it.",
    ],
    explanationAr: [
      "كل استدعاء أمر رحلة كاملة: تسلسل وسائط الواجهة إلى `JSON`، عبور الجسر، فك تسلسل إلى أنواع `Rust`، تنفيذ، ثم الرحلة العكسية بالرد. لاستدعاءات صغيرة الكلفة ضئيلة لا تُذكر، لكنها تتضاعف مع آلاف الاستدعاءات أو حمولات ميغابايتية: قائمة تُجلب عنصرًا عنصرًا، أو صورة تُمرر `Base64` داخل `JSON` منتفخة بثلث حجمها. القاعدة الأولى: صمّم أوامر تجلب شاشة كاملة دفعة واحدة، وردودًا تحمل ما تحتاجه الشاشة فقط لا سجل قاعدة البيانات كله.",
      "البيانات الثنائية لها طرق أذكى من `JSON`: أوامر ترجع `tauri::ipc::Response` بجسم ثنائي خام للصور والملفات، وبروتوكول الأصول لعرض ملفات محلية بنطاق معلن، ومسارات ملفات تتعامل معها النواة مباشرة بدل تمرير محتواها عبر الجسر ذهابًا وإيابًا. اسأل دائمًا: هل تحتاج الواجهة البيانات نفسها أم نتيجة معالجتها؟ معالجة في النواة وردّ خلاصة صغيرة أسرع وأأمن من شحن الخام للواجهة لتعالجه هناك.",
      "العمليات الطويلة تحتاج إلغاء ومهلة: مستخدم يغلق شاشة تنزيل أو يغيّر رأيه يجب أن يستطيع الإيقاف، ونواة تنتظر شبكة ميتة يجب ألا تعلّق الواجهة أبديًا. نمط عملي: معرّف عملية في الحالة مع علم إلغاء (`AtomicBool`) يفحصه العمل دوريًا، وأمر إلغاء يضعه، ومهلات شبكة وملفات صريحة في النواة ترد خطأ مكتوبًا عند تجاوزها. إلغاء لا يفحصه العمل وهم، ومهلة بلا رسالة مستخدم مفهومة نصف حل.",
      "أحيانًا المشكلة عقد لا جسر: واجهة تستدعي أمرًا لكل صف في جدول ألف صف، أو حدث تقدم لكل بايت، أو حالة نواة تُستطلع كل إطار رسم. الحل إعادة تصميم: أمر واحد يرجع الصفحة كاملة، تقدم مخنوق النسبة، ودفع أحداث عند التغيّر فقط. قِس أولًا بزمن حول الاستدعاءات في الواجهة وسجلات في النواة، وحدّد عنق الزجاجة الحقيقي — تسلسل أم عدد أم عمل ذاته — ثم عالج السبب لا العرض.",
    ],
    explanationEn: [
      "Every command call is a full journey: serializing UI arguments to JSON, crossing the bridge, deserializing into Rust types, executing, then the return journey with the reply. For small calls the cost is negligible, but it multiplies with thousands of calls or megabyte payloads: a list fetched item by item, or an image passed as Base64 inside JSON bloated by a third of its size. First rule: design commands fetching a whole screen at once, with replies carrying only what the screen needs, not the entire database record.",
      "Binary data has smarter paths than JSON: commands returning tauri::ipc::Response with a raw binary body for images and files, the asset protocol for displaying local files under a declared scope, and file paths the core handles directly instead of shuttling content over the bridge. Always ask: does the UI need the data itself or the result of processing it? Processing in the core and replying with a small summary is faster and safer than shipping raw data to the UI to process there.",
      "Long operations need cancellation and timeouts: a user closing a download screen or changing their mind must be able to stop, and a core waiting on a dead network must not hang the UI eternally. A practical pattern: an operation ID in state with a cancellation flag (AtomicBool) the work checks periodically, a cancel command setting it, and explicit network and file timeouts in the core replying with a typed error when exceeded. Cancellation the work never checks is illusion, and a timeout without an understandable user message is half a solution.",
      "Sometimes the problem is contract, not bridge: a UI calling a command per row in a thousand-row table, a progress event per byte, or core state polled every animation frame. The solution is redesign: one command returning the whole page, percentage-throttled progress, and event pushing only on change. Measure first with timing around calls in the UI and logs in the core, identify the real bottleneck—serialization, count, or the work itself—then treat the cause, not the symptom.",
    ],
    sections: [
      {
        title: {
          ar: "تجميع الاستدعاءات: شاشة كاملة بأمر واحد",
          en: "Batching calls: a whole screen in one command",
        },
        paragraphs: {
          ar: [
            "بدل ألف استدعاء لعناصر قائمة، أمر واحد يرجع الصفحة مع عددها الكلي وحالة المزامنة — كل ما ترسمه الشاشة في رحلة واحدة. لاحظ أن الرد مصمم للشاشة لا نسخة من جداول قاعدة البيانات؛ عقد غني مقصود لا تسريب داخلي.",
            "الترقيم (`Pagination`) جزء من العقد من البداية؛ قائمة تنمو بلا حد ستخنق الجسر والواجهة معًا مهما حسّنت التسلسل.",
          ],
          en: [
            "Instead of a thousand calls for list items, one command returns the page with its total count and sync state—everything the screen draws in one journey. Notice the reply is designed for the screen, not a copy of database tables; a deliberate rich contract, not internal leakage.",
            "Pagination is part of the contract from the start; an unboundedly growing list will choke bridge and UI together however you tune serialization.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            "#[derive(serde::Serialize)]\nstruct NotesPage {\n    items: Vec<NoteSummary>,\n    total: usize,\n    synced: bool,\n}\n\n#[tauri::command]\nfn list_notes_page(state: State<'_, NotesState>,\n                   offset: usize, limit: usize) -> NotesPage {\n    let notes = state.notes.lock().unwrap();\n    let items = notes.iter().skip(offset).take(limit.min(100))\n        .map(|n| NoteSummary { id: n.id, title: n.title.clone(),\n                               words: n.body.split_whitespace().count() })\n        .collect();\n    NotesPage { items, total: notes.len(), synced: true }\n}",
          explanation: {
            ar: "صفحة كاملة برحلة واحدة وحد أقصى لحجم الصفحة يفرضه العقد نفسه.",
            en: "A whole page in one journey with a contract-enforced maximum page size.",
          },
          expectedOutput: "{ items: [...50 notes], total: 1200, synced: true }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حدّ حجم الصفحة في النواة لا الواجهة",
            en: "Note: page-size limit in the core, not the UI",
          },
          body: {
            ar: "واجهة تطلب مليون عنصر يجب أن تتلقى حدًا معقولًا من العقد؛ الحماية من الحمولات العملاقة مسؤولية النواة دائمًا.",
            en: "A UI requesting a million items must receive a reasonable contract limit; protection from giant payloads is always the core's responsibility.",
          },
        },
      },
      {
        title: {
          ar: "بيانات ثنائية بلا انتفاخ `JSON`",
          en: "Binary data without JSON bloat",
        },
        paragraphs: {
          ar: [
            "صورة مصغرة أو ملف صوتي يعبر `Base64` داخل `JSON` يكبر بثلثه ويُسلسَل ويُفك مرتين. الطرق الصحيحة: رد ثنائي خام من أمر، أو بروتوكول أصول لملف محلي بنطاق، أو معالجة في النواة ورد خلاصة. اختر بحسب مصدر البيانات وحجمها وتكرار عرضها.",
            "اسأل قبل الشحن: هل تحتاج الواجهة الخام أم النتيجة؟ عدّ كلمات ملف ضخم في النواة وردّ رقم، لا شحن الملف كله للواجهة لتعدّه هناك.",
          ],
          en: [
            "A thumbnail or audio file crossing as Base64 inside JSON grows by a third and serializes/deserializes twice. The right paths: a raw binary reply from a command, the asset protocol for a scoped local file, or core processing with a summary reply. Choose by data source, size, and display frequency.",
            "Ask before shipping: does the UI need the raw or the result? Count a huge file's words in the core and reply a number, not ship the whole file to the UI to count there.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            "use tauri::ipc::Response;\n\n#[tauri::command]\nfn note_thumbnail(id: u64) -> Result<Response, String> {\n    // بايتات خام تعبر كجسم ثنائي، لا Base64 في JSON.\n    let png_bytes: Vec<u8> = render_thumbnail(id)?;\n    Ok(Response::new(png_bytes))\n}\n// UI receives an ArrayBuffer and builds a Blob URL for <img>.",
          explanation: {
            ar: "جسم ثنائي خام يعبر الجسر بلا انتفاخ تسلسل؛ للصور والملفات الصغيرة المتكررة.",
            en: "A raw binary body crossing the bridge without serialization bloat; for repeated small images and files.",
          },
          expectedOutput: "ArrayBuffer (PNG bytes)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عالج في النواة وردّ الخلاصة",
            en: "Tip: process in the core, reply with the summary",
          },
          body: {
            ar: "كلما أمكن، الخام يبقى حيث هو والنتيجة الصغيرة تعبر. أسرع جسر هو الذي لا تعبره البيانات الضخمة أصلًا.",
            en: "Whenever possible, raw stays where it is and the small result crosses. The fastest bridge is one huge data never crosses.",
          },
        },
      },
      {
        title: {
          ar: "إلغاء ومهلة لعملية طويلة",
          en: "Cancellation and timeout for a long operation",
        },
        paragraphs: {
          ar: [
            "علم إلغاء في الحالة يفحصه العمل كل دفعة، وأمر إلغاء يضعه من الواجهة، ومهلة صريحة تحمي من انتظار أبدي. لاحظ أن الإلغاء تعاوني: العمل يجب أن يفحص ويتوقف بنظافة ويحرر موارده، لا أن يُقتل قسرًا في منتصف كتابة ملف.",
            "أعلم الواجهة بنتيجة الإلغاء حدثًا أو ردًا مميزًا عن النجاح والفشل؛ حالة «أُلغي» صادقة تختلف عن «فشل» في تجربة المستخدم.",
          ],
          en: [
            "A cancellation flag in state the work checks each batch, a cancel command setting it from the UI, and an explicit timeout guarding against eternal waiting. Notice cancellation is cooperative: work must check, stop cleanly, and release resources, not be force-killed mid-file-write.",
            "Inform the UI of cancellation distinctly from success and failure; an honest 'cancelled' state differs from 'failed' in user experience.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            "use std::sync::atomic::{AtomicBool, Ordering};\n\nstruct JobsState { cancel: AtomicBool }\n\n#[tauri::command]\nfn cancel_job(state: State<'_, JobsState>) {\n    state.cancel.store(true, Ordering::SeqCst);\n}\n\n#[tauri::command]\nasync fn process_batch(state: State<'_, JobsState>) -> Result<usize, String> {\n    state.cancel.store(false, Ordering::SeqCst);\n    let mut done = 0;\n    for item in 0..10_000 {\n        if state.cancel.load(Ordering::SeqCst) {\n            return Err(\"cancelled\".into()); // نتيجة مميزة صادقة\n        }\n        process_one(item);\n        done += 1;\n    }\n    Ok(done)\n}",
          explanation: {
            ar: "إلغاء تعاوني بعلم يفحصه العمل دوريًا ونتيجة مميزة صادقة للواجهة.",
            en: "Cooperative cancellation with a periodically checked flag and a distinct honest outcome for the UI.",
          },
          expectedOutput: "cancelled",
        },
        table: {
          title: {
            ar: "عنق الزجاجة: تشخيص قبل علاج",
            en: "Bottleneck: diagnose before treating",
          },
          headers: {
            ar: ["العرض", "السبب الأرجح", "القياس", "العلاج"],
            en: ["Symptom", "Likeliest cause", "Measurement", "Treatment"],
          },
          rows: [
            {
              cellsAr: [
                "بطء قائمة طويلة",
                "استدعاء لكل عنصر",
                "عدّ الاستدعاءات لكل شاشة",
                "أمر صفحة واحد مرقّم",
              ],
              cellsEn: [
                "Long list slowness",
                "A call per item",
                "Count calls per screen",
                "One paginated page command",
              ],
            },
            {
              cellsAr: [
                "تجميد عند عرض صور",
                "`Base64` في `JSON` ضخم",
                "حجم الحمولة العابرة",
                "رد ثنائي أو بروتوكول أصول",
              ],
              cellsEn: [
                "Freeze displaying images",
                "Huge Base64 in JSON",
                "Crossing payload size",
                "Binary reply or asset protocol",
              ],
            },
            {
              cellsAr: [
                "واجهة ترتجف أثناء تقدم",
                "أحداث تقدم لكل بايت",
                "معدل رسائل القناة",
                "خنق بالنسبة المئوية",
              ],
              cellsEn: [
                "UI jitters during progress",
                "Progress events per byte",
                "Channel message rate",
                "Percentage throttling",
              ],
            },
            {
              cellsAr: [
                "انتظار لا ينتهي",
                "لا مهلة ولا إلغاء",
                "زمن العملية بلا حد",
                "مهلة صريحة وإلغاء تعاوني",
              ],
              cellsEn: [
                "Endless waiting",
                "No timeout or cancellation",
                "Unbounded operation time",
                "Explicit timeout and cooperative cancel",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إلغاء لا يفحصه العمل وهم",
            en: "Warning: cancellation the work never checks is illusion",
          },
          body: {
            ar: "زر إلغاء يضع علمًا لا يقرأه العمل يخدع المستخدم ويبقي العملية تعمل. افحص العلم في حلقة العمل واختبر الإلغاء فعليًا.",
            en: "A cancel button setting a flag the work never reads deceives the user and keeps the operation running. Check the flag in the work loop and actually test cancellation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: استدعاء لكل صف في جدول",
          en: "Trap: a call per table row",
        },
        body: {
          ar: "ألف رحلة جسر لشاشة واحدة بطء مضمون. أمر صفحة غني واحد مرقّم هو العقد الصحيح.",
          en: "A thousand bridge journeys for one screen is guaranteed slowness. One rich paginated page command is the right contract.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: بيانات ضخمة `Base64` داخل `JSON`",
          en: "Trap: huge data as Base64 inside JSON",
        },
        body: {
          ar: "انتفاخ ثلث وتسلسل مزدوج وتجميد واجهة. رد ثنائي أو بروتوكول أصول أو خلاصة معالجة نواة.",
          en: "A third bloat, double serialization, and UI freezing. Binary reply, asset protocol, or core-processed summary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تحسين بلا قياس",
          en: "Trap: optimizing without measuring",
        },
        body: {
          ar: "تخمين عنق الزجاجة يعالج أعراضًا ويترك السبب. قِس عدد الاستدعاءات وحجم الحمولات وزمن العمل أولًا.",
          en: "Guessing the bottleneck treats symptoms and leaves the cause. Measure call count, payload sizes, and work time first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حوّل قائمة عنصرًا عنصرًا إلى أمر صفحة",
          en: "Exercise 1: convert an item-by-item list into a page command",
        },
        prompt: {
          ar: "واجهة تجلب معرّفات ثم تستدعي أمرًا لكل ملاحظة. أعد تصميم العقد أمر صفحة مرقّمًا واحدًا وقِس فرق عدد الاستدعاءات والزمن.",
          en: "A UI fetching IDs then calling a command per note. Redesign the contract as one paginated page command and measure the call-count and time difference.",
        },
        requirements: {
          ar: [
            "أمر صفحة واحد بحد حجم تفرضه النواة.",
            "قياس قبل/بعد موثق بعدد استدعاءات وزمن.",
            "حالات واجهة صادقة تبقى كما هي بعد التحويل.",
          ],
          en: [
            "One page command with a core-enforced size limit.",
            "Documented before/after measurement of call count and time.",
            "Honest UI states remain intact after conversion.",
          ],
        },
        hint: {
          ar: "زمن حول الاستدعاءات في الواجهة بـ`performance.now` يكفي قياسًا أوليًا صادقًا.",
          en: "Timing around calls in the UI with performance.now suffices as an honest first measurement.",
        },
        solution: {
          language: "typescript",
          code: 'const start = performance.now();\nconst page = await api.listNotesPage(0, 50); // رحلة جسر واحدة\nconsole.log(`page of ${page.items.length}/${page.total} in`,\n  Math.round(performance.now() - start), "ms");\n// Before: 1 + 50 calls. After: 1 call. Measure, don\'t guess.',
          explanation: {
            ar: "رحلة واحدة بدل إحدى وخمسين، وقياس موثق يثبت الفرق لا انطباع.",
            en: "One journey instead of fifty-one, with documented measurement proving the difference, not impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عملية طويلة بإلغاء ومهلة وتقدم مخنوق",
          en: "Exercise 2: a long operation with cancellation, timeout, and throttled progress",
        },
        prompt: {
          ar: "ابنِ أمر معالجة دفعة بقناة تقدم مخنوقة النسبة وعلم إلغاء يفحصه العمل ومهلة قصوى، وزر إلغاء في الواجهة يعمل فعليًا.",
          en: "Build a batch-processing command with a percentage-throttled progress channel, a cancellation flag the work checks, a maximum timeout, and a UI cancel button that actually works.",
        },
        requirements: {
          ar: [
            "تقدم لا يتجاوز مئة رسالة مهما كبرت الدفعة.",
            "إلغاء يوقف العمل بنظافة ونتيجة مميزة في الواجهة.",
            "مهلة ترد خطأ مكتوبًا بدل انتظار أبدي.",
          ],
          en: [
            "Progress never exceeding a hundred messages however large the batch.",
            "Cancellation stopping work cleanly with a distinct UI outcome.",
            "A timeout replying with a typed error instead of eternal waiting.",
          ],
        },
        hint: {
          ar: "اجمع أنماط الدرس الثلاثة: قناة مخنوقة وعلم إلغاء ومهلة صريحة في أمر واحد.",
          en: "Combine the lesson's three patterns: throttled channel, cancellation flag, and explicit timeout in one command.",
        },
        solution: {
          language: "rust",
          code: '// رسم: تقدم قناة (أرسل فقط حين % يتغير),\n// علم إلغاء مفحوص لكل دفعة، موعد مفحوص لكل دفعة.\nfn process_items(items: &[u64], cancelled: &AtomicBool,\n                 on_progress: &Channel<usize>) -> Result<(), String> {\n    let deadline = std::time::Instant::now()\n        + std::time::Duration::from_secs(60);\n    let mut last_pct = usize::MAX;\n    for (i, item) in items.iter().enumerate() {\n        if cancelled.load(Ordering::SeqCst) {\n            return Err("cancelled".into());\n        }\n        if std::time::Instant::now() > deadline {\n            return Err("timed out".into());\n        }\n        let _ = item; // process(item)\n        let pct = i * 100 / items.len().max(1);\n        if pct != last_pct {\n            let _ = on_progress.send(pct);\n            last_pct = pct;\n        }\n    }\n    Ok(())\n}',
          explanation: {
            ar: "ثلاث حمايات في حلقة واحدة: تقدم مخنوق وإلغاء تعاوني ومهلة صريحة.",
            en: "Three protections in one loop: throttled progress, cooperative cancellation, and an explicit timeout.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل عبور جسر تسلسل ونسخ وجدولة؛ صمّم أوامر قليلة غنية بدل آلاف فقيرة.",
      "الثنائي الضخم برد خام أو بروتوكول أصول أو خلاصة معالجة، لا `Base64` في `JSON`.",
      "عمليات طويلة بإلغاء تعاوني يفحصه العمل ومهلات صريحة ونتيجة صادقة مميزة.",
      "قِس عنق الزجاجة — عددًا وحجمًا وزمن عمل — قبل أي تحسين.",
      "أحيانًا الحل إعادة تصميم العقد نفسه لا تحسين الجسر حوله.",
    ],
    takeawaysEn: [
      "Every bridge crossing serializes, copies, and schedules; design few rich commands instead of thousands of poor ones.",
      "Huge binary via raw reply, asset protocol, or processed summary, never Base64 in JSON.",
      "Long operations with cooperative cancellation the work checks, explicit timeouts, and a distinct honest outcome.",
      "Measure the bottleneck—count, size, and work time—before any optimization.",
      "Sometimes the solution is redesigning the contract itself, not optimizing the bridge around it.",
    ],
    glossary: [
      {
        term: "IPC",
        definition: {
          ar: "اتصال بين العمليات: جسر الأوامر والأحداث والقنوات بين الواجهة والنواة بكلفة تسلسل ونسخ.",
          en: "Inter-process communication: the commands/events/channels bridge between UI and core, at serialization and copying cost.",
        },
      },
      {
        term: "Serialization",
        definition: {
          ar: "تسلسل: تحويل القيم إلى صيغة عابرة (`JSON` غالبًا) وفكها في الطرف الآخر بكلفة زمن ونسخ.",
          en: "Converting values to a crossing format (usually JSON) and back, at time and copying cost.",
        },
      },
      {
        term: "Batching",
        definition: {
          ar: "تجميع: دمج استدعاءات صغيرة متتابعة في أمر غني واحد يخدم شاشة كاملة برحلة واحدة.",
          en: "Merging small sequential calls into one rich command serving a whole screen in one journey.",
        },
      },
      {
        term: "Cooperative cancellation",
        definition: {
          ar: "إلغاء تعاوني: علم يفحصه العمل دوريًا فيتوقف بنظافة، لا قتل قسري في منتصف كتابة.",
          en: "A flag the work checks periodically, stopping cleanly, not a force-kill mid-write.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-ipc-deep-dive-demo.rs — كلفة التسلسل عبر الجسر
// التشغيل: rustc demo.rs -o demo && ./demo
fn main() {
    // كل استدعاء invoke يسلّس البيانات JSON عبر الجسر: صغّر الحمولة
    let small = "{\\"id\\":1}";
    let big = "x".repeat(10_000);
    println!("small payload bytes: {}", small.len());
    println!("big payload bytes: {}", big.len());
    println!("rule: send ids and pages, not whole databases");
}
// المخرج المتوقع:
// small payload bytes: 8
// big payload bytes: 10000
// rule: send ids and pages, not whole databases`,
    quiz: [
      {
        questionAr:
          "شاشة جدول تستدعي أمرًا لكل صف من ألف صف فتبطئ بشدة. ما العلاج الجذري؟",
        questionEn:
          "A table screen calls a command per row of a thousand rows and crawls. What is the root treatment?",
        optionsAr: [
          "تسريع تسلسل كل استدعاء على حدة",
          "إضافة مؤشر تحميل أجمل",
          "إعادة تصميم العقد: أمر صفحة مرقّم واحد يرجع ما ترسمه الشاشة برحلة واحدة",
          "نقل الجدول كله إلى حالة الواجهة دائمًا",
        ],
        optionsEn: [
          "Speed up each call's serialization individually",
          "Add a prettier loading spinner",
          "Redesign the contract: one paginated page command returning what the screen draws in one journey",
          "Move the whole table into UI state permanently",
        ],
        answer: 2,
        explanationAr: "المشكلة عدد الرحلات لا سرعة الرحلة؛ التجميع هو العلاج.",
        explanationEn:
          "The problem is journey count, not journey speed; batching is the treatment.",
      },
      {
        questionAr:
          "صورة 3 ميغابايت تعبر `Base64` داخل `JSON` فتجمّد الواجهة. ما البديل الصحيح؟",
        questionEn:
          "A 3MB image crosses as Base64 inside JSON and freezes the UI. What is the correct alternative?",
        optionsAr: [
          "ضغط `JSON` بنص أقصر اسمًا",
          "تقسيم الصورة إلى مئة استدعاء `Base64`",
          "عرض الصورة بلا تحميلها",
          "رد ثنائي خام أو بروتوكول أصول بنطاق، بلا انتفاخ تسلسل",
        ],
        optionsEn: [
          "Compress JSON with shorter key names",
          "Split the image into a hundred Base64 calls",
          "Display the image without loading it",
          "A raw binary reply or scoped asset protocol, without serialization bloat",
        ],
        answer: 3,
        explanationAr:
          "الثنائي له طرق خام مخصصة؛ `JSON` للنصوص والبنى الصغيرة.",
        explanationEn:
          "Binary has dedicated raw paths; JSON is for text and small structures.",
      },
      {
        questionAr:
          "زر إلغاء يضع علمًا لكن العملية تستمر حتى النهاية. ما العطل؟",
        questionEn:
          "A cancel button sets a flag but the operation runs to completion. What is the fault?",
        optionsAr: [
          "العمل لا يفحص العلم في حلقته؛ الإلغاء التعاوني يتطلب فحصًا دوريًا فعليًا",
          "العلم يحتاج اسمًا أطول",
          "الواجهة تحتاج صلاحية إلغاء خاصة",
          "القناة تبتلع علم الإلغاء",
        ],
        optionsEn: [
          "The work never checks the flag in its loop; cooperative cancellation requires actual periodic checking",
          "The flag needs a longer name",
          "The UI needs a special cancel permission",
          "The channel swallows the cancel flag",
        ],
        answer: 0,
        explanationAr:
          "إلغاء لا يفحصه العمل وهم يخدع المستخدم؛ الفحص جزء من التنفيذ.",
        explanationEn:
          "Cancellation the work never checks is illusion deceiving the user; checking is part of implementation.",
      },
      {
        questionAr: "قبل تحسين بطء جسر مشتبه، ما الخطوة المهنية الأولى؟",
        questionEn:
          "Before optimizing suspected bridge slowness, what is the professional first step?",
        optionsAr: [
          "إعادة كتابة النواة بلغة أخرى",
          "قياس عدد الاستدعاءات وحجم الحمولات وزمن العمل لتحديد عنق الزجاجة الحقيقي",
          "إضافة ذاكرة مؤقتة في كل مكان",
          "تقليل جودة الواجهة بصريًا",
        ],
        optionsEn: [
          "Rewrite the core in another language",
          "Measure call count, payload sizes, and work time to identify the real bottleneck",
          "Add caching everywhere",
          "Reduce UI visual quality",
        ],
        answer: 1,
        explanationAr:
          "التحسين بلا قياس تخمين يعالج أعراضًا؛ القياس يحدد السبب.",
        explanationEn:
          "Optimization without measurement is guessing treating symptoms; measurement identifies the cause.",
      },
    ],
  },
  {
    slug: "tauri-custom-plugins-sidecar",
    titleAr:
      "إضافات مخصصة و`Sidecar`: توسيع النواة بمكتبات `Rust` وبرامج جانبية بأمان",
    titleEn:
      "Custom plugins and sidecars: extending the core with Rust libraries and companion programs safely",
    summaryAr:
      "حين لا تكفي الإضافات الرسمية، توسّع النواة بنفسك: أوامر تستدعي مكتبات `Rust` من `crates.io`، أو إضافة مخصصة قابلة لإعادة الاستخدام بصلاحياتها، أو برنامج جانبي (`Sidecar`) مدمج مع تطبيقك لأداة بلغة أخرى. كل توسيع قرار أمني وصيانة: اعتماديات تُدقَّق، وبرامج جانبية تُوقَّع وتُحدَّث، وصلاحيات تنفيذ لا تُمنح إلا بضيق شديد. نتعلم الطرق الثلاث ومتى تختار كلًا منها بصدق.",
    summaryEn:
      "When official plugins do not suffice, you extend the core yourself: commands calling Rust libraries from crates.io, a reusable custom plugin with its own permissions, or a sidecar program bundled with your app for a tool in another language. Every extension is a security and maintenance decision: dependencies to audit, sidecars to sign and update, and execution permissions granted only with extreme narrowness. We learn the three paths and honestly when to choose each.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/develop/plugins/",
    prerequisitesAr: [
      "أوامر وإضافات رسمية وصلاحيات من الدروس السابقة؛ واعتماديات `Cargo` من كورس `Rust`.",
      "حاجة توسع حقيقية: مكتبة أو أداة لا تغطيها الإضافات الرسمية.",
      "وعي أن كل اعتماد وبرنامج جانبي مسؤولية تحديث وأمان طويلة الأمد.",
    ],
    prerequisitesEn: [
      "Commands, official plugins, and permissions from previous lessons; Cargo dependencies from the Rust course.",
      "A real extension need: a library or tool official plugins do not cover.",
      "Awareness that every dependency and sidecar is a long-term update and security responsibility.",
    ],
    objectivesAr: [
      "استدعاء مكتبة `Rust` من أمر ضيّق مع تدقيق الاعتماد قبل اعتماده.",
      "بناء إضافة مخصصة بصلاحياتها الخاصة قابلة لإعادة الاستخدام بين مشاريع.",
      "دمج برنامج جانبي (`Sidecar`) وتشغيله بوسائط مضبوطة لا تنفيذ حر.",
      "تقييم كلفة الصيانة والتوقيع والتحديث لكل طريق توسيع قبل اختياره.",
      "رفض صلاحية تنفيذ عامة واستبدال أوامر أفعال محددة بها دائمًا.",
    ],
    objectivesEn: [
      "Call a Rust library from a narrow command, auditing the dependency before adopting it.",
      "Build a custom plugin with its own permissions, reusable across projects.",
      "Bundle a sidecar program and run it with governed arguments, not free execution.",
      "Evaluate maintenance, signing, and update cost per extension path before choosing it.",
      "Refuse general execution permission, always replacing it with specific-action commands.",
    ],
    explanationAr: [
      "أبسط توسيع وأكثره شيوعًا: مكتبة `Rust` من `crates.io` تستدعيها أوامرك الضيقة — تحليل صورة، ضغط، تشفير، بروتوكول شبكة. لا صلاحيات جديدة ولا سطح واجهة إضافي؛ الواجهة ترى أوامرك كما كانت. لكن الاعتماد قرار أمني: راجع صيانة المكتبة وعدد اعتمادياتها المتعدية وسجل ثغراتها، وثبّت إصداراتها وحدّثها بوعي. مكتبة مهجورة بثغرة معروفة داخل نواة تطبيقك مسؤوليتك أنت أمام مستخدميك مهما كان مصدرها.",
      "الإضافة المخصصة (`Custom Plugin`) حزمة بجانب `Rust` وجانب `JavaScript` وصلاحيات معلنة خاصة بها، تُبنى حين تتكرر قدرة عبر مشاريعك أو تريد نشرها للمجتمع. بنيتها تعكس الرسمية: أوامر مسجلة، ملفات صلاحيات (`permissions`) تعرّف أسماء أذوناتها، وتهيئة في `Builder`. كلفة البنية أعلى من أمر عادي، فلا تبنها لميزة مشروع واحد؛ ابنها لإعادة استخدام حقيقية أو توزيع مقصود، وإلا فالأمر الضيّق أبسط وأأمن.",
      "البرنامج الجانبي (`Sidecar`) ثنائي خارجي يُدمج مع تطبيقك ويُشغَّل من النواة: أداة معالجة وسائط، محرك قاعدة، خادم لغة. يُعلن في `bundle.externalBin` بثنائي لكل منصة مستهدفة بلاحقة هدفها، ويُشغَّل عبر إضافة `shell` بأمر جانبي مسمى ووسائط مضبوطة وصلاحية دقيقة تسمح بذلك البرنامج وحده. كلفته الحقيقية: حجم إضافي، توقيع كل ثنائي، تحديثه مع تطبيقك، واختباره على كل منصة. لا تلجأ إليه إلا لأداة ناضجة لا بديل `Rust` معقولًا لها.",
      "خط أحمر لا يتغير بكل الطرق: لا صلاحية تنفيذ عامة أبدًا. إضافة `shell` بصلاحية تنفيذ أي أمر بوسائط حرة من الواجهة تلغي حدّ الثقة كله وتحوّل أي حقن إلى تنفيذ نظام كامل. البديل دائمًا أفعال محددة: أمر نواة ضيّق بوسائط مُتحقق منها، أو جانبي مسمى واحد بوسائط مقيدة بنمط معلن في الصلاحية. إن وجدت نفسك تحتاج تنفيذًا حرًا، فالتصميم خاطئ لا الصلاحية ناقصة.",
    ],
    explanationEn: [
      "The simplest and most common extension: a Rust library from crates.io called by your narrow commands—image analysis, compression, encryption, a network protocol. No new permissions and no added UI surface; the UI sees your commands as before. But a dependency is a security decision: review the library's maintenance, transitive dependency count, and vulnerability record, pin its versions, and update consciously. An abandoned library with a known vulnerability inside your app core is your responsibility to your users whatever its source.",
      "A custom plugin is a package with Rust and JavaScript sides and its own declared permissions, built when a capability repeats across your projects or you want to publish it to the community. Its structure mirrors official ones: registered commands, permission files defining its permission names, and Builder initialization. Its structural cost exceeds an ordinary command, so do not build one for a single-project feature; build it for real reuse or intended distribution, otherwise a narrow command is simpler and safer.",
      "A sidecar is an external binary bundled with your app and run from the core: a media-processing tool, a database engine, a language server. It is declared in bundle.externalBin with a binary per target platform suffixed by its target, and run via the shell plugin with a named sidecar command, governed arguments, and a precise permission allowing that program alone. Its real cost: added size, signing every binary, updating it with your app, and testing on every platform. Resort to it only for a mature tool with no reasonable Rust alternative.",
      "One red line never changes across all paths: never a general execution permission. The shell plugin with permission to execute any command with free UI arguments cancels the whole trust boundary and turns any injection into full system execution. The alternative is always specific actions: a narrow core command with validated arguments, or one named sidecar with pattern-restricted arguments declared in the permission. If you find yourself needing free execution, the design is wrong, not the permission insufficient.",
    ],
    sections: [
      {
        title: {
          ar: "مكتبة `Rust` خلف أمر ضيّق",
          en: "A Rust library behind a narrow command",
        },
        paragraphs: {
          ar: [
            "الواجهة تطلب «بصمة ملف» والنواة تستدعي مكتبة تجزئة مدققة؛ لا تعرف الواجهة المكتبة ولا تصلها مباشرة. تبديل المكتبة لاحقًا تغيير نواة داخلي لا يكسر عقد الواجهة، وهذا جمال التغليف خلف أوامر ضيقة.",
            "دقّق قبل الاعتماد: آخر إصدار، نشاط صيانة، اعتماديات متعدية، وثغرات معروفة. خمس دقائق تدقيق توفر سنوات مسؤولية.",
          ],
          en: [
            "The UI requests 'file fingerprint' and the core calls an audited hashing library; the UI neither knows the library nor reaches it directly. Swapping the library later is an internal core change not breaking the UI contract—that is the beauty of wrapping behind narrow commands.",
            "Audit before adopting: latest release, maintenance activity, transitive dependencies, known vulnerabilities. Five minutes of auditing saves years of responsibility.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// Cargo.toml: sha2 = "0.10" (مدقق، مصان، مثبّت)\nuse sha2::{Digest, Sha256};\n\n#[tauri::command]\nasync fn file_sha256(path: String) -> Result<String, String> {\n    // إجراء ضيق، مدخل موثّق، مكتبة مخفية خلف أمر.\n    let bytes = tokio::fs::read(&path).await.map_err(|e| e.to_string())?;\n    let digest = Sha256::digest(&bytes);\n    Ok(format!("{digest:x}"))\n}',
          explanation: {
            ar: "مكتبة مدققة خلف أمر فعل محدد؛ الواجهة ترى العقد لا الاعتماد.",
            en: "An audited library behind a specific-action command; the UI sees the contract, not the dependency.",
          },
          expectedOutput: "e3b0c44298fc1c149afbf4c8996fb924...",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاعتماد قرار أمني لا راحة فقط",
            en: "Note: a dependency is a security decision, not just convenience",
          },
          body: {
            ar: "كل مكتبة كود يعمل بصلاحيات تطبيقك. صيانة ونشاط وثغرات واعتماديات متعدية أسئلة اعتماد إلزامية قبل أول سطر.",
            en: "Every library is code running with your app's permissions. Maintenance, activity, vulnerabilities, and transitive dependencies are mandatory adoption questions before the first line.",
          },
        },
      },
      {
        title: {
          ar: "جانبي مسمى بوسائط مقيدة",
          en: "A named sidecar with restricted arguments",
        },
        paragraphs: {
          ar: [
            "برنامج جانبي واحد مسمى في الإعداد والصلاحية، ووسائط بنمط معلن لا نص حر من الواجهة. الواجهة تطلب فعلًا محددًا (تحويل صيغة مثلًا) والنواة تبني وسائط الجانبي من مدخلات مُتحقق منها؛ لا سلسلة أمر تُبنى بدمج نصوص مستخدم أبدًا.",
            "ثنائي لكل منصة بلاحقة هدفه، وتوقيع وتحديث مع كل إصدار تطبيق؛ كلفة تشغيلية حقيقية تُحسب قبل القرار لا بعده.",
          ],
          en: [
            "One named sidecar in config and permission, with pattern-declared arguments, not free text from the UI. The UI requests a specific action (format conversion, say) and the core builds sidecar arguments from validated inputs; never a command string built by concatenating user text.",
            "A binary per platform with its target suffix, signed and updated with every app release; a real operational cost counted before the decision, not after.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "bundle": {\n    "externalBin": ["binaries/media-tool"]\n  }\n}\n// ثنائيات بجانبه، واحد لكل هدف:\n// binaries/media-tool-x86_64-pc-windows-msvc.exe\n// binaries/media-tool-aarch64-apple-darwin\n// binaries/media-tool-x86_64-unknown-linux-gnu',
          expectedOutput: "عند التغليف يُضمَّن الثنائي المناسب لمنصة البناء:\nmedia-tool-x86_64-pc-windows-msvc.exe (Windows) وهكذا لبقية الأهداف",
          explanation: {
            ar: "جانبي معلن بثنائي لكل هدف؛ التغليف والتوقيع يشملانه كجزء من تطبيقك.",
            en: "A declared sidecar with a binary per target; bundling and signing include it as part of your app.",
          },
        },
        table: {
          title: {
            ar: "طرق التوسيع الثلاث ومقارنتها",
            en: "The three extension paths compared",
          },
          headers: {
            ar: ["الطريق", "متى", "الكلفة", "السطح الأمني"],
            en: ["Path", "When", "Cost", "Security surface"],
          },
          rows: [
            {
              cellsAr: [
                "مكتبة `Rust` بأمر ضيّق",
                "قدرة داخل مشروع واحد",
                "تدقيق اعتماد وتحديثه",
                "لا سطح واجهة جديد",
              ],
              cellsEn: [
                "Rust library via narrow command",
                "Capability in one project",
                "Dependency audit and updates",
                "No new UI surface",
              ],
            },
            {
              cellsAr: [
                "إضافة مخصصة",
                "إعادة استخدام أو نشر مجتمعي",
                "بنية جانبيين وصلاحيات",
                "صلاحيات معلنة خاصة بها",
              ],
              cellsEn: [
                "Custom plugin",
                "Reuse or community publishing",
                "Two-side structure and permissions",
                "Its own declared permissions",
              ],
            },
            {
              cellsAr: [
                "برنامج جانبي",
                "أداة ناضجة بلا بديل `Rust`",
                "حجم وتوقيع وتحديث لكل منصة",
                "تنفيذ مقيد ببرنامج مسمى واحد",
              ],
              cellsEn: [
                "Sidecar",
                "Mature tool with no Rust alternative",
                "Size, signing, updates per platform",
                "Execution restricted to one named program",
              ],
            },
            {
              cellsAr: [
                "تنفيذ حر عام",
                "أبدًا",
                "اختراق كامل عند أول حقن",
                "حدّ ثقة ملغي بالكامل",
              ],
              cellsEn: [
                "General free execution",
                "Never",
                "Full compromise at first injection",
                "Trust boundary fully cancelled",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جانبي بلا توقيع يكسر ثقة المنصات",
            en: "Warning: an unsigned sidecar breaks platform trust",
          },
          body: {
            ar: "ثنائي جانبي غير موقّع قد يحجبه نظام التشغيل أو يثير تحذيرات مرعبة للمستخدم. وقّع كل ثنائي كما توقّع تطبيقك نفسه.",
            en: "An unsigned sidecar binary may be blocked by the OS or trigger terrifying user warnings. Sign every binary as you sign your app itself.",
          },
        },
      },
      {
        title: {
          ar: "إضافة مخصصة حين تستحق بنيتها",
          en: "A custom plugin when its structure is earned",
        },
        paragraphs: {
          ar: [
            "بنية الإضافة المخصصة تعكس الرسمية: حزمة `Rust` بأوامر وتهيئة، وحزمة `JavaScript` بدوال مكتوبة، وملفات صلاحيات تعرّف أذوناتها بأسماء دقيقة. تبنيها مرة وتعيد استخدامها عبر مشاريع بصلاحيات واضحة لكل مشروع. إن لم توجد إعادة استخدام حقيقية، فالبنية عبء صيانة بلا مقابل والأمر الضيّق أفضل.",
            "انشر إضافة مجتمعية بمسؤولية: وثائق صلاحيات صريحة، وإصدارات متوافقة مع إصدارات `Tauri`، واستجابة لثغرات. سمعة إضافتك جزء من أمان مستخدميها.",
          ],
          en: [
            "A custom plugin's structure mirrors official ones: a Rust crate with commands and initialization, a JavaScript package with typed functions, and permission files defining its precisely named permissions. Build it once and reuse across projects with clear permissions per project. Without real reuse, the structure is maintenance burden without return and a narrow command is better.",
            "Publish a community plugin responsibly: explicit permission docs, releases compatible with Tauri versions, and vulnerability response. Your plugin's reputation is part of its users' security.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// هيكل إضافة مخصصة (جانب Rust)\nuse tauri::{plugin::{Builder, TauriPlugin}, Runtime};\n\n#[tauri::command]\nfn compress_text(text: String) -> Result<String, String> {\n    if text.len() > 1_000_000 { return Err("text too large".into()); }\n    Ok(format!("compressed {} bytes", text.len()))\n}\n\npub fn init<R: Runtime>() -> TauriPlugin<R> {\n    Builder::new("compress")\n        .invoke_handler(tauri::generate_handler![compress_text])\n        .build()\n}\n// Plus: permissions/*.toml declaring "allow-compress-text",\n// and a JS package wrapping invoke(\'plugin:compress|compress_text\').',
          expectedOutput: "invoke('plugin:compress|compress_text', { text: 'hello' })\n→ \"compressed 5 bytes\"\nنص أكبر من 1,000,000 بايت ← Err(\"text too large\")",
          explanation: {
            ar: "هيكل إضافة: أوامر وتهيئة وصلاحيات معلنة وجانب واجهة مكتوب؛ بنية تُبنى لإعادة استخدام حقيقية.",
            en: "Plugin skeleton: commands, initialization, declared permissions, typed UI side; structure built for real reuse.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ أمرًا ورقِّه إضافة عند التكرار",
            en: "Tip: start as a command, promote to a plugin on repetition",
          },
          body: {
            ar: "قدرة مشروع واحد أمر ضيّق؛ حين يحتاجها مشروع ثانٍ بصلاحياتها، رقّها إضافة مخصصة. الترقية عند حاجة مثبتة لا توقعًا.",
            en: "A one-project capability is a narrow command; when a second project needs it with its permissions, promote it to a custom plugin. Promote on proven need, not anticipation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: صلاحية تنفيذ أي أمر من الواجهة",
          en: "Security trap: permission to execute any command from the UI",
        },
        body: {
          ar: "تنفيذ حر يلغي حدّ الثقة كله. أفعال محددة بأوامر ضيقة أو جانبي مسمى واحد بوسائط مقيدة دائمًا.",
          en: "Free execution cancels the whole trust boundary. Specific actions via narrow commands or one named sidecar with restricted arguments, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مكتبة مهجورة بلا تدقيق",
          en: "Trap: an abandoned library without audit",
        },
        body: {
          ar: "اعتماد مهجور بثغرة معروفة مسؤوليتك أمام مستخدميك. دقّق الصيانة والثغرات والاعتماديات المتعدية قبل الاعتماد.",
          en: "An abandoned dependency with a known vulnerability is your responsibility to users. Audit maintenance, vulnerabilities, and transitive dependencies before adopting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إضافة مخصصة لميزة مشروع واحد",
          en: "Trap: a custom plugin for a one-project feature",
        },
        body: {
          ar: "بنية جانبيين وصلاحيات عبء بلا إعادة استخدام. أمر ضيّق أبسط وأأمن حتى يثبت التكرار.",
          en: "Two-side structure and permissions are burden without reuse. A narrow command is simpler and safer until repetition proves itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مكتبة تجزئة خلف أمر بصمة ملف",
          en: "Exercise 1: a hashing library behind a file-fingerprint command",
        },
        prompt: {
          ar: "دقّق مكتبة تجزئة `Rust` بمعايير الدرس، ثم ابنِ أمر بصمة ضيّقًا يستخدمها واعرض النتيجة في الواجهة مع معالجة خطأ ملف غير موجود.",
          en: "Audit a Rust hashing library by the lesson's criteria, then build a narrow fingerprint command using it and display the result in the UI with missing-file error handling.",
        },
        requirements: {
          ar: [
            "تدقيق موثق: صيانة وإصدار واعتماديات وثغرات.",
            "أمر فعل محدد بمدخل مُتحقق منه وخطأ مكتوب.",
            "الواجهة لا تعرف المكتبة ولا تصلها مباشرة.",
          ],
          en: [
            "Documented audit: maintenance, release, dependencies, vulnerabilities.",
            "A specific-action command with validated input and typed error.",
            "The UI neither knows the library nor reaches it directly.",
          ],
        },
        hint: {
          ar: "اختر مكتبة نشطة الصيانة واسعة الاستخدام؛ وثّق سبب اختيارك في المستودع.",
          en: "Choose an actively maintained, widely used library; document your reason in the repo.",
        },
        solution: {
          language: "bash",
          code: "# ملاحظات تدقيق (في مستودع): آخر إصدار، صيانة، اعتماديات، تنبيهات\n# Cargo.toml: sha2 مثبّت؛ أمر يغلّفه بضيق.\npnpm tauri dev\n# Verify: fingerprint of known file matches; missing file -> typed error",
          explanation: {
            ar: "تدقيق موثق وتغليف ضيّق؛ توسيع مسؤول قابل للمراجعة.",
            en: "Documented audit and narrow wrapping; responsible, reviewable extension.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرار توسيع لثلاث حاجات وبرّره",
          en: "Exercise 2: an extension decision for three needs, justified",
        },
        prompt: {
          ar: "لكل حاجة اختر الطريق: (أ) ضغط نصوص في مشروعك وحده؛ (ب) قدرة حافظة متقدمة تحتاجها ثلاثة من مشاريعك؛ (ج) تحويل وسائط بأداة ناضجة لا بديل `Rust` لها. برّر بالكلفة والسطح الأمني.",
          en: "For each need choose the path: (a) text compression in your project alone; (b) an advanced clipboard capability three of your projects need; (c) media conversion with a mature tool lacking a Rust alternative. Justify by cost and security surface.",
        },
        requirements: {
          ar: [
            "قرار لكل حاجة مربوط بإعادة استخدام وكلفة صيانة.",
            "سطح أمني مذكور صراحة في كل قرار.",
            "لا تنفيذ حر في أي حل مقترح.",
          ],
          en: [
            "A decision per need tied to reuse and maintenance cost.",
            "Security surface stated explicitly in every decision.",
            "No free execution in any proposed solution.",
          ],
        },
        hint: {
          ar: "ارجع لجدول الطرق الثلاث: مشروع واحد، إعادة استخدام، أداة بلا بديل.",
          en: "Return to the three-paths table: one project, reuse, tool without alternative.",
        },
        solution: {
          language: "text",
          code: "(a) Rust library behind narrow command — one project, no new surface.\n(b) Custom plugin — real reuse across three projects, own permissions.\n(c) Named sidecar, restricted args — mature tool, sign+update per platform.\nNever: general shell execution from the UI.",
          explanation: {
            ar: "كل طريق لموطنه بكلفة وسطح محسوبين؛ لا حل واحد لكل توسيع.",
            en: "Each path in its home with counted cost and surface; no single solution for every extension.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أبسط توسيع مكتبة `Rust` مدققة خلف أمر ضيّق؛ الواجهة ترى العقد لا الاعتماد.",
      "إضافة مخصصة لإعادة استخدام حقيقية أو نشر، بصلاحيات معلنة خاصة بها.",
      "جانبي لأداة ناضجة بلا بديل، بثنائي لكل منصة وتوقيع وتحديث محسوبين.",
      "تنفيذ حر عام ممنوع دائمًا؛ أفعال محددة ووسائط مقيدة هي البديل الوحيد.",
      "كل اعتماد وبرنامج جانبي مسؤولية أمان وصيانة طويلة تُدقَّق قبل الاعتماد.",
    ],
    takeawaysEn: [
      "The simplest extension is an audited Rust library behind a narrow command; the UI sees the contract, not the dependency.",
      "A custom plugin for real reuse or publishing, with its own declared permissions.",
      "A sidecar for a mature tool without alternative, with per-platform binaries, signing, and updates counted.",
      "General free execution is always banned; specific actions and restricted arguments are the only alternative.",
      "Every dependency and sidecar is long-term security and maintenance responsibility audited before adoption.",
    ],
    glossary: [
      {
        term: "Sidecar",
        definition: {
          ar: "برنامج خارجي مدمج مع التطبيق يُشغَّل من النواة بوسائط مضبوطة وصلاحية مسماة واحدة.",
          en: "An external program bundled with the app, run from the core with governed arguments and one named permission.",
        },
      },
      {
        term: "Custom plugin",
        definition: {
          ar: "إضافة بجانبي `Rust` و`JavaScript` وصلاحيات معلنة، لإعادة استخدام عبر مشاريع أو نشر مجتمعي.",
          en: "A plugin with Rust and JavaScript sides and declared permissions, for cross-project reuse or community publishing.",
        },
      },
      {
        term: "Transitive dependency",
        definition: {
          ar: "اعتماد متعدٍّ: مكتبة تجلبها مكتبتك؛ سطح أمان وصيانة يتراكم بصمت إن لم يُدقَّق.",
          en: "A library your library brings; security and maintenance surface accumulating silently if unaudited.",
        },
      },
      {
        term: "externalBin",
        definition: {
          ar: "إعلان الإعداد للبرامج الجانبية المدمجة بثنائي لكل منصة مستهدفة بلاحقة هدفها.",
          en: "The config declaration for bundled sidecars with a binary per target platform suffixed by its target.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-custom-plugins-sidecar-demo.rs — منطق التحقق من Sidecar
// التشغيل: rustc demo.rs -o demo && ./demo
fn sidecar_allowed(declared: &[&str], program: &str, args: &[&str]) -> bool {
    // برنامج جانبي معلن فقط، ووسائط بلا محارف قشرة خطرة
    declared.contains(&program)
        && args.iter().all(|arg| !arg.contains([';', '|', '&', '$']))
}

fn main() {
    let declared = ["ffmpeg"];
    println!("declared tool: {}", sidecar_allowed(&declared, "ffmpeg", &["-version"]));
    println!("undeclared tool: {}", sidecar_allowed(&declared, "rm", &["-rf", "/"]));
    println!("injection arg: {}", sidecar_allowed(&declared, "ffmpeg", &["x; rm -rf /"]));
}
// المخرج المتوقع:
// declared tool: true
// undeclared tool: false
// injection arg: false`,
    quiz: [
      {
        questionAr:
          "قدرة ضغط نصوص تحتاجها في مشروع واحد فقط. ما الطريق الأبسط الأأمن؟",
        questionEn:
          "A text-compression capability you need in one project only. What is the simplest safest path?",
        optionsAr: [
          "إضافة مخصصة منشورة للمجتمع فورًا",
          "برنامج جانبي بثنائي لكل منصة",
          "صلاحية تنفيذ حر لأداة ضغط خارجية",
          "مكتبة `Rust` مدققة خلف أمر ضيّق؛ لا بنية إضافة ولا سطح جديد",
        ],
        optionsEn: [
          "A custom plugin published to the community immediately",
          "A sidecar with a binary per platform",
          "Free execution permission for an external compression tool",
          "An audited Rust library behind a narrow command; no plugin structure, no new surface",
        ],
        answer: 3,
        explanationAr:
          "حجم الحل بحجم الحاجة؛ مشروع واحد لا يستحق بنية إعادة استخدام.",
        explanationEn:
          "Solution size matches need size; one project does not earn reuse structure.",
      },
      {
        questionAr:
          "واجهة تطلب تنفيذ أي أمر نظام بنص حر لمرونة قصوى. ما الحكم؟",
        questionEn:
          "A UI requests executing any system command as free text for maximum flexibility. What is the verdict?",
        optionsAr: [
          "مرفوض دائمًا: يلغي حدّ الثقة ويحوّل أي حقن إلى تنفيذ نظام كامل",
          "مقبول إن كان المستخدم مطورًا",
          "مقبول مع `CSP` قوي",
          "مقبول في وضع التطوير ويبقى في الإنتاج",
        ],
        optionsEn: [
          "Always rejected: it cancels the trust boundary and turns any injection into full system execution",
          "Acceptable if the user is a developer",
          "Acceptable with strong CSP",
          "Acceptable in dev and stays in production",
        ],
        answer: 0,
        explanationAr:
          "المرونة الحرة ثمنها الأمان كله؛ أفعال محددة هي البديل المهني الوحيد.",
        explanationEn:
          "Free flexibility costs all security; specific actions are the only professional alternative.",
      },
      {
        questionAr:
          "أداة وسائط ناضجة لا بديل `Rust` معقولًا لها تحتاجها في تطبيقك. ما الطريق وكلفته؟",
        questionEn:
          "A mature media tool with no reasonable Rust alternative is needed in your app. What path and cost?",
        optionsAr: [
          "نسخ كود الأداة إلى الواجهة",
          "جانبي مسمى بوسائط مقيدة، بثنائي وتوقيع وتحديث لكل منصة مستهدفة",
          "تنفيذها من مسار نظام المستخدم بلا دمج",
          "تجاهل الميزة نهائيًا دائمًا",
        ],
        optionsEn: [
          "Copy the tool's code into the UI",
          "A named sidecar with restricted arguments, with binary, signing, and updates per target platform",
          "Run it from the user's system path without bundling",
          "Always ignore the feature entirely",
        ],
        answer: 1,
        explanationAr:
          "الجانبي حل مشروع لأداة بلا بديل، بكلفة تشغيلية تُحسب وتُدفع بوعي.",
        explanationEn:
          "A sidecar is a legitimate solution for a tool without alternative, at operational cost counted and paid consciously.",
      },
      {
        questionAr:
          "مكتبة `Rust` مهجورة منذ ثلاث سنوات بثغرة معروفة تحل مشكلتك اليوم. ما القرار؟",
        questionEn:
          "An abandoned Rust library, three years unmaintained with a known vulnerability, solves your problem today. What is the decision?",
        optionsAr: [
          "اعتمادها فالثغرة في مكتبة غيرك لا كودك",
          "اعتمادها وإخفاؤها عن المراجعة",
          "رفضها والبحث عن بديل مصان أو تنفيذ ضيّق بنفسك؛ مسؤولية الثغرة عليك",
          "اعتمادها بلا تثبيت إصدار",
        ],
        optionsEn: [
          "Adopt it; the vulnerability is in someone else's library, not your code",
          "Adopt it and hide it from review",
          "Reject it and seek a maintained alternative or narrow self-implementation; the vulnerability's responsibility is yours",
          "Adopt it without pinning a version",
        ],
        answer: 2,
        explanationAr:
          "كود الاعتماد يعمل بصلاحيات تطبيقك؛ مصدره لا يعفيك من مسؤوليته.",
        explanationEn:
          "Dependency code runs with your app's permissions; its source does not exempt you from responsibility.",
      },
    ],
  },
  {
    slug: "tauri-data-persistence",
    titleAr:
      "تخزين البيانات: ملفات وإعدادات و`SQLite` في مجلدات التطبيق الصحيحة بأمان",
    titleEn:
      "Data persistence: files, settings, and SQLite in the correct app folders, safely",
    summaryAr:
      "ملاحظات مشروعك تموت مع العملية حتى الآن؛ حان حفظها فعلًا. نتعلم مجلدات التطبيق الصحيحة لكل نظام (`appData` و`appConfig` و`appCache`)، وحفظ إعدادات بإضافة `store`، وملفات `JSON` بكتابة ذرية لا تفسد عند الانهيار، و`SQLite` بإضافة `sql` لبيانات علاقية حقيقية مع ترحيلات (`Migrations`) منضبطة. اختيار التخزين قرار معماري: حجم البيانات واستعلاماتها وتزامنها يفرضون الأداة، لا العادة.",
    summaryEn:
      "Your project notes die with the process until now; time to truly persist them. We learn the correct app folders per OS (appData, appConfig, appCache), settings saving with the store plugin, JSON files with atomic writing that does not corrupt on crash, and SQLite via the sql plugin for real relational data with disciplined migrations. Storage choice is an architectural decision: data size, queries, and concurrency dictate the tool, not habit.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/plugin/store/",
    prerequisitesAr: [
      "مشروع ملاحظات بذاكرة فقط من الوحدة الأولى؛ وأوامر وحالة وصلاحيات جاهزة للحفظ.",
      "فهم أولي لملفات و`JSON`، ولجداول واستعلامات إن اخترت `SQLite`.",
      "وعي أن بيانات المستخدم أمانة: فساد ملف واحد قد يعني فقدان عمل سنوات.",
    ],
    prerequisitesEn: [
      "A memory-only notes project from unit 1; commands, state, and permissions ready for persistence.",
      "A first understanding of files and JSON, and of tables and queries if you choose SQLite.",
      "Awareness that user data is a trust: one corrupt file can mean losing years of work.",
    ],
    objectivesAr: [
      "اختيار مجلد التطبيق الصحيح لكل نوع بيانات عبر واجهات المسارات الرسمية.",
      "حفظ إعدادات بإضافة `store` وقراءتها عند الإقلاع بقيم افتراضية آمنة.",
      "كتابة ملفات بيانات ذريًا بحيث لا يفسد انهيار أثناء الحفظ البيانات القديمة.",
      "استخدام `SQLite` بترحيلات مرقمة لبيانات علاقية قابلة للاستعلام والنمو.",
      "نسخ احتياطي وتصدير واستيراد يحترم ملكية المستخدم لبياناته.",
    ],
    objectivesEn: [
      "Choose the correct app folder per data type via official path APIs.",
      "Save settings with the store plugin and read them at boot with safe defaults.",
      "Write data files atomically so a crash during saving does not corrupt old data.",
      "Use SQLite with numbered migrations for queryable, growing relational data.",
      "Backup, export, and import respecting the user's ownership of their data.",
    ],
    explanationAr: [
      "لكل نظام مجلدات تطبيق معروفة تختلف أسماؤها ومواضعها، وواجهات مسارات `Tauri` (`appDataDir` و`appConfigDir` و`appCacheDir` في الواجهة، و`app.path()` في النواة) تصل إليها بلا تخمين مسارات يدوي ينكسر بين المنصات. القاعدة: بيانات مستخدم دائمة في `appData`، إعدادات في `appConfig`، وملفات مؤقتة قابلة للحذف في `appCache`. كتابة بجانب الثنائي أو في مجلد العمل الحالي عادة قديمة تنكسر مع صلاحيات الأنظمة الحديثة ومتاجرها.",
      "إضافة `store` أبسط حفظ للإعدادات والحالة الصغيرة: مخزن مفتاح-قيمة في ملف بمجلد التطبيق، يُحفظ تلقائيًا أو صراحة ويُقرأ عند الإقلاع. تناسب السمة واللغة وآخر ملف مفتوح وحجم النافذة. حدودها واضحة: ليست قاعدة بيانات، ولا تصلح لآلاف السجلات أو استعلامات معقدة أو كتابات متزامنة كثيفة. اختيارها لما تناسبه راحة، وإجبارها على ما لا تناسبه دين يظهر بطئًا وفسادًا.",
      "ملفات `JSON` لبيانات تطبيقك المتوسطة تحتاج كتابة ذرية: اكتب في ملف مؤقت بجانب الهدف ثم أعد تسميته فوقه، فيرى القارئ دائمًا نسخة كاملة قديمة أو جديدة لا نصف ملف ممزق عند انهيار أو انقطاع طاقة. أضف نسخة احتياطية دوّارة من آخر حفظ سليم، وتحققًا من سلامة القراءة بقيم افتراضية أو استرداد عند فساد. بيانات مستخدم تُفقد بانهيار واحد خيانة ثقة لا عطل عابر.",
      "حين تكبر البيانات وتحتاج استعلامات وعلاقات وفهارس، `SQLite` بإضافة `sql` هو الجواب الناضج: قاعدة ملف واحد في مجلد التطبيق، وترحيلات (`Migrations`) مرقمة تُطبق بالترتيب عند الإقلاع فتتطور البنية بلا كسر بيانات قائمة. صمّم الترحيلات كعقود لا تُعدَّل بعد نشرها؛ ترحيل جديد لكل تغيير، واختبار ترقية من إصدار سابق ببيانات حقيقية الشكل قبل كل إصدار. قاعدة بيانات بلا انضباط ترحيلات قنبلة موقوتة في أجهزة المستخدمين.",
    ],
    explanationEn: [
      "Every OS has known app folders differing in names and locations, and Tauri's path APIs (appDataDir, appConfigDir, appCacheDir in the UI, app.path() in the core) reach them without manual path guessing breaking across platforms. The rule: persistent user data in appData, settings in appConfig, deletable temporary files in appCache. Writing beside the binary or in the current working directory is an old habit breaking under modern OS permissions and stores.",
      "The store plugin is the simplest saving for settings and small state: a key-value store in a file in the app folder, saved automatically or explicitly and read at boot. It suits theme, language, last opened file, and window size. Its limits are clear: not a database, unfit for thousands of records, complex queries, or heavy concurrent writes. Choosing it for what it suits is comfort; forcing it beyond is debt appearing as slowness and corruption.",
      "JSON files for medium app data need atomic writing: write to a temporary file beside the target, then rename over it, so readers always see a complete old or new version, never a torn half-file on crash or power loss. Add a rotating backup of the last sound save, and read-integrity checking with defaults or recovery on corruption. User data lost to one crash is a betrayal of trust, not a passing fault.",
      "When data grows and needs queries, relations, and indexes, SQLite via the sql plugin is the mature answer: a single-file database in the app folder, with numbered migrations applied in order at boot so structure evolves without breaking existing data. Design migrations as contracts never edited after release; a new migration per change, and upgrade testing from a previous version with realistically shaped data before every release. A database without migration discipline is a time bomb on users' devices.",
    ],
    sections: [
      {
        title: {
          ar: "مجلدات صحيحة بلا تخمين مسارات",
          en: "Correct folders without path guessing",
        },
        paragraphs: {
          ar: [
            "واجهات المسارات تعرف أين يعيش تطبيقك على كل نظام؛ استخدمها ولا تبنِ مسارات يدوية بأسماء مجلدات نظام بعينه. معرّف تطبيقك يحدد مجلده الفرعي، ولهذا كان اختيار المعرّف قرارًا مبكرًا لا يُغيَّر بخفة.",
            "أنشئ المجلدات عند أول استخدام بفحص وجود، ولا تفترض وجودها في تثبيت جديد نظيف.",
          ],
          en: [
            "Path APIs know where your app lives on every OS; use them and do not hand-build paths with one system's folder names. Your app identifier determines its subfolder, which is why choosing the identifier was an early decision not changed lightly.",
            "Create folders on first use with existence checks; never assume they exist on a clean new install.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { appDataDir, appConfigDir, appCacheDir, join } from "@tauri-apps/api/path";\n\nconst dataDir = await appDataDir();     // بيانات مستخدم دائمة\nconst configDir = await appConfigDir(); // settings\nconst cacheDir = await appCacheDir();   // مؤقتات قابلة حذف\nconst notesFile = await join(dataDir, "notes.json");\nconsole.log(notesFile);',
          explanation: {
            ar: "مسارات رسمية لكل نوع بيانات على كل منصة، بلا تخمين يدوي ينكسر بين الأنظمة.",
            en: "Official paths per data type on every platform, with no manual guessing breaking across systems.",
          },
          expectedOutput: ".../com.sanad.notes/notes.json",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا كتابة بجانب الثنائي أبدًا",
            en: "Note: never write beside the binary",
          },
          body: {
            ar: "مجلد تثبيت التطبيق قد يكون للقراءة فقط أو محميًا بالنظام والمتجر. بياناتك في مجلدات التطبيق المعلنة فقط.",
            en: "The app install folder may be read-only or protected by OS and store. Your data lives only in declared app folders.",
          },
        },
      },
      {
        title: {
          ar: "إعدادات بـ`store` وقيم افتراضية آمنة",
          en: "Settings with store and safe defaults",
        },
        paragraphs: {
          ar: [
            "مخزن إعدادات يُقرأ عند الإقلاع، وغياب قيمة يعني افتراضيًا آمنًا لا انهيارًا. احفظ عند التغيّر لا عند الإغلاق فقط؛ انهيار قبل الإغلاق لا يجب أن يفقد إعدادًا غيّره المستخدم قبل ساعة.",
            "تحقق من قيم مقروءة كما تتحقق من مدخل واجهة؛ ملف إعدادات عُبث به أو فسد لا يجب أن يكسر الإقلاع.",
          ],
          en: [
            "A settings store read at boot, where a missing value means a safe default, not a crash. Save on change, not only on close; a crash before closing must not lose a setting changed an hour ago.",
            "Validate read values as you validate UI input; a tampered or corrupt settings file must not break boot.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { load } from "@tauri-apps/plugin-store";\n\nconst store = await load("settings.json", { autoSave: true });\nconst theme = (await store.get<string>("theme")) ?? "light";\nawait store.set("theme", "dark"); // محفوظ تلقائيًا عند تغيير\nconsole.log("theme:", theme);',
          explanation: {
            ar: "مخزن مفتاح-قيمة بحفظ تلقائي وافتراضي آمن عند غياب القيمة.",
            en: "A key-value store with auto-save and a safe default when the value is absent.",
          },
          expectedOutput: "theme: light",
        },
        table: {
          title: {
            ar: "أداة التخزين بحسب شكل البيانات",
            en: "Storage tool by data shape",
          },
          headers: {
            ar: ["شكل البيانات", "الأداة", "لماذا", "حدّها"],
            en: ["Data shape", "Tool", "Why", "Its limit"],
          },
          rows: [
            {
              cellsAr: [
                "إعدادات وحالة صغيرة",
                "إضافة `store`",
                "مفتاح-قيمة بسيط محفوظ تلقائيًا",
                "لا استعلامات ولا آلاف سجلات",
              ],
              cellsEn: [
                "Settings and small state",
                "store plugin",
                "Simple auto-saved key-value",
                "No queries, no thousands of records",
              ],
            },
            {
              cellsAr: [
                "مستندات متوسطة كاملة",
                "ملف `JSON` ذري",
                "قراءة وكتابة كاملة بسيطة",
                "لا كتابات متزامنة كثيفة",
              ],
              cellsEn: [
                "Whole medium documents",
                "Atomic JSON file",
                "Simple whole read/write",
                "No heavy concurrent writes",
              ],
            },
            {
              cellsAr: [
                "سجلات كثيرة وعلاقات واستعلامات",
                "`SQLite` بإضافة `sql`",
                "فهارس وترحيلات ونمو منضبط",
                "بنية وترحيلات تحتاج انضباطًا",
              ],
              cellsEn: [
                "Many records, relations, queries",
                "SQLite via sql plugin",
                "Indexes, migrations, disciplined growth",
                "Structure and migrations need discipline",
              ],
            },
            {
              cellsAr: [
                "ملفات مستخدم كبيرة",
                "ملفات بمجلد يختاره أو `appData`",
                "لا تُحشر في قاعدة بلا سبب",
                "نسخ احتياطي مسؤولية تصميم",
              ],
              cellsEn: [
                "Large user files",
                "Files in a chosen folder or appData",
                "Not stuffed into a database needlessly",
                "Backup is a design responsibility",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احفظ عند التغيّر لا عند الإغلاق",
            en: "Tip: save on change, not on close",
          },
          body: {
            ar: "إغلاق نظيف ليس مضمونًا أبدًا؛ حفظ فوري عند كل تغيير مهم يجعل الانهيار حدثًا بلا فقدان.",
            en: "Clean closing is never guaranteed; immediate saving on every important change makes a crash a loss-free event.",
          },
        },
      },
      {
        title: {
          ar: "كتابة ذرية و`SQLite` بترحيلات",
          en: "Atomic writing and SQLite with migrations",
        },
        paragraphs: {
          ar: [
            "الكتابة الذرية ثلاث خطوات: مؤقت بجانب الهدف، تفريغ كامل للقرص، إعادة تسمية فوق الهدف. و`SQLite` بترحيلات مرقمة لا تُعدَّل بعد نشرها؛ كل تغيير بنية ترحيل جديد يُختبر ترقيةً من بيانات إصدار سابق. النمطان معًا يحميان أمانة بيانات المستخدم عبر الانهيارات والإصدارات.",
            "صدّر بيانات المستخدم بصيغة مفتوحة عند الطلب؛ بيانات محبوسة بصيغة غامضة رهينة لا خدمة، والتصدير ثقة تسويقية أيضًا.",
          ],
          en: [
            "Atomic writing is three steps: temporary beside the target, full flush to disk, rename over the target. And SQLite with numbered migrations never edited after release; every structure change is a new migration tested as an upgrade from previous-version data. Together both patterns protect the trust of user data across crashes and releases.",
            "Export user data in an open format on request; data locked in an obscure format is hostage-taking, not service, and export is marketing trust too.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::path::Path;\n\nfn save_atomic(path: &Path, contents: &str) -> std::io::Result<()> {\n    let tmp = path.with_extension("tmp");\n    std::fs::write(&tmp, contents)?;\n    // أعد تسمية فوق هدف: قراء يرون قديمًا كاملًا أو جديدًا كاملًا,\n    // أبدًا ملف نصف ممزق بعد انهيار.\n    std::fs::rename(&tmp, path)\n}',
          expectedOutput: "بعد save_atomic: الملف إما النسخة القديمة كاملة أو الجديدة كاملة\nولا يبقى ملف .tmp بعد نجاح إعادة التسمية",
          explanation: {
            ar: "مؤقت ثم إعادة تسمية: انهيار أثناء الحفظ يترك النسخة القديمة سليمة كاملة.",
            en: "Temporary then rename: a crash during saving leaves the old version complete and sound.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترحيل منشور لا يُعدَّل أبدًا",
            en: "Warning: a released migration is never edited",
          },
          body: {
            ar: "تعديل ترحيل طبّقه مستخدمون يكسر ترقياتهم بصمت. كل تغيير بنية ترحيل جديد مرقم، واختبار ترقية قبل كل إصدار.",
            en: "Editing a migration users already applied silently breaks their upgrades. Every structure change is a new numbered migration, with upgrade testing before every release.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: كتابة بيانات بجانب الثنائي أو مجلد العمل",
          en: "Trap: writing data beside the binary or in the working directory",
        },
        body: {
          ar: "صلاحيات أنظمة حديثة ومتاجر تكسرها، وتثبيت جديد يفقدها. مجلدات التطبيق الرسمية فقط لكل نوع بيانات.",
          en: "Modern OS permissions and stores break it, and a new install loses it. Official app folders only, per data type.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: كتابة مباشرة فوق ملف البيانات الوحيد",
          en: "Trap: writing directly over the only data file",
        },
        body: {
          ar: "انهيار منتصف الكتابة يمزق الملف ويفقد كل شيء. كتابة ذرية بمؤقت وإعادة تسمية ونسخة احتياطية دوّارة.",
          en: "A mid-write crash tears the file and loses everything. Atomic writing with temporary, rename, and a rotating backup.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `store` لقاعدة بيانات آلاف السجلات",
          en: "Trap: store as a database for thousands of records",
        },
        body: {
          ar: "مخزن مفتاح-قيمة بلا استعلامات أو فهارس يبطئ ويفسد تحت الحمل. سجلات كثيرة وعلاقات مكانها `SQLite`.",
          en: "A key-value store without queries or indexes slows and corrupts under load. Many records and relations belong in SQLite.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ملاحظات دائمة بكتابة ذرية واسترداد",
          en: "Exercise 1: durable notes with atomic writing and recovery",
        },
        prompt: {
          ar: "احفظ ملاحظات مشروعك في `appData/notes.json` بكتابة ذرية عند كل تغيير، وحمّلها عند الإقلاع، واسترد من نسخة احتياطية إن فسد الملف الرئيسي.",
          en: "Save your project notes to appData/notes.json with atomic writing on every change, load them at boot, and recover from a backup if the main file corrupts.",
        },
        requirements: {
          ar: [
            "حفظ عند كل إنشاء وحذف لا عند الإغلاق فقط.",
            "كتابة ذرية بمؤقت وإعادة تسمية ونسخة احتياطية.",
            "فساد مقصود للملف الرئيسي يسترد من الاحتياطية برسالة واضحة.",
          ],
          en: [
            "Save on every create and delete, not only on close.",
            "Atomic writing with temporary, rename, and a backup copy.",
            "Deliberate main-file corruption recovers from backup with a clear message.",
          ],
        },
        hint: {
          ar: "حمّل في `setup` إلى الحالة، واحفظ بعد كل أمر معدِّل ناجح.",
          en: "Load in setup into state, and save after every successful mutating command.",
        },
        solution: {
          language: "rust",
          code: '// بعد كل تعديل ناجح في أوامر:\nfn persist(state: &NotesState, dir: &Path) -> Result<(), String> {\n    let notes = state.notes.lock().unwrap().clone();\n    let json = serde_json::to_string_pretty(&notes)\n        .map_err(|e| e.to_string())?;\n    save_atomic(&dir.join("notes.json"), &json)\n        .map_err(|e| e.to_string())\n}',
          explanation: {
            ar: "حفظ ذري بعد كل تعديل؛ إعادة تشغيل بلا فقدان وانهيار بلا تمزيق ملف.",
            en: "Atomic saving after every mutation; restart without loss and crash without a torn file.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعدادات `store` وتصدير بيانات مفتوح",
          en: "Exercise 2: store settings and open data export",
        },
        prompt: {
          ar: "احفظ السمة واللغة بإضافة `store` بقيم افتراضية آمنة، وأضف زر تصدير يكتب كل الملاحظات ملف `JSON` مفتوحًا يختار المستخدم وجهته بحوار حفظ.",
          en: "Save theme and language with the store plugin and safe defaults, and add an export button writing all notes as open JSON to a user-chosen destination via save dialog.",
        },
        requirements: {
          ar: [
            "إعدادات تُقرأ عند الإقلاع وتُحفظ عند التغيّر.",
            "قيم فاسدة أو غائبة تعني افتراضيًا آمنًا لا انهيارًا.",
            "تصدير بصيغة مفتوحة لوجهة يختارها المستخدم.",
          ],
          en: [
            "Settings read at boot and saved on change.",
            "Corrupt or absent values mean a safe default, not a crash.",
            "Export in an open format to a user-chosen destination.",
          ],
        },
        hint: {
          ar: "التصدير يجمع دروس الحوار والكتابة واحترام ملكية البيانات في ميزة واحدة.",
          en: "Export combines dialog, writing, and data-ownership respect lessons in one feature.",
        },
        solution: {
          language: "typescript",
          code: 'const store = await load("settings.json", { autoSave: true });\nconst theme = (await store.get<string>("theme")) ?? "light";\nconst path = await save({ defaultPath: "notes-export.json" });\nif (path) {\n  const notes = await api.listNotes();\n  await writeTextFile(path, JSON.stringify(notes, null, 2));\n}',
          explanation: {
            ar: "إعدادات آمنة الافتراضي وبيانات مفتوحة التصدير؛ أمانة وثقة معًا.",
            en: "Safe-default settings and openly exportable data; trustworthiness and trust together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مجلدات رسمية لكل نوع: بيانات في `appData` وإعدادات في `appConfig` ومؤقت في `appCache`.",
      "`store` للإعدادات الصغيرة، و`JSON` ذري للمستندات المتوسطة، و`SQLite` للسجلات والاستعلامات.",
      "كتابة ذرية ونسخة احتياطية واسترداد: انهيار واحد لا يفقد بيانات مستخدم أبدًا.",
      "ترحيلات مرقمة لا تُعدَّل بعد نشرها، واختبار ترقية قبل كل إصدار.",
      "حفظ عند التغيّر وتصدير مفتوح: بيانات المستخدم أمانة وملك له.",
    ],
    takeawaysEn: [
      "Official folders per type: data in appData, settings in appConfig, temporaries in appCache.",
      "store for small settings, atomic JSON for medium documents, SQLite for records and queries.",
      "Atomic writing, backup, and recovery: one crash never loses user data.",
      "Numbered migrations never edited after release, with upgrade testing before every release.",
      "Save on change and open export: user data is a trust and their property.",
    ],
    glossary: [
      {
        term: "appDataDir",
        definition: {
          ar: "مجلد بيانات التطبيق الدائمة لكل نظام، تصل إليه واجهات مسارات `Tauri` بلا تخمين.",
          en: "The per-OS durable app data folder, reached by Tauri path APIs without guessing.",
        },
      },
      {
        term: "Atomic write",
        definition: {
          ar: "كتابة ذرية بمؤقت وإعادة تسمية؛ القارئ يرى نسخة كاملة قديمة أو جديدة لا نصف ملف.",
          en: "Writing via temporary and rename; readers see a complete old or new version, never a half-file.",
        },
      },
      {
        term: "Migration",
        definition: {
          ar: "ترحيل بنية قاعدة مرقم يُطبق بالترتيب عند الإقلاع ولا يُعدَّل بعد نشره للمستخدمين.",
          en: "A numbered database-structure change applied in order at boot, never edited after release to users.",
        },
      },
      {
        term: "Store plugin",
        definition: {
          ar: "إضافة مخزن مفتاح-قيمة للإعدادات والحالة الصغيرة بحفظ تلقائي في مجلد التطبيق.",
          en: "The key-value store plugin for settings and small state with auto-save in the app folder.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-data-persistence-demo.rs — كتابة ذرية آمنة للإعدادات
// التشغيل: rustc demo.rs -o demo && ./demo
use std::fs;
use std::path::PathBuf;

fn main() {
    let dir: PathBuf = std::env::temp_dir().join("sanad-tauri-demo");
    fs::create_dir_all(&dir).unwrap();
    let target = dir.join("settings.txt");
    let temp = dir.join("settings.txt.tmp");
    fs::write(&temp, "theme=dark\\n").unwrap();   // اكتب مؤقتًا أولًا
    fs::rename(&temp, &target).unwrap();          // ثم استبدال ذرّي
    println!("saved: {}", fs::read_to_string(&target).unwrap().trim());
    fs::remove_dir_all(&dir).unwrap();
}
// المخرج المتوقع:
// saved: theme=dark`,
    quiz: [
      {
        questionAr:
          "انهيار أثناء حفظ ملف بيانات وحيد بكتابة مباشرة فوقه. ما الأثر والعلاج؟",
        questionEn:
          "A crash while saving a sole data file by writing directly over it. Impact and treatment?",
        optionsAr: [
          "ملف ممزق وفقدان محتمل لكل البيانات؛ كتابة ذرية بمؤقت وإعادة تسمية ونسخة احتياطية",
          "لا أثر؛ أنظمة الملفات تحمي تلقائيًا",
          "يُسترد تلقائيًا من ذاكرة الواجهة",
          "العلاج حفظ أقل تكرارًا فقط",
        ],
        optionsEn: [
          "A torn file and possible loss of all data; atomic writing with temporary, rename, and backup",
          "No impact; filesystems protect automatically",
          "It auto-recovers from UI memory",
          "The treatment is only saving less often",
        ],
        answer: 0,
        explanationAr:
          "الذرية تحمي أمانة البيانات من انهيار واحد؛ الكتابة المباشرة مقامرة.",
        explanationEn:
          "Atomicity protects data trust from one crash; direct writing is gambling.",
      },
      {
        questionAr: "إعدادات سمة ولغة وحجم نافذة. ما أداة الحفظ المناسبة؟",
        questionEn:
          "Theme, language, and window-size settings. What is the fitting saving tool?",
        optionsAr: [
          "قاعدة `SQLite` بترحيلات كاملة",
          "إضافة `store` مفتاح-قيمة بحفظ عند التغيّر وافتراضيات آمنة",
          "ملف بجانب الثنائي يحرره المستخدم",
          "حالة واجهة فقط تضيع عند الإغلاق",
        ],
        optionsEn: [
          "A SQLite database with full migrations",
          "The store plugin, key-value, saving on change with safe defaults",
          "A file beside the binary the user edits",
          "UI state only, lost on close",
        ],
        answer: 1,
        explanationAr:
          "أداة بحجم البيانات؛ إعدادات صغيرة لا تحتاج قاعدة بيانات.",
        explanationEn:
          "A tool sized to the data; small settings need no database.",
      },
      {
        questionAr:
          "عشرة آلاف سجل بعلاقات واستعلامات بحث وفهارس. ما الاختيار الناضج؟",
        questionEn:
          "Ten thousand records with relations, search queries, and indexes. What is the mature choice?",
        optionsAr: [
          "مخزن `store` مفتاح-قيمة واحد ضخم",
          "ملف `JSON` يُقرأ ويُكتب كاملًا كل بحث",
          "`SQLite` بإضافة `sql` وترحيلات مرقمة منضبطة في مجلد التطبيق",
          "ذاكرة حالة فقط مع تحذير للمستخدم",
        ],
        optionsEn: [
          "One huge store key-value blob",
          "A JSON file fully read and written per search",
          "SQLite via the sql plugin with disciplined numbered migrations in the app folder",
          "State memory only with a user warning",
        ],
        answer: 2,
        explanationAr:
          "شكل البيانات يفرض الأداة؛ سجلات واستعلامات موطن قواعد البيانات.",
        explanationEn:
          "Data shape dictates the tool; records and queries are databases' home.",
      },
      {
        questionAr: "عدّلت ترحيل قاعدة منشورًا لتحسينه قبل إصدار جديد. ما الحكم؟",
        questionEn:
          "You edited a released database migration to improve it before a new release. What is the verdict?",
        optionsAr: [
          "تحسين ذكي يوفر ترحيلًا",
          "مقبول إن لم يلاحظ أحد",
          "مطلوب قبل كل إصدار",
          "خطأ يكسر ترقيات مستخدمين طبّقوه؛ كل تغيير ترحيل جديد مرقم",
        ],
        optionsEn: [
          "A clever improvement saving a migration",
          "Acceptable if nobody notices",
          "Required before every release",
          "An error breaking upgrades of users who applied it; every change is a new numbered migration",
        ],
        answer: 3,
        explanationAr:
          "الترحيل المنشور عقد مع أجهزة المستخدمين؛ لا يُعدَّل بل يُستكمل بجديد.",
        explanationEn:
          "A released migration is a contract with users' devices; never edited, only continued with a new one.",
      },
    ],
  },
  {
    slug: "tauri-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: مدير ملفات ومراقب نظام بأحداث وإضافات وصلاحيات مدققة",
    titleEn:
      "Unit 2 project: a file manager and system monitor with events, plugins, and audited permissions",
    summaryAr:
      "نجمع قوة الوحدة في منتج أخطر وأقرب للنظام: مدير ملفات يتصفح مجلدًا يختاره المستخدم، يعرض أحجامًا وأنواعًا، يراقب تغيّراته بأحداث، ويحفظ إعداداته ومفضلاته دائمًا — بصلاحيات مدققة بعيون مهاجم ووثيقة سطح هجوم مكتوبة. هذا المشروع بوابة الوحدة الثانية باجتياز 60%، ومعايير قبوله أمنية بقدر ما هي وظيفية: تطبيق ملفات بصلاحيات واسعة فاشل مهما جمُلت واجهته.",
    summaryEn:
      "We assemble the unit's power into a more dangerous, system-close product: a file manager browsing a user-chosen folder, showing sizes and types, watching its changes with events, and persisting settings and favorites—with attacker-audited permissions and a written attack-surface document. This project is unit 2's gate at 60% passing, and its acceptance criteria are as much security as functional: a file app with broad permissions fails however beautiful its UI.",
    duration: "150 دقيقة",
    source: "https://v2.tauri.app/plugin/file-system/",
    prerequisitesAr: [
      "وحدة ثانية كاملة: أحداث وإضافات وصلاحيات و`IPC` وتوسيع وتخزين؛ ومشروع ملاحظات دائم.",
      "استعداد لتدقيق أمني مكتوب؛ مشروع ملفات بلا وثيقة سطح هجوم ناقص بالتعريف.",
      "مجلد اختبار آمن بملفات تجريبية؛ لا تطوّر مدير ملفات على مستنداتك الحقيقية أولًا.",
    ],
    prerequisitesEn: [
      "The complete unit 2: events, plugins, permissions, IPC, extension, and storage; and a durable notes project.",
      "Readiness for a written security audit; a file project without an attack-surface document is incomplete by definition.",
      "A safe test folder with sample files; do not develop a file manager on your real documents first.",
    ],
    objectivesAr: [
      "تصفح مجلد مختار بالحوار وعرض ملفاته بأحجام وأنواع عبر أوامر ضيقة.",
      "مراقبة تغيّرات المجلد وإعلام الواجهة بأحداث بلا استطلاع.",
      "حفظ مفضلات وإعدادات دائمًا وتصديرها بصيغة مفتوحة.",
      "وثيقة سطح هجوم وتدقيق مهاجم بأسوأ أثر مقبول صراحة.",
      "معايير قبول وظيفية وأمنية محققة وموثقة قبل وحدة الإنتاج.",
    ],
    objectivesEn: [
      "Browse a dialog-chosen folder and display its files with sizes and types via narrow commands.",
      "Watch folder changes and notify the UI with events, no polling.",
      "Persist favorites and settings durably and export them in an open format.",
      "An attack-surface document and attacker audit with an explicitly acceptable worst impact.",
      "Functional and security acceptance criteria met and documented before the production unit.",
    ],
    explanationAr: [
      "التصميم الأمني قبل الوظيفي: المستخدم يختار مجلدًا بحوار أصلي، فيصبح ذلك المجلد نطاق عمل التطبيق المعلن، وأوامر النواة تتصفحه وتقرأ بياناته الوصفية فقط — لا قراءة محتوى ملفات حساسة بلا فعل صريح، ولا خروج عن المجلد المختار بمسارات ملتوية (`..`) تتحقق منها النواة بتطبيع المسار ومقارنته بالنطاق. مدير ملفات محترف يبدأ من حدّ واضح لا من وصول قرص كامل.",
      "الوظائف بترتيب قيمة: قائمة ملفات بأحجام وأنواع وتواريخ عبر أمر صفحة واحد، بحث بالاسم داخل المجلد، مفضلات محفوظة دائمًا، ومراقبة تغيّرات تبث حدثًا فتحدّث الواجهة بلا استطلاع. كل عملية ثقيلة (مسح مجلد ضخم) بقناة تقدم وإلغاء تعاوني كما تعلمت. واجهة صادقة الحالات: مجلد فارغ، صلاحية مرفوضة، مسح جارٍ بقابلية إلغاء.",
      "وثيقة سطح الهجوم جزء من التسليم لا ملحق اختياري: قائمة أوامر وصلاحيات ونطاقات ومبرر كل قدرة وأسوأ أثر لو اختُرقت الواجهة. في مدير ملفات يجب أن يكون الأسوأ محصورًا بالمجلد المختار وبياناته الوصفية ومفضلات التطبيق؛ إن تجاوز ذلك إلى مستندات المستخدم كلها أو تنفيذ أوامر فالمشروع فاشل أمنيًا مهما اكتملت وظائفه، ويُعاد تصميمه قبل أي تقدم.",
      "هذا المشروع جسر لوحدة الإنتاج: تطبيق بصلاحيات مدققة وبيانات دائمة وأحداث حية هو ما ستغلّفه وتوقّعه وتحدّثه وتنشره. فجوات هنا — نطاق واسع، حفظ هش، مستمع مسرّب — تصبح في الإنتاج حوادث عند مستخدمين حقيقيين. بوابة 60% ومعايير موثقة هنا حماية لإصدارك الأول لا بيروقراطية تعليمية.",
    ],
    explanationEn: [
      "Security design before functional: the user picks a folder in a native dialog, making it the app's declared working scope, and core commands browse it and read its metadata only—no reading sensitive file contents without explicit action, and no escaping the chosen folder via twisted paths (..) that the core checks by normalizing and comparing against scope. A professional file manager starts from a clear boundary, not whole-disk access.",
      "Features in value order: a file list with sizes, types, and dates via one page command, name search inside the folder, durably saved favorites, and change watching emitting an event so the UI refreshes without polling. Every heavy operation (scanning a huge folder) gets a progress channel and cooperative cancellation as you learned. Honest UI states: empty folder, denied permission, scanning in progress with cancellability.",
      "The attack-surface document is part of delivery, not an optional appendix: command, permission, and scope lists, justification per capability, and worst impact if the UI is compromised. In a file manager the worst must be confined to the chosen folder, its metadata, and app favorites; if it exceeds that to all user documents or command execution, the project fails on security however complete its functions, and is redesigned before any progress.",
      "This project bridges to the production unit: an app with audited permissions, durable data, and live events is what you will bundle, sign, update, and publish. Gaps here—broad scope, fragile saving, leaked listener—become production incidents with real users. The 60% gate and documented criteria here protect your first release, not educational bureaucracy.",
    ],
    sections: [
      {
        title: {
          ar: "أمر تصفح محصور بالمجلد المختار",
          en: "A browse command confined to the chosen folder",
        },
        paragraphs: {
          ar: [
            "النواة تطبّع المسار المطلوب وتتحقق أنه داخل المجلد المختار قبل أي قراءة؛ مسار ملتوي بـ`..` للخروج يُرفض بخطأ مكتوب. هذا التحقق في النواة لا الواجهة، لأن الواجهة هي الطرف غير الموثوق في نموذجنا كله.",
            "بيانات وصفية فقط افتراضيًا: اسم وحجم ونوع وتاريخ؛ قراءة محتوى فعل صريح منفصل بحد حجم معلن.",
          ],
          en: [
            "The core normalizes the requested path and verifies it lies inside the chosen folder before any reading; a twisted .. escape path is rejected with a typed error. This validation lives in the core, not the UI, because the UI is the untrusted side in our whole model.",
            "Metadata only by default: name, size, type, date; content reading is a separate explicit action with a declared size limit.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::path::{Path, PathBuf};\n\nfn ensure_inside(root: &Path, requested: &Path) -> Result<PathBuf, String> {\n    let root = root.canonicalize().map_err(|e| e.to_string())?;\n    let target = requested.canonicalize().map_err(|e| e.to_string())?;\n    if target.starts_with(&root) {\n        Ok(target)\n    } else {\n        Err("path escapes the chosen folder".into())\n    }\n}\n\n#[tauri::command]\nfn list_folder(root: String, sub: String) -> Result<Vec<String>, String> {\n    let dir = ensure_inside(Path::new(&root), &Path::new(&root).join(sub))?;\n    let mut names = Vec::new();\n    for entry in std::fs::read_dir(dir).map_err(|e| e.to_string())? {\n        let entry = entry.map_err(|e| e.to_string())?;\n        names.push(entry.file_name().to_string_lossy().into_owned());\n    }\n    Ok(names)\n}',
          explanation: {
            ar: "تطبيع مسار وتحقق احتواء في النواة؛ لا خروج عن مجلد اختاره المستخدم بمسار ملتوي.",
            en: "Path normalization and containment validation in the core; no escaping the user-chosen folder via twisted paths.",
          },
          expectedOutput: "['notes.md', 'photo.png', 'report.pdf']",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: هجوم اجتياز المسار كلاسيكي",
            en: "Security: path traversal is a classic attack",
          },
          body: {
            ar: "مسار فيه `..` متكررة للخروج من النطاق المسموح أقدم حيل الوصول لملفات حساسة. تطبيع وتحقق احتواء في النواة عند كل عملية ملف بلا استثناء.",
            en: "A path with repeated .. escaping the allowed scope is the oldest trick to reach sensitive files. Normalization and containment checking in the core on every file operation, no exceptions.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة تغيّرات بأحداث لا استطلاع",
          en: "Watching changes with events, not polling",
        },
        paragraphs: {
          ar: [
            "مهمة خلفية في النواة تراقب المجلد المختار وتبث حدث `folder:changed` عند تغيّر فعلي، فتعيد الواجهة الجلب بأمر صفحة. خنق الأحداث المتقاربة (حفظ محرر يولّد سلسلة تغيّرات) بمهلة تجميع قصيرة حتى لا ترتجف القائمة.",
            "إيقاف المراقبة عند تغيير المجلد أو إغلاق النافذة؛ مهمة خلفية منسية تراقب مجلدًا قديمًا تسريب موارد وخصوصية.",
          ],
          en: [
            "A background core task watches the chosen folder and emits folder:changed on actual change, so the UI refetches with a page command. Throttle close-together events (an editor save generating a change burst) with a short coalescing delay so the list does not jitter.",
            "Stop watching when the folder changes or window closes; a forgotten background task watching an old folder leaks resources and privacy.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { listen } from "@tauri-apps/api/event";\n\n// قلب يصدر بعد تغييرات حقيقية؛ واجهة تعيد جلب صفحة واحدة.\nconst unlisten = await listen("folder:changed", async () => {\n  await refreshFileList(); // أمر مقسم واحد، بلا استطلاع\n});\n// On folder change / unmount: unlisten() + stop watcher command.',
          explanation: {
            ar: "حدث عند التغيّر الفعلي وإعادة جلب واحدة؛ حيوية بلا استطلاع ولا تسريب مستمع.",
            en: "An event on actual change and one refetch; liveness without polling or listener leakage.",
          },
          expectedOutput: "folder:changed -> list refreshed",
        },
        table: {
          title: {
            ar: "معايير قبول وظيفية وأمنية",
            en: "Functional and security acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "التحقق", "نوعه", "إن فشل"],
            en: ["Criterion", "Verification", "Type", "If it fails"],
          },
          rows: [
            {
              cellsAr: [
                "تصفح مجلد مختار بأحجام وأنواع",
                "تجربة مجلد اختبار كاملة",
                "وظيفي",
                "راجع أمر التصفح والعقد",
              ],
              cellsEn: [
                "Browse chosen folder with sizes/types",
                "Full test-folder run",
                "Functional",
                "Review browse command and contract",
              ],
            },
            {
              cellsAr: [
                "خروج بمسار ملتوي مرفوض",
                "محاولة `../` عدائية موثقة",
                "أمني",
                "تحقق احتواء غائب أو ناقص",
              ],
              cellsEn: [
                "Twisted-path escape rejected",
                "Documented adversarial ../ attempt",
                "Security",
                "Containment check missing or incomplete",
              ],
            },
            {
              cellsAr: [
                "تغيّر خارجي يحدّث القائمة",
                "تعديل ملف من خارج التطبيق",
                "وظيفي",
                "مراقبة أو حدث أو مستمع معطوب",
              ],
              cellsEn: [
                "External change refreshes list",
                "Modify a file outside the app",
                "Functional",
                "Watcher, event, or listener broken",
              ],
            },
            {
              cellsAr: [
                "أسوأ أثر محصور بالمجلد المختار",
                "وثيقة سطح هجوم مراجعة",
                "أمني",
                "إعادة تصميم صلاحيات قبل التقدم",
              ],
              cellsEn: [
                "Worst impact confined to chosen folder",
                "Reviewed attack-surface document",
                "Security",
                "Redesign permissions before advancing",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جمّع أحداث التغيّر المتقاربة",
            en: "Tip: coalesce close-together change events",
          },
          body: {
            ar: "حفظ واحد قد يولّد أحداثًا متسلسلة؛ مهلة تجميع قصيرة تحوّلها تحديثًا واحدًا هادئًا بدل ارتجاف قائمة.",
            en: "One save may generate a burst of events; a short coalescing delay turns it into one calm refresh instead of list jitter.",
          },
        },
      },
      {
        title: {
          ar: "وثيقة سطح الهجوم تسليمًا",
          en: "The attack-surface document as delivery",
        },
        paragraphs: {
          ar: [
            "وثيقة قصيرة في المستودع: أوامر وصلاحيات ونطاقات ومبررات وأسوأ أثر وحدود معروفة. تُراجَع مع كل تغيير قدرة، وتُعرض بفخر لمراجع أمني أو عميل؛ تطبيق ملفات يعلن حدوده بوضوح أجدر بالثقة من تطبيق يدّعي أمانًا بلا وثيقة.",
            "حدود معروفة صريحة: لا قراءة محتوى افتراضيًا، لا خروج عن مجلد مختار، لا تنفيذ أوامر. ما لا يفعله تطبيقك جزء من وعد أمانه.",
          ],
          en: [
            "A short repo document: commands, permissions, scopes, justifications, worst impact, and known limits. Reviewed with every capability change, and proudly shown to a security reviewer or client; a file app declaring its boundaries clearly deserves more trust than one claiming security without a document.",
            "Explicit known limits: no default content reading, no escaping the chosen folder, no command execution. What your app does not do is part of its security promise.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# سطح هجوم — ملفات سند\nCommands: pick_folder, list_folder, search_names, toggle_favorite\nPermissions: dialog:allow-open; fs read scoped to chosen folder flow\nScopes: user-chosen folder only; metadata by default\nWorst case if UI compromised: list chosen folder metadata,\n  read favorites/settings. No documents-wide access, no execution.\nKnown limits: no content reading by default; no path escape.",
          expectedOutput: "وثيقة سطح الهجوم: 4 أوامر مسماة، صلاحية فتح حوار،\nقراءة مقيدة بالمجلد المختار، وأسوأ حالة محصورة ببياناته الوصفية",
          explanation: {
            ar: "وثيقة سطح هجوم صريحة الحدود والأسوأ المحصور؛ تسليم أمني لا ملحق تجميلي.",
            en: "An attack-surface document with explicit limits and confined worst case; a security delivery, not a cosmetic appendix.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مدير ملفات بصلاحيات واسعة فاشل",
            en: "Warning: a file manager with broad permissions fails",
          },
          body: {
            ar: "واجهة جميلة فوق وصول قرص كامل مشروع مرفوض في بوابة هذه الوحدة. الحصر بالمجلد المختار وتحقق الاحتواء شرطا نجاح لا تحسينان.",
            en: "A beautiful UI over whole-disk access is a rejected project at this unit's gate. Confinement to the chosen folder and containment validation are success conditions, not enhancements.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ثقة بمسار ترسله الواجهة بلا تحقق احتواء",
          en: "Security trap: trusting a UI-sent path without containment validation",
        },
        body: {
          ar: "مسار ملتوي يخرج من المجلد المختار إلى مستندات حساسة. تطبيع وتحقق احتواء في النواة عند كل عملية.",
          en: "A twisted path escapes the chosen folder to sensitive documents. Normalization and containment validation in the core on every operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مراقبة مجلد منسية بعد تغييره",
          en: "Trap: forgotten folder watching after changing it",
        },
        body: {
          ar: "مهمة خلفية تراقب مجلدًا قديمًا تسرب موارد وخصوصية وتبث أحداثًا مضللة. أوقف المراقبة عند كل تغيير مجلد أو إغلاق.",
          en: "A background task watching an old folder leaks resources and privacy and emits misleading events. Stop watching on every folder change or close.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تطوير مدير ملفات على مستندات حقيقية",
          en: "Trap: developing a file manager on real documents",
        },
        body: {
          ar: "خطأ حذف أو كتابة أثناء التطوير قد يفقد عملًا حقيقيًا. مجلد اختبار معزول بملفات تجريبية حتى نضج الحمايات.",
          en: "A delete or write mistake during development can lose real work. An isolated test folder with sample files until protections mature.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكمل مدير الملفات بمعايير القبول الأربعة",
          en: "Exercise 1: complete the file manager to the four acceptance criteria",
        },
        prompt: {
          ar: "ابنِ مدير الملفات كما في الدرس وحقّق معايير الجدول الأربعة، موثّقًا كل نتيجة ومحاولة الخروج العدائية في مستودعك.",
          en: "Build the file manager as in the lesson and meet the table's four criteria, documenting each result and the adversarial escape attempt in your repo.",
        },
        requirements: {
          ar: [
            "تصفح وبحث ومفضلات دائمة تعمل في مجلد اختبار.",
            "مراقبة تغيّرات بأحداث مخنوقة ومستمع نظيف.",
            "محاولة خروج بمسار ملتوي مرفوضة وموثقة.",
          ],
          en: [
            "Browse, search, and durable favorites working in a test folder.",
            "Change watching with throttled events and a clean listener.",
            "A twisted-path escape attempt rejected and documented.",
          ],
        },
        hint: {
          ar: "ابدأ بتحقق الاحتواء قبل أي ميزة عرض؛ الأمن أساس المشروع لا طبقة أخيرة.",
          en: "Start with containment validation before any display feature; security is the project's foundation, not a final layer.",
        },
        solution: {
          language: "bash",
          code: "pnpm tauri dev   # مجلد اختبار فقط\n# تحقق: تصفح/بحث/مفضلة/تحديث مراقبة\n# عدائي: sub = ../../Documents -> رفض مكتوب النوع\n# Document criteria results + attack-surface doc in repo",
          explanation: {
            ar: "معايير محققة وهجوم مرفوض موثق؛ مشروع ملفات يصلح أساس إنتاج.",
            en: "Criteria met and a documented rejected attack; a file project fit as a production foundation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: راجع وثيقة سطح هجومك كمراجع خارجي",
          en: "Exercise 2: review your attack-surface document as an external reviewer",
        },
        prompt: {
          ar: "اقرأ وثيقتك بعيون مراجع أمني متشكك: كل قدرة بلا مبرر تُحذف أو تُبرر، وكل أسوأ أثر غير مقبول يعيد التصميم. وثّق ثلاث ملاحظات وقراراتها.",
          en: "Read your document through a skeptical security reviewer's eyes: every unjustified capability is removed or justified, and every unacceptable worst impact redesigns. Document three findings and their decisions.",
        },
        requirements: {
          ar: [
            "كل صلاحية وأمر بمبرر ميزة حقيقية مكتوب.",
            "أسوأ أثر مقبول صراحة أو تصميم معدّل.",
            "حدود معروفة معلنة بما لا يفعله التطبيق.",
          ],
          en: [
            "Every permission and command justified by a real feature in writing.",
            "Worst impact explicitly acceptable or design revised.",
            "Known limits declared, including what the app does not do.",
          ],
        },
        hint: {
          ar: "اسأل عن كل سطر: ماذا يكسب المهاجم؟ وماذا يكسب المستخدم؟ إن غلب الأول احذف.",
          en: "Ask of every line: what does the attacker gain? What does the user gain? If the former wins, remove it.",
        },
        solution: {
          language: "text",
          code: "Reviewer findings:\n1. fs write permission unused -> removed.\n2. Content reading default -> metadata only, explicit action added.\n3. Worst case confined to chosen folder -> accepted, documented.",
          explanation: {
            ar: "مراجعة متشككة تقّلص السطح وتوثق القبول؛ نضج أمني قابل للإثبات.",
            en: "A skeptical review shrinking surface and documenting acceptance; provable security maturity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مدير ملفات محترف يبدأ بحدّ مجلد مختار وتحقق احتواء نواة، لا وصول قرص كامل.",
      "أحداث مراقبة مخنوقة ومستمع نظيف: حيوية بلا استطلاع ولا تسريب.",
      "وثيقة سطح هجوم بأسوأ أثر محصور جزء من التسليم لا ملحق اختياري.",
      "بوابة وحدة ثانية: اختبارات 60% ومعايير وظيفية وأمنية موثقة قبل الإنتاج.",
      "أساس مدقق دائم حي هو ما تغلّفه وحدة الإنتاج وتوقّعه وتحدّثه وتنشره.",
    ],
    takeawaysEn: [
      "A professional file manager starts with a chosen-folder boundary and core containment validation, not whole-disk access.",
      "Throttled watch events and a clean listener: liveness without polling or leakage.",
      "An attack-surface document with confined worst impact is part of delivery, not an optional appendix.",
      "Unit 2 gate: 60% quizzes and documented functional and security criteria before production.",
      "An audited, durable, live foundation is what the production unit bundles, signs, updates, and publishes.",
    ],
    glossary: [
      {
        term: "Path traversal",
        definition: {
          ar: "اجتياز مسار: حيلة `..` للخروج من مجلد مسموح إلى ملفات حساسة خارجه.",
          en: "The .. trick escaping an allowed folder to sensitive files outside it.",
        },
      },
      {
        term: "Containment check",
        definition: {
          ar: "تحقق احتواء: تطبيع مسار والتأكد أنه داخل النطاق المسموح قبل أي عملية ملف.",
          en: "Normalizing a path and verifying it lies inside the allowed scope before any file operation.",
        },
      },
      {
        term: "Attack-surface document",
        definition: {
          ar: "وثيقة سطح هجوم: أوامر وصلاحيات ونطاقات ومبررات وأسوأ أثر وحدود معروفة معلنة.",
          en: "Commands, permissions, scopes, justifications, worst impact, and declared known limits.",
        },
      },
      {
        term: "Watcher",
        definition: {
          ar: "مراقب تغيّرات ملفات في مهمة خلفية يبث أحداثًا عند التغيّر الفعلي بدل الاستطلاع.",
          en: "A background file-change watcher emitting events on actual change instead of polling.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-unit-2-project-demo.rs — نواة مدير الملفات
// التشغيل: rustc demo.rs -o demo && ./demo
use std::fs;

fn main() {
    let dir = std::env::temp_dir().join("sanad-tauri-files");
    fs::create_dir_all(&dir).unwrap();
    fs::write(dir.join("a.txt"), "hello").unwrap();
    fs::write(dir.join("b.md"), "# notes").unwrap();
    let mut names: Vec<String> = fs::read_dir(&dir)
        .unwrap()
        .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();  // مخرج حتمي
    for name in &names {
        println!("file: {name}");
    }
    fs::remove_dir_all(&dir).unwrap();
}
// المخرج المتوقع:
// file: a.txt
// file: b.md`,
    quiz: [
      {
        questionAr:
          "واجهة تطلب قراءة `../../Documents/secret.txt` من مجلد مختار. ما السلوك الصحيح؟",
        questionEn:
          "A UI requests reading ../../Documents/secret.txt from a chosen folder. What is the correct behavior?",
        optionsAr: [
          "قراءته لأن المستخدم اختار مجلدًا يومًا",
          "رفض بخطأ مكتوب بعد تطبيع المسار وتحقق الاحتواء في النواة",
          "قراءته إن كان اسم الملف معروفًا",
          "سؤال الواجهة إن كانت متأكدة",
        ],
        optionsEn: [
          "Read it because the user once chose a folder",
          "Reject with a typed error after path normalization and containment validation in the core",
          "Read it if the filename is known",
          "Ask the UI if it is sure",
        ],
        answer: 1,
        explanationAr:
          "اجتياز المسار هجوم كلاسيكي؛ الاحتواء المتحقق منه في النواة هو الحد.",
        explanationEn:
          "Path traversal is a classic attack; core-verified containment is the boundary.",
      },
      {
        questionAr:
          "أسوأ أثر لو اختُرقت واجهة مدير ملفاتك هو قراءة مستندات المستخدم كلها. ما الحكم؟",
        questionEn:
          "The worst impact if your file manager UI is compromised is reading all the user's documents. What is the verdict?",
        optionsAr: [
          "مقبول لأن مدير ملفات يحتاج كل شيء",
          "مقبول مع واجهة جميلة",
          "مشروع فاشل أمنيًا يعاد تصميم صلاحياته ونطاقه قبل أي تقدم",
          "يُخفى عن وثيقة سطح الهجوم",
        ],
        optionsEn: [
          "Acceptable because a file manager needs everything",
          "Acceptable with a beautiful UI",
          "A security-failed project whose permissions and scope are redesigned before any progress",
          "Hide it from the attack-surface document",
        ],
        answer: 2,
        explanationAr:
          "الحصر بالمجلد المختار شرط نجاح؛ الأسوأ الواسع فشل تصميم لا ثمن ميزة.",
        explanationEn:
          "Confinement to the chosen folder is a success condition; a broad worst case is design failure, not a feature price.",
      },
      {
        questionAr:
          "تغيّر ملف خارجيًا فلم تتحدث القائمة إلا بعد إعادة تشغيل. ما العطل الأرجح؟",
        questionEn:
          "A file changed externally and the list only updated after restart. What is the likeliest fault?",
        optionsAr: [
          "المجلد يحتاج صلاحيات قرص كامل",
          "الواجهة تحتاج استطلاعًا كل ثانية",
          "نظام التشغيل يمنع تحديث القوائم",
          "مراقبة أو حدث أو مستمع معطوب أو مسرّب؛ شخّص سلسلة المراقبة والبث والاستماع",
        ],
        optionsEn: [
          "The folder needs whole-disk permissions",
          "The UI needs polling every second",
          "The OS prevents list refreshing",
          "A broken or leaked watcher, event, or listener; diagnose the watch-emit-listen chain",
        ],
        answer: 3,
        explanationAr: "الحيوية بالأحداث سلسلة كاملة؛ عطل أي حلقة يظهر جمودًا.",
        explanationEn:
          "Event liveness is a whole chain; a fault in any link appears as staleness.",
      },
      {
        questionAr: "لماذا وثيقة سطح هجوم في مشروع وحدة تعليمي؟",
        questionEn:
          "Why an attack-surface document in an educational unit project?",
        optionsAr: [
          "لأنها عادة الإنتاج الحقيقية: قدرات معلنة ومبررة وأسوأ أثر مقبول صراحة قبل النشر",
          "لإطالة المشروع شكليًا",
          "لإخفاء الصلاحيات الواسعة",
          "لأن المتاجر تطلبها حرفيًا بهذا الاسم",
        ],
        optionsEn: [
          "Because it is the real production habit: declared justified capabilities and explicitly acceptable worst impact before publishing",
          "To lengthen the project formally",
          "To hide broad permissions",
          "Because stores literally require it by this name",
        ],
        answer: 0,
        explanationAr:
          "الأمان الموثق القابل للمراجعة مهارة إنتاج، والوحدة تبنيها قبل وحدة النشر.",
        explanationEn:
          "Documented reviewable security is a production skill, and the unit builds it before the publishing unit.",
      },
    ],
  },
];
