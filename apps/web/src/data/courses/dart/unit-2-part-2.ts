import type { CourseLesson } from "@/data/course-types";

export const dartUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "dart-generics",
    titleAr: "العموميات: شيفرة واحدة لأنواع كثيرة بأمان (Generics)",
    titleEn: "Generics: one code for many types, safely",
    summaryAr:
      "معاملات الأنواع في الأصناف والدوال، وقيود extends على النوع العام، ولماذا تتفوق العموميات على dynamic، وقراءة توقيعات مثل Future<List<T>>.",
    summaryEn:
      "Type parameters in classes and functions, extends bounds on generic types, why generics beat dynamic, and reading signatures like Future<List<T>>.",
    duration: "90 دقيقة",
    source: "https://dart.dev/language/generics",
    prerequisitesAr: ["الأصناف والمجموعات والدوال من الدروس السابقة."],
    prerequisitesEn: [
      "Classes, collections, and functions from previous lessons.",
    ],
    objectivesAr: [
      "شرح لماذا توجد العموميات: إعادة استعمال مع أمان أنواع كامل.",
      "كتابة صنف عام ودالة عامة بمعامل نوع T واستنتاجه عند الاستدعاء.",
      "تقييد معامل النوع بـextends لضمان طرق يحتاجها المنطق.",
      "قراءة توقيعات مركبة مثل Map<String, List<int>> وFuture<T> بثقة.",
      "تجنب dynamic بديلًا عن العموميات وفهم كلفتها على الأمان.",
    ],
    objectivesEn: [
      "Explain why generics exist: reuse with full type safety.",
      "Write a generic class and function with type parameter T, inferred at call sites.",
      "Bound a type parameter with extends to guarantee methods the logic needs.",
      "Read compound signatures like Map<String, List<int>> and Future<T> confidently.",
      "Avoid dynamic as a generics substitute and understand its safety cost.",
    ],
    explanationAr: [
      "صندوق يحمل قيمة: مرة نصًا ومرة عددًا ومرة طالبًا. بلا عموميات إما تنسخ الصنف لكل نوع، أو تستخدم dynamic فتخسر فحص المترجم وتنهار عند أول نوع خاطئ وقت التشغيل. العموميات حل ثالث: معامل نوع T placeholder يُملأ عند الاستعمال، فيفحص المترجم كل إسناد واستدعاء كأن الصنف كُتب لذلك النوع خصيصًا. List<String> وMap<String, int> وFuture<User> كلها عموميات تستعملها منذ دروس سابقة دون أن تسميها.",
      "تكتب العموميات في الأصناف class Box<T> وفي الدوال T firstOrNull<T>(List<T> items) وفي الطرق، وغالبًا يستنتج المترجم T من الوسائط فلا تكتبه عند الاستدعاء. أسماء المعاملات اتفاقًا حرف كبير واحد T وE وK وV، أو اسم وصفي عند التعقيد. وقيد extends يحد النوع: T extends num يضمن عمليات حسابية، وT extends Comparable<T> يضمن قابلية مقارنة للفرز.",
      "dynamic ليست عموميات فقيرة بل إلغاء للفحص: أي عملية عليها تمر ترجمةً وتنهار تشغيلًا إن أخطأت. مواضعها المشروعة ضيقة: JSON خام قبل تحويله لأنواع، وتفاعل مع شيفرة ديناميكية. القاعدة: إن عرفت شكل النوع ولو متغيرًا فعموميات، وإن جهلته مؤقتًا عند حدود النظام فdynamic محصورة تُحوَّل فورًا لأنواع آمنة.",
    ],
    explanationEn: [
      "A box holding a value: sometimes text, sometimes a number, sometimes a student. Without generics you either copy the class per type, or use dynamic and lose compiler checking, crashing at the first wrong type at runtime. Generics are the third way: a type parameter T placeholder filled at use, so the compiler checks every assignment and call as if the class were written for that type specifically. List<String>, Map<String, int>, and Future<User> are all generics you have used since earlier lessons without naming them.",
      "You write generics in classes class Box<T>, in functions T firstOrNull<T>(List<T> items), and in methods, and the compiler usually infers T from arguments so you do not write it at call sites. Parameter names by convention are single capitals T, E, K, V, or descriptive when complex. An extends bound limits the type: T extends num guarantees arithmetic, T extends Comparable<T> guarantees comparability for sorting.",
      "dynamic is not poor generics but cancelled checking: any operation on it passes compilation and crashes at runtime if wrong. Its legitimate places are narrow: raw JSON before conversion to types, and interop with dynamic code. The rule: if you know the type's shape even variably, generics; if temporarily unknown at system boundaries, contained dynamic converted immediately to safe types.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: ["صندوق عام واحد يحمل نصًا مرة وعددًا مرة، والمترجم يحرس النوعين."],
          en: [
            "One generic box holding text once and a number once, the compiler guarding both types.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class Box<T> {\n  final T value;\n  const Box(this.value);\n}\n\nvoid main() {\n  var nameBox = Box<String>('سارة');\n  var scoreBox = Box<int>(92);\n  print(nameBox.value.toUpperCase());\n  print(scoreBox.value + 8);\n}",
          explanation: {
            ar: "(1) صنف Box بمعامل نوع T. (2) حقل value من نوع T نفسه. (3) منشئ ثابت يأخذ T. (4) إغلاق الصنف. (5) فارغ. (6) main. (7) صندوق نصي Box<String> فتصبح value نصًا أكيدًا. (8) صندوق عددي Box<int>. (9) toUpperCase متاحة لأن المترجم يعرف أنها String؛ العربية بلا حالة أحرف فتطبع كما هي. (10) جمع عددي متاح لأنها int. جرّب nameBox.value + 8 وسيوقفك المترجم: عموميات تحرسك.",
            en: "(1) Class Box with type parameter T. (2) value field of type T itself. (3) Const constructor taking T. (4) Close the class. (5) Blank. (6) main. (7) A Box<String>, so value is definite text. (8) A Box<int>. (9) toUpperCase is available because the compiler knows it is String; Arabic has no letter case so it prints as-is. (10) Numeric addition available because it is int. Try nameBox.value + 8 and the compiler stops you: generics guard you.",
          },
          expectedOutput: "سارة\n100",
        },
      },
      {
        title: {
          ar: "دالة عامة واستنتاج النوع (Generic function and type inference)",
          en: "Generic function and type inference",
        },
        paragraphs: {
          ar: [
            "دالة أول عنصر أو null تعمل لأي قائمة، والمترجم يستنتج T من الوسيط دون كتابته.",
          ],
          en: [
            "A first-element-or-null function working for any list, the compiler inferring T from the argument without you writing it.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "T? firstOrNull<T>(List<T> items) {\n  return items.isEmpty ? null : items.first;\n}\n\nvoid main() {\n  print(firstOrNull(['Dart', 'Flutter']));\n  print(firstOrNull(<int>[]));\n  print(firstOrNull([10, 20, 30]));\n}",
          explanation: {
            ar: "(1) دالة firstOrNull بمعامل نوع T بعد اسمها، تأخذ List<T> وتُرجع T? قابلة لـnull عند الفراغ. (2) تعبير شرطي: فارغة فـnull وإلا أول عنصر. (3) إغلاق الدالة. (4) فارغ. (5) main. (6) استدعاء بقائمة نصوص فيستنتج T نصًا. (7) قائمة فارغة بنوع صريح <int>[] لأن لا عناصر يستنتج منها. (8) قائمة أعداد فيستنتج int. لاحظ أننا لم نكتب T عند أي استدعاء.",
            en: "(1) firstOrNull with type parameter T after its name, taking List<T> and returning T? nullable when empty. (2) Conditional: empty gives null, else first element. (3) Close the function. (4) Blank. (5) main. (6) Call with a string list, T inferred as String. (7) Empty list with explicit <int>[] because no elements to infer from. (8) Number list, int inferred. Note we never wrote T at any call site.",
          },
          expectedOutput: "Dart\nnull\n10",
        },
      },
      {
        title: {
          ar: "قيود النوع وقراءة التوقيعات (Type bounds and reading signatures)",
          en: "Type bounds and reading signatures",
        },
        paragraphs: {
          ar: [
            "قيد extends num يضمن الحساب، وتوقيع مركب يُقرأ من الخارج للداخل. هاتان مهارتان يوميتان في شيفرة حقيقية.",
          ],
          en: [
            "An extends num bound guarantees arithmetic, and a compound signature reads outside-in. Two daily skills in real code.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "T sumAll<T extends num>(List<T> numbers) {\n  num total = 0;\n  for (var n in numbers) {\n    total += n;\n  }\n  return total as T;\n}\n\nvoid main() {\n  print(sumAll([1, 2, 3]));\n  print(sumAll([1.5, 2.5]));\n  Map<String, List<int>> scores = {\n    'سارة': [92, 88],\n    'عمر': [78, 81],\n  };\n  print(scores['سارة']);\n}",
          explanation: {
            ar: "(1) دالة sumAll مقيدة: T extends num فلا تقبل إلا أعدادًا. (2) مجموع يبدأ صفرًا كنوع num العام. (3) مرور على الأعداد. (4) جمع كل عدد؛ متاح لأن القيد يضمن num. (5) إغلاق الحلقة. (6) إرجاع المجموع محولًا لـT بـas. (7) إغلاق الدالة. (8) فارغ. (9) main. (10) مجموع صحيحات يعطي 6. (11) مجموع عشريات يعطي 4.0. (12) توقيع Map<String, List<int>> يُقرأ: خريطة مفاتيحها نصوص وقيمها قوائم أعداد. (13) بيانات سارة. (14) بيانات عمر. (15) إغلاق الخريطة. (16) قراءة قائمة سارة. جرّب sumAll(['a']) وسيوقفك القيد ترجمةً.",
            en: "(1) sumAll bounded: T extends num accepts only numbers. (2) Total starts at zero as general num. (3) Iterate the numbers. (4) Add each; available because the bound guarantees num. (5) Close the loop. (6) Return the total cast to T with as. (7) Close the function. (8) Blank. (9) main. (10) Integer sum gives 6. (11) Decimal sum gives 4.0. (12) Signature Map<String, List<int>> reads: a map whose keys are strings and values are lists of ints. (13) Sara's data. (14) Omar's data. (15) Close the map. (16) Read Sara's list. Try sumAll(['a']) and the bound stops you at compile time.",
          },
          expectedOutput: "6\n4.0\n[92, 88]",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: عموميات أم dynamic أم نوع محدد؟ (Decision table: generics, dynamic, or concrete?)",
          en: "Decision table: generics, dynamic, or concrete?",
        },
        headers: {
          ar: ["موقفك", "اختر", "لماذا"],
          en: ["Your situation", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "منطق واحد لأنواع متعددة معروفة الشكل",
              "عموميات T",
              "إعادة استعمال بأمان ترجمة كامل",
            ],
            cellsEn: [
              "One logic for multiple known-shape types",
              "Generics T",
              "Reuse with full compile-time safety",
            ],
          },
          {
            cellsAr: [
              "نوع واحد محدد دائمًا",
              "نوع محدد صريح",
              "أبسط ما يفي بالغرض",
            ],
            cellsEn: [
              "Always one specific type",
              "Explicit concrete type",
              "Simplest thing that suffices",
            ],
          },
          {
            cellsAr: [
              "بيانات خام مجهولة عند حدود النظام",
              "dynamic محصورة",
              "تُحوَّل فورًا لأنواع آمنة",
            ],
            cellsEn: [
              "Raw unknown data at system boundaries",
              "Contained dynamic",
              "Converted immediately to safe types",
            ],
          },
          {
            cellsAr: [
              "نوع يحتاج طرقًا مضمونة",
              "قيد extends",
              "العقد يفرضه المترجم",
            ],
            cellsEn: [
              "Type needing guaranteed methods",
              "extends bound",
              "The compiler enforces the contract",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "dynamic هربًا من كتابة النوع",
          en: "dynamic to escape writing types",
        },
        body: {
          ar: "كل dynamic ثقب في شبكة أمان المترجم ينهار عنده البرنامج أمام المستخدم. إن عرفت الشكل فعموميات أو نوع محدد، وdynamic فقط عند حدود خام محصورة.",
          en: "Every dynamic is a hole in the compiler's safety net where the program crashes in front of the user. If you know the shape, generics or a concrete type; dynamic only at contained raw boundaries.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "معامل نوع لا يُستخدم",
          en: "An unused type parameter",
        },
        body: {
          ar: "T لا تظهر في حقول ولا معاملات ولا إرجاع زخرفة مضللة. احذفها أو استخدمها؛ المحلل ينبهك غالبًا.",
          en: "A T appearing in no field, parameter, or return is misleading decoration. Remove it or use it; the analyzer usually warns you.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسيان نوع القائمة الفارغة",
          en: "Forgetting the empty list's type",
        },
        body: {
          ar: "قائمة فارغة بلا سياق نوعها List<dynamic> خطرة. اكتب <int>[] صراحة حين لا عناصر يستنتج منها المترجم.",
          en: "An empty list with no context is List<dynamic>, dangerous. Write <int>[] explicitly when no elements exist to infer from.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مستودع عام",
          en: "Exercise 1: a generic repository",
        },
        prompt: {
          ar: "اكتب صنفًا عامًا Repository<T> يخزن عناصر في قائمة خاصة، مع add وall وcount، وجرّبه بنصوص وأعداد.",
          en: "Write a generic Repository<T> storing items in a private list, with add, all, and count, tested with strings and numbers.",
        },
        requirements: {
          ar: ["صنف عام بحقل خاص", "تجربتان بنوعين مختلفين"],
          en: [
            "Generic class with a private field",
            "Two tests with different types",
          ],
        },
        hint: {
          ar: "all تُرجع نسخة [..._items] حماية للأصل.",
          en: "all returns a copy [..._items] protecting the original.",
        },
        solution: {
          language: "dart",
          code: "class Repository<T> {\n  final List<T> _items = [];\n  void add(T item) => _items.add(item);\n  List<T> get all => [..._items];\n  int get count => _items.length;\n}\n\nvoid main() {\n  var names = Repository<String>();\n  names.add('سارة');\n  names.add('عمر');\n  print('${names.all} (${names.count})');\n  var scores = Repository<int>();\n  scores.add(92);\n  print('${scores.all} (${scores.count})');\n}",
          explanation: {
            ar: "مستودع واحد بنوعين: نصوص وأعداد، وكل منهما محروس النوع ترجمةً دون نسخ شيفرة.",
            en: "One repository in two types: strings and numbers, each compile-time type-guarded with no code copying.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أكبر قيمة عامة",
          en: "Exercise 2: generic maximum",
        },
        prompt: {
          ar: "اكتب دالة عامة maxOf مقيدة بـComparable تُرجع أكبر عنصر في قائمة غير فارغة، وجرّبها بأعداد ونصوص.",
          en: "Write a generic maxOf bounded by Comparable returning the largest element of a non-empty list, tested with numbers and strings.",
        },
        requirements: {
          ar: ["قيد extends Comparable", "تجربتان بنوعين"],
          en: ["extends Comparable bound", "Two tests with two types"],
        },
        hint: {
          ar: "compareTo موجبة تعني أن الأول أكبر.",
          en: "compareTo positive means the first is larger.",
        },
        solution: {
          language: "dart",
          code: "T maxOf<T extends Comparable<T>>(List<T> items) {\n  var best = items.first;\n  for (var item in items.skip(1)) {\n    if (item.compareTo(best) > 0) best = item;\n  }\n  return best;\n}\n\nvoid main() {\n  print(maxOf([3, 9, 4]));\n  print(maxOf(['dart', 'flutter', 'code']));\n}",
          explanation: {
            ar: "الأكبر عدديًا 9 وأبجديًا flutter، والقيد يضمن compareTo لأي نوع مقبول ويرفض غير القابل للمقارنة ترجمةً.",
            en: "The largest numerically is 9 and alphabetically flutter; the bound guarantees compareTo for any accepted type and rejects the incomparable at compile time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العموميات إعادة استعمال بأمان أنواع كامل، بديل النسخ وdynamic معًا.",
      "T تُستنتج غالبًا عند الاستدعاء؛ اكتبها صراحة عند الفراغ أو الغموض.",
      "قيد extends يضمن طرقًا يحتاجها منطقك ويفرضها المترجم.",
      "dynamic ثقب أمان محصور عند حدود خام فقط، يُحوَّل فورًا.",
    ],
    takeawaysEn: [
      "Generics are reuse with full type safety, replacing both copying and dynamic.",
      "T is usually inferred at call sites; write it explicitly on emptiness or ambiguity.",
      "An extends bound guarantees methods your logic needs, enforced by the compiler.",
      "dynamic is a contained safety hole at raw boundaries only, converted immediately.",
    ],
    glossary: [
      {
        term: "Type parameter",
        termAr: "معامل نوع",
        definition: {
          ar: "placeholder مثل T يُملأ بنوع حقيقي عند استعمال الصنف أو الدالة.",
          en: "A placeholder like T filled with a real type when the class or function is used.",
        },
      },
      {
        term: "Type bound",
        termAr: "قيد نوع",
        definition: {
          ar: "extends بعد معامل النوع تحد أنواعه المقبولة وتضمن طرقها.",
          en: "extends after a type parameter limiting accepted types and guaranteeing their methods.",
        },
      },
      {
        term: "dynamic",
        termAr: "النوع الديناميكي",
        definition: {
          ar: "إلغاء فحص الأنواع ترجمةً؛ أخطاؤه تنهار وقت التشغيل.",
          en: "Cancelled compile-time type checking; its errors crash at runtime.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "List<T> doubled<T>(List<T> items, T Function(T) transform) {\n  return items.map(transform).toList();\n}\n\nvoid main() {\n  print(doubled([1, 2, 3], (n) => n * 2));\n  print(doubled(['a', 'b'], (s) => s.toUpperCase()));\n}",
    quiz: [
      {
        questionAr: "لماذا العموميات أفضل من dynamic لصندوق قيمة؟",
        questionEn: "Why are generics better than dynamic for a value box?",
        optionsAr: [
          "لأنها أسرع كتابة",
          "لأن dynamic ممنوعة تمامًا",
          "لأنها تخزن أكثر",
          "المترجم يفحص كل إسناد واستدعاء بنوع الصندوق الحقيقي وقت الترجمة",
        ],
        optionsEn: [
          "Because they are faster to write",
          "Because dynamic is completely forbidden",
          "Because they store more",
          "The compiler checks every assignment and call against the box's real type at compile time",
        ],
        answer: 3,
        explanationAr: "أمان ترجمة كامل مع إعادة استعمال واحدة.",
        explanationEn: "Full compile-time safety with single reuse.",
      },
      {
        questionAr: "ماذا يضمن قيد T extends num؟",
        questionEn: "What does the bound T extends num guarantee?",
        optionsAr: [
          "أن T عددية فتتاح العمليات الحسابية عليها بأمان",
          "أن T نصية",
          "أن القائمة غير فارغة",
          "أن النوع ثابت const",
        ],
        optionsEn: [
          "That T is numeric, so arithmetic is safely available on it",
          "That T is text",
          "That the list is non-empty",
          "That the type is const",
        ],
        answer: 0,
        explanationAr: "القيد عقد طرق يفرضه المترجم على الأنواع المقبولة.",
        explanationEn:
          "The bound is a method contract the compiler enforces on accepted types.",
      },
      {
        questionAr: "كيف تُقرأ Map<String, List<int>>؟",
        questionEn: "How is Map<String, List<int>> read?",
        optionsAr: [
          "قائمة خرائط نصية",
          "خريطة مفاتيحها نصوص وقيمها قوائم أعداد صحيحة",
          "عدد داخل نص داخل خريطة",
          "دالة تُرجع خريطة",
        ],
        optionsEn: [
          "A list of string maps",
          "A map whose keys are strings and values are lists of integers",
          "An int inside a string inside a map",
          "A function returning a map",
        ],
        answer: 1,
        explanationAr: "التوقيعات المركبة تُقرأ من الخارج إلى الداخل.",
        explanationEn: "Compound signatures read from the outside in.",
      },
      {
        questionAr: "قائمة فارغة بلا سياق نوع، ما خطرها وحلها؟",
        questionEn: "An empty list with no type context — its danger and fix?",
        optionsAr: [
          "لا خطر",
          "تنهار فورًا دائمًا",
          "نوعها List<dynamic> بلا فحص؛ الحل كتابة النوع صراحة <int>[]",
          "تتحول لنص",
        ],
        optionsEn: [
          "No danger",
          "It always crashes immediately",
          "Its type is unchecked List<dynamic>; the fix is writing the type explicitly <int>[]",
          "It becomes text",
        ],
        answer: 2,
        explanationAr: "لا عناصر يعني لا استنتاج؛ صرّح بالنوع بنفسك.",
        explanationEn:
          "No elements means no inference; declare the type yourself.",
      },
    ],
  },
  {
    slug: "dart-error-handling",
    titleAr: "معالجة الأخطاء: الاستثناءات وtry وfinally (Error Handling)",
    titleEn: "Error handling: exceptions, try, and finally",
    summaryAr:
      "التمييز بين خطأ برمجي واستثناء متوقع، وtry وon وcatch وfinally وrethrow، وتعريف استثناءات خاصة، ومتى ترمي ومتى تُرجع قيمة.",
    summaryEn:
      "Distinguishing programming errors from expected exceptions; try, on, catch, finally, and rethrow; defining custom exceptions; and when to throw versus return a value.",
    duration: "90 دقيقة",
    source: "https://dart.dev/language/error-handling",
    prerequisitesAr: ["الدوال وسلامة null والأنماط من الدروس السابقة."],
    prerequisitesEn: [
      "Functions, null safety, and patterns from previous lessons.",
    ],
    objectivesAr: [
      "التمييز بين Exception متوقعة وError برمجية لا تُبتلع.",
      "كتابة try مع on لأنواع محددة وcatch وfinally للتنظيف المضمون.",
      "رمي استثناءات برسائل واضحة وتعريف استثناء خاص بمجالك.",
      "استخدام rethrow للحفاظ على أثر التتبع عند إعادة الرمي.",
      "اختيار بين رمي استثناء وإرجاع قيمة قابلة لـnull أو نتيجة بحسب الموقف.",
    ],
    objectivesEn: [
      "Distinguish expected Exceptions from programming Errors that must not be swallowed.",
      "Write try with on for specific types, catch, and finally for guaranteed cleanup.",
      "Throw exceptions with clear messages and define a domain-specific exception.",
      "Use rethrow to preserve the stack trace when rethrowing.",
      "Choose between throwing and returning a nullable value or result by situation.",
    ],
    explanationAr: [
      "الأخطاء نوعان: استثناءات متوقعة من عالم خارجي لا تتحكم فيه (شبكة سقطت، ملف غاب، إدخال فاسد) وهي Exception تُمسك وتُعالج، وأخطاء برمجية من شيفرتك أنت (فهرس خارج النطاق، null مؤكدة بـ! خاطئة) وهي Error يجب أن تنهار بصوت عالٍ أثناء التطوير لتصلحها، لا أن تُبتلع بصمت. ابتلاع كل شيء بـcatch فارغة أخطر عادة في البرمجة: تخفي العلة وتترك البرنامج في حالة فاسدة غامضة.",
      "بنية المعالجة: try للشيفرة الخطرة، وon TypeName catch (e) لنوع محدد تعرف علاجه، وcatch عامة أخيرة بوعي، وfinally لتنظيف يُنفذ دائمًا نجاحًا أو فشلًا (إغلاق ملف، تحرير مورد). ترتيب on من الأخص إلى الأعم كفروع الشروط. وrethrow تعيد رمي الاستثناء نفسه محتفظة بأثر تتبعه الأصلي بعد تسجيل أو تنظيف، أفضل من throw e التي تمحو مكان الولادة.",
      "ارمِ استثناءات خاصة بمجالك تحمل معنى: InsufficientBalanceException أوضح من Exception عامة، وتتيح للمستدعي مسكها تحديدًا. ومتى لا ترمي؟ حين يكون الغياب نتيجة طبيعية متوقعة كبحث لا يجد شيئًا، فالقيمة القابلة لـnull أو tryParse أصدق وأرخص من استثناء. القاعدة: الاستثناء لما هو استثنائي فعلًا، والقيمة لما هو احتمال عادي في منطق العمل.",
    ],
    explanationEn: [
      "Errors come in two kinds: expected exceptions from an outside world you do not control (network dropped, file missing, bad input) — Exceptions to catch and handle; and programming errors from your own code (index out of range, a wrong ! assertion) — Errors that should crash loudly during development so you fix them, not be swallowed silently. Swallowing everything with an empty catch is programming's most dangerous habit: it hides the cause and leaves the program in a mysteriously corrupt state.",
      "The handling structure: try for risky code, on TypeName catch (e) for a specific type whose remedy you know, a conscious general catch last, and finally for cleanup that always runs, success or failure (closing a file, releasing a resource). Order on clauses most specific first, like condition branches. And rethrow rethrows the same exception preserving its original stack trace after logging or cleanup, better than throw e which erases its birthplace.",
      "Throw domain-specific exceptions carrying meaning: InsufficientBalanceException is clearer than a generic Exception and lets callers catch it specifically. And when not to throw? When absence is a natural expected outcome, like a search finding nothing, a nullable value or tryParse is more honest and cheaper than an exception. The rule: exceptions for the truly exceptional, values for ordinary possibilities in business logic.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تحويل نص لعدد قد يفشل، يُمسك بنوعه المحدد ويُعالج برسالة واضحة بدل الانهيار.",
          ],
          en: [
            "Converting text to a number that may fail, caught by its specific type and handled with a clear message instead of crashing.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var input = 'abc';\n  try {\n    var number = int.parse(input);\n    print('العدد: $number');\n  } on FormatException {\n    print('الإدخال $input ليس عددًا صحيحًا');\n  }\n  print('البرنامج يكمل بأمان');\n}",
          explanation: {
            ar: "(1) main. (2) إدخال نصي فاسد عمدًا. (3) بدء try للشيفرة الخطرة. (4) int.parse سترمي FormatException لأن abc ليست عددًا. (5) طباعة لا تُبلغ لأن الرمي قفز منها. (6) on FormatException تمسك هذا النوع تحديدًا. (7) رسالة معالجة واضحة للمستخدم. (8) إغلاق المعالجة. (9) البرنامج يكمل طبيعيًا بعدها. جرّب input = '42' وسترى مسار النجاح.",
            en: "(1) main. (2) Deliberately invalid text input. (3) Start try for risky code. (4) int.parse will throw FormatException because abc is not a number. (5) A print never reached because the throw jumps past it. (6) on FormatException catches this specific type. (7) A clear handling message for the user. (8) Close the handling. (9) The program continues normally after. Try input = '42' to see the success path.",
          },
          expectedOutput: "الإدخال abc ليس عددًا صحيحًا\nالبرنامج يكمل بأمان",
        },
      },
      {
        title: {
          ar: "استثناء خاص وfinally وrethrow (Custom exception, finally, and rethrow)",
          en: "Custom exception, finally, and rethrow",
        },
        paragraphs: {
          ar: [
            "سحب فوق الرصيد يرمي استثناء مجال خاصًا، وfinally تنظف دائمًا. لاحظ تعريف الاستثناء كصنف ينفذ Exception.",
          ],
          en: [
            "An overdraft throws a domain-specific exception, and finally always cleans up. Note defining the exception as a class implementing Exception.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class InsufficientBalanceException implements Exception {\n  final double balance;\n  final double amount;\n  InsufficientBalanceException(this.balance, this.amount);\n  @override\n  String toString() => 'رصيد $balance لا يكفي لسحب $amount';\n}\n\ndouble withdraw(double balance, double amount) {\n  if (amount > balance) {\n    throw InsufficientBalanceException(balance, amount);\n  }\n  return balance - amount;\n}\n\nvoid main() {\n  try {\n    print(withdraw(100, 250));\n  } on InsufficientBalanceException catch (e) {\n    print('رفض السحب: $e');\n  } finally {\n    print('انتهت العملية');\n  }\n}",
          explanation: {
            ar: "(1) صنف استثناء خاص ينفذ Exception. (2) حقل الرصيد. (3) حقل المبلغ المطلوب. (4) منشئهما المختصر. (5) @override. (6) toString برسالة مفهومة تحمل الرقمين. (7) إغلاق الصنف. (8) فارغ. (9) دالة سحب. (10) فحص تجاوز الرصيد. (11) رمي الاستثناء الخاص ببياناته. (12) إغلاق الشرط. (13) إرجاع الرصيد الجديد عند النجاح. (14) إغلاق الدالة. (15) فارغ. (16) main. (17) try. (18) سحب مستحيل سيرمي. (19) مسك النوع الخاص تحديدًا مع التقاطه e. (20) طباعة سبب الرفض. (21) finally. (22) تنظيف أو إعلان نهاية يُنفذ دائمًا. (23) إغلاق. (24) إغلاق main.",
            en: "(1) Custom exception class implementing Exception. (2) Balance field. (3) Requested amount field. (4) Their concise constructor. (5) @override. (6) toString with an understandable message carrying both numbers. (7) Close the class. (8) Blank. (9) Withdraw function. (10) Check overdraft. (11) Throw the custom exception with its data. (12) Close the condition. (13) Return the new balance on success. (14) Close the function. (15) Blank. (16) main. (17) try. (18) An impossible withdrawal will throw. (19) Catch the specific type, capturing it as e. (20) Print the rejection reason. (21) finally. (22) Cleanup or end announcement that always runs. (23) Close. (24) Close main.",
          },
          expectedOutput:
            "رفض السحب: رصيد 100.0 لا يكفي لسحب 250.0\nانتهت العملية",
        },
      },
      {
        title: {
          ar: "متى ترمي ومتى تُرجع قيمة؟ (When to throw, when to return a value?)",
          en: "When to throw, when to return a value?",
        },
        paragraphs: {
          ar: [
            "بحث لا يجد نتيجة احتمال عادي يُرجع null، بينما بيانات فاسدة بنيويًا استثناء. التمييز يوفر شيفرة ويوضح النية.",
          ],
          en: [
            "A search finding nothing is an ordinary possibility returning null, while structurally corrupt data is an exception. The distinction saves code and clarifies intent.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "String? findStudent(Map<String, String> students, String id) {\n  return students[id];\n}\n\nint parseAge(String text) {\n  var age = int.tryParse(text);\n  if (age == null || age < 0 || age > 150) {\n    throw FormatException('عمر غير صالح: $text');\n  }\n  return age;\n}\n\nvoid main() {\n  var students = {'s1': 'سارة'};\n  print(findStudent(students, 's2') ?? 'غير موجود');\n  try {\n    print(parseAge('-5'));\n  } on FormatException catch (e) {\n    print(e.message);\n  }\n}",
          explanation: {
            ar: "(1) دالة بحث تُرجع String? قابلة لـnull. (2) قراءة الخريطة قد تغيب فتُرجع null طبيعيًا. (3) إغلاق. (4) فارغ. (5) دالة تحليل عمر ترمي عند الفساد. (6) tryParse آمنة أولًا. (7) فحص الغياب والنطاق المعقول. (8) رمي FormatException برسالة تحمل الإدخال. (9) إغلاق الشرط. (10) إرجاع العمر الصالح أكيدًا. (11) إغلاق. (12) فارغ. (13) main. (14) خريطة طلاب. (15) بحث غائب يعالج بـ?? دون استثناء. (16) try. (17) عمر سالب سيرمي. (18) مسك FormatException. (19) طباعة رسالتها. (20) إغلاق. (21) إغلاق main. غياب عادي بقيمة، وفساد باستثناء.",
            en: "(1) Search function returning nullable String?. (2) Map read may be absent, returning null naturally. (3) Close. (4) Blank. (5) Age-parsing function throwing on corruption. (6) Safe tryParse first. (7) Check absence and reasonable range. (8) Throw FormatException with a message carrying the input. (9) Close the condition. (10) Return the valid age definitely. (11) Close. (12) Blank. (13) main. (14) Students map. (15) Absent search handled with ??, no exception. (16) try. (17) A negative age will throw. (18) Catch FormatException. (19) Print its message. (20) Close. (21) Close main. Ordinary absence by value, corruption by exception.",
          },
          expectedOutput: "غير موجود\nعمر غير صالح: -5",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: استثناء أم قيمة؟ (Decision table: exception or value?)",
          en: "Decision table: exception or value?",
        },
        headers: {
          ar: ["الموقف", "اختر", "لماذا"],
          en: ["Situation", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "غياب نتيجة احتمال عادي",
              "قيمة قابلة لـnull",
              "المستدعي يتوقع ويعالج بـ??",
            ],
            cellsEn: [
              "Absent result is an ordinary possibility",
              "Nullable value",
              "Caller expects it and handles with ??",
            ],
          },
          {
            cellsAr: [
              "بيانات فاسدة بنيويًا أو مستحيلة",
              "استثناء خاص",
              "لا معنى لإكمال العمل بها",
            ],
            cellsEn: [
              "Structurally corrupt or impossible data",
              "Custom exception",
              "Continuing work with it is meaningless",
            ],
          },
          {
            cellsAr: [
              "فشل عالم خارجي: شبكة أو ملف",
              "استثناء يُمسك ويُعالج",
              "متوقع الحدوث أحيانًا حتمًا",
            ],
            cellsEn: [
              "Outside-world failure: network or file",
              "Exception caught and handled",
              "Bound to happen sometimes",
            ],
          },
          {
            cellsAr: [
              "خطأ في شيفرتك أنت",
              "اتركه ينهار واصلحه",
              "ابتلاعه يخفي العلة ويفسد الحالة",
            ],
            cellsEn: [
              "A bug in your own code",
              "Let it crash and fix it",
              "Swallowing hides the cause and corrupts state",
            ],
          },
          {
            cellsAr: ["تنظيف مضمون مهما حدث", "finally", "يُنفذ نجاحًا وفشلًا"],
            cellsEn: [
              "Guaranteed cleanup whatever happens",
              "finally",
              "Runs on success and failure",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "catch فارغة تبتلع كل شيء",
          en: "Empty catch swallowing everything",
        },
        body: {
          ar: "catch بلا معالجة تخفي العلة وتترك حالة فاسدة غامضة تنفجر لاحقًا بعيدًا عن سببها. عالج أو سجّل أو أعد الرمي بـrethrow، ولا تصمت أبدًا.",
          en: "A catch with no handling hides the cause and leaves mysteriously corrupt state exploding later far from its origin. Handle, log, or rethrow — never stay silent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مسك Error البرمجية كاستثناء عادي",
          en: "Catching programming Errors as ordinary exceptions",
        },
        body: {
          ar: "فهرس خارج النطاق خطأ شيفرتك؛ مسكه وابتلاعه يؤجل اكتشافه لإنتاج المستخدمين. أصلح السبب واتركه ينهار في التطوير.",
          en: "An out-of-range index is your code's bug; catching and swallowing it postpones discovery to users' production. Fix the cause and let it crash in development.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "throw e بدل rethrow",
          en: "throw e instead of rethrow",
        },
        body: {
          ar: "إعادة رمي الملتقط بـthrow تمحو أثر تتبعه الأصلي فتضيع نقطة الولادة. rethrow تحفظ الأثر كاملًا بعد تسجيلك أو تنظيفك.",
          en: "Rethrowing the caught exception with throw erases its original stack trace, losing its birthplace. rethrow preserves the full trace after your logging or cleanup.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قسمة آمنة باستثناء خاص",
          en: "Exercise 1: safe division with a custom exception",
        },
        prompt: {
          ar: "عرّف استثناء DivisionByZeroException ودالة divide ترميه عند صفر، واستدعها بقيم صالحة وفاسدة مع finally تطبع نهاية كل محاولة.",
          en: "Define DivisionByZeroException and a divide function throwing it on zero, called with valid and invalid values with finally printing each attempt's end.",
        },
        requirements: {
          ar: ["استثناء خاص ينفذ Exception", "finally تُنفذ في الحالتين"],
          en: [
            "Custom exception implementing Exception",
            "finally runs in both cases",
          ],
        },
        hint: {
          ar: "غلّف كل محاولة بـtry مستقلة لترى finally مرتين.",
          en: "Wrap each attempt in its own try to see finally twice.",
        },
        solution: {
          language: "dart",
          code: "class DivisionByZeroException implements Exception {\n  @override\n  String toString() => 'القسمة على صفر ممنوعة';\n}\n\ndouble divide(double a, double b) {\n  if (b == 0) throw DivisionByZeroException();\n  return a / b;\n}\n\nvoid attempt(double a, double b) {\n  try {\n    print('$a ÷ $b = ${divide(a, b)}');\n  } on DivisionByZeroException catch (e) {\n    print(e);\n  } finally {\n    print('انتهت المحاولة');\n  }\n}\n\nvoid main() {\n  attempt(10, 2);\n  attempt(10, 0);\n}",
          explanation: {
            ar: "المحاولة الأولى تطبع 5.0 ونهايتها، والثانية تطبع رسالة الاستثناء ونهايتها؛ finally تعمل في النجاح والفشل معًا.",
            en: "The first attempt prints 5.0 and its end, the second prints the exception message and its end; finally works in success and failure alike.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحليل درجات متسامح",
          en: "Exercise 2: tolerant score parsing",
        },
        prompt: {
          ar: "حوّل قائمة نصوص لدرجات متخطيًا الفاسد برسالة تحذير دون إيقاف الباقي، واطبع الدرجات الصالحة ومجموعها.",
          en: "Convert a list of strings to scores, skipping invalid ones with a warning without stopping the rest, printing valid scores and their sum.",
        },
        requirements: {
          ar: ["try داخل الحلقة لا خارجها", "الفاسد لا يوقف الصالح"],
          en: [
            "try inside the loop, not outside",
            "Invalid does not stop valid",
          ],
        },
        hint: {
          ar: "on FormatException لكل عنصر على حدة.",
          en: "on FormatException per element individually.",
        },
        solution: {
          language: "dart",
          code: "void main() {\n  var inputs = ['92', 'abc', '78', '', '100'];\n  var scores = <int>[];\n  for (var input in inputs) {\n    try {\n      scores.add(int.parse(input));\n    } on FormatException {\n      print('تحذير: تخطي إدخال فاسد \"$input\"');\n    }\n  }\n  print('الصالحة: $scores');\n  print('المجموع: ${scores.fold(0, (a, b) => a + b)}');\n}",
          explanation: {
            ar: "تحذيران للفاسدين، والصالحة [92, 78, 100] بمجموع 270؛ معالجة لكل عنصر تحفظ عمل الباقي.",
            en: "Two warnings for the invalid ones, valid scores [92, 78, 100] summing to 270; per-element handling preserves the rest's work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Exception متوقعة تُعالج، وError برمجية تُصلح لا تُبتلع.",
      "on من الأخص للأعم، وfinally تنظيف مضمون، وrethrow تحفظ الأثر.",
      "استثناءات خاصة بمجالك تحمل معنى وتُمسك تحديدًا.",
      "غياب عادي بقيمة قابلة لـnull، وفساد حقيقي باستثناء.",
    ],
    takeawaysEn: [
      "Expected Exceptions are handled; programming Errors are fixed, not swallowed.",
      "on from most specific first, finally guaranteed cleanup, rethrow preserves the trace.",
      "Domain-specific exceptions carry meaning and are caught specifically.",
      "Ordinary absence by nullable value, real corruption by exception.",
    ],
    glossary: [
      {
        term: "Exception",
        termAr: "استثناء",
        definition: {
          ar: "فشل متوقع من عالم خارجي يُرمى ويُمسك ويُعالج.",
          en: "An expected failure from the outside world, thrown, caught, and handled.",
        },
      },
      {
        term: "Error",
        termAr: "خطأ برمجي",
        definition: {
          ar: "خلل في شيفرتك يجب إصلاحه لا ابتلاعه، كفهرس خارج النطاق.",
          en: "A bug in your code to fix, not swallow, like an out-of-range index.",
        },
      },
      {
        term: "finally",
        termAr: "كتلة التنظيف المضمون",
        definition: {
          ar: "شيفرة تُنفذ دائمًا بعد try نجاحًا أو فشلًا.",
          en: "Code always executed after try, success or failure.",
        },
      },
      {
        term: "rethrow",
        termAr: "إعادة الرمي",
        definition: {
          ar: "إعادة رمي الاستثناء الملتقط محتفظًا بأثر تتبعه الأصلي.",
          en: "Rethrowing the caught exception preserving its original stack trace.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "void main() {\n  var inputs = ['10', 'x', '30'];\n  for (var input in inputs) {\n    var value = int.tryParse(input);\n    print(value ?? 'تخطي $input');\n  }\n}",
    quiz: [
      {
        questionAr: "أي مما يلي Error برمجية لا تُبتلع؟",
        questionEn: "Which of these is a programming Error not to swallow?",
        optionsAr: [
          "فهرس قائمة خارج النطاق بسبب منطقك",
          "انقطاع شبكة أثناء طلب",
          "ملف غائب من قرص المستخدم",
          "إدخال نصي فاسد من مستخدم",
        ],
        optionsEn: [
          "A list index out of range due to your logic",
          "A network drop during a request",
          "A file missing from the user's disk",
          "Invalid text input from a user",
        ],
        answer: 0,
        explanationAr: "أخطاء شيفرتك تُصلح، وفشل العالم الخارجي يُعالج.",
        explanationEn:
          "Your code's bugs get fixed; outside-world failures get handled.",
      },
      {
        questionAr: "متى تُنفذ finally؟",
        questionEn: "When does finally run?",
        optionsAr: [
          "عند النجاح فقط",
          "دائمًا بعد try، نجاحًا أو استثناءً",
          "عند الاستثناء فقط",
          "عند إغلاق البرنامج فقط",
        ],
        optionsEn: [
          "Only on success",
          "Always after try, success or exception",
          "Only on exception",
          "Only when the program closes",
        ],
        answer: 1,
        explanationAr: "finally ضمان التنظيف في كل المسارات.",
        explanationEn: "finally is the cleanup guarantee on every path.",
      },
      {
        questionAr: "لماذا rethrow أفضل من throw e؟",
        questionEn: "Why is rethrow better than throw e?",
        optionsAr: [
          "أسرع دائمًا",
          "تمسح الاستثناء",
          "تحفظ أثر التتبع الأصلي ومكان ولادة الاستثناء",
          "تحوّله لقيمة",
        ],
        optionsEn: [
          "Always faster",
          "It deletes the exception",
          "It preserves the original stack trace and the exception's birthplace",
          "It converts it to a value",
        ],
        answer: 2,
        explanationAr: "أثر التتبع خريطة العلة؛ لا تمحُها عند إعادة الرمي.",
        explanationEn:
          "The stack trace is the cause's map; do not erase it when rethrowing.",
      },
      {
        questionAr: "بحث لا يجد نتيجة، التصميم الأصدق غالبًا؟",
        questionEn:
          "A search finding nothing — the most honest design usually?",
        optionsAr: [
          "رمي استثناء دائمًا",
          "إرجاع نص فارغ صامت",
          "إنهاء البرنامج",
          "إرجاع قيمة قابلة لـnull يعالجها المستدعي بـ??",
        ],
        optionsEn: [
          "Always throw an exception",
          "Return silent empty text",
          "Terminate the program",
          "Return a nullable value the caller handles with ??",
        ],
        answer: 3,
        explanationAr: "الغياب العادي قيمة، والاستثناء للاستثنائي فعلًا.",
        explanationEn:
          "Ordinary absence is a value; exceptions are for the truly exceptional.",
      },
    ],
  },
  {
    slug: "dart-async-futures-await",
    titleAr: "التزامن: Future وasync وawait (Async, Futures and Await)",
    titleEn: "Concurrency: Future, async, and await",
    summaryAr:
      "نموذج Dart أحادي الخيط وحلقة الأحداث، وFuture كوعد بقيمة لاحقة، وasync وawait لشيفرة مقروءة، ومعالجة أخطاء التزامن وFuture.wait.",
    summaryEn:
      "Dart's single-threaded model and event loop, Future as a promise of a later value, async and await for readable code, async error handling, and Future.wait.",
    duration: "100 دقيقة",
    source: "https://dart.dev/libraries/async/async-await",
    prerequisitesAr: ["الدوال ومعالجة الأخطاء وسلامة null من الدروس السابقة."],
    prerequisitesEn: [
      "Functions, error handling, and null safety from previous lessons.",
    ],
    objectivesAr: [
      "شرح نموذج الخيط الواحد وحلقة الأحداث ولماذا لا تجمد الواجهة.",
      "استخدام Future وasync وawait لعمليات شبكة وملفات وتأخير.",
      "معالجة أخطاء التزامن بـtry/catch حول await ومهلات timeout.",
      "تشغيل عمليات متوازية الانتظار بـFuture.wait دون تسلسل بطيء.",
      "تجنب حجب حلقة الأحداث بحساب ثقيل متزامن ومعرفة حدود النموذج.",
    ],
    objectivesEn: [
      "Explain the single-threaded model and event loop and why the UI does not freeze.",
      "Use Future, async, and await for network, file, and delay operations.",
      "Handle async errors with try/catch around await and timeouts.",
      "Run parallel waits with Future.wait without slow sequencing.",
      "Avoid blocking the event loop with heavy synchronous computation and know the model's limits.",
    ],
    explanationAr: [
      "Dart تعمل بخيط واحد (Single Thread) وحلقة أحداث (Event Loop): شيفرتك تنفذ حدثًا حدثًا، وبين الأحداث تلتقط الحلقة نتائج عمليات الانتظار كالشبكة والملفات والمؤقتات. لا خيوط متوازية تتزاحم على ذاكرة مشتركة، فلا أقفال ولا سباقات بيانات في شيفرتك اليومية. لكن الثمن واضح: حساب ثقيل متزامن طويل يحجب الخيط الوحيد فيجمد كل شيء، واجهة Flutter included؛ الحساب الثقيل مكانه Isolates لاحقًا بمدخل في درس الجسر.",
      "Future<T> وعد بقيمة T ستأتي لاحقًا أو خطأ سيأتي لاحقًا. دالة async تُرجع Future دائمًا، وداخلها await توقف الدالة وحدها لا البرنامج: تعود السيطرة لحلقة الأحداث لتعمل أشياء أخرى، وحين تكتمل القيمة تستأنف الدالة من حيث وقفت. الشيفرة تقرأ كمتزامنة متسلسلة مقروءة، بينما التنفيذ متداخل غير حاجب. أخطاء await تُمسك بـtry/catch عادية حولها، وtimeout تفرض مهلة قصوى للانتظار.",
      "الانتظار المتسلسل لعمليات مستقلة إهدار: ثلاثة طلبات شبكة كلٌّ ثانية تسلسليًا ثلاث ثوانٍ، ومتوازية الانتظار بـFuture.wait ثانية واحدة. ابدأ العمليات أولًا دون await فوري، ثم انتظرها معًا. هذا الفرق وحده يفصل تطبيقًا سريع الإحساس عن بطيء، وهو مهارة Flutter يومية في جلب البيانات.",
    ],
    explanationEn: [
      "Dart runs on a single thread with an event loop: your code executes event by event, and between events the loop collects results of waiting operations like network, files, and timers. No parallel threads contend over shared memory, so no locks or data races in daily code. But the price is clear: long heavy synchronous computation blocks the single thread and freezes everything, Flutter UI included; heavy computation belongs in Isolates, introduced in the bridge lesson.",
      "Future<T> is a promise of a T value arriving later or an error arriving later. An async function always returns a Future, and inside it await pauses only the function, not the program: control returns to the event loop for other work, and when the value completes the function resumes where it stopped. Code reads as readable sequential synchronous style, while execution interleaves non-blockingly. await errors are caught with ordinary try/catch around them, and timeout imposes a maximum wait.",
      "Sequentially awaiting independent operations is waste: three one-second network requests take three seconds sequentially, one second with parallel waiting via Future.wait. Start operations first without immediate await, then wait for them together. This difference alone separates a fast-feeling app from a slow one, and is a daily Flutter skill in data fetching.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جلب اسم مستخدم بعد تأخير محاكى، مع طباعة قبل الانتظار وبعده لترى ترتيب التنفيذ.",
          ],
          en: [
            "Fetching a username after a simulated delay, printing before and after the wait to see execution order.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "Future<String> fetchName() async {\n  await Future.delayed(Duration(seconds: 1));\n  return 'سارة';\n}\n\nvoid main() async {\n  print('بدء الجلب');\n  var name = await fetchName();\n  print('وصل الاسم: $name');\n}",
          explanation: {
            ar: "(1) دالة fetchName غير متزامنة async تُرجع Future<String> وعدًا بنص. (2) await تنتظر تأخير ثانية دون حجب البرنامج؛ دالتنا وحدها تتوقف. (3) إرجاع الاسم فيكتمل الوعد به. (4) إغلاق الدالة. (5) فارغ. (6) main نفسها async لتستطيع await. (7) طباعة البدء فورًا. (8) await fetchName توقف main حتى يصل الاسم. (9) طباعة الاسم الواصل. بين السطرين ثانية كاملة تستطيع حلقة الأحداث فيها عمل أشياء أخرى.",
            en: "(1) fetchName is async returning Future<String>, a promise of text. (2) await waits a one-second delay without blocking the program; only our function pauses. (3) Return the name, completing the promise with it. (4) Close the function. (5) Blank. (6) main itself is async so it can await. (7) Print the start immediately. (8) await fetchName pauses main until the name arrives. (9) Print the arrived name. Between the lines a full second passes where the event loop can do other work.",
          },
          expectedOutput: "بدء الجلب\nوصل الاسم: سارة",
        },
      },
      {
        title: {
          ar: "أخطاء التزامن والمهلات (Async errors and timeouts)",
          en: "Async errors and timeouts",
        },
        paragraphs: {
          ar: [
            "عملية قد تفشل تُمسك بـtry/catch حول await، ومهلة timeout تحمي من انتظار أبدي.",
          ],
          en: [
            "An operation that may fail is caught with try/catch around await, and a timeout guards against eternal waiting.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "Future<int> fetchScore(bool fail) async {\n  await Future.delayed(Duration(milliseconds: 100));\n  if (fail) throw Exception('الخادم لا يستجيب');\n  return 92;\n}\n\nvoid main() async {\n  try {\n    var score = await fetchScore(true).timeout(Duration(seconds: 2));\n    print('الدرجة: $score');\n  } catch (e) {\n    print('تعذر الجلب: $e');\n  }\n}",
          explanation: {
            ar: "(1) دالة fetchScore غير متزامنة تُرجع Future<int> وتأخذ علم فشل. (2) تأخير قصير محاكاة شبكة. (3) إن فشل ارمِ استثناء؛ في عالم async يكتمل الوعد بخطأ. (4) إرجاع الدرجة عند النجاح. (5) إغلاق. (6) فارغ. (7) main غير متزامنة. (8) try حول الانتظار. (9) await مع timeout ثانيتين كحد أقصى. (10) طباعة لا تُبلغ عند الفشل. (11) catch تمسك خطأ الوعد كما تمسك الاستثناء المتزامن. (12) رسالة معالجة واضحة. (13) إغلاق. (14) إغلاق main.",
            en: "(1) fetchScore is async returning Future<int> taking a fail flag. (2) Short delay simulating network. (3) If failing, throw; in async world the promise completes with an error. (4) Return the score on success. (5) Close. (6) Blank. (7) Async main. (8) try around the wait. (9) await with a two-second timeout maximum. (10) A print never reached on failure. (11) catch catches the promise's error as it catches synchronous exceptions. (12) Clear handling message. (13) Close. (14) Close main.",
          },
          expectedOutput: "تعذر الجلب: Exception: الخادم لا يستجيب",
        },
      },
      {
        title: {
          ar: "انتظار متوازٍ بـFuture.wait (Parallel waiting with Future.wait)",
          en: "Parallel waiting with Future.wait",
        },
        paragraphs: {
          ar: [
            "ثلاثة جلبات مستقلة تبدأ معًا وتنتظر معًا، فالزمن الكلي زمن أبطئها لا مجموعها.",
          ],
          en: [
            "Three independent fetches start together and wait together, so total time is the slowest, not the sum.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "Future<String> fetch(String item, int ms) async {\n  await Future.delayed(Duration(milliseconds: ms));\n  return item;\n}\n\nvoid main() async {\n  var stopwatch = Stopwatch()..start();\n  var results = await Future.wait([\n    fetch('المستخدم', 300),\n    fetch('الدروس', 200),\n    fetch('الدرجات', 100),\n  ]);\n  stopwatch.stop();\n  print(results);\n  print('الزمن التقريبي: ${stopwatch.elapsedMilliseconds}ms');\n}",
          explanation: {
            ar: "(1) دالة fetch عامة بتأخير قابل للضبط. (2) انتظار التأخير. (3) إرجاع العنصر. (4) إغلاق. (5) فارغ. (6) main غير متزامنة. (7) ساعة توقيت تبدأ بتتالي ..start. (8) Future.wait تنتظر قائمة وعود معًا. (9) جلب المستخدم 300ms يبدأ فورًا. (10) جلب الدروس 200ms يبدأ دون انتظار السابق. (11) جلب الدرجات 100ms. (12) إغلاق القائمة والانتظار. (13) إيقاف الساعة. (14) طباعة النتائج بترتيب القائمة لا ترتيب الوصول. (15) الزمن نحو 300ms أبطأ جلب، لا 600 مجموعها. رقمك الدقيق قد يزيد قليلًا بحسب الجهاز.",
            en: "(1) General fetch function with adjustable delay. (2) Wait the delay. (3) Return the item. (4) Close. (5) Blank. (6) Async main. (7) Stopwatch started with cascade ..start. (8) Future.wait waits for a list of promises together. (9) User fetch 300ms starts immediately. (10) Lessons fetch 200ms starts without waiting for the previous. (11) Scores fetch 100ms. (12) Close list and wait. (13) Stop the watch. (14) Print results in list order, not arrival order. (15) Time about 300ms, the slowest fetch, not the 600 sum. Your exact number may be slightly higher by device.",
          },
          expectedOutput: "[المستخدم, الدروس, الدرجات]\nالزمن التقريبي: 300ms",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: كيف تنتظر؟ (Decision table: how to wait?)",
          en: "Decision table: how to wait?",
        },
        headers: {
          ar: ["موقفك", "اختر", "لماذا"],
          en: ["Your situation", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "عملية واحدة تحتاج نتيجتها الآن",
              "await مباشرة",
              "أبسط قراءة متسلسلة",
            ],
            cellsEn: [
              "One operation whose result you need now",
              "Direct await",
              "Simplest sequential reading",
            ],
          },
          {
            cellsAr: [
              "عمليات مستقلة متعددة",
              "Future.wait",
              "زمن الأبطأ لا المجموع",
            ],
            cellsEn: [
              "Multiple independent operations",
              "Future.wait",
              "Slowest time, not the sum",
            ],
          },
          {
            cellsAr: [
              "عملية قد تعلّق طويلًا",
              "timeout بمهلة",
              "حماية من انتظار أبدي",
            ],
            cellsEn: [
              "An operation that may hang long",
              "timeout",
              "Protection from eternal waiting",
            ],
          },
          {
            cellsAr: [
              "حساب ثقيل طويل",
              "Isolate لا await",
              "await لا يحرر الخيط من الحساب",
            ],
            cellsEn: [
              "Long heavy computation",
              "Isolate, not await",
              "await does not free the thread from computation",
            ],
          },
          {
            cellsAr: [
              "قيم تصل تباعًا عبر الزمن",
              "Stream (الدرس التالي)",
              "Future لقيمة واحدة فقط",
            ],
            cellsEn: [
              "Values arriving over time",
              "Stream (next lesson)",
              "Future is for a single value only",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "await متسلسل لعمليات مستقلة",
          en: "Sequential await of independent operations",
        },
        body: {
          ar: "ثلاثة await متتالية لطلبات مستقلة تجمع أزمنتها. ابدأها كلها ثم Future.wait، ووفّر على مستخدمك ثواني حقيقية.",
          en: "Three consecutive awaits of independent requests sum their times. Start them all then Future.wait, saving your user real seconds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان await فيمر الوعد نفسه",
          en: "Forgetting await so the promise itself passes",
        },
        body: {
          ar: "طباعة Future دون await تطبع Instance of Future لا القيمة. المحلل ينبه غالبًا؛ أصغِ له واجعل main async عند الحاجة.",
          en: "Printing a Future without await prints Instance of Future, not the value. The analyzer usually warns; listen and make main async when needed.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "حساب ثقيل داخل async ظنًا أنه يحرر الواجهة",
          en: "Heavy computation inside async thinking it frees the UI",
        },
        body: {
          ar: "async لا تنقل الحساب لخيط آخر؛ حلقة ثقيلة متزامنة تجمد الواجهة ولو داخل دالة async. الثقيل مكانه Isolate.",
          en: "async does not move computation to another thread; a heavy synchronous loop freezes the UI even inside an async function. Heavy work belongs in an Isolate.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جلب متسلسل مقابل متوازٍ",
          en: "Exercise 1: sequential versus parallel fetching",
        },
        prompt: {
          ar: "اجلب عنصرين بتأخير 200ms لكل منهما مرة متسلسلًا ومرة بـFuture.wait، وقارن الزمنين بساعة توقيت واشرح الفرق بتعليق.",
          en: "Fetch two items with 200ms delay each once sequentially and once with Future.wait, comparing times with a stopwatch and explaining the difference in a comment.",
        },
        requirements: {
          ar: ["قياس زمن في الحالتين", "تعليق يشرح الفرق"],
          en: [
            "Time measured in both cases",
            "A comment explaining the difference",
          ],
        },
        hint: {
          ar: "ابدأ الوعدين قبل أي await في الحالة المتوازية.",
          en: "Start both promises before any await in the parallel case.",
        },
        solution: {
          language: "dart",
          code: "Future<String> fetch(String item) async {\n  await Future.delayed(Duration(milliseconds: 200));\n  return item;\n}\n\nvoid main() async {\n  var sw = Stopwatch()..start();\n  await fetch('أ');\n  await fetch('ب');\n  print('متسلسل: ${sw.elapsedMilliseconds}ms');\n  sw.reset();\n  await Future.wait([fetch('أ'), fetch('ب')]);\n  print('متوازٍ: ${sw.elapsedMilliseconds}ms');\n  // المتسلسل يجمع التأخيرين نحو 400، والمتوازي يأخذ الأبطأ نحو 200\n}",
          explanation: {
            ar: "المتسلسل نحو 400ms والمتوازي نحو 200ms؛ الأرقام الدقيقة تختلف قليلًا بالجهاز والعلاقة ثابتة.",
            en: "Sequential about 400ms and parallel about 200ms; exact numbers vary slightly by device, the relationship is constant.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جلب بمهلة وبديل",
          en: "Exercise 2: fetch with timeout and fallback",
        },
        prompt: {
          ar: "اجلب بيانات بتأخير أطول من مهلة تفرضها، وامسك خطأ المهلة وأعد قيمة بديلة محلية بدل الانهيار.",
          en: "Fetch data with a delay longer than a timeout you impose, catch the timeout error, and return a local fallback instead of crashing.",
        },
        requirements: {
          ar: ["timeout أقصر من التأخير", "بديل محلي عند الفشل"],
          en: ["Timeout shorter than the delay", "Local fallback on failure"],
        },
        hint: {
          ar: "TimeoutException نوع خطأ المهلة تحديدًا.",
          en: "TimeoutException is specifically the timeout error type.",
        },
        solution: {
          language: "dart",
          code: "import 'dart:async';\n\nFuture<String> fetchRemote() async {\n  await Future.delayed(Duration(seconds: 3));\n  return 'بيانات بعيدة';\n}\n\nvoid main() async {\n  String data;\n  try {\n    data = await fetchRemote().timeout(Duration(milliseconds: 200));\n  } on TimeoutException {\n    data = 'بيانات محلية بديلة';\n  }\n  print(data);\n}",
          explanation: {
            ar: "المهلة 200ms تنقضي قبل وصول البيانات بعد 3 ثوانٍ، فيُمسك TimeoutException ويُستخدم البديل المحلي فورًا.",
            en: "The 200ms timeout expires before data arrives after 3 seconds, so TimeoutException is caught and the local fallback is used immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خيط واحد وحلقة أحداث: لا سباقات بيانات، لكن الحساب الثقيل يجمد كل شيء.",
      "Future وعد بقيمة أو خطأ لاحقًا، وawait توقف الدالة وحدها لا البرنامج.",
      "أخطاء await بـtry/catch عادية، وtimeout تحمي من انتظار أبدي.",
      "المستقل يُنتظر متوازيًا بـFuture.wait: زمن الأبطأ لا المجموع.",
    ],
    takeawaysEn: [
      "One thread and an event loop: no data races, but heavy computation freezes everything.",
      "A Future promises a later value or error, and await pauses only the function, not the program.",
      "await errors use ordinary try/catch, and timeout guards against eternal waiting.",
      "Independent work waits in parallel with Future.wait: slowest time, not the sum.",
    ],
    glossary: [
      {
        term: "Future",
        termAr: "وعد مستقبلي",
        definition: {
          ar: "قيمة أو خطأ سيصل لاحقًا من عملية غير متزامنة.",
          en: "A value or error arriving later from an asynchronous operation.",
        },
      },
      {
        term: "Event loop",
        termAr: "حلقة الأحداث",
        definition: {
          ar: "آلية الخيط الواحد التي تنفذ الأحداث وتلتقط نتائج الانتظار تباعًا.",
          en: "The single-thread mechanism executing events and collecting wait results in turn.",
        },
      },
      {
        term: "async / await",
        termAr: "غير متزامن / انتظار",
        definition: {
          ar: "async تعلن دالة ترجع Future، وawait توقفها حتى يكتمل وعد.",
          en: "async declares a Future-returning function; await pauses it until a promise completes.",
        },
      },
      {
        term: "Isolate",
        termAr: "عازل تنفيذي",
        definition: {
          ar: "وحدة تنفيذ بذاكرة منفصلة للحساب الثقيل دون تجميد الواجهة.",
          en: "An execution unit with separate memory for heavy computation without freezing the UI.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Future<int> countLessons() async {\n  await Future.delayed(Duration(milliseconds: 100));\n  return 21;\n}\n\nvoid main() async {\n  var total = await countLessons();\n  print('دروس الكورس: $total');\n}",
    quiz: [
      {
        questionAr: "ماذا توقف await بالضبط؟",
        questionEn: "What exactly does await pause?",
        optionsAr: [
          "البرنامج كله",
          "الدالة الحالية وحدها، بينما حلقة الأحداث تعمل أشياء أخرى",
          "الشبكة",
          "المترجم",
        ],
        optionsEn: [
          "The whole program",
          "Only the current function, while the event loop does other work",
          "The network",
          "The compiler",
        ],
        answer: 1,
        explanationAr: "إيقاف دالة لا تجميد برنامج؛ هذا قلب نموذج Dart.",
        explanationEn:
          "Pausing a function, not freezing the program; this is the heart of Dart's model.",
      },
      {
        questionAr: "ثلاثة طلبات مستقلة كلٌّ ثانية، أسرع انتظار صحيح؟",
        questionEn:
          "Three independent one-second requests — fastest correct waiting?",
        optionsAr: [
          "await متسلسلة ثلاث ثوانٍ",
          "حذف اثنين",
          "بدؤها كلها ثم Future.wait فالزمن نحو ثانية",
          "timeout صفر",
        ],
        optionsEn: [
          "Sequential await, three seconds",
          "Delete two",
          "Start them all then Future.wait, about one second total",
          "Zero timeout",
        ],
        answer: 2,
        explanationAr: "المستقل ينتظر متوازيًا: الأبطأ لا المجموع.",
        explanationEn: "Independent work waits in parallel: slowest, not sum.",
      },
      {
        questionAr: "حساب ثقيل ثانيتان داخل دالة async، ماذا يحدث للواجهة؟",
        questionEn:
          "Two seconds of heavy computation inside an async function — what happens to the UI?",
        optionsAr: [
          "تبقى سلسة لأن async سحرية",
          "تتسارع",
          "تُغلق",
          "تجمد لأن async لا تنقل الحساب لخيط آخر؛ مكانه Isolate",
        ],
        optionsEn: [
          "It stays smooth because async is magic",
          "It speeds up",
          "It closes",
          "It freezes because async does not move computation to another thread; it belongs in an Isolate",
        ],
        answer: 3,
        explanationAr: "await للانتظار لا للحساب؛ الثقيل يحتاج عزلًا تنفيذيًا.",
        explanationEn:
          "await is for waiting, not computation; heavy work needs an Isolate.",
      },
      {
        questionAr: "كيف تُممسك أخطاء await؟",
        questionEn: "How are await errors caught?",
        optionsAr: [
          "بـtry/catch عادية حول await",
          "لا تُممسك أبدًا",
          "بـfinally فقط",
          "بإعادة تشغيل البرنامج",
        ],
        optionsEn: [
          "With ordinary try/catch around the await",
          "Never caught",
          "With finally only",
          "By restarting the program",
        ],
        answer: 0,
        explanationAr: "وعد يكتمل بخطأ يرمي عند await فيمسكه catch المحيط.",
        explanationEn:
          "A promise completing with error throws at await, caught by surrounding catch.",
      },
    ],
  },
];
