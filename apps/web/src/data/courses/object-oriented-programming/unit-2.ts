import type { CourseLesson } from "@/data/course-types";

export const oopUnit2Lessons: CourseLesson[] = [
  {
    slug: "composition-over-inheritance",
    titleAr: "التركيب فوق الوراثة (Composition over Inheritance) وتفويض سلوك",
    titleEn: "Composition over inheritance and delegation",
    summaryAr:
      "تجميع كائنات صغيرة متعاونة بدل تسلسل وراثة هش: مكتبة لها كتالوج وإعارة، وتفويض واضح.",
    summaryEn:
      "Assembling small cooperating objects instead of fragile hierarchy: library has catalog and lending, clear delegation.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "بناء كائن مركب من أجزاء.",
      "تفويض سلوك لجزء متخصص.",
      "تبديل جزء بلا كسر كل.",
      "حقن اعتماديات من منشئ.",
      "اختيار تركيب مقابل وراثة بمعايير.",
    ],
    objectivesEn: [
      "Build composite object from parts.",
      "Delegate behavior to specialist part.",
      "Swap part without breaking whole.",
      "Inject dependencies via constructor.",
      "Choose composition vs inheritance by criteria.",
    ],
    explanationAr: [
      "تركيب (Composition) كائن يحتوي كائنات أجزاء ويتعاون معها: مكتبة لها كتالوج (بحث) وخدمة إعارة (قواعد) ومخزن. كل جزء مسؤولية واحدة قابلة اختبار وتبديل.",
      "تفويض (Delegation) تمرير عمل لجزء متخصص: library.borrow يفوض lending.borrow. واجهة كل بسيطة وداخل موزع خبراء.",
      "حقن اعتماديات (Dependency Injection) تمرير أجزاء من منشئ بدل صنعها داخليًا خفية؛ اختبار يستبدل مخزنًا حقيقيًا بوهمي، وإنتاج يبدل تنفيذًا بلا تعديل مكتبة.",
      "فضّل تركيبًا افتراضيًا لأنه مرن وقت تشغيل وضحل؛ وراثة حين is-a صارم وعقد أب مستقر. شعار محترفين: تركيب فوق وراثة.",
    ],
    explanationEn: [
      "Composition: object contains part objects cooperating: library has catalog (search), lending service (rules), storage. Each part one responsibility, testable and swappable.",
      "Delegation passes work to specialist part: library.borrow delegates to lending.borrow. Whole interface simple, inside distributed experts.",
      "Dependency injection passes parts via constructor instead of hidden internal creation; tests swap real storage for fake, production swaps implementation without library change.",
      "Prefer composition by default: runtime flexible and shallow; inheritance when strict is-a and stable parent contract. Professional motto: composition over inheritance.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "مكتبة تفوض كتالوجًا.",
            "(1) فئة كتالوج متخصص بحث. (2) تابع بحث بكلمة. (3) إرجاع نتيجة بحث. (4) فارغ. (5) فئة مكتبة مركبة. (6) منشئ مكتبة. (7) مكتبة لها كتالوج جزءًا. (8) واجهة بحث مكتبة. (9) تفويض بحث لكتالوج. (10) فارغ. (11) صنع مكتبة وبحث وطباعة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Library delegates to catalog.",
            "(1) Catalog specialist search class. (2) Search method with word. (3) Return search result. (4) Blank. (5) Composite Library class. (6) Library constructor. (7) Library has catalog part. (8) Library search interface. (9) Delegate search to catalog. (10) Blank. (11) Make library, search, print.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Catalog:\n    def search(self, word):\n        return f"found: {word}"\n\nclass Library:\n    def __init__(self):\n        self.catalog = Catalog()\n    def search(self, word):\n        return self.catalog.search(word)\n\nprint(Library().search("python"))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "found: python",
        },
      },
      {
        title: {
          ar: "حقن مخزن قابل تبديل",
          en: "Injectable swappable storage",
        },
        paragraphs: {
          ar: [
            "مكتبة تستقبل مخزنًا من منشئ؛ اختبار قاموس ذاكرة وإنتاج قاعدة، بلا تعديل مكتبة. اعتماد صريح لا خفي.",
          ],
          en: [
            "Library receives storage via constructor; test in-memory dict, production database, no library change. Explicit not hidden dependency.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Library:\n    def __init__(self,storage): self.storage=storage\n    def add(self,book): self.storage.append(book)\nlib=Library([]);lib.add('Python');print(lib.storage)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['Python']",
        },
      },
      {
        title: {
          ar: "تبديل جزء إشعار",
          en: "Swap notification part",
        },
        paragraphs: {
          ar: [
            "إشعار بريد يستبدل رسالة بتنفيذ عقد send نفسه؛ مكتبة لا تعرف فرقًا. تركيب يبدل وقت تشغيل وراثة لا تستطيع.",
          ],
          en: [
            "Email notifier swaps to SMS implementing same send contract; library knows no difference. Composition swaps at runtime, inheritance cannot.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Email:\n    def send(self,m): return 'email'\nclass Sms:\n    def send(self,m): return 'sms'\nfor n in [Email(),Sms()]: print(n.send('hi'))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "email\nsms",
        },
        table: {
          title: {
            ar: "قرار: تركيب أم وراثة؟",
            en: "Decision: composition or inheritance?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["has-a أجزاء", "تركيب", "مكتبة لها كتالوج"],
              cellsEn: ["Has-a parts", "Composition", "Library has catalog"],
            },
            {
              cellsAr: ["is-a صارم مستقر", "وراثة", "إلكتروني كتاب"],
              cellsEn: ["Strict stable is-a", "Inheritance", "Ebook is book"],
            },
            {
              cellsAr: ["تبديل وقت تشغيل", "تركيب", "إشعار بريد/رسالة"],
              cellsEn: ["Runtime swap", "Composition", "Email/SMS notifier"],
            },
            {
              cellsAr: ["تسلسل عميق مقترح", "تركيب", "هشاشة أقل"],
              cellsEn: [
                "Proposed deep hierarchy",
                "Composition",
                "Less fragility",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تركيب يبدل أجزاء بلا شجرة وراثة هشة",
          en: "Composition swapping parts without a fragile inheritance tree",
        },
        paragraphs: {
          ar: [
            "تركيب علاقة يملك: سيارة تملك محركًا وإطارات، وطلب يملك بنودًا ودافعًا وشاحنًا. أجزاء تستبدل بتنفيذات أخرى بعقد واحد، وكل جزء يختبر وحده. في الكود طلب يركب دافعًا وشاحنًا محقونين من خارج؛ تبديل شحن سريع بعادي أو دفع محفظة ببطاقة تغيير تركيب لا فئة جديدة لكل توليفة. وراثة لكل توليفة تنفجر فئات: طلب سريع ببطاقة وطلب عادي بمحفظة وكل تركيبة فئة.",
            "وتفويض سلوك لجزء مختص يبقي فئة رئيسة منسقة لا تعرف تفاصيل دفع وشحن. وحقن اعتماديات من منشئ يجعل اختبار بوهميات سهلًا واعتماديات ظاهرة لا مخفية داخل كود. وتركيب زائد بأجزاء صغيرة كثيرة قد يشتت فهمًا؛ وازن تماسك جزء وحجمه. قاعدة عملية: وراثة لعلاقة هو حقيقية ضحلة، وتركيب لما عداها افتراضيًا.",
          ],
          en: [
            "Composition is a has-a relation: a car has an engine and tires, and an order has items, a payer, and a shipper. Parts swap with other implementations by one contract, and each part is tested alone. In the code, an order composes a payer and shipper injected from outside; swapping express shipping for standard or wallet payment for card is a composition change, not a new class per combination. Inheritance per combination explodes classes: express card order, standard wallet order, and every combination a class.",
            "Delegating behavior to a specialist part keeps the main class a coordinator not knowing payment and shipping details. Injecting dependencies from the constructor makes testing with fakes easy and dependencies visible, not hidden inside code. Excess composition with many tiny parts may scatter understanding; balance part cohesion and size. Practical rule: inheritance for a true shallow is-a relation, composition for everything else by default.",
          ],
        },
        code: {
          language: "python",
          snippet: "class CardPayer:\n    def pay(self, amount):\n        return f\"card {amount}\"\n\nclass ExpressShipper:\n    def ship(self):\n        return \"express 1 day\"\n\nclass Order:\n    def __init__(self, payer, shipper):  # composition + injection\n        self.payer, self.shipper = payer, shipper\n    def checkout(self, amount):\n        return self.payer.pay(amount) + \" + \" + self.shipper.ship()\n\nprint(Order(CardPayer(), ExpressShipper()).checkout(80))",
          explanation: {
            ar: "طلب يركب دافعًا وشاحنًا محقونين ويفوض لهما، فتبديل أي جزء لا ينشئ فئة طلب جديدة.",
            en: "An order composes an injected payer and shipper and delegates to them, so swapping any part creates no new order class.",
          },
          expectedOutput: "card 80 + express 1 day",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة افتراضية لكل إعادة استخدام",
          en: "Mistake: default inheritance for reuse",
        },
        body: {
          ar: "تسلسل هش وقرابة كاذبة.",
          en: "Fragile hierarchy false kinship.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صنع اعتماديات خفية داخليًا",
          en: "Mistake: hidden internal dependencies",
        },
        body: {
          ar: "اختبار وتبديل صعبان.",
          en: "Testing/swapping hard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جزء عملاق يفعل كل شيء",
          en: "Mistake: giant part doing everything",
        },
        body: {
          ar: "تركيب شكلي بلا فصل مسؤولية.",
          en: "Formal composition no separation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سيارة ومحرك",
          en: "Exercise: car and engine",
        },
        prompt: {
          ar: "سيارة لها محرك تفوض تشغيلًا.",
          en: "Car has engine, delegates start.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Engine:\n    def start(self): return 'engine on'\nclass Car:\n    def __init__(self): self.engine=Engine()\n    def start(self): return self.engine.start()\nprint(Car().start())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حقن إشعار",
          en: "Exercise: inject notifier",
        },
        prompt: {
          ar: "مكتبة تستقبل مشعرًا من منشئ وترسل تذكيرًا.",
          en: "Library receives notifier via constructor, sends reminder.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Sms:\n    def send(self,m): return 'sms '+m\nclass Library:\n    def __init__(self,n): self.notifier=n\n    def remind(self): return self.notifier.send('due')\nprint(Library(Sms()).remind())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء كائن مركب من أجزاء.",
      "تفويض سلوك لجزء متخصص.",
      "تبديل جزء بلا كسر كل.",
      "حقن اعتماديات من منشئ.",
      "اختيار تركيب مقابل وراثة بمعايير.",
    ],
    takeawaysEn: [
      "Build composite object from parts.",
      "Delegate behavior to specialist part.",
      "Swap part without breaking whole.",
      "Inject dependencies via constructor.",
      "Choose composition vs inheritance by criteria.",
    ],
    glossary: [
      {
        term: "Composition",
        definition: {
          ar: "تركيب كائن من أجزاء.",
          en: "Object assembled from parts.",
        },
      },
      {
        term: "Delegation",
        definition: {
          ar: "تفويض عمل لمتخصص.",
          en: "Pass work to specialist.",
        },
      },
      {
        term: "Dependency injection",
        definition: {
          ar: "حقن اعتماديات من منشئ.",
          en: "Pass dependencies via constructor.",
        },
      },
      {
        term: "has-a",
        definition: {
          ar: "علاقة له جزء.",
          en: "Has-a relationship.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Email:\n    def send(self,m): return 'email'\nclass Sms:\n    def send(self,m): return 'sms'\nfor n in [Email(),Sms()]: print(n.send('hi'))",
    quiz: [
      {
        questionAr: "مكتبة وكتالوج علاقة؟",
        questionEn: "Library and catalog?",
        optionsAr: ["has-a تركيب وتفويض", "is-a وراثة", "لا علاقة", "قاموس"],
        optionsEn: [
          "Has-a composition/delegation",
          "Is-a inheritance",
          "No relation",
          "Dict",
        ],
        answer: 0,
        explanationAr: "مكتبة لها كتالوج.",
        explanationEn: "Library has catalog.",
      },
      {
        questionAr: "حقن مخزن من منشئ يفيد؟",
        questionEn: "Injecting storage via constructor benefits?",
        optionsAr: [
          "إخفاء اعتماد",
          "تبديل اختبار/إنتاج بلا تعديل مكتبة",
          "بطء حتمي",
          "حذف اختبار",
        ],
        optionsEn: [
          "Hide dependency",
          "Swap test/production without library change",
          "Inevitable slowness",
          "Delete tests",
        ],
        answer: 1,
        explanationAr: "اعتماد صريح قابل تبديل.",
        explanationEn: "Explicit swappable dependency.",
      },
      {
        questionAr: "تبديل إشعار وقت تشغيل؟",
        questionEn: "Swap notifier at runtime?",
        optionsAr: [
          "وراثة جديدة",
          "إعادة تشغيل حتمية",
          "تركيب بعقد send",
          "تعديل مكتبة",
        ],
        optionsEn: [
          "New inheritance",
          "Mandatory restart",
          "Composition with send contract",
          "Modify library",
        ],
        answer: 2,
        explanationAr: "جزء قابل تبديل.",
        explanationEn: "Swappable part.",
      },
      {
        questionAr: "تسلسل وراثة خمس طبقات لتشابه؟",
        questionEn: "Five-layer hierarchy for similarity?",
        optionsAr: ["مثالي", "أسرع دائمًا", "مطلوب", "هش فضّل تركيبًا"],
        optionsEn: [
          "Ideal",
          "Always faster",
          "Required",
          "Fragile, prefer composition",
        ],
        answer: 3,
        explanationAr: "ضحل مرن.",
        explanationEn: "Shallow flexible.",
      },
    ],
  },
  {
    slug: "solid-srp-ocp",
    titleAr:
      "SOLID أولًا: مسؤولية واحدة (SRP) ومفتوح للإضافة مغلق للتعديل (OCP)",
    titleEn: "SOLID I: single responsibility and open/closed",
    summaryAr:
      "فئة سبب تغيير واحد، وتوسع بأنواع جديدة لا تعديل كود مستقر: فصل تقرير وحفظ وحساب خصومات.",
    summaryEn:
      "Class with one reason to change; extend with new types not modifying stable code: separate report, storage, discount calculation.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تطبيق SRP فصل مسؤوليات.",
      "كشف فئة إلهية متعددة أسباب تغيير.",
      "تطبيق OCP باستراتيجيات خصم.",
      "تماسك عالٍ واقتران منخفض.",
      "إعادة هيكلة آمنة باختبارات.",
    ],
    objectivesEn: [
      "Apply SRP separating responsibilities.",
      "Spot god class multiple change reasons.",
      "Apply OCP with discount strategies.",
      "High cohesion low coupling.",
      "Safe refactoring with tests.",
    ],
    explanationAr: [
      "مسؤولية واحدة (Single Responsibility) فئة لها سبب تغيير واحد: فاتورة تحسب، تقرير يعرض، مخزن يحفظ. تغيير تنسيق تقرير لا يلمس حساب مال.",
      "فئة إلهية (God Class) تعرف كل شيء وتتغير لكل سبب وتختبر بصعوبة وتتصادم تعديلات فريق عليها. قسمها بمسؤوليات متعاونة صغيرة.",
      "مفتوح للإضافة مغلق للتعديل (Open/Closed): خصم جديد فئة استراتيجية جديدة تنفذ عقدًا، لا تعديل سلسلة if في كود مستقر مختبر. إضافة آمنة من كسر قديم.",
      "تماسك (Cohesion) عالٍ عناصر فئة حول مسؤوليتها، اقتران (Coupling) منخفض اعتمادها على تفاصيل غيرها. هدف تصميم يجعل تغييرًا محليًا.",
    ],
    explanationEn: [
      "Single responsibility: class one reason to change: invoice calculates, report displays, storage saves. Report format change does not touch money calculation.",
      "God class knows everything, changes for every reason, hard to test, team edits collide. Split into small cooperating responsibilities.",
      "Open/closed: new discount is new strategy class implementing contract, not editing if-chain in stable tested code. Addition safe from breaking old.",
      "High cohesion: class elements around its responsibility; low coupling: little dependence on others' details. Design goal making change local.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "استراتيجيتا خصم بعقد واحد.",
            "(1) استراتيجية بلا خصم. (2) تابع تطبيق خصم. (3) إرجاع مجموع كما هو. (4) فارغ. (5) استراتيجية عشرة بالمئة. (6) تابع تطبيق بنفس عقد. (7) خصم عشرة بالمئة. (8) فارغ. (9) حلقة استراتيجيتين. (10) تطبيق موحد على مئة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Two discount strategies one contract.",
            "(1) No-discount strategy. (2) Apply discount method. (3) Return total unchanged. (4) Blank. (5) Ten percent strategy. (6) Apply method same contract. (7) Ten percent off. (8) Blank. (9) Loop two strategies. (10) Uniform apply on 100.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class NoDiscount:\n    def apply(self, total):\n        return total\n\nclass TenPercent:\n    def apply(self, total):\n        return total * 0.9\n\nfor d in [NoDiscount(), TenPercent()]:\n    print(d.apply(100))",
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "100\n90.0",
        },
      },
      {
        title: {
          ar: "فصل تقرير عن حساب",
          en: "Separate report from calculation",
        },
        paragraphs: {
          ar: [
            "فاتورة تحسب مجموعًا، تقرير ينسق نصًا؛ تغيير تنسيق لا يخاطر مالًا، واختبار كل وحده بسيط.",
          ],
          en: [
            "Invoice calculates total, report formats text; format change risks no money, each tested simply.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Invoice:\n    def total(self): return 100\nclass Report:\n    def render(self,inv): return f'Total: {inv.total()}'\nprint(Report().render(Invoice()))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Total: 100",
        },
      },
      {
        title: {
          ar: "خصم جديد بلا تعديل",
          en: "New discount without modification",
        },
        paragraphs: {
          ar: [
            "خصم طالب فئة جديدة تدخل قائمة استراتيجيات؛ كود حساب مستقر لا يلمس. OCP عمليًا تعدد أشكال منظم.",
          ],
          en: [
            "Student discount new class enters strategy list; stable calculation code untouched. OCP practically organized polymorphism.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Student:\n    def apply(self,t): return t*0.8\nprint(Student().apply(100))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "80.0",
        },
        table: {
          title: {
            ar: "قرار: مسؤولية من؟",
            en: "Decision: whose responsibility?",
          },
          headers: {
            ar: ["التغيير", "الفئة", "لماذا"],
            en: ["Change", "Class", "Why"],
          },
          rows: [
            {
              cellsAr: ["تنسيق تقرير", "Report", "عرض فقط"],
              cellsEn: ["Report format", "Report", "Display only"],
            },
            {
              cellsAr: ["قاعدة خصم", "استراتيجية خصم", "حساب سياسة"],
              cellsEn: [
                "Discount rule",
                "Discount strategy",
                "Policy calculation",
              ],
            },
            {
              cellsAr: ["حفظ قاعدة", "مخزن", "استمرارية"],
              cellsEn: ["Save to DB", "Storage", "Persistence"],
            },
            {
              cellsAr: ["مجموع فاتورة", "Invoice", "حساب مجال"],
              cellsEn: ["Invoice total", "Invoice", "Domain calculation"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مسؤولية واحدة ومفتوح إضافة: فاتورة بلا فوضى",
          en: "Single responsibility and open for extension: an invoice without chaos",
        },
        paragraphs: {
          ar: [
            "مسؤولية واحدة SRP: فئة تتغير لسبب واحد. فاتورة تحسب مجموعًا وتصيغ PDF وترسل بريدًا وتحفظ قاعدة تتغير لأربعة أسباب وتختبر بصعوبة؛ فصل حساب عن صياغة عن إرسال عن حفظ يجعل كل جزء واضحًا. في الكود حاسبة فاتورة ومصيغ منفصلان؛ تغيير قالب عرض لا يمس حساب ضريبة. وحجم فئة إشارة: توابع كثيرة بمواضيع متباعدة رائحة مسؤوليات مختلطة.",
            "ومفتوح للإضافة مغلق للتعديل OCP: سلوك جديد يضاف بتنفيذ جديد لا تعديل كود مستقر مختبر. خصومات بأنواع متزايدة بسلسلة شرط تعدل كل مرة وتخاطر كسر قديم؛ استراتيجيات خصم بواجهة واحدة تضاف فئة جديدة. ولا تفرط تجريدًا لتغير متخيل؛ OCP يطبق حيث تغير حقيقي متكرر مثبت بتاريخ طلبات. مبادئ SOLID أدوات قرار بسياق، لا طقوس تطبق كلها كل مرة.",
          ],
          en: [
            "Single responsibility SRP: a class changes for one reason. An invoice calculating total, formatting PDF, sending email, and saving to a database changes for four reasons and tests with difficulty; separating calculation from formatting from sending from saving makes each part clear. In the code, an invoice calculator and formatter separate; changing a display template does not touch tax calculation. Class size is a signal: many methods on distant topics smell of mixed responsibilities.",
            "Open for extension, closed for modification OCP: new behavior is added by new implementation, not modifying stable tested code. Discounts of growing types in a condition chain modify every time and risk breaking old; discount strategies with one interface add a new class. Do not over-abstract for imagined change; OCP applies where real repeated change is proven by request history. SOLID principles are decision tools with context, not rituals applied all every time.",
          ],
        },
        code: {
          language: "python",
          snippet: "class InvoiceCalculator:\n    def total(self, items, tax_rate=0.14):\n        subtotal = sum(items)\n        return round(subtotal * (1 + tax_rate), 2)\n\nclass InvoiceFormatter:\n    def format(self, total):\n        return f\"Total due: {total:.2f} EGP\"\n\ntotal = InvoiceCalculator().total([100, 50])\nprint(InvoiceFormatter().format(total))",
          explanation: {
            ar: "حساب فاتورة منفصل عن صياغتها، فتغيير قالب عرض أو ضريبة يمس جزءًا واحدًا ويختبر وحده.",
            en: "Invoice calculation separate from its formatting, so changing a display template or tax touches one part and tests alone.",
          },
          expectedOutput: "Total due: 171.00 EGP",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فئة إلهية",
          en: "Mistake: god class",
        },
        body: {
          ar: "كل تغيير يلمسها.",
          en: "Every change touches it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلسلة if أنواع تنمو",
          en: "Mistake: growing type if-chain",
        },
        body: {
          ar: "كل إضافة تعدل مستقرًا.",
          en: "Each addition modifies stable code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فصل مفرط بلا معنى",
          en: "Mistake: excessive meaningless splitting",
        },
        body: {
          ar: "فئات صغيرة متشابكة.",
          en: "Tiny tangled classes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فصل حفظ",
          en: "Exercise: separate storage",
        },
        prompt: {
          ar: "فاتورة تحسب ومخزن يحفظ في قائمة.",
          en: "Invoice calculates, storage saves to list.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Invoice:\n    def total(self): return 50\nclass Store:\n    def save(self,inv): return f'saved {inv.total()}'\nprint(Store().save(Invoice()))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خصم جديد",
          en: "Exercise: new discount",
        },
        prompt: {
          ar: "أضف خصم موسمي استراتيجية دون تعديل حساب.",
          en: "Add seasonal discount strategy without modifying calculation.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Seasonal:\n    def apply(self,t): return t*0.75\nprint(Seasonal().apply(200))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تطبيق SRP فصل مسؤوليات.",
      "كشف فئة إلهية متعددة أسباب تغيير.",
      "تطبيق OCP باستراتيجيات خصم.",
      "تماسك عالٍ واقتران منخفض.",
      "إعادة هيكلة آمنة باختبارات.",
    ],
    takeawaysEn: [
      "Apply SRP separating responsibilities.",
      "Spot god class multiple change reasons.",
      "Apply OCP with discount strategies.",
      "High cohesion low coupling.",
      "Safe refactoring with tests.",
    ],
    glossary: [
      {
        term: "SRP",
        definition: {
          ar: "مسؤولية واحدة سبب تغيير واحد.",
          en: "One responsibility one change reason.",
        },
      },
      {
        term: "OCP",
        definition: {
          ar: "مفتوح إضافة مغلق تعديل.",
          en: "Open extension closed modification.",
        },
      },
      {
        term: "Cohesion",
        definition: {
          ar: "تماسك عناصر حول مسؤولية.",
          en: "Elements around responsibility.",
        },
      },
      {
        term: "Coupling",
        definition: {
          ar: "اقتران اعتماد على تفاصيل غير.",
          en: "Dependence on others details.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Student:\n    def apply(self,t): return t*0.8\nprint(Student().apply(100))",
    quiz: [
      {
        questionAr: "تغيير تنسيق تقرير يلمس حساب مال؟",
        questionEn: "Report format change touches money calc?",
        optionsAr: ["فصل مسؤوليات خاطئ إن لمس", "مثالي", "مطلوب", "أسرع"],
        optionsEn: [
          "Wrong separation if it does",
          "Ideal",
          "Required",
          "Faster",
        ],
        answer: 0,
        explanationAr: "SRP يعزل أسباب تغيير.",
        explanationEn: "SRP isolates change reasons.",
      },
      {
        questionAr: "خصم جديد بسلسلة if مستقرة؟",
        questionEn: "New discount in stable if-chain?",
        optionsAr: [
          "أفضل دائمًا",
          "يكسر OCP عرضة كسر قديم",
          "بلا مخاطرة",
          "يمنع اختبار",
        ],
        optionsEn: [
          "Always best",
          "Breaks OCP, risks old code",
          "No risk",
          "Blocks tests",
        ],
        answer: 1,
        explanationAr: "استراتيجية جديدة أأمن.",
        explanationEn: "New strategy safer.",
      },
      {
        questionAr: "فئة تعرف حساب وعرض وحفظ وبريد؟",
        questionEn: "Class knows calc/display/save/email?",
        optionsAr: [
          "تماسك عالٍ",
          "SRP مثالي",
          "فئة إلهية متعددة أسباب تغيير",
          "تركيب",
        ],
        optionsEn: [
          "High cohesion",
          "Perfect SRP",
          "God class multiple change reasons",
          "Composition",
        ],
        answer: 2,
        explanationAr: "قسم مسؤوليات.",
        explanationEn: "Split responsibilities.",
      },
      {
        questionAr: "اقتران منخفض يعني؟",
        questionEn: "Low coupling means?",
        optionsAr: [
          "لا تعاون",
          "فئة واحدة",
          "بلا واجهات",
          "اعتماد قليل على تفاصيل غيرها",
        ],
        optionsEn: [
          "No cooperation",
          "One class",
          "No interfaces",
          "Little dependence on others details",
        ],
        answer: 3,
        explanationAr: "تغيير محلي.",
        explanationEn: "Local change.",
      },
    ],
  },
  {
    slug: "solid-lsp-isp-dip",
    titleAr:
      "SOLID ثانيًا: استبدال ليسكوف (LSP) وفصل واجهات (ISP) وعكس اعتماد (DIP)",
    titleEn:
      "SOLID II: Liskov substitution, interface segregation, dependency inversion",
    summaryAr:
      "فرعي يحل محل أب بلا مفاجأة، واجهات صغيرة لا تجبر كذبًا، واعتماد على تجريد لا تنفيذ خرساني.",
    summaryEn:
      "Subtype substitutes parent without surprise, small interfaces not forcing lies, depend on abstraction not concrete implementation.",
    duration: "110 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تطبيق LSP كشف تجاوز كاسر عقد.",
      "فصل واجهة عملاقة لعقود صغيرة.",
      "عكس اعتماد بحقن تجريد.",
      "اختبار استبدال فرعي بأب.",
      "ربط SOLID باختبار وصيانة.",
    ],
    objectivesEn: [
      "Apply LSP spotting contract-breaking override.",
      "Segregate giant interface into small contracts.",
      "Invert dependency injecting abstraction.",
      "Test subtype substitution for parent.",
      "Link SOLID to testing/maintenance.",
    ],
    explanationAr: [
      "استبدال ليسكوف (Liskov Substitution): أي مكان يتوقع أبًا يجب أن يعمل فرعي بلا مفاجأة. مربع يرث مستطيلًا ويكسر توقع عرض مستقل عن ارتفاع مثال كلاسيكي كسر عقد.",
      "فرعي يقوي شروطًا مسبقة أو يضعف نتائج أو يرفع أخطاء جديدة يكسر مستدعين. تخصص سليم يضيف قدرة ولا ينقص وعد أب.",
      "فصل واجهات (Interface Segregation): عميل لا يجبر على توابع لا يستخدمها. طابعة بسيطة لا تنفذ مسحًا وفاكسًا كذبًا؛ عقود طباعة ومسح منفصلة صغيرة.",
      "عكس اعتماد (Dependency Inversion): وحدة عالية تعتمد تجريدًا لا تنفيذًا منخفضًا خرسانيًا. خدمة طلبات تعتمد عقد دفع، بطاقة ومحفظة ووهمي اختبار ينفذونه.",
    ],
    explanationEn: [
      "Liskov substitution: anywhere expecting parent, subtype must work unsurprisingly. Square inheriting rectangle breaking independent width/height expectation is classic contract break.",
      "Subtype strengthening preconditions, weakening results, or raising new errors breaks callers. Sound specialization adds capability, never subtracts parent promise.",
      "Interface segregation: client not forced into unused methods. Simple printer does not lie-implement scan/fax; separate small print/scan contracts.",
      "Dependency inversion: high-level module depends on abstraction, not concrete low-level implementation. Orders service depends on payment contract; card, wallet, test fake implement it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "خدمة تعتمد عقد دفع محقونًا.",
            "(1) دافع وهمي اختبار. (2) تابع دفع بعقد. (3) إرجاع إيصال وهمي. (4) فارغ. (5) خدمة طلبات عالية. (6) منشئ يستقبل دافعًا تجريدًا. (7) حفظ اعتماد محقون. (8) تابع إتمام شراء. (9) تفويض دفع لعقد لا تنفيذ محدد. (10) فارغ. (11) طلبات بدافع وهمي وإتمام وطباعة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Service depends on injected payment contract.",
            "(1) Fake test payer. (2) Pay method contract. (3) Return fake receipt. (4) Blank. (5) High-level orders service. (6) Constructor receives payer abstraction. (7) Store injected dependency. (8) Checkout method. (9) Delegate payment to contract not specific impl. (10) Blank. (11) Orders with fake payer checkout print.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class FakePay:\n    def pay(self, amount):\n        return f"fake paid {amount}"\n\nclass Orders:\n    def __init__(self, payer):\n        self.payer = payer\n    def checkout(self, amount):\n        return self.payer.pay(amount)\n\nprint(Orders(FakePay()).checkout(40))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "fake paid 40",
        },
      },
      {
        title: {
          ar: "كسر ليسكوف مربع",
          en: "Square Liskov break",
        },
        paragraphs: {
          ar: [
            "مستطيل عرض وارتفاع مستقلان؛ مربع يربطهما فيكسر كودًا يضبط عرضًا ويتوقع ارتفاعًا ثابتًا. وراثة شكل هندسي ليست دائمًا عقد برمجي سليم.",
          ],
          en: [
            "Rectangle width/height independent; square links them breaking code setting width expecting height fixed. Geometric inheritance is not always sound programming contract.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Rect:\n    def __init__(self,w,h): self.w=w;self.h=h\n    def area(self): return self.w*self.h\nprint(Rect(2,3).area())",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "6",
        },
      },
      {
        title: {
          ar: "واجهات صغيرة طابعة",
          en: "Small printer interfaces",
        },
        paragraphs: {
          ar: [
            "عقد طباعة وحده لطابعة بسيطة، مسح منفصل لمن يملكه؛ لا توابع كاذبة ترفع غير مدعوم في كل مكان.",
          ],
          en: [
            "Print contract alone for simple printer, scan separate for owners; no lying methods raising unsupported everywhere.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Printer:\n    def print_doc(self,d): return 'printed '+d\nprint(Printer().print_doc('report'))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "printed report",
        },
        table: {
          title: {
            ar: "قرار: مبدأ SOLID؟",
            en: "Decision: which SOLID principle?",
          },
          headers: {
            ar: ["المشكلة", "المبدأ", "الإصلاح"],
            en: ["Problem", "Principle", "Fix"],
          },
          rows: [
            {
              cellsAr: ["فرعي يكسر وعد أب", "LSP", "حفظ عقد أو لا وراثة"],
              cellsEn: [
                "Subtype breaks parent promise",
                "LSP",
                "Preserve contract or no inheritance",
              ],
            },
            {
              cellsAr: ["واجهة تجبر توابع كاذبة", "ISP", "عقود صغيرة منفصلة"],
              cellsEn: [
                "Interface forces lying methods",
                "ISP",
                "Small separate contracts",
              ],
            },
            {
              cellsAr: ["خدمة تصنع تنفيذًا خرسانيًا", "DIP", "حقن تجريد"],
              cellsEn: [
                "Service creates concrete impl",
                "DIP",
                "Inject abstraction",
              ],
            },
            {
              cellsAr: ["فئة أسباب تغيير كثيرة", "SRP", "فصل مسؤوليات"],
              cellsEn: [
                "Many change reasons",
                "SRP",
                "Separate responsibilities",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استبدال آمن وواجهات صغيرة واعتماد على عقد",
          en: "Safe substitution, small interfaces, and depending on contracts",
        },
        paragraphs: {
          ar: [
            "استبدال ليسكوف LSP: ابن يقبل حيث يتوقع أب بلا مفاجأة؛ حساب ادخار يرفض سحبًا يسمحه حساب عادي بلا توثيق يكسر كودًا يعامل حسابات موحدة. وفصل واجهات ISP: عميل لا يجبر على توابع لا يستخدمها؛ واجهة طابعة ضخمة بمسح وفاكس تجبر طابعة بسيطة على تنفيذ وهمي، فواجهات صغيرة بحسب قدرة. في الكود واجهتا طباعة ومسح منفصلتان وجهاز ينفذ حاجته فقط.",
            "وعكس اعتماد DIP: كود عالٍ يعتمد عقدًا لا تنفيذًا ملموسًا؛ خدمة طلبات تعتمد واجهة دفع لا بوابة محددة، فتستبدل بوابة وتختبر بوهمي. حقن اعتماديات يحقق عكسًا عمليًا. ومبادئ ثلاثة تحمي تغييرًا: استبدال آمن، وعقود صغيرة، واعتماد على تجريد. إفراطها طبقات بلا حاجة يبطئ فهمًا؛ طبق بقدر تغير واختبار حقيقيين في مشروعك.",
          ],
          en: [
            "Liskov substitution LSP: a child is acceptable where a parent is expected without surprise; a savings account rejecting a withdrawal an ordinary account allows without documentation breaks code treating accounts uniformly. Interface segregation ISP: a client is not forced into methods it does not use; a huge printer interface with scan and fax forces a simple printer into fake implementation, so small interfaces by capability. In the code, separate print and scan interfaces and a device implementing only its need.",
            "Dependency inversion DIP: high-level code depends on a contract, not a concrete implementation; an orders service depends on a payment interface, not a specific gateway, so the gateway swaps and tests with a fake. Dependency injection achieves inversion practically. Three principles protect change: safe substitution, small contracts, and depending on abstraction. Excess layers without need slow understanding; apply in proportion to real change and testing in your project.",
          ],
        },
        code: {
          language: "python",
          snippet: "class SimplePrinter:\n    def print_doc(self, text):\n        return f\"printed: {text}\"\n\nclass AllInOne(SimplePrinter):\n    def scan(self):\n        return \"scanned page\"\n\nprinter = SimplePrinter()  # not forced to implement scan/fax\nprint(printer.print_doc(\"invoice\"))\nprint(AllInOne().scan())",
          explanation: {
            ar: "طابعة بسيطة تنفذ طباعة فقط بلا توابع مسح وهمية، وجهاز شامل يضيف مسحًا بقدرة حقيقية.",
            en: "A simple printer implements printing only without fake scan methods, and an all-in-one adds scanning as a real capability.",
          },
          expectedOutput: "printed: invoice\nscanned page",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة شكل بلا عقد",
          en: "Mistake: shape inheritance no contract",
        },
        body: {
          ar: "LSP ينكسر مفاجأة.",
          en: "LSP breaks surprisingly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة عملاقة",
          en: "Mistake: giant interface",
        },
        body: {
          ar: "توابع كاذبة غير مدعومة.",
          en: "Lying unsupported methods.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد خرساني خفي",
          en: "Mistake: hidden concrete dependency",
        },
        body: {
          ar: "اختبار وتبديل صعبان.",
          en: "Testing/swap hard.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حقن وهمي",
          en: "Exercise: inject fake",
        },
        prompt: {
          ar: "خدمة بريد تعتمد عقد مرسل ووهمي اختبار.",
          en: "Mail service depends sender contract, test fake.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Fake:\n    def send(self,m): return 'fake '+m\nclass Alerts:\n    def __init__(self,s): self.sender=s\n    def notify(self): return self.sender.send('due')\nprint(Alerts(Fake()).notify())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فصل واجهة",
          en: "Exercise: segregate interface",
        },
        prompt: {
          ar: "طابعة وماسحة بعقدين منفصلين وكائن لكل.",
          en: "Printer/scanner separate contracts, object each.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Printer:\n    def print_doc(self): return 'print'\nclass Scanner:\n    def scan(self): return 'scan'\nprint(Printer().print_doc(),Scanner().scan())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تطبيق LSP كشف تجاوز كاسر عقد.",
      "فصل واجهة عملاقة لعقود صغيرة.",
      "عكس اعتماد بحقن تجريد.",
      "اختبار استبدال فرعي بأب.",
      "ربط SOLID باختبار وصيانة.",
    ],
    takeawaysEn: [
      "Apply LSP spotting contract-breaking override.",
      "Segregate giant interface into small contracts.",
      "Invert dependency injecting abstraction.",
      "Test subtype substitution for parent.",
      "Link SOLID to testing/maintenance.",
    ],
    glossary: [
      {
        term: "LSP",
        definition: {
          ar: "فرعي يحل محل أب بلا مفاجأة.",
          en: "Subtype substitutes parent unsurprisingly.",
        },
      },
      {
        term: "ISP",
        definition: {
          ar: "واجهات صغيرة لا تجبر كذبًا.",
          en: "Small interfaces no forced lies.",
        },
      },
      {
        term: "DIP",
        definition: {
          ar: "اعتماد على تجريد لا خرساني.",
          en: "Depend abstraction not concrete.",
        },
      },
      {
        term: "Fake",
        definition: {
          ar: "تنفيذ وهمي اختبار.",
          en: "Test fake implementation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Printer:\n    def print_doc(self,d): return 'printed '+d\nprint(Printer().print_doc('report'))",
    quiz: [
      {
        questionAr: "فرعي يرفع خطأ جديدًا مكان أب ناجح؟",
        questionEn: "Subtype raises new error where parent succeeds?",
        optionsAr: ["كسر LSP", "تخصص سليم", "SRP", "تركيب"],
        optionsEn: ["LSP break", "Sound specialization", "SRP", "Composition"],
        answer: 0,
        explanationAr: "مفاجأة مستدعٍ.",
        explanationEn: "Caller surprise.",
      },
      {
        questionAr: "طابعة بسيطة تجبر مسحًا وفاكسًا؟",
        questionEn: "Simple printer forced scan/fax?",
        optionsAr: ["LSP فقط", "كسر ISP واجهة عملاقة", "مثالي", "أمان"],
        optionsEn: [
          "LSP only",
          "ISP break giant interface",
          "Ideal",
          "Security",
        ],
        answer: 1,
        explanationAr: "عقود صغيرة.",
        explanationEn: "Small contracts.",
      },
      {
        questionAr: "خدمة طلبات تصنع CardPay داخليًا؟",
        questionEn: "Orders creates CardPay internally?",
        optionsAr: [
          "حقن سليم",
          "عقد تجريد",
          "اعتماد خرساني يكسر DIP",
          "اختبار سهل",
        ],
        optionsEn: [
          "Sound injection",
          "Abstraction contract",
          "Concrete dependency breaks DIP",
          "Easy testing",
        ],
        answer: 2,
        explanationAr: "احقن عقد دفع.",
        explanationEn: "Inject payment contract.",
      },
      {
        questionAr: "وهمي اختبار بعقد دفع يفيد؟",
        questionEn: "Test fake payment contract benefits?",
        optionsAr: [
          "إنتاج أسرع",
          "حذف أخطاء",
          "أمن مطلق",
          "اختبار بلا مال/شبكة حقيقيين",
        ],
        optionsEn: [
          "Faster production",
          "Delete errors",
          "Absolute security",
          "Test without real money/network",
        ],
        answer: 3,
        explanationAr: "DIP يمكن اختبارًا.",
        explanationEn: "DIP enables testing.",
      },
    ],
  },
  {
    slug: "dataclasses-value-objects-immutability",
    titleAr:
      "فئات بيانات (Dataclasses) وكائنات قيمة (Value Objects) وعدم قابلية تعديل",
    titleEn: "Dataclasses, value objects, and immutability",
    summaryAr:
      "بيانات منظمة بلا كود مكرر: dataclass تولد منشئًا ومقارنة وتمثيلًا، وقيمة مجمدة آمنة مشاركة.",
    summaryEn:
      "Structured data without boilerplate: dataclass generates constructor, equality, representation; frozen value safe to share.",
    duration: "70 دقيقة",
    source: "https://docs.python.org/3/library/dataclasses.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تعريف dataclass بحقول وأنواع.",
      "مقارنة كائنات قيمة بالمساواة.",
      "تجمد frozen لمنع تعديل.",
      "قيم افتراضية بـfield default_factory.",
      "تمييز كيان هوية وكائن قيمة.",
    ],
    objectivesEn: [
      "Define dataclass with typed fields.",
      "Compare value objects by equality.",
      "Freeze to prevent mutation.",
      "Defaults via field default_factory.",
      "Distinguish entity identity vs value object.",
    ],
    explanationAr: [
      "فئة بيانات (Dataclass) مزيّن @dataclass يولد __init__ و__repr__ و__eq__ من حقول معلنة بأنواع، فيختفي كود مكرر ويبقى معنى بيانات واضحًا.",
      "كائن قيمة (Value Object) يعرف بقيمه لا هويته: مبلغ 50 جنيهًا يساوي 50 جنيهًا آخر، عنوان بريدي بقيمه. كيان (Entity) له هوية مستمرة: كتاب برقم نسخة رغم تغير حالته.",
      "مجمد (Frozen) dataclass يمنع إسناد حقول بعد إنشاء ويجعله قابل تجزئة مفتاح قاموس غالبًا؛ مشاركة آمنة بلا نسخ دفاعي وخيوط تتنازع.",
      "افتراضي قابل تعديل في dataclass يحتاج field(default_factory=list) ليصنع قائمة لكل كائن؛ افتراضي قائمة مباشر ممنوع أصلًا حماية من فخ مشاركة.",
    ],
    explanationEn: [
      "@dataclass generates __init__, __repr__, __eq__ from typed declared fields, removing boilerplate and keeping data meaning clear.",
      "Value object defined by values not identity: 50-pound amount equals another 50; postal address by values. Entity has continuing identity: book copy number despite state change.",
      "Frozen dataclass prevents field assignment after creation and usually makes hashable dict key; safe sharing without defensive copies or thread contention.",
      "Mutable dataclass default needs field(default_factory=list) making list per object; direct list default forbidden protecting from sharing trap.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "dataclass كتاب بثلاثة حقول.",
            "(1) استيراد dataclass. (2) فارغ. (3) مزيّن يولد منشئًا وتمثيلًا ومقارنة. (4) فئة كتاب. (5) حقل عنوان نصي. (6) حقل مؤلف نصي. (7) حقل صفحات عدد. (8) فارغ. (9) صنع كتاب بثلاث قيم. (10) طباعة تمثيل مولد واضح.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Book dataclass three fields.",
            "(1) Import dataclass. (2) Blank. (3) Decorator generates constructor/repr/equality. (4) Book class. (5) Title string field. (6) Author string field. (7) Pages integer field. (8) Blank. (9) Make book three values. (10) Print generated clear representation.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    author: str\n    pages: int\n\nbook = Book("Python", "Sara", 300)\nprint(book)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "Book(title='Python', author='Sara', pages=300)",
        },
      },
      {
        title: {
          ar: "مساواة قيمة",
          en: "Value equality",
        },
        paragraphs: {
          ar: [
            "مبلغا 50 متساويان بـeq مولدة؛ كائنا قيمة يتبادلان بلا هوية. كيان كتاب برقم نسخة لا يساوي آخر بنفس عنوان.",
          ],
          en: [
            "Two 50 amounts equal via generated eq; value objects interchangeable without identity. Book entity copy number not equal another same title.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from dataclasses import dataclass\n@dataclass\nclass Money:\n    amount:int\nprint(Money(50)==Money(50))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "True",
        },
      },
      {
        title: {
          ar: "مجمد آمن",
          en: "Frozen safe",
        },
        paragraphs: {
          ar: [
            "محاولة تعديل مبلغ مجمد ترفع FrozenInstanceError؛ عملية حسابية تصنع مبلغًا جديدًا بدل تعديل مشترك.",
          ],
          en: [
            "Mutating frozen amount raises FrozenInstanceError; arithmetic makes new amount instead of modifying shared.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Money:\n    amount:int\nm=Money(50)\nprint(Money(m.amount+10))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Money(amount=60)",
        },
        table: {
          title: {
            ar: "قرار: كيان أم قيمة؟",
            en: "Decision: entity or value?",
          },
          headers: {
            ar: ["المفهوم", "النوع", "لماذا"],
            en: ["Concept", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["مبلغ مال", "قيمة مجمدة", "مساواة بقيمة"],
              cellsEn: ["Money amount", "Frozen value", "Equality by value"],
            },
            {
              cellsAr: ["نسخة كتاب برقم", "كيان", "هوية مستمرة"],
              cellsEn: ["Book copy numbered", "Entity", "Continuing identity"],
            },
            {
              cellsAr: ["عنوان بريدي", "قيمة", "حقول تعرفه"],
              cellsEn: ["Postal address", "Value", "Fields define it"],
            },
            {
              cellsAr: ["حساب مستخدم", "كيان", "هوية وحالة متغيرة"],
              cellsEn: ["User account", "Entity", "Identity changing state"],
            },
          ],
        },
      },
      {
        title: {
          ar: "كائن قيمة غير قابل تعديل بمساواة بالمحتوى",
          en: "Immutable value object with equality by content",
        },
        paragraphs: {
          ar: [
            "كائن قيمة يعرّف بمحتواه لا هوية: مبلغ بعملة أو نقطة إحداثيات أو فترة تاريخ؛ مبلغا خمسين جنيهًا متساويان ولو كائنين مختلفين. فئة بيانات dataclass تولد منشئًا ومساواة وتمثيلًا من تعريف حقول، وتجميد frozen يجعلها غير قابلة تعديل فيصلح مفتاح قاموس وعنصر مجموعة. في الكود مبلغ مجمد ومساواة محتوى ومحاولة تعديل مرفوضة؛ عدم قابلية تعديل يلغي أخطاء مشاركة وتعديل مفاجئ عبر مرجع آخر.",
            "وكيان بهوية كطلب ومستخدم يتتبع برقم ولو تغيرت بياناته، فمساواته بهوية لا محتوى كامل. خلط نوعين يفسد مقارنات ومجموعات. وحقول افتراضية قابلة تعديل في dataclass بحقل مصنع default_factory لا قائمة مشتركة. وعمليات على كائن قيمة ترجع كائنًا جديدًا كجمع مبلغين بعملة واحدة ورفض عملتين مختلفتين. نمذجة قيمة صارمة تمنع أخطاء مال وتواريخ شائعة.",
          ],
          en: [
            "A value object is defined by its content, not identity: an amount with currency, a coordinate point, or a date period; two fifty-pound amounts are equal though different objects. A dataclass generates constructor, equality, and representation from field definitions, and frozen makes it immutable, fit as a dictionary key and set element. In the code, a frozen amount, content equality, and a rejected modification attempt; immutability eliminates sharing errors and surprise modification through another reference.",
            "An entity with identity like an order and user is tracked by number even if its data changes, so its equality is by identity, not full content. Mixing the two kinds corrupts comparisons and sets. Mutable default fields in a dataclass use default_factory, not a shared list. Operations on a value object return a new object, like adding two amounts in one currency and rejecting two different currencies. Strict value modeling prevents common money and date errors.",
          ],
        },
        code: {
          language: "python",
          snippet: "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Money:\n    amount: float\n    currency: str = \"EGP\"\n    def __add__(self, other):\n        if self.currency != other.currency:\n            raise ValueError(\"currency mismatch\")\n        return Money(self.amount + other.amount, self.currency)\n\na, b = Money(50), Money(50)\nprint(\"equal by content:\", a == b)\nprint(\"sum:\", a + Money(20))\ntry:\n    a.amount = 999\nexcept Exception as e:\n    print(\"immutable:\", type(e).__name__)",
          explanation: {
            ar: "مبلغ مجمد يساوي نظيره بمحتوى ويجمع لكائن جديد ويرفض تعديلًا، فأخطاء مشاركة مال تنعدم.",
            en: "A frozen amount equals its counterpart by content, adds to a new object, and rejects modification, so money-sharing errors vanish.",
          },
          expectedOutput: "equal by content: True\nsum: Money(amount=70, currency='EGP')\nimmutable: FrozenInstanceError",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراضي قائمة مباشر",
          en: "Mistake: direct list default",
        },
        body: {
          ar: "مشاركة فخ أو منع dataclass.",
          en: "Sharing trap or dataclass forbids.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل قيمة مشتركة",
          en: "Mistake: mutating shared value",
        },
        body: {
          ar: "أثر بعيد مفاجئ.",
          en: "Surprising distant effect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساواة كيان بعنوان فقط",
          en: "Mistake: entity equality by title only",
        },
        body: {
          ar: "نسختان تندمجان خطأ.",
          en: "Two copies wrongly merge.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وتصميم: الكائنات غير القابلة للتغيير تمنع عبثًا صامتًا",
          "en": "Security and design: immutable objects prevent silent tampering"
        },
        "body": {
          "ar": "كائن إعدادات أو صلاحيات قابل للتعديل يمر عبر طبقات كثيرة قد يغيّره مكوّن بعيد فتتغير قرارات أمنية دون أثر واضح. جعل كائنات القيمة غير قابلة للتغيير بعد إنشائها يعني أن أي تعديل يصنع نسخة جديدة صريحة تُراجع وتُسجّل. الثبات هنا ليس ذوقًا برمجيًا بل حدّ أمني: ما لا يتغير لا يُعبث به خفية.",
          "en": "A mutable settings or permissions object passing through many layers may be changed by a distant component, altering security decisions with no clear trace. Making value objects immutable after creation means any change produces an explicit new copy that can be reviewed and logged. Immutability here is not programming taste but a security boundary: what cannot change cannot be tampered with silently."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نقطة مجمدة",
          en: "Exercise: frozen point",
        },
        prompt: {
          ar: "dataclass نقطة مجمدة ومساواة نقطتين.",
          en: "Frozen point dataclass, equality two points.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Point:\n    x:int;y:int\nprint(Point(1,2)==Point(1,2))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسوم factory",
          en: "Exercise: tags factory",
        },
        prompt: {
          ar: "كتاب dataclass بوسوم default_factory وكائنان مستقلان.",
          en: "Book dataclass tags default_factory, independent objects.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "from dataclasses import dataclass,field\n@dataclass\nclass Book:\n    title:str\n    tags:list=field(default_factory=list)\na=Book('A');b=Book('B');a.tags.append('x');print(b.tags)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف dataclass بحقول وأنواع.",
      "مقارنة كائنات قيمة بالمساواة.",
      "تجمد frozen لمنع تعديل.",
      "قيم افتراضية بـfield default_factory.",
      "تمييز كيان هوية وكائن قيمة.",
    ],
    takeawaysEn: [
      "Define dataclass with typed fields.",
      "Compare value objects by equality.",
      "Freeze to prevent mutation.",
      "Defaults via field default_factory.",
      "Distinguish entity identity vs value object.",
    ],
    glossary: [
      {
        term: "Dataclass",
        definition: {
          ar: "فئة بيانات مولدة كود مكرر.",
          en: "Generated-boilerplate data class.",
        },
      },
      {
        term: "Value object",
        definition: {
          ar: "كائن يعرف بقيمه.",
          en: "Defined by values.",
        },
      },
      {
        term: "Entity",
        definition: {
          ar: "كيان بهوية مستمرة.",
          en: "Continuing identity.",
        },
      },
      {
        term: "Frozen",
        definition: {
          ar: "مجمد منع تعديل حقول.",
          en: "Mutation prevented.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Money:\n    amount:int\nm=Money(50)\nprint(Money(m.amount+10))",
    quiz: [
      {
        questionAr: "Money(50)==Money(50) بـdataclass؟",
        questionEn: "Money(50)==Money(50) dataclass?",
        optionsAr: ["True مساواة قيمة مولدة", "False هوية فقط", "خطأ", "None"],
        optionsEn: [
          "True generated value equality",
          "False identity only",
          "Error",
          "None",
        ],
        answer: 0,
        explanationAr: "eq تقارن حقولًا.",
        explanationEn: "eq compares fields.",
      },
      {
        questionAr: "تعديل حقل frozen؟",
        questionEn: "Mutate frozen field?",
        optionsAr: [
          "ينجح صامتًا",
          "FrozenInstanceError",
          "يحذف كائنًا",
          "ينسخ كائنًا",
        ],
        optionsEn: [
          "Succeeds silently",
          "FrozenInstanceError",
          "Deletes object",
          "Copies object",
        ],
        answer: 1,
        explanationAr: "مجمد حماية.",
        explanationEn: "Frozen protection.",
      },
      {
        questionAr: "وسوم dataclass افتراضية؟",
        questionEn: "Dataclass tags default?",
        optionsAr: [
          "tags=[] مباشر",
          "tags=None دائمًا بلا تحويل",
          "field(default_factory=list)",
          "متغير عالمي",
        ],
        optionsEn: [
          "Direct tags=[]",
          "tags=None never convert",
          "field(default_factory=list)",
          "Global variable",
        ],
        answer: 2,
        explanationAr: "قائمة لكل كائن.",
        explanationEn: "List per object.",
      },
      {
        questionAr: "نسختا كتاب نفس عنوان رقمان مختلفان؟",
        questionEn: "Two book copies same title different numbers?",
        optionsAr: ["قيمة واحدة", "كائن واحد", "خطأ", "كيانان مختلفان هوية"],
        optionsEn: [
          "One value",
          "One object",
          "Error",
          "Different entities by identity",
        ],
        answer: 3,
        explanationAr: "هوية نسخة تميز.",
        explanationEn: "Copy identity distinguishes.",
      },
    ],
  },
  {
    slug: "dunder-equality-hash-repr",
    titleAr: "توابع خاصة (Dunder): تمثيل ومساواة وتجزئة وترتيب وحاويات",
    titleEn: "Dunder methods: repr, equality, hash, ordering, containers",
    summaryAr:
      "كائن يتصرف كقيمة Python أصيلة: __repr__ واضح، __eq__ و__hash__ متسقان، ترتيب وحجم وتكرار عند معنى.",
    summaryEn:
      "Object behaving like native Python value: clear __repr__, consistent __eq__/__hash__, ordering/length/iteration when meaningful.",
    duration: "80 دقيقة",
    source: "https://docs.python.org/3/reference/datamodel.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "كتابة __repr__ تشخيصي و__str__ ودي.",
      "مساواة وتجزئة متسقتان لقيمة.",
      "ترتيب __lt__ عند معنى طبيعي.",
      "حجم وتكرار __len__/__iter__.",
      "تجنب مساواة أنواع غريبة مفاجئة.",
    ],
    objectivesEn: [
      "Write diagnostic __repr__, friendly __str__.",
      "Consistent equality/hash for value.",
      "Ordering __lt__ when natural.",
      "Length/iteration __len__/__iter__.",
      "Avoid surprising foreign-type equality.",
    ],
    explanationAr: [
      "توابع خاصة (Dunder Methods) أسماء بمحاطة شرطتين سفليتين يستدعيها Python لعمليات: __repr__ تمثيل تشخيصي للمطور، __str__ نص ودي للمستخدم، __len__ لحجم، __iter__ لتكرار.",
      "مساواة __eq__ وتجزئة __hash__ عقد: متساويان يجب نفس تجزئة، وإلا قاموس ومجموعة يضيعان كائنًا. قيمة مجمدة قابلة تجزئة؛ كائن قابل تعديل بمساواة قيمة خطر مفتاح.",
      "مقارنة نوع غريب ترجع NotImplemented لا False كاذبة دائمًا، فيجرب Python الطرف الآخر ثم يحسم. ترتيب __lt__ فقط إن ترتيب طبيعي واحد واضح كمبلغ.",
      "حاوية مكتبة __len__ عدد كتب و__iter__ تكرار عليها يجعلها Pythonية: len(lib) وfor book in lib. لا تضف سحرًا بلا معنى يفاجئ قارئًا.",
    ],
    explanationEn: [
      "Dunder methods double-underscore names Python calls for operations: __repr__ developer diagnostic, __str__ user friendly, __len__ size, __iter__ iteration.",
      "Equality __eq__ and hash __hash__ contract: equal objects must same hash, else dict/set lose object. Frozen value hashable; mutable value-equality object risky key.",
      "Foreign-type comparison returns NotImplemented not always lying False, Python tries other side then decides. Ordering __lt__ only if one clear natural order like amount.",
      "Library container __len__ book count and __iter__ iteration make it Pythonic: len(lib), for book in lib. Add no meaningless magic surprising readers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "repr ومساواة مبلغ.",
            "(1) فئة مبلغ. (2) منشئ بمبلغ. (3) حفظ مبلغ. (4) تابع تمثيل تشخيصي. (5) نص يعيد بناء كائن تقريبًا. (6) تابع مساواة بطرف آخر. (7) نفس نوع ومبلغ متساوٍ. (8) فارغ. (9) طباعة تمثيل ومساواة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Money repr and equality.",
            "(1) Money class. (2) Constructor amount. (3) Store amount. (4) Diagnostic repr method. (5) Text roughly recreating object. (6) Equality method other side. (7) Same type and equal amount. (8) Blank. (9) Print repr and equality.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Money:\n    def __init__(self, amount):\n        self.amount = amount\n    def __repr__(self):\n        return f"Money({self.amount})"\n    def __eq__(self, other):\n        return isinstance(other, Money) and self.amount == other.amount\n\nprint(Money(50), Money(50) == Money(50))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "Money(50) True",
        },
      },
      {
        title: {
          ar: "تجزئة متسقة",
          en: "Consistent hash",
        },
        paragraphs: {
          ar: [
            "مبلغ مجمد تجزئته من مبلغه، متساويان بنفس تجزئة فيصلح مفتاح قاموس ومجموعة بلا ضياع.",
          ],
          en: [
            "Frozen amount hash from amount; equals same hash, works dict/set key without loss.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Money:\n    def __init__(self,a): self.amount=a\n    def __eq__(self,o): return isinstance(o,Money) and self.amount==o.amount\n    def __hash__(self): return hash(self.amount)\nprint(len({Money(50),Money(50)}))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "1",
        },
      },
      {
        title: {
          ar: "حاوية مكتبة",
          en: "Library container",
        },
        paragraphs: {
          ar: [
            "len وfor على مكتبة مباشرة عبر __len__ و__iter__؛ واجهة Pythonية مألوفة بلا كشف قائمة داخلية قابلة تعديل.",
          ],
          en: [
            "len and for directly on library via __len__/__iter__; familiar Pythonic interface without exposing mutable internal list.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Library:\n    def __init__(self,books): self._books=list(books)\n    def __len__(self): return len(self._books)\n    def __iter__(self): return iter(self._books)\nlib=Library(['A','B']);print(len(lib),list(lib))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "2 ['A', 'B']",
        },
        table: {
          title: {
            ar: "قرار: تابع خاص؟",
            en: "Decision: which dunder?",
          },
          headers: {
            ar: ["الحاجة", "التابع", "مثال"],
            en: ["Need", "Method", "Example"],
          },
          rows: [
            {
              cellsAr: ["تشخيص مطور", "__repr__", "Money(50)"],
              cellsEn: ["Developer diagnostic", "__repr__", "Money(50)"],
            },
            {
              cellsAr: ["نص مستخدم", "__str__", "50 جنيهًا"],
              cellsEn: ["User text", "__str__", "50 pounds"],
            },
            {
              cellsAr: ["مفتاح قاموس قيمة", "__eq__+__hash__", "مبلغ مجمد"],
              cellsEn: ["Dict key value", "__eq__+__hash__", "Frozen amount"],
            },
            {
              cellsAr: ["تكرار حاوية", "__iter__", "for book in lib"],
              cellsEn: ["Container iteration", "__iter__", "for book in lib"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مساواة وتجزئة متسقتان وتمثيل يفيد تشخيصًا",
          en: "Consistent equality and hash, and a representation aiding diagnosis",
        },
        paragraphs: {
          ar: [
            "توابع خاصة dunder تربط فئتك ببايثون: تمثيل __repr__ لتشخيص مطور يعيد بناء كائن تقريبًا، ونص __str__ لعرض مستخدم، ومساواة __eq__ بمحتوى أو هوية بحسب نوع، وتجزئة __hash__ متسقة مع مساواة: متساويان يجب تجزئة واحدة وإلا ضاعا في مجموعة وقاموس. في الكود نقطة بمساواة وتجزئة وتمثيل؛ مجموعة تزيل مكرر محتوى. كائن قابل تعديل بتجزئة محتوى خطر: تعديله داخل مجموعة يجعله غير قابل عثور.",
            "وترتيب __lt__ لفرز طبيعي بمعنى مجال، وحاويات __len__ و__iter__ و__contains__ لفئة مجموعة مخصصة تعمل مع أدوات بايثون. ولا تعرّف كل dunder استعراضًا؛ عرّف ما يستخدمه كودك فعلًا بمعنى واضح واختبار. ومساواة بنوع آخر ترجع NotImplemented أو False بأدب لا تنهار. بروتوكولات بايثون تجعل فئتك مواطنًا طبيعيًا في لغة لا جزيرة غريبة.",
          ],
          en: [
            "Dunder methods connect your class to Python: __repr__ for developer diagnosis approximately rebuilding the object, __str__ for user display, __eq__ equality by content or identity according to kind, and __hash__ consistent with equality: equal objects must hash the same or they get lost in a set and dictionary. In the code, a point with equality, hash, and representation; a set removes content duplicates. A mutable object with content hash is dangerous: modifying it inside a set makes it unfindable.",
            "Ordering __lt__ for natural sorting with domain meaning, and containers __len__, __iter__, and __contains__ for a custom collection class working with Python tools. Do not define every dunder for show; define what your code actually uses with clear meaning and tests. Equality with another type returns NotImplemented or False politely, not crashing. Python protocols make your class a natural citizen of the language, not a strange island.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __repr__(self):\n        return f\"Point({self.x}, {self.y})\"\n    def __eq__(self, other):\n        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)\n    def __hash__(self):\n        return hash((self.x, self.y))\n\npts = {Point(1, 2), Point(1, 2), Point(3, 4)}\nprint(sorted(pts, key=lambda p: (p.x, p.y)))\nprint(\"unique points:\", len(pts))",
          explanation: {
            ar: "نقطة بمساواة وتجزئة محتوى متسقتين تزيل مجموعة مكررها، وتمثيل واضح يفيد تشخيصًا في سجلات.",
            en: "A point with consistent content equality and hash has its duplicate removed by a set, and a clear representation aids log diagnosis.",
          },
          expectedOutput: "[Point(1, 2), Point(3, 4)]\nunique points: 2",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: eq بلا hash متسق",
          en: "Mistake: eq without consistent hash",
        },
        body: {
          ar: "قاموس يضيع كائنًا.",
          en: "Dict loses object.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: repr غامض عنوان ذاكرة",
          en: "Mistake: vague memory-address repr",
        },
        body: {
          ar: "تشخيص أعمى.",
          en: "Blind diagnosis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سحر بلا معنى",
          en: "Mistake: meaningless magic",
        },
        body: {
          ar: "قارئ مفاجأ بسلوك.",
          en: "Reader surprised behavior.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نقطة repr/eq",
          en: "Exercise: point repr/eq",
        },
        prompt: {
          ar: "نقطة بتمثيل ومساواة وتجزئة.",
          en: "Point repr, equality, hash.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Point:\n    def __init__(self,x,y): self.x=x;self.y=y\n    def __repr__(self): return f'Point({self.x},{self.y})'\n    def __eq__(self,o): return isinstance(o,Point) and (self.x,self.y)==(o.x,o.y)\n    def __hash__(self): return hash((self.x,self.y))\nprint(Point(1,2),Point(1,2)==Point(1,2))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حاوية رف",
          en: "Exercise: shelf container",
        },
        prompt: {
          ar: "رف كتب len وتكرار.",
          en: "Book shelf len and iteration.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Shelf:\n    def __init__(self,b): self._b=list(b)\n    def __len__(self): return len(self._b)\n    def __iter__(self): return iter(self._b)\ns=Shelf(['A']);print(len(s),list(s))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كتابة __repr__ تشخيصي و__str__ ودي.",
      "مساواة وتجزئة متسقتان لقيمة.",
      "ترتيب __lt__ عند معنى طبيعي.",
      "حجم وتكرار __len__/__iter__.",
      "تجنب مساواة أنواع غريبة مفاجئة.",
    ],
    takeawaysEn: [
      "Write diagnostic __repr__, friendly __str__.",
      "Consistent equality/hash for value.",
      "Ordering __lt__ when natural.",
      "Length/iteration __len__/__iter__.",
      "Avoid surprising foreign-type equality.",
    ],
    glossary: [
      {
        term: "Dunder method",
        definition: {
          ar: "تابع خاص بشرطتين سفليتين.",
          en: "Double-underscore special method.",
        },
      },
      {
        term: "__repr__",
        definition: {
          ar: "تمثيل تشخيصي مطور.",
          en: "Developer diagnostic representation.",
        },
      },
      {
        term: "__hash__",
        definition: {
          ar: "تجزئة مفتاح قاموس/مجموعة.",
          en: "Dict/set key hash.",
        },
      },
      {
        term: "NotImplemented",
        definition: {
          ar: "إشارة تجربة طرف آخر مقارنة.",
          en: "Try other side comparison.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Library:\n    def __init__(self,books): self._books=list(books)\n    def __len__(self): return len(self._books)\n    def __iter__(self): return iter(self._books)\nlib=Library(['A','B']);print(len(lib),list(lib))",
    quiz: [
      {
        questionAr: "متساويان بتجزئة مختلفة؟",
        questionEn: "Equal objects different hash?",
        optionsAr: ["كسر عقد قاموس/مجموعة", "مثالي", "أسرع", "مطلوب"],
        optionsEn: ["Breaks dict/set contract", "Ideal", "Faster", "Required"],
        answer: 0,
        explanationAr: "متساويان نفس تجزئة.",
        explanationEn: "Equals same hash.",
      },
      {
        questionAr: "__repr__ هدفه؟",
        questionEn: "__repr__ purpose?",
        optionsAr: ["زينة مستخدم فقط", "تشخيص مطور واضح", "تشفير", "حفظ قاعدة"],
        optionsEn: [
          "User decoration only",
          "Clear developer diagnostic",
          "Encryption",
          "DB storage",
        ],
        answer: 1,
        explanationAr: "يعيد بناء تقريبًا.",
        explanationEn: "Roughly recreates.",
      },
      {
        questionAr: "len(lib) يستدعي؟",
        questionEn: "len(lib) calls?",
        optionsAr: ["__repr__", "__eq__", "__len__", "__init__"],
        optionsEn: ["__repr__", "__eq__", "__len__", "__init__"],
        answer: 2,
        explanationAr: "تابع حجم خاص.",
        explanationEn: "Length dunder.",
      },
      {
        questionAr: "مقارنة مبلغ بنص؟",
        questionEn: "Compare money with text?",
        optionsAr: [
          "True دائمًا",
          "حذف مبلغ",
          "تحويل صامت",
          "NotImplemented أو False بأمان لا مساواة كاذبة",
        ],
        optionsEn: [
          "Always True",
          "Delete money",
          "Silent conversion",
          "NotImplemented or safe False, no false equality",
        ],
        answer: 3,
        explanationAr: "نوع غريب لا يساوي.",
        explanationEn: "Foreign type not equal.",
      },
    ],
  },
  {
    slug: "exceptions-lifecycle-context-managers",
    titleAr: "استثناءات مخصصة ودورة حياة كائن ومديرو سياق (Context Managers)",
    titleEn: "Custom exceptions, object lifecycle, and context managers",
    summaryAr:
      "أخطاء مجال واضحة، موارد تُغلق حتمًا بـwith، وحالة كائن انتقالات صالحة فقط من إعارة لإرجاع.",
    summaryEn:
      "Clear domain errors, resources closed deterministically with with, object state only valid transitions borrow to return.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/errors.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تعريف استثناء مجال مخصص.",
      "رفع ومعالجة عند حدود مناسبة.",
      "مدير سياق __enter__/__exit__.",
      "انتقالات حالة صالحة فقط.",
      "تنظيف مورد حتى عند استثناء.",
    ],
    objectivesEn: [
      "Define custom domain exception.",
      "Raise/handle at suitable boundaries.",
      "Context manager __enter__/__exit__.",
      "Only valid state transitions.",
      "Clean resource even on exception.",
    ],
    explanationAr: [
      "استثناء مخصص (Custom Exception) مثل BookUnavailableError يسمي خطأ مجالًا فيعالجه مستدعٍ بدقة بدل نصوص أو Exception عام يبتلع كل شيء.",
      "ارفع استثناء حيث قاعدة تنكسر، وعالجه حيث قرار يمكن: واجهة تعرض رسالة، خدمة تجرب بديلًا. ابتلاع صامت يخفي فسادًا ويصعب تشخيصًا.",
      "مدير سياق (Context Manager) بـwith يضمن إغلاق ملف/اتصال/قفل حتى عند استثناء: __enter__ يفتح و__exit__ ينظف دائمًا. مورد بلا إغلاق تسرب يتراكم.",
      "دورة حياة كائن انتقالات حالة: متاح→معار→متاح، لا إرجاع متاح ولا إعارة معار. توابع تحرس انتقالات واستثناء مجال يرفض غير صالح.",
    ],
    explanationEn: [
      "Custom exception like BookUnavailableError names domain error so caller handles precisely instead of strings or generic Exception swallowing everything.",
      "Raise where rule breaks, handle where decision possible: UI shows message, service tries alternative. Silent swallowing hides corruption, hardens diagnosis.",
      "Context manager with guarantees file/connection/lock closure even on exception: __enter__ opens, __exit__ always cleans. Unclosed resource leak accumulates.",
      "Object lifecycle state transitions: available→borrowed→available, no returning available or borrowing borrowed. Methods guard transitions, domain exception rejects invalid.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "استثناء كتاب غير متاح.",
            "(1) استثناء مجال يرث Exception. (2) لا محتوى إضافي بعد. (3) فارغ. (4) فئة كتاب. (5) منشئ كتاب. (6) كتاب غير متاح ابتداءً مثالًا. (7) تابع إعارة. (8) فحص عدم إتاحة. (9) رفع استثناء مجال برسالة. (10) فارغ. (11) محاولة إعارة محروسة. (12) صنع كتاب وإعارة. (13) معالجة استثناء محدد. (14) طباعة رسالة خطأ.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Book unavailable exception.",
            "(1) Domain exception inherits Exception. (2) No extra content yet. (3) Blank. (4) Book class. (5) Book constructor. (6) Book initially unavailable example. (7) Borrow method. (8) Check unavailable. (9) Raise domain exception message. (10) Blank. (11) Guarded borrow attempt. (12) Make book and borrow. (13) Handle specific exception. (14) Print error message.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class BookUnavailableError(Exception):\n    pass\n\nclass Book:\n    def __init__(self):\n        self.available = False\n    def borrow(self):\n        if not self.available:\n            raise BookUnavailableError("already borrowed")\n\ntry:\n    Book().borrow()\nexcept BookUnavailableError as e:\n    print(e)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "already borrowed",
        },
      },
      {
        title: {
          ar: "مدير سياق ملف",
          en: "File context manager",
        },
        paragraphs: {
          ar: [
            "with open يغلق ملفًا حتى إن رفع كود داخله؛ تنظيف حتمي لا يعتمد ذاكرة مبرمج في كل مسار.",
          ],
          en: [
            "with open closes file even if inner code raises; deterministic cleanup not depending programmer memory every path.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "with open('/tmp/sanad_oop.txt','w') as f:\n    f.write('hello')\nprint(open('/tmp/sanad_oop.txt').read())",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "hello",
        },
      },
      {
        title: {
          ar: "انتقالات حالة",
          en: "State transitions",
        },
        paragraphs: {
          ar: [
            "إرجاع كتاب متاح أصلًا خطأ مجال؛ حالة آلة صغيرة بتوابع تحرس كل انتقال تمنع عبث ترتيب عمليات.",
          ],
          en: [
            "Returning already available book domain error; small state machine methods guarding each transition prevents operation-order nonsense.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def __init__(self): self.available=True\n    def return_book(self):\n        if self.available: raise ValueError('not borrowed')\n        self.available=True\ntry:\n    Book().return_book()\nexcept ValueError as e:\n    print(e)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "not borrowed",
        },
        table: {
          title: {
            ar: "قرار: معالجة استثناء أين؟",
            en: "Decision: handle exception where?",
          },
          headers: {
            ar: ["المكان", "الإجراء", "لماذا"],
            en: ["Place", "Action", "Why"],
          },
          rows: [
            {
              cellsAr: ["قاعدة مجال تنكسر", "ارفع مخصصًا", "تسمية دقيقة"],
              cellsEn: ["Domain rule breaks", "Raise custom", "Precise naming"],
            },
            {
              cellsAr: ["واجهة مستخدم", "رسالة وديعة", "قرار عرض"],
              cellsEn: [
                "User interface",
                "Friendly message",
                "Display decision",
              ],
            },
            {
              cellsAr: ["خدمة بديل متاح", "تجربة بديل", "قرار تعافٍ"],
              cellsEn: [
                "Alternative available",
                "Try alternative",
                "Recovery decision",
              ],
            },
            {
              cellsAr: ["لا قرار ممكن", "دع يصعد", "لا ابتلاع صامت"],
              cellsEn: [
                "No decision possible",
                "Let propagate",
                "No silent swallow",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استثناء مجال برسالة ومدير سياق يغلق موردًا دائمًا",
          en: "Domain exception with message and context manager always closing a resource",
        },
        paragraphs: {
          ar: [
            "استثناء مخصص لمجال كرصيد غير كافٍ أو طلب غير صالح يحمل معنى وبيانات، فيلتقطه كود أعلى ويعرض رسالة مناسبة بدل نص خطأ عام. وراثة من ValueError أو Exception بحسب دلالة، ورسالة بسياق قيم لا سرية. في الكود سحب يرفع استثناء مجال والتقاط محدد؛ لا تلتقط كل شيء وتبتلع صامتًا فتخفي عطلًا حقيقيًا. استثناء لظرف استثنائي لا تدفق عادي متوقع كبحث لا نتيجة.",
            "ومدير سياق with يضمن إغلاق ملف واتصال وقفل حتى عند استثناء، بدخول وخروج معرفين. دورة حياة كائن موارد: فتح صريح وإغلاق مضمون خير من اعتماد جامع قمامة وتوقيت مجهول. في الكود مدير جلسة يطبع فتحًا وإغلاقًا رغم خطأ داخل؛ ضمان إغلاق يمنع تسرب اتصالات ينهك نظامًا ببطء. موارد نادرة تحرر حتميًا لا أملًا.",
          ],
          en: [
            "A custom domain exception like insufficient balance or invalid order carries meaning and data, so higher code catches it and shows a suitable message instead of generic error text. Inherit from ValueError or Exception by semantics, with a message containing value context, not secrets. In the code, withdrawal raises a domain exception with specific catching; do not catch everything and swallow silently, hiding a real fault. Exceptions are for exceptional circumstances, not normal expected flow like a search with no result.",
            "A with context manager guarantees closing a file, connection, and lock even on exception, with defined entry and exit. Resource object lifecycle: explicit opening and guaranteed closing beat relying on garbage collection and unknown timing. In the code, a session manager prints opening and closing despite an inner error; guaranteed closing prevents connection leaks slowly exhausting a system. Scarce resources are released deterministically, not hopefully.",
          ],
        },
        code: {
          language: "python",
          snippet: "class InsufficientFunds(Exception):\n    pass\n\nclass Session:\n    def __enter__(self):\n        print(\"session opened\")\n        return self\n    def __exit__(self, *exc):\n        print(\"session closed (always)\")\n        return False\n\ntry:\n    with Session():\n        raise InsufficientFunds(\"balance 70 < withdraw 100\")\nexcept InsufficientFunds as e:\n    print(\"domain error:\", e)",
          explanation: {
            ar: "مدير سياق يغلق جلسة رغم استثناء مجال، واستثناء مخصص برسالة قيم يلتقط تحديدًا لا ابتلاعًا عامًا.",
            en: "A context manager closes the session despite a domain exception, and a custom exception with value message is caught specifically, not generally swallowed.",
          },
          expectedOutput: "session opened\nsession closed (always)\ndomain error: balance 70 < withdraw 100",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ابتلاع Exception صامت",
          en: "Mistake: silently swallowing Exception",
        },
        body: {
          ar: "فساد مخفي.",
          en: "Hidden corruption.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مورد بلا with",
          en: "Mistake: resource without with",
        },
        body: {
          ar: "تسرب إغلاق.",
          en: "Closure leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتقال حالة بلا حارس",
          en: "Mistake: unguarded state transition",
        },
        body: {
          ar: "حالة عبثية.",
          en: "Nonsense state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استثناء رصيد",
          en: "Exercise: balance exception",
        },
        prompt: {
          ar: "حساب سحب فوق رصيد باستثناء مخصص.",
          en: "Account withdraw over balance custom exception.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class InsufficientFunds(Exception): pass\nclass Account:\n    def __init__(self,b): self.balance=b\n    def withdraw(self,a):\n        if a>self.balance: raise InsufficientFunds('low')\n        self.balance-=a\ntry:\n    Account(10).withdraw(20)\nexcept InsufficientFunds as e: print(e)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مدير سياق قفل",
          en: "Exercise: lock context manager",
        },
        prompt: {
          ar: "مدير سياق بسيط يطبع فتحًا وإغلاقًا حتى مع خطأ.",
          en: "Simple context manager prints open/close even on error.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Guard:\n    def __enter__(self): print('open');return self\n    def __exit__(self,*a): print('close')\nwith Guard(): print('work')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف استثناء مجال مخصص.",
      "رفع ومعالجة عند حدود مناسبة.",
      "مدير سياق __enter__/__exit__.",
      "انتقالات حالة صالحة فقط.",
      "تنظيف مورد حتى عند استثناء.",
    ],
    takeawaysEn: [
      "Define custom domain exception.",
      "Raise/handle at suitable boundaries.",
      "Context manager __enter__/__exit__.",
      "Only valid state transitions.",
      "Clean resource even on exception.",
    ],
    glossary: [
      {
        term: "Custom exception",
        definition: {
          ar: "استثناء مجال مسمى.",
          en: "Named domain exception.",
        },
      },
      {
        term: "Context manager",
        definition: {
          ar: "مدير مورد بـwith تنظيف حتمي.",
          en: "with resource deterministic cleanup.",
        },
      },
      {
        term: "State transition",
        definition: {
          ar: "انتقال حالة صالح.",
          en: "Valid state change.",
        },
      },
      {
        term: "Propagate",
        definition: {
          ar: "صعود استثناء لمعالج أعلى.",
          en: "Exception rising to higher handler.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Book:\n    def __init__(self): self.available=True\n    def return_book(self):\n        if self.available: raise ValueError('not borrowed')\n        self.available=True\ntry:\n    Book().return_book()\nexcept ValueError as e:\n    print(e)",
    quiz: [
      {
        questionAr: "إعارة كتاب معار؟",
        questionEn: "Borrow borrowed book?",
        optionsAr: [
          "استثناء مجال محدد",
          "نجاح صامت",
          "حذف كتاب",
          "إرجاع None دائمًا بلا إشارة",
        ],
        optionsEn: [
          "Specific domain exception",
          "Silent success",
          "Delete book",
          "Always None no signal",
        ],
        answer: 0,
        explanationAr: "قاعدة انتقال تنكسر.",
        explanationEn: "Transition rule breaks.",
      },
      {
        questionAr: "with ملف واستثناء داخله؟",
        questionEn: "with file, exception inside?",
        optionsAr: [
          "يبقى مفتوحًا",
          "يغلق ملفًا حتمًا",
          "يحذف ملفًا",
          "يبتلع خطأ دائمًا",
        ],
        optionsEn: [
          "Stays open",
          "File closes deterministically",
          "Deletes file",
          "Always swallows error",
        ],
        answer: 1,
        explanationAr: "__exit__ ينظف.",
        explanationEn: "__exit__ cleans.",
      },
      {
        questionAr: "ابتلاع Exception بلا سجل؟",
        questionEn: "Swallow Exception no log?",
        optionsAr: ["موثوقية قصوى", "أمان", "فساد مخفي تشخيص صعب", "مطلوب"],
        optionsEn: [
          "Peak reliability",
          "Security",
          "Hidden corruption hard diagnosis",
          "Required",
        ],
        answer: 2,
        explanationAr: "عالج أو دع يصعد.",
        explanationEn: "Handle or propagate.",
      },
      {
        questionAr: "معالجة استثناء أنسب؟",
        questionEn: "Best exception handling place?",
        optionsAr: ["كل سطر", "لا مكان أبدًا", "داخل منشئ فقط", "حيث قرار ممكن"],
        optionsEn: [
          "Every line",
          "Nowhere ever",
          "Constructor only",
          "Where decision possible",
        ],
        answer: 3,
        explanationAr: "ارفع قاعدة وعالج قرارًا.",
        explanationEn: "Raise rule, handle decision.",
      },
    ],
  },
  {
    slug: "generics-typing-protocols-advanced",
    titleAr: "أنواع عامة (Generics) وتلميحات أنواع متقدمة وحاوية آمنة نوعيًا",
    titleEn: "Generics, advanced type hints, and type-safe containers",
    summaryAr:
      "حاوية رف تعمل لأي نوع بلا فقد فحص: TypeVar وGeneric وبروتوكولات وأنواع اتحاد واختيارية بوضوح.",
    summaryEn:
      "Shelf container works for any type without losing checking: TypeVar, Generic, protocols, union/optional types clearly.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3/library/typing.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تعريف حاوية Generic بـTypeVar.",
      "تلميحات توابع وحقول دقيقة.",
      "أنواع اختيارية واتحاد بأمان.",
      "Protocol مقيد سلوك.",
      "فحص أنواع ثابت مفاهيميًا mypy.",
    ],
    objectivesEn: [
      "Define Generic container with TypeVar.",
      "Precise method/field type hints.",
      "Optional/union types safely.",
      "Behavior-bound Protocol.",
      "Conceptual static checking mypy.",
    ],
    explanationAr: [
      "نوع عام (Generic) قالب نوع: Shelf[Book] رف كتب وShelf[Disc] رف أقراص، كود حاوية واحد وفحص أنواع يعرف عنصر كل رف. TypeVar متغير نوع يربط مدخلًا بمخرج.",
      "تلميحات أنواع (Type Hints) توثيق قابل فحص آليًا: def borrow(book: Book) -> bool. Python لا يفرضها وقت تشغيل غالبًا؛ mypy يفحص قبل تشغيل فيكشف خلط أنواع مبكرًا.",
      "اختياري Optional[Book] أو Book | None يعلن غيابًا محتملًا فيجبر فحص None قبل استخدام. إخفاء غياب خلف نوع كاذب مصدر أعطال None شهير.",
      "Protocol مقيد يطلب سلوكًا أدنى: Comparable له __lt__ فيرتب أي نوع يملكه. تجريد نوعي مرن بلا وراثة إجبارية.",
    ],
    explanationEn: [
      "Generic is type template: Shelf[Book] book shelf, Shelf[Disc] disc shelf, one container code, type checker knows each shelf element. TypeVar binds input to output type.",
      "Type hints are machine-checkable documentation: def borrow(book: Book) -> bool. Python usually does not enforce runtime; mypy checks before running catching type mixing early.",
      "Optional[Book] or Book | None declares possible absence forcing None check before use. Hiding absence behind lying type is famous None crash source.",
      "Bound protocol requires minimum behavior: Comparable has __lt__, sorts any type having it. Flexible type abstraction without mandatory inheritance.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "رف عام لنوع واحد.",
            "(1) استيراد Generic وTypeVar. (2) فارغ. (3) متغير نوع T. (4) فارغ. (5) رف عام بنوع T. (6) منشئ رف فارغ. (7) قائمة عناصر نوع T. (8) إضافة عنصر نوع T. (9) إلحاق عنصر بقائمة. (10) فارغ. (11) رف نصوص تحديدًا. (12) إضافة نص مطابق. (13) طباعة عناصر رف.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Generic shelf one type.",
            "(1) Import Generic/TypeVar. (2) Blank. (3) Type variable T. (4) Blank. (5) Generic shelf type T. (6) Empty shelf constructor. (7) List of T items. (8) Add T item. (9) Append item to list. (10) Blank. (11) Shelf of strings specifically. (12) Add matching string. (13) Print shelf items.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from typing import Generic, TypeVar\n\nT = TypeVar("T")\n\nclass Shelf(Generic[T]):\n    def __init__(self):\n        self.items: list[T] = []\n    def add(self, item: T):\n        self.items.append(item)\n\nshelf: Shelf[str] = Shelf()\nshelf.add("Python")\nprint(shelf.items)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "['Python']",
        },
      },
      {
        title: {
          ar: "اختياري آمن",
          en: "Safe optional",
        },
        paragraphs: {
          ar: [
            "بحث قد لا يجد كتابًا فيرجع Book | None؛ مستدعٍ يفحص None قبل عنوان. نوع صادق يمنع عطل غياب.",
          ],
          en: [
            "Search may not find book returning Book | None; caller checks None before title. Honest type prevents absence crash.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def find(title):\n    return title if title=='Python' else None\nfound=find('Go')\nprint(found or 'not found')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "not found",
        },
      },
      {
        title: {
          ar: "اتحاد أنواع مقصود",
          en: "Intentional union",
        },
        paragraphs: {
          ar: [
            "معرف كتاب int أو str اتحاد معلن يعالج فرعين صراحة؛ اتحاد عشوائي واسع علامة تصميم مرتبك يضيق.",
          ],
          en: [
            "Book ID int or str declared union handling both branches explicitly; random wide union signals confused design to narrow.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def show_id(x):\n    return f'id:{x}'\nprint(show_id(7),show_id('A7'))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "id:7 id:A7",
        },
        table: {
          title: {
            ar: "قرار: نوع كيف؟",
            en: "Decision: which type?",
          },
          headers: {
            ar: ["الحالة", "النوع", "لماذا"],
            en: ["Situation", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["حاوية أي عنصر", "Generic[T]", "فحص عنصر"],
              cellsEn: [
                "Any-element container",
                "Generic[T]",
                "Element checking",
              ],
            },
            {
              cellsAr: ["قد يغيب", "Book | None", "فحص غياب"],
              cellsEn: ["May be absent", "Book | None", "Absence check"],
            },
            {
              cellsAr: ["سلوك أدنى مطلوب", "Protocol", "مرونة هيكلية"],
              cellsEn: [
                "Minimum behavior required",
                "Protocol",
                "Structural flexibility",
              ],
            },
            {
              cellsAr: ["قيم ثابتة محدودة", "Literal/Enum", "منع قيم غريبة"],
              cellsEn: [
                "Limited fixed values",
                "Literal/Enum",
                "Prevent strange values",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حاوية عامة بنوع عنصر يفحص قبل تشغيل",
          en: "Generic container with element type checked before running",
        },
        paragraphs: {
          ar: [
            "أنواع عامة Generics حاوية أو دالة تعمل بأنواع كثيرة مع حفظ علاقة نوع: مخزن كتب يرجع كتابًا ومخزن مستخدمين يرجع مستخدمًا، وفاحص أنواع يصيد خلطًا قبل تشغيل. في الكود مخزن عام بتلميحات؛ بايثون وقت تشغيل لا يفرض تلميحات، قيمتها فحص ساكن وتوثيق ومحرر يكمل. وبروتوكولات متقدمة عقود شكل بتوابع وخصائص، وتلميح اتحاد واختياري يصف قيمًا ممكنة بصدق بدل Any يلغي فحصًا.",
            "ولا تفرط تلميحات تعقد قراءة كود بسيط؛ حدود واجهات عامة ومجال معقد أولوية، وداخل دالة قصيرة استنتاج يكفي. وشغّل فاحص أنواع في تكامل مستمر وإلا تلميحات تتقادم وتكذب. ونوع عام بقيود كعنصر له معرّف يعبّر عقدًا أدق. أنواع جيدة توثيق قابل فحص آلي، تقلل أخطاء واجهات بين فرق ووحدات.",
          ],
          en: [
            "Generics are a container or function working with many types while preserving type relation: a book repository returns a book and a user repository returns a user, and a type checker catches mixing before running. In the code, a generic repository with hints; Python at runtime does not enforce hints, their value is static checking, documentation, and editor completion. Advanced protocols are shape contracts with methods and properties, and union and optional hints honestly describe possible values instead of Any canceling checking.",
            "Do not over-hint complicating simple code reading; public interface boundaries and complex domain are priority, and inside a short function inference suffices. Run a type checker in continuous integration or hints go stale and lie. A generic type with constraints like an element having an id expresses a tighter contract. Good types are machine-checkable documentation, reducing interface errors between teams and modules.",
          ],
        },
        code: {
          language: "python",
          snippet: "from typing import Generic, TypeVar\n\nT = TypeVar(\"T\")\n\nclass Repository(Generic[T]):\n    def __init__(self):\n        self._items: list[T] = []\n    def add(self, item: T) -> None:\n        self._items.append(item)\n    def all(self) -> list[T]:\n        return list(self._items)\n\nbooks: Repository[str] = Repository()\nbooks.add(\"Python Basics\")\nbooks.add(\"OOP Design\")\nprint(books.all())",
          explanation: {
            ar: "مخزن عام بنوع عنصر معلن يحفظ علاقة نوع إضافة واسترجاع، وفاحص ساكن يصيد خلط أنواع قبل تشغيل.",
            en: "A generic repository with declared element type preserves add-and-retrieve type relation, and a static checker catches type mixing before running.",
          },
          expectedOutput: "['Python Basics', 'OOP Design']",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Any في كل مكان",
          en: "Mistake: Any everywhere",
        },
        body: {
          ar: "فحص أنواع يتبخر.",
          en: "Type checking evaporates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء None خلف Book",
          en: "Mistake: hiding None behind Book",
        },
        body: {
          ar: "عطل غياب مفاجئ.",
          en: "Surprise absence crash.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تلميحات كاذبة لا تحدث",
          en: "Mistake: stale lying hints",
        },
        body: {
          ar: "توثيق يضلل فحصًا وقارئًا.",
          en: "Misleads checker and reader.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صندوق عام",
          en: "Exercise: generic box",
        },
        prompt: {
          ar: "Box[T] يحفظ قيمة ويرجعها بنوعها.",
          en: "Box[T] stores/returns typed value.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "from typing import Generic,TypeVar\nT=TypeVar('T')\nclass Box(Generic[T]):\n    def __init__(self,v:T): self.value=v\n    def get(self)->T: return self.value\nprint(Box(42).get())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث اختياري",
          en: "Exercise: optional search",
        },
        prompt: {
          ar: "بحث قائمة يرجع عنصرًا أو None وفحص مستدعٍ.",
          en: "List search returns item or None, caller checks.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "def find(items,x):\n    return x if x in items else None\nprint(find(['a'],'b') or 'missing')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف حاوية Generic بـTypeVar.",
      "تلميحات توابع وحقول دقيقة.",
      "أنواع اختيارية واتحاد بأمان.",
      "Protocol مقيد سلوك.",
      "فحص أنواع ثابت مفاهيميًا mypy.",
    ],
    takeawaysEn: [
      "Define Generic container with TypeVar.",
      "Precise method/field type hints.",
      "Optional/union types safely.",
      "Behavior-bound Protocol.",
      "Conceptual static checking mypy.",
    ],
    glossary: [
      {
        term: "Generic",
        definition: {
          ar: "قالب نوع حاوية.",
          en: "Container type template.",
        },
      },
      {
        term: "TypeVar",
        definition: {
          ar: "متغير نوع يربط مواضع.",
          en: "Type variable binding positions.",
        },
      },
      {
        term: "Optional",
        definition: {
          ar: "قيمة أو غياب None.",
          en: "Value or None absence.",
        },
      },
      {
        term: "mypy",
        definition: {
          ar: "فاحص أنواع ثابت Python.",
          en: "Python static type checker.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def show_id(x):\n    return f'id:{x}'\nprint(show_id(7),show_id('A7'))",
    quiz: [
      {
        questionAr: "Shelf[Book] إضافة قرص؟",
        questionEn: "Shelf[Book] add disc?",
        optionsAr: [
          "فاحص أنواع يعترض خلطًا",
          "مثالي",
          "يتحول كتابًا",
          "يحذف رفًا",
        ],
        optionsEn: [
          "Type checker objects mixing",
          "Ideal",
          "Becomes book",
          "Deletes shelf",
        ],
        answer: 0,
        explanationAr: "Generic يحفظ نوع عنصر.",
        explanationEn: "Generic preserves element type.",
      },
      {
        questionAr: "بحث قد يغيب نوعه الصادق؟",
        questionEn: "Search may miss, honest type?",
        optionsAr: ["Book دائمًا كذبًا", "Book | None", "Any بلا فحص", "int"],
        optionsEn: [
          "Always Book lying",
          "Book | None",
          "Any no checking",
          "int",
        ],
        answer: 1,
        explanationAr: "غياب معلن يفحص.",
        explanationEn: "Declared absence checked.",
      },
      {
        questionAr: "Any في كل تلميح؟",
        questionEn: "Any in every hint?",
        optionsAr: ["أمان قصوى", "دقة قصوى", "فحص أنواع يتبخر", "مطلوب"],
        optionsEn: [
          "Peak safety",
          "Peak precision",
          "Type checking evaporates",
          "Required",
        ],
        answer: 2,
        explanationAr: "نوع محدد حيث ممكن.",
        explanationEn: "Specific type where possible.",
      },
      {
        questionAr: "تلميحات Python وقت تشغيل؟",
        questionEn: "Python hints runtime?",
        optionsAr: [
          "تفرض دائمًا",
          "تحذف كودًا",
          "تشفر",
          "غالبًا لا تفرض؛ mypy يفحص قبل",
        ],
        optionsEn: [
          "Always enforced",
          "Delete code",
          "Encrypt",
          "Usually not enforced; mypy checks before",
        ],
        answer: 3,
        explanationAr: "فحص ثابت مبكر.",
        explanationEn: "Early static checking.",
      },
    ],
  },
];
