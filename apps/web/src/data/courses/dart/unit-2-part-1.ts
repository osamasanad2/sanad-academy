import type { CourseLesson } from "@/data/course-types";

export const dartUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "dart-classes-constructors",
    titleAr:
      "الأصناف والمنشئات: نمذجة البيانات والسلوك (Classes and Constructors)",
    titleEn: "Classes and constructors: modeling data and behavior",
    summaryAr:
      "تعريف الأصناف والحقول والطرق، والمنشئات بأنواعها: الافتراضي والمسمى والمصنعي والثابت، والخصائص المحسوبة، والخصوصية بالشرطة السفلية.",
    summaryEn:
      "Defining classes, fields, and methods; constructor kinds: default, named, factory, and const; computed properties; and privacy with underscores.",
    duration: "95 دقيقة",
    source: "https://dart.dev/language/classes",
    prerequisitesAr: ["الدوال والمجموعات وسلامة null من الوحدة الأولى."],
    prerequisitesEn: ["Functions, collections, and null safety from unit one."],
    objectivesAr: [
      "نمذجة كيان حقيقي بصنف: حقول بأنواع وطرق بسلوك واضح.",
      "كتابة منشئات مختصرة بـthis ومعاملات مسماة required وقيم افتراضية.",
      "استخدام المنشئات المسماة والمصنعية والثابتة في مواضعها الصحيحة.",
      "إضافة خصائص محسوبة بـget وset وتجاوز toString و== بوعي.",
      "حماية الحالة الداخلية بحقول خاصة _ وواجهة عامة مقصودة.",
    ],
    objectivesEn: [
      "Model a real entity as a class: typed fields and clear behavior methods.",
      "Write concise constructors with this, required named parameters, and defaults.",
      "Use named, factory, and const constructors in their right places.",
      "Add computed properties with get/set and override toString and == deliberately.",
      "Protect internal state with private _ fields and an intentional public interface.",
    ],
    explanationAr: [
      "الصنف (Class) قالب يجمع بيانات كيان وسلوكه: حقول (Fields) تصف حالته، وطرق (Methods) تصف أفعاله، ومنشئ (Constructor) يبني نسخة صالحة منه. في Dart كل شيء كائن من صنف ما، حتى الأرقام والنصوص والقوائم. التصميم الجيد يجعل الحالات غير الصالحة غير قابلة للتمثيل: منشئ يفرض required للحقول الأساسية ويرفض القيم الفاسدة بـassert أو استثناء، فلا يوجد كائن نصف مهيأ يطاردك بالأعطال.",
      "منشئات Dart مختصرة بامتياز: Student(this.name, {required this.score}) تهيئ الحقول مباشرة من المعاملات. المنشئ المسمى (Named Constructor) بديل بناء بمعنى واضح: Student.guest() أو Point.origin(). والمنشئ المصنعي (Factory) لا يبني بالضرورة نسخة جديدة؛ قد يُرجع نسخة مخزنة أو نسخة من صنف فرعي، وهو أساس أنماط مثل Singleton وتحليل JSON لاحقًا. والمنشئ الثابت const مع حقول final كلها يمنح قيمًا قانونية مشتركة وأداءً ممتازًا، وهو سر ودجتات Flutter الثابتة.",
      "الخصائص المحسوبة get/set تبدو حقولًا وتتصرف كدوال: double get average => total / count. والخصوصية في Dart على مستوى المكتبة: الاسم البادئ بـ_ خاص بملفه، فلا وصول خارجي لحالة داخلية إلا عبر واجهة تقصدها. وتجاوز toString يجعل طباعة كائناتك مقروءة، وتجاوز == مع hashCode يجعل مقارنتها بالقيمة لا بالمرجع — واجب متلازم لا ينفصل.",
    ],
    explanationEn: [
      "A class is a template bundling an entity's data and behavior: fields describing its state, methods describing its actions, and a constructor building a valid instance. In Dart everything is an object of some class, even numbers, strings, and lists. Good design makes invalid states unrepresentable: a constructor enforcing required for essential fields and rejecting bad values with assert or an exception, so no half-initialized object haunts you with crashes.",
      "Dart constructors are exceptionally concise: Student(this.name, {required this.score}) initializes fields directly from parameters. A named constructor is an alternative build with clear meaning: Student.guest() or Point.origin(). A factory constructor does not necessarily build a new instance; it may return a cached one or a subclass instance — the basis of patterns like Singleton and later JSON parsing. And a const constructor with all-final fields gives canonical shared values and excellent performance, the secret of Flutter's const widgets.",
      "Computed properties get/set look like fields and behave like functions: double get average => total / count. Privacy in Dart is library-level: a name starting with _ is private to its file, so internal state is reachable only through an interface you intend. Overriding toString makes printing your objects readable, and overriding == with hashCode makes comparison by value, not reference — an inseparable pair.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "صنف طالب بحقلين وطريقة، ونسختان منه. لاحظ اختصار المنشئ بـthis.",
          ],
          en: [
            "A student class with two fields and a method, and two instances. Note the concise this constructor.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class Student {\n  final String name;\n  final int score;\n  Student(this.name, this.score);\n  String get grade => score >= 60 ? 'ناجح' : 'مراجعة';\n}\n\nvoid main() {\n  var sara = Student('سارة', 92);\n  var omar = Student('عمر', 55);\n  print('${sara.name}: ${sara.score} (${sara.grade})');\n  print('${omar.name}: ${omar.score} (${omar.grade})');\n}",
          explanation: {
            ar: "(1) تعريف صنف Student. (2) حقل name نهائي final لا يتغير بعد البناء. (3) حقل score نهائي. (4) منشئ مختصر: this.name تعني أسند المعامل للحقل مباشرة. (5) خاصية محسوبة grade تُحسب من score عند كل قراءة. (6) إغلاق الصنف. (7) فارغ. (8) main. (9) بناء نسخة سارة. (10) بناء نسخة عمر. (11) طباعة حقول سارة وخاصيتها المحسوبة بنقطة الوصول. (12) مثلها لعمر. لا كلمة new في Dart الحديثة؛ البناء باسم الصنف مباشرة.",
            en: "(1) Define class Student. (2) Final name field, unchangeable after construction. (3) Final score field. (4) Concise constructor: this.name assigns the parameter straight to the field. (5) Computed grade property calculated from score on each read. (6) Close the class. (7) Blank. (8) main. (9) Build Sara's instance. (10) Build Omar's. (11) Print Sara's fields and computed property with dot access. (12) Same for Omar. No new keyword in modern Dart; construct with the class name directly.",
          },
          expectedOutput: "سارة: 92 (ناجح)\nعمر: 55 (مراجعة)",
        },
      },
      {
        title: {
          ar: "منشئات مسماة ومصنعية وثابتة (Named, factory, and const constructors)",
          en: "Named, factory, and const constructors",
        },
        paragraphs: {
          ar: [
            "ثلاثة منشئات لثلاثة معانٍ: مسمى لبديل بناء واضح، ومصنعي لتحكم كامل فيما يُرجع، وثابت لقيم قانونية مشتركة. لاحظ أن const تتطلب حقول final كلها.",
          ],
          en: [
            "Three constructors for three meanings: named for a clear alternative build, factory for full control over what returns, const for canonical shared values. Note const requires all-final fields.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class Point {\n  final int x;\n  final int y;\n  const Point(this.x, this.y);\n  const Point.origin() : x = 0, y = 0;\n  factory Point.fromList(List<int> values) {\n    return Point(values[0], values[1]);\n  }\n  @override\n  String toString() => 'Point($x, $y)';\n}\n\nvoid main() {\n  const a = Point(1, 2);\n  const b = Point(1, 2);\n  print(identical(a, b));\n  print(const Point.origin());\n  print(Point.fromList([3, 4]));\n}",
          explanation: {
            ar: "(1) صنف Point. (2) حقل x نهائي. (3) حقل y نهائي. (4) منشئ ثابت const مختصر. (5) منشئ مسمى ثابت origin يهيئ الحقلين بصفر بقائمة تهيئة بعد النقطتين. (6) منشئ مصنعي fromList يبني من قائمة. (7) إرجاع Point من عنصري القائمة. (8) إغلاق المصنعي. (9) @override تعلن تجاوز طريقة الأب. (10) toString مقروءة. (11) إغلاق الصنف. (12) فارغ. (13) main. (14) نقطة ثابتة a. (15) نقطة ثابتة b بالقيم نفسها. (16) identical true لأنهما الكائن القانوني نفسه. (17) طباعة الأصل. (18) طباعة المبنية من قائمة.",
            en: "(1) Class Point. (2) Final x field. (3) Final y field. (4) Concise const constructor. (5) Named const constructor origin initializing both fields to zero via an initializer list after the colon. (6) Factory constructor fromList building from a list. (7) Return a Point from the list's elements. (8) Close the factory. (9) @override declares overriding a parent method. (10) Readable toString. (11) Close the class. (12) Blank. (13) main. (14) Const point a. (15) Const point b with same values. (16) identical is true because they are the same canonical object. (17) Print the origin. (18) Print the list-built one.",
          },
          expectedOutput: "true\nPoint(0, 0)\nPoint(3, 4)",
        },
      },
      {
        title: {
          ar: "حالة خاصة وواجهة عامة (Private state, public interface)",
          en: "Private state, public interface",
        },
        paragraphs: {
          ar: [
            "عدّاد يحمي قيمته بحقل خاص _count ولا يسمح إلا بزيادة وقراءة مضبوطتين. هكذا تُبنى الكائنات الموثوقة: حالة لا تُفسد من الخارج.",
          ],
          en: [
            "A counter protecting its value with a private _count field, allowing only controlled increment and reading. This is how trustworthy objects are built: state that cannot be corrupted from outside.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class Counter {\n  int _count = 0;\n  int get count => _count;\n  void increment() {\n    _count++;\n  }\n  void reset() {\n    _count = 0;\n  }\n}\n\nvoid main() {\n  var counter = Counter();\n  counter.increment();\n  counter.increment();\n  print('العدد: ${counter.count}');\n  counter.reset();\n  print('بعد التصفير: ${counter.count}');\n}",
          explanation: {
            ar: "(1) صنف Counter. (2) حقل خاص _count يبدأ صفرًا؛ الشرطة السفلية تجعله خاصًا بملفه. (3) خاصية قراءة عامة count تُرجع القيمة دون كشف الحقل. (4) طريقة increment. (5) زيادة الحقل الخاص. (6) إغلاق الطريقة. (7) طريقة reset. (8) تصفير الحقل. (9) إغلاق. (10) إغلاق الصنف. (11) فارغ. (12) main. (13) بناء عدّاد. (14) زيادة أولى. (15) زيادة ثانية. (16) قراءة عبر الخاصية العامة. (17) تصفير. (18) قراءة صفر. لا يستطيع كود خارجي كتابة counter._count من ملف آخر.",
            en: "(1) Class Counter. (2) Private _count field starting at zero; the underscore makes it private to its file. (3) Public count getter returning the value without exposing the field. (4) increment method. (5) Increment the private field. (6) Close the method. (7) reset method. (8) Zero the field. (9) Close. (10) Close the class. (11) Blank. (12) main. (13) Build a counter. (14) First increment. (15) Second increment. (16) Read via the public getter. (17) Reset. (18) Read zero. External code in another file cannot write counter._count.",
          },
          expectedOutput: "العدد: 2\nبعد التصفير: 0",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي منشئ؟ (Decision table: which constructor?)",
          en: "Decision table: which constructor?",
        },
        headers: {
          ar: ["الموقف", "المنشئ", "مثال"],
          en: ["Situation", "Constructor", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "بناء عادي من قيم مباشرة",
              "افتراضي مختصر",
              "Student(this.name, this.score)",
            ],
            cellsEn: [
              "Ordinary build from direct values",
              "Concise default",
              "Student(this.name, this.score)",
            ],
          },
          {
            cellsAr: ["بديل بناء بمعنى واضح", "مسمى", "Point.origin()"],
            cellsEn: [
              "Alternative build with clear meaning",
              "Named",
              "Point.origin()",
            ],
          },
          {
            cellsAr: [
              "تحكم فيما يُرجع أو تحويل من شكل آخر",
              "مصنعي factory",
              "Point.fromList(values)",
            ],
            cellsEn: [
              "Control over what returns, or conversion",
              "Factory",
              "Point.fromList(values)",
            ],
          },
          {
            cellsAr: [
              "قيم ثابتة مشتركة وأداء",
              "const بحقول final",
              "const Point(1, 2)",
            ],
            cellsEn: [
              "Shared constant values and performance",
              "const with final fields",
              "const Point(1, 2)",
            ],
          },
          {
            cellsAr: [
              "حقول كثيرة أو اختيارية",
              "مسمى المعاملات required",
              "Student({required this.name})",
            ],
            cellsEn: [
              "Many or optional fields",
              "Named parameters with required",
              "Student({required this.name})",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حقول عامة قابلة للتعديل بلا ضوابط",
          en: "Public mutable fields with no controls",
        },
        body: {
          ar: "حقل عام غير final يستطيع أي كود إفساده بقيمة فاسدة. ابدأ بـfinal، وإن احتجت تعديلًا فعبر طرق تتحقق من الصلاحية.",
          en: "A public non-final field can be corrupted by any code with a bad value. Start with final, and if mutation is needed, go through validating methods.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاوز == دون hashCode",
          en: "Overriding == without hashCode",
        },
        body: {
          ar: "كائنان متساويان بـ== يجب أن يتساوى hashCode لهما وإلا انكسرت Set وMap بصمت. تجاوزهما معًا دائمًا أو لا تتجاوز أيًا.",
          en: "Objects equal by == must have equal hashCode or Set and Map break silently. Override both together or neither.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "منشئ طويل بلا this",
          en: "Long constructors without this",
        },
        body: {
          ar: "تكرار name = name في جسم المنشئ ضجيج قديم. صيغة this.name المختصرة أقرأ وأقل أخطاء، وقائمة التهيئة بعد : للحقول المحسوبة.",
          en: "Repeating name = name in a constructor body is old noise. The concise this.name form is more readable and less error-prone, with initializer lists after : for computed fields.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنف كتاب",
          en: "Exercise 1: a book class",
        },
        prompt: {
          ar: "نمذج كتابًا بعنوان ومؤلف وسنة نشر وصفحات، بمنشئ معاملات مسماة required، وخاصية محسوبة isClassic إن تجاوز عمره 50 سنة، وtoString مقروءة.",
          en: "Model a book with title, author, publication year, and pages, a required named-parameter constructor, a computed isClassic property if older than 50 years, and a readable toString.",
        },
        requirements: {
          ar: ["حقول final ومنشئ required", "خاصية محسوبة وtoString"],
          en: [
            "Final fields and required constructor",
            "Computed property and toString",
          ],
        },
        hint: {
          ar: "العمر = السنة الحالية - سنة النشر؛ استخدم DateTime.now().year.",
          en: "Age = current year − publication year; use DateTime.now().year.",
        },
        solution: {
          language: "dart",
          code: "class Book {\n  final String title;\n  final String author;\n  final int year;\n  final int pages;\n  const Book({required this.title, required this.author, required this.year, required this.pages});\n  bool get isClassic => DateTime.now().year - year > 50;\n  @override\n  String toString() => '$title - $author ($year) - $pages صفحة';\n}\n\nvoid main() {\n  const book = Book(title: 'الأيام', author: 'طه حسين', year: 1929, pages: 300);\n  print(book);\n  print('كلاسيكي؟ ${book.isClassic}');\n}",
          explanation: {
            ar: "الكتاب يُبنى بمعاملات مسماة واضحة، وisClassic تحسب من السنة، وtoString تجعل الطباعة مقروءة.",
            en: "The book builds with clear named parameters, isClassic computes from the year, and toString makes printing readable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حساب بنكي محمي",
          en: "Exercise 2: a protected bank account",
        },
        prompt: {
          ar: "ابنِ حسابًا برصيد خاص لا يُقرأ إلا بخاصية، وإيداع وسحب يرفضان المبالغ غير الموجبة والسحب فوق الرصيد برسائل واضحة.",
          en: "Build an account with a private balance readable only via a getter, and deposit/withdraw rejecting non-positive amounts and overdrafts with clear messages.",
        },
        requirements: {
          ar: ["حقل خاص _balance", "تحقق صلاحية في كل عملية"],
          en: ["Private _balance field", "Validation in every operation"],
        },
        hint: {
          ar: "أعد bool أو اطبع رسالة عند الرفض؛ المهم ألا يتغير الرصيد.",
          en: "Return bool or print a message on rejection; what matters is the balance does not change.",
        },
        solution: {
          language: "dart",
          code: "class Account {\n  double _balance = 0;\n  double get balance => _balance;\n  void deposit(double amount) {\n    if (amount <= 0) {\n      print('مبلغ إيداع غير صالح');\n      return;\n    }\n    _balance += amount;\n  }\n  void withdraw(double amount) {\n    if (amount <= 0 || amount > _balance) {\n      print('سحب مرفوض');\n      return;\n    }\n    _balance -= amount;\n  }\n}\n\nvoid main() {\n  var account = Account();\n  account.deposit(500);\n  account.withdraw(200);\n  account.withdraw(1000);\n  print('الرصيد: ${account.balance}');\n}",
          explanation: {
            ar: "الرصيد ينتهي 300 لأن السحب فوق الرصيد رُفض دون تغيير الحالة؛ الحماية بالحقل الخاص والتحقق معًا.",
            en: "The balance ends at 300 because the overdraft was rejected without changing state; protection by private field plus validation together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصنف بيانات وسلوك ومنشئ يفرض الصلاحية؛ اجعل الحالات الفاسدة غير قابلة للتمثيل.",
      "this المختصرة وrequired والافتراضيات تجعل المنشئات مقروءة كواجهات Flutter.",
      "المسمى لبديل واضح، والمصنعي للتحكم، وconst لقيم قانونية مشتركة.",
      "حقول خاصة _ وواجهة عامة مقصودة، و== مع hashCode معًا دائمًا.",
    ],
    takeawaysEn: [
      "A class is data, behavior, and a validity-enforcing constructor; make invalid states unrepresentable.",
      "Concise this, required, and defaults make constructors read like Flutter APIs.",
      "Named for clear alternatives, factory for control, const for canonical shared values.",
      "Private _ fields with an intentional public interface, and == always together with hashCode.",
    ],
    glossary: [
      {
        term: "Constructor",
        termAr: "منشئ",
        definition: {
          ar: "طريقة خاصة تبني نسخة صالحة من الصنف وتهيئ حقولها.",
          en: "A special method building a valid instance of the class and initializing its fields.",
        },
      },
      {
        term: "Factory constructor",
        termAr: "منشئ مصنعي",
        definition: {
          ar: "منشئ يتحكم فيما يُرجع: نسخة جديدة أو مخزنة أو من صنف فرعي.",
          en: "A constructor controlling what returns: a new, cached, or subclass instance.",
        },
      },
      {
        term: "Getter",
        termAr: "خاصية محسوبة للقراءة",
        definition: {
          ar: "خاصية تبدو حقلًا وتُحسب كدالة عند كل قراءة.",
          en: "A property looking like a field, computed like a function on each read.",
        },
      },
      {
        term: "Private field",
        termAr: "حقل خاص",
        definition: {
          ar: "حقل بادئ بـ_ لا يُوصل إليه من خارج ملفه.",
          en: "A field starting with _ unreachable from outside its file.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Lesson {\n  final String title;\n  final bool done;\n  const Lesson(this.title, {this.done = false});\n  String get mark => done ? '✓' : '○';\n}\n\nvoid main() {\n  const lessons = [Lesson('Dart', done: true), Lesson('Classes')];\n  for (var lesson in lessons) {\n    print('${lesson.mark} ${lesson.title}');\n  }\n}",
    quiz: [
      {
        questionAr: "ماذا تعني this.name في منشئ؟",
        questionEn: "What does this.name mean in a constructor?",
        optionsAr: [
          "أنشئ متغيرًا جديدًا اسمه name",
          "احذف حقل name",
          "اجعل name خاصًا",
          "أسند المعامل مباشرة إلى حقل name",
        ],
        optionsEn: [
          "Create a new variable named name",
          "Delete the name field",
          "Make name private",
          "Assign the parameter directly to the name field",
        ],
        answer: 3,
        explanationAr:
          "صيغة this المختصرة تهيئ الحقل من المعامل بلا جسم تكراري.",
        explanationEn:
          "The concise this form initializes the field from the parameter with no repetitive body.",
      },
      {
        questionAr: "متى تختار منشئًا مصنعيًا factory؟",
        questionEn: "When do you choose a factory constructor?",
        optionsAr: [
          "حين تريد التحكم فيما يُرجع أو التحويل من شكل آخر كقائمة أو JSON",
          "في كل صنف دائمًا",
          "حين لا توجد حقول",
          "بدلًا عن main",
        ],
        optionsEn: [
          "When you want control over what returns or conversion from another shape like a list or JSON",
          "In every class always",
          "When there are no fields",
          "Instead of main",
        ],
        answer: 0,
        explanationAr:
          "المصنعي قد يُرجع مخزنًا أو فرعيًا أو محولًا، لا نسخة جديدة حتمًا.",
        explanationEn:
          "A factory may return a cached, subclass, or converted instance, not necessarily a new one.",
      },
      {
        questionAr:
          "لماذا identical(const Point(1,2), const Point(1,2)) تساوي true؟",
        questionEn:
          "Why is identical(const Point(1,2), const Point(1,2)) true?",
        optionsAr: [
          "لأن == تقارن المحتوى",
          "لأن قيم const قانونية مشتركة: الكائن نفسه في الذاكرة",
          "صدفة",
          "لأن Point بلا حقول",
        ],
        optionsEn: [
          "Because == compares content",
          "Because const values are canonicalized: the same object in memory",
          "Coincidence",
          "Because Point has no fields",
        ],
        answer: 1,
        explanationAr: "التقنين يجعل كل const متطابقة القيم نسخة واحدة مشتركة.",
        explanationEn:
          "Canonicalization makes all equal-valued const instances one shared object.",
      },
      {
        questionAr: "ما واجب تجاوز == المرافق دائمًا؟",
        questionEn: "What always accompanies overriding ==?",
        optionsAr: [
          "تجاوز main",
          "حذف toString",
          "تجاوز hashCode باتساق معه",
          "جعل الحقول عامة",
        ],
        optionsEn: [
          "Overriding main",
          "Deleting toString",
          "Overriding hashCode consistently with it",
          "Making fields public",
        ],
        answer: 2,
        explanationAr:
          "تساوي == يستلزم تساوي hashCode وإلا انكسرت المجموعات المفتاحية.",
        explanationEn:
          "== equality requires hashCode equality or keyed collections break.",
      },
    ],
  },
  {
    slug: "dart-inheritance-abstract-interfaces",
    titleAr:
      "الوراثة والتجريد والواجهات وتعدد الأشكال (Inheritance, Abstraction and Interfaces)",
    titleEn: "Inheritance, abstraction, interfaces, and polymorphism",
    summaryAr:
      "extends وsuper وتجاوز الطرق، والأصناف المجردة abstract، والواجهات الضمنية implements، وتعدد الأشكال الذي يجعل شيفرتك قابلة للتوسع.",
    summaryEn:
      "extends, super, and method overriding; abstract classes; implicit interfaces with implements; and polymorphism that makes your code extensible.",
    duration: "95 دقيقة",
    source: "https://dart.dev/language/extend",
    prerequisitesAr: ["الأصناف والمنشئات من الدرس السابق."],
    prerequisitesEn: ["Classes and constructors from the previous lesson."],
    objectivesAr: [
      "وراثة صنف بـextends واستدعاء منشئ الأب بـsuper وتجاوز طرقه بـ@override.",
      "تعريف صنف مجرد abstract يفرض عقدًا على أبنائه دون أن يُبنى مباشرة.",
      "استخدام implements لواجهة ضمنية والتمييز بينها وبين الوراثة.",
      "استغلال تعدد الأشكال: شيفرة واحدة تتعامل مع أنواع فرعية متعددة.",
      "اختيار التركيب على الوراثة حين لا توجد علاقة «هو نوع من» حقيقية.",
    ],
    objectivesEn: [
      "Inherit a class with extends, call the parent constructor with super, and override methods with @override.",
      "Define an abstract class imposing a contract on children without being built directly.",
      "Use implements for an implicit interface and distinguish it from inheritance.",
      "Exploit polymorphism: one code path handling multiple subtypes.",
      "Choose composition over inheritance when no true 'is-a' relationship exists.",
    ],
    explanationAr: [
      "الوراثة علاقة «هو نوع من»: كلب هو حيوان، وزر أساسي هو ودجت. بـextends يرث الابن حقول الأب وطرقه، ويستدعي منشئه بـsuper، ويتجاوز طرقه بـ@override ليخصص السلوك. كل صنف في Dart يرث Object ضمنيًا، منه toString و== وhashCode. الوراثة قوية وخطيرة معًا: تربط الابن بتفاصيل الأب، فلا تستخدمها لمجرد إعادة استعمال شيفرة؛ إن لم تكن العلاقة «هو» حقيقية فالتركيب (امتلاك كائن داخل كائن) أنظف.",
      "الصنف المجرد abstract عقد بلا بناء مباشر: يعرّف طرقًا مجردة بلا جسم يجب على كل ابن تنفيذها، وقد يقدم طرقًا جاهزة مشتركة. شكل هندسي مجرد له area مجردة ووصف جاهز؛ دائرة ومستطيل ينفذان area كلٌّ بطريقته. المترجم يفرض العقد: ابن ينسى طريقة مجردة خطأ ترجمة لا مفاجأة.",
      "في Dart كل صنف واجهة ضمنية أيضًا: implements تعني «ألتزم بواجهة هذا الصنف دون وراثة شيفرته» فتنفذ كل طرقه بنفسك. الفرق الجوهري: extends ترث الشيفرة والعقد معًا لابن واحد، وimplements تلتزم بالعقد فقط ويمكن أن تكون لواجهات متعددة. وتعدد الأشكال (Polymorphism) ثمرة الاثنين: قائمة من النوع الأب تضم أبناء متنوعين، واستدعاء واحد ينفذ سلوك كل ابن — هكذا تبني Flutter شجرة ودجتات متنوعة بمعاملة موحدة.",
    ],
    explanationEn: [
      "Inheritance is an 'is-a' relationship: a dog is an animal, a primary button is a widget. With extends the child inherits the parent's fields and methods, calls its constructor with super, and overrides methods with @override to specialize behavior. Every Dart class implicitly extends Object, source of toString, ==, and hashCode. Inheritance is powerful and dangerous together: it couples the child to the parent's details, so never use it merely to reuse code; if the relationship is not truly 'is-a', composition (owning an object inside an object) is cleaner.",
      "An abstract class is a contract with no direct construction: it defines abstract methods with no body that every child must implement, and may provide shared ready methods. An abstract shape has abstract area and a ready description; circle and rectangle implement area each their own way. The compiler enforces the contract: a child forgetting an abstract method is a compile error, not a surprise.",
      "In Dart every class is also an implicit interface: implements means 'I commit to this class's interface without inheriting its code', implementing all its methods yourself. The essential difference: extends inherits code and contract together from one parent, while implements commits to the contract only and can cover multiple interfaces. Polymorphism is the fruit of both: a list of the parent type holding varied children, one call executing each child's behavior — how Flutter builds a varied widget tree with uniform treatment.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حيوان عام وكلب يرثه ويخصص صوته. لاحظ super في المنشئ و@override على الطريقة.",
          ],
          en: [
            "A general animal and a dog inheriting it and specializing its sound. Note super in the constructor and @override on the method.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class Animal {\n  final String name;\n  Animal(this.name);\n  String sound() => '...';\n}\n\nclass Dog extends Animal {\n  Dog(super.name);\n  @override\n  String sound() => 'نباح';\n}\n\nvoid main() {\n  var dog = Dog('ريكس');\n  print('${dog.name} يصدر: ${dog.sound()}');\n}",
          explanation: {
            ar: "(1) صنف Animal الأب. (2) حقل name. (3) منشئه المختصر. (4) طريقة sound عامة. (5) إغلاق الأب. (6) فارغ. (7) Dog يرث Animal بـextends. (8) منشئ Dog يمرر name لمنشئ الأب بـsuper.name. (9) @override تعلن تجاوز طريقة الأب. (10) sound مخصصة للكلب. (11) إغلاق الابن. (12) فارغ. (13) main. (14) بناء كلب. (15) طباعة اسمه الموروث وصوته المخصص.",
            en: "(1) Parent class Animal. (2) name field. (3) Its concise constructor. (4) General sound method. (5) Close the parent. (6) Blank. (7) Dog extends Animal. (8) Dog's constructor passes name to the parent constructor via super.name. (9) @override declares overriding the parent method. (10) Dog-specialized sound. (11) Close the child. (12) Blank. (13) main. (14) Build a dog. (15) Print its inherited name and specialized sound.",
          },
          expectedOutput: "ريكس يصدر: نباح",
        },
      },
      {
        title: {
          ar: "صنف مجرد وتعدد أشكال (Abstract class and polymorphism)",
          en: "Abstract class and polymorphism",
        },
        paragraphs: {
          ar: [
            "شكل مجرد يفرض area على أبنائه، وقائمة أشكال متنوعة تُعامل بمعاملة واحدة. هذا قلب تصميم الواجهات القابلة للتوسع.",
          ],
          en: [
            "An abstract shape imposing area on its children, and a varied shape list treated uniformly. This is the heart of extensible interface design.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "abstract class Shape {\n  double get area;\n  String describe() => 'مساحة: ${area.toStringAsFixed(1)}';\n}\n\nclass Circle extends Shape {\n  final double radius;\n  Circle(this.radius);\n  @override\n  double get area => 3.14159 * radius * radius;\n}\n\nclass Square extends Shape {\n  final double side;\n  Square(this.side);\n  @override\n  double get area => side * side;\n}\n\nvoid main() {\n  var shapes = <Shape>[Circle(2), Square(3)];\n  for (var shape in shapes) {\n    print(shape.describe());\n  }\n}",
          explanation: {
            ar: "(1) صنف مجرد Shape لا يُبنى مباشرة. (2) خاصية area مجردة بلا جسم: عقد على الأبناء. (3) طريقة describe جاهزة مشتركة تستخدم area. (4) إغلاق المجرد. (5) فارغ. (6) Circle ترث Shape. (7) حقل radius. (8) منشئها. (9) @override. (10) تنفيذ area بصيغة الدائرة. (11) إغلاق. (12) فارغ. (13) Square ترث Shape. (14) حقل side. (15) منشئها. (16) @override. (17) تنفيذ area بصيغة المربع. (18) إغلاق. (19) فارغ. (20) main. (21) قائمة من نوع Shape تضم ابنَين متنوعين: تعدد أشكال. (22) مرور عليها. (23) describe واحدة تنفذ area كل ابن بطريقته. (24) إغلاق الحلقة. (25) إغلاق main.",
            en: "(1) Abstract class Shape, not built directly. (2) Abstract area property with no body: a contract on children. (3) Ready shared describe method using area. (4) Close the abstract. (5) Blank. (6) Circle extends Shape. (7) radius field. (8) Its constructor. (9) @override. (10) Implement area with the circle formula. (11) Close. (12) Blank. (13) Square extends Shape. (14) side field. (15) Its constructor. (16) @override. (17) Implement area with the square formula. (18) Close. (19) Blank. (20) main. (21) A Shape-typed list holding two varied children: polymorphism. (22) Iterate it. (23) One describe executing each child's area its own way. (24) Close the loop. (25) Close main.",
          },
          expectedOutput: "مساحة: 12.6\nمساحة: 9.0",
        },
      },
      {
        title: {
          ar: "implements: عقد بلا وراثة شيفرة (implements: contract without code inheritance)",
          en: "implements: contract without code inheritance",
        },
        paragraphs: {
          ar: [
            "واجهة قابل للطباعة تلتزم بها فاتورة وتقرير بتنفيذين مختلفين، ودالة واحدة تطبع أي ملتزم. هكذا تُبنى قابلية التوسع دون وراثة.",
          ],
          en: [
            "A printable interface committed to by an invoice and a report with different implementations, and one function printing any committer. This is extensibility without inheritance.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "abstract class Printable {\n  String render();\n}\n\nclass Invoice implements Printable {\n  final double total;\n  Invoice(this.total);\n  @override\n  String render() => 'فاتورة بمبلغ $total';\n}\n\nclass Report implements Printable {\n  final String title;\n  Report(this.title);\n  @override\n  String render() => 'تقرير: $title';\n}\n\nvoid printIt(Printable item) {\n  print(item.render());\n}\n\nvoid main() {\n  printIt(Invoice(250));\n  printIt(Report('مبيعات الشهر'));\n}",
          explanation: {
            ar: "(1) واجهة مجردة Printable. (2) طريقة render مجردة: العقد كله. (3) إغلاق. (4) فارغ. (5) Invoice تلتزم بالواجهة بـimplements دون وراثة شيفرة. (6) حقل total. (7) منشئها. (8) @override. (9) تنفيذ render للفاتورة. (10) إغلاق. (11) فارغ. (12) Report تلتزم بالواجهة نفسها. (13) حقل title. (14) منشئها. (15) @override. (16) تنفيذ render للتقرير. (17) إغلاق. (18) فارغ. (19) دالة printIt تأخذ أي Printable. (20) تطبع render أيًا كان نوعه الحقيقي. (21) إغلاق. (22) فارغ. (23) main. (24) طباعة فاتورة. (25) طباعة تقرير بالدالة نفسها.",
            en: "(1) Abstract interface Printable. (2) Abstract render method: the whole contract. (3) Close. (4) Blank. (5) Invoice commits via implements without inheriting code. (6) total field. (7) Its constructor. (8) @override. (9) Invoice's render implementation. (10) Close. (11) Blank. (12) Report commits to the same interface. (13) title field. (14) Its constructor. (15) @override. (16) Report's render implementation. (17) Close. (18) Blank. (19) printIt takes any Printable. (20) Prints render whatever the real type. (21) Close. (22) Blank. (23) main. (24) Print an invoice. (25) Print a report with the same function.",
          },
          expectedOutput: "فاتورة بمبلغ 250.0\nتقرير: مبيعات الشهر",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: extends أم implements أم تركيب؟ (Decision table: extends, implements, or composition?)",
          en: "Decision table: extends, implements, or composition?",
        },
        headers: {
          ar: ["العلاقة", "اختر", "لماذا"],
          en: ["Relationship", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "«هو نوع من» حقيقي مع شيفرة مشتركة",
              "extends",
              "ترث العقد والشيفرة معًا",
            ],
            cellsEn: [
              "True 'is-a' with shared code",
              "extends",
              "Inherits contract and code together",
            ],
          },
          {
            cellsAr: [
              "التزام بعقد فقط، أو عقود متعددة",
              "implements",
              "تنفيذك الخاص لكل طريقة",
            ],
            cellsEn: [
              "Contract commitment only, or multiple contracts",
              "implements",
              "Your own implementation of every method",
            ],
          },
          {
            cellsAr: [
              "«يمتلك» أو «يستخدم» لا «هو»",
              "تركيب",
              "مرونة بلا ربط بتفاصيل أب",
            ],
            cellsEn: [
              "'Has-a' or 'uses-a', not 'is-a'",
              "Composition",
              "Flexibility without coupling to a parent",
            ],
          },
          {
            cellsAr: [
              "عقد مع شيفرة مشتركة جزئية",
              "abstract + extends",
              "طرق مجردة وجاهزة معًا",
            ],
            cellsEn: [
              "Contract with partial shared code",
              "abstract + extends",
              "Abstract and ready methods together",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وراثة لمجرد إعادة استعمال شيفرة",
          en: "Inheriting merely to reuse code",
        },
        body: {
          ar: "وراثة صنف لا علاقة «هو» به تربطك بتفاصيله وتكسر تصميمك عند تغيره. التركيب يمنحك إعادة الاستعمال دون الربط.",
          en: "Inheriting a class with no 'is-a' relation couples you to its details and breaks your design when it changes. Composition gives reuse without coupling.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان @override أو super",
          en: "Forgetting @override or super",
        },
        body: {
          ar: "بلا @override قد تخطئ اسم الطريقة فتنشئ جديدة صامتًا بدل التجاوز. وبلا super صحيحة يبقى الأب غير مهيأ. المحلل ينبهك إن أصغيت.",
          en: "Without @override you may mistype a method name and silently create a new one instead of overriding. Without correct super the parent stays uninitialized. The analyzer warns if you listen.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "صنف مجرد بلا طرق مجردة",
          en: "Abstract class with no abstract methods",
        },
        body: {
          ar: "إن لم توجد طريقة مجردة ولا منع بناء مقصود، فالصنف العادي أصدق. التجريد عقد، لا زخرفة.",
          en: "With no abstract method and no intended construction ban, a plain class is more honest. Abstraction is a contract, not decoration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وسائل نقل متعددة الأشكال",
          en: "Exercise 1: polymorphic transport",
        },
        prompt: {
          ar: "عرّف صنفًا مجردًا Vehicle بطريقة move مجردة ووصف جاهز، ونفّذه بسيارة ودراجة، ومر على قائمة مختلطة تطبع حركة كل منها.",
          en: "Define an abstract Vehicle with abstract move and a ready description, implement it with car and bicycle, and iterate a mixed list printing each one's movement.",
        },
        requirements: {
          ar: ["صنف مجرد وطريقة مجردة", "قائمة من نوع الأب تضم ابنين"],
          en: [
            "Abstract class and abstract method",
            "Parent-typed list holding two children",
          ],
        },
        hint: {
          ar: "الوصف الجاهز في الأب يستخدم move المجردة.",
          en: "The parent's ready description uses the abstract move.",
        },
        solution: {
          language: "dart",
          code: "abstract class Vehicle {\n  String move();\n  String describe() => 'وسيلة نقل: ${move()}';\n}\n\nclass Car extends Vehicle {\n  @override\n  String move() => 'تسير بمحرك';\n}\n\nclass Bicycle extends Vehicle {\n  @override\n  String move() => 'تتحرك بالدواسات';\n}\n\nvoid main() {\n  var vehicles = <Vehicle>[Car(), Bicycle()];\n  for (var v in vehicles) {\n    print(v.describe());\n  }\n}",
          explanation: {
            ar: "describe واحدة في الأب تنفذ move كل ابن بطريقته: تعدد أشكال كامل في قائمة واحدة.",
            en: "One describe in the parent executes each child's move its own way: full polymorphism in one list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: واجهة دفع",
          en: "Exercise 2: a payment interface",
        },
        prompt: {
          ar: "عرّف واجهة PaymentMethod بطريقة pay، ونفّذها بنقد وبطاقة بـimplements، ودالة checkout تقبل أي طريقة دفع.",
          en: "Define a PaymentMethod interface with pay, implement it with cash and card via implements, and a checkout function accepting any payment method.",
        },
        requirements: {
          ar: ["implements لا extends", "دالة تقبل نوع الواجهة"],
          en: [
            "implements, not extends",
            "A function accepting the interface type",
          ],
        },
        hint: {
          ar: "الواجهة صنف مجرد بطريقة مجردة واحدة.",
          en: "The interface is an abstract class with one abstract method.",
        },
        solution: {
          language: "dart",
          code: "abstract class PaymentMethod {\n  String pay(double amount);\n}\n\nclass Cash implements PaymentMethod {\n  @override\n  String pay(double amount) => 'دفع نقدي $amount';\n}\n\nclass Card implements PaymentMethod {\n  @override\n  String pay(double amount) => 'دفع بالبطاقة $amount';\n}\n\nvoid checkout(PaymentMethod method, double amount) {\n  print(method.pay(amount));\n}\n\nvoid main() {\n  checkout(Cash(), 100);\n  checkout(Card(), 250);\n}",
          explanation: {
            ar: "checkout لا تعرف نوع الدفع الحقيقي ولا يهمها؛ العقد وحده يكفي، وإضافة طريقة ثالثة لا تمسها.",
            en: "checkout does not know or care about the real payment type; the contract alone suffices, and adding a third method does not touch it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوراثة علاقة «هو نوع من»؛ غير ذلك فالتركيب أنظف.",
      "المجرد عقد يفرضه المترجم: طرق مجردة يجب تنفيذها وجاهزة مشتركة.",
      "implements التزام بعقد دون شيفرة، ويمكن أن تتعدد؛ extends واحدة وترث الشيفرة.",
      "تعدد الأشكال: معاملة موحدة لأنواع فرعية متنوعة، قلب تصميم Flutter نفسه.",
    ],
    takeawaysEn: [
      "Inheritance is an 'is-a' relationship; otherwise composition is cleaner.",
      "Abstract is a compiler-enforced contract: abstract methods to implement, ready ones shared.",
      "implements commits to a contract without code and can be multiple; extends is one and inherits code.",
      "Polymorphism: uniform treatment of varied subtypes — the heart of Flutter's own design.",
    ],
    glossary: [
      {
        term: "Abstract class",
        termAr: "صنف مجرد",
        definition: {
          ar: "صنف لا يُبنى مباشرة، يعرّف عقدًا بطرق مجردة وجاهزة لأبنائه.",
          en: "A class not built directly, defining a contract with abstract and ready methods for children.",
        },
      },
      {
        term: "Interface (implicit)",
        termAr: "واجهة ضمنية",
        definition: {
          ar: "كل صنف في Dart واجهة يمكن الالتزام بها بـimplements دون وراثة شيفرته.",
          en: "Every Dart class is an interface committable via implements without inheriting its code.",
        },
      },
      {
        term: "Polymorphism",
        termAr: "تعدد الأشكال",
        definition: {
          ar: "معاملة أنواع فرعية متنوعة عبر نوع أب واحد بسلوك كل منها الخاص.",
          en: "Treating varied subtypes through one parent type with each one's own behavior.",
        },
      },
      {
        term: "Composition",
        termAr: "تركيب",
        definition: {
          ar: "امتلاك كائن داخل كائن لإعادة الاستعمال دون وراثة.",
          en: "Owning an object inside an object for reuse without inheritance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "abstract class Lesson {\n  String get title;\n  String label() => 'درس: $title';\n}\n\nclass VideoLesson extends Lesson {\n  @override\n  String get title => 'فيديو Dart';\n}\n\nvoid main() {\n  print(VideoLesson().label());\n}",
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين extends وimplements؟",
        questionEn:
          "What is the essential difference between extends and implements?",
        optionsAr: [
          "extends ترث الشيفرة والعقد من أب واحد، وimplements تلتزم بالعقد فقط ويمكن أن تتعدد",
          "لا فرق، اسمان لشيء واحد",
          "implements ترث الشيفرة وextends العقد فقط",
          "extends للواجهات فقط",
        ],
        optionsEn: [
          "extends inherits code and contract from one parent; implements commits to the contract only and can be multiple",
          "No difference, two names for one thing",
          "implements inherits code and extends only the contract",
          "extends is for interfaces only",
        ],
        answer: 0,
        explanationAr: "الوراثة شيفرة وعقد، والتنفيذ عقد بلا شيفرة.",
        explanationEn:
          "Inheritance is code plus contract; implementation is contract without code.",
      },
      {
        questionAr: "لماذا لا يُبنى الصنف المجرد مباشرة؟",
        questionEn: "Why is an abstract class not built directly?",
        optionsAr: [
          "لأنه بلا اسم",
          "لأن طرقه المجردة بلا تنفيذ؛ هو عقد لأبنائه لا كائن كامل",
          "لأنه خاص دائمًا",
          "لأنه يحتاج main",
        ],
        optionsEn: [
          "Because it has no name",
          "Because its abstract methods have no implementation; it is a contract for children, not a complete object",
          "Because it is always private",
          "Because it needs main",
        ],
        answer: 1,
        explanationAr: "المجرد قالب عقد؛ الأبناء يكملون التنفيذ فيُبنون.",
        explanationEn:
          "Abstract is a contract template; children complete the implementation and get built.",
      },
      {
        questionAr:
          "قائمة Shape تضم Circle وSquare واستدعاء area يعطي نتيجتين مختلفتين، هذا؟",
        questionEn:
          "A Shape list holding Circle and Square where area gives two different results — this is?",
        optionsAr: ["إغلاق", "انتشار", "تعدد أشكال", "تهيئة كسولة"],
        optionsEn: ["Closure", "Spread", "Polymorphism", "Lazy initialization"],
        answer: 2,
        explanationAr: "معاملة موحدة عبر الأب وسلوك خاص بكل ابن.",
        explanationEn:
          "Uniform treatment through the parent, behavior specific to each child.",
      },
      {
        questionAr: "سيارة «تمتلك» محركًا لا «هي» محرك، العلاقة الصحيحة؟",
        questionEn:
          "A car 'has' an engine, it is not an engine — the right relationship?",
        optionsAr: [
          "وراثة: السيارة ترث المحرك",
          "implements للمحرك",
          "حذف المحرك",
          "تركيب: حقل محرك داخل السيارة",
        ],
        optionsEn: [
          "Inheritance: the car extends the engine",
          "implements the engine",
          "Delete the engine",
          "Composition: an engine field inside the car",
        ],
        answer: 3,
        explanationAr: "«يمتلك» تركيب، و«هو نوع من» فقط وراثة.",
        explanationEn: "'Has-a' is composition; only 'is-a' is inheritance.",
      },
    ],
  },
  {
    slug: "dart-mixins-extensions",
    titleAr:
      "الخلائط والامتدادات: إعادة استعمال بلا وراثة (Mixins and Extensions)",
    titleEn: "Mixins and extensions: reuse without inheritance",
    summaryAr:
      "mixin لإضافة سلوك مشترك لأصناف لا يجمعها أب، وقيود on، وextension لإضافة طرق لأنواع لم تكتبها، ومتى تختار أيًا منهما.",
    summaryEn:
      "mixin for adding shared behavior to classes with no common parent, on constraints, extension for adding methods to types you did not write, and when to choose each.",
    duration: "90 دقيقة",
    source: "https://dart.dev/language/mixins",
    prerequisitesAr: ["الوراثة والتجريد والواجهات من الدرس السابق."],
    prerequisitesEn: [
      "Inheritance, abstraction, and interfaces from the previous lesson.",
    ],
    objectivesAr: [
      "تعريف mixin بسلوك مشترك وتطبيقه بـwith على أصناف متنوعة.",
      "تقييد mixin بـon لنوع أساسي يضمن طرقًا يحتاجها.",
      "كتابة extension تضيف طرقًا وخصائص لأنواع جاهزة كـString وint.",
      "التمييز بين mixin وextension ووراثة وتركيب في قرار تصميم واحد.",
      "تجنب تضارب أسماء الطرق وفهم ترتيب تطبيق الخلائط.",
    ],
    objectivesEn: [
      "Define a mixin with shared behavior and apply it with with to varied classes.",
      "Constrain a mixin with on to a base type guaranteeing methods it needs.",
      "Write an extension adding methods and properties to ready types like String and int.",
      "Distinguish mixin, extension, inheritance, and composition in one design decision.",
      "Avoid method-name collisions and understand mixin application order.",
    ],
    explanationAr: [
      "الوراثة أب واحد فقط، لكن سلوكًا مشتركًا قد يحتاجه أصناف لا يجمعها أب: التسجيل، والطيران، والسباحة، والتحقق من صحة. الـmixin حزمة سلوك تُخلط في صنف بـwith دون علاقة «هو»: class Duck extends Animal with Flyer, Swimmer. الخلائط قد تحمل حقولًا وطرقًا، وتُطبق بترتيب من اليسار لليمين بحيث يغلب الأخير عند تضارب الأسماء. في Flutter تقابلها في SingleTickerProviderStateMixin للرسوم المتحركة وغيرها.",
      "قيد on يربط الخليط بنوع أساسي: mixin Musical on Musician لا يُطبق إلا على صنف يرث Musician أو ينفذه، فيستطيع الخليط استدعاء طرق الأساس بثقة المترجم. بلا قيد، الخليط حر لكنه أعمى عن سياقه. اختر القيد حين يحتاج سلوكك عقدًا من مضيفه.",
      "الامتداد extension يضيف طرقًا وخصائص لنوع لم تكتبه ولا تستطيع تعديله: extension on String تضيف isEmail أو capitalize، وextension on int تضيف isEven أو seconds لبناء Duration. الامتدادات ساكنة وقت الترجمة: لا حقول حالة جديدة، ولا تجاوز لطرق موجودة، ولا تعدد أشكال — هي سكر نحوي منظم لاستدعاءات كانت ستكون دوالًا مساعدة متناثرة. إن احتجت حالة أو تجاوزًا فأنت تحتاج صنفًا أو خليطًا لا امتدادًا.",
    ],
    explanationEn: [
      "Inheritance allows one parent only, but shared behavior may be needed by classes with no common parent: logging, flying, swimming, validation. A mixin is a behavior bundle mixed into a class with with, no 'is-a' relation: class Duck extends Animal with Flyer, Swimmer. Mixins may carry fields and methods, applied left to right with the last winning name collisions. In Flutter you meet them in SingleTickerProviderStateMixin for animations and elsewhere.",
      "The on constraint binds a mixin to a base type: mixin Musical on Musician applies only to a class extending or implementing Musician, so the mixin can call base methods with compiler confidence. Without a constraint the mixin is free but blind to its context. Choose the constraint when your behavior needs a contract from its host.",
      "An extension adds methods and properties to a type you did not write and cannot modify: extension on String adding isEmail or capitalize, extension on int adding isEven or seconds building a Duration. Extensions are static at compile time: no new state fields, no overriding existing methods, no polymorphism — organized syntactic sugar for calls that would otherwise be scattered helper functions. If you need state or overriding, you need a class or mixin, not an extension.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "خليط تسجيل يُضاف لصنفين لا يجمعهما أب. لاحظ with بعد اسم الصنف.",
          ],
          en: [
            "A logging mixin added to two classes with no common parent. Note with after the class name.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "mixin Logger {\n  void log(String message) {\n    print('[سجل] $message');\n  }\n}\n\nclass OrderService with Logger {\n  void place() {\n    log('تم إنشاء طلب');\n  }\n}\n\nclass UserService with Logger {\n  void register() {\n    log('تم تسجيل مستخدم');\n  }\n}\n\nvoid main() {\n  OrderService().place();\n  UserService().register();\n}",
          explanation: {
            ar: "(1) تعريف خليط Logger. (2) طريقة log مشتركة. (3) طباعة بتنسيق موحد. (4) إغلاق الطريقة. (5) إغلاق الخليط. (6) فارغ. (7) OrderService تخلط Logger بـwith دون وراثة. (8) طريقة place. (9) استدعاء log الموروثة من الخليط. (10) إغلاق. (11) إغلاق الصنف. (12) فارغ. (13) UserService تخلط الخليط نفسه. (14) طريقة register. (15) استدعاء log نفسها. (16) إغلاق. (17) إغلاق الصنف. (18) فارغ. (19) main. (20) تنفيذ طلب. (21) تنفيذ تسجيل. سلوك واحد، مضيفان مختلفان، صفر وراثة.",
            en: "(1) Define mixin Logger. (2) Shared log method. (3) Print with unified format. (4) Close the method. (5) Close the mixin. (6) Blank. (7) OrderService mixes Logger with with, no inheritance. (8) place method. (9) Call log from the mixin. (10) Close. (11) Close the class. (12) Blank. (13) UserService mixes the same mixin. (14) register method. (15) Call the same log. (16) Close. (17) Close the class. (18) Blank. (19) main. (20) Place an order. (21) Register a user. One behavior, two hosts, zero inheritance.",
          },
          expectedOutput: "[سجل] تم إنشاء طلب\n[سجل] تم تسجيل مستخدم",
        },
      },
      {
        title: {
          ar: "امتدادات على أنواع جاهزة (Extensions on ready types)",
          en: "Extensions on ready types",
        },
        paragraphs: {
          ar: [
            "إضافة isEmail وcapitalize إلى String وisEven إلى int دون لمس شيفرتها الأصلية. الامتداد يُستورد فيعمل كأنه جزء من النوع.",
          ],
          en: [
            "Adding isEmail and capitalize to String and isEven to int without touching their original code. An imported extension works as if part of the type.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "extension StringChecks on String {\n  bool get isEmail => contains('@') && contains('.');\n  String get capitalized =>\n      isEmpty ? this : '${this[0].toUpperCase()}${substring(1)}';\n}\n\nextension IntChecks on int {\n  bool get isEvenNumber => this % 2 == 0;\n}\n\nvoid main() {\n  print('sara@example.com'.isEmail);\n  print('hello'.isEmail);\n  print('dart'.capitalized);\n  print(42.isEvenNumber);\n}",
          explanation: {
            ar: "(1) امتداد StringChecks على String. (2) خاصية isEmail تتحقق من @ ونقطة؛ this ضمنيًا هي النص نفسه. (3) خاصية capitalized تبدأ. (4) إن فرغ النص أعده، وإلا كبّر أول حرف وألصق الباقي. (5) إغلاق الامتداد. (6) فارغ. (7) امتداد IntChecks على int. (8) isEvenNumber بباقي القسمة على 2؛ this هو العدد. (9) إغلاق. (10) فارغ. (11) main. (12) بريد صحيح يعطي true. (13) نص عادي يعطي false. (14) تكبير أول حرف. (15) 42 زوجي. ملحوظة: isEven موجودة أصلًا في int فاخترنا اسمًا لا يصطدم.",
            en: "(1) Extension StringChecks on String. (2) isEmail property checking @ and a dot; this is implicitly the string itself. (3) capitalized property begins. (4) If empty return as-is, else uppercase the first letter and append the rest. (5) Close the extension. (6) Blank. (7) Extension IntChecks on int. (8) isEvenNumber via remainder by 2; this is the number. (9) Close. (10) Blank. (11) main. (12) A valid email gives true. (13) Plain text gives false. (14) Capitalize first letter. (15) 42 is even. Note: isEven already exists on int, so we chose a non-colliding name.",
          },
          expectedOutput: "true\nfalse\nDart\ntrue",
        },
      },
      {
        title: {
          ar: "خليط مقيد بـon (A mixin constrained with on)",
          en: "A mixin constrained with on",
        },
        paragraphs: {
          ar: [
            "خليط عزف لا يعمل إلا على موسيقي يملك آلة. القيد يجعل المترجم حارس العقد.",
          ],
          en: [
            "A performance mixin working only on a musician who has an instrument. The constraint makes the compiler guard the contract.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "abstract class Musician {\n  String get instrument;\n}\n\nmixin Performer on Musician {\n  void perform() {\n    print('يعزف على $instrument');\n  }\n}\n\nclass Pianist extends Musician with Performer {\n  @override\n  String get instrument => 'بيانو';\n}\n\nvoid main() {\n  Pianist().perform();\n}",
          explanation: {
            ar: "(1) صنف مجرد Musician. (2) خاصية instrument مجردة: العقد. (3) إغلاق. (4) فارغ. (5) خليط Performer مقيد بـon Musician. (6) طريقة perform. (7) تستخدم instrument بثقة لأن القيد يضمن وجودها. (8) إغلاق الطريقة. (9) إغلاق الخليط. (10) فارغ. (11) Pianist يرث Musician ويخلط Performer. (12) @override. (13) تنفيذ instrument بالبيانو. (14) إغلاق الصنف. (15) فارغ. (16) main. (17) عزف البيانو. حاول خلط Performer في صنف لا يرث Musician وسيوقفك المترجم.",
            en: "(1) Abstract class Musician. (2) Abstract instrument property: the contract. (3) Close. (4) Blank. (5) Mixin Performer constrained on Musician. (6) perform method. (7) Uses instrument confidently because the constraint guarantees it. (8) Close the method. (9) Close the mixin. (10) Blank. (11) Pianist extends Musician and mixes Performer. (12) @override. (13) Implement instrument as piano. (14) Close the class. (15) Blank. (16) main. (17) Perform. Try mixing Performer into a class not extending Musician and the compiler stops you.",
          },
          expectedOutput: "يعزف على بيانو",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: خليط أم امتداد أم وراثة؟ (Decision table: mixin, extension, or inheritance?)",
          en: "Decision table: mixin, extension, or inheritance?",
        },
        headers: {
          ar: ["حاجتك", "اختر", "لماذا"],
          en: ["Your need", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "سلوك مشترك لأصناف متنوعة بحالة محتملة",
              "mixin بـwith",
              "حزمة سلوك بلا علاقة «هو»",
            ],
            cellsEn: [
              "Shared behavior for varied classes, possibly with state",
              "mixin with with",
              "A behavior bundle with no 'is-a' relation",
            ],
          },
          {
            cellsAr: [
              "طرق إضافية لنوع لا تملكه",
              "extension",
              "سكر نحوي ساكن بلا حالة",
            ],
            cellsEn: [
              "Extra methods on a type you do not own",
              "extension",
              "Static syntactic sugar, no state",
            ],
          },
          {
            cellsAr: [
              "علاقة «هو نوع من» حقيقية",
              "extends",
              "عقد وشيفرة من أب واحد",
            ],
            cellsEn: [
              "True 'is-a' relationship",
              "extends",
              "Contract and code from one parent",
            ],
          },
          {
            cellsAr: [
              "سلوك يحتاج عقدًا من مضيفه",
              "mixin مقيد بـon",
              "المترجم يفرض العقد",
            ],
            cellsEn: [
              "Behavior needing a contract from its host",
              "mixin constrained with on",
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
          ar: "امتداد يحاول تجاوز طريقة موجودة",
          en: "An extension trying to override an existing method",
        },
        body: {
          ar: "الامتدادات لا تتجاوز؛ إن اصطدم الاسم بطريقة أصلية فالأصلية تفوز أو يشتكي المحلل. سمِّ امتداداتك أسماء لا تصطدم، كـisEvenNumber بدل isEven الموجودة.",
          en: "Extensions do not override; if a name collides with an original method, the original wins or the analyzer complains. Name extensions non-collidingly, like isEvenNumber instead of the existing isEven.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خليط يتحول لصنف مقنّع ضخم",
          en: "A mixin becoming a giant disguised class",
        },
        body: {
          ar: "خليط بحقول كثيرة ومنطق متشعب صار صنفًا بلا اسم واضح. الخلائط لسلوك مركز صغير؛ الكبير يستحق صنفًا وتركيبًا.",
          en: "A mixin with many fields and tangled logic became a class without a clear name. Mixins are for small focused behavior; big things deserve a class and composition.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "ترتيب الخلائط عند التضارب",
          en: "Mixin order on collision",
        },
        body: {
          ar: "عند تضارب أسماء الطرق يغلب الخليط الأخير في قائمة with. رتّب بوعي ووثّق إن اعتمدت على الغلبة.",
          en: "On method-name collisions the last mixin in the with list wins. Order deliberately and document if you rely on winning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خليط تحقق",
          en: "Exercise 1: a validation mixin",
        },
        prompt: {
          ar: "اكتب خليط Validator بطريقة isValidEmail وisStrongPassword، وطبقه على صنف نموذج تسجيل يتحقق من بياناته قبل الحفظ.",
          en: "Write a Validator mixin with isValidEmail and isStrongPassword, applied to a registration form class validating its data before saving.",
        },
        requirements: {
          ar: ["خليط بـwith على صنف نموذج", "تحققان مختلفان مستخدمان"],
          en: [
            "Mixin applied with with to a form class",
            "Two different validations used",
          ],
        },
        hint: {
          ar: "كلمة قوية: طول 8 على الأقل وفيها رقم.",
          en: "Strong password: at least 8 chars with a digit.",
        },
        solution: {
          language: "dart",
          code: "mixin Validator {\n  bool isValidEmail(String email) => email.contains('@');\n  bool isStrongPassword(String password) =>\n      password.length >= 8 && password.contains(RegExp(r'[0-9]'));\n}\n\nclass RegisterForm with Validator {\n  void submit(String email, String password) {\n    if (!isValidEmail(email)) {\n      print('بريد غير صالح');\n      return;\n    }\n    if (!isStrongPassword(password)) {\n      print('كلمة مرور ضعيفة');\n      return;\n    }\n    print('تم التسجيل بنجاح');\n  }\n}\n\nvoid main() {\n  var form = RegisterForm();\n  form.submit('sara@example.com', 'abc12345');\n  form.submit('bad', 'abc12345');\n  form.submit('sara@example.com', 'short');\n}",
          explanation: {
            ar: "التحققان من الخليط يعملان داخل النموذج كأنهما طريقتاه، والمخرجات نجاح ثم رفضان مبرران.",
            en: "Both validations from the mixin work inside the form as if its own methods; output is success then two justified rejections.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: امتداد مدة مقروءة",
          en: "Exercise 2: a readable duration extension",
        },
        prompt: {
          ar: "اكتب امتدادًا على int يضيف seconds وminutes تُرجعان Duration، واستخدمهما في طباعة مدد مقروءة.",
          en: "Write an extension on int adding seconds and minutes returning Duration, and use them to print readable durations.",
        },
        requirements: {
          ar: ["امتداد على int بخاصيتين", "استخدام فعلي في main"],
          en: ["Extension on int with two properties", "Real use in main"],
        },
        hint: {
          ar: "Duration(seconds: this) وDuration(minutes: this).",
          en: "Duration(seconds: this) and Duration(minutes: this).",
        },
        solution: {
          language: "dart",
          code: "extension DurationX on int {\n  Duration get seconds => Duration(seconds: this);\n  Duration get minutes => Duration(minutes: this);\n}\n\nvoid main() {\n  print(90.seconds);\n  print(5.minutes);\n  print(2.minutes + 30.seconds);\n}",
          explanation: {
            ar: "المخرجات 0:01:30 و0:05:00 و0:02:30؛ امتداد صغير جعل شيفرة المدد تقرأ كإنجليزية طبيعية، وهو نمط شائع في Flutter.",
            en: "Output is 0:01:30, 0:05:00, and 0:02:30; a small extension made duration code read like natural English, a common Flutter pattern.",
          },
        },
      },
    ],
    takeawaysAr: [
      "mixin حزمة سلوك تُخلط بـwith بلا وراثة، وقد تحمل حالة.",
      "on تقيد الخليط بنوع أساسي فيفرض المترجم عقده.",
      "extension طرق إضافية ساكنة لأنواع لا تملكها، بلا حالة ولا تجاوز.",
      "عند تضارب الأسماء يغلب آخر خليط؛ رتّب وسمِّ بوعي.",
    ],
    takeawaysEn: [
      "A mixin is a behavior bundle mixed with with, no inheritance, possibly with state.",
      "on constrains a mixin to a base type so the compiler enforces its contract.",
      "An extension adds static methods to types you do not own, with no state and no overriding.",
      "On name collisions the last mixin wins; order and name deliberately.",
    ],
    glossary: [
      {
        term: "Mixin",
        termAr: "خليط",
        definition: {
          ar: "حزمة سلوك وحالة تُخلط في صنف بـwith دون علاقة وراثة.",
          en: "A behavior and state bundle mixed into a class with with, without an inheritance relation.",
        },
      },
      {
        term: "Extension method",
        termAr: "طريقة امتداد",
        definition: {
          ar: "طريقة تُضاف لنوع قائم من خارجه وتُستدعى كأنها منه.",
          en: "A method added to an existing type from outside, called as if its own.",
        },
      },
      {
        term: "on constraint",
        termAr: "قيد on",
        definition: {
          ar: "ربط خليط بنوع أساسي لا يُطبق إلا على ورثته أو منفذيه.",
          en: "Binding a mixin to a base type, applicable only to its heirs or implementers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "extension LessonX on String {\n  String get titled => 'درس: $this';\n}\n\nvoid main() {\n  print('Dart'.titled);\n  print('Mixins'.titled);\n}",
    quiz: [
      {
        questionAr: "ما الفرق بين mixin وextension؟",
        questionEn: "What is the difference between a mixin and an extension?",
        optionsAr: [
          "لا فرق",
          "الخليط سلوك وحالة تُخلط في صنف تملكه، والامتداد طرق ساكنة لنوع لا تملكه بلا حالة",
          "الامتداد يحمل حالة والخليط لا",
          "الخليط للأنواع الجاهزة فقط",
        ],
        optionsEn: [
          "No difference",
          "A mixin is behavior and state mixed into a class you own; an extension is static methods on a type you do not own, with no state",
          "Extensions carry state and mixins do not",
          "Mixins are only for ready types",
        ],
        answer: 1,
        explanationAr: "الخليط جزء من صنفك، والامتداد سكر نحوي على نوع غريب.",
        explanationEn:
          "A mixin becomes part of your class; an extension is syntactic sugar on a foreign type.",
      },
      {
        questionAr: "ماذا يفعل قيد on في mixin؟",
        questionEn: "What does the on constraint do in a mixin?",
        optionsAr: [
          "يمنع استخدام الخليط",
          "يجعل الخليط خاصًا",
          "يقصر تطبيق الخليط على ورثة نوع أساسي أو منفذيه فيضمن عقده",
          "يحوّله لامتداد",
        ],
        optionsEn: [
          "Prevents using the mixin",
          "Makes the mixin private",
          "Restricts the mixin to heirs or implementers of a base type, guaranteeing its contract",
          "Turns it into an extension",
        ],
        answer: 2,
        explanationAr: "القيد عقد يفرضه المترجم بين الخليط ومضيفه.",
        explanationEn:
          "The constraint is a compiler-enforced contract between mixin and host.",
      },
      {
        questionAr: "امتداد سمّى طريقته isEven على int، ما المشكلة؟",
        questionEn:
          "An extension names its method isEven on int — what is the problem?",
        optionsAr: [
          "لا مشكلة إطلاقًا",
          "ينهار البرنامج دائمًا",
          "تُحذف الطريقة الأصلية",
          "الاسم موجود أصلًا في int فلا يتجاوزه الامتداد؛ اختر اسمًا لا يصطدم",
        ],
        optionsEn: [
          "No problem at all",
          "The program always crashes",
          "The original method is deleted",
          "The name already exists on int and extensions do not override; choose a non-colliding name",
        ],
        answer: 3,
        explanationAr: "الامتدادات ساكنة ولا تتجاوز طرق النوع الأصلية.",
        explanationEn:
          "Extensions are static and do not override the type's original methods.",
      },
      {
        questionAr:
          "صنفان لا يجمعهما أب يحتاجان سلوك تسجيل مشتركًا بحالة، الحل الأنظف؟",
        questionEn:
          "Two classes with no common parent need shared logging behavior with state — cleanest solution?",
        optionsAr: [
          "mixin يُخلط في كليهما بـwith",
          "وراثة أحدهما من الآخر",
          "امتداد على Object",
          "نسخ الشيفرة مرتين",
        ],
        optionsEn: [
          "A mixin mixed into both with with",
          "One inheriting from the other",
          "An extension on Object",
          "Copying the code twice",
        ],
        answer: 0,
        explanationAr: "الخليط صُمم لهذا بالضبط: سلوك مشترك بلا علاقة هو.",
        explanationEn:
          "Mixins were designed exactly for this: shared behavior with no is-a relation.",
      },
    ],
  },
  {
    slug: "dart-enums-records-patterns",
    titleAr:
      "التعدادات والسجلات والأنماط الحديثة (Enums, Records and Patterns)",
    titleEn: "Enums, records, and modern patterns",
    summaryAr:
      "enum معززة بحقول وطرق، وسجلات records لقيم مركبة خفيفة، وأنماط patterns في switch والتفكيك وif-case، بمدخل حديث عملي.",
    summaryEn:
      "Enhanced enums with fields and methods, records for lightweight composite values, and patterns in switch, destructuring, and if-case, as a practical modern introduction.",
    duration: "95 دقيقة",
    source: "https://dart.dev/language/patterns",
    prerequisitesAr: [
      "switch التعبيرية والأصناف والمجموعات من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Switch expressions, classes, and collections from previous lessons.",
    ],
    objectivesAr: [
      "تعريف enum معززة بحقول ومنشئ وطرق واستخدامها في switch شاملة.",
      "إرجاع قيم مركبة بسجلات records موضعية ومسماة وتفكيكها.",
      "مطابقة الأنماط في switch: قيم ونطاقات وبنى وحراس when.",
      "تفكيك قوائم وخرائط وكائنات بأنماط في إعلان وif-case.",
      "التمييز بين متى يكفي record ومتى يستحق صنف كامل.",
    ],
    objectivesEn: [
      "Define an enhanced enum with fields, constructor, and methods, used in exhaustive switch.",
      "Return composite values with positional and named records and destructure them.",
      "Match patterns in switch: values, ranges, structures, and when guards.",
      "Destructure lists, maps, and objects with patterns in declarations and if-case.",
      "Distinguish when a record suffices and when a full class is deserved.",
    ],
    explanationAr: [
      "التعداد enum نوع بقيم ثابتة معدودة: حالة طلب، أو يوم أسبوع، أو مستوى. Dart الحديثة عززته ليحمل حقولًا ومنشئًا وطرقًا وخصائص كصنف كامل، فتصبح كل قيمة تحمل بياناتها وسلوكها بدل خرائط جانبية متناثرة. ومع switch الشاملة يفرض المترجم معالجة كل قيمة؛ أضف قيمة جديدة غدًا فينبهك لكل موضع ناقص. هذا أمان تصميم لا تمنحه النصوص الحرة أبدًا.",
      "السجل record قيمة مركبة خفيفة بلا تعريف صنف: (String, int) أو ({String name, int score}) مسمى الحقول. مثالي لإرجاع قيمتين أو ثلاث من دالة دون صنف مؤقت، ويتفكك بإعلان نمطي: var (name, score) = result. السجلات ثابتة وقابلة للمقارنة بالقيمة. لكنها بلا سلوك ولا اسم معنى؛ إن كبرت الحقول أو احتجت طرقًا أو هوية، فالصنف الكامل أنظف.",
      "الأنماط patterns لغة مطابقة وتفكيك موحدة: في switch تطابق قيمًا ونطاقات وبنى قوائم وخرائط وكائنات، مع حراس when لشروط إضافية، وفي الإعلان تفكك قيمة لأجزائها، وفي if-case تفحص وتفكك بشرط واحد. النمط الجيد يجعل معالجة البيانات القادمة من JSON أو واجهات برمجية مقروءة كجدول قرار بدل سلاسل فحوص متداخلة. هذا مدخل عملي؛ العمق الكامل يأتي بالممارسة في دروس البيانات لاحقًا.",
    ],
    explanationEn: [
      "An enum is a type with a fixed set of values: order status, weekday, level. Modern Dart enhanced it to carry fields, a constructor, methods, and properties like a full class, so each value carries its data and behavior instead of scattered side maps. With exhaustive switch the compiler forces handling every value; add a new value tomorrow and it flags every incomplete site. That is design safety free strings never give.",
      "A record is a lightweight composite value with no class definition: (String, int) or named-field ({String name, int score}). Ideal for returning two or three values from a function without a throwaway class, destructured with a pattern declaration: var (name, score) = result. Records are immutable and value-comparable. But they have no behavior or meaningful name; if fields grow or you need methods or identity, a full class is cleaner.",
      "Patterns are a unified matching and destructuring language: in switch matching values, ranges, list and map structures, and objects, with when guards for extra conditions; in declarations destructuring a value into parts; in if-case checking and destructuring in one condition. Good patterns make handling data from JSON or APIs read like a decision table instead of nested check chains. This is a practical introduction; full depth comes with practice in later data lessons.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حالة طلب بتعداد بسيط وswitch شاملة. أضف قيمة رابعة للتعداد ولاحظ تنبيه المترجم.",
          ],
          en: [
            "An order status with a simple enum and exhaustive switch. Add a fourth enum value and watch the compiler warn you.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "enum OrderStatus { pending, shipped, delivered }\n\nvoid main() {\n  var status = OrderStatus.shipped;\n  var message = switch (status) {\n    OrderStatus.pending => 'قيد التجهيز',\n    OrderStatus.shipped => 'في الطريق إليك',\n    OrderStatus.delivered => 'تم التسليم',\n  };\n  print(message);\n}",
          explanation: {
            ar: "(1) تعريف تعداد OrderStatus بثلاث قيم ثابتة. (2) فارغ. (3) main. (4) متغير status بقيمة shipped. (5) switch تعبيرية على الحالة. (6) حالة pending. (7) حالة shipped وهي المطابقة. (8) حالة delivered. (9) إغلاق switch. (10) طباعة الرسالة. لا حاجة لسطر _ لأن المترجم يعرف كل قيم التعداد ويتحقق من الشمول بنفسه.",
            en: "(1) Define enum OrderStatus with three fixed values. (2) Blank. (3) main. (4) status variable set to shipped. (5) Switch expression on the status. (6) pending case. (7) shipped case, the match. (8) delivered case. (9) Close the switch. (10) Print the message. No _ line needed because the compiler knows all enum values and checks exhaustiveness itself.",
          },
          expectedOutput: "في الطريق إليك",
        },
      },
      {
        title: {
          ar: "تعداد معزز وسجلات (Enhanced enums and records)",
          en: "Enhanced enums and records",
        },
        paragraphs: {
          ar: [
            "تعداد يحمل بياناته، ودالة تُرجع سجلًا يُفكك فورًا. لاحظ منشئ التعداد الثابت وحقوله النهائية.",
          ],
          en: [
            "An enum carrying its data, and a function returning a record destructured immediately. Note the enum's const constructor and final fields.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "enum Level {\n  beginner('مبتدئ', 1),\n  intermediate('متوسط', 2),\n  advanced('متقدم', 3);\n\n  final String label;\n  final int rank;\n  const Level(this.label, this.rank);\n}\n\n(String, int) topStudent() {\n  return ('سارة', 92);\n}\n\nvoid main() {\n  var level = Level.intermediate;\n  print('${level.label} - مرتبة ${level.rank}');\n  var (name, score) = topStudent();\n  print('الأولى: $name بدرجة $score');\n}",
          explanation: {
            ar: "(1) تعداد Level معزز. (2) قيمة beginner ببياناتها. (3) قيمة intermediate. (4) قيمة advanced وفاصلة منقوطة تنهي القيم. (5) فارغ. (6) حقل label نهائي. (7) حقل rank نهائي. (8) منشئ ثابت const للتعداد. (9) إغلاق التعداد. (10) فارغ. (11) دالة تُرجع سجلًا (String, int). (12) إرجاع قيمتين كسجل. (13) إغلاق الدالة. (14) فارغ. (15) main. (16) مستوى متوسط. (17) طباعة بياناته المحمولة. (18) تفكيك السجل لمتغيرين بإعلان نمطي. (19) طباعتهما.",
            en: "(1) Enhanced enum Level. (2) beginner value with its data. (3) intermediate value. (4) advanced value and a semicolon ending the values. (5) Blank. (6) Final label field. (7) Final rank field. (8) Const enum constructor. (9) Close the enum. (10) Blank. (11) A function returning a (String, int) record. (12) Return two values as a record. (13) Close the function. (14) Blank. (15) main. (16) Intermediate level. (17) Print its carried data. (18) Destructure the record into two variables with a pattern declaration. (19) Print them.",
          },
          expectedOutput: "متوسط - مرتبة 2\nالأولى: سارة بدرجة 92",
        },
      },
      {
        title: {
          ar: "أنماط في switch وif-case (Patterns in switch and if-case)",
          en: "Patterns in switch and if-case",
        },
        paragraphs: {
          ar: [
            "مطابقة بنية قائمة وحراس when، وتفكيك خريطة JSON الشكل بـif-case. هذا ما ستفعله مع بيانات الشبكة لاحقًا.",
          ],
          en: [
            "Matching list structure and when guards, and destructuring a JSON-shaped map with if-case. This is what you will do with network data later.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "void main() {\n  var point = [3, 4];\n  var description = switch (point) {\n    [0, 0] => 'نقطة الأصل',\n    [var x, 0] => 'على محور x عند $x',\n    [var x, var y] when x == y => 'على القطر عند $x',\n    [var x, var y] => 'نقطة ($x, $y)',\n    _ => 'شكل غير معروف',\n  };\n  print(description);\n  var json = {'name': 'سارة', 'score': 92};\n  if (json case {'name': String name, 'score': int score}) {\n    print('$name حصلت على $score');\n  }\n}",
          explanation: {
            ar: "(1) main. (2) قائمة إحداثيات. (3) switch على القائمة بأنماط بنيوية. (4) نمط الأصل حرفيًا. (5) نمط محور x يلتقط x. (6) نمط قطر بحارس when يشترط تساوي الإحداثيين. (7) نمط عام يلتقط الاثنين، وهو مطابقنا. (8) _ لأي شكل آخر. (9) إغلاق switch. (10) طباعة الوصف. (11) خريطة بشكل JSON. (12) if-case تفحص البنية والأنواع وتفكك name وscore بضربة واحدة. (13) طباعتهما بأمان نوعي كامل. (14) إغلاق if. (15) إغلاق main. لو اختلف شكل JSON لما دخل الفرع أصلًا دون انهيار.",
            en: "(1) main. (2) A coordinate list. (3) Switch on the list with structural patterns. (4) Literal origin pattern. (5) X-axis pattern capturing x. (6) Diagonal pattern with a when guard requiring equal coordinates. (7) General pattern capturing both — our match. (8) _ for any other shape. (9) Close the switch. (10) Print the description. (11) A JSON-shaped map. (12) if-case checks structure and types and destructures name and score in one stroke. (13) Print them with full type safety. (14) Close the if. (15) Close main. If the JSON shape differed, the branch simply would not enter, no crash.",
          },
          expectedOutput: "نقطة (3, 4)\nسارة حصلت على 92",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: enum أم record أم صنف؟ (Decision table: enum, record, or class?)",
          en: "Decision table: enum, record, or class?",
        },
        headers: {
          ar: ["بياناتك", "اختر", "لماذا"],
          en: ["Your data", "Choose", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "قيم ثابتة معدودة معروفة سلفًا",
              "enum معززة",
              "شمول switch يفرضه المترجم",
            ],
            cellsEn: [
              "Fixed enumerated values known in advance",
              "Enhanced enum",
              "Compiler-enforced switch exhaustiveness",
            ],
          },
          {
            cellsAr: [
              "قيمتان أو ثلاث مرجعة معًا بلا سلوك",
              "record",
              "خفيف بلا تعريف صنف مؤقت",
            ],
            cellsEn: [
              "Two or three values returned together, no behavior",
              "record",
              "Lightweight, no throwaway class definition",
            ],
          },
          {
            cellsAr: [
              "حقول كثيرة أو سلوك أو هوية",
              "صنف كامل",
              "اسم معنى وطرق وحماية حالة",
            ],
            cellsEn: [
              "Many fields, behavior, or identity",
              "Full class",
              "Meaningful name, methods, state protection",
            ],
          },
          {
            cellsAr: [
              "بيانات قادمة بشكل متغير",
              "أنماط وif-case",
              "فحص وتفكيك آمن بضربة واحدة",
            ],
            cellsEn: [
              "Incoming data of varying shape",
              "Patterns and if-case",
              "Safe check and destructuring in one stroke",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نصوص حرة بدل enum للحالات",
          en: "Free strings instead of enum for states",
        },
        body: {
          ar: "حالة كنص 'shipped' تقبل خطأ إملائيًا صامتًا 'shiped' لا يمسكه شيء. enum تجعل الخطأ مستحيلًا والشمول مفروضًا.",
          en: "A status as text 'shipped' silently accepts the typo 'shiped' that nothing catches. An enum makes the error impossible and exhaustiveness enforced.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "record ضخم بلا اسم معنى",
          en: "A giant record with no meaningful name",
        },
        body: {
          ar: "سجل بثمانية حقول موضعية لغز لمن يقرأ. سمِّ الحقول أو رقِّ لصنف كامل حين يكبر المعنى.",
          en: "A record with eight positional fields is a riddle to readers. Name the fields or promote to a full class when meaning grows.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "أنماط معقدة في سطر واحد",
          en: "Overcomplex patterns in one line",
        },
        body: {
          ar: "نمط متداخل عميق بحراس متعددة يصعب تصحيحه. قسّم المطابقة لخطوات مقروءة؛ الأنماط للوضوح لا للاستعراض.",
          en: "A deeply nested pattern with multiple guards is hard to debug. Split matching into readable steps; patterns are for clarity, not showing off.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تعداد أولوية معزز",
          en: "Exercise 1: an enhanced priority enum",
        },
        prompt: {
          ar: "عرّف تعداد Priority بثلاث قيم تحمل اسمًا عربيًا ومهلة ساعات، وswitch تطبع خطة عمل لكل أولوية، وجرّب قيمتين.",
          en: "Define a Priority enum with three values carrying an Arabic name and hour deadline, and a switch printing an action plan per priority; test two values.",
        },
        requirements: {
          ar: ["enum بحقول ومنشئ const", "switch شاملة بلا _"],
          en: [
            "Enum with fields and const constructor",
            "Exhaustive switch with no _",
          ],
        },
        hint: {
          ar: "كل قيمة تعداد تمرر بياناتها لمنشئ التعداد.",
          en: "Each enum value passes its data to the enum constructor.",
        },
        solution: {
          language: "dart",
          code: "enum Priority {\n  low('منخفضة', 72),\n  medium('متوسطة', 24),\n  high('عالية', 4);\n\n  final String label;\n  final int hours;\n  const Priority(this.label, this.hours);\n}\n\nvoid main() {\n  for (var p in Priority.values) {\n    var plan = switch (p) {\n      Priority.low => 'جدولة هادئة',\n      Priority.medium => 'تنفيذ اليوم',\n      Priority.high => 'تنفيذ فوري',\n    };\n    print('${p.label} خلال ${p.hours} ساعة: $plan');\n  }\n}",
          explanation: {
            ar: "Priority.values تمر على القيم كلها، وكل قيمة تحمل اسمها ومهلتها، وswitch شاملة بلا بديل احتياطي.",
            en: "Priority.values iterates all values, each carrying its name and deadline, and the switch is exhaustive with no fallback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تفكيك نتيجة قسمة",
          en: "Exercise 2: destructuring a division result",
        },
        prompt: {
          ar: "اكتب دالة تُرجع سجلًا مسمى الحقول بناتج قسمة صحيحة وباقيها، وفككه واستخدمه في جملة وصفية، مع معالجة القسمة على صفر بسجل خطأ أو رسالة.",
          en: "Write a function returning a named-field record with integer quotient and remainder, destructure it into a descriptive sentence, handling division by zero with an error record or message.",
        },
        requirements: {
          ar: ["record مسمى الحقول", "تفكيك نمطي عند الاستدعاء"],
          en: ["Named-field record", "Pattern destructuring at the call site"],
        },
        hint: {
          ar: "نوع الإرجاع ({int quotient, int remainder}).",
          en: "Return type ({int quotient, int remainder}).",
        },
        solution: {
          language: "dart",
          code: "({int quotient, int remainder}) divide(int a, int b) {\n  return (quotient: a ~/ b, remainder: a % b);\n}\n\nvoid main() {\n  var (:quotient, :remainder) = divide(17, 5);\n  print('17 ÷ 5 = $quotient والباقي $remainder');\n}",
          explanation: {
            ar: "السجل المسمى يفكك بأسماء حقوله مباشرة، والمخرجات ناتج 3 وباقي 2. القسمة على صفر تُترك لدرس معالجة الأخطاء التالي بوعي.",
            en: "The named record destructures by field names directly; output is quotient 3 and remainder 2. Division by zero is deliberately left for the error-handling lesson.",
          },
        },
      },
    ],
    takeawaysAr: [
      "enum معززة قيم ثابتة تحمل بياناتها، وswitch شاملة يفرضها المترجم.",
      "record قيم مركبة خفيفة للإرجاع والتفكيك، والصنف حين يكبر المعنى والسلوك.",
      "الأنماط مطابقة وتفكيك موحد: switch وحراس when وif-case لبيانات متغيرة الشكل.",
      "نصوص الحالات الحرة أخطاء صامتة؛ enum تجعلها مستحيلة.",
    ],
    takeawaysEn: [
      "Enhanced enums are fixed values carrying their data, with compiler-enforced exhaustive switch.",
      "Records are lightweight composites for returning and destructuring; classes when meaning and behavior grow.",
      "Patterns are unified matching and destructuring: switch, when guards, and if-case for varying-shape data.",
      "Free-text states are silent errors; enums make them impossible.",
    ],
    glossary: [
      {
        term: "Enhanced enum",
        termAr: "تعداد معزز",
        definition: {
          ar: "تعداد بقيم ثابتة تحمل حقولًا ومنشئًا وطرقًا كصنف.",
          en: "An enum whose fixed values carry fields, a constructor, and methods like a class.",
        },
      },
      {
        term: "Record",
        termAr: "سجل",
        definition: {
          ar: "قيمة مركبة خفيفة بحقول موضعية أو مسماة بلا تعريف صنف.",
          en: "A lightweight composite value with positional or named fields, no class definition.",
        },
      },
      {
        term: "Pattern",
        termAr: "نمط",
        definition: {
          ar: "شكل مطابقة وتفكيك لقيمة في switch أو إعلان أو if-case.",
          en: "A matching and destructuring shape for a value in switch, declaration, or if-case.",
        },
      },
      {
        term: "Guard (when)",
        termAr: "حارس",
        definition: {
          ar: "شرط إضافي بعد نمط في switch لا يطابق إلا بتحققه.",
          en: "An extra condition after a switch pattern that must hold to match.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "enum Status { todo, doing, done }\n\nvoid main() {\n  var tasks = [Status.done, Status.doing, Status.todo];\n  for (var task in tasks) {\n    var mark = switch (task) {\n      Status.done => '✓',\n      Status.doing => '…',\n      Status.todo => '○',\n    };\n    print('$mark ${task.name}');\n  }\n}",
    quiz: [
      {
        questionAr: "لماذا enum أفضل من نص لحالة طلب؟",
        questionEn: "Why is an enum better than text for order status?",
        optionsAr: [
          "لأنها أسرع طباعة",
          "لأن النص ممنوع في Dart",
          "القيم ثابتة معدودة والشمول في switch مفروض، فالخطأ الإملائي مستحيل",
          "لأنها تخزن في قاعدة بيانات",
        ],
        optionsEn: [
          "Because it prints faster",
          "Because text is forbidden in Dart",
          "Values are fixed and enumerated with enforced switch exhaustiveness, so typos are impossible",
          "Because it stores in a database",
        ],
        answer: 2,
        explanationAr: "enum تنقل صحة الحالات من انضباطك إلى ضمان المترجم.",
        explanationEn:
          "An enum moves state correctness from your discipline to the compiler's guarantee.",
      },
      {
        questionAr: "متى يكفي record ومتى تحتاج صنفًا؟",
        questionEn: "When does a record suffice and when do you need a class?",
        optionsAr: [
          "record دائمًا",
          "صنف دائمًا ولو لقيمتين",
          "record للواجهات فقط",
          "record لقيم قليلة مرجعة بلا سلوك، وصنف لحقول كثيرة أو سلوك أو هوية",
        ],
        optionsEn: [
          "Record always",
          "Class always, even for two values",
          "Record only for interfaces",
          "Record for few returned values with no behavior; class for many fields, behavior, or identity",
        ],
        answer: 3,
        explanationAr: "الخفة للعابر، والاسم والسلوك للكيان الحقيقي.",
        explanationEn:
          "Lightweight for the transient, name and behavior for the real entity.",
      },
      {
        questionAr: "ماذا تفعل if-case بخريطة JSON؟",
        questionEn: "What does if-case do with a JSON map?",
        optionsAr: [
          "تفحص البنية والأنواع وتفكك الحقول بضربة واحدة آمنة",
          "تحذف الخريطة",
          "تحوّلها لقائمة",
          "تطبعها فقط",
        ],
        optionsEn: [
          "Checks structure and types and destructures fields in one safe stroke",
          "Deletes the map",
          "Converts it to a list",
          "Only prints it",
        ],
        answer: 0,
        explanationAr:
          "فحص وتفكيك موحد؛ اختلاف الشكل يعني عدم دخول الفرع دون انهيار.",
        explanationEn:
          "Unified check and destructuring; a different shape simply skips the branch without crashing.",
      },
      {
        questionAr: "حارس when في نمط switch يعني؟",
        questionEn: "A when guard in a switch pattern means?",
        optionsAr: [
          "تكرار الحالة",
          "شرط إضافي يجب تحققه فوق مطابقة النمط نفسه",
          "حذف الحالة",
          "تحويلها لحلقة",
        ],
        optionsEn: [
          "Repeating the case",
          "An extra condition that must hold beyond the pattern match itself",
          "Deleting the case",
          "Turning it into a loop",
        ],
        answer: 1,
        explanationAr: "النمط يطابق الشكل والحارس يضيف شرط قيمة.",
        explanationEn:
          "The pattern matches shape; the guard adds a value condition.",
      },
    ],
  },
];
