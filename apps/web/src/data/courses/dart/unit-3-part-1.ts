import type { CourseLesson } from "@/data/course-types";

export const dartUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "dart-streams",
    titleAr: "التدفقات: قيم تصل عبر الزمن (Streams)",
    titleEn: "Streams: values arriving over time",
    summaryAr:
      "Stream كسلسلة قيم أو أخطاء عبر الزمن، والاستماع بـawait for وlisten، وتحويل التدفقات، وStreamController، وإلغاء الاشتراكات بمسؤولية.",
    summaryEn:
      "Stream as a series of values or errors over time, listening with await for and listen, transforming streams, StreamController, and cancelling subscriptions responsibly.",
    duration: "100 دقيقة",
    source: "https://dart.dev/libraries/async/using-streams",
    prerequisitesAr: ["Future وasync وawait من الدرس السابق."],
    prerequisitesEn: ["Future, async, and await from the previous lesson."],
    objectivesAr: [
      "التمييز بين Future لقيمة واحدة وStream لقيم متتابعة عبر الزمن.",
      "الاستماع لتدفق بـawait for وlisten ومعالجة أخطائه وإتمامه.",
      "تحويل تدفقات بـmap وwhere وdistinct دون كسر الاشتراك.",
      "إنشاء تدفق بـStreamController وبث قيم وأخطاء وإغلاقه.",
      "إلغاء الاشتراكات عند انتهاء الحاجة وتجنب تسرب الموارد.",
    ],
    objectivesEn: [
      "Distinguish Future for one value from Stream for sequential values over time.",
      "Listen to a stream with await for and listen, handling its errors and completion.",
      "Transform streams with map, where, and distinct without breaking subscription.",
      "Create a stream with StreamController, emitting values and errors, and closing it.",
      "Cancel subscriptions when no longer needed and avoid resource leaks.",
    ],
    explanationAr: [
      "Future وعد بقيمة واحدة؛ Stream وعد بسلسلة قيم قد لا تنتهي: نقرات زر، ورسائل محادثة، وقراءات حساس، وتحديثات حالة تطبيق. كل قيمة حدث يصل حين يصل، وبينها أخطاء محتملة وإشارة إتمام عند الإغلاق. في Flutter التدفقات قلب إدارة الحالة التفاعلية وبيانات Firebase الحية، ففهمها هنا يجعل تلك الشيفرة شفافة.",
      "طريقتا استماع: await for داخل دالة async تقرأ كحلقة متسلسلة مقروءة وتتوقف عند الإتمام، وlisten بمعالجات onData وonError وonDone تمنح تحكمًا أدق واشتراكًا قابلًا للإلغاء والإيقاف المؤقت. تدفقات أحادية الاشتراك (Single-Subscription) لمستمع واحد، وبثية (Broadcast) لمستمعين كثيرين. وتحويلات map وwhere وdistinct تعمل على التدفق كما على المجموعات لكن عبر الزمن.",
      "StreamController بوابة إنشاء تدفقك الخاص: تضيف قيمًا بـadd وأخطاء بـaddError وتغلق بـclose، والمستمعون يتلقون بالترتيب. المسؤولية المقابلة: كل اشتراك يُلغى عند انتهاء حاجته وإلا تسربت موارد وبقيت معالجات تعمل على شاشات ميتة، وهو عطل Flutter كلاسيكي. القاعدة: من اشترك ألغى، ومن فتح متحكمًا أغلقه.",
    ],
    explanationEn: [
      "A Future promises one value; a Stream promises a series of values that may never end: button clicks, chat messages, sensor readings, app state updates. Each value is an event arriving when it arrives, with possible errors between and a completion signal on close. In Flutter, streams are the heart of reactive state management and live Firebase data, so understanding them here makes that code transparent.",
      "Two listening styles: await for inside an async function reads as a readable sequential loop and stops at completion, while listen with onData, onError, and onDone handlers gives finer control and a cancellable, pausable subscription. Single-subscription streams serve one listener; broadcast streams serve many. Transformations map, where, and distinct work on streams as on collections, but over time.",
      "StreamController is the gateway to creating your own stream: add values with add, errors with addError, close with close, and listeners receive in order. The matching responsibility: every subscription is cancelled when no longer needed, or resources leak and handlers keep working on dead screens — a classic Flutter bug. The rule: whoever subscribes cancels, whoever opens a controller closes it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "عدّاد يبث أرقامًا بفاصل زمني وتستمع له بـawait for. لاحظ async* وyield.",
          ],
          en: [
            "A counter emitting numbers at intervals, listened to with await for. Note async* and yield.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "Stream<int> countUp(int max) async* {\n  for (var i = 1; i <= max; i++) {\n    await Future.delayed(Duration(milliseconds: 100));\n    yield i;\n  }\n}\n\nvoid main() async {\n  await for (var n in countUp(3)) {\n    print('وصل: $n');\n  }\n  print('اكتمل التدفق');\n}",
          explanation: {
            ar: "(1) دالة countUp مولدة تدفق async* تُرجع Stream<int>. (2) حلقة عدّ. (3) تأخير قصير بين القيم. (4) yield تبث القيمة الحالية للمستمع دون إنهاء الدالة. (5) إغلاق الحلقة. (6) إغلاق الدالة فيُغلق التدفق تلقائيًا. (7) فارغ. (8) main غير متزامنة. (9) await for تستمع قيمة قيمة. (10) طباعة كل واصلة. (11) إغلاق الحلقة عند إتمام التدفق. (12) طباعة الاكتمال. الفرق عن Future: قيم متعددة عبر زمن لا قيمة واحدة.",
            en: "(1) countUp is an async* stream generator returning Stream<int>. (2) Counting loop. (3) Short delay between values. (4) yield emits the current value to the listener without ending the function. (5) Close the loop. (6) Close the function, auto-closing the stream. (7) Blank. (8) Async main. (9) await for listens value by value. (10) Print each arrival. (11) Loop closes at stream completion. (12) Print completion. The difference from Future: many values over time, not one.",
          },
          expectedOutput: "وصل: 1\nوصل: 2\nوصل: 3\nاكتمل التدفق",
        },
      },
      {
        title: {
          ar: "listen والتحويلات والإلغاء (listen, transformations, and cancellation)",
          en: "listen, transformations, and cancellation",
        },
        paragraphs: {
          ar: [
            "استماع بمعالجات كاملة مع تحويل وترشيح، وإلغاء اشتراك بعد قيمتين. التحكم الدقيق هنا.",
          ],
          en: [
            "Listening with full handlers plus transformation and filtering, cancelling the subscription after two values. Fine control lives here.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:async';\n\nvoid main() async {\n  var controller = StreamController<int>();\n  var subscription = controller.stream\n      .where((n) => n.isEven)\n      .map((n) => n * 10)\n      .listen(\n        (value) => print('قيمة: $value'),\n        onError: (e) => print('خطأ: $e'),\n        onDone: () => print('انتهى التدفق'),\n      );\n  controller.add(1);\n  controller.add(2);\n  controller.add(3);\n  controller.add(4);\n  await Future.delayed(Duration(milliseconds: 50));\n  await subscription.cancel();\n  await controller.close();\n  print('أُلغي الاشتراك وأُغلق المتحكم');\n}",
          explanation: {
            ar: "(1) استيراد dart:async لأدوات التدفق. (2) فارغ. (3) main غير متزامنة. (4) متحكم تدفق أعداد. (5) اشتراك بسلسلة تحويلات. (6) where تبقي الزوجية فقط. (7) map تضرب في عشرة. (8) listen بمعالجات. (9) معالج قيمة يطبعها. (10) معالج خطأ. (11) معالج إتمام. (12) إغلاق listen. (13) بث 1 تُرشّح. (14) بث 2 تصل 20. (15) بث 3 تُرشّح. (16) بث 4 تصل 40. (17) انتظار قصير لوصول القيم. (18) إلغاء الاشتراك مسؤولية. (19) إغلاق المتحكم. (20) طباعة التأكيد. لاحظ أن onDone لم تُطبع لأن الإلغاء سبق الإغلاق من جهة المستمع.",
            en: "(1) Import dart:async for stream tools. (2) Blank. (3) Async main. (4) An int stream controller. (5) Subscription with a transformation chain. (6) where keeps evens only. (7) map multiplies by ten. (8) listen with handlers. (9) Value handler printing it. (10) Error handler. (11) Completion handler. (12) Close listen. (13) Emit 1, filtered out. (14) Emit 2, arrives as 20. (15) Emit 3, filtered. (16) Emit 4, arrives as 40. (17) Short wait for values to arrive. (18) Cancel the subscription responsibly. (19) Close the controller. (20) Print confirmation. Note onDone did not print because cancellation preceded closing from the listener side.",
          },
          expectedOutput: "قيمة: 20\nقيمة: 40\nأُلغي الاشتراك وأُغلق المتحكم",
        },
      },
      {
        title: {
          ar: "تدفقات جاهزة وبثية (Ready and broadcast streams)",
          en: "Ready and broadcast streams",
        },
        paragraphs: {
          ar: [
            "Stream.periodic تبث دوريًا، وbroadcast تسمح بمستمعين متعددين. أنماط جاهزة توفر بناء متحكمات يدوية.",
          ],
          en: [
            "Stream.periodic emits periodically, and broadcast allows multiple listeners. Ready patterns saving manual controllers.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:async';\n\nvoid main() async {\n  var ticks = Stream.periodic(\n    Duration(milliseconds: 100),\n    (count) => count + 1,\n  ).take(3);\n  await for (var tick in ticks) {\n    print('نبضة $tick');\n  }\n  var broadcast = Stream.fromIterable([10, 20]).asBroadcastStream();\n  broadcast.listen((v) => print('مستمع أ: $v'));\n  broadcast.listen((v) => print('مستمع ب: $v'));\n  await Future.delayed(Duration(milliseconds: 50));\n}",
          explanation: {
            ar: "(1) استيراد async. (2) فارغ. (3) main غير متزامنة. (4) تدفق دوري يبدأ. (5) فاصل 100ms. (6) قيمة كل نبضة عدّاد زائد واحد. (7) take(3) تأخذ ثلاثًا ثم تغلق. (8) await for تستمع. (9) طباعة كل نبضة. (10) إغلاق الحلقة. (11) تدفق من قائمة محول لبثي asBroadcastStream. (12) مستمع أول. (13) مستمع ثانٍ على التدفق نفسه، مستحيل في أحادي الاشتراك. (14) انتظار وصول القيم. (15) إغلاق main. كل مستمع بثي يتلقى كل قيمة.",
            en: "(1) Import async. (2) Blank. (3) Async main. (4) Periodic stream begins. (5) 100ms interval. (6) Each tick's value is counter plus one. (7) take(3) takes three then closes. (8) await for listens. (9) Print each tick. (10) Close the loop. (11) Stream from a list converted to broadcast. (12) First listener. (13) Second listener on the same stream, impossible in single-subscription. (14) Wait for values. (15) Close main. Every broadcast listener receives every value.",
          },
          expectedOutput:
            "نبضة 1\nنبضة 2\nنبضة 3\nمستمع أ: 10\nمستمع ب: 10\nمستمع أ: 20\nمستمع ب: 20",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: Future أم Stream أم قيمة عادية؟ (Decision table: Future, Stream, or plain value?)",
          en: "Decision table: Future, Stream, or plain value?",
        },
        headers: {
          ar: ["بياناتك", "اختر", "مثال"],
          en: ["Your data", "Choose", "Example"],
        },
        rows: [
          {
            cellsAr: ["قيمة واحدة لاحقة", "Future مع await", "طلب شبكة واحد"],
            cellsEn: [
              "One later value",
              "Future with await",
              "A single network request",
            ],
          },
          {
            cellsAr: [
              "قيم متتابعة عبر الزمن",
              "Stream",
              "رسائل محادثة أو حساس",
            ],
            cellsEn: [
              "Sequential values over time",
              "Stream",
              "Chat messages or a sensor",
            ],
          },
          {
            cellsAr: ["قيمة جاهزة الآن", "قيمة عادية", "حساب محلي فوري"],
            cellsEn: [
              "A value ready now",
              "Plain value",
              "Instant local computation",
            ],
          },
          {
            cellsAr: [
              "مستمعون كثيرون لتدفق واحد",
              "Broadcast Stream",
              "حالة تطبيق مشتركة",
            ],
            cellsEn: [
              "Many listeners on one stream",
              "Broadcast Stream",
              "Shared app state",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اشتراك لا يُلغى أبدًا",
          en: "A subscription never cancelled",
        },
        body: {
          ar: "اشتراك بلا إلغاء يبقي معالجات تعمل على شاشات ميتة ويسرب موارد. احفظ الاشتراك وألغه عند انتهاء الحاجة، وفي Flutter داخل dispose.",
          en: "An uncancelled subscription keeps handlers working on dead screens and leaks resources. Keep the subscription and cancel it when done, in Flutter inside dispose.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مستمعان على تدفق أحادي الاشتراك",
          en: "Two listeners on a single-subscription stream",
        },
        body: {
          ar: "الاستماع الثاني لتدفق أحادي يرمي خطأ حالة. إن احتجت مستمعين متعددين فحوّل لبثي asBroadcastStream من البداية.",
          en: "A second listen on a single-subscription stream throws a state error. If you need multiple listeners, convert to broadcast from the start.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "متحكم لا يُغلق",
          en: "A controller never closed",
        },
        body: {
          ar: "متحكم بلا close يترك مستمعين منتظرين إتمامًا لا يأتي. من فتح متحكمًا أغلقه، ووثّق مسؤولية الإغلاق في واجهتك.",
          en: "A controller without close leaves listeners awaiting completion that never comes. Whoever opens a controller closes it; document closing responsibility in your API.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تدفق درجات مترشح",
          en: "Exercise 1: a filtered score stream",
        },
        prompt: {
          ar: "ابنِ تدفق درجات من قائمة، ورشّح الناجحة فقط، وحوّلها لنصوص تقدير، واستمع بـawait for واطبعها.",
          en: "Build a score stream from a list, filter passing only, transform to grade texts, listen with await for, and print.",
        },
        requirements: {
          ar: ["Stream.fromIterable بداية", "where وmap متسلسلتان على التدفق"],
          en: [
            "Stream.fromIterable start",
            "Chained where and map on the stream",
          ],
        },
        hint: {
          ar: "التحويلات على التدفق كالمجموعات لكن عبر زمن.",
          en: "Stream transformations mirror collections but over time.",
        },
        solution: {
          language: "dart",
          code: "void main() async {\n  var scores = Stream.fromIterable([92, 55, 78, 40, 100]);\n  var passing = scores\n      .where((s) => s >= 60)\n      .map((s) => 'ناجح بدرجة $s');\n  await for (var line in passing) {\n    print(line);\n  }\n}",
          explanation: {
            ar: "تُطبع ثلاث درجات ناجحة نصيًا بترتيب وصولها، والراسبة تُرشّح من التدفق قبل التحويل.",
            en: "Three passing scores print as text in arrival order; failures are filtered from the stream before transformation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: متحكم إشعارات",
          en: "Exercise 2: a notifications controller",
        },
        prompt: {
          ar: "ابنِ StreamController نصيًا لإشعارات، واستمع بمعالجات قيمة وخطأ وإتمام، وابث إشعارين وخطأ ثم أغلق، مع إلغاء مسؤول.",
          en: "Build a text StreamController for notifications, listen with value, error, and completion handlers, emit two notifications and an error then close, with responsible cancellation.",
        },
        requirements: {
          ar: ["add وaddError وclose مستخدمة", "معالجات ثلاثية في listen"],
          en: ["add, addError, and close used", "Three handlers in listen"],
        },
        hint: {
          ar: "الخطأ في التدفق لا يغلقه؛ الإتمام عند close فقط.",
          en: "An error in a stream does not close it; completion comes only at close.",
        },
        solution: {
          language: "dart",
          code: "import 'dart:async';\n\nvoid main() async {\n  var controller = StreamController<String>();\n  var sub = controller.stream.listen(\n    (n) => print('إشعار: $n'),\n    onError: (e) => print('خطأ إشعار: $e'),\n    onDone: () => print('أُغلق التدفق'),\n  );\n  controller.add('رسالة جديدة');\n  controller.addError('فشل مزامنة');\n  controller.add('تمت المزامنة');\n  await controller.close();\n  await sub.cancel();\n}",
          explanation: {
            ar: "إشعار ثم خطأ ثم إشعار ثم إغلاق؛ الخطأ حدث عابر في التدفق لا نهاية له، والإلغاء بعد الإغلاق نظافة أخيرة.",
            en: "Notification, error, notification, then close; the error is a passing event in the stream, not its end, and cancellation after closing is final cleanliness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Future قيمة واحدة لاحقة، وStream قيم متتابعة عبر الزمن بأخطاء وإتمام.",
      "await for قراءة متسلسلة، وlisten تحكم دقيق باشتراك قابل للإلغاء.",
      "التحويلات map وwhere وdistinct تعمل عبر الزمن كالمجموعات.",
      "من اشترك ألغى ومن فتح متحكمًا أغلقه؛ التسرب عطل كلاسيكي.",
    ],
    takeawaysEn: [
      "A Future is one later value; a Stream is sequential values over time with errors and completion.",
      "await for is sequential reading; listen is fine control with a cancellable subscription.",
      "Transformations map, where, and distinct work over time as on collections.",
      "Whoever subscribes cancels and whoever opens a controller closes it; leaks are a classic bug.",
    ],
    glossary: [
      {
        term: "Stream",
        termAr: "تدفق",
        definition: {
          ar: "سلسلة قيم أو أخطاء تصل عبر الزمن حتى إشارة إتمام.",
          en: "A series of values or errors arriving over time until a completion signal.",
        },
      },
      {
        term: "Subscription",
        termAr: "اشتراك",
        definition: {
          ar: "ارتباط مستمع بتدفق قابل للإلغاء والإيقاف المؤقت.",
          en: "A listener's attachment to a stream, cancellable and pausable.",
        },
      },
      {
        term: "Broadcast stream",
        termAr: "تدفق بثي",
        definition: {
          ar: "تدفق يقبل مستمعين متعددين يتلقى كل منهم كل قيمة.",
          en: "A stream accepting multiple listeners, each receiving every value.",
        },
      },
      {
        term: "async* / yield",
        termAr: "مولد تدفق وبث قيمة",
        definition: {
          ar: "async* تعلن دالة مولدة تدفق، وyield تبث قيمة دون إنهائها.",
          en: "async* declares a stream-generating function; yield emits a value without ending it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() async {\n  var numbers = Stream.fromIterable([1, 2, 3, 4]);\n  var sum = await numbers.fold(0, (a, b) => a + b);\n  print('مجموع التدفق: $sum');\n}",
    quiz: [
      {
        questionAr: "متى تختار Stream على Future؟",
        questionEn: "When do you choose Stream over Future?",
        optionsAr: [
          "حين تصل قيمة واحدة",
          "حين لا توجد قيم",
          "حين تصل قيم متعددة تباعًا عبر الزمن",
          "دائمًا",
        ],
        optionsEn: [
          "When one value arrives",
          "When there are no values",
          "When multiple values arrive sequentially over time",
          "Always",
        ],
        answer: 2,
        explanationAr: "Future لوعد واحد، وStream لسلسلة أحداث.",
        explanationEn: "Future for one promise, Stream for a series of events.",
      },
      {
        questionAr: "ماذا تفعل yield في دالة async*؟",
        questionEn: "What does yield do in an async* function?",
        optionsAr: [
          "تنهي التدفق فورًا",
          "تحذف قيمة",
          "توقف البرنامج",
          "تبث قيمة للمستمع دون إنهاء الدالة المولدة",
        ],
        optionsEn: [
          "Ends the stream immediately",
          "Deletes a value",
          "Stops the program",
          "Emits a value to the listener without ending the generator function",
        ],
        answer: 3,
        explanationAr: "yield بث عابر، والإغلاق بانتهاء الدالة أو close.",
        explanationEn:
          "yield is a passing emission; closing comes from function end or close.",
      },
      {
        questionAr: "مستمعان يحتاجان التدفق نفسه، الحل؟",
        questionEn: "Two listeners need the same stream — the solution?",
        optionsAr: [
          "تحويله لبثي asBroadcastStream",
          "الاستماع مرتين لأحادي الاشتراك",
          "نسخ الشيفرة",
          "إلغاء أحدهما",
        ],
        optionsEn: [
          "Convert it to broadcast with asBroadcastStream",
          "Listen twice to single-subscription",
          "Copy the code",
          "Cancel one of them",
        ],
        answer: 0,
        explanationAr: "البثي مصمم لمستمعين متعددين يتلقى كل منهم كل قيمة.",
        explanationEn:
          "Broadcast is designed for multiple listeners each receiving every value.",
      },
      {
        questionAr: "لماذا إلغاء الاشتراك واجب؟",
        questionEn: "Why is cancelling subscriptions mandatory?",
        optionsAr: [
          "تسريع المترجم",
          "منع تسرب موارد ومعالجات تعمل على شاشات ميتة",
          "حذف التدفق من الذاكرة فورًا دائمًا",
          "لا سبب، اختياري تمامًا",
        ],
        optionsEn: [
          "Speed up the compiler",
          "Prevent resource leaks and handlers working on dead screens",
          "Always delete the stream from memory immediately",
          "No reason, fully optional",
        ],
        answer: 1,
        explanationAr: "اشتراك حي بلا حاجة عطل كلاسيكي في تطبيقات الواجهات.",
        explanationEn:
          "A live subscription with no need is a classic UI-app bug.",
      },
    ],
  },
  {
    slug: "dart-files-json",
    titleAr: "الملفات وJSON: بيانات تعيش خارج البرنامج (Files and JSON)",
    titleEn: "Files and JSON: data living outside the program",
    summaryAr:
      "قراءة ملفات وكتابتها بـdart:io، وتحويل JSON بـdart:convert، ونمذجة بيانات JSON بأصناف آمنة الأنواع بدل خرائط خام متناثرة.",
    summaryEn:
      "Reading and writing files with dart:io, converting JSON with dart:convert, and modeling JSON data with type-safe classes instead of scattered raw maps.",
    duration: "100 دقيقة",
    source: "https://dart.dev/libraries/dart-io",
    prerequisitesAr: ["التزامن وFuture والأصناف والأنماط من الدروس السابقة."],
    prerequisitesEn: [
      "Async, Future, classes, and patterns from previous lessons.",
    ],
    objectivesAr: [
      "قراءة ملف وكتابته نصيًا بـFile وawait مع معالجة غيابه.",
      "تحويل كائنات Dart إلى JSON نصي بـjsonEncode وفكها بـjsonDecode.",
      "نمذجة JSON بصنف له fromJson وtoJson آمنا الأنواع وسلامة null.",
      "التحقق من شكل بيانات خارجية قبل الوثوق بها بأنماط وفحوص.",
      "حفظ إعدادات تطبيق بسيطة في ملف JSON واسترجاعها.",
    ],
    objectivesEn: [
      "Read and write a text file with File and await, handling its absence.",
      "Convert Dart objects to JSON text with jsonEncode and decode with jsonDecode.",
      "Model JSON with a class having type-safe, null-safe fromJson and toJson.",
      "Validate external data shape before trusting it, with patterns and checks.",
      "Persist simple app settings in a JSON file and restore them.",
    ],
    explanationAr: [
      "برنامج بلا ملفات ينسى كل شيء عند إغلاقه. مكتبة dart:io تمنح File وDirectory لقراءة وكتابة غير متزامنة بـawait: readAsString وwriteAsString، وexists للفحص قبل القراءة. ملحوظة منصة حاسمة: dart:io تعمل على الهاتف وسطح المكتب والخادم، لا على الويب؛ في Flutter للويب بدائل تخزين أخرى. وكل عملية ملف قد تفشل (غياب، أذونات) فهي استثناءات متوقعة تُعالج لا تُفترض النجاح.",
      "JSON صيغة تبادل البيانات العالمية: نص بخرائط وقوائم ونصوص وأرقام ومنطق وnull. jsonEncode من dart:convert يحول خرائط وقوائم Dart لنص JSON، وjsonDecode يفكه لخرائط وقوائم ديناميكية خام. الخطر أن المفكوك dynamic بلا فحص أنواع: مفتاح ناقص أو نوع مختلف ينفجر بعيدًا عن مصدره. الحل المهني: صنف نموذج بـfromJson يتحقق ويحوّل فورًا عند الحدود، وtoJson يعيد الخريطة عند الحفظ، وقلب برنامجك يتعامل مع أنواع آمنة فقط.",
      "حفظ الإعدادات نمط يومي: خريطة إعدادات تُرمّز JSON وتُكتب ملفًا، وعند البدء تُقرأ وتُفك مع بدائل افتراضية عند الغياب أو الفساد. لا تثق أبدًا ببيانات خارجية كما هي، ولو كتبتها أنت في تشغيل سابق؛ إصدار أقدم أو تعديل يدوي قد يفسد الشكل، فالتحقق والبدائل جزء من التصميم لا ترف.",
    ],
    explanationEn: [
      "A program without files forgets everything when closed. The dart:io library provides File and Directory for asynchronous reading and writing with await: readAsString, writeAsString, and exists to check before reading. A decisive platform note: dart:io works on mobile, desktop, and server, not on the web; Flutter web has other storage alternatives. And every file operation may fail (absence, permissions), so these are expected exceptions to handle, not assumed success.",
      "JSON is the universal data-exchange format: text with maps, lists, strings, numbers, booleans, and null. jsonEncode from dart:convert turns Dart maps and lists into JSON text, and jsonDecode decodes it into raw dynamic maps and lists. The danger is decoded data is dynamic with no type checking: a missing key or different type explodes far from its source. The professional solution: a model class with fromJson validating and converting immediately at the boundary, toJson returning the map on save, and your program's core dealing only with safe types.",
      "Persisting settings is a daily pattern: a settings map encoded as JSON and written to a file, then at startup read and decoded with defaults on absence or corruption. Never trust external data as-is, even if you wrote it in a previous run; an older version or manual edit may corrupt the shape, so validation and fallbacks are part of the design, not luxury.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "كتابة ملف نصي وقراءته فورًا. شغّله محليًا بمشروع Dart لا في DartPad، فالملفات تحتاج قرصًا حقيقيًا.",
          ],
          en: [
            "Writing a text file and reading it back immediately. Run it locally in a Dart project, not DartPad; files need a real disk.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:io';\n\nvoid main() async {\n  var file = File('note.txt');\n  await file.writeAsString('أهلًا من Dart');\n  var content = await file.readAsString();\n  print('محتوى الملف: $content');\n  print('يوجد الملف؟ ${await file.exists()}');\n}",
          explanation: {
            ar: "(1) استيراد dart:io لأدوات الملفات. (2) فارغ. (3) main غير متزامنة لعمليات الانتظار. (4) كائن File بمسار نسبي note.txt. (5) writeAsString تكتب النص وتنتظر اكتمال الكتابة بـawait. (6) readAsString تقرأ المحتوى نصًا. (7) طباعة المحتوى المقروء. (8) exists تفحص الوجود وتُرجع true. (9) إغلاق main. أنشئ الملف في مجلد مشروعك وافتحه بمحررك لتتأكد بعينك.",
            en: "(1) Import dart:io for file tools. (2) Blank. (3) Async main for waiting operations. (4) A File object with relative path note.txt. (5) writeAsString writes the text, awaited to completion. (6) readAsString reads the content as text. (7) Print the read content. (8) exists checks presence, returning true. (9) Close main. The file appears in your project folder; open it in your editor to verify with your own eyes.",
          },
          expectedOutput: "محتوى الملف: أهلًا من Dart\nيوجد الملف؟ true",
        },
      },
      {
        title: {
          ar: "JSON ذهابًا وإيابًا (JSON round trip)",
          en: "JSON round trip",
        },
        paragraphs: {
          ar: [
            "ترميز خريطة لنص JSON وفكها، مع ملاحظة أن المفكوك ديناميكي يحتاج تحققًا.",
          ],
          en: [
            "Encoding a map to JSON text and decoding it, noting decoded data is dynamic needing validation.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:convert';\n\nvoid main() {\n  var student = {\n    'name': 'سارة',\n    'score': 92,\n    'lessons': ['Dart', 'Flutter'],\n  };\n  var text = jsonEncode(student);\n  print(text);\n  var decoded = jsonDecode(text) as Map<String, dynamic>;\n  print('الاسم: ${decoded['name']}');\n  print('الدرجة: ${decoded['score']}');\n}",
          explanation: {
            ar: "(1) استيراد dart:convert لأدوات JSON. (2) فارغ. (3) main. (4) خريطة طالب تبدأ. (5) اسم نصي. (6) درجة عددية. (7) قائمة دروس. (8) إغلاق الخريطة. (9) jsonEncode تحوّلها لنص JSON مضغوط. (10) طباعة النص كما سيُحفظ أو يُرسل. (11) jsonDecode تفكه، ونحوّل بـas لخريطة ديناميكية القيم. (12) قراءة الاسم بالمفتاح. (13) قراءة الدرجة. (14) إغلاق main. القيم المفكوكة dynamic: لا فحص أنواع حتى تتحقق بنفسك، وهذا موضوع القسم التالي.",
            en: "(1) Import dart:convert for JSON tools. (2) Blank. (3) main. (4) Student map begins. (5) Text name. (6) Numeric score. (7) Lessons list. (8) Close the map. (9) jsonEncode converts it to compact JSON text. (10) Print the text as it would be saved or sent. (11) jsonDecode decodes it, cast with as to a dynamic-valued map. (12) Read name by key. (13) Read score. (14) Close main. Decoded values are dynamic: no type checking until you validate yourself — next section's topic.",
          },
          expectedOutput:
            '{"name":"سارة","score":92,"lessons":["Dart","Flutter"]}\nالاسم: سارة\nالدرجة: 92',
        },
      },
      {
        title: {
          ar: "نموذج آمن الأنواع من JSON وإليه (Type-safe model from and to JSON)",
          en: "Type-safe model from and to JSON",
        },
        paragraphs: {
          ar: [
            "صنف طالب بـfromJson يتحقق ويحوّل عند الحدود، وtoJson يعيد الخريطة. قلب البرنامج يرى أنواعًا آمنة فقط.",
          ],
          en: [
            "A student class with fromJson validating and converting at the boundary, and toJson returning the map. The program core sees safe types only.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:convert';\n\nclass Student {\n  final String name;\n  final int score;\n  const Student(this.name, this.score);\n\n  factory Student.fromJson(Map<String, dynamic> json) {\n    return Student(\n      json['name'] is String ? json['name'] as String : 'غير معروف',\n      json['score'] is num ? (json['score'] as num).toInt() : 0,\n    );\n  }\n\n  Map<String, dynamic> toJson() => {'name': name, 'score': score};\n}\n\nvoid main() {\n  var text = '{\"name\":\"عمر\",\"score\":78}';\n  var student = Student.fromJson(jsonDecode(text) as Map<String, dynamic>);\n  print('${student.name}: ${student.score}');\n  print(jsonEncode(student.toJson()));\n  var broken = Student.fromJson({'score': 'عالية'});\n  print('${broken.name}: ${broken.score}');\n}",
          explanation: {
            ar: "(1) استيراد convert. (2) فارغ. (3) صنف Student. (4) حقل name نهائي. (5) حقل score نهائي. (6) منشئ ثابت مختصر. (7) فارغ. (8) منشئ مصنعي fromJson يأخذ خريطة ديناميكية. (9) إرجاع Student محولًا. (10) الاسم: فحص نوع is String مع بديل عند الغياب أو اختلاف النوع. (11) الدرجة: فحص is num ثم تحويل لصحيح أو صفر بديلًا. (12) إغلاق الإرجاع. (13) إغلاق المصنعي. (14) فارغ. (15) toJson تعيد خريطة جاهزة للترميز. (16) إغلاق الصنف. (17) فارغ. (18) main. (19) نص JSON قادم. (20) فك وتحويل لنموذج آمن بضربة واحدة. (21) طباعة بأنواع أكيدة. (22) إعادة ترميز من النموذج. (23) بيانات فاسدة الشكل عمدًا. (24) بدائل آمنة بدل انهيار. (25) إغلاق main.",
            en: "(1) Import convert. (2) Blank. (3) Class Student. (4) Final name field. (5) Final score field. (6) Concise const constructor. (7) Blank. (8) Factory fromJson taking a dynamic map. (9) Return a converted Student. (10) Name: is String type check with fallback on absence or wrong type. (11) Score: is num check then converted to int or zero fallback. (12) Close the return. (13) Close the factory. (14) Blank. (15) toJson returns a map ready to encode. (16) Close the class. (17) Blank. (18) main. (19) Incoming JSON text. (20) Decode and convert to a safe model in one stroke. (21) Print with definite types. (22) Re-encode from the model. (23) Deliberately corrupt-shaped data. (24) Safe fallbacks instead of crashing. (25) Close main.",
          },
          expectedOutput: 'عمر: 78\n{"name":"عمر","score":78}\nغير معروف: 0',
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أين تعالج بيانات خارجية؟ (Decision table: where to handle external data?)",
          en: "Decision table: where to handle external data?",
        },
        headers: {
          ar: ["موقفك", "اختر", "لماذا"],
          en: ["Your situation", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "JSON قادم من شبكة أو ملف",
              "fromJson يتحقق عند الحدود",
              "قلب البرنامج أنواع آمنة فقط",
            ],
            cellsEn: [
              "JSON from network or file",
              "fromJson validating at the boundary",
              "Program core sees safe types only",
            ],
          },
          {
            cellsAr: [
              "حفظ حالة بسيطة محليًا",
              "ملف JSON بـdart:io",
              "بسيط ومقروء وقابل للفحص",
            ],
            cellsEn: [
              "Persisting simple local state",
              "JSON file via dart:io",
              "Simple, readable, inspectable",
            ],
          },
          {
            cellsAr: [
              "بيانات ويب بلا قرص",
              "بدائل تخزين ويب",
              "dart:io لا تعمل على الويب",
            ],
            cellsEn: [
              "Web data with no disk",
              "Web storage alternatives",
              "dart:io does not work on the web",
            ],
          },
          {
            cellsAr: [
              "ملف قد يغيب أو يفسد",
              "فحص exists وبدائل افتراضية",
              "غياب وفساد احتمالان عاديان",
            ],
            cellsEn: [
              "A file that may be absent or corrupt",
              "exists check and defaults",
              "Absence and corruption are ordinary possibilities",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وثوق أعمى بخرائط JSON الخام",
          en: "Blind trust in raw JSON maps",
        },
        body: {
          ar: "decoded['score'] + 1 تنهار إن جاءت الدرجة نصًا أو غابت. حوّل لنموذج آمن عند الحدود مرة واحدة وارتح في كل البرنامج.",
          en: "decoded['score'] + 1 crashes if the score arrives as text or absent. Convert to a safe model at the boundary once and rest everywhere else.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "dart:io على الويب",
          en: "dart:io on the web",
        },
        body: {
          ar: "استيراد dart:io في تطبيق ويب يكسر البناء. اعرف منصتك: ملفات محلية للهاتف وسطح المكتب والخادم، وبدائل تخزين للويب.",
          en: "Importing dart:io in a web app breaks the build. Know your platform: local files for mobile, desktop, and server; storage alternatives for web.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "كتابة ملف بلا انتظار اكتمالها",
          en: "Writing a file without awaiting completion",
        },
        body: {
          ar: "نسيان await قبل writeAsString قد يغلق البرنامج قبل اكتمال الكتابة فيضيع البيانات. انتظر كل عملية ملف تهمك.",
          en: "Forgetting await before writeAsString may close the program before writing completes, losing data. Await every file operation that matters.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حفظ إعدادات واسترجاعها",
          en: "Exercise 1: persist and restore settings",
        },
        prompt: {
          ar: "احفظ إعدادات (وضع ليلي ولغة وحجم خط) في ملف JSON، ثم اقرأها واطبعها، مع بدائل افتراضية إن غاب الملف.",
          en: "Save settings (dark mode, language, font size) to a JSON file, then read and print them, with defaults if the file is absent.",
        },
        requirements: {
          ar: ["كتابة وقراءة بـawait", "فحص exists قبل القراءة"],
          en: ["Write and read with await", "exists check before reading"],
        },
        hint: {
          ar: "jsonEncode للخريطة وjsonDecode للنص المقروء.",
          en: "jsonEncode for the map, jsonDecode for the read text.",
        },
        solution: {
          language: "dart",
          code: "import 'dart:convert';\nimport 'dart:io';\n\nvoid main() async {\n  var file = File('settings.json');\n  var settings = {'dark': true, 'language': 'ar', 'fontSize': 16};\n  await file.writeAsString(jsonEncode(settings));\n  if (await file.exists()) {\n    var loaded = jsonDecode(await file.readAsString()) as Map<String, dynamic>;\n    print('الوضع الليلي: ${loaded['dark']}');\n    print('اللغة: ${loaded['language']}');\n    print('حجم الخط: ${loaded['fontSize']}');\n  } else {\n    print('إعدادات افتراضية');\n  }\n}",
          explanation: {
            ar: "الإعدادات تُكتب JSON وتُقرأ وتُطبع؛ حذف الملف وتشغيل القراءة وحدها يفعّل البدائل بدل الانهيار.",
            en: "Settings are written as JSON, read back, and printed; deleting the file and running only the read activates defaults instead of crashing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نموذج منتج من JSON",
          en: "Exercise 2: a product model from JSON",
        },
        prompt: {
          ar: "ابنِ صنف Product بـfromJson وtoJson آمنين، وحلّل قائمة منتجات JSON واطبع أسماءها وأسعارها ومجموعها.",
          en: "Build a Product class with safe fromJson and toJson, parse a JSON product list, and print names, prices, and their total.",
        },
        requirements: {
          ar: ["fromJson ببدائل آمنة", "مجموع بـfold على النماذج"],
          en: ["fromJson with safe fallbacks", "Total via fold over models"],
        },
        hint: {
          ar: "القائمة المفكوكة List<dynamic> تُحوّل كل عنصر لنموذج.",
          en: "The decoded List<dynamic> converts each element to a model.",
        },
        solution: {
          language: "dart",
          code: "import 'dart:convert';\n\nclass Product {\n  final String name;\n  final double price;\n  const Product(this.name, this.price);\n  factory Product.fromJson(Map<String, dynamic> json) {\n    return Product(\n      json['name'] is String ? json['name'] as String : 'منتج',\n      json['price'] is num ? (json['price'] as num).toDouble() : 0,\n    );\n  }\n  Map<String, dynamic> toJson() => {'name': name, 'price': price};\n}\n\nvoid main() {\n  var text = '[{\"name\":\"قلم\",\"price\":5},{\"name\":\"دفتر\",\"price\":12.5}]';\n  var decoded = jsonDecode(text) as List<dynamic>;\n  var products = decoded\n      .map((e) => Product.fromJson(e as Map<String, dynamic>))\n      .toList();\n  for (var p in products) {\n    print('${p.name}: ${p.price}');\n  }\n  print('المجموع: ${products.fold(0.0, (sum, p) => sum + p.price)}');\n}",
          explanation: {
            ar: "منتجان يُحللان لنماذج آمنة ويُطبعان بمجموع 17.5؛ لا خرائط خام بعد حدود التحليل.",
            en: "Two products parse into safe models and print with total 17.5; no raw maps beyond the parsing boundary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "dart:io ملفات الهاتف وسطح المكتب والخادم، لا الويب؛ وعملياتها تُنتظر وتُعالج أخطاؤها.",
      "jsonEncode وjsonDecode جسر النص والخرائط، والمفكوك ديناميكي يحتاج تحققًا.",
      "fromJson وtoJson عند الحدود يجعلان قلب برنامجك أنواعًا آمنة فقط.",
      "لا تثق ببيانات خارجية ولو كتبتها أنت؛ بدائل وفحوص جزء من التصميم.",
    ],
    takeawaysEn: [
      "dart:io is for mobile, desktop, and server files, not web; its operations are awaited and error-handled.",
      "jsonEncode and jsonDecode bridge text and maps, and decoded data is dynamic needing validation.",
      "fromJson and toJson at the boundary make your program core safe types only.",
      "Never trust external data even if you wrote it; fallbacks and checks are part of the design.",
    ],
    glossary: [
      {
        term: "JSON",
        termAr: "صيغة تبادل بيانات",
        definition: {
          ar: "نص بخرائط وقوائم وقيم أساسية لتبادل البيانات بين الأنظمة.",
          en: "Text with maps, lists, and basic values for exchanging data between systems.",
        },
      },
      {
        term: "Serialization",
        termAr: "تسلسل وتحويل",
        definition: {
          ar: "تحويل كائنات لصيغة قابلة للحفظ أو الإرسال كـJSON والعكس.",
          en: "Converting objects to a storable or sendable form like JSON and back.",
        },
      },
      {
        term: "dart:io",
        termAr: "مكتبة إدخال وإخراج",
        definition: {
          ar: "ملفات ومجلدات وشبكة على الهاتف وسطح المكتب والخادم لا الويب.",
          en: "Files, directories, and network on mobile, desktop, and server, not web.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import 'dart:convert';\n\nvoid main() {\n  var lesson = {'title': 'Dart', 'done': true};\n  var text = jsonEncode(lesson);\n  print(text);\n  var back = jsonDecode(text) as Map<String, dynamic>;\n  print(back['title']);\n}",
    quiz: [
      {
        questionAr: "لماذا المفكوك من jsonDecode خطر بلا تحقق؟",
        questionEn: "Why is jsonDecode output dangerous without validation?",
        optionsAr: [
          "لأنه بطيء دائمًا",
          "لأنه نص لا خريطة",
          "لأنه يحتاج إنترنت",
          "لأنه dynamic بلا فحص أنواع؛ اختلاف الشكل ينفجر بعيدًا عن مصدره",
        ],
        optionsEn: [
          "Because it is always slow",
          "Because it is text not a map",
          "Because it needs internet",
          "Because it is dynamic with no type checking; shape differences explode far from their source",
        ],
        answer: 3,
        explanationAr: "التحقق عند الحدود بنموذج آمن يحصر الخطر في موضع واحد.",
        explanationEn:
          "Validating at the boundary with a safe model confines danger to one place.",
      },
      {
        questionAr: "أين تعمل dart:io وأين لا؟",
        questionEn: "Where does dart:io work and where not?",
        optionsAr: [
          "هاتف وسطح مكتب وخادم، لا ويب",
          "ويب فقط",
          "كل مكان بلا استثناء",
          "قواعد بيانات فقط",
        ],
        optionsEn: [
          "Mobile, desktop, and server, not web",
          "Web only",
          "Everywhere without exception",
          "Databases only",
        ],
        answer: 0,
        explanationAr: "معرفة حدود المنصة قبل اختيار أداة التخزين واجبة.",
        explanationEn:
          "Knowing platform limits before choosing a storage tool is mandatory.",
      },
      {
        questionAr: "وظيفة fromJson المهنية؟",
        questionEn: "The professional job of fromJson?",
        optionsAr: [
          "طباعة JSON فقط",
          "تحقق وتحويل خريطة خام لنموذج آمن الأنواع عند حدود النظام",
          "حذف البيانات الفاسدة بصمت دائمًا",
          "تشفير البيانات",
        ],
        optionsEn: [
          "Only printing JSON",
          "Validating and converting a raw map to a type-safe model at the system boundary",
          "Always silently deleting corrupt data",
          "Encrypting data",
        ],
        answer: 1,
        explanationAr: "حدود آمنة تعني قلبًا آمنًا في كل البرنامج.",
        explanationEn:
          "Safe boundaries mean a safe core throughout the program.",
      },
      {
        questionAr: "ملف إعدادات غائب عند بدء التطبيق، التصميم الصحيح؟",
        questionEn: "Settings file absent at app startup — correct design?",
        optionsAr: [
          "انهيار فوري",
          "إغلاق التطبيق",
          "بدائل افتراضية معقولة دون انهيار",
          "تجاهل الإعدادات للأبد",
        ],
        optionsEn: [
          "Instant crash",
          "Close the app",
          "Reasonable defaults without crashing",
          "Ignore settings forever",
        ],
        answer: 2,
        explanationAr: "غياب أول تشغيل احتمال عادي يعالج ببدائل لا باستثناء.",
        explanationEn:
          "First-run absence is an ordinary possibility handled with defaults, not exceptions.",
      },
    ],
  },
  {
    slug: "dart-pub-packages",
    titleAr:
      "حزم pub وإدارة التبعيات: منظومة Dart (Pub Packages and Dependencies)",
    titleEn: "Pub packages and dependencies: the Dart ecosystem",
    summaryAr:
      "pubspec.yaml وتبعياته وإصداراته الدلالية، وpub.dev وتقييم الحزم، وإضافة حزمة واستعمالها، وقفل الإصدارات pubspec.lock.",
    summaryEn:
      "pubspec.yaml with its dependencies and semantic versions, pub.dev and evaluating packages, adding and using a package, and version locking with pubspec.lock.",
    duration: "90 دقيقة",
    source: "https://dart.dev/tools/pub/packages",
    prerequisitesAr: ["مشروع Dart محلي من الدرس الأول والأصناف والدوال."],
    prerequisitesEn: [
      "A local Dart project from lesson one, classes, and functions.",
    ],
    objectivesAr: [
      "قراءة pubspec.yaml: الاسم والبيئة والتبعيات وتبعيات التطوير.",
      "فهم الإصدارات الدلالية وقيود ^ ومتى تتسع أو تضيق.",
      "تقييم حزمة على pub.dev قبل اعتمادها: صيانة وشعبية وترخيص.",
      "إضافة حزمة بـdart pub add واستعمالها واستيرادها بثقة.",
      "شرح دور pubspec.lock في قابلية إعادة البناء المتطابقة.",
    ],
    objectivesEn: [
      "Read pubspec.yaml: name, environment, dependencies, and dev dependencies.",
      "Understand semantic versions and ^ constraints, when they widen or narrow.",
      "Evaluate a package on pub.dev before adopting it: maintenance, popularity, license.",
      "Add a package with dart pub add, import it, and use it confidently.",
      "Explain pubspec.lock's role in reproducible identical builds.",
    ],
    explanationAr: [
      "لا برنامج حقيقي يعيد اختراع كل شيء: HTTP وتشفير واختبار وتنسيق تواريخ مكتبات جاهزة مختبرة. منظومة Dart اسمها pub، ومستودعها pub.dev، ووصف مشروعك pubspec.yaml يعلن اسم الحزمة وبيئة SDK والتبعيات (dependencies للإنتاج) وتبعيات التطوير (dev_dependencies للاختبار والأدوات لا تُشحن مع التطبيق). أمر dart pub get يجلبها، وdart pub add يضيف ويجلب بضربة واحدة.",
      "الإصدارات دلالية SemVer: رئيسي.ثانوي.تصحيح، حيث الرئيسي يكسر التوافق والثانوي يضيف بتوافق والتصحيح إصلاحات. قيد ^1.2.3 يعني من 1.2.3 إلى ما قبل 2.0.0: تحديثات آمنة تلقائيًا دون كسر. وpubspec.lock يسجل الإصدارات الدقيقة المحلولة فعلًا، فيبني فريقك وCI الشيء نفسه حرفيًا؛ يُحفظ في Git للتطبيقات، ويُترك أوسع للمكتبات المنشورة.",
      "اعتماد حزمة قرار هندسي لا نقرة: افحص على pub.dev حداثة النشر ونشاط الصيانة وعدد الإعجاب والنقاط والترخيص وتوافق المنصات وعدد التبعيات الفرعية. حزمة مهجورة منذ سنوات أو بلا ترخيص واضح دين مستقبلي. وكل تبعية سطح هجوم وصيانة؛ أضف ما تحتاجه فعلًا، وفضّل مكتبة Dart القياسية حين تكفي.",
    ],
    explanationEn: [
      "No real program reinvents everything: HTTP, cryptography, testing, and date formatting are ready tested libraries. Dart's ecosystem is pub, its repository pub.dev, and your project description pubspec.yaml declares the package name, SDK environment, dependencies (for production), and dev_dependencies (for testing and tools, not shipped with the app). dart pub get fetches them; dart pub add adds and fetches in one stroke.",
      "Versions are semantic SemVer: major.minor.patch, where major breaks compatibility, minor adds compatibly, and patch fixes. The constraint ^1.2.3 means from 1.2.3 up to before 2.0.0: safe updates automatically without breakage. And pubspec.lock records the exact resolved versions, so your team and CI build literally the same thing; it is committed to Git for applications, left looser for published libraries.",
      "Adopting a package is an engineering decision, not a click: check on pub.dev the recency of publishing, maintenance activity, likes and points, license, platform compatibility, and transitive dependency count. A package abandoned for years or with no clear license is future debt. Every dependency is attack and maintenance surface; add what you truly need, and prefer the Dart standard library when it suffices.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ملف pubspec.yaml لمشروع صغير يقرأ كوصفة: اسم وبيئة وتبعية واحدة. قارنه بملف مشروعك المحلي.",
          ],
          en: [
            "A small project's pubspec.yaml reading like a recipe: name, environment, and one dependency. Compare it with your local project's file.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "name: dart_journey\ndescription: رحلة تعلم Dart\nversion: 1.0.0\n\nenvironment:\n  sdk: ^3.0.0\n\ndependencies:\n  http: ^1.2.0\n\ndev_dependencies:\n  test: ^1.24.0\n  lints: ^3.0.0",
          explanation: {
            ar: "(1) name اسم الحزمة بحروف صغيرة وشرطات سفلية. (2) description وصف قصير. (3) version إصدار مشروعك الدلالي. (4) فارغ. (5) environment قسم البيئة. (6) sdk قيد إصدار Dart المطلوب بقاعدة ^. (7) فارغ. (8) dependencies تبعيات الإنتاج. (9) http حزمة طلبات شبكة بقيد ^1.2.0. (10) فارغ. (11) dev_dependencies أدوات تطوير لا تُشحن. (12) test حزمة الاختبار للدرس التالي. (13) lints قواعد تحليل لدرس الأدوات. YAML حساس للمسافات البادئة؛ خطأ مسافة يكسر التحليل.",
            en: "(1) name is the package name in lowercase with underscores. (2) description is a short summary. (3) version is your project's semantic version. (4) Blank. (5) environment section. (6) sdk constraint for required Dart with the ^ rule. (7) Blank. (8) dependencies for production. (9) http network package with ^1.2.0 constraint. (10) Blank. (11) dev_dependencies are development tools not shipped. (12) test package for next lesson. (13) lints analysis rules for the tools lesson. YAML is indentation-sensitive; a spacing error breaks parsing.",
          },
          expectedOutput:
            "name: dart_journey\ndescription: رحلة تعلم Dart\nversion: 1.0.0\n\nenvironment:\n  sdk: ^3.0.0\n\ndependencies:\n  http: ^1.2.0\n\ndev_dependencies:\n  test: ^1.24.0\n  lints: ^3.0.0",
        },
      },
      {
        title: {
          ar: "إضافة حزمة واستعمالها (Adding and using a package)",
          en: "Adding and using a package",
        },
        paragraphs: {
          ar: [
            "أمر واحد يضيف http ويجلبها، ثم استيراد واستعمال فعلي لطلب شبكة بسيط بمعالجة أخطاء.",
          ],
          en: [
            "One command adds and fetches http, then a real import and use for a simple network request with error handling.",
          ],
        },
        code: {
          language: "bash",
          snippet: "dart pub add http\ndart pub get",
          explanation: {
            ar: "(1) dart pub add http تضيف الحزمة إلى pubspec.yaml بأحدث قيد متوافق وتجلبها. (2) dart pub get تجلب كل التبعيات المعلنة بعد أي تعديل يدوي للملف. المخرجات تقريبية والإصدار الدقيق بحسب وقت التنفيذ. بعدها تستورد الحزمة في شيفرتك بـimport 'package:http/http.dart' as http؛ بادئة package: تعني حزمة خارجية لا ملفًا محليًا.",
            en: "(1) dart pub add http adds the package to pubspec.yaml with the latest compatible constraint and fetches it. (2) dart pub get fetches all declared dependencies after any manual file edit. Output is approximate and the exact version depends on when you run it. Then you import the package in code with import 'package:http/http.dart' as http; the package: prefix means an external package, not a local file.",
          },
          expectedOutput:
            "Resolving dependencies...\n+ http 1.2.x\nChanged 1 dependency!",
        },
      },
      {
        title: {
          ar: "استعمال http بأمان (Using http safely)",
          en: "Using http safely",
        },
        paragraphs: {
          ar: [
            "طلب GET حقيقي بمهلة وفحص حالة ومعالجة أخطاء، وهو نمط كل جلب بيانات قادم في Flutter.",
          ],
          en: [
            "A real GET request with timeout, status checking, and error handling — the pattern of all coming data fetching in Flutter.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nvoid main() async {\n  try {\n    var response = await http\n        .get(Uri.parse('https://jsonplaceholder.typicode.com/todos/1'))\n        .timeout(Duration(seconds: 5));\n    if (response.statusCode == 200) {\n      var data = jsonDecode(response.body) as Map<String, dynamic>;\n      print('العنوان: ${data['title']}');\n    } else {\n      print('حالة غير متوقعة: ${response.statusCode}');\n    }\n  } catch (e) {\n    print('فشل الطلب: $e');\n  }\n}",
          explanation: {
            ar: "(1) استيراد convert لفك JSON. (2) استيراد حزمة http باسم مستعار http لتجنب تضارب الأسماء. (3) فارغ. (4) main غير متزامنة. (5) try لمعالجة فشل الشبكة. (6) بدء طلب GET وانتظاره. (7) Uri.parse يحول النص لعنوان مهيكل. (8) مهلة خمس ثوانٍ قصوى. (9) فحص حالة 200 نجاحًا قبل الوثوق بالجسم. (10) فك JSON لخريطة ديناميكية. (11) طباعة العنوان؛ النص الفعلي من خدمة تجريبية عامة وقد يختلف إن تغيرت. (12) وإلا حالة غير متوقعة. (13) طباعة رمز الحالة للتشخيص. (14) إغلاق الشرط. (15) catch لفشل شبكة أو مهلة. (16) رسالة فشل واضحة. (17) إغلاق. (18) إغلاق main. بلا إنترنت سترى مسار catch، وهو درس بحد ذاته.",
            en: "(1) Import convert to decode JSON. (2) Import the http package aliased as http to avoid name collisions. (3) Blank. (4) Async main. (5) try for network failure handling. (6) Start a GET request and await it. (7) Uri.parse converts text to a structured URI. (8) Five-second maximum timeout. (9) Check status 200 success before trusting the body. (10) Decode JSON to a dynamic map. (11) Print the title; actual text is from a public test service and may differ if it changes. (12) Else unexpected status. (13) Print the status code for diagnosis. (14) Close the condition. (15) catch for network or timeout failure. (16) Clear failure message. (17) Close. (18) Close main. Without internet you will see the catch path, itself a lesson.",
          },
          expectedOutput: "العنوان: delectus aut autem",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: تقييم حزمة قبل اعتمادها (Decision table: evaluating a package before adopting)",
          en: "Decision table: evaluating a package before adopting",
        },
        headers: {
          ar: ["معيار الفحص", "علامة صحة", "علامة خطر"],
          en: ["Check criterion", "Healthy sign", "Danger sign"],
        },
        rows: [
          {
            cellsAr: [
              "حداثة النشر والصيانة",
              "نشر حديث ورد على القضايا",
              "مهجورة منذ سنوات",
            ],
            cellsEn: [
              "Publishing recency and maintenance",
              "Recent releases, issues answered",
              "Abandoned for years",
            ],
          },
          {
            cellsAr: [
              "الشعبية والنقاط",
              "إعجاب ونقاط عالية على pub.dev",
              "مجهولة بلا مستخدمين",
            ],
            cellsEn: [
              "Popularity and points",
              "High likes and points on pub.dev",
              "Unknown with no users",
            ],
          },
          {
            cellsAr: ["الترخيص", "واضح كـMIT أو BSD", "غائب أو غامض"],
            cellsEn: ["License", "Clear like MIT or BSD", "Absent or vague"],
          },
          {
            cellsAr: [
              "توافق المنصات",
              "يدعم منصاتك المستهدفة",
              "منصة واحدة لا تحتاجها",
            ],
            cellsEn: [
              "Platform compatibility",
              "Supports your target platforms",
              "One platform you do not need",
            ],
          },
          {
            cellsAr: ["التبعيات الفرعية", "قليلة ومعروفة", "سلسلة طويلة غامضة"],
            cellsEn: [
              "Transitive dependencies",
              "Few and known",
              "A long opaque chain",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتماد حزمة مهجورة أو بلا ترخيص",
          en: "Adopting an abandoned or unlicensed package",
        },
        body: {
          ar: "حزمة ميتة اليوم كسر توافق غدًا ومسؤولية قانونية غامضة. افحص pub.dev بمعايير الجدول قبل أي dart pub add.",
          en: "A dead package today is a compatibility break tomorrow and vague legal liability. Check pub.dev by the table's criteria before any dart pub add.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قيد إصدار مفتوح بلا حد",
          en: "An unbounded version constraint",
        },
        body: {
          ar: "قيد any أو واسع جدًا قد يجلب كسرًا رئيسيًا صامتًا في بناء قادم. قيد ^ الدلالي توازن أمان وتحديث.",
          en: "An any or overly wide constraint may silently pull a major break into a future build. The ^ semantic constraint balances safety and updates.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "حذف pubspec.lock من تطبيق",
          en: "Deleting pubspec.lock from an application",
        },
        body: {
          ar: "القفل يضمن بناء فريقك وCI للإصدارات نفسها حرفيًا. احفظه في Git للتطبيقات؛ اتساعه للمكتبات المنشورة قرار آخر واعٍ.",
          en: "The lock guarantees your team and CI build literally the same versions. Commit it to Git for applications; looseness for published libraries is a separate conscious decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إضافة حزمة وتقييمها",
          en: "Exercise 1: add and evaluate a package",
        },
        prompt: {
          ar: "في مشروعك المحلي، قيّم حزمة http على pub.dev بمعايير الدرس كتابةً، ثم أضفها بـdart pub add واطبع إصدارها من pubspec.yaml.",
          en: "In your local project, evaluate the http package on pub.dev by the lesson's criteria in writing, then add it with dart pub add and print its version from pubspec.yaml.",
        },
        requirements: {
          ar: ["تقييم مكتوب بخمسة معايير", "حزمة مضافة ومجلوبة بنجاح"],
          en: [
            "Written evaluation by five criteria",
            "Package added and fetched successfully",
          ],
        },
        hint: {
          ar: "صفحة الحزمة على pub.dev تعرض النقاط والإعجاب والترخيص والمنصات.",
          en: "The package page on pub.dev shows points, likes, license, and platforms.",
        },
        solution: {
          language: "bash",
          code: "dart pub add http\ncat pubspec.yaml",
          explanation: {
            ar: "الأمر الأول يضيف http بقيد ^ متوافق ويجلبها، والثاني يعرض الملف لتتحقق من القيد بنفسك. التقييم المكتوب قبل الإضافة هو جوهر التمرين.",
            en: "The first command adds http with a compatible ^ constraint and fetches it; the second shows the file to verify the constraint yourself. The written evaluation before adding is the exercise's core.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جلب قائمة بمهلة وحالة",
          en: "Exercise 2: fetch a list with timeout and status",
        },
        prompt: {
          ar: "اجلب قائمة مهام من خدمة تجريبية عامة بمهلة وفحص حالة، واطبع عددها وعنوان أولها، مع معالجة فشل كاملة.",
          en: "Fetch a todo list from a public test service with timeout and status check, printing its count and first title, with complete failure handling.",
        },
        requirements: {
          ar: ["مهلة وفحص حالة 200", "معالجة catch واضحة"],
          en: ["Timeout and 200 status check", "Clear catch handling"],
        },
        hint: {
          ar: "الجسم المفكوك قائمة ديناميكية؛ أول عنصر خريطة.",
          en: "The decoded body is a dynamic list; its first element is a map.",
        },
        solution: {
          language: "dart",
          code: "import 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nvoid main() async {\n  try {\n    var response = await http\n        .get(Uri.parse('https://jsonplaceholder.typicode.com/todos'))\n        .timeout(Duration(seconds: 5));\n    if (response.statusCode != 200) {\n      print('حالة: ${response.statusCode}');\n      return;\n    }\n    var data = jsonDecode(response.body) as List<dynamic>;\n    print('عدد المهام: ${data.length}');\n    var first = data.first as Map<String, dynamic>;\n    print('أول مهمة: ${first['title']}');\n  } catch (e) {\n    print('فشل الجلب: $e');\n  }\n}",
          explanation: {
            ar: "عدد المهام من الخدمة التجريبية 200 عادة وأول عنوان يطبع؛ بلا إنترنت يطبع مسار الفشل بوضوح بدل الانهيار.",
            en: "The test service usually returns 200 todos and the first title prints; without internet the failure path prints clearly instead of crashing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "pubspec.yaml وصفة مشروعك: تبعيات إنتاج وتطوير منفصلة بوضوح.",
      "قيد ^ الدلالي تحديث آمن دون كسر رئيسي، وpubspec.lock بناء متطابق.",
      "اعتماد حزمة قرار هندسي: صيانة وشعبية وترخيص ومنصات وتبعيات فرعية.",
      "كل تبعية سطح صيانة وهجوم؛ القياسية أولًا حين تكفي.",
    ],
    takeawaysEn: [
      "pubspec.yaml is your project's recipe: production and dev dependencies clearly separated.",
      "The ^ semantic constraint is safe updating without major breakage; pubspec.lock is identical builds.",
      "Adopting a package is an engineering decision: maintenance, popularity, license, platforms, transitive deps.",
      "Every dependency is maintenance and attack surface; standard library first when it suffices.",
    ],
    glossary: [
      {
        term: "pubspec.yaml",
        termAr: "وصف الحزمة",
        definition: {
          ar: "ملف يعلن اسم المشروع وبيئته وتبعياته وإصداراتها.",
          en: "The file declaring project name, environment, dependencies, and their versions.",
        },
      },
      {
        term: "Semantic versioning",
        termAr: "الإصدارات الدلالية",
        definition: {
          ar: "رئيسي.ثانوي.تصحيح: كسر وتوافق وإصلاح على الترتيب.",
          en: "Major.minor.patch: breaking, compatible addition, and fixes respectively.",
        },
      },
      {
        term: "dev_dependencies",
        termAr: "تبعيات التطوير",
        definition: {
          ar: "حزم اختبار وأدوات لا تُشحن مع التطبيق النهائي.",
          en: "Testing and tool packages not shipped with the final app.",
        },
      },
      {
        term: "pubspec.lock",
        termAr: "قفل الإصدارات",
        definition: {
          ar: "سجل الإصدارات الدقيقة المحلولة لبناء متطابق قابل لإعادة الإنتاج.",
          en: "Record of exact resolved versions for identical reproducible builds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "name: dart_journey\nversion: 1.0.0\n\nenvironment:\n  sdk: ^3.0.0\n\ndependencies:\n  http: ^1.2.0",
    quiz: [
      {
        questionAr: "ماذا يعني قيد ^1.2.3؟",
        questionEn: "What does the constraint ^1.2.3 mean?",
        optionsAr: [
          "من 1.2.3 إلى ما قبل 2.0.0: تحديث آمن دون كسر رئيسي",
          "1.2.3 حرفيًا فقط",
          "أي إصدار مهما كان",
          "أقل من 1.2.3",
        ],
        optionsEn: [
          "From 1.2.3 up to before 2.0.0: safe updates without major breakage",
          "Exactly 1.2.3 only",
          "Any version whatsoever",
          "Below 1.2.3",
        ],
        answer: 0,
        explanationAr: "قيد ^ توازن تحديث وأمان دلالي.",
        explanationEn:
          "The ^ constraint balances semantic updating and safety.",
      },
      {
        questionAr: "أين تضع حزمة اختبار؟",
        questionEn: "Where do you put a testing package?",
        optionsAr: [
          "dependencies دائمًا",
          "dev_dependencies لأنها لا تُشحن مع التطبيق",
          "خارج pubspec.yaml",
          "في ملف الشيفرة فقط",
        ],
        optionsEn: [
          "Always dependencies",
          "dev_dependencies because it is not shipped with the app",
          "Outside pubspec.yaml",
          "Only in code files",
        ],
        answer: 1,
        explanationAr: "أدوات التطوير منفصلة عن تبعيات الإنتاج قصدًا.",
        explanationEn:
          "Development tools are deliberately separate from production dependencies.",
      },
      {
        questionAr: "وظيفة pubspec.lock في تطبيق؟",
        questionEn: "pubspec.lock's job in an application?",
        optionsAr: [
          "حذف التبعيات",
          "تشفير الشيفرة",
          "تسجيل إصدارات دقيقة لبناء متطابق عند الفريق وCI",
          "تسريع الشبكة",
        ],
        optionsEn: [
          "Deleting dependencies",
          "Encrypting code",
          "Recording exact versions for identical builds across team and CI",
          "Speeding the network",
        ],
        answer: 2,
        explanationAr: "قابلية إعادة إنتاج البناء حرفيًا هي الغاية.",
        explanationEn: "Literal build reproducibility is the purpose.",
      },
      {
        questionAr: "علامة خطر عند تقييم حزمة؟",
        questionEn: "A danger sign when evaluating a package?",
        optionsAr: [
          "نشر حديث وصيانة نشطة",
          "نقاط عالية على pub.dev",
          "ترخيص MIT واضح",
          "مهجورة منذ سنوات أو بلا ترخيص واضح",
        ],
        optionsEn: [
          "Recent publishing and active maintenance",
          "High points on pub.dev",
          "Clear MIT license",
          "Abandoned for years or no clear license",
        ],
        answer: 3,
        explanationAr: "الهجر والغموض القانوني دينا مستقبل مؤكدان.",
        explanationEn:
          "Abandonment and legal vagueness are certain future debts.",
      },
    ],
  },
  {
    slug: "dart-testing",
    titleAr:
      "الاختبار: حزمة test وثقة قابلة للقياس (Testing with package:test)",
    titleEn: "Testing: package:test and measurable confidence",
    summaryAr:
      "اختبارات وحدوية بـtest وexpect وgroup وsetUp، واختبار شيفرة غير متزامنة واستثناءات، وعقلية اختبار ما يهم لا تغطية شكلية.",
    summaryEn:
      "Unit tests with test, expect, group, and setUp; testing async code and exceptions; and a mindset of testing what matters, not cosmetic coverage.",
    duration: "95 دقيقة",
    source: "https://dart.dev/tools/testing",
    prerequisitesAr: ["الدوال والأصناف والتزامن وحزم pub من الدروس السابقة."],
    prerequisitesEn: [
      "Functions, classes, async, and pub packages from previous lessons.",
    ],
    objectivesAr: [
      "كتابة اختبارات وحدوية بـtest وexpect ومطابقات متنوعة.",
      "تنظيم اختبارات بـgroup وإعداد مشترك بـsetUp وtearDown.",
      "اختبار دوال غير متزامنة واستثناءات مرمية بثقة.",
      "تشغيل الاختبارات بـdart test وقراءة فشلها وتشخيصه.",
      "اختيار ما يُختبر: منطق عمل وحالات حدية لا تفاصيل تافهة.",
    ],
    objectivesEn: [
      "Write unit tests with test, expect, and varied matchers.",
      "Organize tests with group and shared setup via setUp and tearDown.",
      "Test async functions and thrown exceptions confidently.",
      "Run tests with dart test, read failures, and diagnose them.",
      "Choose what to test: business logic and edge cases, not trivial details.",
    ],
    explanationAr: [
      "الاختبار الآلي شيفرة تتحقق من شيفرتك: تستدعي دالة بمدخلات معلومة وتؤكد المخرجات المتوقعة، فتكتشف كسرًا عند تعديل لاحق قبل مستخدميك. حزمة test الرسمية في dev_dependencies، وملفاتها في مجلد test بلاحقة _test.dart، وتشغيلها dart test. كل اختبار اسم يصف سلوكًا: «يرفض سحبًا فوق الرصيد» لا «اختبار 3»؛ الفشل حينها يقرأ كجملة تخبرك ما انكسر.",
      "expect(actual, matcher) قلب التأكيد، والمطابقات غنية: equals وisNull وisTrue وthrowsA وcontains وcloseTo للعشريات. group تجمع اختبارات موضوع واحد، وsetUp تجهز حالة مشتركة قبل كل اختبار وtearDown تنظف بعده، فيبقى كل اختبار مستقلًا لا يلوث غيره. اختبار غير المتزامن طبيعي: جسم الاختبار async وawait للنتيجة، والاستثناء المتوقع بمطابقة throwsA أو expectLater.",
      "عقلية الاختبار أهم من أداته: اختبر منطق العمل والحالات الحدية والأخطاء المتوقعة، لا أن 1+1 يساوي 2 ولا تفاصيل تنفيذ داخلية تتغير. تغطية شكلية عالية باختبارات تافهة ثقة زائفة؛ اختبارات قليلة على مسارات حرجة ثقة حقيقية. وكل عطل يُصلح يستحق اختبارًا يمنع عودته، فتتحول ذاكرة أعطالك لحارس دائم.",
    ],
    explanationEn: [
      "Automated testing is code verifying your code: calling a function with known inputs and asserting expected outputs, discovering breakage on later changes before your users do. The official test package lives in dev_dependencies, its files in the test folder with _test.dart suffix, run with dart test. Every test name describes behavior: 'rejects overdraft withdrawal', not 'test 3'; failure then reads as a sentence telling you what broke.",
      "expect(actual, matcher) is the assertion heart, and matchers are rich: equals, isNull, isTrue, throwsA, contains, closeTo for decimals. group collects one topic's tests, setUp prepares shared state before each test and tearDown cleans after, keeping each test independent and non-polluting. Async testing is natural: the test body is async with await for the result, and expected exceptions use throwsA or expectLater matchers.",
      "Testing mindset matters more than its tool: test business logic, edge cases, and expected errors, not that 1+1 equals 2 or internal implementation details that change. High cosmetic coverage with trivial tests is false confidence; few tests on critical paths is real confidence. And every fixed bug deserves a test preventing its return, turning your bug memory into a permanent guard.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أول اختبار لدالة خصم: حالة عادية وحالة حدية. ضعه في test/discount_test.dart وشغّل dart test.",
          ],
          en: [
            "A first test for a discount function: a normal case and an edge case. Put it in test/discount_test.dart and run dart test.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'package:test/test.dart';\n\ndouble applyDiscount(double price, double rate) {\n  return price * (1 - rate);\n}\n\nvoid main() {\n  test('خصم 20% من 100 يعطي 80', () {\n    expect(applyDiscount(100, 0.2), 80);\n  });\n\n  test('خصم صفر يبقي السعر كما هو', () {\n    expect(applyDiscount(100, 0), 100);\n  });\n}",
          explanation: {
            ar: "(1) استيراد حزمة test. (2) فارغ. (3) دالة الخصم المراد اختبارها؛ في مشروع حقيقي تعيش في lib وتُستورد. (4) حساب السعر بعد الخصم. (5) إغلاق الدالة. (6) فارغ. (7) main نقطة تشغيل الاختبارات. (8) اختبار باسم سلوكي واضح ودالة جسم. (9) expect تؤكد أن الفعلي يساوي 80. (10) إغلاق الاختبار. (11) فارغ. (12) اختبار حالة حدية: خصم صفر. (13) تأكيد بقاء السعر. (14) إغلاق. (15) إغلاق main. المخرجات تقريبية بصيغة عدّاد النجاح؛ كسر الدالة عمدًا وسترى فشلًا يسمي الاختبار والمتوقع والفعلي.",
            en: "(1) Import the test package. (2) Blank. (3) The discount function under test; in a real project it lives in lib and is imported. (4) Compute price after discount. (5) Close the function. (6) Blank. (7) main is the test runner entry. (8) A test with a clear behavioral name and body function. (9) expect asserts actual equals 80. (10) Close the test. (11) Blank. (12) Edge-case test: zero discount. (13) Assert price unchanged. (14) Close. (15) Close main. Output is approximate in success-counter form; break the function deliberately and see a failure naming the test, expected, and actual.",
          },
          expectedOutput: "00:00 +2: All tests passed!",
        },
      },
      {
        title: {
          ar: "مجموعات وإعداد ومطابقات (Groups, setup, and matchers)",
          en: "Groups, setup, and matchers",
        },
        paragraphs: {
          ar: [
            "اختبارات حساب بنكي منظمة بمجموعة وإعداد مشترك قبل كل اختبار، ومطابقات متنوعة.",
          ],
          en: [
            "Bank account tests organized in a group with shared setup before each test, and varied matchers.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'package:test/test.dart';\n\nclass Account {\n  double balance = 0;\n  void deposit(double amount) => balance += amount;\n  void withdraw(double amount) {\n    if (amount > balance) throw StateError('رصيد غير كافٍ');\n    balance -= amount;\n  }\n}\n\nvoid main() {\n  group('Account', () {\n    late Account account;\n    setUp(() {\n      account = Account()..deposit(100);\n    });\n\n    test('الإيداع يزيد الرصيد', () {\n      account.deposit(50);\n      expect(account.balance, 150);\n    });\n\n    test('السحب فوق الرصيد يرمي', () {\n      expect(() => account.withdraw(200), throwsStateError);\n    });\n  });\n}",
          explanation: {
            ar: "(1) استيراد test. (2) فارغ. (3) صنف حساب مبسط. (4) رصيد يبدأ صفرًا. (5) إيداع سهمي. (6) سحب يبدأ. (7) رمي StateError عند تجاوز الرصيد. (8) خصم المبلغ عند النجاح. (9) إغلاق السحب. (10) إغلاق الصنف. (11) فارغ. (12) main. (13) مجموعة Account تنظم اختباراتها. (14) حساب late يُهيأ في الإعداد. (15) setUp قبل كل اختبار. (16) حساب جديد برصيد 100 بتتالي. (17) إغلاق الإعداد. (18) فارغ. (19) اختبار إيداع. (20) إيداع 50. (21) تأكيد 150. (22) إغلاق. (23) فارغ. (24) اختبار رمي. (25) expect بدالة ومطابقة throwsStateError تؤكد الرمي. (26) إغلاق. (27) إغلاق المجموعة. (28) إغلاق main. كل اختبار يبدأ بحساب نظيف مستقل.",
            en: "(1) Import test. (2) Blank. (3) Simplified account class. (4) Balance starts zero. (5) Arrow deposit. (6) Withdraw begins. (7) Throw StateError on overdraft. (8) Deduct on success. (9) Close withdraw. (10) Close the class. (11) Blank. (12) main. (13) Account group organizing its tests. (14) Late account initialized in setup. (15) setUp before each test. (16) Fresh account with 100 via cascade. (17) Close setup. (18) Blank. (19) Deposit test. (20) Deposit 50. (21) Assert 150. (22) Close. (23) Blank. (24) Throwing test. (25) expect with a function and throwsStateError matcher asserting the throw. (26) Close. (27) Close the group. (28) Close main. Each test starts with a clean independent account.",
          },
          expectedOutput: "00:00 +2: All tests passed!",
        },
      },
      {
        title: {
          ar: "اختبار غير متزامن (Testing async code)",
          en: "Testing async code",
        },
        paragraphs: {
          ar: [
            "دالة جلب محاكاة تُختبر بـawait داخل جسم اختبار async، وخطؤها بمطابقة مستقبلية.",
          ],
          en: [
            "A simulated fetch function tested with await inside an async test body, and its error with a future matcher.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'package:test/test.dart';\n\nFuture<String> fetchName(bool fail) async {\n  await Future.delayed(Duration(milliseconds: 10));\n  if (fail) throw Exception('فشل الجلب');\n  return 'سارة';\n}\n\nvoid main() {\n  test('الجلب الناجح يُرجع الاسم', () async {\n    var name = await fetchName(false);\n    expect(name, 'سارة');\n  });\n\n  test('الجلب الفاشل يرمي', () async {\n    await expectLater(fetchName(true), throwsException);\n  });\n}",
          explanation: {
            ar: "(1) استيراد test. (2) فارغ. (3) دالة جلب غير متزامنة بعلم فشل. (4) تأخير محاكاة قصير. (5) رمي عند الفشل. (6) إرجاع الاسم عند النجاح. (7) إغلاق. (8) فارغ. (9) main. (10) اختبار جسمه async. (11) await لنتيجة الجلب. (12) تأكيد الاسم. (13) إغلاق. (14) فارغ. (15) اختبار فشل async. (16) expectLater تنتظر وعدًا وتؤكد رميه بمطابقة throwsException. (17) إغلاق. (18) إغلاق main. بلا await في اختبار async قد ينتهي الاختبار قبل وصول النتيجة فيمر كذبًا.",
            en: "(1) Import test. (2) Blank. (3) Async fetch function with fail flag. (4) Short simulated delay. (5) Throw on failure. (6) Return name on success. (7) Close. (8) Blank. (9) main. (10) Test with async body. (11) await the fetch result. (12) Assert the name. (13) Close. (14) Blank. (15) Async failure test. (16) expectLater awaits a promise and asserts it throws with throwsException. (17) Close. (18) Close main. Without await in an async test, the test may end before the result arrives and pass falsely.",
          },
          expectedOutput: "00:00 +2: All tests passed!",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: ما الذي يستحق اختبارًا؟ (Decision table: what deserves a test?)",
          en: "Decision table: what deserves a test?",
        },
        headers: {
          ar: ["شيفرة", "اختبر؟", "لماذا"],
          en: ["Code", "Test?", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "منطق عمل وحسابات وقرارات",
              "نعم أولًا",
              "قلب قيمة برنامجك وخطره",
            ],
            cellsEn: [
              "Business logic, calculations, decisions",
              "Yes, first",
              "The heart of your program's value and risk",
            ],
          },
          {
            cellsAr: [
              "حالات حدية وأخطاء متوقعة",
              "نعم",
              "حيث تسكن الأعطال فعلًا",
            ],
            cellsEn: [
              "Edge cases and expected errors",
              "Yes",
              "Where bugs actually live",
            ],
          },
          {
            cellsAr: ["عطل أُصلح سابقًا", "نعم دائمًا", "حارس منع عودة"],
            cellsEn: [
              "A previously fixed bug",
              "Always yes",
              "A regression guard",
            ],
          },
          {
            cellsAr: [
              "تفاصيل تنفيذ تافهة أو مكتبة مختبرة",
              "لا",
              "ثقة زائفة وكلفة صيانة",
            ],
            cellsEn: [
              "Trivial implementation details or a tested library",
              "No",
              "False confidence and maintenance cost",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبار async بلا await يمر كذبًا",
          en: "Async test without await passing falsely",
        },
        body: {
          ar: "إن لم تنتظر الوعد انتهى الاختبار قبل النتيجة فنجح وهميًا. اجعل الجسم async وانتظر كل وعد أو استخدم expectLater.",
          en: "If you do not await the promise, the test ends before the result and passes illusorily. Make the body async and await every promise or use expectLater.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبارات تلوث بعضها بحالة مشتركة",
          en: "Tests polluting each other with shared state",
        },
        body: {
          ar: "حالة مشتركة معدلة تجعل ترتيب الاختبارات يغير نتائجها. setUp بحالة نظيفة لكل اختبار استقلال مضمون.",
          en: "Mutated shared state makes test order change results. setUp with clean state per test guarantees independence.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "مطاردة نسبة تغطية شكلية",
          en: "Chasing a cosmetic coverage percentage",
        },
        body: {
          ar: "تغطية عالية باختبارات تافهة لا تحمي مسارات حرجة. اختبر ما يهم بعمق، واجعل النسبة نتيجة لا هدفًا.",
          en: "High coverage with trivial tests does not protect critical paths. Test what matters deeply; make the percentage a result, not a goal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار دالة تقدير",
          en: "Exercise 1: test a grading function",
        },
        prompt: {
          ar: "اكتب دالة grade لدرجة واختباراتها: ممتاز وناجح ومراجعة وحدود 90 و60 بالضبط، في مجموعة واحدة.",
          en: "Write a grade function for a score and its tests: excellent, pass, review, and exact boundaries 90 and 60, in one group.",
        },
        requirements: {
          ar: ["أربعة اختبارات على الأقل", "حدود دقيقة مختبرة"],
          en: ["At least four tests", "Exact boundaries tested"],
        },
        hint: {
          ar: "switch تعبيرية بأنماط علائقية في الدالة.",
          en: "A switch expression with relational patterns in the function.",
        },
        solution: {
          language: "dart",
          code: "import 'package:test/test.dart';\n\nString grade(int score) => switch (score) {\n      >= 90 => 'ممتاز',\n      >= 60 => 'ناجح',\n      _ => 'مراجعة',\n    };\n\nvoid main() {\n  group('grade', () {\n    test('95 ممتاز', () => expect(grade(95), 'ممتاز'));\n    test('90 حد الممتاز', () => expect(grade(90), 'ممتاز'));\n    test('60 حد النجاح', () => expect(grade(60), 'ناجح'));\n    test('59 مراجعة', () => expect(grade(59), 'مراجعة'));\n  });\n}",
          explanation: {
            ar: "أربعة اختبارات تغطي كل فرع وحديه الدقيقين؛ تغيير حد في الدالة يكسر اختبارًا مسمى فورًا.",
            en: "Four tests cover every branch and its exact boundaries; changing a boundary in the function breaks a named test immediately.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار استثناء ورسالة",
          en: "Exercise 2: test an exception and its message",
        },
        prompt: {
          ar: "اكتب دالة parseAge ترمي FormatException لعمر سالب، واختبارًا يؤكد الرمي ونوعه، وآخر لعمر صالح.",
          en: "Write parseAge throwing FormatException for a negative age, a test asserting the throw and its type, and another for a valid age.",
        },
        requirements: {
          ar: ["throwsA بمطابقة نوع محدد", "اختبار نجاح مقابل"],
          en: [
            "throwsA with a specific type matcher",
            "A matching success test",
          ],
        },
        hint: {
          ar: "throwsA(isA<FormatException>()) تؤكد النوع تحديدًا.",
          en: "throwsA(isA<FormatException>()) asserts the type specifically.",
        },
        solution: {
          language: "dart",
          code: "import 'package:test/test.dart';\n\nint parseAge(String text) {\n  var age = int.tryParse(text);\n  if (age == null || age < 0) {\n    throw FormatException('عمر غير صالح: $text');\n  }\n  return age;\n}\n\nvoid main() {\n  test('عمر صالح يُحلل', () {\n    expect(parseAge('25'), 25);\n  });\n  test('عمر سالب يرمي FormatException', () {\n    expect(() => parseAge('-5'), throwsA(isA<FormatException>()));\n  });\n}",
          explanation: {
            ar: "اختبارا نجاح ورمي بنوع محدد؛ تغيير نوع الاستثناء أو ابتلاعه يكسر الثاني فورًا.",
            en: "Success and throwing tests with a specific type; changing the exception type or swallowing it breaks the second immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار اسم سلوكي وتأكيد expect؛ الفشل يقرأ كجملة عما انكسر.",
      "group وsetUp استقلال وتنظيم، ومطابقات غنية للأنواع والرمي.",
      "غير المتزامن يُنتظر بـawait أو expectLater وإلا مر كذبًا.",
      "اختبر منطقًا وحدودًا وأعطالًا سابقة، لا تغطية شكلية تافهة.",
    ],
    takeawaysEn: [
      "A behavioral test name and expect assertion; failure reads as a sentence about what broke.",
      "group and setUp for independence and organization, rich matchers for types and throws.",
      "Async is awaited or expectLater, otherwise it passes falsely.",
      "Test logic, boundaries, and past bugs, not cosmetic trivial coverage.",
    ],
    glossary: [
      {
        term: "Unit test",
        termAr: "اختبار وحدوي",
        definition: {
          ar: "تحقق آلي من وحدة شيفرة صغيرة بمدخلات معلومة ومخرجات متوقعة.",
          en: "Automated verification of a small code unit with known inputs and expected outputs.",
        },
      },
      {
        term: "Matcher",
        termAr: "مطابقة تأكيد",
        definition: {
          ar: "وصف توقع في expect كـequals وthrowsA وcloseTo.",
          en: "An expectation description in expect like equals, throwsA, and closeTo.",
        },
      },
      {
        term: "Regression test",
        termAr: "اختبار منع عودة",
        definition: {
          ar: "اختبار لعطل أُصلح يمنع عودته عند تعديلات لاحقة.",
          en: "A test for a fixed bug preventing its return in later changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import 'package:test/test.dart';\n\nvoid main() {\n  test('جمع بسيط', () {\n    expect(2 + 3, 5);\n  });\n}",
    quiz: [
      {
        questionAr: "لماذا اسم الاختبار سلوكي لا رقمي؟",
        questionEn: "Why a behavioral test name, not numeric?",
        optionsAr: [
          "أسرع تشغيلًا",
          "الفشل يقرأ كجملة تخبر ما انكسر بالضبط",
          "يزيد التغطية",
          "يخفي الفشل",
        ],
        optionsEn: [
          "Faster to run",
          "Failure reads as a sentence telling exactly what broke",
          "Increases coverage",
          "Hides failure",
        ],
        answer: 1,
        explanationAr: "اسم وصفي يجعل تقرير الفشل تشخيصًا فوريًا.",
        explanationEn:
          "A descriptive name makes the failure report an instant diagnosis.",
      },
      {
        questionAr: "اختبار async نسي await، الخطر؟",
        questionEn: "An async test forgetting await — the danger?",
        optionsAr: [
          "ينهار دائمًا",
          "يتضاعف زمنه",
          "ينتهي قبل النتيجة فيمر كذبًا دون تحقق",
          "يُحذف",
        ],
        optionsEn: [
          "It always crashes",
          "Its time doubles",
          "It ends before the result and passes falsely without verification",
          "It gets deleted",
        ],
        answer: 2,
        explanationAr: "وعد غير منتظر تأكيد لم يحدث أصلًا.",
        explanationEn:
          "An unawaited promise is an assertion that never happened.",
      },
      {
        questionAr: "وظيفة setUp؟",
        questionEn: "setUp's job?",
        optionsAr: [
          "تشغيل الاختبارات متوازيًا",
          "حذف الاختبارات الفاشلة",
          "قياس التغطية",
          "تجهيز حالة نظيفة مشتركة قبل كل اختبار لاستقلاله",
        ],
        optionsEn: [
          "Running tests in parallel",
          "Deleting failing tests",
          "Measuring coverage",
          "Preparing clean shared state before each test for its independence",
        ],
        answer: 3,
        explanationAr: "استقلال الاختبارات يمنع تلوث الحالة وترتيبًا حساسًا.",
        explanationEn:
          "Test independence prevents state pollution and order sensitivity.",
      },
      {
        questionAr: "أي شيفرة أولى بالاختبار؟",
        questionEn: "Which code is most test-worthy first?",
        optionsAr: [
          "منطق عمل وحالات حدية وأعطال سابقة",
          "أن 1+1 يساوي 2",
          "داخليات مكتبة مختبرة",
          "أسماء متغيرات",
        ],
        optionsEn: [
          "Business logic, edge cases, and past bugs",
          "That 1+1 equals 2",
          "Internals of a tested library",
          "Variable names",
        ],
        answer: 0,
        explanationAr: "الاختبار يحمي قيمة وخطرًا، لا يزين نسبة.",
        explanationEn:
          "Testing protects value and risk; it does not decorate a percentage.",
      },
    ],
  },
];
