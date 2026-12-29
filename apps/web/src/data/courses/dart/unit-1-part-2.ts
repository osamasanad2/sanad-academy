import type { CourseLesson } from "@/data/course-types";

export const dartUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "dart-functions-closures-parameters",
    titleAr:
      "الدوال والإغلاقات والمعاملات المسماة والاختيارية (Functions, Closures and Parameters)",
    titleEn: "Functions, closures, and named and optional parameters",
    summaryAr:
      "تعريف الدوال وإرجاع القيم، والمعاملات الموضعية والمسماة والاختيارية بـrequired وقيم افتراضية، والدوال كقيم والإغلاقات التي تلتقط بيئتها.",
    summaryEn:
      "Defining functions and returning values, positional, named, and optional parameters with required and defaults, functions as values, and closures capturing their environment.",
    duration: "95 دقيقة",
    source: "https://dart.dev/language/functions",
    prerequisitesAr: ["التحكم والحلقات وسلامة null من الدروس السابقة."],
    prerequisitesEn: [
      "Control flow, loops, and null safety from previous lessons.",
    ],
    objectivesAr: [
      "تعريف دوال بأنواع إرجاع ومعاملات واضحة واستدعاؤها بثقة.",
      "التمييز بين المعاملات الموضعية والمسماة والاختيارية واختيار الأنسب لواجهة مقروءة.",
      "استخدام required والقيم الافتراضية في المعاملات المسماة بأمان null.",
      "تمرير الدوال كقيم واستخدام الدوال المجهولة والسهمية باختصار مقروء.",
      "شرح الإغلاقات وكيف تلتقط متغيرات بيئتها وتحتفظ بها.",
    ],
    objectivesEn: [
      "Define functions with clear return and parameter types and call them confidently.",
      "Distinguish positional, named, and optional parameters and choose for a readable API.",
      "Use required and default values in named parameters with null safety.",
      "Pass functions as values and use anonymous and arrow functions readably.",
      "Explain closures and how they capture and retain their environment's variables.",
    ],
    explanationAr: [
      "الدالة وحدة إعادة الاستخدام الأولى: اسم يصف فعلًا، ومعاملات بأنواع معلنة، وقيمة إرجاع بنوع معلن، وجسم يفعل شيئًا واحدًا واضحًا. اكتب الأنواع في توقيع الدالة دائمًا تقريبًا؛ فهي توثيق يفحصه المترجم. الدالة التي لا تُرجع قيمة نوعها void، والتي تُرجع تعبيرًا واحدًا تختصر بسهم: int square(int x) => x * x؛ والسهم اختصار إرجاع لا أسلوب مختلف.",
      "المعاملات نوعان كبيران: موضعية تُمرر بالترتيب (لواحد أو اثنين واضحين)، ومسماة بين {} تُمرر بالاسم (للكثير أو الاختياري أو المتشابه النوع). المسماة اختيارية افتراضيًا: قابلة لـnull، أو بقيمة افتراضية، أو required إلزامية. في Flutter كل منشئات الودجتات تقريبًا معاملات مسماة، فإتقانها هنا يجعل شيفرة الواجهات مقروءة كجمل.",
      "الدوال قيم من الدرجة الأولى: تُسند وتُمرر وتُرجع. الدالة المجهولة تُكتب حيث تُستخدم، خاصة مع المجموعات: numbers.map((n) => n * 2). ونوع الدالة توقيع: int Function(int). والإغلاق (Closure) دالة تلتقط متغيرات بيئتها وتحتفظ بها حية بعد انتهاء الدالة الخارجية — أساس معالجات أحداث Flutter (onPressed تلتقط حالة الشاشة) والبرمجة الوظيفية في الدرس التالي.",
    ],
    explanationEn: [
      "A function is the first unit of reuse: a name describing an action, parameters with declared types, a return value with a declared type, and a body doing one clear thing. Write types in function signatures almost always; they are documentation the compiler checks. A function returning nothing is void, and one returning a single expression shortens with an arrow: int square(int x) => x * x; the arrow is a return shorthand, not a different style.",
      "Parameters come in two big kinds: positional, passed by order (for one or two obvious ones), and named in {}, passed by name (for many, optional, or same-typed ones). Named parameters are optional by default: nullable, with a default value, or required. In Flutter almost all widget constructors use named parameters, so mastering them here makes UI code read like sentences.",
      "Functions are first-class values: assigned, passed, and returned. An anonymous function is written where used, especially with collections: numbers.map((n) => n * 2). A function type is a signature: int Function(int). And a closure captures its environment's variables and keeps them alive after the outer function ends — the basis of Flutter event handlers (onPressed captures screen state) and next lesson's functional programming.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة تحيي بالاسم، تُستدعى مرتين بقيمتين مختلفتين. لاحظ أن تعريف الدالة خارج main وأن main تستدعيها.",
          ],
          en: [
            "A function greeting by name, called twice with different values. Note the function is defined outside main and main calls it.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "String greet(String name) {\n  return 'أهلًا $name';\n}\n\nvoid main() {\n  print(greet('سارة'));\n  print(greet('عمر'));\n}",
          explanation: {
            ar: "(1) تعريف greet تأخذ معاملًا نصيًا name وتُرجع String. (2) return تُرجع النص وتنهي الدالة. (3) إغلاق جسم الدالة. (4) سطر فارغ. (5) main نقطة البداية. (6) استدعاء greet بسارة وطباعة ما تُرجعه. (7) استدعاء ثانٍ بعمر؛ نفس الشيفرة، نتيجتان. هذا جوهر إعادة الاستخدام.",
            en: "(1) Define greet taking a String parameter name and returning String. (2) return sends back the text and ends the function. (3) Close the function body. (4) Blank line. (5) main is the entry point. (6) Call greet with Sara and print what it returns. (7) A second call with Omar; same code, two results. That is the essence of reuse.",
          },
          expectedOutput: "أهلًا سارة\nأهلًا عمر",
        },
      },
      {
        title: {
          ar: "المعاملات المسماة وrequired والقيم الافتراضية (Named parameters, required, and defaults)",
          en: "Named parameters, required, and defaults",
        },
        paragraphs: {
          ar: [
            "حين تتعدد المعاملات أو تتشابه أنواعها تصبح الموضعية فخًا: createUser('سارة', 'القاهرة', true) لا يقول ما تعنيه true. المسماة توثق ذاتيًا عند الاستدعاء، وrequired تفرض الأساسي، والافتراضيات تعفي من الشائع. القيم الافتراضية يجب أن تكون ثابتات ترجمة. قاعدة: معامل أو اثنان واضحان موضعيًا، وما زاد أو اختياري أو bool فمسمى.",
          ],
          en: [
            "When parameters multiply or share types, positional becomes a trap: createUser('Sara', 'Cairo', true) does not say what true means. Named parameters self-document calls, required enforces the essential, and defaults spare the common case. Default values must be compile-time constants. Rule: one or two obvious parameters positional; anything more, optional, or boolean named.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "String ticket({required String name, String seat = 'عادية', bool meal = false}) {\n  return '$name - مقعد $seat - وجبة: ${meal ? 'نعم' : 'لا'}';\n}\n\nvoid main() {\n  print(ticket(name: 'سارة'));\n  print(ticket(name: 'عمر', seat: 'أعمال', meal: true));\n}",
          explanation: {
            ar: "(1) ticket بمعاملات مسماة: name إلزامي required، وseat افتراضيته عادية، وmeal افتراضيته false. (2) إرجاع نص يضمّن الثلاثة مع تعبير شرطي للوجبة. (3) إغلاق. (4) فارغ. (5) main. (6) استدعاء بالاسم فقط فتعمل الافتراضيات. (7) استدعاء كامل بأسمائه، مقروء كجملة. احذف name وسيوقفك المترجم فورًا.",
            en: "(1) ticket with named parameters: name is required, seat defaults to standard, meal defaults to false. (2) Return text interpolating all three with a conditional for the meal. (3) Close. (4) Blank. (5) main. (6) Call with name only, defaults apply. (7) Full named call, reading like a sentence. Delete name and the compiler stops you instantly.",
          },
          expectedOutput:
            "سارة - مقعد عادية - وجبة: لا\nعمر - مقعد أعمال - وجبة: نعم",
        },
      },
      {
        title: {
          ar: "الدوال كقيم والإغلاقات (Functions as values and closures)",
          en: "Functions as values and closures",
        },
        paragraphs: {
          ar: [
            "عدّاد الإغلاق يحتفظ بمتغيره الخاص بين الاستدعاءات، وكل عدّاد تنشئه مستقل عن غيره. هذا النمط نفسه يبني معالجات أزرار Flutter التي تتذكر حالة شاشتها.",
          ],
          en: [
            "The closure counter keeps its own variable between calls, and each counter you create is independent. This same pattern builds Flutter button handlers that remember their screen's state.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "int Function() makeCounter() {\n  var count = 0;\n  return () {\n    count++;\n    return count;\n  };\n}\n\nvoid main() {\n  var counter = makeCounter();\n  print(counter());\n  print(counter());\n  var other = makeCounter();\n  print(other());\n}",
          explanation: {
            ar: "(1) makeCounter تُرجع دالة نوعها int Function() بلا معاملات وتُرجع int. (2) count محلي يبدأ صفرًا. (3) إرجاع دالة مجهولة تلتقط count. (4) كل استدعاء يزيد count الملتقط. (5) ويُرجع قيمته. (6) إغلاق المجهولة وفاصلة منقوطة. (7) إغلاق makeCounter. (8) فارغ. (9) main. (10) عدّاد أول. (11) استدعاؤه يطبع 1. (12) مجددًا يطبع 2 لأن count حي في الإغلاق. (13) عدّاد ثانٍ مستقل. (14) يبدأ من 1 لأنه التقط count جديدًا.",
            en: "(1) makeCounter returns a function of type int Function() — no parameters, returns int. (2) Local count starts at zero. (3) Return an anonymous function capturing count. (4) Each call increments the captured count. (5) And returns its value. (6) Close the anonymous function with a semicolon. (7) Close makeCounter. (8) Blank. (9) main. (10) First counter. (11) Call it, prints 1. (12) Again, prints 2 because count lives in the closure. (13) A second independent counter. (14) Starts at 1 because it captured a fresh count.",
          },
          expectedOutput: "1\n2\n1",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي نوع معامل؟ (Decision table: which parameter kind?)",
          en: "Decision table: which parameter kind?",
        },
        headers: {
          ar: ["الموقف", "اختر", "مثال"],
          en: ["Situation", "Choose", "Example"],
        },
        rows: [
          {
            cellsAr: ["معامل أو اثنان واضحان", "موضعي", "square(5)"],
            cellsEn: [
              "One or two obvious parameters",
              "Positional",
              "square(5)",
            ],
          },
          {
            cellsAr: [
              "كثير أو متشابه النوع",
              "مسمى",
              "ticket(name: ..., seat: ...)",
            ],
            cellsEn: [
              "Many or same-typed",
              "Named",
              "ticket(name: ..., seat: ...)",
            ],
          },
          {
            cellsAr: ["مسمى لا غنى عنه", "required", "{required String name}"],
            cellsEn: [
              "Named and indispensable",
              "required",
              "{required String name}",
            ],
          },
          {
            cellsAr: [
              "مسمى له شائع معروف",
              "قيمة افتراضية",
              "{String seat = 'عادية'}",
            ],
            cellsEn: [
              "Named with a known common case",
              "Default value",
              "{String seat = 'standard'}",
            ],
          },
          {
            cellsAr: [
              "مسمى قد يغيب بلا بديل",
              "قابل لـnull",
              "{String? title}",
            ],
            cellsEn: [
              "Named, may be absent with no fallback",
              "Nullable",
              "{String? title}",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "معاملات موضعية كثيرة متشابهة",
          en: "Many same-typed positional parameters",
        },
        body: {
          ar: "دالة بخمسة معاملات bool وString موضعية دعوة لتبديل القيم صامتًا. سمِّ المعاملات فيصبح الاستدعاء موثقًا ذاتيًا ويستحيل التبديل الصامت.",
          en: "A function with five positional bool and String parameters invites silently swapped values. Name the parameters and calls become self-documenting; silent swaps become impossible.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "دالة تفعل ثلاثة أشياء",
          en: "A function doing three things",
        },
        body: {
          ar: "إن احتجت «و» في اسم الدالة أو وصفها فهي غالبًا دالتان. دوال صغيرة باسم فعل واحد تُختبر وتُعاد وتُقرأ بسهولة.",
          en: "If you need 'and' in a function's name or description, it is probably two functions. Small single-verb functions test, reuse, and read easily.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الإغلاق يلتقط المتغير لا قيمته",
          en: "Closures capture the variable, not its value",
        },
        body: {
          ar: "الإغلاق يرى أحدث قيمة للمتغير الملتقط لا قيمته وقت الإنشاء. هذا مقصود وقوي؛ إن أردت التجمد انسخ القيمة لمتغير final جديد.",
          en: "A closure sees the captured variable's latest value, not its value at creation. That is intended and powerful; to freeze, copy into a new final variable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حاسبة خصم بواجهة مقروءة",
          en: "Exercise 1: a discount calculator with a readable API",
        },
        prompt: {
          ar: "اكتب finalPrice بمعاملات مسماة: سعر إلزامي، وخصم افتراضي 0، وضريبة افتراضية 0.14، واستدعها بثلاث صور.",
          en: "Write finalPrice with named parameters: required price, discount defaulting to 0, tax defaulting to 0.14, called three ways.",
        },
        requirements: {
          ar: ["required للسعر وافتراضيات للباقي", "ثلاثة استدعاءات مختلفة"],
          en: [
            "required price, defaults for the rest",
            "Three different calls",
          ],
        },
        hint: {
          ar: "النهائي = السعر × (1 - الخصم) × (1 + الضريبة).",
          en: "Final = price × (1 − discount) × (1 + tax).",
        },
        solution: {
          language: "dart",
          code: "double finalPrice({required double price, double discount = 0, double tax = 0.14}) {\n  return price * (1 - discount) * (1 + tax);\n}\n\nvoid main() {\n  print(finalPrice(price: 100).toStringAsFixed(2));\n  print(finalPrice(price: 100, discount: 0.2).toStringAsFixed(2));\n  print(finalPrice(price: 100, discount: 0.2, tax: 0).toStringAsFixed(2));\n}",
          explanation: {
            ar: "الاستدعاءات تطبع 114.00 ثم 91.20 ثم 80.00، وكل استدعاء مقروء بلا تخمين لمعنى أي رقم.",
            en: "The calls print 114.00, 91.20, then 80.00, each readable with no guessing what any number means.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مصنع دوال خصم",
          en: "Exercise 2: a discount-function factory",
        },
        prompt: {
          ar: "اكتب makeDiscount تأخذ نسبة وتُرجع دالة تطبقها على أي سعر، وأنشئ خصمين وطبقهما على السعر نفسه.",
          en: "Write makeDiscount taking a rate and returning a function applying it to any price; create two discounts and apply both to the same price.",
        },
        requirements: {
          ar: ["إغلاق يلتقط النسبة", "دالتان مستقلتان من المصنع نفسه"],
          en: [
            "A closure capturing the rate",
            "Two independent functions from the same factory",
          ],
        },
        hint: {
          ar: "نوع الإرجاع double Function(double).",
          en: "Return type double Function(double).",
        },
        solution: {
          language: "dart",
          code: "double Function(double) makeDiscount(double rate) {\n  return (price) => price * (1 - rate);\n}\n\nvoid main() {\n  var student = makeDiscount(0.5);\n  var loyal = makeDiscount(0.1);\n  print(student(200));\n  print(loyal(200));\n}",
          explanation: {
            ar: "كل دالة مرجعة تتذكر نسبتها: خصم الطالب 100.0 والولاء 180.0 من السعر نفسه.",
            en: "Each returned function remembers its rate: student discount 100.0 and loyalty 180.0 from the same price.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وقّع دوالك بأنواع صريحة؛ التوقيع توثيق يفحصه المترجم.",
      "موضعي للقليل الواضح، ومسمى للكثير والاختياري، وrequired للأساسي، وافتراضي للشائع.",
      "الدوال قيم من الدرجة الأولى: تُمرر وتُرجع وتُكتب مجهولة حيث تُستخدم.",
      "الإغلاق يلتقط متغيرات بيئته حية، وهو أساس معالجات Flutter والبرمجة الوظيفية.",
    ],
    takeawaysEn: [
      "Sign your functions with explicit types; the signature is compiler-checked documentation.",
      "Positional for few and obvious, named for many and optional, required for essential, defaults for common.",
      "Functions are first-class values: passed, returned, and written anonymously where used.",
      "A closure captures its environment's variables alive — the basis of Flutter handlers and functional programming.",
    ],
    glossary: [
      {
        term: "Named parameter",
        termAr: "معامل مسمى",
        definition: {
          ar: "معامل بين {} يُمرر باسمه عند الاستدعاء، اختياري افتراضيًا.",
          en: "A parameter in {} passed by name at the call site, optional by default.",
        },
      },
      {
        term: "Closure",
        termAr: "إغلاق",
        definition: {
          ar: "دالة تلتقط متغيرات بيئتها وتحتفظ بها بعد انتهاء الدالة الخارجية.",
          en: "A function capturing its environment's variables and keeping them after the outer function ends.",
        },
      },
      {
        term: "First-class function",
        termAr: "دالة من الدرجة الأولى",
        definition: {
          ar: "دالة تُعامل كقيمة: تُسند وتُمرر وتُرجع.",
          en: "A function treated as a value: assigned, passed, and returned.",
        },
      },
      {
        term: "Arrow function",
        termAr: "دالة سهمية",
        definition: {
          ar: "اختصار => لتعبير إرجاع واحد في الدوال القصيرة.",
          en: "The => shorthand for a single return expression in short functions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "String badge({required String name, int level = 1}) => '$name - مستوى $level';\n\nvoid main() {\n  print(badge(name: 'سارة'));\n  print(badge(name: 'عمر', level: 5));\n}",
    quiz: [
      {
        questionAr: "متى تختار معاملات مسماة على الموضعية؟",
        questionEn: "When do you choose named over positional parameters?",
        optionsAr: [
          "حين تكثر المعاملات أو تتشابه أنواعها أو تكون اختيارية",
          "دائمًا بلا استثناء",
          "حين يكون معاملًا واحدًا واضحًا",
          "حين تُرجع الدالة void فقط",
        ],
        optionsEn: [
          "When parameters are many, same-typed, or optional",
          "Always without exception",
          "When there is one obvious parameter",
          "Only when the function returns void",
        ],
        answer: 0,
        explanationAr: "المسماة توثق الاستدعاء ذاتيًا وتمنع التبديل الصامت.",
        explanationEn:
          "Named parameters self-document calls and prevent silent swaps.",
      },
      {
        questionAr: "ماذا يفعل required بمعامل مسمى؟",
        questionEn: "What does required do to a named parameter?",
        optionsAr: [
          "يجعله قابلًا لـnull",
          "يجعله إلزاميًا على المستدعي وقت الترجمة",
          "يعطيه قيمة افتراضية صفرًا",
          "يخفيه عن المستدعي",
        ],
        optionsEn: [
          "Makes it nullable",
          "Makes it mandatory for callers at compile time",
          "Gives it a default of zero",
          "Hides it from callers",
        ],
        answer: 1,
        explanationAr: "نسيان required خطأ ترجمة فوري في محرر المستدعي.",
        explanationEn:
          "Forgetting a required parameter is an instant compile error in the caller's editor.",
      },
      {
        questionAr:
          "عدّاد إغلاق استُدعي ثلاث مرات، ثم أُنشئ عدّاد جديد واستُدعي، ما مخرجاته؟",
        questionEn:
          "A closure counter called three times, then a new counter created and called — its output?",
        optionsAr: [
          "4 لأنه يكمل من السابق",
          "0 دائمًا",
          "1 لأن لكل إغلاق متغيره الملتقط المستقل",
          "خطأ ترجمة",
        ],
        optionsEn: [
          "4, because it continues from the previous",
          "Always 0",
          "1, because each closure has its own independent captured variable",
          "A compile error",
        ],
        answer: 2,
        explanationAr: "كل استدعاء للمصنع يخلق بيئة ملتقطة جديدة مستقلة.",
        explanationEn:
          "Each factory call creates a fresh independent captured environment.",
      },
      {
        questionAr: "ما نوع الدالة int Function(String)؟",
        questionEn: "What is the function type int Function(String)?",
        optionsAr: [
          "قائمة أعداد ونصوص",
          "دالة بلا معاملات",
          "صنف اسمه Function",
          "دالة تأخذ String وتُرجع int",
        ],
        optionsEn: [
          "A list of numbers and strings",
          "A function with no parameters",
          "A class named Function",
          "A function taking String and returning int",
        ],
        answer: 3,
        explanationAr:
          "توقيع الدالة نوع كامل: معاملات بين قوسين ونوع إرجاع قبل Function.",
        explanationEn:
          "A function signature is a full type: parameters in parentheses, return type before Function.",
      },
    ],
  },
  {
    slug: "dart-collections-list-set-map",
    titleAr:
      "المجموعات: List وSet وMap وعملياتها الأساسية (Collections: List, Set, and Map)",
    titleEn: "Collections: List, Set, and Map and their core operations",
    summaryAr:
      "القوائم المرتبة والمجموعات الفريدة والخرائط بمفاتيح، وحرفيات المجموعات مع الانتشار وif وfor داخلها، والعمليات اليومية الآمنة من null.",
    summaryEn:
      "Ordered lists, unique sets, and keyed maps; collection literals with spread and embedded if/for; and everyday null-safe operations.",
    duration: "95 دقيقة",
    source: "https://dart.dev/language/collections",
    prerequisitesAr: ["الدوال والإغلاقات من الدرس السابق، وسلامة null."],
    prerequisitesEn: [
      "Functions and closures from the previous lesson, and null safety.",
    ],
    objectivesAr: [
      "اختيار List أو Set أو Map بحسب شكل البيانات والعملية المتكررة.",
      "إنشاء مجموعات بحرفيات وأنواع صريحة وتعديلها بأمان.",
      "استخدام الانتشار ... وif وfor داخل حرفيات المجموعات لبناء بيانات وواجهات شرطية.",
      "قراءة Map بأمان من null والتمييز بين غياب المفتاح وقيمة null.",
      "تجنب تعديل مجموعة أثناء المرور عليها وفهم النسخ مقابل المرجع.",
    ],
    objectivesEn: [
      "Choose List, Set, or Map by data shape and frequent operation.",
      "Create collections with literals and explicit types and modify them safely.",
      "Use spread ..., if, and for inside collection literals to build conditional data and UI.",
      "Read a Map null-safely and distinguish a missing key from a null value.",
      "Avoid modifying a collection while iterating it and understand copy versus reference.",
    ],
    explanationAr: [
      "ثلاث مجموعات تحمل أغلب بياناتك: List مرتبة بالفهرس وتقبل التكرار (دروس، رسائل)، وSet عناصر فريدة وفحص عضويتها سريع (وسوم، معرّفات مختارة)، وMap أزواج مفتاح وقيمة وقراءتها بالمفتاح سريعة (إعدادات، درجات بأسماء). اختيار المجموعة قرار تصميم: ما العملية المتكررة؟ ترتيب وفهرس يعني List، وفرادة وعضوية يعني Set، وبحث بمفتاح يعني Map.",
      "حرفيات المجموعات تعبيرية بشكل استثنائي: الانتشار ... يدمج مجموعة داخل أخرى، وif داخل الحرفية تضيف عنصرًا شرطيًا، وfor داخلها تبني عناصر من أخرى. في Flutter تبني بها قوائم الودجتات الشرطية يوميًا. وقراءة Map بالمفتاح تُرجع قيمة قابلة لـnull دائمًا لأن المفتاح قد يغيب؛ عالجها بـ?? أو containsKey أو putIfAbsent.",
      "المجموعات كائنات بالمرجع: إسناد قائمة لمتغير آخر لا ينسخها بل يشير الاثنان للقائمة نفسها؛ النسخ الصريح [...list]. وتعديل مجموعة أثناء المرور عليها بـfor-in خطأ وقت تشغيل (ConcurrentModificationError)؛ اجمع التعديلات أولًا أو مر على نسخة. هذان الفخان يفسران نصف أعطال المبتدئين مع البيانات.",
    ],
    explanationEn: [
      "Three collections carry most of your data: List is index-ordered and allows duplicates (lessons, messages), Set holds unique elements with fast membership checks (tags, selected IDs), and Map holds key-value pairs with fast key lookup (settings, scores by name). Choosing a collection is a design decision: what operation repeats? Order and index mean List, uniqueness and membership mean Set, lookup by key means Map.",
      "Collection literals are exceptionally expressive: spread ... merges one collection into another, if inside a literal adds a conditional element, and for inside builds elements from others. In Flutter you build conditional widget lists with them daily. And reading a Map by key always returns a nullable value because the key may be absent; handle it with ??, containsKey, or putIfAbsent.",
      "Collections are objects by reference: assigning a list to another variable does not copy it; both point at the same list. Copy explicitly with [...list]. Modifying a collection while iterating it with for-in is a runtime error (ConcurrentModificationError); collect changes first or iterate a copy. These two traps explain half of beginner data bugs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة دروس تُبنى وتُطبع وتُضاف إليها. غيّر أسماء الدروس وأضف درسًا رابعًا من عندك.",
          ],
          en: [
            "A list of lessons built, printed, and added to. Change the lesson names and add a fourth of your own.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var lessons = ['Dart', 'Null Safety', 'Functions'];\n  lessons.add('Collections');\n  print('عدد الدروس: ${lessons.length}');\n  print('أول درس: ${lessons.first}');\n  print('كل الدروس: $lessons');\n}",
          explanation: {
            ar: "(1) main. (2) قائمة نصية بحرفية [] ونوع مستنتج List<String>. (3) add تضيف في النهاية. (4) length عدد العناصر بعد الإضافة. (5) first أول عنصر دون فهرس. (6) طباعة القائمة بصيغتها الافتراضية. الفهرس يبدأ من صفر: lessons[0] هي Dart.",
            en: "(1) main. (2) A string list literal [] with inferred type List<String>. (3) add appends at the end. (4) length is the count after adding. (5) first is the first element without an index. (6) Print the whole list in its default form. Indexes start at zero: lessons[0] is Dart.",
          },
          expectedOutput:
            "عدد الدروس: 4\nأول درس: Dart\nكل الدروس: [Dart, Null Safety, Functions, Collections]",
        },
      },
      {
        title: {
          ar: "Set وMap والقراءة الآمنة (Set, Map, and safe reading)",
          en: "Set, Map, and safe reading",
        },
        paragraphs: {
          ar: [
            "Set تبتلع التكرار بصمت، وMap تجيب بالمفتاح مع غياب محتمل تعالجه بـ??. إضافة عنصر موجود في Set لا خطأ ولا تكرار.",
          ],
          en: [
            "Set silently swallows duplicates, and Map answers by key with possible absence you handle with ??. Adding an existing Set element is neither error nor duplicate.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var tags = {'dart', 'flutter', 'dart'};\n  print('وسوم فريدة: ${tags.length}');\n  var scores = {'سارة': 92, 'عمر': 78};\n  print('درجة سارة: ${scores['سارة']}');\n  print('درجة ليلى: ${scores['ليلى'] ?? 'لا توجد'}');\n  scores['ليلى'] = 88;\n  print('بعد الإضافة: ${scores.length} طالب');\n}",
          explanation: {
            ar: "(1) main. (2) حرفية Set بين {}؛ dart المكررة تُبتلع. (3) الطول 2 لا 3 بفضل الفرادة. (4) حرفية Map بأزواج مفتاح: قيمة. (5) قراءة بمفتاح موجود تعطي 92. (6) مفتاح غائب يعطي null فتتدخل ??. (7) إسناد بمفتاح جديد يضيف زوجًا. (8) الطول صار 3. انتبه: {} فارغة تعني Map؛ Set فارغة تُكتب <String>{}.",
            en: "(1) main. (2) A Set literal in {}; the repeated dart is swallowed. (3) Length is 2, not 3, thanks to uniqueness. (4) A Map literal with key: value pairs. (5) Reading an existing key gives 92. (6) An absent key gives null, so ?? supplies the fallback. (7) Assigning a new key adds a pair. (8) Length is now 3. Careful: empty {} means Map; an empty Set is written <String>{}.",
          },
          expectedOutput:
            "وسوم فريدة: 2\nدرجة سارة: 92\nدرجة ليلى: لا توجد\nبعد الإضافة: 3 طالب",
        },
      },
      {
        title: {
          ar: "الانتشار وif وfor داخل الحرفيات (Spread, if, and for in literals)",
          en: "Spread, if, and for in literals",
        },
        paragraphs: {
          ar: [
            "بناء قائمة شرطية ومدمجة في تعبير واحد مقروء. هذا النمط بعينه يبني واجهات Flutter: عناصر للمشرف فقط، وقوائم تُبنى من بيانات.",
          ],
          en: [
            "Building a conditional, merged list in one readable expression. This exact pattern builds Flutter UIs: admin-only elements, and lists built from data.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var basics = ['متغيرات', 'شروط', 'دوال'];\n  var isAdmin = true;\n  var menu = [\n    'الرئيسية',\n    ...basics,\n    if (isAdmin) 'لوحة التحكم',\n    for (var i = 1; i <= 2; i++) 'درس إضافي $i',\n  ];\n  print(menu);\n  print('عناصر القائمة: ${menu.length}');\n}",
          explanation: {
            ar: "(1) main. (2) قائمة أساسيات. (3) علم مشرف صحيح. (4) بدء حرفية القائمة. (5) عنصر ثابت أول. (6) ...basics تنشر عناصرها الثلاثة هنا. (7) if تضيف لوحة التحكم لأن الشرط صحيح؛ لو false لاختفت بصمت. (8) for داخل الحرفية تولّد عنصرين مرقمين. (9) إغلاق الحرفية. (10) طباعة القائمة. (11) طولها 7. جرّب isAdmin = false وسيصبح 6.",
            en: "(1) main. (2) A basics list. (3) An admin flag, true. (4) Start the menu literal. (5) A fixed first element. (6) ...basics spreads its three elements here. (7) if adds the dashboard because the condition is true; if false it would silently vanish. (8) for inside the literal generates two numbered elements. (9) Close the literal. (10) Print the list. (11) Its length is 7. Try isAdmin = false and it becomes 6.",
          },
          expectedOutput:
            "[الرئيسية, متغيرات, شروط, دوال, لوحة التحكم, درس إضافي 1, درس إضافي 2]\nعناصر القائمة: 7",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: List أم Set أم Map؟ (Decision table: List, Set, or Map?)",
          en: "Decision table: List, Set, or Map?",
        },
        headers: {
          ar: ["شكل بياناتك وعملك المتكرر", "اختر", "مثال"],
          en: ["Your data shape and repeated work", "Choose", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "مرتبة، تكرار مسموح، وصول بفهرس",
              "List",
              "دروس كورس بالترتيب",
            ],
            cellsEn: [
              "Ordered, duplicates allowed, index access",
              "List",
              "Course lessons in order",
            ],
          },
          {
            cellsAr: ["فرادة وفحص عضوية سريع", "Set", "وسوم أو معرّفات مختارة"],
            cellsEn: [
              "Uniqueness and fast membership",
              "Set",
              "Tags or selected IDs",
            ],
          },
          {
            cellsAr: ["بحث سريع بمفتاح", "Map", "درجات بأسماء الطلاب"],
            cellsEn: ["Fast lookup by key", "Map", "Scores by student name"],
          },
          {
            cellsAr: [
              "قائمة شرطية البناء",
              "List مع if وانتشار",
              "قائمة واجهة للمشرف",
            ],
            cellsEn: [
              "Conditionally built list",
              "List with if and spread",
              "An admin UI menu",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل مجموعة أثناء المرور عليها",
          en: "Modifying a collection while iterating it",
        },
        body: {
          ar: "حذف عناصر داخل for-in على القائمة نفسها يرمي ConcurrentModificationError. اجمع المحذوفات جانبًا ثم احذف بعد الحلقة، أو استخدم removeWhere.",
          en: "Removing elements inside a for-in over the same list throws ConcurrentModificationError. Collect removals aside and delete after the loop, or use removeWhere.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ظن أن الإسناد ينسخ القائمة",
          en: "Thinking assignment copies a list",
        },
        body: {
          ar: "var b = a يجعل b تشير لقائمة a نفسها؛ تعديل b يعدّل a. للنسخ استخدم [...a].",
          en: "var b = a makes b point at a's very list; modifying b modifies a. To copy use [...a].",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "قراءة Map بـ! بدل ??",
          en: "Reading a Map with ! instead of ??",
        },
        body: {
          ar: "scores['ليلى']! تنهار إن غاب المفتاح. ?? ببديل واضح أو containsKey أصدق، و! فقط بيقين موثق لوجود المفتاح.",
          en: "scores['Layla']! crashes if the key is absent. ?? with a clear fallback or containsKey is more honest; ! only with documented certainty the key exists.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سلة تسوق",
          en: "Exercise 1: a shopping basket",
        },
        prompt: {
          ar: "ابنِ قائمة منتجات، وأضف منتجًا، واحذف منتجًا بالاسم، واطبعها وعددها، ثم ابنِ قائمة تنشر الأولى وتضيف عنصرًا شرطيًا عند وجود خصم.",
          en: "Build a product list, add a product, remove one by name, print it and its count, then build a list spreading the first and adding a conditional element when a discount exists.",
        },
        requirements: {
          ar: ["add وremove مستخدمتان", "انتشار وif داخل حرفية"],
          en: ["add and remove used", "Spread and if inside a literal"],
        },
        hint: {
          ar: "remove تحذف أول تطابق بالقيمة.",
          en: "remove deletes the first match by value.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var basket = ['خبز', 'حليب', 'جبن'];\n  basket.add('بيض');\n  basket.remove('جبن');\n  print('$basket (${basket.length})');\n  var hasDiscount = true;\n  var finalBasket = [...basket, if (hasDiscount) 'هدية خصم'];\n  print(finalBasket);\n}",
          explanation: {
            ar: "السلة تصبح خبز وحليب وبيض، والقائمة النهائية تنشرها وتضيف هدية الخصم شرطيًا.",
            en: "The basket becomes bread, milk, eggs, and the final list spreads it and conditionally adds the discount gift.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عدّ الكلمات بـMap",
          en: "Exercise 2: counting words with a Map",
        },
        prompt: {
          ar: "عدّ تكرار كل كلمة في قائمة باستخدام Map و??، واطبع الخريطة الناتجة.",
          en: "Count each word's frequency in a list using a Map with ??, and print the resulting map.",
        },
        requirements: {
          ar: ["قراءة آمنة بـ?? عند أول ظهور", "نتيجة صحيحة لكل كلمة"],
          en: [
            "Safe ?? reading on first appearance",
            "Correct count for every word",
          ],
        },
        hint: {
          ar: "counts[word] = (counts[word] ?? 0) + 1 هو النمط الكلاسيكي.",
          en: "counts[word] = (counts[word] ?? 0) + 1 is the classic pattern.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var words = ['dart', 'flutter', 'dart', 'code', 'flutter', 'dart'];\n  var counts = <String, int>{};\n  for (var word in words) {\n    counts[word] = (counts[word] ?? 0) + 1;\n  }\n  print(counts);\n}",
          explanation: {
            ar: "النتيجة {dart: 3, flutter: 2, code: 1}؛ أول ظهور يبدأ من صفر بفضل ?? ثم يزيد.",
            en: "The result is {dart: 3, flutter: 2, code: 1}; first appearances start from zero thanks to ??, then increment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "List للترتيب والفهرس، وSet للفرادة والعضوية، وMap للبحث بمفتاح.",
      "الانتشار وif وfor داخل الحرفيات تبني بيانات وواجهات شرطية بتعبير واحد.",
      "قراءة Map تُرجع قابلًا لـnull دائمًا؛ عالجها بـ?? لا بـ!.",
      "الإسناد يشارك المرجع لا ينسخ، والتعديل أثناء المرور خطأ تشغيل.",
    ],
    takeawaysEn: [
      "List for order and index, Set for uniqueness and membership, Map for key lookup.",
      "Spread, if, and for in literals build conditional data and UI in one expression.",
      "Map reads always return nullable; handle with ??, not !.",
      "Assignment shares the reference, not a copy, and modifying while iterating is a runtime error.",
    ],
    glossary: [
      {
        term: "Spread operator",
        termAr: "عامل الانتشار",
        definition: {
          ar: "... يدمج عناصر مجموعة داخل حرفية مجموعة أخرى.",
          en: "... merges a collection's elements into another collection literal.",
        },
      },
      {
        term: "Collection if/for",
        termAr: "شرط وحلقة داخل حرفية",
        definition: {
          ar: "if وfor داخل حرفية مجموعة لبناء عناصر شرطية ومولدة.",
          en: "if and for inside a collection literal building conditional and generated elements.",
        },
      },
      {
        term: "Reference",
        termAr: "مرجع",
        definition: {
          ar: "إشارة لكائن في الذاكرة؛ إسناد مجموعة يشارك المرجع لا ينسخ المحتوى.",
          en: "A pointer to an object in memory; assigning a collection shares the reference, not the content.",
        },
      },
      {
        term: "ConcurrentModificationError",
        termAr: "خطأ التعديل المتزامن",
        definition: {
          ar: "خطأ تشغيل عند تعديل مجموعة أثناء المرور عليها.",
          en: "A runtime error when modifying a collection while iterating it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  var done = ['Dart', 'Null Safety'];\n  var all = [...done, 'Functions', 'Collections'];\n  print('أنجزت ${done.length} من ${all.length}: $all');\n}",
    quiz: [
      {
        questionAr: "بياناتك وسوم لا تتكرر وفحص عضويتها متكرر، أي مجموعة؟",
        questionEn:
          "Your data is non-repeating tags with frequent membership checks — which collection?",
        optionsAr: ["List", "Set", "Map", "String"],
        optionsEn: ["List", "Set", "Map", "String"],
        answer: 1,
        explanationAr: "Set تضمن الفرادة وفحص عضويتها سريع.",
        explanationEn:
          "Set guarantees uniqueness and membership checks are fast.",
      },
      {
        questionAr: "ما نوع scores['سارة'] في Map<String, int>؟",
        questionEn: "What is the type of scores['Sara'] in a Map<String, int>?",
        optionsAr: [
          "int أكيد دائمًا",
          "String",
          "int? لأن المفتاح قد يغيب",
          "bool",
        ],
        optionsEn: [
          "Always definite int",
          "String",
          "int? because the key may be absent",
          "bool",
        ],
        answer: 2,
        explanationAr: "قراءة Map قابلة لـnull دائمًا لاحتمال غياب المفتاح.",
        explanationEn:
          "Map reads are always nullable because the key may be absent.",
      },
      {
        questionAr: "ماذا تفعل ...basics داخل حرفية قائمة؟",
        questionEn: "What does ...basics do inside a list literal?",
        optionsAr: [
          "تحذف basics",
          "تضيف القائمة كعنصر واحد متداخل",
          "تحوّلها إلى Set",
          "تنشر عناصر basics في هذا الموضع من القائمة الجديدة",
        ],
        optionsEn: [
          "Deletes basics",
          "Adds the list as one nested element",
          "Converts it to a Set",
          "Spreads basics' elements at this position in the new list",
        ],
        answer: 3,
        explanationAr: "الانتشار يدمج العناصر لا القائمة نفسها كعنصر.",
        explanationEn:
          "Spread merges the elements, not the list itself as an element.",
      },
      {
        questionAr: "var b = a; ثم b.add(x) حيث a قائمة، ماذا يحدث لـa؟",
        questionEn:
          "var b = a; then b.add(x) where a is a list — what happens to a?",
        optionsAr: [
          "تتعدل أيضًا لأن b وa تشيران للقائمة نفسها",
          "تبقى كما هي لأن الإسناد ينسخ",
          "تُحذف a",
          "خطأ ترجمة",
        ],
        optionsEn: [
          "It changes too because b and a point at the same list",
          "It stays unchanged because assignment copies",
          "a is deleted",
          "A compile error",
        ],
        answer: 0,
        explanationAr: "المجموعات بالمرجع؛ النسخ صريح بـ[...a].",
        explanationEn:
          "Collections are by reference; copying is explicit with [...a].",
      },
    ],
  },
  {
    slug: "dart-collection-operations",
    titleAr:
      "عمليات المجموعات الوظيفية: map وwhere وfold والفرز (Functional Collection Operations)",
    titleEn: "Functional collection operations: map, where, fold, and sorting",
    summaryAr:
      "تحويل المجموعات وترشيحها وتجميعها بدوال من الدرجة الأولى: map وwhere وfold وany وevery، والفرز بمقارنات، وكسل Iterable وtoList.",
    summaryEn:
      "Transforming, filtering, and aggregating collections with first-class functions: map, where, fold, any, every, sorting with comparators, and lazy Iterable with toList.",
    duration: "95 دقيقة",
    source: "https://dart.dev/libraries/dart-core/collections",
    prerequisitesAr: ["المجموعات والدوال والإغلاقات من الدرسين السابقين."],
    prerequisitesEn: [
      "Collections, functions, and closures from the previous lessons.",
    ],
    objectivesAr: [
      "تحويل عناصر مجموعة بـmap وترشيحها بـwhere دون حلقات يدوية.",
      "تجميع قيم بـfold وreduce وفهم فرق البذرة والأمان عند الفراغ.",
      "فحص المجموعات بـany وevery وfirstWhere مع orElse آمنة.",
      "فرز القوائم بمقارنات مخصصة وفهم أن sort تعدّل في مكانها.",
      "شرح كسل Iterable ومتى تفرض التقييم بـtoList.",
    ],
    objectivesEn: [
      "Transform elements with map and filter with where without manual loops.",
      "Aggregate values with fold and reduce, understanding the seed difference and empty safety.",
      "Test collections with any, every, and firstWhere with safe orElse.",
      "Sort lists with custom comparators and understand sort mutates in place.",
      "Explain Iterable laziness and when to force evaluation with toList.",
    ],
    explanationAr: [
      "العمليات الوظيفية تصف «ماذا» لا «كيف» تلف: map تحوّل كل عنصر، وwhere تبقي المطابق لشرط، وسلسلتهما خط إنتاج مقروء. كل عملية تأخذ دالة غالبًا مجهولة سهمية. هذه الشيفرة أقصر وأقل أخطاء حدود من الحلقات اليدوية، ونيتها ظاهرة من أسماء العمليات.",
      "التجميع بـfold يطوي المجموعة لقيمة واحدة بدءًا من بذرة (Seed): مجموع من صفر، وحاصل ضرب من واحد. reduce بلا بذرة تنهار على مجموعة فارغة؛ fold أأمن افتراضيًا. وany تسأل هل يوجد مطابق، وevery هل يطابق الكل، وfirstWhere تجد أول مطابق مع orElse بديلًا آمنًا.",
      "الفرز بـsort يعدّل القائمة في مكانها ولا يُرجع جديدة؛ مقارن مخصص يُرجع سالبًا إن تقدم الأول وموجبًا إن تأخر وصفرًا عند التساوي، وبها تفرز تنازليًا أو بحسب خاصية. احفظ الأصل بنسخ [...list]..sort(). ونقطة المحترف: map وwhere كسولتان لا تنفذان حتى الاستهلاك بمرور أو toList؛ اختم بـtoList إن أردت قائمة مادية الآن.",
    ],
    explanationEn: [
      "Functional operations describe what, not how to loop: map transforms each element, where keeps what matches a condition, and chaining them is a readable production line. Each operation takes a function, usually an anonymous arrow. This code is shorter with fewer boundary errors than manual loops, and its intent shows in the operation names.",
      "Aggregation with fold collapses the collection into one value starting from a seed: a sum from zero, a product from one. reduce without a seed crashes on an empty collection; fold is the safer default. any asks whether a match exists, every whether all match, and firstWhere finds the first match with orElse as a safe alternative.",
      "Sorting with sort modifies the list in place and returns no new list; a custom comparator returns negative if the first comes earlier, positive if later, zero if equal — sorting descending or by a property. Preserve the original with [...list]..sort(). And the professional point: map and where are lazy, executing nothing until consumed by iteration or toList; end with toList if you want a material list now.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "درجات تُرشّح للناجحة فقط ثم تُطبع. لاحظ أن where تأخذ دالة شرط سهمية.",
          ],
          en: [
            "Scores filtered to passing only, then printed. Note where takes an arrow condition function.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var scores = [92, 55, 78, 40, 100];\n  var passing = scores.where((s) => s >= 60).toList();\n  print('الناجحة: $passing');\n  print('عددها: ${passing.length}');\n}",
          explanation: {
            ar: "(1) main. (2) قائمة درجات. (3) where تبقي ما يحقق s >= 60، وtoList تفرض التقييم لقائمة مادية. (4) طباعة الناجحة بترتيبها الأصلي. (5) طباعة عددها. الدالة (s) => s >= 60 مجهولة سهمية تأخذ درجة وتُرجع bool. احذف toList وستطبع Iterable كسولة بصيغة مختلفة.",
            en: "(1) main. (2) A list of scores. (3) where keeps what satisfies s >= 60, and toList forces evaluation into a material list. (4) Print passing scores in original order. (5) Print their count. The function (s) => s >= 60 is an anonymous arrow taking a score and returning bool. Remove toList and you print a lazy Iterable in a different form.",
          },
          expectedOutput: "الناجحة: [92, 78, 100]\nعددها: 3",
        },
      },
      {
        title: {
          ar: "map وfold وسلاسل العمليات (map, fold, and operation chains)",
          en: "map, fold, and operation chains",
        },
        paragraphs: {
          ar: [
            "خط إنتاج كامل: رشّح، حوّل، اجمع. كل خطوة عملية واحدة واضحة، والسلسلة تقرأ كوصفة.",
          ],
          en: [
            "A complete production line: filter, transform, aggregate. Each step is one clear operation, and the chain reads like a recipe.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var prices = [100.0, 50.0, 200.0, 30.0];\n  var total = prices\n      .where((p) => p >= 50)\n      .map((p) => p * 1.14)\n      .fold(0.0, (sum, p) => sum + p);\n  print('الإجمالي مع الضريبة: ${total.toStringAsFixed(2)}');\n}",
          explanation: {
            ar: "(1) main. (2) أسعار عشرية. (3) بدء سلسلة على prices. (4) where تبقي 50 فأكثر: 100 و50 و200. (5) map تضرب كلًا في 1.14 ضريبة. (6) fold تجمع بدءًا من بذرة 0.0. (7) طباعة الإجمالي 399.00 منسقًا. كسر السلسلة على أسطر بنقطة بادئة أسلوب تنسيق Dart القياسي.",
            en: "(1) main. (2) Decimal prices. (3) Start a chain on prices. (4) where keeps 50 and above: 100, 50, 200. (5) map multiplies each by 1.14 tax. (6) fold sums starting from seed 0.0. (7) Print the total 399.00 formatted. Breaking chains across lines with leading dots is standard Dart formatting.",
          },
          expectedOutput: "الإجمالي مع الضريبة: 399.00",
        },
      },
      {
        title: {
          ar: "الفرز والمقارنات وفحوص المجموعة (Sorting, comparators, and collection tests)",
          en: "Sorting, comparators, and collection tests",
        },
        paragraphs: {
          ar: [
            "فرز تنازلي بمقارن، وفحص any وevery، وبحث آمن بـfirstWhere وorElse. لاحظ نسخ القائمة قبل فرزها حفظًا للأصل.",
          ],
          en: [
            "Descending sort with a comparator, any and every tests, and safe search with firstWhere and orElse. Note copying the list before sorting to preserve the original.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var scores = [78, 92, 55, 100];\n  var ranked = [...scores]..sort((a, b) => b.compareTo(a));\n  print('الترتيب: $ranked');\n  print('الأصل كما هو: $scores');\n  print('يوجد كاملة؟ ${scores.any((s) => s == 100)}');\n  print('الكل ناجح؟ ${scores.every((s) => s >= 60)}');\n  print('أول راسبة: ${scores.firstWhere((s) => s < 60, orElse: () => -1)}');\n}",
          explanation: {
            ar: "(1) main. (2) درجات بترتيبها الأصلي. (3) [...scores] نسخة، و..sort تتالي يفرز النسخة بمقارن b.compareTo(a) تنازليًا. (4) طباعة الترتيب. (5) الأصل لم يتغير بفضل النسخ. (6) any عن درجة كاملة: true. (7) every عن نجاح الكل: false لوجود 55. (8) firstWhere تجد أول راسبة 55، وorElse بديل -1 لو لم توجد. المقارن المعكوس سر التنازلي.",
            en: "(1) main. (2) Scores in original order. (3) [...scores] is a copy, and ..sort cascades sorting it with comparator b.compareTo(a), descending. (4) Print the ranking. (5) The original is unchanged thanks to copying. (6) any for a perfect score: true. (7) every for all passing: false because of 55. (8) firstWhere finds the first failure 55, orElse fallback -1 if none. The reversed comparator is the secret of descending.",
          },
          expectedOutput:
            "الترتيب: [100, 92, 78, 55]\nالأصل كما هو: [78, 92, 55, 100]\nيوجد كاملة؟ true\nالكل ناجح؟ false\nأول راسبة: 55",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي عملية مجموعة؟ (Decision table: which collection operation?)",
          en: "Decision table: which collection operation?",
        },
        headers: {
          ar: ["هدفك", "العملية", "مثال"],
          en: ["Your goal", "Operation", "Example"],
        },
        rows: [
          {
            cellsAr: ["تحويل كل عنصر", "map", "prices.map((p) => p * 1.14)"],
            cellsEn: [
              "Transform every element",
              "map",
              "prices.map((p) => p * 1.14)",
            ],
          },
          {
            cellsAr: [
              "إبقاء المطابق فقط",
              "where",
              "scores.where((s) => s >= 60)",
            ],
            cellsEn: [
              "Keep only matches",
              "where",
              "scores.where((s) => s >= 60)",
            ],
          },
          {
            cellsAr: [
              "قيمة واحدة من الكل",
              "fold ببذرة",
              "fold(0.0, (sum, p) => sum + p)",
            ],
            cellsEn: [
              "One value from all",
              "fold with seed",
              "fold(0.0, (sum, p) => sum + p)",
            ],
          },
          {
            cellsAr: ["هل يوجد مطابق؟", "any", "scores.any((s) => s == 100)"],
            cellsEn: [
              "Does a match exist?",
              "any",
              "scores.any((s) => s == 100)",
            ],
          },
          {
            cellsAr: [
              "هل يطابق الكل؟",
              "every",
              "scores.every((s) => s >= 60)",
            ],
            cellsEn: ["Do all match?", "every", "scores.every((s) => s >= 60)"],
          },
          {
            cellsAr: [
              "ترتيب مخصص",
              "sort بمقارن",
              "sort((a, b) => b.compareTo(a))",
            ],
            cellsEn: [
              "Custom ordering",
              "sort with comparator",
              "sort((a, b) => b.compareTo(a))",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "reduce على مجموعة فارغة",
          en: "reduce on an empty collection",
        },
        body: {
          ar: "reduce بلا بذرة تنهار إن فرغت المجموعة. fold ببذرة مناسبة أأمن افتراضيًا.",
          en: "reduce with no seed crashes if the collection is empty. fold with a suitable seed is the safer default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "sort تعدّل الأصل",
          en: "sort mutates the original",
        },
        body: {
          ar: "sort لا تُرجع قائمة جديدة بل ترتب في مكانها وتُرجع void. إن احتجت الأصل انسخ بالانتشار أولًا.",
          en: "sort does not return a new list; it orders in place and returns void. If you need the original, spread-copy first.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "نسيان toList مع الكسل",
          en: "Forgetting toList with laziness",
        },
        body: {
          ar: "map وwhere لا تنفذان حتى الاستهلاك؛ إن أردت قائمة مادية اختم بـtoList()، وإن مررت مرة واحدة اترك الكسل يعمل لصالحك.",
          en: "map and where execute nothing until consumed; if you want a material list end with toList(), and if iterating once let laziness work for you.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقرير درجات وظيفي",
          en: "Exercise 1: a functional score report",
        },
        prompt: {
          ar: "بسلسلة عمليات دون حلقات: خذ الناجحة وحوّلها لنسب نصية واطبعها، ثم احسب متوسط كل الدرجات بـfold.",
          en: "With an operation chain and no loops: take passing scores, convert to percentage strings, print them, then compute the average of all scores with fold.",
        },
        requirements: {
          ar: ["where وmap متسلسلتان", "fold للمتوسط"],
          en: ["Chained where and map", "fold for the average"],
        },
        hint: {
          ar: "المتوسط = المجموع / length.",
          en: "Average = sum / length.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var scores = [92, 55, 78, 100, 40];\n  var passing = scores.where((s) => s >= 60).map((s) => '$s%').toList();\n  print(passing);\n  var average = scores.fold(0, (sum, s) => sum + s) / scores.length;\n  print('المتوسط: ${average.toStringAsFixed(1)}');\n}",
          explanation: {
            ar: "الناجحة [92%, 78%, 100%] والمتوسط 73.0، بلا حلقة يدوية واحدة.",
            en: "Passing is [92%, 78%, 100%] and the average 73.0, without a single manual loop.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فرز أسماء بالطول",
          en: "Exercise 2: sorting names by length",
        },
        prompt: {
          ar: "افرز أسماء بحسب طولها تصاعديًا بمقارن مخصص دون تعديل الأصل، واطبع الأصل والمفرزة.",
          en: "Sort names by length ascending with a custom comparator without modifying the original, printing both.",
        },
        requirements: {
          ar: ["نسخ بالانتشار قبل الفرز", "مقارن يستخدم length وcompareTo"],
          en: [
            "Spread-copy before sorting",
            "Comparator using length and compareTo",
          ],
        },
        hint: {
          ar: "a.length.compareTo(b.length) تصاعدي بالطول.",
          en: "a.length.compareTo(b.length) is ascending by length.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var names = ['عبد الرحمن', 'سارة', 'عمر', 'ليلى'];\n  var byLength = [...names]..sort((a, b) => a.length.compareTo(b.length));\n  print('الأصل: $names');\n  print('بالطول: $byLength');\n}",
          explanation: {
            ar: "المفرزة تبدأ بالأقصر عمر ثم سارة وليلى ثم عبد الرحمن، والأصل باقٍ بترتيبه.",
            en: "Sorted starts with the shortest, Omar, then Sara and Layla, then Abdul Rahman, and the original keeps its order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "map تحوّل وwhere ترشّح وfold تجمع ببذرة آمنة؛ السلاسل تقرأ كخط إنتاج.",
      "any وevery وfirstWhere مع orElse فحوص وبحث آمن من الانهيار.",
      "sort تعدّل في مكانها؛ انسخ بالانتشار حفظًا للأصل، والمقارن المعكوس للتنازلي.",
      "map وwhere كسولتان؛ toList تفرض التقييم لقائمة مادية.",
    ],
    takeawaysEn: [
      "map transforms, where filters, fold aggregates with a safe seed; chains read like a production line.",
      "any, every, and firstWhere with orElse are crash-safe tests and search.",
      "sort mutates in place; spread-copy to preserve the original, reversed comparator for descending.",
      "map and where are lazy; toList forces evaluation into a material list.",
    ],
    glossary: [
      {
        term: "Iterable",
        termAr: "قابل للمرور",
        definition: {
          ar: "تسلسل عناصر يمكن المرور عليه، وقد يكون كسول التقييم.",
          en: "A sequence of elements that can be iterated, possibly lazily evaluated.",
        },
      },
      {
        term: "Fold / seed",
        termAr: "الطي والبذرة",
        definition: {
          ar: "تجميع مجموعة لقيمة واحدة بدءًا من قيمة ابتدائية تسمى البذرة.",
          en: "Aggregating a collection into one value starting from an initial seed.",
        },
      },
      {
        term: "Comparator",
        termAr: "مقارن",
        definition: {
          ar: "دالة تقارن عنصرين وتُرجع سالبًا أو صفرًا أو موجبًا لتحديد الترتيب.",
          en: "A function comparing two elements returning negative, zero, or positive to define order.",
        },
      },
      {
        term: "Lazy evaluation",
        termAr: "التقييم الكسول",
        definition: {
          ar: "تأجيل تنفيذ العملية حتى تُستهلك نتيجتها فعلًا.",
          en: "Deferring an operation's execution until its result is actually consumed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  var lessons = ['Dart', 'Null Safety', 'Functions', 'Collections'];\n  var done = lessons.take(2).toList();\n  print('أنجزت: $done');\n  print('المتبقي: ${lessons.length - done.length}');\n}",
    quiz: [
      {
        questionAr: "أي عملية تحوّل كل عنصر لعنصر جديد؟",
        questionEn: "Which operation transforms every element into a new one?",
        optionsAr: ["where", "fold", "map", "any"],
        optionsEn: ["where", "fold", "map", "any"],
        answer: 2,
        explanationAr: "map تحويل عنصر بعنصر، وwhere ترشيح، وfold تجميع.",
        explanationEn:
          "map is element-by-element transformation, where filters, fold aggregates.",
      },
      {
        questionAr: "لماذا fold أأمن من reduce افتراضيًا؟",
        questionEn: "Why is fold safer than reduce by default?",
        optionsAr: [
          "لأنها أسرع دائمًا",
          "لأنها تفرز النتيجة",
          "لأنها لا تحتاج دالة",
          "لأن بذرتها تجعلها تعمل على مجموعة فارغة دون انهيار",
        ],
        optionsEn: [
          "Because it is always faster",
          "Because it sorts the result",
          "Because it needs no function",
          "Because its seed lets it work on an empty collection without crashing",
        ],
        answer: 3,
        explanationAr: "reduce بلا بذرة تنهار عند الفراغ؛ fold تبدأ من بذرتك.",
        explanationEn:
          "reduce without a seed crashes on empty; fold starts from your seed.",
      },
      {
        questionAr: "ماذا تفعل sort بقائمتك الأصلية؟",
        questionEn: "What does sort do to your original list?",
        optionsAr: [
          "تعدّلها في مكانها وتُرجع void",
          "تُرجع قائمة جديدة وتترك الأصل",
          "تحذف التكرار",
          "تحوّلها إلى Set",
        ],
        optionsEn: [
          "Modifies it in place and returns void",
          "Returns a new list and leaves the original",
          "Removes duplicates",
          "Converts it to a Set",
        ],
        answer: 0,
        explanationAr: "انسخ بالانتشار قبل الفرز إن احتجت الأصل.",
        explanationEn: "Spread-copy before sorting if you need the original.",
      },
      {
        questionAr: "متى تنفذ map دالتها فعلًا؟",
        questionEn: "When does map actually run its function?",
        optionsAr: [
          "فور كتابتها دائمًا",
          "عند استهلاك النتيجة بمرور أو toList لأنها كسولة",
          "عند إغلاق البرنامج",
          "لا تنفذ أبدًا",
        ],
        optionsEn: [
          "Immediately when written, always",
          "When the result is consumed by iteration or toList, because it is lazy",
          "When the program closes",
          "Never",
        ],
        answer: 1,
        explanationAr: "الكسل يؤجل التنفيذ حتى الاستهلاك الحقيقي.",
        explanationEn: "Laziness defers execution until real consumption.",
      },
    ],
  },
];
