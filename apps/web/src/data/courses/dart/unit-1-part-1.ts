import type { CourseLesson } from "@/data/course-types";

export const dartUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "dart-why-setup-dartpad",
    titleAr:
      "لماذا Dart؟ علاقتها بـFlutter والإعداد وDartPad وأول برنامج (Why Dart, Flutter, Setup and DartPad)",
    titleEn:
      "Why Dart? Its relationship to Flutter, setup, DartPad, and your first program",
    summaryAr:
      "ما لغة Dart ومتى تُختار ومتى لا، وكيف ترتبط بـFlutter دون أن تكون هي Flutter، وتشغيل أول برنامج في DartPad ثم محليًا بـDart SDK.",
    summaryEn:
      "What Dart is, when to choose it and when not to, how it relates to Flutter without being Flutter, and running your first program in DartPad and then locally with the Dart SDK.",
    duration: "80 دقيقة",
    source: "https://dart.dev/overview",
    prerequisitesAr: [
      "لا متطلبات سابقة؛ هذا كورس من الصفر تمامًا.",
      "متصفح حديث لاستخدام DartPad في أول درس.",
    ],
    prerequisitesEn: [
      "No prerequisites; this course starts from absolute zero.",
      "A modern browser to use DartPad in the first lesson.",
    ],
    objectivesAr: [
      "شرح ما Dart ومن طوّرها ولماذا ظهرت وما المشكلات التي تحلها.",
      "التمييز بدقة بين Dart اللغة وFlutter الإطار ومتى تحتاج كلًا منهما.",
      "تشغيل برنامج Dart في DartPad وقراءة مخرجاته وتعديله بثقة.",
      "تثبيت Dart SDK محليًا والتحقق منه وإنشاء مشروع سطر أوامر وتشغيله.",
      "اختيار Dart أو بديلها بناءً على نوع المنتج لا على الحماس وحده.",
    ],
    objectivesEn: [
      "Explain what Dart is, who develops it, why it appeared, and which problems it solves.",
      "Distinguish precisely between Dart the language and Flutter the framework, and when you need each.",
      "Run a Dart program in DartPad, read its output, and modify it with confidence.",
      "Install the Dart SDK locally, verify it, and create and run a command-line project.",
      "Choose Dart or an alternative based on the product type, not enthusiasm alone.",
    ],
    explanationAr: [
      "Dart لغة برمجة مفتوحة المصدر طوّرتها Google وأُعلنت عام 2011، وصُممت لتكون منتجة وآمنة الأنواع وقابلة للتشغيل على منصات متعددة من قاعدة شيفرة واحدة. هي لغة كائنية التوجه (Object-Oriented) ذات أنواع ثابتة (Statically Typed) مع استنتاج للأنواع، وسلامة صارمة من القيم الفارغة (Sound Null Safety) منذ Dart 2.12، وتجميع سريع أثناء التطوير (JIT) وتجميع أصلي سريع عند الإنتاج (AOT). هذه التركيبة مقصودة: صُممت Dart لواجهات تفاعلية تحتاج دورة تعديل ورؤية فورية أثناء التطوير، وأداءً أصليًا سلسًا عند النشر.",
      "أشهر استعمال لـDart اليوم هو Flutter، إطار Google لبناء تطبيقات الهاتف وسطح المكتب والويب من شيفرة واحدة. لكن العلاقة ليست تطابقًا: Dart هي اللغة (المتغيرات والدوال والأصناف والتزامن)، وFlutter هو الإطار (الودجتات والتخطيط والرسم والتنقل). تعلّم Dart أولًا يعني أنك حين تفتح Flutter تفهم كل سطر تكتبه بدل نسخ قوالب لا تعرف معناها، وهذا ترتيب هذا الكورس: لغة كاملة مستقلة أولًا، ثم جسر صريح إلى Flutter في الدرس قبل الأخير.",
      "Dart ليست الخيار الصحيح لكل شيء. لخوادم الويب العامة تتفوق منظومات Node.js وGo وJava وPHP/Laravel بنضج مكتباتها وسوق عملها؛ وللذكاء الاصطناعي وتحليل البيانات تسيطر Python؛ وللأنظمة منخفضة المستوى تبرع Rust وC++. قوة Dart الحقيقية: تطبيقات Flutter متعددة المنصات، وأدوات سطر أوامر صغيرة سريعة، وخوادم خفيفة عند الحاجة، ومنطق مشترك بين العميل والخادم بلغة واحدة. ولن تحتاج تثبيت أي شيء لتبدأ: DartPad (dartpad.dev) محرر رسمي في المتصفح، وحين تتقدم تثبّت Dart SDK محليًا لمشاريع حقيقية بملفات وحزم واختبارات.",
    ],
    explanationEn: [
      "Dart is an open-source programming language developed by Google and announced in 2011, designed to be productive, type-safe, and able to run on multiple platforms from one codebase. It is object-oriented, statically typed with type inference, has sound null safety since Dart 2.12, fast just-in-time compilation during development (JIT), and fast native ahead-of-time compilation in production (AOT). That combination is deliberate: Dart was designed for interactive interfaces needing an instant edit-and-see cycle while developing and smooth native performance when shipped.",
      "Dart's most famous use today is Flutter, Google's framework for building mobile, desktop, and web apps from one codebase. But the relationship is not identity: Dart is the language (variables, functions, classes, concurrency), while Flutter is the framework (widgets, layout, rendering, navigation). Learning Dart first means that when you open Flutter you understand every line you write instead of copying templates you cannot explain — that is this course's order: a complete standalone language first, then an explicit bridge to Flutter near the end.",
      "Dart is not the right choice for everything. For general web backends, Node.js, Go, Java, and PHP/Laravel ecosystems win on library maturity and job markets; Python dominates AI and data analysis; Rust and C++ excel at low-level systems. Dart's real strengths: cross-platform Flutter apps, small fast command-line tools, lightweight servers when needed, and shared client-server logic in one language. And you need to install nothing to start: DartPad (dartpad.dev) is the official in-browser editor; later you install the Dart SDK locally for real projects with files, packages, and tests.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا في DartPad (Start here: an easy example first)",
          en: "Start here: an easy example first in DartPad",
        },
        paragraphs: {
          ar: [
            "افتح dartpad.dev في متصفحك، واحذف الشيفرة الموجودة، والصق المثال التالي كما هو، ثم اضغط زر Run. هذا أول برنامج Dart لك، وكل سطر فيه سيتكرر معك في كل درس قادم.",
            "بعد أن ترى المخرجات، غيّر اسم «سارة» إلى اسمك واضغط Run مجددًا. تغيير قيمة واحدة وملاحظة الفرق هو أسرع طريقة للتعلم في هذا الكورس كله.",
          ],
          en: [
            "Open dartpad.dev in your browser, delete the existing code, paste the example below exactly, and press Run. This is your first Dart program, and every line in it will recur in every coming lesson.",
            "After you see the output, change the name to your own and press Run again. Changing one value and observing the difference is the fastest way to learn throughout this course.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var name = 'سارة';\n  var lessons = 21;\n  print('أهلًا $name، كورسك فيه $lessons درسًا');\n}",
          explanation: {
            ar: "(1) `void main() {` تعرّف الدالة الرئيسية main، نقطة بداية كل برنامج Dart؛ void تعني أنها لا تُرجع قيمة. (2) `var name = 'سارة';` تنشئ متغيرًا قيمته نص بين اقتباس مفرد، وتنتهي بفاصلة منقوطة ; كما كل جملة Dart. (3) `var lessons = 21;` متغير عددي صحيح. (4) `print(...)` تطبع سطرًا، وعلامة $ قبل اسم المتغير داخل النص تعني «ضع قيمة المتغير هنا» وتسمى تضمين النص (String Interpolation). (5) `}` تغلق جسم الدالة. احذف أي فاصلة منقوطة وسيشتكي المترجم فورًا مشيرًا لمكان المشكلة.",
            en: "(1) `void main() {` defines main, the entry point of every Dart program; void means it returns no value. (2) `var name = 'Sara';` creates a variable holding text in single quotes, ending with a semicolon like every Dart statement. (3) `var lessons = 21;` is an integer variable. (4) `print(...)` prints a line; $ before a variable name inside text means 'insert its value here' — string interpolation. (5) `}` closes the function body. Remove any semicolon and the compiler complains immediately, pointing at the problem.",
          },
          expectedOutput: "أهلًا سارة، كورسك فيه 21 درسًا",
        },
      },
      {
        title: {
          ar: "Dart وFlutter: من يفعل ماذا؟ (Dart vs Flutter: who does what?)",
          en: "Dart vs Flutter: who does what?",
        },
        paragraphs: {
          ar: [
            "تخيّل بناء منزل: Dart هي لغة المخططات وأدوات البناء العامة، وFlutter هو نظام البناء الجاهز الذي يعطيك جدرانًا ونوافذ تركّبها. بلا لغة لا تستطيع قراءة أي مخطط؛ وبلا إطار ستبني كل نافذة من الصفر. لذلك يتعلم مهندس Flutter الجيد اللغة أولًا، كما يتعلم مطور React لغة JavaScript قبل الإطار.",
            "عمليًا: كل ما في هذا الكورس (متغيرات، سلامة null، أصناف، futures، streams، حزم، اختبار) هو Dart خالصة تعمل في وحدة التحكم دون واجهة. وحين تنتقل إلى كورس Flutter ستضيف الودجتات والحالة والتخطيط، وستجد أن أغلب شيفرة أي تطبيق Flutter هي Dart عادية تعرفها أصلًا.",
          ],
          en: [
            "Imagine building a house: Dart is the language of blueprints and general tools, while Flutter is the prefabricated building system giving you walls and windows to assemble. Without the language you cannot read any blueprint; without the framework you would build every window from scratch. That is why a good Flutter engineer learns the language first, as a React developer learns JavaScript before the framework.",
            "In practice, everything in this course (variables, null safety, classes, futures, streams, packages, testing) is pure Dart running in a console with no UI. When you move to the Flutter course you will add widgets, state, and layout, and find that most of any Flutter app's code is ordinary Dart you already know.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var language = 'Dart';\n  var framework = 'Flutter';\n  print('$language هي اللغة، و$framework هو الإطار');\n  print('تعلّم اللغة أولًا، ثم الإطار');\n}",
          explanation: {
            ar: "(1) main نقطة البداية. (2) متغير نصي language. (3) متغير نصي framework. (4) طباعة نص يضمّن القيمتين بـ$. (5) طباعة سطر ثابت ثانٍ. لاحظ أن print تضيف سطرًا جديدًا تلقائيًا بعد كل استدعاء.",
            en: "(1) main is the entry point. (2) A text variable language. (3) A text variable framework. (4) Print text interpolating both variables with $. (5) Print a second fixed line. Note print automatically adds a newline after each call.",
          },
          expectedOutput:
            "Dart هي اللغة، وFlutter هو الإطار\nتعلّم اللغة أولًا، ثم الإطار",
        },
      },
      {
        title: {
          ar: "الإعداد المحلي: Dart SDK وأول مشروع (Local setup: the Dart SDK and your first project)",
          en: "Local setup: the Dart SDK and your first project",
        },
        paragraphs: {
          ar: [
            "حين تتجاوز التجارب الصغيرة، ثبّت Dart SDK من dart.dev/get-dart بحسب نظامك، أو ثبّت Flutter لاحقًا فيأتي Dart معه. تحقق بأمر dart --version، ثم أنشئ مشروع سطر أوامر بـdart create وشغّله بـdart run. ستحصل على بنية حقيقية: bin لنقطة الدخول، وlib للمكتبة، وtest للاختبارات، وpubspec.yaml لوصف الحزمة وتبعياتها.",
            "المحرر الموصى به VS Code مع إضافة Dart الرسمية: إكمال ذكي وتنسيق عند الحفظ وتحليل فوري للأخطاء بخطوط حمراء قبل التشغيل. محلل Dart (Analyzer) صارم ومفيد، وتعلّم قراءة رسائله مهارة أساسية من الدرس الأول.",
          ],
          en: [
            "When you outgrow small experiments, install the Dart SDK from dart.dev/get-dart for your system, or install Flutter later and Dart comes with it. Verify with dart --version, create a command-line project with dart create, and run it with dart run. You get a real structure: bin for the entry point, lib for the library, test for tests, and pubspec.yaml describing the package and its dependencies.",
            "The recommended editor is VS Code with the official Dart extension: smart completion, format-on-save, and instant error analysis with red underlines before you run. The Dart analyzer is strict and helpful, and learning to read its messages is a core skill from lesson one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "dart --version\ndart create hello_dart\ncd hello_dart\ndart run",
          explanation: {
            ar: "(1) `dart --version` يطبع إصدار SDK للتأكد من التثبيت؛ الرقم الدقيق يختلف بحسب وقت التثبيت. (2) `dart create hello_dart` يولّد مشروعًا كاملًا. (3) `cd hello_dart` يدخل مجلد المشروع. (4) `dart run` يشغّل نقطة الدخول في bin ويطبع رسالة القالب الافتراضية. هذه أوامر طرفية لا شيفرة Dart، لكنها بوابتك لكل عمل محلي قادم.",
            en: "(1) `dart --version` prints the SDK version to confirm installation; the exact number varies by install date. (2) `dart create hello_dart` generates a complete project. (3) `cd hello_dart` enters the project folder. (4) `dart run` runs the entry point in bin and prints the template's default message. These are terminal commands, not Dart code, but your gateway to all local work ahead.",
          },
          expectedOutput:
            'Dart SDK version: 3.x.x (stable) on "..."\nCreating hello_dart...\nHello world: 42!',
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: متى تختار Dart؟ (Decision table: when to choose Dart?)",
          en: "Decision table: when to choose Dart?",
        },
        headers: {
          ar: ["هدفك", "الاختيار الأنسب", "لماذا"],
          en: ["Your goal", "Best choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "تطبيق هاتف وسطح مكتب وويب بشيفرة واحدة",
              "Dart + Flutter",
              "موطن قوة Dart الأول ومنظومتها الأنشط",
            ],
            cellsEn: [
              "A mobile, desktop, and web app from one codebase",
              "Dart + Flutter",
              "Dart's primary home ground and most active ecosystem",
            ],
          },
          {
            cellsAr: [
              "أداة سطر أوامر صغيرة سريعة التوزيع",
              "Dart وحدها خيار جيد",
              "تجميع أصلي لملف تنفيذي واحد وأدوات ناضجة",
            ],
            cellsEn: [
              "A small, fast-to-distribute CLI tool",
              "Dart alone is a good choice",
              "Native compilation to a single executable, mature tooling",
            ],
          },
          {
            cellsAr: [
              "خادم ويب عام بسوق عمل واسع",
              "Node.js أو Go أو Laravel",
              "مكتبات وسوق عمل أنضج من Dart على الخادم",
            ],
            cellsEn: [
              "A general web backend with a wide job market",
              "Node.js, Go, or Laravel",
              "More mature libraries and job market than server-side Dart",
            ],
          },
          {
            cellsAr: [
              "ذكاء اصطناعي وتحليل بيانات",
              "Python",
              "المنظومة العلمية كلها هناك؛ Dart ليست المنافس",
            ],
            cellsEn: [
              "AI and data analysis",
              "Python",
              "The whole scientific ecosystem lives there; Dart is not the contender",
            ],
          },
          {
            cellsAr: [
              "نظام منخفض المستوى أو لعبة ثقيلة",
              "C++ أو Rust أو محرك ألعاب",
              "تحكم أعمق بالذاكرة والعتاد مما تستهدفه Dart",
            ],
            cellsEn: [
              "A low-level system or heavy game",
              "C++, Rust, or a game engine",
              "Deeper memory and hardware control than Dart targets",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين Dart وFlutter",
          en: "Confusing Dart with Flutter",
        },
        body: {
          ar: "قول «أتعلم Flutter» وأنت لا تعرف متغيرًا من دالة يعني نسخ شيفرة لا تفهمها والانهيار عند أول خطأ. أتقن اللغة هنا أولًا، وستصبح دروس Flutter مفهومة سطرًا سطرًا.",
          en: "Saying 'I am learning Flutter' while not knowing a variable from a function means copying code you do not understand and collapsing at the first error. Master the language here first and Flutter lessons become readable line by line.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "البقاء في DartPad إلى الأبد",
          en: "Living in DartPad forever",
        },
        body: {
          ar: "DartPad ممتاز للتجربة السريعة، لكنه لا يعلمك بنية المشاريع والحزم والاختبارات والملفات. انتقل محليًا بمجرد أن تكتب أكثر من ملف أو تحتاج مكتبة خارجية.",
          en: "DartPad is excellent for quick experiments but teaches nothing about project structure, packages, tests, or files. Move local as soon as you write more than one file or need an external library.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تجاهل رسائل المحلل",
          en: "Ignoring analyzer messages",
        },
        body: {
          ar: "الخطوط الحمراء والصفراء ليست إزعاجًا؛ المحلل يمسك أخطاء حقيقية قبل التشغيل بفضل الأنواع الثابتة وسلامة null. اقرأ الرسالة كاملة، فهي غالبًا تقترح الإصلاح نفسه.",
          en: "Red and yellow underlines are not noise; the analyzer catches real errors before running thanks to static types and null safety. Read the full message — it often suggests the fix itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة تعريف في DartPad",
          en: "Exercise 1: an ID card in DartPad",
        },
        prompt: {
          ar: "اكتب برنامجًا يطبع اسمك ومدينتك وهدفك من تعلم Dart في ثلاثة أسطر، بمتغيرات وتضمين نص $.",
          en: "Write a program printing your name, city, and goal for learning Dart in three lines, using variables and $ interpolation.",
        },
        requirements: {
          ar: [
            "ثلاثة متغيرات على الأقل",
            "كل سطر يستخدم تضمين $",
            "يعمل في DartPad دون أخطاء",
          ],
          en: [
            "At least three variables",
            "Every line uses $ interpolation",
            "Runs in DartPad with no errors",
          ],
        },
        hint: {
          ar: "ابدأ بنسخ مثال الدرس ثم غيّر القيم وأضف سطرًا ثالثًا.",
          en: "Start from the lesson example, change the values, and add a third line.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var name = 'سارة';\n  var city = 'القاهرة';\n  var goal = 'بناء تطبيق Flutter';\n  print('الاسم: $name');\n  print('المدينة: $city');\n  print('الهدف: $goal');\n}",
          explanation: {
            ar: "ثلاثة متغيرات نصية، وكل print تضمّن قيمة متغيرها داخل نص وصفي. غيّر القيم لتصبح بطاقتك أنت.",
            en: "Three text variables, each print interpolating its variable into a descriptive line. Change the values to make it your own card.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع محلي أول",
          en: "Exercise 2: your first local project",
        },
        prompt: {
          ar: "ثبّت Dart SDK (أو تحقق من وجوده)، وأنشئ مشروعًا باسم dart_journey، وشغّله، ثم عدّل رسالته لتطبع هدفك وعدد دروس هذا الكورس.",
          en: "Install the Dart SDK (or verify it), create a project named dart_journey, run it, then edit its message to print your goal and this course's lesson count.",
        },
        requirements: {
          ar: [
            "dart --version يعمل",
            "المشروع يُنشأ ويُشغَّل بـdart run",
            "الرسالة المعدلة تظهر في المخرجات",
          ],
          en: [
            "dart --version works",
            "The project is created and runs with dart run",
            "Your edited message appears in the output",
          ],
        },
        hint: {
          ar: "نقطة الدخول في bin/dart_journey.dart؛ عدّل دالة main هناك.",
          en: "The entry point is bin/dart_journey.dart; edit main there.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var goal = 'إتقان Dart قبل Flutter';\n  var lessons = 21;\n  print('هدفي: $goal');\n  print('سأكمل $lessons درسًا ببوابات وحدات 60%');\n}",
          explanation: {
            ar: "نفس بنية مثال DartPad لكن داخل مشروع حقيقي بملفات وحزم واختبارات، وهي بيئتك من الآن فصاعدًا.",
            en: "The same structure as the DartPad example, but inside a real project with files, packages, and tests — your environment from now on.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Dart لغة Google مفتوحة المصدر: أنواع ثابتة، سلامة null صارمة، JIT للتطوير وAOT للإنتاج.",
      "Dart هي اللغة وFlutter هو الإطار؛ تعلّم اللغة أولًا يجعل كل شيفرة Flutter مفهومة.",
      "DartPad للتجربة الفورية، وDart SDK المحلي للمشاريع الحقيقية بالحزم والاختبارات.",
      "اختر Dart لتطبيقات Flutter وأدوات سطر الأوامر، وبدائلها للخوادم العامة والذكاء الاصطناعي والأنظمة المنخفضة.",
    ],
    takeawaysEn: [
      "Dart is Google's open-source language: static types, sound null safety, JIT for development, AOT for production.",
      "Dart is the language, Flutter is the framework; learning the language first makes all Flutter code readable.",
      "DartPad for instant experiments, the local Dart SDK for real projects with packages and tests.",
      "Choose Dart for Flutter apps and CLI tools, and alternatives for general backends, AI, and low-level systems.",
    ],
    glossary: [
      {
        term: "DartPad",
        termAr: "محرر Dart في المتصفح",
        definition: {
          ar: "المحرر الرسمي لتشغيل Dart في المتصفح دون تثبيت، على dartpad.dev.",
          en: "The official in-browser Dart editor at dartpad.dev, no installation needed.",
        },
      },
      {
        term: "SDK",
        termAr: "حزمة تطوير البرمجيات",
        definition: {
          ar: "أدوات Dart المحلية: المترجم والمحلل والمنسق ومدير الحزم pub.",
          en: "Dart's local toolset: compiler, analyzer, formatter, and the pub package manager.",
        },
      },
      {
        term: "JIT / AOT",
        termAr: "تجميع فوري / تجميع مسبق",
        definition: {
          ar: "JIT يترجم أثناء التطوير لدورة تعديل سريعة، وAOT يترجم لأصلي قبل النشر لأداء أقصى.",
          en: "JIT compiles during development for a fast edit cycle; AOT compiles natively before release for maximum performance.",
        },
      },
      {
        term: "String interpolation",
        termAr: "تضمين النص",
        definition: {
          ar: "وضع قيمة متغير داخل نص بعلامة $ قبل اسمه، أو ${...} لتعبير كامل.",
          en: "Inserting a variable's value into text with $ before its name, or ${...} for a full expression.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  var language = 'Dart';\n  var framework = 'Flutter';\n  var lessons = 21;\n  print('الكورس: $language من الصفر في $lessons درسًا');\n  print('ثم الجسر إلى $framework بثقة');\n}",
    quiz: [
      {
        questionAr: "ما العلاقة الدقيقة بين Dart وFlutter؟",
        questionEn: "What is the exact relationship between Dart and Flutter?",
        optionsAr: [
          "Dart هي اللغة وFlutter إطار واجهات يُبنى بها",
          "هما اسمان للشيء نفسه",
          "Flutter هي اللغة وDart إطارها",
          "Dart مكتبة صغيرة داخل Flutter",
        ],
        optionsEn: [
          "Dart is the language and Flutter is a UI framework built with it",
          "They are two names for the same thing",
          "Flutter is the language and Dart is its framework",
          "Dart is a small library inside Flutter",
        ],
        answer: 0,
        explanationAr:
          "Dart لغة كاملة مستقلة، وFlutter إطار واجهات مكتوب بها ويُستخدم بها.",
        explanationEn:
          "Dart is a complete standalone language; Flutter is a UI framework written in and used with it.",
      },
      {
        questionAr: "أين تبدأ أول تجربة Dart دون تثبيت أي شيء؟",
        questionEn:
          "Where do you start your first Dart experiment with nothing installed?",
        optionsAr: [
          "داخل تطبيق Flutter جاهز",
          "DartPad في المتصفح على dartpad.dev",
          "في قاعدة بيانات SQL",
          "في محرر صور",
        ],
        optionsEn: [
          "Inside a ready Flutter app",
          "DartPad in the browser at dartpad.dev",
          "In an SQL database",
          "In an image editor",
        ],
        answer: 1,
        explanationAr: "DartPad هو المحرر الرسمي في المتصفح للتجربة الفورية.",
        explanationEn:
          "DartPad is the official in-browser editor for instant experiments.",
      },
      {
        questionAr: "أي هدف يناسب Dart وFlutter أكثر من غيره؟",
        questionEn: "Which goal suits Dart and Flutter best?",
        optionsAr: [
          "تدريب نموذج تعلم آلة ضخم",
          "نواة نظام تشغيل",
          "تطبيق هاتف وسطح مكتب وويب بشيفرة واحدة",
          "محرك قاعدة بيانات",
        ],
        optionsEn: [
          "Training a huge machine-learning model",
          "An operating-system kernel",
          "A mobile, desktop, and web app from one codebase",
          "A database engine",
        ],
        answer: 2,
        explanationAr:
          "قوة Dart الأولى تطبيقات Flutter متعددة المنصات؛ بقية الأهداف لها أدوات أنسب.",
        explanationEn:
          "Dart's primary strength is cross-platform Flutter apps; the other goals have better-fitting tools.",
      },
      {
        questionAr: "ماذا تفعل علامة $ داخل نص Dart؟",
        questionEn: "What does $ do inside a Dart string?",
        optionsAr: [
          "تحذف المتغير من الذاكرة",
          "تحوّل النص إلى تعليق",
          "تطبع علامة دولار دائمًا",
          "تضمّن قيمة المتغير التالي لها داخل النص",
        ],
        optionsEn: [
          "It deletes the variable from memory",
          "It turns the text into a comment",
          "It always prints a dollar sign",
          "It interpolates the following variable's value into the text",
        ],
        answer: 3,
        explanationAr: "هذا تضمين النص: $name يضع قيمة name مكانها في النص.",
        explanationEn:
          "This is string interpolation: $name inserts name's value into the text.",
      },
    ],
  },
  {
    slug: "dart-variables-types-inference",
    titleAr:
      "المتغيرات والأنواع والاستنتاج: var وfinal وconst (Variables, Types and Inference)",
    titleEn: "Variables, types, and inference: var, final, and const",
    summaryAr:
      "أنواع Dart الأساسية واستنتاجها، والفرق الحاسم بين var وfinal وconst، والنصوص والأرقام والعمليات اليومية عليها.",
    summaryEn:
      "Dart's core types and inference, the decisive difference between var, final, and const, and everyday string and number operations.",
    duration: "90 دقيقة",
    source: "https://dart.dev/language/variables",
    prerequisitesAr: ["الدرس السابق: تشغيل برنامج في DartPad أو محليًا."],
    prerequisitesEn: [
      "Previous lesson: running a program in DartPad or locally.",
    ],
    objectivesAr: [
      "إعلان متغيرات بـvar وأنواع صريحة وفهم استنتاج النوع وحدوده.",
      "التمييز بين var وfinal وconst واختيار الأنسب لكل قيمة.",
      "استخدام الأنواع الأساسية int وdouble وnum وbool وString بثقة.",
      "معالجة النصوص: التضمين والدمج والخصائص والدوال الشائعة.",
      "إجراء العمليات الحسابية والمقارنات وفهم قسمة الأعداد الصحيحة.",
    ],
    objectivesEn: [
      "Declare variables with var and explicit types and understand type inference and its limits.",
      "Distinguish var, final, and const and choose the right one for each value.",
      "Use the core types int, double, num, bool, and String with confidence.",
      "Handle strings: interpolation, concatenation, properties, and common methods.",
      "Perform arithmetic and comparisons and understand integer division.",
    ],
    explanationAr: [
      "Dart لغة ذات أنواع ثابتة: كل متغير له نوع معروف قبل التشغيل، والمترجم يرفض إسناد قيمة من نوع خاطئ. لكنك نادرًا ما تكتب النوع بنفسك، لأن الاستنتاج (Type Inference) يقرأ القيمة الأولى ويستنتج النوع: var age = 25 يجعل age من نوع int إلى الأبد، ومحاولة age = 'خمسة' خطأ ترجمة لا مفاجأة تشغيل. هذه المعادلة الذهبية: أمان الأنواع الصارمة بلا إزعاج كتابتها في كل مكان. وحين تريد نوعًا أوسع من القيمة الأولى اكتبه صراحة: num price = 10 يسمح لاحقًا بـprice = 10.5 لأن num أبٌ لـint وdouble معًا.",
      "ثلاث كلمات تعلن المتغيرات وتختلف في قابلية التغيير: var لمتغير سيتغير، وfinal لقيمة تُسند مرة واحدة وقت التشغيل ثم تثبت، وconst لقيمة ثابتة معروفة وقت الترجمة حرفيًا. القاعدة المهنية: ابدأ بـconst، فإن لم تنفع فـfinal، ولا تستخدم var إلا حين تتغير القيمة فعلًا. الثوابت تجعل الشيفرة أأمن وأسرع، وفي Flutter خصوصًا تمنع إعادة بناء ودجتات بلا داعٍ.",
      "الأنواع الأساسية: int للصحيحة، وdouble للعشرية، وnum للأب المشترك، وbool لـtrue/false، وString للنصوص. كل شيء في Dart كائن حتى الأرقام والنصوص، فلها خصائص ودوال. العمليات الحسابية مألوفة مع مفاجأة مهمة: / تعطي دائمًا double حتى بين صحيحين (7 / 2 = 3.5)، و~/ قسمة صحيحة تحذف الكسر (7 ~/ 2 = 3). و== تقارن المحتوى في النصوص والأرقام لا المراجع، فـ'abc' == 'abc' صحيحة دائمًا.",
    ],
    explanationEn: [
      "Dart is statically typed: every variable has a type known before running, and the compiler rejects assigning a value of the wrong type. Yet you rarely write the type yourself, because type inference reads the first value and deduces the type: var age = 25 makes age an int forever, and age = 'five' is a compile error, not a runtime surprise. That is the golden equation: strict type safety without writing types everywhere. When you want a type wider than the first value, write it explicitly: num price = 10 later allows price = 10.5 because num is the parent of both int and double.",
      "Three keywords declare variables, differing in mutability: var for a value that will change, final for a value assigned once at runtime then fixed, and const for a compile-time constant known literally. The professional rule: start with const, fall back to final, and use var only when the value truly changes. Constants make code safer and faster, and in Flutter especially they prevent needless widget rebuilds.",
      "The core types: int for integers, double for decimals, num for their common parent, bool for true/false, and String for text. Everything in Dart is an object, even numbers and strings, so they have properties and methods. Arithmetic is familiar with one important surprise: / always yields a double even between integers (7 / 2 = 3.5), while ~/ is integer division discarding the fraction (7 ~/ 2 = 3). And == compares content for strings and numbers, not references, so 'abc' == 'abc' is always true.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "برنامج صغير يستخدم الأنواع الخمسة الأساسية دفعة واحدة. انسخه إلى DartPad وشغّله، ثم غيّر درجة الحرارة ولاحظ كيف يتغير الحكم المنطقي.",
          ],
          en: [
            "A small program using all five core types at once. Copy it into DartPad and run it, then change the temperature and watch the boolean verdict change.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var city = 'الرياض';\n  var temperature = 38;\n  var humidity = 12.5;\n  var isHot = temperature > 35;\n  print('$city: $temperature°، رطوبة $humidity%، حار؟ $isHot');\n}",
          explanation: {
            ar: "(1) main نقطة البداية. (2) city نص String مستنتج من الاقتباس. (3) temperature عدد صحيح int. (4) humidity عدد عشري double لوجود الفاصلة. (5) isHot قيمة منطقية bool ناتجة من مقارنة أكبر من. (6) طباعة تضمّن القيم الأربع؛ true تُطبع كما هي. غيّر 38 إلى 20 وستصبح isHot تساوي false.",
            en: "(1) main is the entry point. (2) city is a String inferred from quotes. (3) temperature is an int. (4) humidity is a double because of the decimal point. (5) isHot is a bool from a greater-than comparison. (6) Print interpolating all four values; true prints as-is. Change 38 to 20 and isHot becomes false.",
          },
          expectedOutput: "الرياض: 38°، رطوبة 12.5%، حار؟ true",
        },
      },
      {
        title: {
          ar: "var وfinal وconst بعمق (var, final, and const in depth)",
          en: "var, final, and const in depth",
        },
        paragraphs: {
          ar: [
            "الفرق الجوهري بين final وconst هو توقيت معرفة القيمة: final تُحسب وقت التشغيل مرة واحدة (وقت الآن، إدخال مستخدم)، وconst معلومة حرفيًا وقت الترجمة قبل أن يعمل البرنامج. لذلك const now = DateTime.now() خطأ، وfinal now = DateTime.now() صحيحة. وفي المقابل const تمنح قيمًا قانونية مشتركة: كل const Point(1,2) هي الكائن نفسه في الذاكرة.",
            "ملحوظة دقيقة: final تثبّت الإسناد لا المحتوى؛ قائمة final يمكن إضافة عناصر إليها. أما قائمة const فمحتواها مجمّد تمامًا وأي تعديل عليها خطأ وقت التشغيل. ستقابل هذا الفرق مجددًا في درس المجموعات.",
          ],
          en: [
            "The essential difference between final and const is when the value is known: final is computed once at runtime (the current time, user input), while const is literally known at compile time before the program runs. So const now = DateTime.now() is an error, while final now = DateTime.now() is fine. In return, const gives canonicalized values: every const Point(1,2) is the same object in memory.",
            "A subtle note: final fixes the assignment, not the content; a final list can still gain elements. A const list's content is fully frozen and modifying it is a runtime error. You will meet this difference again in the collections lesson.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  const lessons = 21;\n  final startedAt = DateTime.now().year;\n  var completed = 0;\n  completed = completed + 1;\n  print('دروس: $lessons، بدأت $startedAt، أكملت $completed');\n}",
          explanation: {
            ar: "(1) main. (2) const lessons قيمة ترجمة ثابتة. (3) final startedAt تُحسب وقت التشغيل؛ السنة في مخرجاتك ستكون سنة تشغيلك أنت. (4) var completed متغير سيتغير. (5) إعادة إسناده بقيمته زائد واحد، مسموحة لأنها var. (6) طباعة القيم الثلاث. جرّب completed = 'واحد' وسترى خطأ النوع فورًا.",
            en: "(1) main. (2) const lessons is a compile-time constant. (3) final startedAt is computed at runtime; the year in your output will be your run year. (4) var completed will change. (5) Reassigning it to itself plus one, allowed because it is var. (6) Print all three. Try completed = 'one' and see a type error immediately.",
          },
          expectedOutput: "دروس: 21، بدأت 2026، أكملت 1",
        },
      },
      {
        title: {
          ar: "النصوص والأرقام في العمل اليومي (Strings and numbers in daily work)",
          en: "Strings and numbers in daily work",
        },
        paragraphs: {
          ar: [
            "النصوص غنية: length وtoUpperCase وcontains وsplit وtrim وreplaceAll، والتعبير داخل ${...} ينفّذ أي شيفرة. الأرقام لها round وfloor وceil وabs وtoStringAsFixed، وتحويلات int.parse وdouble.parse. احذر: int.parse('abc') ترمي استثناءً، بينما int.tryParse('abc') تُرجع null بهدوء — أول ظهور لفكرة الدرس التالي: الغياب المعلن خير من الانهيار المفاجئ.",
          ],
          en: [
            "Strings are rich: length, toUpperCase, contains, split, trim, replaceAll, and an expression inside ${...} runs any code. Numbers have round, floor, ceil, abs, toStringAsFixed, and conversions int.parse / double.parse. Beware: int.parse('abc') throws, while int.tryParse('abc') quietly returns null — the first appearance of next lesson's idea: declared absence beats a sudden crash.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var price = 49.9;\n  var quantity = 3;\n  var total = price * quantity;\n  print('الإجمالي: ${total.toStringAsFixed(2)}');\n  print('قسمة صحيحة: ${7 ~/ 2}، وقسمة عادية: ${7 / 2}');\n  print('تحويل آمن: ${int.tryParse('42')} و${int.tryParse('abc')}');\n}",
          explanation: {
            ar: "(1) main. (2) price عشري double. (3) quantity صحيح int. (4) total ناتج ضرب double في int فيكون double. (5) toStringAsFixed(2) تنسّق برقمين عشريين داخل ${...}. (6) ~/ قسمة صحيحة تعطي 3، و/ عادية تعطي 3.5. (7) tryParse تنجح مع '42' وتُرجع null مع 'abc' دون انهيار.",
            en: "(1) main. (2) price is a double. (3) quantity is an int. (4) total is double times int, so a double. (5) toStringAsFixed(2) formats with two decimals inside ${...}. (6) ~/ integer division gives 3, / normal division gives 3.5. (7) tryParse succeeds on '42' and returns null on 'abc' without crashing.",
          },
          expectedOutput:
            "الإجمالي: 149.70\nقسمة صحيحة: 3، وقسمة عادية: 3.5\nتحويل آمن: 42 وnull",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: var أم final أم const؟ (Decision table: var, final, or const?)",
          en: "Decision table: var, final, or const?",
        },
        headers: {
          ar: ["حالة القيمة", "اختر", "مثال"],
          en: ["Value situation", "Choose", "Example"],
        },
        rows: [
          {
            cellsAr: ["ثابتة حرفيًا قبل التشغيل", "const", "const lessons = 21"],
            cellsEn: [
              "Literally fixed before running",
              "const",
              "const lessons = 21",
            ],
          },
          {
            cellsAr: [
              "تُحسب مرة وقت التشغيل ثم تثبت",
              "final",
              "final name = readName()",
            ],
            cellsEn: [
              "Computed once at runtime, then fixed",
              "final",
              "final name = readName()",
            ],
          },
          {
            cellsAr: [
              "ستتغير أثناء عمل البرنامج",
              "var أو نوع صريح",
              "var score = 0",
            ],
            cellsEn: [
              "Will change while the program runs",
              "var or explicit type",
              "var score = 0",
            ],
          },
          {
            cellsAr: [
              "تريد نوعًا أوسع من القيمة الأولى",
              "نوع صريح",
              "num price = 10",
            ],
            cellsEn: [
              "You want a type wider than the first value",
              "Explicit type",
              "num price = 10",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ظن أن var تعني بلا نوع",
          en: "Thinking var means untyped",
        },
        body: {
          ar: "var ليست dynamic؛ النوع يُستنتج من أول قيمة ويثبت، وأي إسناد مخالف خطأ ترجمة. النوع المتغير فعلًا هو dynamic النادرة، وسنرى لماذا نتجنبها.",
          en: "var is not dynamic; the type is inferred from the first value and fixed, and any mismatched assignment is a compile error. Truly variable typing is the rare dynamic — we will see why to avoid it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "القسمة / تنتج double دائمًا",
          en: "Division / always yields double",
        },
        body: {
          ar: "7 / 2 تساوي 3.5 لا 3. للقسمة الصحيحة استخدم ~/، وإسناد ناتج / إلى int يشتكي منه المترجم. من أكثر أخطاء المبتدئين تكرارًا.",
          en: "7 / 2 equals 3.5, not 3. For integer division use ~/; assigning a / result to an int makes the compiler complain. One of the most repeated beginner errors.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "إعلان كل شيء var",
          en: "Declaring everything var",
        },
        body: {
          ar: "شيفرة كلها var تخفي نيتك. ابدأ بـconst ثم final، واجعل var إشارة واضحة أن القيمة ستتغير؛ قارئ شيفرتك سيشكرك.",
          en: "All-var code hides your intent. Start with const, then final, and let var clearly signal that the value will change; your reader will thank you.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فاتورة صغيرة",
          en: "Exercise 1: a small invoice",
        },
        prompt: {
          ar: "احسب فاتورة: سعر وحدة وكمية وخصم نسبة، واطبع الإجمالي قبل الخصم وبعده منسقًا برقمين عشريين، مستخدمًا const وfinal وvar في مواضعها الصحيحة.",
          en: "Compute an invoice: unit price, quantity, discount fraction; print totals before and after discount to two decimals, using const, final, and var in their right places.",
        },
        requirements: {
          ar: [
            "const لقيمة ثابتة واحدة على الأقل",
            "final لقيم محسوبة مرة",
            "تنسيق برقمين عشريين",
          ],
          en: [
            "const for at least one fixed value",
            "final for once-computed values",
            "Two-decimal formatting",
          ],
        },
        hint: {
          ar: "الإجمالي بعد الخصم = قبل × (1 - النسبة).",
          en: "After = before × (1 − fraction).",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  const discountRate = 0.15;\n  final unitPrice = 120.0;\n  var quantity = 2;\n  final before = unitPrice * quantity;\n  final after = before * (1 - discountRate);\n  print('قبل الخصم: ${before.toStringAsFixed(2)}');\n  print('بعد الخصم: ${after.toStringAsFixed(2)}');\n}",
          explanation: {
            ar: "نسبة الخصم const لأنها ثابتة حرفيًا، والأسعار والإجماليات final لأنها تُحسب مرة، والكمية var لأنها قد تتغير.",
            en: "The discount rate is const because it is literally fixed, prices and totals are final because computed once, and quantity is var because it may change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحويلات آمنة",
          en: "Exercise 2: safe conversions",
        },
        prompt: {
          ar: "حوّل النصوص '25' و'3.5' و'hello' إلى أرقام بطرق آمنة لا تنهار، واطبع النتائج.",
          en: "Convert the strings '25', '3.5', and 'hello' to numbers safely without crashing, printing each result.",
        },
        requirements: {
          ar: ["استخدام tryParse لا parse", "طباعة null عند الفشل دون انهيار"],
          en: [
            "Use tryParse, not parse",
            "Print null on failure without crashing",
          ],
        },
        hint: {
          ar: "int.tryParse وdouble.tryParse تُرجعان null عند الفشل.",
          en: "int.tryParse and double.tryParse return null on failure.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  print(int.tryParse('25'));\n  print(double.tryParse('3.5'));\n  print(int.tryParse('hello'));\n}",
          explanation: {
            ar: "الأولى 25 والثانية 3.5 والثالثة null؛ برنامجك يعمل للنهاية بدل الانهيار عند أول إدخال فاسد.",
            en: "The first is 25, the second 3.5, the third null; your program runs to the end instead of crashing on the first bad input.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأنواع ثابتة لكن مستنتجة: var age = 25 يجعل age من نوع int نهائيًا.",
      "const لثابت الترجمة، وfinal لثابت التشغيل، وvar لما يتغير فعلًا — بهذا الترتيب.",
      "/ تعطي double دائمًا و~/ قسمة صحيحة؛ و== تقارن المحتوى.",
      "tryParse الآمنة تُرجع null بدل الانهيار، تمهيدًا لسلامة null التالية.",
    ],
    takeawaysEn: [
      "Types are static but inferred: var age = 25 makes age an int permanently.",
      "const for compile-time constants, final for runtime constants, var for what truly changes — in that order.",
      "/ always yields double and ~/ is integer division; == compares content.",
      "Safe tryParse returns null instead of crashing, paving the way for null safety.",
    ],
    glossary: [
      {
        term: "Type inference",
        termAr: "استنتاج النوع",
        definition: {
          ar: "أن يستنتج المترجم نوع المتغير من قيمته الأولى دون كتابته صراحة.",
          en: "The compiler deducing a variable's type from its first value without you writing it.",
        },
      },
      {
        term: "final",
        termAr: "ثابت وقت التشغيل",
        definition: {
          ar: "متغير يُسند مرة واحدة وقت التشغيل ثم لا يتغير إسناده.",
          en: "A variable assigned once at runtime whose assignment then never changes.",
        },
      },
      {
        term: "const",
        termAr: "ثابت وقت الترجمة",
        definition: {
          ar: "قيمة معلومة حرفيًا قبل التشغيل، مشتركة قانونيًا في الذاكرة.",
          en: "A value literally known before running, canonicalized in memory.",
        },
      },
      {
        term: "num",
        termAr: "النوع العددي العام",
        definition: {
          ar: "الأب المشترك لـint وdouble، يقبل كليهما.",
          en: "The common parent of int and double, accepting both.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  const course = 'Dart من الصفر';\n  final student = 'سارة';\n  var progress = 2;\n  var total = 21;\n  print('$student في $course: $progress/$total');\n  print('النسبة: ${(progress / total * 100).toStringAsFixed(1)}%');\n}",
    quiz: [
      {
        questionAr: "ماذا يحدث عند var age = 25; ثم age = 'خمسة وعشرون';؟",
        questionEn:
          "What happens with var age = 25; then age = 'twenty-five';?",
        optionsAr: [
          "يعمل ويصبح age نصًا",
          "خطأ ترجمة لأن age استُنتج int وثبت نوعه",
          "ينهار وقت التشغيل فقط",
          "يُحذف المتغير",
        ],
        optionsEn: [
          "It works and age becomes text",
          "A compile error because age was inferred as int and its type is fixed",
          "It crashes only at runtime",
          "The variable is deleted",
        ],
        answer: 1,
        explanationAr: "الاستنتاج يثبّت النوع؛ var ليست بلا نوع.",
        explanationEn: "Inference fixes the type; var is not untyped.",
      },
      {
        questionAr: "أي إعلان صحيح لقيمة وقت الآن؟",
        questionEn: "Which declaration is correct for the current time?",
        optionsAr: [
          "const now = DateTime.now()",
          "const now = 'الآن' ثم تغييرها",
          "final now = DateTime.now()",
          "var now بلا قيمة ثم const",
        ],
        optionsEn: [
          "const now = DateTime.now()",
          "const now = 'now' then change it",
          "final now = DateTime.now()",
          "var now with no value then const",
        ],
        answer: 2,
        explanationAr: "الآن تُعرف وقت التشغيل فقط، فهي final لا const.",
        explanationEn:
          "Now is known only at runtime, so it is final, not const.",
      },
      {
        questionAr: "ما ناتج 7 / 2 و7 ~/ 2 في Dart؟",
        questionEn: "What are 7 / 2 and 7 ~/ 2 in Dart?",
        optionsAr: ["3 و3.5", "3 و3", "3.5 و3.5", "3.5 و3"],
        optionsEn: ["3 and 3.5", "3 and 3", "3.5 and 3.5", "3.5 and 3"],
        answer: 3,
        explanationAr: "/ قسمة عشرية دائمًا، و~/ قسمة صحيحة تحذف الكسر.",
        explanationEn:
          "/ is always decimal division; ~/ is integer division discarding the fraction.",
      },
      {
        questionAr: "لماذا تفضّل int.tryParse على int.parse لإدخال المستخدم؟",
        questionEn: "Why prefer int.tryParse over int.parse for user input?",
        optionsAr: [
          "تُرجع null عند الفشل بدل رمي استثناء ينهار به البرنامج",
          "أسرع دائمًا بعشر مرات",
          "تحوّل النصوص العربية لأرقام",
          "لا تحتاج وسيطًا",
        ],
        optionsEn: [
          "It returns null on failure instead of throwing and crashing the program",
          "It is always ten times faster",
          "It converts Arabic words to numbers",
          "It needs no argument",
        ],
        answer: 0,
        explanationAr:
          "إدخال المستخدم قد يكون فاسدًا؛ null المعلنة تُعالج بهدوء.",
        explanationEn:
          "User input may be invalid; a declared null is handled calmly.",
      },
    ],
  },
  {
    slug: "dart-null-safety-deep",
    titleAr: "سلامة null بعمق: ? و! و?. وlate وrequired (Null Safety in Depth)",
    titleEn: "Null safety in depth: ?, !, ?., late, and required",
    summaryAr:
      "قلب Dart الحديثة: أنواع لا تقبل null افتراضيًا، وإعلان الغياب بـ?، والتعامل الآمن بـ?. و?? و??=، وخطورة !، ومواضع late وrequired الصحيحة.",
    summaryEn:
      "The heart of modern Dart: types that reject null by default, declaring absence with ?, safe handling with ?. ?? and ??=, the danger of !, and the right places for late and required.",
    duration: "95 دقيقة",
    source: "https://dart.dev/null-safety",
    prerequisitesAr: ["المتغيرات والأنواع والاستنتاج من الدرس السابق."],
    prerequisitesEn: [
      "Variables, types, and inference from the previous lesson.",
    ],
    objectivesAr: [
      "شرح سلامة null الصارمة ولماذا تمنع فئة كاملة من الأعطال وقت الترجمة.",
      "إعلان أنواع قابلة لـnull بـ? والتعامل معها بـ?. و?? و??= وفحص null والترقية النوعية.",
      "استخدام ! بوعي كامل بخطرها ومتى تكون مبررة ومتى تكون كسلًا خطيرًا.",
      "استخدام late لتهيئة مؤجلة مضمونة وrequired لمعاملات مسماة إلزامية.",
      "تصميم واجهات تجعل الغياب قرارًا معلنًا لا مفاجأة وقت التشغيل.",
    ],
    objectivesEn: [
      "Explain sound null safety and why it prevents a whole class of crashes at compile time.",
      "Declare nullable types with ? and handle them with ?., ??, ??=, null checks, and type promotion.",
      "Use ! with full awareness of its danger, and when it is justified versus dangerous laziness.",
      "Use late for guaranteed deferred initialization and required for mandatory named parameters.",
      "Design APIs that make absence a declared decision, not a runtime surprise.",
    ],
    explanationAr: [
      "في لغات كثيرة أي متغير قد يحمل null فجأة، فتنهار البرامج عند استعمال قيمة غائبة — خطأ المليار دولار الشهير. Dart الحديثة قلبت الافتراضي: String name لا تقبل null أصلًا، والمترجم يرفض name = null قبل التشغيل. إن كانت القيمة قد تغيب فعلًا أعلنت ذلك صراحة: String? nickname تعني «نص أو غياب»، وعندها يجبرك المترجم على معالجة الغياب قبل أي استعمال. هذه السلامة صارمة (Sound): إن قال المترجم إن قيمة ليست null، فهي ليست null حقًا وقت التشغيل.",
      "أدوات التعامل الآمن: ?. تستدعي الخاصية فقط إن وُجدت القيمة وإلا تُرجع null بهدوء، و?? تعطي بديلًا عند الغياب، و??= تسند فقط إن كان المتغير null. وفحص if (x != null) يرقّي النوع داخل الفرع (Type Promotion) فيصبح x أكيدًا دون علامات. هذه الأدوات الأربع تغطي أغلب حالاتك اليومية بأمان كامل.",
      "علامة ! عامل التأكيد: تقول للمترجم «ثق بي» فيسكت، لكن إن أخطأت انهار البرنامج وقت التشغيل عند هذا السطر. مبررة حين تعرف من منطق موثق لا يراه المترجم أن القيمة موجودة؛ وانتشارها رائحة تصميم سيئ كان حله فحصًا أو ?? أو إعادة تصميم. وتكمل الصورة late (تهيئة مؤجلة مضمونة قبل الاستعمال، على مسؤوليتك) وrequired (معامل مسمى إلزامي يفرضه المترجم على المستدعي)، وستراهما في كل شيفرة Flutter تقريبًا.",
    ],
    explanationEn: [
      "In many languages any variable may suddenly hold null, and programs crash when using an absent value — the famous billion-dollar mistake. Modern Dart flipped the default: String name cannot hold null at all, and the compiler rejects name = null before running. If a value may genuinely be absent, you declare it explicitly: String? nickname means 'text or absence', and then the compiler forces you to handle the absence before any use. This safety is sound: if the compiler says a value is not null, it truly is not null at runtime.",
      "The safe-handling tools: ?. calls the property only if the value exists, otherwise quietly returns null; ?? supplies a fallback when absent; ??= assigns only if the variable is null. And an if (x != null) check promotes the type inside the branch, making x definite with no marks. These four tools cover most daily cases with complete safety.",
      "The ! operator is the null assertion: it tells the compiler 'trust me' and silences it, but if you are wrong the program crashes at runtime on that line. It is justified when documented logic the compiler cannot see guarantees presence; scattered ! is a design smell whose answer was a check, ??, or a redesign. Completing the picture: late (deferred initialization guaranteed before use, on your responsibility) and required (a mandatory named parameter the compiler enforces on callers) — you will see both in almost all Flutter code.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مستخدم له اسم أكيد ولقب قد يغيب. شغّل المثال، ثم أعطِ اللقب قيمة ولاحظ تغير السطرين.",
          ],
          en: [
            "A user with a definite name and a nickname that may be absent. Run the example, then give the nickname a value and watch both lines change.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  String name = 'سارة';\n  String? nickname;\n  print('الاسم: $name');\n  print('اللقب: ${nickname ?? 'لا يوجد لقب'}');\n  print('طول اللقب: ${nickname?.length}');\n}",
          explanation: {
            ar: "(1) main. (2) String name نوع لا يقبل null وقيمته موجودة. (3) String? nickname قابل لـnull بلا قيمة ابتدائية فيبدأ null. (4) طباعة الاسم الأكيد. (5) ?? تعطي البديل لأن nickname غائب. (6) ?.length تُرجع null بهدوء بدل الانهيار. جرّب nickname = 'سوسو' قبل الطباعة وسترى القيم الحقيقية.",
            en: "(1) main. (2) String name is non-nullable with a present value. (3) String? nickname is nullable with no initial value, starting as null. (4) Print the definite name. (5) ?? supplies the fallback because nickname is absent. (6) ?.length quietly returns null instead of crashing. Try nickname = 'Soso' before printing to see real values.",
          },
          expectedOutput: "الاسم: سارة\nاللقب: لا يوجد لقب\nطول اللقب: null",
        },
      },
      {
        title: {
          ar: "الترقية النوعية و??= (Type promotion and ??=)",
          en: "Type promotion and ??=",
        },
        paragraphs: {
          ar: [
            "فحص if (x != null) يجعل x أكيدة داخل الفرع دون ! ودون ?. الترقية تعمل مع المتغيرات المحلية بسلاسة؛ مع خصائص الأصناف قد تحتاج نسخها لمتغير محلي أولًا. و??= للتهيئة الكسولة: config ??= loadConfig() تحمّل أول مرة فقط. نمط مهني: عالج الغياب عند حدود برنامجك (إدخال، شبكة، JSON) واجعل قلب شيفرتك أنواعًا أكيدة فقط.",
          ],
          en: [
            "An if (x != null) check makes x definite inside the branch with no ! and no ?. Promotion works smoothly with locals; class fields may need copying to a local first. And ??= suits lazy initialization: config ??= loadConfig() loads only the first time. Professional pattern: resolve absence at your program's boundaries (input, network, JSON) and let core code use definite types only.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  String? city;\n  city ??= 'القاهرة';\n  if (city != null) {\n    print('المدينة $city وطولها ${city.length}');\n  }\n  String? bio;\n  print(bio?.toUpperCase() ?? 'لا توجد نبذة');\n}",
          explanation: {
            ar: "(1) main. (2) city قابلة لـnull وتبدأ غائبة. (3) ??= تسند القاهرة لأنها null؛ لو وُجدت لبقيت. (4) فحص != null يرقّي city داخل الفرع. (5) city.length مباشرة دون ?. بفضل الترقية. (6) إغلاق الفرع. (7) bio غائبة. (8) ?.toUpperCase() تُرجع null فتتدخل ?? بالبديل. تركيب ?. مع ?? نمط يومي ذهبي.",
            en: "(1) main. (2) city is nullable and starts absent. (3) ??= assigns Cairo because it is null; had it existed it would stay. (4) The != null check promotes city inside the branch. (5) city.length directly with no ?. thanks to promotion. (6) Close the branch. (7) bio is absent. (8) ?.toUpperCase() returns null, so ?? supplies the fallback. Combining ?. with ?? is a golden daily pattern.",
          },
          expectedOutput: "المدينة القاهرة وطولها 7\nلا توجد نبذة",
        },
      },
      {
        title: {
          ar: "late وrequired بمسؤولية (late and required responsibly)",
          en: "late and required responsibly",
        },
        paragraphs: {
          ar: [
            "late وعد بأن التهيئة ستحدث قبل الاستعمال: مناسبة لقيم تُبنى في مرحلة إعداد لاحقة، وخطيرة إن نسيت الوعد. وrequired تنقل الإلزام لوقت الترجمة: من ينسى معاملًا مطلوبًا يرى خطأ فورًا. في Flutter سترى required في منشئات الودجتات وlate في حالة الودجتات ذات الحالة باستمرار.",
          ],
          en: [
            "late promises initialization before use: right for values built in a later setup phase, dangerous if you forget the promise. required moves obligation to compile time: whoever forgets a required argument sees an error immediately. In Flutter you will constantly see required in widget constructors and late in stateful widget state.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "late String appTitle;\n\nvoid greet({required String name, String? title}) {\n  print('أهلًا ${title ?? ''} $name'.trim());\n}\n\nvoid main() {\n  appTitle = 'أكاديمية سند';\n  print(appTitle);\n  greet(name: 'سارة');\n  greet(name: 'عمر', title: 'أستاذ');\n}",
          explanation: {
            ar: "(1) late String appTitle إعلان بلا تهيئة فورية، وعد بالتهيئة قبل الاستعمال. (2) سطر فارغ. (3) greet بمعامل مسمى إلزامي required name واختياري قابل لـnull هو title. (4) طباعة بـ?? لفراغ عند غياب اللقب وtrim للمسافة الزائدة. (5) إغلاق الدالة. (6) main. (7) تهيئة appTitle تنفيذًا للوعد. (8) طباعتها بأمان. (9) استدعاء بلا لقب. (10) استدعاء بلقب. احذف name من استدعاء وسترى خطأ ترجمة فوريًا.",
            en: "(1) late String appTitle declares without immediate initialization, a promise to initialize before use. (2) Blank line. (3) greet with required named name and optional nullable title. (4) Print with ?? for empty when title is absent and trim for the extra space. (5) Close the function. (6) main. (7) Initialize appTitle, keeping the promise. (8) Print it safely. (9) Call without a title. (10) Call with a title. Delete name from a call and see an instant compile error.",
          },
          expectedOutput: "أكاديمية سند\nأهلًا سارة\nأهلًا أستاذ عمر",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي أداة null تستخدم؟ (Decision table: which null tool?)",
          en: "Decision table: which null tool?",
        },
        headers: {
          ar: ["الموقف", "الأداة", "مثال"],
          en: ["Situation", "Tool", "Example"],
        },
        rows: [
          {
            cellsAr: ["قيمة قد تغيب فعلًا", "إعلان ?", "String? nickname"],
            cellsEn: [
              "A value may genuinely be absent",
              "Declare ?",
              "String? nickname",
            ],
          },
          {
            cellsAr: ["استعمال خاصية إن وُجدت", "?.", "nickname?.length"],
            cellsEn: ["Use a property if present", "?.", "nickname?.length"],
          },
          {
            cellsAr: ["بديل عند الغياب", "??", "nickname ?? 'بدون لقب'"],
            cellsEn: [
              "A fallback when absent",
              "??",
              "nickname ?? 'no nickname'",
            ],
          },
          {
            cellsAr: ["تهيئة كسولة مرة واحدة", "??=", "config ??= load()"],
            cellsEn: [
              "One-time lazy initialization",
              "??=",
              "config ??= load()",
            ],
          },
          {
            cellsAr: [
              "منطق معقد عند الوجود",
              "فحص وترقية",
              "if (x != null) { ... }",
            ],
            cellsEn: [
              "Complex logic when present",
              "Check and promotion",
              "if (x != null) { ... }",
            ],
          },
          {
            cellsAr: [
              "يقين موثق لا يراه المترجم",
              "! بحذر",
              "map['id']! // موجود دائمًا",
            ],
            cellsEn: [
              "Documented certainty the compiler cannot see",
              "! carefully",
              "map['id']! // always present",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إفراط ! لإسكات المترجم",
          en: "Sprinkling ! to silence the compiler",
        },
        body: {
          ar: "كل ! دين قد ينفجر وقت التشغيل أمام المستخدم. إن كثرت، فالمشكلة في تصميم الأنواع لا المترجم: أعد الصياغة بفحص أو ?? أو نوع أكيد.",
          en: "Every ! is a debt that may explode at runtime in front of the user. If they multiply, the problem is your type design, not the compiler: rework with a check, ??, or a definite type.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "late بلا ضمان تهيئة",
          en: "late with no initialization guarantee",
        },
        body: {
          ar: "late تنقل الخطأ من الترجمة إلى التشغيل؛ إن لم تتيقن من ترتيب التهيئة فالنوع القابل لـnull مع فحص صريح أصدق وأأمن.",
          en: "late moves the error from compile time to runtime; if unsure of initialization order, a nullable type with an explicit check is more honest and safer.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "جعل كل شيء قابلًا لـnull احتياطًا",
          en: "Making everything nullable just in case",
        },
        body: {
          ar: "? في كل مكان تعني فحوصًا في كل مكان. اسأل: هل تغيب القيمة حقًا في منطق العمل؟ إن لا، فالنوع الأكيد توثيق وحماية معًا.",
          en: "? everywhere means checks everywhere. Ask: does the value truly absent itself in the business logic? If not, the definite type is both documentation and protection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ملف مستخدم آمن",
          en: "Exercise 1: a safe user profile",
        },
        prompt: {
          ar: "اكتب دالة تطبع اسمًا أكيدًا وبريدًا ومدينة اختياريين ببدائل واضحة عند الغياب، دون ! إطلاقًا.",
          en: "Write a function printing a definite name plus optional email and city with clear fallbacks, without ! at all.",
        },
        requirements: {
          ar: [
            "لا ! في الحل",
            "استخدام ?? مرة على الأقل",
            "استدعاءان بقيم كاملة وناقصة",
          ],
          en: [
            "No ! in the solution",
            "Use ?? at least once",
            "Two calls, full and missing values",
          ],
        },
        hint: {
          ar: "required للاسم و? للاختياريين.",
          en: "required for the name, ? for the two optionals.",
        },
        solution: {
          language: "dart",
          code: "void profile({required String name, String? email, String? city}) {\n  print('الاسم: $name');\n  print('البريد: ${email ?? 'غير مسجل'}');\n  print('المدينة: ${city ?? 'غير معروفة'}');\n}\n\nvoid main() {\n  profile(name: 'سارة', email: 'sara@example.com');\n  profile(name: 'عمر', city: 'عمّان');\n}",
          explanation: {
            ar: "الاسم إلزامي بـrequired، والاختياريان بـ?? فلا انهيار ولا !، والمخرجات واضحة في الحالتين.",
            en: "The name is mandatory via required, the optionals handled with ?? — no crash, no !, clear output in both cases.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعدادات كسولة",
          en: "Exercise 2: lazy settings",
        },
        prompt: {
          ar: "حاكِ إعدادات تُحمَّل مرة واحدة بـ??= مع عداد يثبت أن التحميل حدث مرة رغم استدعاءين.",
          en: "Simulate settings loaded once via ??= with a counter proving loading happened once despite two calls.",
        },
        requirements: {
          ar: ["استخدام ??=", "عداد تحميل يبقى 1"],
          en: ["Use ??=", "Load counter stays 1"],
        },
        hint: {
          ar: "عداد خارجي يزيد داخل التحميل فقط.",
          en: "An external counter incremented only inside loading.",
        },
        solution: {
          language: "dart",
          code: "String? _settings;\nvar loads = 0;\n\nString settings() {\n  return _settings ??= () {\n    loads++;\n    return 'الوضع الليلي: مفعّل';\n  }();\n}\n\nvoid main() {\n  print(settings());\n  print(settings());\n  print('عدد مرات التحميل: $loads');\n}",
          explanation: {
            ar: "أول استدعاء يحمّل ويسند بـ??=، والثاني يجد القيمة موجودة فيعيدها دون تحميل؛ العداد يبقى 1.",
            en: "The first call loads and assigns via ??=, the second finds the value present and returns it without loading; the counter stays 1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الافتراضي: لا null. الغياب يُعلن بـ? ويُعالج قبل الاستعمال إجباريًا.",
      "?. و?? و??= والفحص مع الترقية تغطي أغلب الحالات بأمان كامل.",
      "! تأكيد خطير: مبرر موثق نادرًا، وكسل خطير غالبًا.",
      "late وعد تهيئة مؤجلة، وrequired إلزام وقت الترجمة للمعاملات المسماة.",
    ],
    takeawaysEn: [
      "The default: no null. Absence is declared with ? and must be handled before use.",
      "?., ??, ??=, and check-with-promotion cover most cases with complete safety.",
      "! is a dangerous assertion: rarely documented justification, usually dangerous laziness.",
      "late is a deferred-initialization promise; required is compile-time obligation for named parameters.",
    ],
    glossary: [
      {
        term: "Sound null safety",
        termAr: "سلامة null الصارمة",
        definition: {
          ar: "ضمان أن ما يقول المترجم إنه ليس null لا يكون null وقت التشغيل أبدًا.",
          en: "The guarantee that what the compiler says is not null never is null at runtime.",
        },
      },
      {
        term: "Nullable type",
        termAr: "نوع قابل لـnull",
        definition: {
          ar: "نوع بعلامة ? يقبل قيمة من نوعه أو الغياب null.",
          en: "A type with ? accepting a value of its type or the absence null.",
        },
      },
      {
        term: "Type promotion",
        termAr: "الترقية النوعية",
        definition: {
          ar: "معرفة المترجم بعد فحص != null أن القيمة موجودة داخل الفرع.",
          en: "The compiler knowing after a != null check that the value exists inside the branch.",
        },
      },
      {
        term: "late",
        termAr: "تهيئة مؤجلة",
        definition: {
          ar: "إعلان غير قابل لـnull ستُهيئه قبل أول استعمال على مسؤوليتك.",
          en: "A non-nullable declaration you will initialize before first use, on your responsibility.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  String name = 'سارة';\n  String? photoUrl;\n  var avatar = photoUrl ?? 'assets/default.png';\n  print('$name تستخدم الصورة: $avatar');\n}",
    quiz: [
      {
        questionAr: "ماذا يعني إعلان String? nickname؟",
        questionEn: "What does String? nickname mean?",
        optionsAr: [
          "نص أكيد دائمًا",
          "قائمة نصوص",
          "نص أو غياب null، ويجب معالجة الغياب قبل الاستعمال",
          "نص لا يمكن تغييره",
        ],
        optionsEn: [
          "Always definite text",
          "A list of strings",
          "Text or null absence, and absence must be handled before use",
          "Unchangeable text",
        ],
        answer: 2,
        explanationAr: "? تعلن الغياب المحتمل وتجبرك على معالجته.",
        explanationEn:
          "? declares possible absence and forces you to handle it.",
      },
      {
        questionAr: "ما ناتج nickname?.length حين nickname تساوي null؟",
        questionEn: "What is nickname?.length when nickname is null?",
        optionsAr: [
          "انهيار وقت التشغيل",
          "صفر دائمًا",
          "خطأ ترجمة",
          "null بهدوء دون انهيار",
        ],
        optionsEn: [
          "A runtime crash",
          "Always zero",
          "A compile error",
          "null quietly, no crash",
        ],
        answer: 3,
        explanationAr: "?. تستدعي فقط عند الوجود وتُرجع null عند الغياب.",
        explanationEn:
          "?. calls only when present and returns null when absent.",
      },
      {
        questionAr: "متى تكون ! مبررة؟",
        questionEn: "When is ! justified?",
        optionsAr: [
          "حين تعرف من منطق موثق لا يراه المترجم أن القيمة موجودة حتمًا",
          "كلما اشتكى المترجم",
          "في بداية كل دالة",
          "بدلًا عن required دائمًا",
        ],
        optionsEn: [
          "When documented logic the compiler cannot see guarantees presence",
          "Whenever the compiler complains",
          "At the start of every function",
          "Always instead of required",
        ],
        answer: 0,
        explanationAr: "! دين خطير؛ تبريرها يقين موثق لا إسكات المترجم.",
        explanationEn:
          "! is dangerous debt; its justification is documented certainty, not silencing the compiler.",
      },
      {
        questionAr: "ما الفرق بين late وrequired؟",
        questionEn: "What is the difference between late and required?",
        optionsAr: [
          "هما الشيء نفسه",
          "late وعد تهيئة مؤجلة لمتغير، وrequired إلزام معامل مسمى على المستدعي",
          "late للمعاملات وrequired للمتغيرات",
          "كلاهما يمنع null وقت الترجمة تمامًا",
        ],
        optionsEn: [
          "They are the same thing",
          "late promises deferred initialization of a variable; required obliges callers to pass a named parameter",
          "late is for parameters and required for variables",
          "Both fully prevent null at compile time",
        ],
        answer: 1,
        explanationAr:
          "late مسؤوليتك أنت، وrequired مسؤولية المستدعي يفرضها المترجم.",
        explanationEn:
          "late is your responsibility; required is the caller's, enforced by the compiler.",
      },
    ],
  },
  {
    slug: "dart-control-flow-loops",
    titleAr:
      "التحكم والحلقات: الشروط وswitch والتكرار (Control Flow and Loops)",
    titleEn: "Control flow and loops: conditions, switch, and iteration",
    summaryAr:
      "if وelse والتعبير الشرطي، وswitch الحديثة بتعبيرات وأنماط، وحلقات for وwhile وdo-while وfor-in، وbreak وcontinue بمسؤولية.",
    summaryEn:
      "if/else and the conditional expression, modern switch expressions with patterns, for, while, do-while, and for-in loops, and responsible break and continue.",
    duration: "90 دقيقة",
    source: "https://dart.dev/language/branches",
    prerequisitesAr: ["المتغيرات والأنواع وسلامة null من الدرسين السابقين."],
    prerequisitesEn: [
      "Variables, types, and null safety from the previous lessons.",
    ],
    objectivesAr: [
      "كتابة شروط if وelse if وelse بترتيب من الأخص إلى الأعم.",
      "استخدام التعبير الشرطي ?: وswitch تعبيرًا وجملة بأنماط حديثة.",
      "اختيار الحلقة المناسبة: for بعدّاد وfor-in للمجموعات وwhile وdo-while لشرط.",
      "استخدام break وcontinue دون تحويل الحلقة إلى متاهة.",
      "تتبع تنفيذ حلقة يدويًا وتوقع مخرجاتها قبل التشغيل.",
    ],
    objectivesEn: [
      "Write if, else if, and else chains ordered from most specific to most general.",
      "Use the ?: conditional expression and switch as both statement and expression with modern patterns.",
      "Choose the right loop: counted for, for-in for collections, while and do-while for conditions.",
      "Use break and continue without turning a loop into a maze.",
      "Trace a loop's execution by hand and predict its output before running.",
    ],
    explanationAr: [
      "شروط Dart صارمة النوع: شرط if يجب أن يكون bool حقيقيًا، فلا أرقام صادقة ضمنيًا؛ if (score) خطأ ترجمة والصواب if (score > 0). ترتيب الفروع من الأخص إلى الأعم قاعدة ذهبية: افحص >= 90 قبل >= 60 وإلا ابتلع الفرع العام كل الحالات. والتعبير الشرطي condition ? a : b يختار قيمة في سطر واحد، مثالي للإسنادات القصيرة وقبيح إن تداخل بعمق.",
      "switch الحديثة قفزت جيلًا: تعبير يُرجع قيمة، بأنماط (Patterns) وحراس when، والمترجم يتحقق من شمول الحالات (Exhaustiveness) فينبهك إن نسيت حالة. switch (score) { >= 90 => 'ممتاز', >= 60 => 'ناجح', _ => 'مراجعة' } جدول قرار كامل يُسند لمتغير. سنعمق الأنماط في درسها، لكنك ستستعمل switch التعبيرية من اليوم.",
      "الحلقات أربع: for بعدّاد حين تعرف العدد أو تحتاج الفهرس، وfor-in حين تمر على عناصر مجموعة دون فهرس (الأكثر استعمالًا)، وwhile حين يتوقف التكرار على شرط يُفحص قبل كل مرة، وdo-while حين يجب تنفيذ الجسم مرة على الأقل. وbreak تخرج فورًا وcontinue تتخطى للتكرار التالي؛ مشروعان عند البحث أو تخطي الفاسد، وكثرتهما علامة إعادة هيكلة. تتبع حلقتك يدويًا بثلاث قيم: الأولى والأخيرة وحدية.",
    ],
    explanationEn: [
      "Dart conditions are strictly typed: an if condition must be a real bool — no implicit truthy numbers; if (score) is a compile error, if (score > 0) is correct. Ordering branches most specific first is a golden rule: check >= 90 before >= 60 or the general branch swallows every case. The conditional expression condition ? a : b picks a value in one line, ideal for short assignments, ugly when deeply nested.",
      "Modern switch jumped a generation: an expression returning a value, with patterns and when guards, and the compiler checks exhaustiveness, warning if you forget a case. switch (score) { >= 90 => 'excellent', >= 60 => 'pass', _ => 'review' } is a complete decision table assigned to a variable. We will deepen patterns in their lesson, but you will use switch expressions from today.",
      "Four loops: counted for when you know the count or need the index, for-in when walking collection elements without an index (the most used), while when repetition depends on a condition checked before each pass, and do-while when the body must run at least once. break exits immediately and continue skips to the next iteration; both legitimate for searching or skipping invalid values, and many of them signal restructuring. Trace your loop by hand with three values: first, last, and an edge case.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تقدير درجة بسلسلة شروط مرتبة من الأخص إلى الأعم. غيّر الدرجة إلى 55 ثم 95 ولاحظ الفرع المختار.",
          ],
          en: [
            "Grading a score with a condition chain ordered most specific first. Change the score to 55 then 95 and watch which branch is chosen.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var score = 78;\n  String grade;\n  if (score >= 90) {\n    grade = 'ممتاز';\n  } else if (score >= 60) {\n    grade = 'ناجح';\n  } else {\n    grade = 'يحتاج مراجعة';\n  }\n  print('الدرجة $score: $grade');\n}",
          explanation: {
            ar: "(1) main. (2) score درجة عددية. (3) إعلان grade نصًا يُسند في كل فرع. (4) فحص الأخص أولًا: 90 فأكثر. (5) إسناد ممتاز. (6) وإلا فحص 60 فأكثر. (7) إسناد ناجح، فرعنا لأن 78 بين 60 و89. (8) وإلا الباقي. (9) إسناد يحتاج مراجعة. (10) إغلاق السلسلة. (11) طباعة النتيجة. لو فحصت 60 أولًا لما وصلت 95 إلى ممتاز أبدًا.",
            en: "(1) main. (2) score is a numeric grade. (3) Declare grade as text assigned in every branch. (4) Check most specific first: 90 or more. (5) Assign excellent. (6) Else check 60 or more. (7) Assign pass — our branch, since 78 is between 60 and 89. (8) Else the rest. (9) Assign needs review. (10) Close the chain. (11) Print the result. Check 60 first and 95 would never reach excellent.",
          },
          expectedOutput: "الدرجة 78: ناجح",
        },
      },
      {
        title: {
          ar: "switch التعبيرية الحديثة (Modern switch expressions)",
          en: "Modern switch expressions",
        },
        paragraphs: {
          ar: [
            "switch التعبيرية تُرجع قيمة وتتحقق من الشمول، فتختصر سلسلة if إلى جدول قرار مقروء. الأنماط العلائقية مثل >= 90 و_ لما تبقى مثالية للتصنيفات. حين تصنّف قيمة واحدة فكّر switch أولًا؛ وحين تتحقق من شروط مركبة مختلفة فكّر if.",
          ],
          en: [
            "A switch expression returns a value and checks exhaustiveness, compressing an if chain into a readable decision table. Relational patterns like >= 90 and _ for the rest are ideal for classifications. When classifying one value think switch first; when checking compound varied conditions think if.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var score = 92;\n  var grade = switch (score) {\n    >= 90 => 'ممتاز',\n    >= 75 => 'جيد جدًا',\n    >= 60 => 'ناجح',\n    _ => 'يحتاج مراجعة',\n  };\n  print('الدرجة $score: $grade');\n}",
          explanation: {
            ar: "(1) main. (2) score تساوي 92. (3) إسناد grade بنتيجة تعبير switch. (4) نمط >= 90 يطابق أولًا فيُرجع ممتاز. (5) نمط >= 75. (6) نمط >= 60. (7) _ تلتقط كل ما تبقى. (8) إغلاق switch وفاصلة منقوطة للإسناد. (9) طباعة النتيجة. احذف سطر _ وسيشتكي المترجم أن الحالات غير شاملة.",
            en: "(1) main. (2) score is 92. (3) Assign grade from a switch expression. (4) The >= 90 pattern matches first, returning excellent. (5) The >= 75 pattern. (6) The >= 60 pattern. (7) _ catches everything remaining. (8) Close the switch with a semicolon for the assignment. (9) Print the result. Delete the _ line and the compiler complains the cases are not exhaustive.",
          },
          expectedOutput: "الدرجة 92: ممتاز",
        },
      },
      {
        title: {
          ar: "الحلقات في مثال واحد (Loops in one example)",
          en: "Loops in one example",
        },
        paragraphs: {
          ar: [
            "for-in للعناصر، وfor للعدّ والفهرس، وwhile لشرط مجهول العدد. لاحظ كيف تعلن كل حلقة نيتها من شكلها قبل قراءة جسمها.",
          ],
          en: [
            "for-in for elements, for for counting and indexes, while for an unknown-count condition. Notice how each loop declares its intent from its shape before you read its body.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var lessons = ['Dart', 'Null Safety', 'Loops'];\n  for (var lesson in lessons) {\n    print('درس: $lesson');\n  }\n  var total = 0;\n  for (var i = 1; i <= 4; i++) {\n    total += i;\n  }\n  print('مجموع 1..4 = $total');\n  var attempts = 0;\n  while (attempts < 2) {\n    attempts++;\n  }\n  print('محاولات: $attempts');\n}",
          explanation: {
            ar: "(1) main. (2) قائمة دروس. (3) for-in تمر على كل عنصر دون فهرس. (4) طباعة كل درس. (5) إغلاق. (6) total يبدأ صفرًا. (7) for بعدّاد i من 1 إلى 4 وi++ تزيد واحدًا. (8) total += i اختصار الجمع والإسناد. (9) إغلاق. (10) طباعة المجموع 10. (11) attempts صفر. (12) while ما دامت المحاولات أقل من 2. (13) زيادة المحاولات. (14) إغلاق. (15) طباعة 2. تتبع: total تمر 1 ثم 3 ثم 6 ثم 10.",
            en: "(1) main. (2) A list of lessons. (3) for-in walks each element with no index. (4) Print each lesson. (5) Close. (6) total starts at zero. (7) Counted for, i from 1 to 4, i++ adding one. (8) total += i is add-and-assign shorthand. (9) Close. (10) Print sum 10. (11) attempts zero. (12) while attempts below 2. (13) Increment attempts. (14) Close. (15) Print 2. Trace: total goes 1, 3, 6, 10.",
          },
          expectedOutput:
            "درس: Dart\nدرس: Null Safety\nدرس: Loops\nمجموع 1..4 = 10\nمحاولات: 2",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي حلقة أو شرط؟ (Decision table: which loop or branch?)",
          en: "Decision table: which loop or branch?",
        },
        headers: {
          ar: ["الموقف", "اختر", "لماذا"],
          en: ["Situation", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "تصنيف قيمة واحدة لنتائج",
              "switch تعبيرية",
              "جدول قرار شامل يفحصه المترجم",
            ],
            cellsEn: [
              "Classifying one value into outcomes",
              "Switch expression",
              "An exhaustive decision table the compiler checks",
            ],
          },
          {
            cellsAr: [
              "شروط مركبة مختلفة",
              "if / else if",
              "حرية كاملة في كل شرط",
            ],
            cellsEn: [
              "Compound varied conditions",
              "if / else if",
              "Full freedom in each condition",
            ],
          },
          {
            cellsAr: [
              "المرور على عناصر مجموعة",
              "for-in",
              "لا فهرس ولا عدّاد يشتت",
            ],
            cellsEn: [
              "Walking collection elements",
              "for-in",
              "No index or counter to distract",
            ],
          },
          {
            cellsAr: [
              "عدد مرات معروف أو فهرس مطلوب",
              "for بعدّاد",
              "تحكم كامل في البداية والنهاية والخطوة",
            ],
            cellsEn: [
              "Known count or index needed",
              "Counted for",
              "Full control of start, end, and step",
            ],
          },
          {
            cellsAr: [
              "تكرار حتى شرط مجهول العدد",
              "while",
              "الشرط يُفحص قبل كل مرة",
            ],
            cellsEn: [
              "Repeat until an unknown-count condition",
              "while",
              "Condition checked before each pass",
            ],
          },
          {
            cellsAr: [
              "تنفيذ مرة على الأقل حتمًا",
              "do-while",
              "الجسم قبل الشرط",
            ],
            cellsEn: [
              "Must run at least once",
              "do-while",
              "Body before condition",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ترتيب الفروع من العام إلى الخاص",
          en: "Ordering branches general-first",
        },
        body: {
          ar: "فحص >= 60 قبل >= 90 يجعل ممتاز فرعًا ميتًا، والمترجم لا ينبهك لأن المنطق سليم نحويًا. رتّب من الأخص واختبر قيمة حدية لكل فرع.",
          en: "Checking >= 60 before >= 90 makes excellent a dead branch, and the compiler will not warn you because the logic is syntactically fine. Order most specific first and test a boundary value per branch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حلقة while لا تتقدم نحو شرطها",
          en: "A while loop that never approaches its condition",
        },
        body: {
          ar: "إن لم يغيّر الجسم شيئًا في الشرط دارت الحلقة للأبد وجمّدت برنامجك. اسأل قبل أي while: ما الذي يتغير كل مرة ويقرّبني من التوقف؟",
          en: "If the body changes nothing in the condition, the loop spins forever and freezes your program. Before any while ask: what changes each pass and brings me closer to stopping?",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "عدّاد يدوي للمرور على قائمة",
          en: "Manual counters to walk a list",
        },
        body: {
          ar: "عدّاد فهرس لا تحتاجه ضجيج وفرصة خطأ حدود. for-in أقرأ وأأمن، واحتفظ بالعدّاد لمواضع الفهرس الحقيقية.",
          en: "An index counter you do not need is noise and a boundary-error opportunity. for-in is more readable and safer; reserve counters for genuine index needs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جدول ضرب وتصنيف",
          en: "Exercise 1: multiplication and classification",
        },
        prompt: {
          ar: "اطبع جدول ضرب 7 من 1 إلى 5 بحلقة، ثم صنّف عددًا بـswitch تعبيرية إلى صغير/متوسط/كبير بحدود تبررها بتعليق.",
          en: "Print the 7 times table from 1 to 5 with a loop, then classify a number with a switch expression into small/medium/large with boundaries justified in a comment.",
        },
        requirements: {
          ar: ["حلقة بعدّاد لجدول الضرب", "switch تعبيرية شاملة بـ_"],
          en: [
            "A counted loop for the table",
            "An exhaustive switch expression with _",
          ],
        },
        hint: {
          ar: "الأنماط العلائقية تعمل داخل switch التعبيرية.",
          en: "Relational patterns work inside switch expressions.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  for (var i = 1; i <= 5; i++) {\n    print('7 × $i = ${7 * i}');\n  }\n  var n = 42;\n  // الحدود: أقل من 10 صغير، حتى 100 متوسط، فوقها كبير\n  var size = switch (n) {\n    < 10 => 'صغير',\n    <= 100 => 'متوسط',\n    _ => 'كبير',\n  };\n  print('$n عدد $size');\n}",
          explanation: {
            ar: "الحلقة تطبع خمسة أسطر، وswitch تصنّف 42 متوسطًا لأنها لا تطابق < 10 وتطابق <= 100.",
            en: "The loop prints five lines, and switch classifies 42 as medium because it fails < 10 and matches <= 100.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بحث مع break وتخطٍّ مع continue",
          en: "Exercise 2: search with break, skip with continue",
        },
        prompt: {
          ar: "في قائمة درجات، اطبع الناجحة فقط متخطيًا الراسبة بـcontinue، وتوقف كليًا عند أول 100 بـbreak مع رسالة.",
          en: "In a list of scores, print only passing ones skipping failures with continue, and stop entirely at the first 100 with break and a message.",
        },
        requirements: {
          ar: ["continue للتخطي وbreak للتوقف", "ترتيب الفحوص صحيح منطقيًا"],
          en: [
            "continue to skip, break to stop",
            "Checks ordered logically correctly",
          ],
        },
        hint: {
          ar: "افحص 100 قبل فحص الرسوب حتى لا تتخطاها.",
          en: "Check 100 before the failure check so you do not skip it.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var scores = [45, 78, 92, 30, 100, 88];\n  for (var s in scores) {\n    if (s == 100) {\n      print('درجة كاملة! توقف البحث');\n      break;\n    }\n    if (s < 60) continue;\n    print('ناجح: $s');\n  }\n}",
          explanation: {
            ar: "تُطبع 78 و92، وتُتخطى 45 و30، وعند 100 تتوقف الحلقة فلا تُرى 88 أصلًا.",
            en: "78 and 92 print, 45 and 30 are skipped, and at 100 the loop stops so 88 is never seen.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شروط Dart bool صريحة فقط، والفروع تُرتّب من الأخص إلى الأعم.",
      "switch التعبيرية جدول قرار شامل يفحصه المترجم، مثالية لتصنيف قيمة واحدة.",
      "for-in للعناصر، وfor للعدّ والفهرس، وwhile لشرط، وdo-while لتنفيذ مضمون مرة.",
      "break وcontinue أدوات دقيقة؛ كثرتهما علامة إعادة هيكلة.",
    ],
    takeawaysEn: [
      "Dart conditions are explicit bools only, and branches order most specific first.",
      "Switch expressions are exhaustive decision tables the compiler checks, ideal for classifying one value.",
      "for-in for elements, for for counting/indexes, while for conditions, do-while for a guaranteed first run.",
      "break and continue are precision tools; many of them signal restructuring.",
    ],
    glossary: [
      {
        term: "Switch expression",
        termAr: "تعبير switch",
        definition: {
          ar: "switch تُرجع قيمة بأنماط، ويتحقق المترجم من شمول حالاتها.",
          en: "A switch returning a value via patterns, with compiler-checked exhaustiveness.",
        },
      },
      {
        term: "for-in loop",
        termAr: "حلقة المرور على العناصر",
        definition: {
          ar: "حلقة تمر على عناصر مجموعة واحدًا واحدًا دون فهرس.",
          en: "A loop walking collection elements one by one without an index.",
        },
      },
      {
        term: "Conditional expression",
        termAr: "التعبير الشرطي",
        definition: {
          ar: "condition ? a : b يختار قيمة بحسب شرط في سطر واحد.",
          en: "condition ? a : b picks a value by condition in one line.",
        },
      },
      {
        term: "Exhaustiveness",
        termAr: "الشمول",
        definition: {
          ar: "تحقق المترجم أن كل الحالات الممكنة مغطاة في switch.",
          en: "The compiler verifying every possible case is covered in a switch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  var scores = [92, 78, 55, 100];\n  for (var s in scores) {\n    var label = switch (s) {\n      >= 90 => 'ممتاز',\n      >= 60 => 'ناجح',\n      _ => 'مراجعة',\n    };\n    print('$s: $label');\n  }\n}",
    quiz: [
      {
        questionAr: "لماذا if (score) خطأ في Dart؟",
        questionEn: "Why is if (score) an error in Dart?",
        optionsAr: [
          "لأن score اسم محجوز",
          "لأن if تحتاج else دائمًا",
          "لأن الأقواس ممنوعة",
          "لأن شرط if يجب أن يكون bool صريحًا لا رقمًا",
        ],
        optionsEn: [
          "Because score is a reserved name",
          "Because if always needs else",
          "Because parentheses are forbidden",
          "Because an if condition must be an explicit bool, not a number",
        ],
        answer: 3,
        explanationAr: "لا قيم صادقة ضمنية في Dart؛ اكتب المقارنة كاملة.",
        explanationEn:
          "No implicit truthiness in Dart; write the full comparison.",
      },
      {
        questionAr: "درجة 95 بسلسلة تفحص >= 60 قبل >= 90، ما النتيجة؟",
        questionEn:
          "A score of 95 in a chain checking >= 60 before >= 90 — what happens?",
        optionsAr: [
          "تقع في فرع ناجح ولا تصل ممتاز أبدًا",
          "تصل ممتاز لأن المترجم يعيد الترتيب",
          "خطأ ترجمة",
          "تُطبع مرتين",
        ],
        optionsEn: [
          "It lands in pass and never reaches excellent",
          "It reaches excellent because the compiler reorders",
          "A compile error",
          "It prints twice",
        ],
        answer: 0,
        explanationAr: "أول فرع مطابق يفوز؛ الترتيب من الأخص واجب.",
        explanationEn:
          "The first matching branch wins; most-specific-first ordering is mandatory.",
      },
      {
        questionAr: "أي حلقة أنسب لطباعة عناصر قائمة دون فهرس؟",
        questionEn: "Which loop best prints list elements without an index?",
        optionsAr: [
          "for بعدّاد يدوي",
          "for-in",
          "do-while",
          "while بعدّاد خارجي",
        ],
        optionsEn: [
          "Counted for with manual counter",
          "for-in",
          "do-while",
          "while with external counter",
        ],
        answer: 1,
        explanationAr: "for-in تعلن نية المرور على العناصر مباشرة وبأمان.",
        explanationEn:
          "for-in declares element-walking intent directly and safely.",
      },
      {
        questionAr: "ماذا يفعل حذف سطر _ من switch تعبيرية غير شاملة؟",
        questionEn:
          "What does deleting the _ line from a non-exhaustive switch expression do?",
        optionsAr: [
          "يعمل بصمت ويُرجع null",
          "ينهار وقت التشغيل فقط",
          "يشتكي المترجم أن الحالات غير شاملة",
          "يختار أول حالة دائمًا",
        ],
        optionsEn: [
          "It works silently and returns null",
          "It crashes only at runtime",
          "The compiler complains the cases are not exhaustive",
          "It always picks the first case",
        ],
        answer: 2,
        explanationAr: "الشمول يُفحص وقت الترجمة، وهذه قوة switch الحديثة.",
        explanationEn:
          "Exhaustiveness is checked at compile time — the power of modern switch.",
      },
    ],
  },
];
