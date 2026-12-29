import type { CourseLesson } from "@/data/course-types";

export const dartUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "dart-analysis-formatting-tools",
    titleAr:
      "أدوات التحليل والتنسيق: dart analyze وformat وdoc (Analysis and Formatting Tools)",
    titleEn: "Analysis and formatting tools: dart analyze, format, and doc",
    summaryAr:
      "المحلل وقواعد lints وanalysis_options.yaml، والمنسق dart format، والتوثيق dart doc، وسير عمل جودة قبل كل commit.",
    summaryEn:
      "The analyzer, lint rules, and analysis_options.yaml; the dart format formatter; dart doc documentation; and a quality workflow before every commit.",
    duration: "85 دقيقة",
    source: "https://dart.dev/tools/analysis",
    prerequisitesAr: ["مشروع Dart محلي وحزم pub والاختبار من الدروس السابقة."],
    prerequisitesEn: [
      "A local Dart project, pub packages, and testing from previous lessons.",
    ],
    objectivesAr: [
      "تشغيل dart analyze وقراءة أخطائه وتحذيراته وإصلاحها بترتيب أولوية.",
      "تكوين analysis_options.yaml بقواعد lints مناسبة لمشروعك.",
      "تنسيق الشيفرة بـdart format وإنهاء جدل الأسلوب آليًا.",
      "توثيق واجهاتك بتعليقات /// وتوليد dart doc.",
      "بناء سير جودة: تنسيق وتحليل واختبار قبل كل commit.",
    ],
    objectivesEn: [
      "Run dart analyze, read its errors and warnings, and fix them by priority.",
      "Configure analysis_options.yaml with lint rules fitting your project.",
      "Format code with dart format, ending style debates automatically.",
      "Document your APIs with /// comments and generate dart doc.",
      "Build a quality workflow: format, analyze, and test before every commit.",
    ],
    explanationAr: [
      "محلل Dart عين ثانية صارمة: أخطاء أنواع وسلامة null تمنع البناء، وتحذيرات ممارسات خطرة، وقواعد أسلوب lints قابلة للتكوين. أمر dart analyze يفحص المشروع كله من الطرفية كما يفعل محررك لحظيًا. ملف analysis_options.yaml يرث قواعد جاهزة كـpackage:lints/recommended أو package:flutter_lints، ويخصص قواعد فردية تفعيلًا وتعطيلًا بوعي موثق، لا إسكاتًا عشوائيًا لكل ما يزعج.",
      "dart format منسق رأيي واحد لا خيارات جدلية: مسافات وفواصل وأسطر بمعيار موحد، فيختفي جدل الأسلوب من مراجعات الشيفرة ويصبح الفرق في Git معنى لا تنسيقًا. فعّل التنسيق عند الحفظ في محررك وانسَ الأمر. والتوثيق بتعليقات /// فوق الواجهات العامة يولد dart doc موقع مرجع، ويظهر تلميحًا في محرر مستخدمي مكتبتك؛ وثّق لماذا وكيف يُستخدم، لا إعادة صياغة الاسم.",
      "سير جودة المحترف قبل كل commit ثلاثي بسيط: dart format ثم dart analyze ثم dart test، وكلها تنجح أو لا commit. في CI تُفرض آليًا فلا يتسلل كسر. هذه العادة الصغيرة أرخص تأمين جودة في حياتك البرمجية، وهي ما يميز مشروعًا يصان سنوات عن نموذج ينهار عند أول تعديل.",
    ],
    explanationEn: [
      "The Dart analyzer is a strict second pair of eyes: type and null-safety errors blocking builds, warnings for dangerous practices, and configurable lint style rules. dart analyze checks the whole project from the terminal as your editor does live. analysis_options.yaml inherits ready rule sets like package:lints/recommended or package:flutter_lints, and customizes individual rules on or off with documented awareness, not random silencing of whatever annoys.",
      "dart format is one opinionated formatter with no debatable options: spacing, commas, and lines by a unified standard, so style debates vanish from code reviews and Git diffs become meaning, not formatting. Enable format-on-save in your editor and forget the command. Documentation with /// comments above public APIs generates a dart doc reference site and shows as hints in your library users' editors; document why and how to use, not a restatement of the name.",
      "A professional's pre-commit quality workflow is a simple trio: dart format, then dart analyze, then dart test — all pass or no commit. In CI they are enforced automatically so no breakage sneaks in. This small habit is the cheapest quality insurance in your programming life, distinguishing a project maintained for years from a prototype collapsing at its first edit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ثلاثية الجودة على مشروعك المحلي: نسّق وحلّل واختبر، واقرأ كل مخرج بهدوء.",
          ],
          en: [
            "The quality trio on your local project: format, analyze, and test, reading each output calmly.",
          ],
        },
        code: {
          language: "bash",
          snippet: "dart format .\ndart analyze\ndart test",
          explanation: {
            ar: "(1) dart format . تنسق كل ملفات المشروع بالمعيار الموحد وتخبرك كم تغير. (2) dart analyze تفحص الأنواع والقواعد؛ No issues found هي الجملة التي تريدها دائمًا. (3) dart test تشغل اختباراتك كلها. المخرجات تقريبية بحسب مشروعك. إن ظهرت قضايا، أصلح الأخطاء أولًا ثم التحذيرات ثم الأسلوب، وأعد الثلاثية حتى تصفو.",
            en: "(1) dart format . formats all project files to the unified standard, reporting how many changed. (2) dart analyze checks types and rules; No issues found is the sentence you always want. (3) dart test runs all your tests. Output is approximate by your project. If issues appear, fix errors first, then warnings, then style, and rerun the trio until clean.",
          },
          expectedOutput:
            "Formatted 3 files (0 changed) in 0.05 seconds.\nAnalyzing dart_journey...\nNo issues found!\n00:00 +2: All tests passed!",
        },
      },
      {
        title: {
          ar: "تكوين قواعد التحليل (Configuring analysis rules)",
          en: "Configuring analysis rules",
        },
        paragraphs: {
          ar: [
            "ملف analysis_options.yaml يرث قواعد موصى بها ويخصص قاعدة أو اثنتين بوعي. لا تعطل ما لا تفهمه.",
          ],
          en: [
            "analysis_options.yaml inheriting recommended rules and customizing one or two consciously. Do not disable what you do not understand.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "include: package:lints/recommended.yaml\n\nanalyzer:\n  language:\n    strict-casts: true\n    strict-raw-types: true\n\nlinter:\n  rules:\n    prefer_final_locals: true\n    avoid_print: false",
          explanation: {
            ar: "(1) include يرث قواعد lints الموصى بها جاهزة. (2) فارغ. (3) قسم analyzer. (4) خيارات لغة صارمة. (5) strict-casts تمنع تحويلات ضمنية خطرة من dynamic. (6) strict-raw-types تمنع أنواعًا عامة بلا معامل نوع. (7) فارغ. (8) قسم linter. (9) قواعده. (10) prefer_final_locals تفضل final للمحليات الثابتة كما تعلمت. (11) avoid_print معطلة واعيًا لأن مشروع سطر أوامر يطبع قصدًا؛ في تطبيق Flutter اتركها مفعلة. كل تعطيل قرار موثق بسبب، لا هرب من إزعاج.",
            en: "(1) include inherits the recommended lints ready-made. (2) Blank. (3) analyzer section. (4) Strict language options. (5) strict-casts forbids dangerous implicit casts from dynamic. (6) strict-raw-types forbids generic types without type arguments. (7) Blank. (8) linter section. (9) Its rules. (10) prefer_final_locals prefers final for fixed locals, as you learned. (11) avoid_print consciously disabled because a CLI project prints intentionally; in a Flutter app leave it enabled. Every disabling is a documented decision, not escape from annoyance.",
          },
          expectedOutput:
            "include: package:lints/recommended.yaml\n\nanalyzer:\n  language:\n    strict-casts: true\n    strict-raw-types: true\n\nlinter:\n  rules:\n    prefer_final_locals: true\n    avoid_print: false",
        },
      },
      {
        title: {
          ar: "توثيق الواجهات بـ/// (Documenting APIs with ///)",
          en: "Documenting APIs with ///",
        },
        paragraphs: {
          ar: [
            "تعليق توثيقي فوق دالة عامة يشرح الغرض والاستعمال، يظهر في محرر المستخدم ويولد مرجعًا.",
          ],
          en: [
            "A doc comment above a public function explaining purpose and use, shown in users' editors and generating a reference.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "/// يحسب السعر النهائي بعد خصم وضريبة.\n///\n/// [price] السعر قبل الخصم، و[discount] نسبة بين 0 و1،\n/// و[tax] نسبة ضريبة تضاف بعد الخصم.\n/// مثال: finalPrice(price: 100, discount: 0.2) يعطي 91.2 بضريبة افتراضية.\ndouble finalPrice({\n  required double price,\n  double discount = 0,\n  double tax = 0.14,\n}) {\n  return price * (1 - discount) * (1 + tax);\n}\n\nvoid main() {\n  print(finalPrice(price: 100, discount: 0.2).toStringAsFixed(2));\n}",
          explanation: {
            ar: "(1) تعليق /// يلخص الدالة بجملة. (2) سطر توثيقي فارغ يفصل الملخص عن التفاصيل. (3) شرح المعاملات بأقواس مربعة تربطها بأسمائها. (4) إكمال شرح الضريبة. (5) مثال استعمال فعلي في التوثيق. (6) توقيع الدالة يبدأ. (7) سعر إلزامي. (8) خصم افتراضي صفر. (9) ضريبة افتراضية. (10) إغلاق المعاملات. (11) حساب النهائي. (12) إغلاق الدالة. (13) فارغ. (14) main. (15) استدعاء المثال الموثق نفسه وطباعته. شغّل dart doc في مشروعك وتصفح المرجع المولد.",
            en: "(1) A /// comment summarizing the function in a sentence. (2) Blank doc line separating summary from details. (3) Parameter explanation with square brackets linking their names. (4) Completing the tax explanation. (5) A real usage example in the docs. (6) Function signature begins. (7) Required price. (8) Discount default zero. (9) Tax default. (10) Close parameters. (11) Compute the final. (12) Close the function. (13) Blank. (14) main. (15) Call the documented example itself and print it. Run dart doc in your project and browse the generated reference.",
          },
          expectedOutput: "91.20",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي أداة لأي قضية؟ (Decision table: which tool for which issue?)",
          en: "Decision table: which tool for which issue?",
        },
        headers: {
          ar: ["قضيتك", "الأداة", "النتيجة"],
          en: ["Your issue", "Tool", "Result"],
        },
        rows: [
          {
            cellsAr: [
              "أسلوب وتنسيق متذبذب",
              "dart format",
              "معيار واحد بلا جدل",
            ],
            cellsEn: [
              "Wavering style and formatting",
              "dart format",
              "One standard, no debate",
            ],
          },
          {
            cellsAr: [
              "أخطاء أنواع وممارسات خطرة",
              "dart analyze وقواعد lints",
              "فحص مشروع كامل قبل البناء",
            ],
            cellsEn: [
              "Type errors and dangerous practices",
              "dart analyze and lint rules",
              "Whole-project check before building",
            ],
          },
          {
            cellsAr: [
              "كسر سلوك عند تعديل",
              "dart test",
              "اختبارات تحرس المسارات الحرجة",
            ],
            cellsEn: [
              "Behavior breakage on edit",
              "dart test",
              "Tests guarding critical paths",
            ],
          },
          {
            cellsAr: [
              "واجهة عامة غامضة للمستخدمين",
              "تعليقات /// وdart doc",
              "مرجع وتلميحات محرر",
            ],
            cellsEn: [
              "Public API opaque to users",
              "/// comments and dart doc",
              "Reference and editor hints",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعطيل قواعد تحليل لإسكات إزعاج",
          en: "Disabling analysis rules to silence annoyance",
        },
        body: {
          ar: "كل قاعدة معطلة بلا سبب موثق دين جودة يتراكم. افهم القاعدة أولًا؛ أصلح الشيفرة غالبًا، وعطّل نادرًا بتعليق يبرر.",
          en: "Every rule disabled without a documented reason is accumulating quality debt. Understand the rule first; usually fix the code, disable rarely with a justifying comment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنسيق يدوي ضد المنسق",
          en: "Manual formatting against the formatter",
        },
        body: {
          ar: "محاربة dart format بمسافات يدوية تنتج فروق Git صاخبة بلا معنى. فعّل التنسيق عند الحفظ ودع المعيار يحكم الجميع.",
          en: "Fighting dart format with manual spacing produces noisy meaningless Git diffs. Enable format-on-save and let the standard govern everyone.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "توثيق يعيد صياغة الاسم",
          en: "Documentation restating the name",
        },
        body: {
          ar: "تعليق «دالة تحسب السعر» فوق calculatePrice ضجيج. وثّق لماذا وحدود الاستعمال ومثالًا، أو لا توثق التافه الواضح.",
          en: "A comment 'function calculating price' above calculatePrice is noise. Document why, usage limits, and an example, or do not document the trivially obvious.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ثلاثية جودة على مشروعك",
          en: "Exercise 1: quality trio on your project",
        },
        prompt: {
          ar: "شغّل dart format وdart analyze وdart test على مشروعك المحلي، وأصلح كل قضية تظهر حتى تصفو الثلاثة، ودوّن ما أصلحته.",
          en: "Run dart format, dart analyze, and dart test on your local project, fixing every issue until all three are clean, noting what you fixed.",
        },
        requirements: {
          ar: [
            "ثلاثة أوامر ناجحة متتالية",
            "تدوين إصلاح واحد على الأقل أو تأكيد الصفاء",
          ],
          en: [
            "Three consecutive successful commands",
            "Note at least one fix or confirm cleanliness",
          ],
        },
        hint: {
          ar: "أصلح الأخطاء قبل التحذيرات قبل الأسلوب.",
          en: "Fix errors before warnings before style.",
        },
        solution: {
          language: "bash",
          code: "dart format .\ndart analyze\ndart test",
          explanation: {
            ar: "النجاح الكامل: تنسيق بلا تغييرات متبقية، وتحليل بلا قضايا، واختبارات كلها ناجحة. هذه بوابتك قبل كل commit من الآن.",
            en: "Complete success: formatting with no remaining changes, analysis with no issues, and all tests passing. This is your gate before every commit from now on.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: توثيق واجهة صغيرة",
          en: "Exercise 2: document a small API",
        },
        prompt: {
          ar: "وثّق دالة عامة من شيفرتك بتعليق /// فيه ملخص ومعاملات ومثال، وشغّل dart doc وتصفح نتيجتها.",
          en: "Document a public function from your code with a /// comment containing summary, parameters, and example, run dart doc, and browse its result.",
        },
        requirements: {
          ar: ["ملخص ومعاملات ومثال في التوثيق", "dart doc يولد بلا أخطاء"],
          en: [
            "Summary, parameters, and example in docs",
            "dart doc generates without errors",
          ],
        },
        hint: {
          ar: "أقواس مربعة حول أسماء المعاملات تربطها بالتوثيق.",
          en: "Square brackets around parameter names link them in docs.",
        },
        solution: {
          language: "dart",
          code: "/// يحوّل درجة رقمية لتقدير وصفي.\n///\n/// [score] بين 0 و100. مثال: grade(95) يعطي ممتاز.\nString grade(int score) => switch (score) {\n      >= 90 => 'ممتاز',\n      >= 60 => 'ناجح',\n      _ => 'مراجعة',\n    };\n\nvoid main() {\n  print(grade(95));\n}",
          explanation: {
            ar: "توثيق قصير كامل: ملخص ومعامل ومثال قابل للتحقق، يظهر تلميحًا في المحرر وصفحة في مرجع dart doc.",
            en: "Short complete documentation: summary, parameter, and a verifiable example, showing as an editor hint and a dart doc reference page.",
          },
        },
      },
    ],
    takeawaysAr: [
      "dart analyze عين صارمة ثانية؛ أصلح أخطاءه قبل تحذيراته قبل أسلوبه.",
      "dart format معيار واحد ينهي جدل الأسلوب؛ فعّله عند الحفظ وانسَ الأمر.",
      "تعليقات /// توثق لماذا وكيف ومثالًا، وتولد مرجع dart doc.",
      "ثلاثية قبل كل commit: تنسيق وتحليل واختبار، كلها تنجح أو لا commit.",
    ],
    takeawaysEn: [
      "dart analyze is a strict second eye; fix its errors before warnings before style.",
      "dart format is one standard ending style debates; enable format-on-save and forget the command.",
      "/// comments document why, how, and an example, generating a dart doc reference.",
      "A pre-commit trio: format, analyze, test — all pass or no commit.",
    ],
    glossary: [
      {
        term: "Analyzer",
        termAr: "المحلل",
        definition: {
          ar: "أداة فحص الأنواع والقواعد في المشروع كله قبل البناء.",
          en: "The tool checking types and rules across the whole project before building.",
        },
      },
      {
        term: "Lint rule",
        termAr: "قاعدة أسلوب وممارسة",
        definition: {
          ar: "قاعدة تحليل تحذر من نمط خطر أو أسلوب غير موحد.",
          en: "An analysis rule warning about a dangerous pattern or non-unified style.",
        },
      },
      {
        term: "Formatter",
        termAr: "المنسق",
        definition: {
          ar: "أداة توحيد تنسيق الشيفرة بمعيار رأيي واحد بلا جدل.",
          en: "The tool unifying code formatting by one opinionated standard without debate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "/// يضاعف عددًا صحيحًا.\n/// مثال: doubleIt(21) يعطي 42.\nint doubleIt(int n) => n * 2;\n\nvoid main() {\n  print(doubleIt(21));\n}",
    quiz: [
      {
        questionAr: "ترتيب إصلاح قضايا dart analyze الصحيح؟",
        questionEn: "Correct order for fixing dart analyze issues?",
        optionsAr: [
          "أسلوب ثم أخطاء",
          "عشوائي",
          "أخطاء ثم تحذيرات ثم أسلوب",
          "تعطيل الكل فورًا",
        ],
        optionsEn: [
          "Style, then errors",
          "Random",
          "Errors, then warnings, then style",
          "Disable everything immediately",
        ],
        answer: 2,
        explanationAr: "الأخطاء تمنع البناء، فهي الأولوية القصوى دائمًا.",
        explanationEn:
          "Errors block building, so they are always the top priority.",
      },
      {
        questionAr: "لماذا منسق رأيي واحد نعمة فريق؟",
        questionEn: "Why is one opinionated formatter a team blessing?",
        optionsAr: [
          "يخفي الأخطاء",
          "يسرّع الشبكة",
          "يغني عن الاختبار",
          "ينهي جدل الأسلوب ويجعل فروق Git معنى لا تنسيقًا",
        ],
        optionsEn: [
          "It hides errors",
          "It speeds the network",
          "It replaces testing",
          "It ends style debates and makes Git diffs meaning, not formatting",
        ],
        answer: 3,
        explanationAr: "توحيد آلي يحرر المراجعة للمنطق لا المسافات.",
        explanationEn:
          "Automated unification frees review for logic, not spacing.",
      },
      {
        questionAr: "تعطيل قاعدة lint مبرر متى؟",
        questionEn: "Disabling a lint rule is justified when?",
        optionsAr: [
          "نادرًا وبسبب موثق بعد فهم القاعدة، كـavoid_print في مشروع سطر أوامر",
          "كلما أزعجتك",
          "في بداية كل مشروع",
          "لإخفاء أخطاء أنواع",
        ],
        optionsEn: [
          "Rarely with a documented reason after understanding the rule, like avoid_print in a CLI project",
          "Whenever it annoys you",
          "At every project start",
          "To hide type errors",
        ],
        answer: 0,
        explanationAr: "تعطيل واعٍ موثق قرار، وإسكات عشوائي دين جودة.",
        explanationEn:
          "Conscious documented disabling is a decision; random silencing is quality debt.",
      },
      {
        questionAr: "ثلاثية ما قبل commit؟",
        questionEn: "The pre-commit trio?",
        optionsAr: [
          "حذف ونسخ ونشر",
          "dart format ثم dart analyze ثم dart test وكلها تنجح",
          "تحليل فقط",
          "اختبار فقط عند المشاكل",
        ],
        optionsEn: [
          "Delete, copy, publish",
          "dart format, then dart analyze, then dart test, all passing",
          "Analyze only",
          "Test only when problems appear",
        ],
        answer: 1,
        explanationAr: "عادة صغيرة رخيصة تمنع كسورًا غالية لاحقًا.",
        explanationEn:
          "A small cheap habit preventing expensive breakage later.",
      },
    ],
  },
  {
    slug: "dart-flutter-bridge",
    titleAr:
      "الجسر إلى Flutter: من لغة تعرفها إلى واجهات تبنيها (The Flutter Bridge)",
    titleEn:
      "The Flutter bridge: from a language you know to interfaces you build",
    summaryAr:
      "خريطة انتقال صريحة: أين يظهر كل ما تعلمته في Flutter، والودجت كصنف ثابت، والحالة وإعادة البناء، وخطوات مشروعك الأول التالية.",
    summaryEn:
      "An explicit transition map: where everything you learned appears in Flutter, the widget as an immutable class, state and rebuilding, and your next first-project steps.",
    duration: "95 دقيقة",
    source: "https://docs.flutter.dev/get-started/flutter-for/declarative",
    prerequisitesAr: [
      "الكورس كله: لغة Dart من المتغيرات إلى التزامن والاختبار.",
    ],
    prerequisitesEn: [
      "The whole course: Dart from variables to async and testing.",
    ],
    objectivesAr: [
      "ربط كل مفهوم Dart تعلمته بموضعه الفعلي في شيفرة Flutter.",
      "شرح الودجت كصنف ثابت بمنشئ مسمى المعاملات وطريقة build.",
      "التمييز بين StatelessWidget وStatefulWidget والحالة وإعادة البناء.",
      "قراءة شيفرة شاشة Flutter بسيطة سطرًا سطرًا بلغة تعرفها.",
      "رسم خطوات مشروع Flutter الأول وترتيب تعلم ما بعده بوعي.",
    ],
    objectivesEn: [
      "Map every Dart concept you learned to its actual place in Flutter code.",
      "Explain the widget as an immutable class with named-parameter constructor and build method.",
      "Distinguish StatelessWidget from StatefulWidget, state, and rebuilding.",
      "Read a simple Flutter screen's code line by line in a language you know.",
      "Chart your first Flutter project steps and the order of learning beyond.",
    ],
    explanationAr: [
      "حان وقت الحصاد: كل ما تعلمته يظهر في Flutter حرفيًا. المعاملات المسماة وrequired هي منشئات الودجتات، وconst هي ودجتات ثابتة لا تُبنى مجددًا، وسلامة null تحرس بيانات الشاشات، والمجموعات وانتشارها وif داخلها تبني قوائم الودجتات الشرطية، وFuture وStream يجلبان البيانات ويبثان تحديثات الحالة، وfromJson يحول استجابات الشبكة لنماذج آمنة، والخلائط في الرسوم المتحركة، والاختبار بـtest أساس اختبار الودجتات. لم تتعلم لغة جانبية؛ تعلمت مادة Flutter نفسها.",
      "الودجت صنف ثابت (Immutable) يصف واجهة: حقول final ومنشئ غالبًا const بمعاملات مسماة وطريقة build تُرجع شجرة ودجتات أصغر. StatelessWidget لوصف لا حالة داخلية له يعتمد على مدخلاته فقط، وStatefulWidget يفصل الوصف الثابت عن كائن State حي يحمل حالة متغيرة ويطلب إعادة بناء بـsetState عند تغيرها. إعادة البناء رخيصة لأن الودجتات أوصاف خفيفة تقارنها Flutter بذكاء وتحدث الشاشة بالفروق فقط.",
      "خطواتك التالية مرتبة: ثبّت Flutter SDK (يأتي Dart معه) وشغّل flutter doctor، وأنشئ مشروعًا واقرأ main.dart بعين تعرف كل سطر، ثم كورس Flutter في الأكاديمية: شجرة ودجتات وتخطيط وقيود، وحالة وتنقل، وبيانات وشبكة، ونشر. مشروعك الأول الصغير: شاشة قائمة مهام بحالة محلية وحفظ JSON، يجمع كل مهاراتك هنا قبل أي تعقيد.",
    ],
    explanationEn: [
      "Harvest time: everything you learned appears in Flutter literally. Named parameters and required are widget constructors, const is unchanging widgets never rebuilt, null safety guards screen data, collections with spread and embedded if build conditional widget lists, Future and Stream fetch data and broadcast state updates, fromJson converts network responses to safe models, mixins serve animations, and test-based testing underlies widget tests. You did not learn a side language; you learned Flutter's very material.",
      "A widget is an immutable class describing UI: final fields, an often-const constructor with named parameters, and a build method returning a tree of smaller widgets. StatelessWidget describes with no internal state, depending only on inputs; StatefulWidget separates the immutable description from a living State object holding mutable state and requesting rebuild via setState when it changes. Rebuilding is cheap because widgets are lightweight descriptions Flutter compares cleverly, updating the screen with differences only.",
      "Your next steps in order: install the Flutter SDK (Dart comes with it) and run flutter doctor, create a project and read main.dart with eyes knowing every line, then the Academy's Flutter course: widget tree, layout and constraints, state and navigation, data and network, release. Your small first project: a task-list screen with local state and JSON persistence, gathering all your skills here before any complexity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "شاشة Flutter صغيرة كاملة تقرؤها الآن بلغة تعرفها: أصناف ومنشئات مسماة وconst وحالة. هذا كود Flutter يُشغل بمشروع Flutter لا DartPad العادي.",
          ],
          en: [
            "A complete small Flutter screen you now read in a language you know: classes, named constructors, const, and state. This is Flutter code run in a Flutter project, not plain DartPad.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'package:flutter/material.dart';\n\nvoid main() {\n  runApp(const MyApp());\n}\n\nclass MyApp extends StatelessWidget {\n  const MyApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const MaterialApp(\n      home: Scaffold(\n        body: Center(child: Text('أهلًا من Flutter')), \n      ),\n    );\n  }\n}",
          explanation: {
            ar: "(1) استيراد مكتبة Material للودجتات الجاهزة. (2) فارغ. (3) main نقطة البداية كما تعرفها. (4) runApp تشغل الودجت الجذر const MyApp. (5) إغلاق main. (6) فارغ. (7) MyApp ترث StatelessWidget: وصف بلا حالة. (8) منشئ ثابت const بمعامل مسمى super.key يمرر للأب. (9) فارغ. (10) @override لطريقة build. (11) build تُرجع Widget وصف الشاشة. (12) MaterialApp جذر التطبيق بثيم وتنقل. (13) Scaffold هيكل شاشة بمناطق جاهزة. (14) Center يوسط ابنه، وText يعرض النص. (15) إغلاق Scaffold. (16) إغلاق MaterialApp. (17) إغلاق build. (18) إغلاق الصنف. كل سطر Dart تعرفها: أصناف ووراثة وconst ومعاملات مسماة.",
            en: "(1) Import the Material library of ready widgets. (2) Blank. (3) main entry point as you know it. (4) runApp runs the root widget const MyApp. (5) Close main. (6) Blank. (7) MyApp extends StatelessWidget: a stateless description. (8) Const constructor with named super.key passed to the parent. (9) Blank. (10) @override for build. (11) build returns a Widget describing the screen. (12) MaterialApp is the app root with theme and navigation. (13) Scaffold is a screen structure with ready regions. (14) Center centers its child, Text displays the text. (15) Close Scaffold. (16) Close MaterialApp. (17) Close build. (18) Close the class. Every line is Dart you know: classes, inheritance, const, named parameters.",
          },
          expectedOutput: "شاشة بيضاء في وسطها نص: أهلًا من Flutter",
        },
      },
      {
        title: {
          ar: "حالة وإعادة بناء (State and rebuilding)",
          en: "State and rebuilding",
        },
        paragraphs: {
          ar: [
            "عدّاد StatefulWidget: وصف ثابت وكائن حالة حي وsetState تطلب إعادة بناء. لاحظ فصل الصنفين.",
          ],
          en: [
            "A StatefulWidget counter: immutable description, living state object, and setState requesting rebuild. Note the two-class split.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'package:flutter/material.dart';\n\nclass CounterPage extends StatefulWidget {\n  const CounterPage({super.key});\n\n  @override\n  State<CounterPage> createState() => _CounterPageState();\n}\n\nclass _CounterPageState extends State<CounterPage> {\n  int _count = 0;\n\n  void _increment() {\n    setState(() {\n      _count++;\n    });\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Center(child: Text('العدد: $_count')),\n      floatingActionButton: FloatingActionButton(\n        onPressed: _increment,\n        child: const Icon(Icons.add),\n      ),\n    );\n  }\n}",
          explanation: {
            ar: "(1) استيراد Material. (2) فارغ. (3) CounterPage ترث StatefulWidget: وصف ثابت. (4) منشئها الثابت. (5) فارغ. (6) @override. (7) createState تنشئ كائن الحالة الحي. (8) إغلاق الوصف. (9) فارغ. (10) صنف حالة خاص _CounterPageState يرث State بعموميات تعرفها. (11) حقل حالة خاص _count. (12) فارغ. (13) طريقة زيادة. (14) setState تعلن تغير الحالة وتطلب إعادة بناء. (15) زيادة العدد داخلها. (16) إغلاق setState. (17) إغلاق الطريقة. (18) فارغ. (19) @override. (20) build تصف الشاشة بالحالة الحالية. (21) Scaffold هيكل الشاشة. (22) نص العدد مضمنًا. (23) زر عائم بمعامل مسمى. (24) onPressed إغلاق يلتقط _increment كما تعلمت. (25) أيقونة ثابتة const. (26) إغلاق الزر. (27) إغلاق Scaffold. (28) إغلاق build. (29) إغلاق الحالة. ضغطة تعيد بناء الوصف رخيصًا وتحدث النص فقط.",
            en: "(1) Import Material. (2) Blank. (3) CounterPage extends StatefulWidget: immutable description. (4) Its const constructor. (5) Blank. (6) @override. (7) createState creates the living state object. (8) Close the description. (9) Blank. (10) Private state class _CounterPageState extending State with generics you know. (11) Private state field _count. (12) Blank. (13) Increment method. (14) setState declares state change and requests rebuild. (15) Increment inside it. (16) Close setState. (17) Close the method. (18) Blank. (19) @override. (20) build describes the screen with current state. (21) Scaffold screen structure. (22) Count text interpolated. (23) Floating button with named parameter. (24) onPressed closure capturing _increment as you learned. (25) Const icon. (26) Close the button. (27) Close Scaffold. (28) Close build. (29) Close state. A tap rebuilds the description cheaply and updates only the text.",
          },
          expectedOutput:
            "شاشة بعدّاد صفر وزر + يزيده عند كل ضغطة مع تحديث النص",
        },
      },
      {
        title: {
          ar: "خريطة مفاهيمك في Flutter (Your concepts mapped in Flutter)",
          en: "Your concepts mapped in Flutter",
        },
        paragraphs: {
          ar: [
            "جدول انتقال ذهني: كل مهارة هنا وموضعها هناك. احفظه مرجعًا أثناء كورس Flutter.",
          ],
          en: [
            "A mental transition table: every skill here and its place there. Keep it as reference during the Flutter course.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var bridge = {\n    'معاملات مسماة وrequired': 'منشئات الودجتات',\n    'const وحقول final': 'ودجتات ثابتة لا تُبنى مجددًا',\n    'سلامة null': 'بيانات شاشات آمنة',\n    'مجموعات وانتشار وif': 'قوائم ودجتات شرطية',\n    'Future وStream': 'جلب بيانات وحالة حية',\n    'fromJson وtoJson': 'نماذج شبكة وحفظ محلي',\n  };\n  bridge.forEach((dart, flutter) {\n    print('$dart ← $flutter');\n  });\n}",
          explanation: {
            ar: "(1) main. (2) خريطة جسر تبدأ. (3) معاملات مسماة لمنشئات الودجتات. (4) const لودجتات ثابتة. (5) سلامة null لبيانات آمنة. (6) مجموعات لقوائم شرطية. (7) تزامن لبيانات وحالة. (8) JSON لنماذج وحفظ. (9) إغلاق الخريطة. (10) forEach تمر على الأزواج بدالة مجهولة. (11) طباعة كل ربط. (12) إغلاق المرور. (13) إغلاق main. هذه الخريطة وعد الكورس كله محققًا.",
            en: "(1) main. (2) Bridge map begins. (3) Named parameters to widget constructors. (4) const to unchanging widgets. (5) Null safety to safe data. (6) Collections to conditional lists. (7) Async to data and state. (8) JSON to models and persistence. (9) Close the map. (10) forEach iterates pairs with an anonymous function. (11) Print each mapping. (12) Close the iteration. (13) Close main. This map is the whole course's promise fulfilled.",
          },
          expectedOutput:
            "معاملات مسماة وrequired ← منشئات الودجتات\nconst وحقول final ← ودجتات ثابتة لا تُبنى مجددًا\nسلامة null ← بيانات شاشات آمنة\nمجموعات وانتشار وif ← قوائم ودجتات شرطية\nFuture وStream ← جلب بيانات وحالة حية\nfromJson وtoJson ← نماذج شبكة وحفظ محلي",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: خطوتك التالية بعد Dart؟ (Decision table: your next step after Dart?)",
          en: "Decision table: your next step after Dart?",
        },
        headers: {
          ar: ["هدفك", "الخطوة", "لماذا"],
          en: ["Your goal", "Step", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "تطبيقات هاتف وسطح مكتب وويب",
              "كورس Flutter ثم مشروع مهام",
              "هذا هو موطن Dart الأول",
            ],
            cellsEn: [
              "Mobile, desktop, and web apps",
              "Flutter course then a tasks project",
              "This is Dart's primary home",
            ],
          },
          {
            cellsAr: [
              "أدوات سطر أوامر وخوادم خفيفة",
              "مشاريع Dart محلية وحزم pub",
              "لغة كاملة بلا إطار واجهات",
            ],
            cellsEn: [
              "CLI tools and light servers",
              "Local Dart projects and pub packages",
              "A complete language without a UI framework",
            ],
          },
          {
            cellsAr: [
              "تعمق لغة وأنظمة",
              "Isolates وأداء وFFI بمدخل",
              "حدود الخيط الواحد وما بعدها",
            ],
            cellsEn: [
              "Language and systems depth",
              "Isolates, performance, and FFI introduction",
              "Single-thread limits and beyond",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "القفز لFlutter قبل إتقان Dart",
          en: "Jumping to Flutter before mastering Dart",
        },
        body: {
          ar: "نسخ ودجتات بلا فهم لغة ينهار عند أول خطأ null أو حالة. أنت الآن على الطريق الصحيح؛ أكمل مشروع التخرج التالي أولًا.",
          en: "Copying widgets without language understanding collapses at the first null or state error. You are now on the right path; finish the coming capstone first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حالة في كل مكان بلا حاجة",
          en: "State everywhere without need",
        },
        body: {
          ar: "StatefulWidget لكل شاشة تعقيد بلا داعٍ. ابدأ Stateless وارتقِ لحالة فقط حيث تتغير بيانات فعلًا.",
          en: "StatefulWidget for every screen is needless complexity. Start Stateless and rise to state only where data truly changes.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "نسيان const على الودجتات الثابتة",
          en: "Forgetting const on unchanging widgets",
        },
        body: {
          ar: "const تمنع إعادة بناء ما لا يتغير وتسرّع تطبيقك مجانًا. المحلل يقترحها؛ اقبل اقتراحه دائمًا تقريبًا.",
          en: "const prevents rebuilding what does not change and speeds your app for free. The analyzer suggests it; accept its suggestion almost always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قراءة شاشة وتسمية مفاهيمها",
          en: "Exercise 1: read a screen and name its concepts",
        },
        prompt: {
          ar: "خذ مثال العدّاد في الدرس واكتب قائمة بكل مفهوم Dart فيه وموضعه: وراثة وعموميات وخصوصية وإغلاق وconst ومعاملات مسماة.",
          en: "Take the counter example in the lesson and list every Dart concept in it and its place: inheritance, generics, privacy, closure, const, and named parameters.",
        },
        requirements: {
          ar: ["ستة مفاهيم على الأقل بمواضعها", "ربط كل مفهوم بسطر أو عنصر"],
          en: [
            "At least six concepts with places",
            "Each concept tied to a line or element",
          ],
        },
        hint: {
          ar: "State<CounterPage> عموميات، وonPressed إغلاق.",
          en: "State<CounterPage> is generics, onPressed is a closure.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var concepts = [\n    'وراثة: CounterPage ترث StatefulWidget',\n    'عموميات: State<CounterPage>',\n    'خصوصية: _count و_CounterPageState',\n    'إغلاق: onPressed يلتقط _increment',\n    'const: منشئ الودجت والأيقونة',\n    'معاملات مسماة: body وchild وonPressed',\n  ];\n  for (var concept in concepts) {\n    print(concept);\n  }\n}",
          explanation: {
            ar: "ستة مفاهيم من كورسك تعمل معًا في شاشة واحدة؛ قراءتك لها الآن شفافة هي دليل إتقان اللغة قبل الإطار.",
            en: "Six concepts from your course working together in one screen; your transparent reading of it now proves language mastery before the framework.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع Flutter أول مخطط",
          en: "Exercise 2: plan a first Flutter project",
        },
        prompt: {
          ar: "خطط كتابةً لمشروع قائمة مهام Flutter: شاشات وحالة وحفظ JSON واختبارات، مستخدمًا مفاهيم هذا الكورس بترتيب تنفيذ.",
          en: "Plan in writing a Flutter task-list project: screens, state, JSON persistence, and tests, using this course's concepts in execution order.",
        },
        requirements: {
          ar: ["خطة بمراحل مرتبة", "ربط كل مرحلة بمفهوم Dart"],
          en: ["A plan in ordered stages", "Each stage tied to a Dart concept"],
        },
        hint: {
          ar: "ابدأ نموذج مهمة fromJson/toJson قبل أي شاشة.",
          en: "Start with a task model fromJson/toJson before any screen.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var plan = [\n    '1. نموذج Task بأصناف وfromJson وtoJson',\n    '2. اختبارات نموذج وحفظ بـpackage:test',\n    '3. شاشة قائمة Stateless تعرض مهام ثابتة',\n    '4. حالة Stateful لإضافة وإكمال مهام',\n    '5. حفظ JSON محلي واسترجاعه عند البدء',\n    '6. ثلاثية جودة: format وanalyze وtest',\n  ];\n  for (var step in plan) {\n    print(step);\n  }\n}",
          explanation: {
            ar: "خطة تنفيذية مرتبة من النموذج للجودة، كل مرحلة تستعمل مهارة أتقنتها هنا؛ هذا مشروعك الأول بعد كورس Flutter مباشرة.",
            en: "An ordered execution plan from model to quality, each stage using a skill you mastered here; this is your first project right after the Flutter course.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل Dart تعلمتها مادة Flutter نفسها: منشئات وconst وnull ومجموعات وتزامن ونماذج.",
      "الودجت صنف ثابت بمنشئ مسمى وbuild؛ والحالة كائن حي منفصل يعيد البناء بـsetState.",
      "Stateless أولًا، وحالة فقط حيث تتغير بيانات فعلًا.",
      "خطوتك: Flutter SDK وكورس Flutter ومشروع مهام صغير يجمع مهاراتك.",
    ],
    takeawaysEn: [
      "All the Dart you learned is Flutter's very material: constructors, const, null, collections, async, models.",
      "A widget is an immutable class with named constructor and build; state is a separate living object rebuilding via setState.",
      "Stateless first, state only where data truly changes.",
      "Your step: Flutter SDK, the Flutter course, and a small tasks project gathering your skills.",
    ],
    glossary: [
      {
        term: "Widget",
        termAr: "ودجت",
        definition: {
          ar: "صنف ثابت يصف جزء واجهة بمنشئ مسمى وطريقة build.",
          en: "An immutable class describing a UI part with a named constructor and build method.",
        },
      },
      {
        term: "State",
        termAr: "حالة",
        definition: {
          ar: "بيانات متغيرة حية لشاشة تطلب إعادة بناء عند تغيرها.",
          en: "Living mutable screen data requesting rebuild when it changes.",
        },
      },
      {
        term: "setState",
        termAr: "إعلان تغير حالة",
        definition: {
          ar: "إخبار Flutter أن حالة تغيرت ليعيد بناء الوصف المتأثر.",
          en: "Telling Flutter state changed so it rebuilds the affected description.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import 'package:flutter/material.dart';\n\nclass Greeting extends StatelessWidget {\n  final String name;\n  const Greeting({super.key, required this.name});\n\n  @override\n  Widget build(BuildContext context) {\n    return Text('أهلًا $name');\n  }\n}",
    quiz: [
      {
        questionAr: "الودجت في جوهره بلغة Dart؟",
        questionEn: "A widget in its essence, in Dart terms?",
        optionsAr: [
          "دالة عالمية فقط",
          "خريطة JSON",
          "تدفق أحداث",
          "صنف ثابت بحقول final ومنشئ مسمى وطريقة build",
        ],
        optionsEn: [
          "Only a global function",
          "A JSON map",
          "An event stream",
          "An immutable class with final fields, named constructor, and build method",
        ],
        answer: 3,
        explanationAr: "فهم الصنف والمنشئ يجعل الودجت شفافًا من أول يوم.",
        explanationEn:
          "Understanding classes and constructors makes widgets transparent from day one.",
      },
      {
        questionAr: "الفرق بين Stateless وStateful؟",
        questionEn: "The difference between Stateless and Stateful?",
        optionsAr: [
          "الأول وصف بلا حالة داخلية، والثاني وصف ثابت وكائن حالة حي منفصل",
          "لا فرق",
          "الأول أسرع دائمًا بلا استثناء",
          "الثاني بلا build",
        ],
        optionsEn: [
          "The first describes with no internal state; the second is an immutable description plus a separate living state object",
          "No difference",
          "The first is always faster without exception",
          "The second has no build",
        ],
        answer: 0,
        explanationAr: "فصل الوصف عن الحالة قلب تصميم Flutter.",
        explanationEn:
          "Separating description from state is the heart of Flutter's design.",
      },
      {
        questionAr: "ماذا تفعل setState؟",
        questionEn: "What does setState do?",
        optionsAr: [
          "تحذف الشاشة",
          "تعلن تغير حالة وتطلب إعادة بناء الوصف المتأثر",
          "توقف التطبيق",
          "تحفظ ملفًا",
        ],
        optionsEn: [
          "Deletes the screen",
          "Declares state changed and requests rebuilding the affected description",
          "Stops the app",
          "Saves a file",
        ],
        answer: 1,
        explanationAr: "إعادة بناء رخيصة لأوصاف خفيفة تقارن بالفروق فقط.",
        explanationEn:
          "Cheap rebuilding of lightweight descriptions compared by differences only.",
      },
      {
        questionAr: "أين تظهر Future وStream في Flutter؟",
        questionEn: "Where do Future and Stream appear in Flutter?",
        optionsAr: [
          "تنسيق ألوان فقط",
          "أسماء ملفات",
          "جلب بيانات شبكة وحالة حية متدفقة",
          "لا تظهران",
        ],
        optionsEn: [
          "Color formatting only",
          "File names",
          "Network data fetching and live streaming state",
          "They do not appear",
        ],
        answer: 2,
        explanationAr: "تزامنك هنا هو بيانات وحالة Flutter هناك حرفيًا.",
        explanationEn:
          "Your async here is Flutter's data and state there, literally.",
      },
    ],
  },
  {
    slug: "dart-capstone-console-project",
    titleAr:
      "المشروع الختامي: تطبيق وحدة تحكم كامل بسلّم تقييم (Capstone Console Project)",
    titleEn:
      "Capstone: a complete console application with an evaluation rubric",
    summaryAr:
      "بناء مدير مهام وحدة تحكم يجمع الكورس كله: نماذج وحفظ JSON وبحث وفرز واختبارات، بمواصفات قبول وسلّم تقييم 100 نقطة.",
    summaryEn:
      "Building a console task manager gathering the whole course: models, JSON persistence, search, sorting, and tests, with acceptance specifications and a 100-point rubric.",
    duration: "180 دقيقة",
    source: "https://dart.dev/language",
    prerequisitesAr: ["الكورس كله؛ هذا مشروع إثبات الإتقان قبل Flutter."],
    prerequisitesEn: [
      "The whole course; this is the mastery-proof project before Flutter.",
    ],
    objectivesAr: [
      "تصميم تطبيق وحدة تحكم بمواصفات قبول واضحة قبل الشيفرة.",
      "نمذجة مهام بأصناف وتعداد أولوية وحفظ JSON واسترجاعه.",
      "تنفيذ إضافة وعرض وإكمال وحذف وبحث وفرز بعمليات مجموعات.",
      "اختبار منطق المشروع باختبارات وحدوية وحالات حدية.",
      "تقييم عملك بسلّم 100 نقطة وتحديد خطوة تحسين تالية.",
    ],
    objectivesEn: [
      "Design a console application with clear acceptance specifications before code.",
      "Model tasks with classes and a priority enum, persisting and restoring JSON.",
      "Implement add, list, complete, delete, search, and sort with collection operations.",
      "Test project logic with unit tests and edge cases.",
      "Evaluate your work with a 100-point rubric and identify a next improvement step.",
    ],
    explanationAr: [
      "مشروعك الختامي مدير مهام وحدة تحكم كامل: إضافة مهام بعنوان وأولوية، وعرضها مرتبة، وإكمالها وحذفها، وبحث نصي، وحفظ JSON في ملف واسترجاعه عند البدء، وواجهة أوامر نصية بسيطة. لا واجهة رسومية هنا قصدًا: إثبات اللغة والتصميم والاختبار قبل أن يخفي Flutter أي ضعف خلف ودجتات جميلة. مواصفات القبول قبل الشيفرة: كل أمر يعمل، والبيانات تبقى بعد الإغلاق، والفاسد لا ينهار به البرنامج، والاختبارات خضراء.",
      "البنية المقترحة طبقات نظيفة: نموذج Task بتعداد Priority وfromJson/toJson، ومستودع TaskRepository يحفظ ويسترجع ملفًا، ومنطق خدمة يضيف ويبحث ويفرز، وواجهة main تقرأ أوامر وتطبع. فصل الطبقات يجعل الاختبار سهلًا: تختبر النموذج والخدمة دون ملفات حقيقية غالبًا، وواجهة رقيقة لا منطق فيها. هذا التصميم نفسه ينتقل لFlutter: نموذج وخدمة وحالة وشاشة.",
      "سلّم التقييم 100 نقطة: نموذج وسلامة أنواع 20، وحفظ واسترجاع JSON آمن 20، وعمليات بحث وفرز وترشيح 15، ومعالجة أخطاء وغياب 15، واختبارات منطق وحدود 15، وجودة شيفرة بثلاثية format وanalyze وtest وتوثيق 15. قيّم نفسك بصدق نقطة نقطة؛ ما دون 60 بوابة وحدة لا يجتاز، و85 فأكثر إتقان يستحق الانتقال لFlutter بثقة.",
    ],
    explanationEn: [
      "Your capstone is a complete console task manager: adding tasks with title and priority, listing them sorted, completing and deleting, text search, JSON persistence to a file restored at startup, and a simple text command interface. No graphical UI here deliberately: proving language, design, and testing before Flutter hides any weakness behind pretty widgets. Acceptance specifications before code: every command works, data survives closing, corruption does not crash the program, and tests are green.",
      "The proposed structure is clean layers: a Task model with Priority enum and fromJson/toJson, a TaskRepository saving and restoring a file, service logic adding, searching, and sorting, and a main interface reading commands and printing. Layer separation makes testing easy: you test model and service mostly without real files, with a thin interface holding no logic. This same design transfers to Flutter: model, service, state, and screen.",
      "The evaluation rubric is 100 points: model and type safety 20, safe JSON persistence and restore 20, search, sort, and filter operations 15, error and absence handling 15, logic and boundary tests 15, and code quality with the format, analyze, and test trio plus documentation 15. Score yourself honestly point by point; below 60 does not pass the unit gate, and 85 or more is mastery deserving confident transition to Flutter.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نموذج المهمة (Start here: the task model)",
          en: "Start here: an easy example first — the task model",
        },
        paragraphs: {
          ar: [
            "قلب المشروع نموذج مهمة آمن الأنواع بتعداد أولوية وتحويل JSON. ابنِ عليه بقية الطبقات.",
          ],
          en: [
            "The project heart is a type-safe task model with priority enum and JSON conversion. Build the other layers on it.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "enum Priority { low, medium, high }\n\nclass Task {\n  final String id;\n  final String title;\n  final Priority priority;\n  final bool done;\n\n  const Task({\n    required this.id,\n    required this.title,\n    this.priority = Priority.medium,\n    this.done = false,\n  });\n\n  Task copyWith({bool? done}) {\n    return Task(\n      id: id,\n      title: title,\n      priority: priority,\n      done: done ?? this.done,\n    );\n  }\n\n  Map<String, dynamic> toJson() => {\n        'id': id,\n        'title': title,\n        'priority': priority.name,\n        'done': done,\n      };\n\n  factory Task.fromJson(Map<String, dynamic> json) {\n    return Task(\n      id: json['id'] is String ? json['id'] as String : '',\n      title: json['title'] is String ? json['title'] as String : 'بلا عنوان',\n      priority: Priority.values.firstWhere(\n        (p) => p.name == json['priority'],\n        orElse: () => Priority.medium,\n      ),\n      done: json['done'] is bool ? json['done'] as bool : false,\n    );\n  }\n}\n\nvoid main() {\n  const task = Task(id: '1', title: 'تعلم Dart', priority: Priority.high);\n  print(task.toJson());\n  var restored = Task.fromJson(task.toJson());\n  print('${restored.title} - ${restored.priority.name} - منجزة؟ ${restored.done}');\n}",
          explanation: {
            ar: "(1) تعداد أولوية بثلاث قيم. (2) فارغ. (3) صنف Task. (4) معرّف نهائي. (5) عنوان نهائي. (6) أولوية نهائية. (7) حالة إنجاز نهائية. (8) فارغ. (9) منشئ ثابت بمعاملات مسماة. (10) معرّف إلزامي. (11) عنوان إلزامي. (12) أولوية افتراضية متوسطة. (13) إنجاز افتراضي خطأ. (14) إغلاق المنشئ. (15) فارغ. (16) copyWith لنسخة معدلة بثبات النموذج. (17) إرجاع مهمة جديدة. (18) نفس المعرّف. (19) نفس العنوان. (20) نفس الأولوية. (21) إنجاز جديد أو الحالي بـ??. (22) إغلاق الإرجاع. (23) إغلاق copyWith. (24) فارغ. (25) toJson خريطة جاهزة. (26) معرّف. (27) عنوان. (28) أولوية باسمها النصي. (29) إنجاز. (30) إغلاق الخريطة. (31) فارغ. (32) fromJson مصنعي آمن. (33) إرجاع مهمة محولة. (34) معرّف ببديل فارغ. (35) عنوان ببديل. (36) أولوية بحث بالاسم في قيم التعداد. (37) مطابقة الاسم. (38) بديل متوسطة عند الفساد. (39) إغلاق البحث. (40) إنجاز ببديل خطأ. (41) إغلاق الإرجاع. (42) إغلاق المصنعي. (43) إغلاق الصنف. (44) فارغ. (45) main. (46) مهمة ثابتة عالية الأولوية. (47) طباعة خريطتها. (48) استرجاعها من خريطتها. (49) طباعة المسترجعة. (50) إغلاق main. نموذج ثابت آمن قابل للحفظ والاسترجاع والاختبار.",
            en: "(1) Priority enum with three values. (2) Blank. (3) Class Task. (4) Final id. (5) Final title. (6) Final priority. (7) Final done state. (8) Blank. (9) Const constructor with named parameters. (10) Required id. (11) Required title. (12) Medium priority default. (13) Done defaults false. (14) Close constructor. (15) Blank. (16) copyWith for a modified copy with model immutability. (17) Return a new task. (18) Same id. (19) Same title. (20) Same priority. (21) New done or current via ??. (22) Close return. (23) Close copyWith. (24) Blank. (25) toJson ready map. (26) Id. (27) Title. (28) Priority by text name. (29) Done. (30) Close map. (31) Blank. (32) Safe factory fromJson. (33) Return converted task. (34) Id with empty fallback. (35) Title with fallback. (36) Priority searched by name in enum values. (37) Name match. (38) Medium fallback on corruption. (39) Close search. (40) Done with false fallback. (41) Close return. (42) Close factory. (43) Close class. (44) Blank. (45) main. (46) Const high-priority task. (47) Print its map. (48) Restore it from its map. (49) Print restored. (50) Close main. An immutable safe model ready to persist, restore, and test.",
          },
          expectedOutput:
            "{id: 1, title: تعلم Dart, priority: high, done: false}\nتعلم Dart - high - منجزة؟ false",
        },
      },
      {
        title: {
          ar: "خدمة مهام: بحث وفرز وترشيح (Task service: search, sort, and filter)",
          en: "Task service: search, sort, and filter",
        },
        paragraphs: {
          ar: [
            "منطق خدمة نقي قابل للاختبار بلا ملفات ولا واجهة: إضافة وبحث وفرز بأولوية.",
          ],
          en: [
            "Pure service logic testable without files or UI: add, search, and priority sorting.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "enum Priority { low, medium, high }\n\nclass Task {\n  final String title;\n  final Priority priority;\n  final bool done;\n  const Task(this.title, {this.priority = Priority.medium, this.done = false});\n}\n\nclass TaskService {\n  final List<Task> _tasks = [];\n\n  void add(Task task) => _tasks.add(task);\n\n  List<Task> search(String query) {\n    return _tasks.where((t) => t.title.contains(query)).toList();\n  }\n\n  List<Task> sortedByPriority() {\n    var copy = [..._tasks];\n    copy.sort((a, b) => b.priority.index.compareTo(a.priority.index));\n    return copy;\n  }\n\n  int get remaining => _tasks.where((t) => !t.done).length;\n}\n\nvoid main() {\n  var service = TaskService();\n  service.add(const Task('شراء حليب', priority: Priority.low));\n  service.add(const Task('إنهاء كورس Dart', priority: Priority.high));\n  service.add(const Task('مراجعة Dart', priority: Priority.medium));\n  for (var task in service.sortedByPriority()) {\n    print('${task.priority.name}: ${task.title}');\n  }\n  print('بحث Dart: ${service.search('Dart').length} مهام');\n  print('المتبقي: ${service.remaining}');\n}",
          explanation: {
            ar: "(1) تعداد أولوية. (2) فارغ. (3) صنف مهمة مبسط للخدمة. (4) عنوان. (5) أولوية. (6) إنجاز. (7) منشئ ثابت بافتراضيات. (8) إغلاق. (9) فارغ. (10) خدمة مهام. (11) قائمة خاصة. (12) فارغ. (13) إضافة سهمية. (14) فارغ. (15) بحث نصي. (16) where باحتواء العنوان وtoList. (17) إغلاق البحث. (18) فارغ. (19) فرز بأولوية. (20) نسخ القائمة حفظًا للأصل. (21) فرز تنازلي بمؤشر التعداد. (22) إرجاع النسخة المفرزة. (23) إغلاق. (24) فارغ. (25) خاصية متبقي بعدّ غير المنجز. (26) إغلاق الخدمة. (27) فارغ. (28) main. (29) خدمة جديدة. (30) إضافة منخفضة. (31) إضافة عالية. (32) إضافة متوسطة. (33) مرور على المفرزة. (34) طباعة أولوية وعنوان. (35) إغلاق الحلقة. (36) بحث Dart يعطي مهمتين. (37) متبقي ثلاث. (38) إغلاق main. منطق نقي يختبر بلا قرص ولا شاشة.",
            en: "(1) Priority enum. (2) Blank. (3) Simplified task class for the service. (4) Title. (5) Priority. (6) Done. (7) Const constructor with defaults. (8) Close. (9) Blank. (10) Task service. (11) Private list. (12) Blank. (13) Arrow add. (14) Blank. (15) Text search. (16) where by title containment and toList. (17) Close search. (18) Blank. (19) Priority sorting. (20) Copy the list preserving the original. (21) Descending sort by enum index. (22) Return the sorted copy. (23) Close. (24) Blank. (25) Remaining property counting unfinished. (26) Close service. (27) Blank. (28) main. (29) New service. (30) Add low. (31) Add high. (32) Add medium. (33) Iterate sorted. (34) Print priority and title. (35) Close loop. (36) Dart search gives two tasks. (37) Remaining three. (38) Close main. Pure logic tested without disk or screen.",
          },
          expectedOutput:
            "high: إنهاء كورس Dart\nmedium: مراجعة Dart\nlow: شراء حليب\nبحث Dart: 2 مهام\nالمتبقي: 3",
        },
      },
      {
        title: {
          ar: "حفظ واسترجاع واختبار ختامي (Persistence, restore, and final testing)",
          en: "Persistence, restore, and final testing",
        },
        paragraphs: {
          ar: [
            "مستودع ملف JSON ببدائل آمنة، واختبار منطق يثبت القبول. اكمل الواجهة النصية بنفسك بحسب المواصفات.",
          ],
          en: [
            "A JSON file repository with safe fallbacks, and a logic test proving acceptance. Complete the text interface yourself per specifications.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "import 'dart:convert';\nimport 'dart:io';\n\nFuture<void> saveTasks(List<Map<String, dynamic>> tasks) async {\n  await File('tasks.json').writeAsString(jsonEncode(tasks));\n}\n\nFuture<List<Map<String, dynamic>>> loadTasks() async {\n  var file = File('tasks.json');\n  if (!await file.exists()) return [];\n  try {\n    var decoded = jsonDecode(await file.readAsString());\n    if (decoded is List) {\n      return decoded.whereType<Map<String, dynamic>>().toList();\n    }\n  } catch (_) {\n    return [];\n  }\n  return [];\n}\n\nvoid main() async {\n  await saveTasks([\n    {'title': 'تعلم Dart', 'done': true},\n    {'title': 'بناء مشروع', 'done': false},\n  ]);\n  var loaded = await loadTasks();\n  print('استرجعت ${loaded.length} مهام');\n  print('أول مهمة: ${loaded.first['title']}');\n}",
          explanation: {
            ar: "(1) استيراد convert. (2) استيراد io للملفات. (3) فارغ. (4) دالة حفظ غير متزامنة. (5) كتابة JSON مرمز لملف وانتظارها. (6) إغلاق. (7) فارغ. (8) دالة استرجاع ترجع قائمة خرائط. (9) كائن ملف. (10) غياب الملف يعني قائمة فارغة لا انهيار. (11) try لفساد محتمل. (12) قراءة وفك JSON. (13) فحص أن المفكوك قائمة بأنماط is. (14) ترشيح خرائط صالحة فقط وإرجاعها. (15) إغلاق الفحص. (16) catch لأي فساد. (17) بديل قائمة فارغة آمنة. (18) إغلاق catch. (19) بديل أخير لأي شكل آخر. (20) إغلاق الاسترجاع. (21) فارغ. (22) main غير متزامنة. (23) حفظ مهمتين يبدأ. (24) مهمة منجزة. (25) مهمة متبقية. (26) إغلاق الحفظ. (27) استرجاع من الملف. (28) طباعة العدد. (29) طباعة أول عنوان. (30) إغلاق main. في مشروعك الكامل تربط هذا بنموذج Task وخدمته وواجهة أوامر واختبارات.",
            en: "(1) Import convert. (2) Import io for files. (3) Blank. (4) Async save function. (5) Write encoded JSON to a file and await it. (6) Close. (7) Blank. (8) Load function returning a list of maps. (9) File object. (10) Absent file means empty list, no crash. (11) try for possible corruption. (12) Read and decode JSON. (13) Check decoded is a list with is pattern. (14) Filter valid maps only and return them. (15) Close check. (16) catch for any corruption. (17) Safe empty-list fallback. (18) Close catch. (19) Final fallback for any other shape. (20) Close load. (21) Blank. (22) Async main. (23) Save two tasks begins. (24) Done task. (25) Remaining task. (26) Close save. (27) Load from file. (28) Print count. (29) Print first title. (30) Close main. In your full project you connect this to the Task model, its service, a command interface, and tests.",
          },
          expectedOutput: "استرجعت 2 مهام\nأول مهمة: تعلم Dart",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "سلّم تقييم المشروع الختامي 100 نقطة (Capstone rubric, 100 points)",
          en: "Capstone rubric, 100 points",
        },
        headers: {
          ar: ["معيار", "نقاط", "دليل النجاح"],
          en: ["Criterion", "Points", "Evidence of success"],
        },
        rows: [
          {
            cellsAr: [
              "نموذج وسلامة أنواع",
              "20",
              "Task ثابت بتعداد وfromJson/toJson آمنين",
            ],
            cellsEn: [
              "Model and type safety",
              "20",
              "Immutable Task with enum and safe fromJson/toJson",
            ],
          },
          {
            cellsAr: [
              "حفظ واسترجاع JSON",
              "20",
              "بيانات تبقى بعد الإغلاق وفساد لا ينهار",
            ],
            cellsEn: [
              "JSON persistence and restore",
              "20",
              "Data survives closing, corruption does not crash",
            ],
          },
          {
            cellsAr: [
              "عمليات بحث وفرز وترشيح",
              "15",
              "أوامر تعمل بنتائج صحيحة مرتبة",
            ],
            cellsEn: [
              "Search, sort, and filter operations",
              "15",
              "Commands work with correct ordered results",
            ],
          },
          {
            cellsAr: [
              "معالجة أخطاء وغياب",
              "15",
              "إدخال فاسد وملف غائب ببدائل واضحة",
            ],
            cellsEn: [
              "Error and absence handling",
              "15",
              "Bad input and absent file with clear fallbacks",
            ],
          },
          {
            cellsAr: [
              "اختبارات منطق وحدود",
              "15",
              "اختبارات خضراء لمسارات حرجة وحدية",
            ],
            cellsEn: [
              "Logic and boundary tests",
              "15",
              "Green tests for critical and edge paths",
            ],
          },
          {
            cellsAr: [
              "جودة شيفرة وتوثيق",
              "15",
              "format وanalyze وtest نظيفة وتوثيق واجهات",
            ],
            cellsEn: [
              "Code quality and documentation",
              "15",
              "Clean format, analyze, test, and documented APIs",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء واجهة قبل نموذج ومنطق",
          en: "Building interface before model and logic",
        },
        body: {
          ar: "واجهة جميلة فوق منطق متشابك تنهار عند أول تغيير. نموذج وخدمة واختبار أولًا، وواجهة رقيقة أخيرًا.",
          en: "A pretty interface over tangled logic collapses at the first change. Model, service, and tests first; thin interface last.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حفظ بلا استرجاع مختبر",
          en: "Persistence without tested restore",
        },
        body: {
          ar: "حفظ لا يُسترجع بنجاح وهم إنجاز. اختبر دورة كاملة: احفظ وأغلق واسترجع وقارن، وافسد الملف عمدًا وتأكد من البديل.",
          en: "Saving that never restores successfully is an illusion of achievement. Test a full cycle: save, close, restore, compare, and deliberately corrupt the file to verify the fallback.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "توسيع نطاق المشروع بلا حدود",
          en: "Expanding project scope without limits",
        },
        body: {
          ar: "ميزات لا تنتهي تعني مشروعًا لا يكتمل ولا يُقيّم. التزم مواصفات القبول، وقيّم بسلّم، ثم حسّن بمرحلة تالية واعية.",
          en: "Endless features mean a project never completed or evaluated. Commit to acceptance specifications, score by rubric, then improve in a conscious next phase.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ المشروع الكامل",
          en: "Exercise 1: implement the full project",
        },
        prompt: {
          ar: "نفّذ مدير المهام كاملًا في مشروعك المحلي: نموذج وخدمة ومستودع JSON وواجهة أوامر إضافة وعرض وإكمال وحذف وبحث، بمواصفات قبول الدرس.",
          en: "Implement the full task manager in your local project: model, service, JSON repository, and a command interface for add, list, complete, delete, and search, per the lesson's acceptance specifications.",
        },
        requirements: {
          ar: [
            "كل الأوامر الخمسة تعمل",
            "بيانات تبقى بعد الإغلاق والتشغيل",
            "فساد ملف لا ينهار بالبرنامج",
          ],
          en: [
            "All five commands work",
            "Data survives close and rerun",
            "File corruption does not crash the program",
          ],
        },
        hint: {
          ar: "ابدأ بالنموذج والخدمة واختباراتهما قبل واجهة الأوامر.",
          en: "Start with model, service, and their tests before the command interface.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var commands = ['add', 'list', 'done', 'delete', 'search'];\n  print('أوامر المشروع: ${commands.join(' | ')}');\n  print('مواصفات القبول: عمل وحفظ وفساد آمن واختبارات خضراء');\n}",
          explanation: {
            ar: "هذا هيكل القبول الذي تنفذ ضده مشروعك الكامل محليًا؛ الشيفرة الكاملة تجمع نموذج وخدمة وحفظ أقسام الدرس وواجهة أوامر تقرأ stdin وتطبع نتائج.",
            en: "This is the acceptance structure against which you implement your full project locally; complete code joins the lesson's model, service, and persistence sections with a command interface reading stdin and printing results.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبارات قبول وتقييم ذاتي",
          en: "Exercise 2: acceptance tests and self-evaluation",
        },
        prompt: {
          ar: "اكتب اختبارات قبول لمنطق مشروعك: إضافة وبحث وفرز وإكمال واسترجاع JSON، ثم قيّم نفسك بسلّم الدرس نقطة نقطة ودوّن تحسينًا تاليًا واحدًا.",
          en: "Write acceptance tests for your project logic: add, search, sort, complete, and JSON restore, then score yourself by the lesson rubric point by point and note one next improvement.",
        },
        requirements: {
          ar: ["خمسة اختبارات قبول خضراء", "تقييم مكتوب بستة معايير"],
          en: [
            "Five green acceptance tests",
            "Written evaluation by six criteria",
          ],
        },
        hint: {
          ar: "اختبر الخدمة والنموذج دون ملفات حقيقية غالبًا.",
          en: "Test service and model mostly without real files.",
        },
        solution: {
          language: "dart",
          code: "import 'package:test/test.dart';\n\nvoid main() {\n  test('قبول: بحث يجد المطابق فقط', () {\n    var titles = ['تعلم Dart', 'شراء حليب', 'مراجعة Dart'];\n    var found = titles.where((t) => t.contains('Dart')).toList();\n    expect(found.length, 2);\n  });\n\n  test('قبول: فرز تنازلي صحيح', () {\n    var scores = [78, 92, 55]..sort((a, b) => b.compareTo(a));\n    expect(scores, [92, 78, 55]);\n  });\n}",
          explanation: {
            ar: "اختبارا قبول نموذجيان يوضحان النمط؛ مشروعك الكامل يوسعهما لخمسة على منطقك الحقيقي، والتقييم الصادق بسلّم يحدد خطوتك التالية.",
            en: "Two model acceptance tests showing the pattern; your full project expands them to five on your real logic, and honest rubric scoring identifies your next step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي بمواصفات قبول قبل شيفرة: أوامر تعمل وبيانات تبقى وفساد آمن واختبارات خضراء.",
      "طبقات نظيفة: نموذج وخدمة ومستودع وواجهة رقيقة، تنتقل لFlutter كما هي.",
      "سلّم 100 نقطة: دون 60 لا اجتياز، و85 فأكثر إتقان يستحق Flutter بثقة.",
      "أكملت Dart من الصفر لغة كاملة؛ Flutter الآن إطار فوق أرض صلبة لا نسخ أعمى.",
    ],
    takeawaysEn: [
      "A capstone with acceptance specifications before code: working commands, surviving data, safe corruption, green tests.",
      "Clean layers: model, service, repository, thin interface — transferring to Flutter as-is.",
      "A 100-point rubric: below 60 no pass, 85 or more mastery deserving confident Flutter.",
      "You completed Dart from zero as a full language; Flutter is now a framework on solid ground, not blind copying.",
    ],
    glossary: [
      {
        term: "Capstone project",
        termAr: "مشروع ختامي",
        definition: {
          ar: "مشروع جامع يثبت إتقان مهارات كورس كامل بمواصفات قبول.",
          en: "A gathering project proving mastery of a whole course's skills by acceptance specifications.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم تقييم",
        definition: {
          ar: "معايير ونقاط معلنة لتقييم عمل بموضوعية قابلة للتتبع.",
          en: "Declared criteria and points for objectively traceable evaluation of work.",
        },
      },
      {
        term: "Repository",
        termAr: "مستودع بيانات",
        definition: {
          ar: "طبقة تحفظ البيانات وتسترجعها معزولة عن منطق العمل والواجهة.",
          en: "A layer persisting and restoring data, isolated from business logic and UI.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  var rubric = {\n    'نموذج وسلامة أنواع': 20,\n    'حفظ واسترجاع JSON': 20,\n    'بحث وفرز وترشيح': 15,\n    'أخطاء وغياب': 15,\n    'اختبارات': 15,\n    'جودة وتوثيق': 15,\n  };\n  var total = rubric.values.fold(0, (a, b) => a + b);\n  print('مجموع السلّم: $total نقطة');\n}",
    quiz: [
      {
        questionAr: "ترتيب بناء المشروع الختامي الصحيح؟",
        questionEn: "Correct capstone build order?",
        optionsAr: [
          "مواصفات قبول ثم نموذج وخدمة واختبار ثم واجهة رقيقة",
          "واجهة جميلة ثم منطق متشابك",
          "حفظ فقط بلا استرجاع",
          "ميزات لا تنتهي بلا مواصفات",
        ],
        optionsEn: [
          "Acceptance specifications, then model, service, and tests, then thin interface",
          "Pretty interface, then tangled logic",
          "Saving only with no restore",
          "Endless features with no specifications",
        ],
        answer: 0,
        explanationAr:
          "طبقات نظيفة بمواصفات سابقة تجعل الإكمال والتقييم ممكنين.",
        explanationEn:
          "Clean layers with prior specifications make completion and evaluation possible.",
      },
      {
        questionAr: "دليل حفظ ناجح حقيقي؟",
        questionEn: "Evidence of truly successful persistence?",
        optionsAr: [
          "كتابة ملف مرة واحدة",
          "دورة كاملة: حفظ وإغلاق واسترجاع ومقارنة، وفساد ببديل آمن",
          "وجود ملف في المجلد",
          "طباعة رسالة نجاح",
        ],
        optionsEn: [
          "Writing a file once",
          "A full cycle: save, close, restore, compare, and corruption with safe fallback",
          "A file existing in the folder",
          "Printing a success message",
        ],
        answer: 1,
        explanationAr: "الاسترجاع المختبر وحده يثبت الحفظ لا الكتابة وحدها.",
        explanationEn:
          "Tested restore alone proves persistence, not writing alone.",
      },
      {
        questionAr: "نتيجة سلّم 88 تعني؟",
        questionEn: "A rubric score of 88 means?",
        optionsAr: [
          "رسوب دون بوابة 60",
          "كمال مطلق بلا تحسين",
          "إتقان فوق 85 يستحق الانتقال لFlutter بثقة",
          "حاجة لإعادة الكورس كله",
        ],
        optionsEn: [
          "Failure below the 60 gate",
          "Absolute perfection with no improvement",
          "Mastery above 85 deserving confident transition to Flutter",
          "Need to repeat the whole course",
        ],
        answer: 2,
        explanationAr: "85 فأكثر إتقان، وبين 60 و84 اجتياز بتحسينات محددة.",
        explanationEn:
          "85 or more is mastery; between 60 and 84 is a pass with identified improvements.",
      },
      {
        questionAr: "لماذا واجهة تحكم لا رسومية في الختامي؟",
        questionEn: "Why a console interface, not graphical, in the capstone?",
        optionsAr: [
          "لأن Dart لا تدعم واجهات",
          "لأن الرسوميات ممنوعة",
          "لتوفير الوقت فقط",
          "إثبات لغة وتصميم واختبار قبل أن يخفي Flutter ضعفًا خلف ودجتات",
        ],
        optionsEn: [
          "Because Dart does not support interfaces",
          "Because graphics are forbidden",
          "Only to save time",
          "Proving language, design, and testing before Flutter hides weakness behind widgets",
        ],
        answer: 3,
        explanationAr: "الأساس الصلب أولًا، ثم إطار فوقه بثقة.",
        explanationEn:
          "Solid foundation first, then a framework on top with confidence.",
      },
    ],
  },
];
