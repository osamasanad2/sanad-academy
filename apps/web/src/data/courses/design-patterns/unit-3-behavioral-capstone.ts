import type { CourseLesson } from "@/data/course-types";

export const patternsUnit3Lessons: CourseLesson[] = [
  {
    slug: "strategy-template-method",
    titleAr:
      "الاستراتيجية (Strategy) وطريقة القالب (Template Method): خوارزميات تتبادل وهيكل ثابت",
    titleEn:
      "Strategy and Template Method: interchangeable algorithms and a fixed skeleton",
    summaryAr:
      "خصومات تتبدل، طرق دفع، خوارزميات فرز: الاستراتيجية تجعل الخوارزمية كائنًا يتبادل وقت التشغيل. وطريقة القالب تثبت هيكل خطوات وتترك تفاصيلها للفرعيين. وجهان لتنظيم تغير السلوك.",
    summaryEn:
      "Swapping discounts, payment methods, sorting algorithms: Strategy makes the algorithm an object interchangeable at runtime. Template Method fixes a step skeleton and leaves details to subclasses. Two faces of organizing behavior change.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/strategy",
    prerequisitesAr: [
      "الدرس السابق: نمط الوكيل (Proxy): وسيط يتحكم في الوصول إلى كائن.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "جعل الخوارزمية كائنًا قابلًا للتبديل.",
      "تبديل استراتيجية وقت التشغيل.",
      "هيكل قالب ثابت بخطوات للفرعيين.",
      "التمييز بين Strategy وTemplate Method.",
      "استراتيجيات بدوال Python بسيطة.",
    ],
    objectivesEn: [
      "Make the algorithm an interchangeable object.",
      "Swap strategies at runtime.",
      "A fixed template skeleton with subclass steps.",
      "Distinguish Strategy from Template Method.",
      "Strategies as simple Python functions.",
    ],
    explanationAr: [
      "المشكلة: دالة تسعير مليئة بشروط نوع العميل والخصم، وكل سياسة جديدة تعدّلها وتخاطر بغيرها. السلوك المتغير محبوس داخل شرط.",
      "Strategy: كل خوارزمية كائن أو دالة بواجهة واحدة، والسياق يحتويها ويبدلها وقت التشغيل. في Python دالة بسيطة غالبًا تكفي لأن الدوال كائنات من الدرجة الأولى.",
      "Template Method: كلاس أب يعرّف هيكل خطوات ثابت الترتيب (افتح، عالج، أغلق) ودوال مجردة يملؤها الفرعيون. التغير بالوراثة وقت الكتابة لا بالتبديل وقت التشغيل.",
      "الاختيار: تبديل ديناميكي وتركيب حر يعني Strategy؛ هيكل ثابت وخطوات تتخصص يعني Template Method. كثير من الأطر تستخدم الثاني في دورات حياتها.",
    ],
    explanationEn: [
      "The problem: a pricing function full of customer-type and discount conditionals; each new policy edits it and risks others. Varying behavior is trapped inside conditionals.",
      "Strategy: each algorithm is an object or function with one interface; the context holds and swaps it at runtime. In Python a plain function often suffices because functions are first-class objects.",
      "Template Method: a parent class defines a fixed-order step skeleton (open, process, close) with abstract methods subclasses fill. Variation by inheritance at writing time, not runtime swapping.",
      "Choosing: dynamic swapping and free composition mean Strategy; a fixed skeleton with specialized steps means Template Method. Many frameworks use the latter in their lifecycles.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) استراتيجية بلا خصم: دالة بسيطة. (2) تعيد المجموع كما هو. (3) استراتيجية خصم عشرة بالمئة. (4) تعيد تسعين بالمئة من المجموع. (5) سطر فارغ. (6) سياق سلة التسوق. (7) يستقبل استراتيجية التسعير. (8) يحفظها للتبديل وقت التشغيل. (9) إتمام الشراء يفوّض للاستراتيجية. (10) ينادي دالة الاستراتيجية بالمجموع. (11) سطر فارغ. (12) سعر كامل باستراتيجية أولى. (13) سعر مخفض بتبديل الاستراتيجية فقط.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) No-discount strategy: a plain function. (2) Returns the total unchanged. (3) Ten-percent-off strategy. (4) Returns ninety percent of the total. (5) Blank line. (6) Shopping cart context. (7) Receives the pricing strategy. (8) Stores it for runtime swapping. (9) Checkout delegates to the strategy. (10) Calls the strategy function with the total. (11) Blank line. (12) Full price with the first strategy. (13) Discounted price by swapping strategy only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def no_discount(total):\n    return total\ndef percent_off(total):\n    return total * 0.9\n\nclass Cart:\n    def __init__(self, strategy):\n        self.strategy = strategy\n    def checkout(self, total):\n        return self.strategy(total)\n\nprint(Cart(no_discount).checkout(200))\nprint(Cart(percent_off).checkout(200))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "200\n180.0",
        },
      },
      {
        title: {
          ar: "استراتيجيات فرز ودفع تتبادل",
          en: "Swapping sort and payment strategies",
        },
        paragraphs: {
          ar: [
            "ترتيب منتجات بالسعر أو الاسم أو الشعبية استراتيجيات تمرر لدالة عرض واحدة؛ إضافة ترتيب جديد دالة جديدة لا تعديل في العرض.",
            "في Python مفتاح الفرز نفسه استراتيجية: sorted تقبل key دالة، وهذا النمط مدمج في اللغة.",
          ],
          en: [
            "Sorting products by price, name, or popularity are strategies passed to one display function; a new ordering is a new function, not an edit to display.",
            "In Python the sort key itself is a strategy: sorted accepts a key function—the pattern built into the language.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "products = [('pen', 5), ('book', 30), ('bag', 20)]\nby_price = lambda p: p[1]\nby_name = lambda p: p[0]\nprint(sorted(products, key=by_price))\nprint(sorted(products, key=by_name))",
          explanation: {
            ar: "قائمة واحدة واستراتيجيتا ترتيب تتبادلان.",
            en: "One list; two ordering strategies swap.",
          },
          expectedOutput:
            "[('pen', 5), ('bag', 20), ('book', 30)]\n[('bag', 20), ('book', 30), ('pen', 5)]",
        },
        table: {
          title: {
            ar: "قرار: استراتيجية أم قالب؟",
            en: "Decision: Strategy or Template Method?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تبديل وقت التشغيل", "Strategy", "تركيب حر ديناميكي"],
              cellsEn: [
                "Runtime swapping",
                "Strategy",
                "Free dynamic composition",
              ],
            },
            {
              cellsAr: [
                "هيكل خطوات ثابت",
                "Template Method",
                "الأب يثبت الترتيب",
              ],
              cellsEn: [
                "Fixed step skeleton",
                "Template Method",
                "Parent fixes the order",
              ],
            },
            {
              cellsAr: [
                "خوارزمية بسيطة",
                "دالة Python",
                "الدوال كائنات درجة أولى",
              ],
              cellsEn: [
                "Simple algorithm",
                "Python function",
                "Functions are first-class",
              ],
            },
            {
              cellsAr: [
                "خطوات تتخصص بالوراثة",
                "Template Method",
                "تغير وقت الكتابة",
              ],
              cellsEn: [
                "Steps specialized by inheritance",
                "Template Method",
                "Writing-time variation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "طريقة القالب: هيكل ثابت وخطوات تتخصص",
          en: "Template Method: fixed skeleton, specialized steps",
        },
        paragraphs: {
          ar: [
            "استيراد بيانات: فتح ملف ثم قراءة ثم تحقق ثم حفظ، ترتيب لا يتغير، لكن صيغة القراءة تختلف CSV عن JSON. الأب يثبت الهيكل والفرعيون يملؤون القراءة.",
            "خطافات (Hooks) اختيارية تتيح للفرعي التدخل دون كسر الهيكل، كتنظيف إضافي بعد الحفظ.",
          ],
          en: [
            "Data import: open file, read, validate, save—an unchanging order, but reading format differs CSV versus JSON. The parent fixes the skeleton; subclasses fill reading.",
            "Optional hooks let subclasses intervene without breaking the skeleton, like extra cleanup after saving.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Importer:\n    def run(self):\n        self.open_file()\n        rows = self.read_rows()\n        print('Validating', len(rows), 'rows')\n        print('Saved')\n    def open_file(self): print('Opening file')\n    def read_rows(self): raise NotImplementedError\n\nclass CsvImporter(Importer):\n    def read_rows(self): return ['a', 'b', 'c']\n\nCsvImporter().run()",
          explanation: {
            ar: "هيكل استيراد ثابت وقراءة CSV متخصصة.",
            en: "A fixed import skeleton with specialized CSV reading.",
          },
          expectedOutput: "Opening file\nValidating 3 rows\nSaved",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا كلاس لاستراتيجية من سطر",
            en: "Tip: no class for a one-line strategy",
          },
          body: {
            ar: "في Python دالة أو lambda تكفي غالبًا؛ كلاس استراتيجية يبرره حالة داخلية أو خطوات متعددة. البساطة أولًا.",
            en: "In Python a function or lambda usually suffices; a strategy class is justified by internal state or multiple steps. Simplicity first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شروط بدل استراتيجيات",
          en: "Mistake: conditionals instead of strategies",
        },
        body: {
          ar: "if على نوع السياسة في كل مكان يعيد المشكلة. خوارزمية لكل سياسة.",
          en: "Ifs on policy type everywhere restore the problem. One algorithm per policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قالب يفرض خطوات زائدة",
          en: "Mistake: template forcing extra steps",
        },
        body: {
          ar: "هيكل بخطوات لا يحتاجها أغلب الفرعيين يقيّد بدل أن ينظم.",
          en: "A skeleton with steps most subclasses do not need constrains instead of organizing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استراتيجية تعرف السياق كله",
          en: "Mistake: strategy knowing the whole context",
        },
        body: {
          ar: "تمرير السياق كاملًا يقترن الاستراتيجية به. مرر ما تحتاجه فقط.",
          en: "Passing the whole context couples the strategy to it. Pass only what it needs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استراتيجيات شحن",
          en: "Exercise: shipping strategies",
        },
        prompt: {
          ar: "دالتا شحن سريع وعادي وسلة تحسب التكلفة بالاستراتيجية الممررة.",
          en: "Fast and standard shipping functions; a cart computing cost via the passed strategy.",
        },
        requirements: {
          ar: ["دالتان بواجهة واحدة.", "تبديل بلا تعديل سلة."],
          en: [
            "Two functions, one interface.",
            "Swap without editing the cart.",
          ],
        },
        hint: {
          ar: "نفس شكل خصومات الدرس.",
          en: "Same shape as the lesson discounts.",
        },
        solution: {
          language: "python",
          code: "def standard(weight): return weight * 2\ndef express(weight): return weight * 5\n\ndef shipping_cost(weight, strategy):\n    return strategy(weight)\n\nprint(shipping_cost(10, standard))\nprint(shipping_cost(10, express))",
          explanation: {
            ar: "وزن واحد وتكلفتان باستراتيجيتين.",
            en: "One weight, two costs via two strategies.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قالب تقرير",
          en: "Exercise: report template",
        },
        prompt: {
          ar: "هيكل تقرير: عنوان ثم محتوى ثم تذييل، وفرعي يملأ المحتوى.",
          en: "A report skeleton: title, content, footer; a subclass filling content.",
        },
        requirements: {
          ar: ["ترتيب ثابت في الأب.", "محتوى متخصص في الفرعي."],
          en: ["Fixed order in parent.", "Specialized content in subclass."],
        },
        hint: {
          ar: "نفس شكل Importer.",
          en: "Same shape as Importer.",
        },
        solution: {
          language: "python",
          code: "class Report:\n    def generate(self):\n        print('== Report ==')\n        self.content()\n        print('== End ==')\n    def content(self): raise NotImplementedError\n\nclass SalesReport(Report):\n    def content(self): print('Sales: 1000')\n\nSalesReport().generate()",
          explanation: {
            ar: "هيكل تقرير ثابت ومحتوى مبيعات متخصص.",
            en: "Fixed report skeleton, specialized sales content.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستراتيجية خوارزمية كائن أو دالة تتبادل.",
      "السياق يفوّض ويبدل وقت التشغيل.",
      "القالب هيكل ثابت وخطوات للفرعيين.",
      "تبديل ديناميكي استراتيجية؛ هيكل ثابت قالب.",
      "دالة بسيطة تكفي غالبًا في Python.",
    ],
    takeawaysEn: [
      "Strategy: an algorithm as interchangeable object or function.",
      "The context delegates and swaps at runtime.",
      "Template: fixed skeleton, subclass steps.",
      "Dynamic swapping means Strategy; fixed skeleton means Template.",
      "A plain function usually suffices in Python.",
    ],
    glossary: [
      {
        term: "Strategy",
        termAr: "الاستراتيجية",
        definition: {
          ar: "خوارزمية قابلة للتبديل وقت التشغيل.",
          en: "An algorithm interchangeable at runtime.",
        },
      },
      {
        term: "Template Method",
        termAr: "طريقة القالب",
        definition: {
          ar: "هيكل خطوات ثابت يملؤه الفرعيون.",
          en: "A fixed step skeleton subclasses fill.",
        },
      },
      {
        term: "Context",
        termAr: "السياق",
        definition: {
          ar: "الكائن الذي يحتوي الاستراتيجية ويفوّض لها.",
          en: "The object holding a strategy and delegating to it.",
        },
      },
      {
        term: "Hook",
        termAr: "خطاف",
        definition: {
          ar: "نقطة تدخل اختيارية في هيكل القالب.",
          en: "An optional intervention point in a template skeleton.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Importer:\n    def run(self):\n        self.open_file()\n        rows = self.read_rows()\n        print('Validating', len(rows), 'rows')\n        print('Saved')\n    def open_file(self): print('Opening file')\n    def read_rows(self): raise NotImplementedError\n\nclass CsvImporter(Importer):\n    def read_rows(self): return ['a', 'b', 'c']\n\nCsvImporter().run()",
    quiz: [
      {
        questionAr: "سياسات خصم تتكاثر بشروط في دالة التسعير. الحل؟",
        questionEn:
          "Discount policies multiply as conditionals in pricing. Fix?",
        optionsAr: [
          "شروط أطول",
          "حذف الخصومات",
          "استراتيجية لكل سياسة تتبادل وقت التشغيل",
          "سعر واحد للكل",
        ],
        optionsEn: [
          "Longer conditionals",
          "Remove discounts",
          "A strategy per policy, swapped at runtime",
          "One price for all",
        ],
        answer: 2,
        explanationAr: "الخوارزمية كائن مستقل يضاف بلا تعديل السياق.",
        explanationEn:
          "The algorithm becomes an independent object added without editing context.",
      },
      {
        questionAr: "ترتيب خطوات استيراد ثابت وصيغة قراءة تختلف. النمط؟",
        questionEn: "Fixed import step order, reading format differs. Pattern?",
        optionsAr: [
          "Singleton",
          "Flyweight",
          "Proxy",
          "Template Method بهيكل أب وخطوات فرعية",
        ],
        optionsEn: [
          "Singleton",
          "Flyweight",
          "Proxy",
          "Template Method: parent skeleton, subclass steps",
        ],
        answer: 3,
        explanationAr: "الهيكل ثابت والتخصص بالوراثة.",
        explanationEn: "Fixed skeleton, specialization by inheritance.",
      },
      {
        questionAr: "استراتيجية من سطر واحد في Python. الأنسب؟",
        questionEn: "A one-line strategy in Python. Best fit?",
        optionsAr: [
          "دالة أو lambda بسيطة",
          "كلاس كامل دائمًا",
          "مصنع مجرد",
          "سجل أنواع",
        ],
        optionsEn: [
          "A plain function or lambda",
          "Full class always",
          "Abstract Factory",
          "Type registry",
        ],
        answer: 0,
        explanationAr: "الدوال كائنات درجة أولى؛ الكلاس لحالة أو خطوات.",
        explanationEn:
          "Functions are first-class; classes are for state or steps.",
      },
      {
        questionAr: "تبديل خوارزمية أثناء التشغيل بحسب إعداد المستخدم. النمط؟",
        questionEn: "Swapping algorithms at runtime per user setting. Pattern?",
        optionsAr: [
          "Template Method",
          "Strategy بتركيب ديناميكي",
          "Prototype",
          "Composite",
        ],
        optionsEn: [
          "Template Method",
          "Strategy with dynamic composition",
          "Prototype",
          "Composite",
        ],
        answer: 1,
        explanationAr: "التبديل وقت التشغيل قلب الاستراتيجية.",
        explanationEn: "Runtime swapping is Strategy's heart.",
      },
    ],
  },
  {
    slug: "observer-mediator-patterns",
    titleAr:
      "المراقب (Observer) والوسيط (Mediator): إشعار المهتمين وتنسيق المتعاونين",
    titleEn:
      "Observer and Mediator: notifying the interested and coordinating collaborators",
    summaryAr:
      "سعر سهم يتغير فتتحدث شاشات وتنبيهات، ومكونات واجهة تتشابك إشعاراتها: المراقب ينشر التغير للمشتركين، والوسيط يركّز تنسيق المتعاونين في مكان واحد بدل شبكة علاقات.",
    summaryEn:
      "A stock price changes and screens and alerts update; UI components tangle their notifications: Observer publishes changes to subscribers, and Mediator centralizes collaborator coordination in one place instead of a web of relations.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/observer",
    prerequisitesAr: [
      "الدرس السابق: الاستراتيجية (Strategy) وطريقة القالب (Template Method): خوارزميات تتبادل وهيكل ثابت.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "بناء ناشر ومشتركين بإشعار عند التغير.",
      "إلغاء اشتراك ومنع تسرب المراقبين.",
      "وسيط ينسق مكونات دون تشابك مباشر.",
      "التمييز بين Observer وMediator.",
      "أحداث Python بدوال مشتركة.",
    ],
    objectivesEn: [
      "Build a publisher and subscribers notified on change.",
      "Unsubscribe and prevent observer leaks.",
      "A mediator coordinating components without direct tangling.",
      "Distinguish Observer from Mediator.",
      "Python events with subscribed functions.",
    ],
    explanationAr: [
      "المشكلة: كائن سعر يعرف كل شاشة وتنبيه يجب تحديثه، فكل مستهلك جديد يعدّل مصدر السعر. اقتران من المصدر لكل المستهلكين.",
      "Observer: المصدر يحتفظ بقائمة مشتركين ويشعرهم عند التغير دون معرفة أنواعهم؛ مستهلك جديد يشترك ولا يُعدَّل المصدر. دفع (Push) بالبيانات أو سحب (Pull) منها قرار تصميم.",
      "Mediator: مكونات كثيرة تتواصل كلها مع كلها شبكة علاقات تنفجر؛ الوسيط يركّز التنسيق في كائن واحد يعرف الجميع، والمكونات تعرف الوسيط فقط. برج مراقبة المطار مثال كلاسيكي.",
      "الفرق: المراقب نشر واحد لكثر مهتمين بتغير، والوسيط تنسيق حوار بين متعاونين متساوين. الأول إشعار، الثاني إدارة تفاعل.",
    ],
    explanationEn: [
      "The problem: a price object knows every screen and alert to update, so each new consumer edits the price source. Coupling from source to all consumers.",
      "Observer: the source keeps a subscriber list and notifies on change without knowing their types; new consumers subscribe and the source is unedited. Push data or pull it is a design decision.",
      "Mediator: many components all talking to all is an exploding relation web; the mediator centralizes coordination in one object knowing everyone, while components know only the mediator. The airport control tower is the classic example.",
      "Difference: Observer is one-to-many publishing of change to the interested; Mediator coordinates dialogue among equal collaborators. Notification versus interaction management.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مصدر أسعار ناشر. (2) يبدأ بقائمة مشتركين فارغة. (3) قائمة الدوال المهتمة بالتغير. (4) اشتراك دالة جديدة. (5) تضاف لقائمة المشتركين. (6) تغير السعر يطلق الإشعار. (7) نمر على كل مشترك. (8) نناديه بالسعر الجديد دفعًا. (9) سطر فارغ. (10) نصنع مصدر الأسعار. (11) شاشة تشترك بدالة طباعة. (12) تنبيه يشترك بدالة ثانية. (13) تغير واحد يشعر الجميع.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Price feed publisher. (2) Starts with an empty subscriber list. (3) List of functions interested in change. (4) Subscribe a new function. (5) Appended to the subscriber list. (6) Price change triggers notification. (7) Iterate every subscriber. (8) Call it with the new price, push style. (9) Blank line. (10) Create the price feed. (11) A screen subscribes with a print function. (12) An alert subscribes with a second function. (13) One change notifies everyone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class PriceFeed:\n    def __init__(self):\n        self.subscribers = []\n    def subscribe(self, fn):\n        self.subscribers.append(fn)\n    def set_price(self, price):\n        for fn in self.subscribers:\n            fn(price)\n\nfeed = PriceFeed()\nfeed.subscribe(lambda p: print('Screen:', p))\nfeed.subscribe(lambda p: print('Alert check:', p))\nfeed.set_price(150)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Screen: 150\nAlert check: 150",
        },
      },
      {
        title: {
          ar: "إلغاء اشتراك ومنع التسرب",
          en: "Unsubscribing and preventing leaks",
        },
        paragraphs: {
          ar: [
            "مشترك لا يلغي اشتراكه يبقى في القائمة للأبد: ذاكرة محتجزة وإشعارات لشاشات ميتة. إلغاء الاشتراك جزء من تصميم المراقب لا إضافة لاحقة.",
            "في أنظمة حقيقية مراجع ضعيفة (Weak References) أو إدارة دورة حياة صريحة تمنع التسرب الصامت.",
          ],
          en: [
            "A subscriber never unsubscribing stays in the list forever: held memory and notifications to dead screens. Unsubscribing is part of Observer design, not a later add-on.",
            "In real systems, weak references or explicit lifecycle management prevent silent leaks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Event:\n    def __init__(self): self.handlers = []\n    def subscribe(self, fn): self.handlers.append(fn)\n    def unsubscribe(self, fn): self.handlers.remove(fn)\n    def fire(self, data):\n        for fn in list(self.handlers):\n            fn(data)\n\nevent = Event()\nlistener = lambda d: print('Heard:', d)\nevent.subscribe(listener)\nevent.fire('hello')\nevent.unsubscribe(listener)\nevent.fire('again')\nprint('handlers:', len(event.handlers))",
          explanation: {
            ar: "إشعار ثم إلغاء اشتراك فصمت كامل.",
            en: "Notification, then unsubscribe, then complete silence.",
          },
          expectedOutput: "Heard: hello\nhandlers: 0",
        },
        table: {
          title: {
            ar: "قرار: مراقب أم وسيط؟",
            en: "Decision: Observer or Mediator?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تغير يهم كثيرين", "Observer", "نشر للمشتركين"],
              cellsEn: [
                "Change interesting many",
                "Observer",
                "Publish to subscribers",
              ],
            },
            {
              cellsAr: ["حوار متعاونين متشابك", "Mediator", "تنسيق مركزي واحد"],
              cellsEn: [
                "Tangled collaborator dialogue",
                "Mediator",
                "One central coordination",
              ],
            },
            {
              cellsAr: [
                "مستهلكون يأتون ويذهبون",
                "Observer باشتراك",
                "إلغاء اشتراك منظم",
              ],
              cellsEn: [
                "Consumers come and go",
                "Observer with subscription",
                "Organized unsubscribing",
              ],
            },
            {
              cellsAr: [
                "قواعد تفاعل معقدة",
                "Mediator مقسم",
                "مسؤوليات تنسيق واضحة",
              ],
              cellsEn: [
                "Complex interaction rules",
                "Split mediator",
                "Clear coordination responsibilities",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وسيط غرفة محادثة",
          en: "Chat room mediator",
        },
        paragraphs: {
          ar: [
            "مستخدمون يرسلون عبر غرفة وسيطة توزع الرسائل، فلا يعرف مستخدم مستخدمًا آخر مباشرة. إضافة مستخدم تسجيل عند الوسيط فقط، وقواعد التوزيع في مكان واحد.",
            "لاحظ أن الوسيط يعرف الجميع؛ إن تضخم منطق التنسيق صار عنق زجاجة، فقسمه بمسؤوليات واضحة.",
          ],
          en: [
            "Users send through a mediator room distributing messages; no user knows another directly. Adding a user registers with the mediator only, and distribution rules live in one place.",
            "Notice the mediator knows everyone; if coordination logic bloats it becomes a bottleneck, so split it by clear responsibilities.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class ChatRoom:\n    def __init__(self): self.users = []\n    def join(self, user):\n        self.users.append(user)\n        user.room = self\n    def broadcast(self, sender, msg):\n        for user in self.users:\n            if user is not sender:\n                user.receive(sender.name, msg)\n\nclass User:\n    def __init__(self, name): self.name = name\n    def send(self, msg): self.room.broadcast(self, msg)\n    def receive(self, sender, msg): print(self.name, 'got from', sender, ':', msg)\n\nroom = ChatRoom()\nsara, omar = User('Sara'), User('Omar')\nroom.join(sara)\nroom.join(omar)\nsara.send('Hello Omar')",
          explanation: {
            ar: "رسالة عبر وسيط دون معرفة مباشرة بين المستخدمين.",
            en: "A message via mediator with no direct user-to-user knowledge.",
          },
          expectedOutput: "Omar got from Sara : Hello Omar",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: إشعار أثناء الإشعار",
            en: "Warning: notifying during notification",
          },
          body: {
            ar: "مشترك يلغي اشتراكه أو يشترك أثناء حلقة الإشعار يعدّل القائمة أثناء المرور عليها. انسخ القائمة قبل الإشعار كما في المثال.",
            en: "A subscriber unsubscribing or subscribing during the notification loop mutates the list being iterated. Copy the list before notifying, as in the example.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسرب مشتركين",
          en: "Mistake: subscriber leaks",
        },
        body: {
          ar: "اشتراك بلا إلغاء يحتجز ذاكرة ويشعر ميتين. دورة حياة صريحة.",
          en: "Subscription without unsubscribing holds memory and notifies the dead. Explicit lifecycle.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسيط إلهي",
          en: "Mistake: god mediator",
        },
        body: {
          ar: "كل منطق النظام في الوسيط عنق زجاجة. تنسيق فقط وقسم عند النمو.",
          en: "All system logic in the mediator is a bottleneck. Coordination only; split as it grows.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إشعارات متسلسلة غامضة",
          en: "Mistake: opaque notification chains",
        },
        body: {
          ar: "مشترك يشعر آخر يشعر ثالثًا فيصعب تتبع السبب. وثّق تدفق الأحداث.",
          en: "A subscriber notifying another notifying a third obscures causality. Document event flow.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراقب مخزون",
          en: "Exercise: stock observer",
        },
        prompt: {
          ar: "مخزون يشعر مشتركين عند نفاد منتج، ومشتركان يطبعان تنبيهين مختلفين.",
          en: "Stock notifying subscribers when a product runs out; two subscribers print different alerts.",
        },
        requirements: {
          ar: ["ناشر بقائمة مشتركين.", "إشعار عند الصفر فقط."],
          en: ["Publisher with subscriber list.", "Notify only at zero."],
        },
        hint: {
          ar: "نفس شكل PriceFeed بشرط.",
          en: "Same PriceFeed shape with a condition.",
        },
        solution: {
          language: "python",
          code: "class Stock:\n    def __init__(self): self.subscribers = []\n    def subscribe(self, fn): self.subscribers.append(fn)\n    def set_level(self, item, level):\n        if level == 0:\n            for fn in self.subscribers:\n                fn(item)\n\nstock = Stock()\nstock.subscribe(lambda i: print('Reorder', i))\nstock.subscribe(lambda i: print('Hide', i, 'from store'))\nstock.set_level('book', 0)",
          explanation: {
            ar: "نفاد واحد وتنبيهان مختلفان للمشتركين.",
            en: "One stock-out, two different subscriber alerts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسيط إشارات مرور",
          en: "Exercise: traffic mediator",
        },
        prompt: {
          ar: "وسيط ينسق إشارتين بحيث لا تخضرّان معًا أبدًا.",
          en: "A mediator coordinating two lights so they never turn green together.",
        },
        requirements: {
          ar: ["المكونات تعرف الوسيط فقط.", "قاعدة أمان في الوسيط."],
          en: [
            "Components know only the mediator.",
            "Safety rule in the mediator.",
          ],
        },
        hint: {
          ar: "الوسيط يطفئ الأخرى قبل إخضرار واحدة.",
          en: "The mediator turns the other red before greening one.",
        },
        solution: {
          language: "python",
          code: "class Light:\n    def __init__(self, name):\n        self.name, self.color = name, 'red'\n    def show(self): print(self.name, self.color)\n\nclass TrafficMediator:\n    def __init__(self, a, b): self.a, self.b = a, b\n    def green(self, light):\n        self.a.color = 'red'\n        self.b.color = 'red'\n        light.color = 'green'\n        self.a.show()\n        self.b.show()\n\nnorth, east = Light('North'), Light('East')\nmediator = TrafficMediator(north, east)\nmediator.green(north)\nmediator.green(east)",
          explanation: {
            ar: "إشارة خضراء واحدة دائمًا بقاعدة الوسيط.",
            en: "Exactly one green light always, by mediator rule.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المراقب ينشر تغيرًا لمشتركين لا يعرف أنواعهم.",
      "إلغاء الاشتراك يمنع التسرب والإشعار للميتين.",
      "الوسيط يركّز تنسيق متعاونين متشابكين.",
      "إشعار مقابل إدارة تفاعل.",
      "انسخ قائمة المشتركين قبل الإشعار.",
    ],
    takeawaysEn: [
      "Observer publishes change to subscribers of unknown types.",
      "Unsubscribing prevents leaks and notifying the dead.",
      "Mediator centralizes tangled collaborator coordination.",
      "Notification versus interaction management.",
      "Copy the subscriber list before notifying.",
    ],
    glossary: [
      {
        term: "Observer",
        termAr: "المراقب",
        definition: {
          ar: "نمط إشعار مشتركين عند تغير مصدر.",
          en: "Pattern notifying subscribers when a source changes.",
        },
      },
      {
        term: "Mediator",
        termAr: "الوسيط",
        definition: {
          ar: "منسق مركزي لحوار متعاونين.",
          en: "Central coordinator of collaborator dialogue.",
        },
      },
      {
        term: "Publish/Subscribe",
        termAr: "نشر واشتراك",
        definition: {
          ar: "ناشر يبث ومشتركون يستقبلون دون معرفة متبادلة.",
          en: "Publisher broadcasts, subscribers receive, mutually unknown.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class ChatRoom:\n    def __init__(self): self.users = []\n    def join(self, user):\n        self.users.append(user)\n        user.room = self\n    def broadcast(self, sender, msg):\n        for user in self.users:\n            if user is not sender:\n                user.receive(sender.name, msg)\n\nclass User:\n    def __init__(self, name): self.name = name\n    def send(self, msg): self.room.broadcast(self, msg)\n    def receive(self, sender, msg): print(self.name, 'got from', sender, ':', msg)\n\nroom = ChatRoom()\nsara, omar = User('Sara'), User('Omar')\nroom.join(sara)\nroom.join(omar)\nsara.send('Hello Omar')",
    quiz: [
      {
        questionAr: "مصدر سعر يعدَّل مع كل شاشة جديدة. الحل؟",
        questionEn: "A price source is edited for every new screen. Fix?",
        optionsAr: [
          "شاشات أقل",
          "سعر ثابت",
          "نسخ المصدر",
          "Observer: شاشات تشترك والمصدر ثابت",
        ],
        optionsEn: [
          "Fewer screens",
          "Fixed price",
          "Copy the source",
          "Observer: screens subscribe, source unchanged",
        ],
        answer: 3,
        explanationAr: "الاشتراك يفصل المصدر عن مستهلكيه.",
        explanationEn: "Subscription decouples source from consumers.",
      },
      {
        questionAr: "مكونات واجهة كلها تعرف كلها وتتشابك. النمط؟",
        questionEn: "UI components all know all and tangle. Pattern?",
        optionsAr: [
          "Mediator يركّز التنسيق",
          "Flyweight",
          "Builder",
          "Prototype",
        ],
        optionsEn: [
          "Mediator centralizing coordination",
          "Flyweight",
          "Builder",
          "Prototype",
        ],
        answer: 0,
        explanationAr: "المكونات تعرف الوسيط فقط فتنهار الشبكة لنجمة.",
        explanationEn:
          "Components know only the mediator; the web collapses to a star.",
      },
      {
        questionAr: "ذاكرة تنمو وشاشات مغلقة تستقبل إشعارات. السبب؟",
        questionEn:
          "Memory grows and closed screens receive notifications. Cause?",
        optionsAr: [
          "شاشات كثيرة",
          "اشتراك بلا إلغاء: تسرب مراقبين",
          "سعر يتغير بسرعة",
          "Python بطيئة",
        ],
        optionsEn: [
          "Many screens",
          "Subscription without unsubscribing: observer leak",
          "Price changes fast",
          "Python is slow",
        ],
        answer: 1,
        explanationAr: "دورة حياة الاشتراك جزء من التصميم.",
        explanationEn: "Subscription lifecycle is part of the design.",
      },
      {
        questionAr: "الفرق بين Observer وMediator؟",
        questionEn: "Difference between Observer and Mediator?",
        optionsAr: [
          "لا فرق",
          "الحجم",
          "نشر تغير لمهتمين مقابل تنسيق حوار متعاونين",
          "الاسم",
        ],
        optionsEn: [
          "No difference",
          "Size",
          "Publishing change to the interested versus coordinating collaborator dialogue",
          "Name",
        ],
        answer: 2,
        explanationAr: "إشعار واحد لكثر مقابل إدارة تفاعل متبادل.",
        explanationEn:
          "One-to-many notification versus mutual interaction management.",
      },
    ],
  },
  {
    slug: "state-pattern",
    titleAr: "نمط الحالة (State): سلوك يتغير بتغير حالة الكائن",
    titleEn: "State pattern: behavior that changes with the object's state",
    summaryAr:
      "طلب شراء يمر بجديد ومدفوع ومشحون ومسلّم، وكل حالة تسمح بعمليات وترفض أخرى. نمط الحالة يجعل كل حالة كائنًا بسلوكها وانتقالاتها بدل شروط متشابكة على قيمة حالة.",
    summaryEn:
      "An order passes through new, paid, shipped, and delivered; each state allows some operations and rejects others. The State pattern makes each state an object with its behavior and transitions instead of tangled conditionals on a state value.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/state",
    prerequisitesAr: [
      "الدرس السابق: المراقب (Observer) والوسيط (Mediator): إشعار المهتمين وتنسيق المتعاونين.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "نمذجة حالات ككائنات بسلوك مستقل.",
      "انتقالات صريحة بين الحالات.",
      "رفض عمليات غير صالحة في حالة.",
      "رسم آلة حالات قبل الكود.",
      "التمييز بين State وStrategy.",
    ],
    objectivesEn: [
      "Model states as objects with independent behavior.",
      "Explicit transitions between states.",
      "Reject invalid operations in a state.",
      "Draw a state machine before code.",
      "Distinguish State from Strategy.",
    ],
    explanationAr: [
      "المشكلة: طلب بحالة نصية وكل عملية تفحص الحالة بشروط: الإلغاء مسموح قبل الشحن فقط، والدفع مرة واحدة، والتسليم بعد الشحن. الشروط تتكاثر وتتناقض.",
      "State: كل حالة كلاس ينفذ العمليات بما يناسبها وينقل الكائن للحالة التالية. السياق يفوّض لحالته الحالية، وإضافة حالة كلاس جديد لا تعديل شروط في كل مكان.",
      "آلة الحالات (State Machine) تُرسم قبل الكود: حالات وانتقالات وأحداث. الرسم يكشف انتقالات مستحيلة وعمليات مفقودة أرخص من اكتشافها في الإنتاج.",
      "الفرق عن Strategy: الاستراتيجية يختارها العميل ويبدلها، والحالة تنتقل بنفسها بحسب الأحداث ودورة حياة الكائن. بنية متشابهة ونية مختلفة.",
    ],
    explanationEn: [
      "The problem: an order with a string state and every operation checking it conditionally: cancel only before shipping, pay once, deliver after shipping. Conditionals multiply and contradict.",
      "State: each state is a class implementing operations as fits it and moving the object to the next state. Context delegates to its current state; adding a state is a new class, not conditional edits everywhere.",
      "Draw the state machine before code: states, transitions, events. The drawing reveals impossible transitions and missing operations cheaper than discovering them in production.",
      "Difference from Strategy: clients choose and swap strategies; states transition themselves by events and object lifecycle. Similar structure, different intent.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) حالة الطلب الجديد. (2) الدفع في هذه الحالة مسموح. (3) يطبع تأكيد الدفع. (4) ينتقل الطلب لحالة مدفوع. (5) الشحن قبل الدفع. (6) يُرفض برسالة واضحة. (7) سطر فارغ. (8) حالة الطلب المدفوع. (9) دفع ثانٍ في هذه الحالة. (10) يُرفض لأنه مدفوع أصلًا. (11) الشحن بعد الدفع. (12) ينجح ويطبع التأكيد. (13) سطر فارغ. (14) سياق الطلب يفوّض لحالته. (15) يبدأ بحالة جديد. (16) الدفع يفوّض للحالة الحالية. (17) الشحن يفوّض للحالة الحالية. (18) سطر فارغ. (19) طلب جديد. (20) شحن مبكر يُرفض. (21) دفع ينجح وينقل الحالة. (22) شحن الآن ينجح.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) New order state. (2) Payment allowed in this state. (3) Prints payment confirmation. (4) Order transitions to paid state. (5) Shipping before payment. (6) Rejected with a clear message. (7) Blank line. (8) Paid order state. (9) Second payment in this state. (10) Rejected: already paid. (11) Shipping after payment. (12) Succeeds and prints confirmation. (13) Blank line. (14) Order context delegates to its state. (15) Starts in new state. (16) Pay delegates to current state. (17) Ship delegates to current state. (18) Blank line. (19) A new order. (20) Early shipping rejected. (21) Payment succeeds and transitions state. (22) Shipping now succeeds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class NewState:\n    def pay(self, order):\n        print('Paid')\n        order.state = PaidState()\n    def ship(self, order):\n        print('Cannot ship before payment')\n\nclass PaidState:\n    def pay(self, order):\n        print('Already paid')\n    def ship(self, order):\n        print('Shipped')\n\nclass Order:\n    def __init__(self): self.state = NewState()\n    def pay(self): self.state.pay(self)\n    def ship(self): self.state.ship(self)\n\norder = Order()\norder.ship()\norder.pay()\norder.ship()",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Cannot ship before payment\nPaid\nShipped",
        },
      },
      {
        title: {
          ar: "دورة حياة كاملة بانتقالات صريحة",
          en: "A full lifecycle with explicit transitions",
        },
        paragraphs: {
          ar: [
            "مستند يمر بمسودة ومراجعة ومنشور، وكل حالة تقرر ما يليها. الانتقالات مكتوبة داخل الحالات نفسها فتُقرأ دورة الحياة من الكود مباشرة.",
            "عملية غير صالحة في حالة تُرفض برسالة لا بصمت، فيتعلم العميل القاعدة من الخطأ.",
          ],
          en: [
            "A document passes draft, review, and published; each state decides what follows. Transitions written inside states themselves make the lifecycle readable directly from code.",
            "An invalid operation in a state is rejected with a message, not silence, so clients learn the rule from the error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Draft:\n    def publish(self, doc):\n        print('Sent to review')\n        doc.state = Review()\nclass Review:\n    def publish(self, doc):\n        print('Published')\n        doc.state = Published()\nclass Published:\n    def publish(self, doc):\n        print('Already published')\n\nclass Document:\n    def __init__(self): self.state = Draft()\n    def publish(self): self.state.publish(self)\n\ndoc = Document()\ndoc.publish()\ndoc.publish()\ndoc.publish()",
          explanation: {
            ar: "ثلاث نداءات وثلاث نتائج بحسب الحالة الحالية.",
            en: "Three calls, three outcomes by current state.",
          },
          expectedOutput: "Sent to review\nPublished\nAlready published",
        },
        table: {
          title: {
            ar: "قرار: كلاسات حالة أم جدول أم شروط؟",
            en: "Decision: state classes, table, or conditionals?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سلوك غني لكل حالة",
                "كلاسات State",
                "سلوك وانتقال معًا",
              ],
              cellsEn: [
                "Rich behavior per state",
                "State classes",
                "Behavior and transition together",
              ],
            },
            {
              cellsAr: ["انتقالات صرفة قليلة", "جدول انتقالات", "بساطة قاموس"],
              cellsEn: [
                "Few pure transitions",
                "Transition table",
                "Dict simplicity",
              ],
            },
            {
              cellsAr: ["حالتان بسيطتان", "شرط واحد", "لا نمط بلا ألم"],
              cellsEn: [
                "Two simple states",
                "One conditional",
                "No pattern without pain",
              ],
            },
            {
              cellsAr: ["حالات تتكاثر", "كلاسات State", "حالة جديدة كلاس جديد"],
              cellsEn: [
                "Multiplying states",
                "State classes",
                "New state, new class",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حالات بسيطة بقاموس انتقالات",
          en: "Simple states with a transition table",
        },
        paragraphs: {
          ar: [
            "حالات قليلة بلا سلوك معقد قد يكفيها جدول انتقالات: قاموس من (حالة، حدث) إلى حالة تالية، ودالة واحدة تتحقق وتنتقل. أبسط من كلاسات كاملة.",
            "اختر الشكل بحجم السلوك: جدول للانتقالات الصرفة، وكلاسات حين لكل حالة سلوك غني.",
          ],
          en: [
            "Few states with no complex behavior may need only a transition table: a dict from (state, event) to next state, and one function validating and transitioning. Simpler than full classes.",
            "Choose shape by behavior size: a table for pure transitions, classes when each state has rich behavior.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "transitions = {\n    ('new', 'pay'): 'paid',\n    ('paid', 'ship'): 'shipped',\n    ('shipped', 'deliver'): 'delivered',\n}\n\nstate = 'new'\nfor event in ['pay', 'ship', 'deliver']:\n    state = transitions[(state, event)]\n    print(event, '->', state)",
          explanation: {
            ar: "جدول انتقالات يقود طلبًا لدورة حياته كاملة.",
            en: "A transition table driving an order through its lifecycle.",
          },
          expectedOutput: "pay -> paid\nship -> shipped\ndeliver -> delivered",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم الآلة قبل الكود",
            en: "Tip: draw the machine before code",
          },
          body: {
            ar: "دوائر الحالات وأسهم الأحداث على ورقة تكشف انتقالات مستحيلة وحالات ميتة قبل كتابة سطر. الرسم أرخص مراجعة.",
            en: "State circles and event arrows on paper reveal impossible transitions and dead states before writing a line. The drawing is the cheapest review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتقالات مبعثرة",
          en: "Mistake: scattered transitions",
        },
        body: {
          ar: "تغيير الحالة من أماكن كثيرة يفقد خريطة دورة الحياة. الانتقال داخل الحالة أو جدول واحد.",
          en: "Changing state from many places loses the lifecycle map. Transitions inside states or one table.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رفض صامت",
          en: "Mistake: silent rejection",
        },
        body: {
          ar: "عملية غير صالحة تُتجاهل بصمت تخفي أخطاء العميل. ارفض برسالة أو استثناء.",
          en: "Invalid operations silently ignored hide client bugs. Reject with message or exception.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالات بلا مخرج",
          en: "Mistake: states with no exit",
        },
        body: {
          ar: "حالة ميتة لا انتقال منها قد تكون خطأ تصميم. راجع الرسم كاملًا.",
          en: "A dead state with no outgoing transition may be a design error. Review the whole drawing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حالات مصعد",
          en: "Exercise: elevator states",
        },
        prompt: {
          ar: "مصعد بحالتي متوقف ومتحرك: الحركة من المتوقف فقط والوقوف من المتحرك فقط.",
          en: "An elevator with stopped and moving states: move only from stopped, stop only from moving.",
        },
        requirements: {
          ar: ["كلاس لكل حالة.", "رفض واضح للخاطئ."],
          en: ["A class per state.", "Clear rejection of invalid."],
        },
        hint: {
          ar: "نفس شكل Order بحالتين.",
          en: "Same Order shape with two states.",
        },
        solution: {
          language: "python",
          code: "class Stopped:\n    def move(self, lift):\n        print('Moving')\n        lift.state = Moving()\n    def stop(self, lift): print('Already stopped')\nclass Moving:\n    def move(self, lift): print('Already moving')\n    def stop(self, lift):\n        print('Stopped')\n        lift.state = Stopped()\n\nclass Elevator:\n    def __init__(self): self.state = Stopped()\n    def move(self): self.state.move(self)\n    def stop(self): self.state.stop(self)\n\nlift = Elevator()\nlift.stop()\nlift.move()\nlift.move()\nlift.stop()",
          explanation: {
            ar: "مصعد يرفض التكرار وينتقل بصحة.",
            en: "An elevator rejecting repeats and transitioning correctly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جدول حالات تذكرة",
          en: "Exercise: ticket state table",
        },
        prompt: {
          ar: "جدول انتقالات تذكرة دعم: مفتوحة، قيد المعالجة، محلولة، مغلقة.",
          en: "A support ticket transition table: open, in progress, resolved, closed.",
        },
        requirements: {
          ar: ["قاموس انتقالات.", "مسار كامل مطبوع."],
          en: ["Transition dict.", "Full path printed."],
        },
        hint: {
          ar: "نفس شكل جدول الطلب.",
          en: "Same shape as the order table.",
        },
        solution: {
          language: "python",
          code: "transitions = {\n    ('open', 'start'): 'in_progress',\n    ('in_progress', 'resolve'): 'resolved',\n    ('resolved', 'close'): 'closed',\n}\nstate = 'open'\nfor event in ['start', 'resolve', 'close']:\n    state = transitions[(state, event)]\n    print(event, '->', state)",
          explanation: {
            ar: "تذكرة تعبر دورة حياتها بجدول واحد.",
            en: "A ticket crossing its lifecycle via one table.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل حالة كائن بسلوكها وانتقالاتها.",
      "السياق يفوّض لحالته الحالية.",
      "عملية غير صالحة تُرفض بوضوح.",
      "ارسم آلة الحالات قبل الكود.",
      "الحالة تنتقل بنفسها؛ الاستراتيجية يختارها العميل.",
    ],
    takeawaysEn: [
      "Each state is an object with behavior and transitions.",
      "Context delegates to its current state.",
      "Invalid operations are rejected clearly.",
      "Draw the state machine before code.",
      "States transition themselves; clients choose strategies.",
    ],
    glossary: [
      {
        term: "State Pattern",
        termAr: "نمط الحالة",
        definition: {
          ar: "سلوك يتغير بتغير كائن الحالة.",
          en: "Behavior changing with the state object.",
        },
      },
      {
        term: "State Machine",
        termAr: "آلة الحالات",
        definition: {
          ar: "خريطة حالات وانتقالات وأحداث.",
          en: "A map of states, transitions, and events.",
        },
      },
      {
        term: "Transition",
        termAr: "انتقال",
        definition: {
          ar: "عبور من حالة لأخرى بحدث.",
          en: "Crossing from one state to another on an event.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "transitions = {\n    ('new', 'pay'): 'paid',\n    ('paid', 'ship'): 'shipped',\n    ('shipped', 'deliver'): 'delivered',\n}\n\nstate = 'new'\nfor event in ['pay', 'ship', 'deliver']:\n    state = transitions[(state, event)]\n    print(event, '->', state)",
    quiz: [
      {
        questionAr: "شروط حالة متشابكة في كل عملية طلب. الحل؟",
        questionEn: "Tangled state conditionals in every order operation. Fix?",
        optionsAr: [
          "كلاس لكل حالة بسلوكها وانتقالاتها",
          "شروط أطول",
          "حالة نصية أطول",
          "حذف العمليات",
        ],
        optionsEn: [
          "A class per state with behavior and transitions",
          "Longer conditionals",
          "Longer state string",
          "Remove operations",
        ],
        answer: 0,
        explanationAr: "الحالة كائن يملك سلوكه وانتقاله.",
        explanationEn: "The state object owns its behavior and transition.",
      },
      {
        questionAr: "الفرق بين State وStrategy؟",
        questionEn: "Difference between State and Strategy?",
        optionsAr: [
          "لا فرق",
          "الحالة تنتقل بنفسها؛ الاستراتيجية يختارها العميل",
          "الحجم",
          "الاسم",
        ],
        optionsEn: [
          "No difference",
          "States transition themselves; clients choose strategies",
          "Size",
          "Name",
        ],
        answer: 1,
        explanationAr: "دورة حياة داخلية مقابل اختيار خارجي.",
        explanationEn: "Internal lifecycle versus external choice.",
      },
      {
        questionAr: "عملية غير صالحة في حالة تُتجاهل بصمت. المشكلة؟",
        questionEn:
          "An invalid operation in a state is silently ignored. Problem?",
        optionsAr: ["لا مشكلة", "سرعة", "أخطاء عميل مخفية بلا إشارة", "بساطة"],
        optionsEn: [
          "No problem",
          "Speed",
          "Hidden client bugs with no signal",
          "Simplicity",
        ],
        answer: 2,
        explanationAr: "الرفض الواضح يعلم العميل القاعدة.",
        explanationEn: "Clear rejection teaches clients the rule.",
      },
      {
        questionAr: "حالات قليلة بانتقالات صرفة بلا سلوك. الأنسب؟",
        questionEn: "Few states, pure transitions, no behavior. Best fit?",
        optionsAr: [
          "كلاسات كاملة دائمًا",
          "Singleton",
          "Flyweight",
          "جدول انتقالات بقاموس",
        ],
        optionsEn: [
          "Full classes always",
          "Singleton",
          "Flyweight",
          "A transition table dict",
        ],
        answer: 3,
        explanationAr: "الشكل بحجم السلوك؛ الجدول أبسط للصرف.",
        explanationEn:
          "Shape follows behavior size; tables are simpler for pure transitions.",
      },
    ],
  },
  {
    slug: "command-memento-patterns",
    titleAr: "الأمر (Command) والتذكار (Memento): عمليات ككائنات وتراجع آمن",
    titleEn: "Command and Memento: operations as objects and safe undo",
    summaryAr:
      "زر ينفذ، قائمة انتظار مهام، تراجع وإعادة في محرر: الأمر يجعل العملية كائنًا يُخزن ويُجدول ويُتراجع عنه، والتذكار يحفظ لقطة حالة للعودة إليها دون كشف الداخل.",
    summaryEn:
      "A button executing, a task queue, undo/redo in an editor: Command makes an operation an object that can be stored, scheduled, and undone; Memento saves a state snapshot to return to without exposing internals.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/command",
    prerequisitesAr: [
      "الدرس السابق: نمط الحالة (State): سلوك يتغير بتغير حالة الكائن.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تغليف عملية ككائن له execute.",
      "تراجع undo بعكس العملية.",
      "طابور أوامر ينفذ بترتيب.",
      "لقطة حالة Memento للاسترجاع.",
      "التمييز بين Command وMemento.",
    ],
    objectivesEn: [
      "Encapsulate an operation as an object with execute.",
      "Undo by reversing the operation.",
      "A command queue executing in order.",
      "A Memento state snapshot for restoration.",
      "Distinguish Command from Memento.",
    ],
    explanationAr: [
      "المشكلة: زر وواجهة واختصار لوحة مفاتيح كلها تنفذ الحفظ نفسه، وتراجع يحتاج عكس آخر عملية. النداء المباشر لا يُخزن ولا يُعكس ولا يُجدول.",
      "Command: عملية كائن له execute وربما undo، فيُمرر ويُخزن في طابور أو تاريخ ويُنفذ لاحقًا. المستدعي يعرف الواجهة فقط، والمستقبِل ينفذ العمل الفعلي.",
      "Memento: لقطة حالة داخلية يحفظها الكائن نفسه ويعيدها عند الطلب دون كشف بنيته. حارس التاريخ يحتفظ باللقطات ولا يفهمها؛ صاحب الحالة وحده يفسرها.",
      "التراجع بطريقتين: عكس العملية بأمر مضاد، أو استرجاع لقطة سابقة. الأول أخف ذاكرة وأصعب صحة، والثاني أبسط وأثقل. اختر بحجم الحالة.",
    ],
    explanationEn: [
      "The problem: a button, menu, and keyboard shortcut all execute the same save, and undo needs reversing the last operation. A direct call cannot be stored, reversed, or scheduled.",
      "Command: an operation object with execute and perhaps undo, passed around, stored in a queue or history, executed later. Invokers know only the interface; receivers do the actual work.",
      "Memento: an internal state snapshot the object itself saves and restores on request without exposing its structure. The history caretaker holds snapshots without understanding them; only the state owner interprets them.",
      "Undo two ways: reverse the operation with an inverse command, or restore a previous snapshot. The first is lighter on memory and harder to get right; the second simpler and heavier. Choose by state size.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مستقبِل فعلي: مصباح. (2) تشغيل المصباح. (3) إطفاء المصباح. (4) سطر فارغ. (5) أمر تشغيل ككائن. (6) يحفظ المستقبِل الذي سيعمل عليه. (7) تنفيذ الأمر يشغّل المصباح. (8) التراجع يعكس العملية بالإطفاء. (9) سطر فارغ. (10) نصنع أمرًا جاهزًا للتخزين. (11) ننفذ الأمر. (12) نتراجع عنه بعكسه.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Actual receiver: a light. (2) Turn the light on. (3) Turn the light off. (4) Blank line. (5) Turn-on command as an object. (6) Stores the receiver it acts on. (7) Executing turns the light on. (8) Undo reverses by turning off. (9) Blank line. (10) Create a storable command. (11) Execute the command. (12) Undo it by reversal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Light:\n    def on(self): print('Light on')\n    def off(self): print('Light off')\n\nclass TurnOn:\n    def __init__(self, light): self.light = light\n    def execute(self): self.light.on()\n    def undo(self): self.light.off()\n\ncommand = TurnOn(Light())\ncommand.execute()\ncommand.undo()",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Light on\nLight off",
        },
      },
      {
        title: {
          ar: "تاريخ أوامر وتراجع متعدد",
          en: "Command history and multi-level undo",
        },
        paragraphs: {
          ar: [
            "محرر نصوص ينفذ أوامر كتابة ويخزنها في تاريخ؛ التراجع يعكس آخر أمر ثم الذي قبله. كل أمر يعرف عكسه فالتاريخ بسيط.",
            "إعادة (Redo) تاريخ ثانٍ للأوامر المتراجع عنها، وأي أمر جديد يمسح تاريخ الإعادة — قاعدة المحررات الشهيرة.",
          ],
          en: [
            "A text editor executes typing commands and stores them in history; undo reverses the last command, then the one before. Each command knows its inverse, so history stays simple.",
            "Redo is a second history of undone commands, and any new command clears the redo history—the famous editor rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Editor:\n    def __init__(self): self.text = ''\n\nclass TypeCommand:\n    def __init__(self, editor, word):\n        self.editor, self.word = editor, word\n    def execute(self): self.editor.text += self.word\n    def undo(self):\n        self.editor.text = self.editor.text[:-len(self.word)]\n\neditor = Editor()\nhistory = []\nfor word in ['Hello ', 'World']:\n    cmd = TypeCommand(editor, word)\n    cmd.execute()\n    history.append(cmd)\nprint(editor.text)\nhistory.pop().undo()\nprint(editor.text)",
          explanation: {
            ar: "كتابة كلمتين ثم تراجع عن الأخيرة فقط.",
            en: "Typing two words, then undoing only the last.",
          },
          expectedOutput: "Hello World\nHello ",
        },
        table: {
          title: {
            ar: "قرار: أمر أم تذكار للتراجع؟",
            en: "Decision: Command or Memento for undo?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["عمليات قابلة للعكس", "Command بعكس", "ذاكرة خفيفة"],
              cellsEn: [
                "Reversible operations",
                "Command with inverse",
                "Light memory",
              ],
            },
            {
              cellsAr: [
                "حالة معقدة صعبة العكس",
                "Memento لقطات",
                "استرجاع كامل بسيط",
              ],
              cellsEn: [
                "Complex hard-to-reverse state",
                "Memento snapshots",
                "Simple full restoration",
              ],
            },
            {
              cellsAr: [
                "جدولة وطابور مهام",
                "Command",
                "عملية تُخزن وتنفذ لاحقًا",
              ],
              cellsEn: [
                "Scheduling and task queues",
                "Command",
                "Operation stored, executed later",
              ],
            },
            {
              cellsAr: [
                "حالة ضخمة متكررة الحفظ",
                "Command أو لقطات جزئية",
                "ذاكرة اللقطات تنفجر",
              ],
              cellsEn: [
                "Huge state saved often",
                "Command or partial snapshots",
                "Snapshot memory explodes",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تذكار: لقطة حالة للاسترجاع",
          en: "Memento: a state snapshot for restoration",
        },
        paragraphs: {
          ar: [
            "لعبة تحفظ لقطة تقدم قبل معركة صعبة وتسترجعها عند الخسارة. اللقطة كائن مغلق لا يفسره حارس الحفظ؛ اللعبة وحدها تعرف بنيته.",
            "لاحظ أن الاسترجاع يعيد الحالة كاملة دفعة واحدة، أبسط من عكس عمليات كثيرة وأثقل ذاكرة بحجم اللقطة.",
          ],
          en: [
            "A game saves a progress snapshot before a hard battle and restores it on defeat. The snapshot is a closed object the save caretaker cannot interpret; only the game knows its structure.",
            "Notice restoration returns the whole state at once—simpler than reversing many operations, heavier by snapshot size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Game:\n    def __init__(self):\n        self.level, self.score = 1, 0\n    def save(self):\n        return (self.level, self.score)\n    def restore(self, snapshot):\n        self.level, self.score = snapshot\n\n\ngame = Game()\ngame.level, game.score = 5, 900\nsnapshot = game.save()\ngame.level, game.score = 6, 100\nprint('After battle:', game.level, game.score)\ngame.restore(snapshot)\nprint('Restored:', game.level, game.score)",
          explanation: {
            ar: "لقطة قبل المعركة تسترجع التقدم كاملًا.",
            en: "A pre-battle snapshot restoring full progress.",
          },
          expectedOutput: "After battle: 6 100\nRestored: 5 900",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أمر جديد يمسح الإعادة",
            en: "Tip: a new command clears redo",
          },
          body: {
            ar: "بعد تراجع ثم كتابة جديدة، تاريخ الإعادة القديم لم يعد صالحًا. امسحه فورًا وإلا أعاد المستخدم مستقبلًا لم يعد موجودًا.",
            en: "After undo then new typing, the old redo history is invalid. Clear it immediately or users redo a future that no longer exists.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس غير دقيق",
          en: "Mistake: imprecise inverse",
        },
        body: {
          ar: "أمر تراجعه لا يعيد الحالة تمامًا يفسد التاريخ تدريجيًا. اختبر ذهابًا وإيابًا.",
          en: "A command whose undo does not fully restore state corrupts history gradually. Test round-trips.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطات ضخمة بلا حد",
          en: "Mistake: unbounded huge snapshots",
        },
        body: {
          ar: "تاريخ لقطات كاملة بلا سقف يستهلك الذاكرة. حدد عمق التاريخ.",
          en: "Full-snapshot history without a cap eats memory. Bound history depth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كشف داخل اللقطة",
          en: "Mistake: exposing snapshot internals",
        },
        body: {
          ar: "حارس يعدل اللقطة يكسر الاسترجاع. اللقطة مغلقة لصاحبها فقط.",
          en: "A caretaker modifying snapshots breaks restoration. Snapshots are closed to their owner only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أمر حذف وتراجع",
          en: "Exercise: delete command with undo",
        },
        prompt: {
          ar: "أمر يحذف عنصرًا من قائمة وتراجعه يعيده لمكانه.",
          en: "A command deleting an item from a list; undo returns it to its place.",
        },
        requirements: {
          ar: ["حفظ العنصر وموضعه.", "تراجع يعيد الترتيب."],
          en: ["Store item and position.", "Undo restores order."],
        },
        hint: {
          ar: "احفظ الفهرس عند التنفيذ.",
          en: "Store the index at execution.",
        },
        solution: {
          language: "python",
          code: "class DeleteCommand:\n    def __init__(self, items, index):\n        self.items, self.index = items, index\n        self.removed = None\n    def execute(self):\n        self.removed = self.items.pop(self.index)\n    def undo(self):\n        self.items.insert(self.index, self.removed)\n\nitems = ['a', 'b', 'c']\ncmd = DeleteCommand(items, 1)\ncmd.execute()\nprint(items)\ncmd.undo()\nprint(items)",
          explanation: {
            ar: "حذف من الوسط وتراجع يعيد الترتيب الأصلي.",
            en: "Middle deletion; undo restores original order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لقطة محرر",
          en: "Exercise: editor snapshot",
        },
        prompt: {
          ar: "محرر يحفظ لقطة نص ويسترجعها بعد تعديلات.",
          en: "An editor saving a text snapshot and restoring it after edits.",
        },
        requirements: {
          ar: ["لقطة مغلقة بسيطة.", "استرجاع كامل."],
          en: ["Simple closed snapshot.", "Full restoration."],
        },
        hint: {
          ar: "نفس شكل Game بنص.",
          en: "Same Game shape with text.",
        },
        solution: {
          language: "python",
          code: "class Editor:\n    def __init__(self): self.text = ''\n    def save(self): return self.text\n    def restore(self, snapshot): self.text = snapshot\n\neditor = Editor()\neditor.text = 'Draft one'\nsnapshot = editor.save()\neditor.text = 'Draft two changed'\nprint(editor.text)\neditor.restore(snapshot)\nprint(editor.text)",
          explanation: {
            ar: "مسودة محفوظة تسترجع بعد تعديل.",
            en: "A saved draft restored after editing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمر عملية كائن تُخزن وتُجدول وتُعكس.",
      "التاريخ أوامر منفذة وتراجع بعكسها.",
      "التذكار لقطة مغلقة يفسرها صاحبها فقط.",
      "عكس خفيف صعب؛ لقطة بسيطة ثقيلة.",
      "أمر جديد يمسح تاريخ الإعادة.",
    ],
    takeawaysEn: [
      "Command: an operation object stored, scheduled, reversed.",
      "History is executed commands; undo reverses them.",
      "Memento: a closed snapshot only its owner interprets.",
      "Inverse is light and hard; snapshot simple and heavy.",
      "A new command clears redo history.",
    ],
    glossary: [
      {
        term: "Command",
        termAr: "الأمر",
        definition: {
          ar: "عملية مغلفة ككائن قابل للتخزين والعكس.",
          en: "An operation encapsulated as a storable, reversible object.",
        },
      },
      {
        term: "Memento",
        termAr: "التذكار",
        definition: {
          ar: "لقطة حالة مغلقة للاسترجاع.",
          en: "A closed state snapshot for restoration.",
        },
      },
      {
        term: "Undo/Redo",
        termAr: "تراجع وإعادة",
        definition: {
          ar: "عكس عمليات ثم إعادة تنفيذها.",
          en: "Reversing operations then re-executing them.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Game:\n    def __init__(self):\n        self.level, self.score = 1, 0\n    def save(self):\n        return (self.level, self.score)\n    def restore(self, snapshot):\n        self.level, self.score = snapshot\n\n\ngame = Game()\ngame.level, game.score = 5, 900\nsnapshot = game.save()\ngame.level, game.score = 6, 100\nprint('After battle:', game.level, game.score)\ngame.restore(snapshot)\nprint('Restored:', game.level, game.score)",
    quiz: [
      {
        questionAr: "تراجع متعدد المستويات في محرر نصوص. الأنسب؟",
        questionEn: "Multi-level undo in a text editor. Best fit?",
        optionsAr: [
          "نسخ المستند كاملًا كل حرف",
          "أوامر بتاريخ وعكس لكل أمر",
          "حذف التراجع",
          "حفظ يدوي فقط",
        ],
        optionsEn: [
          "Copy whole document per character",
          "Commands with history and an inverse each",
          "Remove undo",
          "Manual save only",
        ],
        answer: 1,
        explanationAr: "كل أمر يعرف عكسه فالتاريخ خفيف ودقيق.",
        explanationEn:
          "Each command knows its inverse; history is light and precise.",
      },
      {
        questionAr: "حالة لعبة معقدة يصعب عكس عملياتها. التراجع؟",
        questionEn: "Complex game state, operations hard to reverse. Undo via?",
        optionsAr: [
          "عكس كل عملية",
          "لا تراجع",
          "لقطات Memento قبل الأحداث الكبيرة",
          "إعادة تشغيل",
        ],
        optionsEn: [
          "Reverse every operation",
          "No undo",
          "Memento snapshots before big events",
          "Restart",
        ],
        answer: 2,
        explanationAr: "الاسترجاع الكامل أبسط حين العكس صعب.",
        explanationEn: "Full restoration is simpler when reversal is hard.",
      },
      {
        questionAr: "مهام تُجدول لتنفذ ليلًا بترتيب. النمط؟",
        questionEn: "Tasks scheduled to run at night in order. Pattern?",
        optionsAr: [
          "Observer",
          "Flyweight",
          "Bridge",
          "Command في طابور تنفيذ",
        ],
        optionsEn: [
          "Observer",
          "Flyweight",
          "Bridge",
          "Command in an execution queue",
        ],
        answer: 3,
        explanationAr: "العملية كائن يُخزن وينفذ لاحقًا.",
        explanationEn: "The operation is an object stored and executed later.",
      },
      {
        questionAr:
          "بعد تراجع وكتابة جديدة، إعادة قديمة أعادت نصًا غريبًا. السبب؟",
        questionEn:
          "After undo and new typing, old redo restored strange text. Cause?",
        optionsAr: [
          "تاريخ الإعادة لم يُمسح عند الأمر الجديد",
          "الكتابة سريعة",
          "المحرر صغير",
          "النص طويل",
        ],
        optionsEn: [
          "Redo history was not cleared on the new command",
          "Typing is fast",
          "Editor is small",
          "Text is long",
        ],
        answer: 0,
        explanationAr: "أمر جديد يبطل مستقبل الإعادة القديم.",
        explanationEn: "A new command invalidates the old redo future.",
      },
    ],
  },
  {
    slug: "iterator-chain-of-responsibility",
    titleAr:
      "المكرر (Iterator) وسلسلة المسؤولية (Chain of Responsibility): تجوال وتمرير طلب",
    titleEn:
      "Iterator and Chain of Responsibility: traversal and request passing",
    summaryAr:
      "تجوال مجموعة دون كشف بنيتها الداخلية، وطلب يمر على معالجين حتى يقبله أحدهم: المكرر يخفي كيفية التخزين، والسلسلة تفصل مرسل الطلب عن مستقبله النهائي.",
    summaryEn:
      "Traversing a collection without exposing its internal structure, and a request passing handlers until one accepts it: Iterator hides storage mechanics; Chain separates a request's sender from its final receiver.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/iterator",
    prerequisitesAr: [
      "الدرس السابق: الأمر (Command) والتذكار (Memento): عمليات ككائنات وتراجع آمن.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تجوال مجموعة بواجهة موحدة.",
      "مكررات Python وبروتوكول __iter__.",
      "سلسلة معالجين تمرر الطلب حتى القبول.",
      "ترتيب السلسلة ونهايتها الآمنة.",
      "تطبيق على دعم فني ووسيطات.",
    ],
    objectivesEn: [
      "Traverse a collection via a unified interface.",
      "Python iterators and the __iter__ protocol.",
      "A handler chain passing requests until accepted.",
      "Chain ordering and safe termination.",
      "Apply to support desks and middleware.",
    ],
    explanationAr: [
      "المشكلة: مجموعة مخزنة شجرة أو قائمة أو قاعدة بيانات، وكل عميل يجب أن يعرف بنيتها ليتجولها. تغيير التخزين يكسر كل العملاء.",
      "Iterator: واجهة تجوال موحدة (التالي، هل يوجد تالٍ) تخفي البنية. في Python بروتوكول مدمج: __iter__ و__next__ وحلقة for تعمل على أي مكرر، والمولدات (Generators) أسهل تنفيذ.",
      "Chain of Responsibility: طلب يمر على معالجين مرتبين، كل منهم يعالجه أو يمرره للتالي. مرسل الطلب لا يعرف من سيعالجه أخيرًا، وإضافة معالج إدخال في السلسلة.",
      "وسيطات الويب سلسلة مسؤولية حية: مصادقة ثم تسجيل ثم حد معدل ثم المعالج، وكل طبقة تمرر أو توقف. ترتيب السلسلة قرار أمني وسلوكي.",
    ],
    explanationEn: [
      "The problem: a collection stored as tree, list, or database, and every client must know its structure to traverse it. Changing storage breaks all clients.",
      "Iterator: a unified traversal interface (next, has-next) hiding structure. In Python a built-in protocol: __iter__ and __next__, for loops work on any iterator, and generators are the easiest implementation.",
      "Chain of Responsibility: a request passes ordered handlers, each handling it or passing to the next. The sender does not know who finally handles it; adding a handler inserts into the chain.",
      "Web middleware is a living chain of responsibility: auth, then logging, then rate limit, then the handler; each layer passes or stops. Chain order is a security and behavior decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مكرر عد تنازلي. (2) يبدأ من قيمة معطاة. (3) __iter__ تعيد المكرر نفسه. (4) __next__ تعطي العنصر التالي. (5) عند انتهاء العد... (6) StopIteration تنهي حلقة for. (7) نحفظ القيمة الحالية للإعادة. (8) ننقص العداد للمرة القادمة. (9) نعيد القيمة المحفوظة. (10) سطر فارغ. (11) حلقة for تتجول المكرر تلقائيًا. (12) نطبع كل عدد تنازليًا.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Countdown iterator. (2) Starts from a given value. (3) __iter__ returns the iterator itself. (4) __next__ yields the next element. (5) When counting ends... (6) StopIteration ends the for loop. (7) Save current value to return. (8) Decrement for next time. (9) Return the saved value. (10) Blank line. (11) The for loop traverses the iterator automatically. (12) Print each number descending.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Countdown:\n    def __init__(self, start): self.current = start\n    def __iter__(self): return self\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value\n\nfor number in Countdown(3):\n    print(number)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "3\n2\n1",
        },
      },
      {
        title: {
          ar: "مولدات: مكرر بسطر yield",
          en: "Generators: an iterator with yield",
        },
        paragraphs: {
          ar: [
            "دالة فيها yield تصبح مولدًا يعطي قيمًا عند الطلب دون بناء قائمة كاملة في الذاكرة. تجوال ملف ضخم أو سلسلة لا نهائية بأمان.",
            "الكسل هنا فضيلة: القيمة التالية تُحسب عند طلبها فقط، فذاكرة ثابتة مهما طالت السلسلة.",
          ],
          en: [
            "A function with yield becomes a generator producing values on demand without building a full list in memory. Traverse a huge file or infinite series safely.",
            "Laziness is a virtue here: the next value computes only when requested, so memory stays constant however long the series.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def even_numbers(limit):\n    n = 0\n    while n <= limit:\n        yield n\n        n += 2\n\nfor number in even_numbers(8):\n    print(number)",
          explanation: {
            ar: "أعداد زوجية تولد عند الطلب بلا قائمة.",
            en: "Even numbers generated on demand, no list.",
          },
          expectedOutput: "0\n2\n4\n6\n8",
        },
        table: {
          title: {
            ar: "قرار: مكرر أم وصول مباشر؟ سلسلة أم نداء؟",
            en: "Decision: iterator or direct access? Chain or call?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بنية تخزين قد تتغير",
                "Iterator",
                "تجوال موحد يخفي البنية",
              ],
              cellsEn: [
                "Storage structure may change",
                "Iterator",
                "Unified traversal hides structure",
              ],
            },
            {
              cellsAr: ["قائمة بسيطة ثابتة", "for مباشرة", "لا طبقة زائدة"],
              cellsEn: [
                "Simple fixed list",
                "Direct for loop",
                "No extra layer",
              ],
            },
            {
              cellsAr: ["معالج نهائي غير معروف", "Chain", "تمرير حتى القبول"],
              cellsEn: [
                "Final handler unknown",
                "Chain",
                "Pass until accepted",
              ],
            },
            {
              cellsAr: [
                "معالج واحد معروف دائمًا",
                "نداء مباشر",
                "سلسلة بلا سبب تعقيد",
              ],
              cellsEn: [
                "One always-known handler",
                "Direct call",
                "A chain without reason is complexity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سلسلة دعم فني تمرر الطلب",
          en: "A support chain passing the request",
        },
        paragraphs: {
          ar: [
            "تذكرة بسيطة يعالجها المستوى الأول، ومعقدة تمر للثاني ثم المدير. كل معالج يقرر: أعالج أم أمرر، والمرسل لا يعرف النهاية.",
            "نهاية السلسلة يجب أن تكون آمنة: طلب لا يقبله أحد يصل لمعالج افتراضي يرد بوضوح لا يضيع بصمت.",
          ],
          en: [
            "A simple ticket is handled by level one; a complex one passes to level two, then the manager. Each handler decides: handle or pass; the sender does not know the end.",
            "The chain's end must be safe: a request nobody accepts reaches a default handler replying clearly, never vanishing silently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Handler:\n    def __init__(self, name, max_level):\n        self.name, self.max_level = name, max_level\n        self.next = None\n    def handle(self, level):\n        if level <= self.max_level:\n            print(self.name, 'handled level', level)\n        elif self.next:\n            self.next.handle(level)\n        else:\n            print('No handler for level', level)\n\nlevel1 = Handler('Level 1', 1)\nlevel2 = Handler('Level 2', 2)\nmanager = Handler('Manager', 3)\nlevel1.next = level2\nlevel2.next = manager\nlevel1.handle(1)\nlevel1.handle(3)\nlevel1.handle(9)",
          explanation: {
            ar: "طلبات تمر بالسلسلة حتى معالج قادر أو رد آمن.",
            en: "Requests pass the chain to a capable handler or a safe reply.",
          },
          expectedOutput:
            "Level 1 handled level 1\nManager handled level 3\nNo handler for level 9",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: نهاية سلسلة آمنة",
            en: "Warning: a safe chain end",
          },
          body: {
            ar: "طلب يمر بكل المعالجين ولا يقبله أحد يجب أن ينتهي برد واضح أو سجل، لا صمت. الصمت في السلسلة طلب ضائع.",
            en: "A request passing all handlers unaccepted must end with a clear reply or log, not silence. Silence in a chain is a lost request.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل مجموعة أثناء تجوالها",
          en: "Mistake: mutating a collection while traversing",
        },
        body: {
          ar: "حذف عناصر أثناء for يفسد التجوال أو يخطئ. اجمع التعديلات وطبقها بعدها.",
          en: "Deleting items during a for loop corrupts traversal or errors. Collect changes, apply after.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلسلة بلا نهاية آمنة",
          en: "Mistake: chain with no safe end",
        },
        body: {
          ar: "طلبات تضيع بصمت في آخر السلسلة. معالج افتراضي أخير دائمًا.",
          en: "Requests vanish silently at the chain's end. Always a final default handler.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب سلسلة عشوائي",
          en: "Mistake: arbitrary chain order",
        },
        body: {
          ar: "مصادقة بعد المعالج ثغرة. الترتيب قرار أمني يُراجع ويُختبر.",
          en: "Auth after the handler is a vulnerability. Order is a security decision, reviewed and tested.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مولد مربعات",
          en: "Exercise: squares generator",
        },
        prompt: {
          ar: "مولد يعطي مربعات الأعداد حتى حد معطى واطبعها بحلقة.",
          en: "A generator yielding squares up to a given limit; print them in a loop.",
        },
        requirements: {
          ar: ["yield داخل حلقة.", "لا قائمة وسيطة."],
          en: ["yield inside a loop.", "No intermediate list."],
        },
        hint: {
          ar: "نفس شكل even_numbers.",
          en: "Same shape as even_numbers.",
        },
        solution: {
          language: "python",
          code: "def squares(limit):\n    for n in range(1, limit + 1):\n        yield n * n\n\nfor value in squares(4):\n    print(value)",
          explanation: {
            ar: "مربعات تولد عند الطلب واحدًا واحدًا.",
            en: "Squares generated on demand, one by one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سلسلة اعتماد مصروف",
          en: "Exercise: expense approval chain",
        },
        prompt: {
          ar: "اعتماد مصروف: موظف حتى 100، مدير حتى 1000، مدير عام فوق ذلك.",
          en: "Expense approval: employee up to 100, manager up to 1000, director above.",
        },
        requirements: {
          ar: ["ثلاثة معالجين مرتبين.", "نهاية آمنة واضحة."],
          en: ["Three ordered handlers.", "A clear safe end."],
        },
        hint: {
          ar: "نفس شكل Handler بمبالغ.",
          en: "Same Handler shape with amounts.",
        },
        solution: {
          language: "python",
          code: "class Approver:\n    def __init__(self, name, limit):\n        self.name, self.limit = name, limit\n        self.next = None\n    def approve(self, amount):\n        if amount <= self.limit:\n            print(self.name, 'approved', amount)\n        elif self.next:\n            self.next.approve(amount)\n        else:\n            print('Rejected:', amount)\n\nemployee = Approver('Employee', 100)\nmanager = Approver('Manager', 1000)\ndirector = Approver('Director', 100000)\nemployee.next = manager\nmanager.next = director\nemployee.approve(50)\nemployee.approve(500)\nemployee.approve(5000)",
          explanation: {
            ar: "مصروفات تصعد السلسلة حتى صاحب الصلاحية.",
            en: "Expenses climb the chain to the authorized approver.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المكرر يجول مجموعة دون كشف بنيتها.",
      "مولدات Python أسهل مكرر كسول.",
      "السلسلة تمرر طلبًا حتى يقبله معالج.",
      "نهاية السلسلة رد آمن لا صمت.",
      "ترتيب السلسلة قرار أمني وسلوكي.",
    ],
    takeawaysEn: [
      "Iterator traverses a collection without exposing structure.",
      "Python generators are the easiest lazy iterator.",
      "Chain passes a request until a handler accepts.",
      "Chain end is a safe reply, not silence.",
      "Chain order is a security and behavior decision.",
    ],
    glossary: [
      {
        term: "Iterator",
        termAr: "المكرر",
        definition: {
          ar: "واجهة تجوال موحدة تخفي البنية.",
          en: "Unified traversal interface hiding structure.",
        },
      },
      {
        term: "Generator",
        termAr: "المولد",
        definition: {
          ar: "دالة yield تعطي قيمًا عند الطلب.",
          en: "A yield function producing values on demand.",
        },
      },
      {
        term: "Chain of Responsibility",
        termAr: "سلسلة المسؤولية",
        definition: {
          ar: "معالجون مرتبون يمررون الطلب حتى القبول.",
          en: "Ordered handlers passing a request until accepted.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Handler:\n    def __init__(self, name, max_level):\n        self.name, self.max_level = name, max_level\n        self.next = None\n    def handle(self, level):\n        if level <= self.max_level:\n            print(self.name, 'handled level', level)\n        elif self.next:\n            self.next.handle(level)\n        else:\n            print('No handler for level', level)\n\nlevel1 = Handler('Level 1', 1)\nlevel2 = Handler('Level 2', 2)\nmanager = Handler('Manager', 3)\nlevel1.next = level2\nlevel2.next = manager\nlevel1.handle(1)\nlevel1.handle(3)\nlevel1.handle(9)",
    quiz: [
      {
        questionAr: "تجوال شجرة وقائمة وقاعدة بواجهة واحدة. النمط؟",
        questionEn:
          "Traversing tree, list, and database via one interface. Pattern?",
        optionsAr: [
          "Singleton",
          "Facade",
          "Iterator يخفي بنية التخزين",
          "Builder",
        ],
        optionsEn: [
          "Singleton",
          "Facade",
          "Iterator hiding storage structure",
          "Builder",
        ],
        answer: 2,
        explanationAr: "واجهة تجوال موحدة تفصل العميل عن البنية.",
        explanationEn:
          "A unified traversal interface separates clients from structure.",
      },
      {
        questionAr: "طلب اعتماد يصعد حتى صاحب صلاحية. النمط؟",
        questionEn:
          "An approval request climbs to the authorized person. Pattern?",
        optionsAr: [
          "Observer",
          "Prototype",
          "Flyweight",
          "Chain of Responsibility",
        ],
        optionsEn: [
          "Observer",
          "Prototype",
          "Flyweight",
          "Chain of Responsibility",
        ],
        answer: 3,
        explanationAr: "معالجون مرتبون يمررون حتى القبول.",
        explanationEn: "Ordered handlers pass until acceptance.",
      },
      {
        questionAr: "طلبات تختفي بصمت في آخر السلسلة. النقص؟",
        questionEn:
          "Requests vanish silently at the chain's end. Missing piece?",
        optionsAr: [
          "معالج افتراضي أخير برد واضح",
          "معالجون أكثر",
          "سلسلة أطول",
          "تجاهل",
        ],
        optionsEn: [
          "A final default handler with a clear reply",
          "More handlers",
          "Longer chain",
          "Ignore",
        ],
        answer: 0,
        explanationAr: "نهاية آمنة شرط صحة السلسلة.",
        explanationEn: "A safe end is a chain correctness condition.",
      },
      {
        questionAr: "حذف عناصر أثناء حلقة for على نفس القائمة. الخطر؟",
        questionEn:
          "Deleting items during a for loop over the same list. Danger?",
        optionsAr: ["لا خطر", "تجوال فاسد أو عناصر تُتخطى", "سرعة", "ذاكرة أقل"],
        optionsEn: [
          "No danger",
          "Corrupted traversal or skipped items",
          "Speed",
          "Less memory",
        ],
        answer: 1,
        explanationAr: "اجمع التعديلات وطبقها بعد التجوال.",
        explanationEn: "Collect changes and apply them after traversal.",
      },
    ],
  },
  {
    slug: "visitor-interpreter-patterns",
    titleAr:
      "الزائر (Visitor) والمفسر (Interpreter): عمليات على بنية وقواعد لغة صغيرة",
    titleEn:
      "Visitor and Interpreter: operations over a structure and small-language rules",
    summaryAr:
      "عمليات جديدة على بنية ثابتة دون تعديل كلاساتها، وقواعد حساب أو بحث صغيرة تُفسر كشجرة تعبيرات: الزائر يضيف عمليات، والمفسر ينفذ لغة مصغرة بقواعدها.",
    summaryEn:
      "New operations over a stable structure without modifying its classes, and small calculation or search rules interpreted as an expression tree: Visitor adds operations; Interpreter executes a mini-language by its rules.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/visitor",
    prerequisitesAr: [
      "الدرس السابق: المكرر (Iterator) وسلسلة المسؤولية (Chain of Responsibility): تجوال وتمرير طلب.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "إضافة عملية لبنية دون تعديل كلاساتها.",
      "إرسال مزدوج (Double Dispatch) ببساطة.",
      "شجرة تعبيرات تُفسر بقواعد.",
      "مفسر بحث أو حساب مصغر.",
      "معرفة ثمن إضافة نوع عنصر جديد.",
    ],
    objectivesEn: [
      "Add an operation to a structure without modifying its classes.",
      "Double dispatch, simply.",
      "An expression tree interpreted by rules.",
      "A mini search or calculation interpreter.",
      "Know the cost of adding a new element type.",
    ],
    explanationAr: [
      "المشكلة: بنية أشكال ثابتة وعمليات تتكاثر عليها: مساحة، رسم، تصدير، تسعير. إضافة كل عملية لكل كلاس شكل تعديل واسع متكرر.",
      "Visitor: العملية زائر له دالة لكل نوع عنصر، وكل عنصر يقبل الزائر وينادي الدالة المناسبة لنوعه — إرسال مزدوج. عملية جديدة زائر جديد، والبنية لا تُلمس.",
      "Interpreter: قواعد لغة صغيرة تصبح شجرة تعبيرات، وكل عقدة تفسر نفسها: عدد، جمع، ضرب. محركات قواعد وبحث وتصفية مصغرة تعيش بهذا النمط.",
      "الثمن المتبادل: الزائر يجعل إضافة عملية سهلة وإضافة نوع عنصر صعبة (كل الزوار يتعدلون). اختره حين تستقر الأنواع وتتكاثر العمليات، عكس OCP المعتاد.",
    ],
    explanationEn: [
      "The problem: a stable shape structure with multiplying operations: area, drawing, export, pricing. Adding each operation to every shape class is wide repeated editing.",
      "Visitor: the operation is a visitor with a method per element type; each element accepts the visitor and calls the method matching its type—double dispatch. A new operation is a new visitor; the structure is untouched.",
      "Interpreter: small-language rules become an expression tree; each node interprets itself: number, addition, multiplication. Mini rule, search, and filter engines live by this pattern.",
      "The trade-off: Visitor makes adding operations easy and adding element types hard (every visitor changes). Choose it when types are stable and operations multiply—the reverse of usual OCP.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) عنصر دائرة في البنية الثابتة. (2) يقبل زائرًا وينادي دالته الخاصة. (3) إرسال مزدوج: النوع يختار الدالة. (4) عنصر مربع في نفس البنية. (5) يقبل الزائر بدالته الخاصة. (6) ينادي visit_square المناسبة. (7) سطر فارغ. (8) زائر عملية المساحة. (9) مساحة الدائرة بقاعدتها. (10) مساحة المربع بقاعدته. (11) سطر فارغ. (12) قائمة أشكال مختلطة الأنواع. (13) زائر واحد للعملية كلها. (14) نمر على كل شكل. (15) كل شكل يختار دالة الزائر بنوعه.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Circle element in the stable structure. (2) Accepts a visitor, calls its specific method. (3) Double dispatch: type chooses the method. (4) Square element in the same structure. (5) Accepts the visitor with its specific method. (6) Calls the matching visit_square. (7) Blank line. (8) Area operation visitor. (9) Circle area by its rule. (10) Square area by its rule. (11) Blank line. (12) Mixed-type shape list. (13) One visitor for the whole operation. (14) Iterate every shape. (15) Each shape chooses the visitor method by type.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Circle:\n    def accept(self, visitor):\n        return visitor.visit_circle(self)\nclass Square:\n    def accept(self, visitor):\n        return visitor.visit_square(self)\n\nclass AreaVisitor:\n    def visit_circle(self, circle): return 3.14 * 2 * 2\n    def visit_square(self, square): return 3 * 3\n\nshapes = [Circle(), Square()]\nvisitor = AreaVisitor()\nfor shape in shapes:\n    print(shape.accept(visitor))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "12.56\n9",
        },
      },
      {
        title: {
          ar: "عملية جديدة بزائر جديد فقط",
          en: "A new operation via a new visitor only",
        },
        paragraphs: {
          ar: [
            "تصدير الأشكال نصًا عملية ثانية بزائر جديد، وكلاسات الأشكال لم تُلمس. عمليات تتكاثر والبنية ثابتة: هذا موطن الزائر المثالي.",
            "قارن بإضافة نوع شكل جديد: كل الزوار يحتاجون دالة له. الثمن واضح ومقبول حين تستقر الأنواع.",
          ],
          en: [
            "Exporting shapes as text is a second operation via a new visitor; shape classes untouched. Operations multiply, structure stable: the visitor's ideal home.",
            "Compare adding a new shape type: every visitor needs a method for it. The cost is clear and acceptable when types are stable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Circle:\n    def accept(self, visitor): return visitor.visit_circle(self)\nclass Square:\n    def accept(self, visitor): return visitor.visit_square(self)\n\nclass ExportVisitor:\n    def visit_circle(self, circle): return '<circle r=2/>'\n    def visit_square(self, square): return '<square s=3/>'\n\nfor shape in [Circle(), Square()]:\n    print(shape.accept(ExportVisitor()))",
          explanation: {
            ar: "عملية تصدير جديدة دون لمس كلاسات الأشكال.",
            en: "A new export operation without touching shape classes.",
          },
          expectedOutput: "<circle r=2/>\n<square s=3/>",
        },
        table: {
          title: {
            ar: "قرار: زائر أم دوال في الكلاسات؟",
            en: "Decision: Visitor or methods in classes?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أنواع ثابتة وعمليات تتكاثر",
                "Visitor",
                "عملية جديدة زائر جديد",
              ],
              cellsEn: [
                "Stable types, multiplying operations",
                "Visitor",
                "New operation, new visitor",
              ],
            },
            {
              cellsAr: [
                "أنواع تتكاثر",
                "دوال في الكلاسات",
                "نوع جديد لا يعدل الجميع",
              ],
              cellsEn: [
                "Multiplying types",
                "Methods in classes",
                "New type edits nobody else",
              ],
            },
            {
              cellsAr: [
                "قواعد لغة صغيرة",
                "Interpreter",
                "شجرة تعبيرات تفسر نفسها",
              ],
              cellsEn: [
                "Small-language rules",
                "Interpreter",
                "Expression tree interpreting itself",
              ],
            },
            {
              cellsAr: [
                "لغة معقدة كبيرة",
                "مكتبة تحليل جاهزة",
                "لا تبنِ مترجمًا يدويًا",
              ],
              cellsEn: [
                "Large complex language",
                "Ready parsing library",
                "Do not hand-build a compiler",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مفسر تعبيرات حسابية",
          en: "An arithmetic expression interpreter",
        },
        paragraphs: {
          ar: [
            "شجرة تعبير: جمع وضرب وأعداد، وكل عقدة تفسر نفسها بتفسير أبنائها. تعبير (2+3)*4 يبنى عقدًا وينفذ بقاعدة كل عقدة.",
            "محركات قواعد العمل والبحث المتقدم تبني شجرات مشابهة من نص المستخدم ثم تفسرها بأمان دون تنفيذ كود خام.",
          ],
          en: [
            "An expression tree: addition, multiplication, numbers; each node interprets itself by interpreting children. The expression (2+3)*4 builds as nodes and executes by each node's rule.",
            "Business-rule and advanced-search engines build similar trees from user text and interpret them safely without executing raw code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Number:\n    def __init__(self, value): self.value = value\n    def interpret(self): return self.value\nclass Add:\n    def __init__(self, left, right):\n        self.left, self.right = left, right\n    def interpret(self):\n        return self.left.interpret() + self.right.interpret()\nclass Multiply:\n    def __init__(self, left, right):\n        self.left, self.right = left, right\n    def interpret(self):\n        return self.left.interpret() * self.right.interpret()\n\nexpr = Multiply(Add(Number(2), Number(3)), Number(4))\nprint(expr.interpret())",
          explanation: {
            ar: "شجرة تعبير تفسر نفسها عقدة عقدة.",
            en: "An expression tree interpreting itself node by node.",
          },
          expectedOutput: "20",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: لا تفسر كود مستخدم خام",
            en: "Warning: never interpret raw user code",
          },
          body: {
            ar: "مفسر قواعدك يبني شجرة من قواعد آمنة محددة؛ تنفيذ نص مستخدم ككود Python ثغرة تنفيذ كاملة. قواعد مغلقة دائمًا.",
            en: "Your rule interpreter builds a tree from defined safe rules; executing user text as Python code is a full code-execution vulnerability. Closed rules, always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: زائر وأنواع تتكاثر",
          en: "Mistake: Visitor with multiplying types",
        },
        body: {
          ar: "كل نوع جديد يعدل كل الزوار. الزائر لأنواع مستقرة فقط.",
          en: "Each new type edits every visitor. Visitor is for stable types only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفسر للغة كبيرة",
          en: "Mistake: interpreter for a large language",
        },
        body: {
          ar: "قواعد معقدة متداخلة تحتاج محللًا حقيقيًا لا شجرة يدوية هشة.",
          en: "Complex nested rules need a real parser, not a fragile hand-built tree.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنفيذ نص مستخدم",
          en: "Mistake: executing user text",
        },
        body: {
          ar: "eval على مدخلات مستخدم تنفيذ كود كامل. قواعد مغلقة آمنة فقط.",
          en: "eval on user input is full code execution. Closed safe rules only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: زائر تسعير",
          en: "Exercise: pricing visitor",
        },
        prompt: {
          ar: "زائر يسعّر كتابًا ولعبة بقواعد مختلفة دون تعديل كلاسيهما.",
          en: "A visitor pricing a book and a toy by different rules without modifying their classes.",
        },
        requirements: {
          ar: ["accept في كل عنصر.", "دالة زائر لكل نوع."],
          en: ["accept in each element.", "A visitor method per type."],
        },
        hint: {
          ar: "نفس شكل AreaVisitor.",
          en: "Same shape as AreaVisitor.",
        },
        solution: {
          language: "python",
          code: "class Book:\n    def accept(self, visitor): return visitor.visit_book(self)\nclass Toy:\n    def accept(self, visitor): return visitor.visit_toy(self)\n\nclass PriceVisitor:\n    def visit_book(self, book): return 50\n    def visit_toy(self, toy): return 80\n\nfor item in [Book(), Toy()]:\n    print(item.accept(PriceVisitor()))",
          explanation: {
            ar: "تسعير نوعين بزائر واحد وبنية ثابتة.",
            en: "Pricing two types with one visitor, stable structure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مفسر خصم",
          en: "Exercise: discount interpreter",
        },
        prompt: {
          ar: "شجرة تعبير: سعر ناقص خصم، بعقد Number وSubtract تفسر نفسها.",
          en: "An expression tree: price minus discount, with Number and Subtract nodes interpreting themselves.",
        },
        requirements: {
          ar: ["عقد تفسر أبناءها.", "نتيجة حسابية صحيحة."],
          en: ["Nodes interpret children.", "Correct arithmetic result."],
        },
        hint: {
          ar: "نفس شكل Add بطرح.",
          en: "Same Add shape with subtraction.",
        },
        solution: {
          language: "python",
          code: "class Number:\n    def __init__(self, value): self.value = value\n    def interpret(self): return self.value\nclass Subtract:\n    def __init__(self, left, right):\n        self.left, self.right = left, right\n    def interpret(self):\n        return self.left.interpret() - self.right.interpret()\n\nprint(Subtract(Number(200), Number(30)).interpret())",
          explanation: {
            ar: "تعبير خصم يفسر نفسه لنتيجة 170.",
            en: "A discount expression interpreting itself to 170.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الزائر يضيف عمليات لبنية ثابتة دون لمسها.",
      "إرسال مزدوج: العنصر يختار دالة الزائر.",
      "نوع جديد يعدل كل الزوار؛ أنواع مستقرة شرط.",
      "المفسر شجرة تعبيرات تفسر نفسها.",
      "قواعد مغلقة آمنة؛ لا تنفيذ نص مستخدم.",
    ],
    takeawaysEn: [
      "Visitor adds operations to a stable structure untouched.",
      "Double dispatch: the element chooses the visitor method.",
      "New types edit every visitor; stable types required.",
      "Interpreter: an expression tree interpreting itself.",
      "Closed safe rules; never execute user text.",
    ],
    glossary: [
      {
        term: "Visitor",
        termAr: "الزائر",
        definition: {
          ar: "عملية خارجية على بنية ثابتة الأنواع.",
          en: "An external operation over a stable-type structure.",
        },
      },
      {
        term: "Double Dispatch",
        termAr: "إرسال مزدوج",
        definition: {
          ar: "العنصر والزائر يختاران الدالة معًا.",
          en: "Element and visitor together choose the method.",
        },
      },
      {
        term: "Interpreter",
        termAr: "المفسر",
        definition: {
          ar: "شجرة قواعد لغة صغيرة تنفذ نفسها.",
          en: "A small-language rule tree executing itself.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Number:\n    def __init__(self, value): self.value = value\n    def interpret(self): return self.value\nclass Add:\n    def __init__(self, left, right):\n        self.left, self.right = left, right\n    def interpret(self):\n        return self.left.interpret() + self.right.interpret()\nclass Multiply:\n    def __init__(self, left, right):\n        self.left, self.right = left, right\n    def interpret(self):\n        return self.left.interpret() * self.right.interpret()\n\nexpr = Multiply(Add(Number(2), Number(3)), Number(4))\nprint(expr.interpret())",
    quiz: [
      {
        questionAr: "عمليات تتكاثر على أشكال ثابتة الأنواع. النمط؟",
        questionEn: "Operations multiply over stable-type shapes. Pattern?",
        optionsAr: [
          "Singleton",
          "Proxy",
          "Flyweight",
          "Visitor: عملية جديدة زائر جديد",
        ],
        optionsEn: [
          "Singleton",
          "Proxy",
          "Flyweight",
          "Visitor: new operation, new visitor",
        ],
        answer: 3,
        explanationAr: "البنية لا تُلمس والعمليات تضاف خارجيًا.",
        explanationEn: "Structure untouched; operations added externally.",
      },
      {
        questionAr: "أنواع عناصر تتكاثر كل أسبوع. تحذير الزائر؟",
        questionEn: "Element types multiply weekly. Visitor warning?",
        optionsAr: [
          "كل نوع يعدل كل الزوار؛ تجنبه",
          "مثالي دائمًا",
          "أسرع",
          "أبسط",
        ],
        optionsEn: [
          "Each type edits every visitor; avoid it",
          "Always ideal",
          "Faster",
          "Simpler",
        ],
        answer: 0,
        explanationAr: "الزائر لأنواع مستقرة وعمليات متكاثرة.",
        explanationEn:
          "Visitor is for stable types and multiplying operations.",
      },
      {
        questionAr: "قواعد بحث صغيرة من المستخدم تنفذ بأمان. النمط؟",
        questionEn: "Small user search rules executed safely. Pattern?",
        optionsAr: [
          "eval مباشرة",
          "Interpreter بشجرة قواعد مغلقة",
          "Singleton",
          "Adapter",
        ],
        optionsEn: [
          "Direct eval",
          "Interpreter with a closed rule tree",
          "Singleton",
          "Adapter",
        ],
        answer: 1,
        explanationAr: "شجرة قواعد آمنة لا تنفيذ كود خام.",
        explanationEn: "A safe rule tree, not raw code execution.",
      },
      {
        questionAr: "تنفيذ نص مستخدم بـeval. الحكم؟",
        questionEn: "Executing user text with eval. Verdict?",
        optionsAr: [
          "مقبول إن كان سريعًا",
          "مقبول داخليًا",
          "ثغرة تنفيذ كود كاملة ممنوعة",
          "لا مشكلة",
        ],
        optionsEn: [
          "Fine if fast",
          "Fine internally",
          "A full code-execution vulnerability; forbidden",
          "No problem",
        ],
        answer: 2,
        explanationAr: "قواعد مغلقة محددة فقط تفسر مدخلات المستخدم.",
        explanationEn: "Only defined closed rules interpret user input.",
      },
    ],
  },
  {
    slug: "patterns-capstone-checkout",
    titleAr: "المشروع الختامي (Capstone): نظام دفع يجمع الأنماط بوعي",
    titleEn: "Capstone: a checkout system combining patterns consciously",
    summaryAr:
      "مشروع ختامي بروبرك 100 نقطة: نظام دفع متجر يجمع مصنعًا واستراتيجية ومراقبًا وحالة ومزخرفًا وأمرًا، مع توثيق قرار كل نمط بمشكلته لا باسمه، واختبارات تثبت السلوك.",
    summaryEn:
      "A capstone with a 100-point rubric: a store checkout combining factory, strategy, observer, state, decorator, and command, documenting each pattern by its problem not its name, with tests proving behavior.",
    duration: "120 دقيقة",
    source: "https://refactoring.guru/design-patterns",
    prerequisitesAr: [
      "الدرس السابق: الزائر (Visitor) والمفسر (Interpreter): عمليات على بنية وقواعد لغة صغيرة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "دمج ستة أنماط في نظام واحد متماسك.",
      "تبرير كل نمط بمشكلة حقيقية.",
      "اختبار سلوك النظام من طرف لطرف.",
      "روبرك تقييم ذاتي 100 نقطة.",
      "رفض أنماط لا تبررها مشكلة.",
    ],
    objectivesEn: [
      "Combine six patterns in one coherent system.",
      "Justify each pattern by a real problem.",
      "Test system behavior end to end.",
      "A 100-point self-assessment rubric.",
      "Reject patterns no problem justifies.",
    ],
    explanationAr: [
      "المشروع: دفع متجر بوسائل دفع تنشأ بمصنع، خصومات استراتيجيات تتبادل، إشعارات مراقبين عند إتمام الطلب، حالة طلب تنتقل بأمان، تسجيل مزخرف حول الدفع، وأمر إلغاء قابل للتراجع.",
      "قاعدة المشروع الذهبية: كل نمط يوثق بمشكلته أولًا. مصنع لأن وسائل الدفع تتكاثر، استراتيجية لأن سياسات الخصم تتبدل، مراقب لأن مهتمين كثيرين بالإتمام، حالة لأن دورة حياة الطلب صارمة.",
      "روبرك 100 نقطة: صحة سلوك 30، تبرير أنماط 25، اختبارات 20، فصل مسؤوليات 15، توثيق قرارات 10. أقل من 60 إعادة بناء لا تجميل.",
      "المهارة الختامية رفض الأنماط: نظام صغير بلا تكاثر أنواع أو تبدل سياسات لا يحتاج مصنعًا ولا استراتيجية. المهندس يختار أبسط تصميم يحل مشكلة اليوم ويحتمل تغير الغد المتوقع.",
    ],
    explanationEn: [
      "The project: store checkout with payment methods created by a factory, discount strategies swapping, observer notifications on order completion, order state transitioning safely, logging decorator around payment, and a cancellable undoable command.",
      "The project's golden rule: each pattern documented by its problem first. Factory because payment methods multiply, Strategy because discount policies swap, Observer because many care about completion, State because order lifecycle is strict.",
      "100-point rubric: behavior correctness 30, pattern justification 25, tests 20, responsibility separation 15, decision documentation 10. Below 60 means rebuild, not cosmetics.",
      "The final skill is rejecting patterns: a small system with no multiplying types or swapping policies needs no factory or strategy. Engineers choose the simplest design solving today's problem and tolerating expected tomorrow change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) وسيلة دفع بالبطاقة. (2) دفعها يطبع المبلغ. (3) سطر فارغ. (4) مصنع وسائل دفع بسيط. (5) يعيد وسيلة الدفع المطلوبة. (6) سطر فارغ. (7) استراتيجية خصم عشرة بالمئة. (8) تعيد السعر بعد الخصم. (9) سطر فارغ. (10) نحسب المجموع بالاستراتيجية. (11) ندفع عبر المصنع بالمجموع المخفض.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Card payment method. (2) Its pay prints the amount. (3) Blank line. (4) Simple payment factory. (5) Returns the requested payment method. (6) Blank line. (7) Ten-percent discount strategy. (8) Returns price after discount. (9) Blank line. (10) Compute total via strategy. (11) Pay through factory with discounted total.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self, amount): print('Card paid', amount)\n\ndef make_payment(kind):\n    return Card()\n\ndef percent_off(total):\n    return total * 0.9\n\ntotal = percent_off(200)\nmake_payment('card').pay(total)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Card paid 180.0",
        },
      },
      {
        title: {
          ar: "النظام الكامل: مصنع واستراتيجية ومراقب وحالة",
          en: "The full system: factory, strategy, observer, state",
        },
        paragraphs: {
          ar: [
            "طلب يبدأ جديدًا، يدفع بوسيلة من مصنع وسعر من استراتيجية، ينتقل لمدفوع، ويشعر مراقبين بالإتمام. كل نمط في موضعه بمشكلته.",
            "اقرأ التدفق: حالة ترفض الدفع المكرر، استراتيجية تحسب، مصنع ينشئ، مراقبون يُشعرون. أربعة أنماط تتعاون بلا تشابك.",
          ],
          en: [
            "An order starts new, pays via a factory method and strategy price, transitions to paid, and notifies observers of completion. Each pattern in place, by its problem.",
            "Read the flow: state rejects duplicate payment, strategy computes, factory creates, observers are notified. Four patterns cooperating without tangling.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self, amount): print('Card paid', amount)\n\ndef make_payment(kind):\n    return Card()\n\nclass Order:\n    def __init__(self, total, discount):\n        self.total, self.discount = total, discount\n        self.state = 'new'\n        self.observers = []\n    def subscribe(self, fn): self.observers.append(fn)\n    def checkout(self, kind):\n        if self.state != 'new':\n            print('Already processed')\n            return\n        amount = self.discount(self.total)\n        make_payment(kind).pay(amount)\n        self.state = 'paid'\n        for fn in self.observers:\n            fn(amount)\n\norder = Order(200, lambda t: t * 0.9)\norder.subscribe(lambda a: print('Email receipt', a))\norder.subscribe(lambda a: print('Warehouse notified', a))\norder.checkout('card')\norder.checkout('card')",
          explanation: {
            ar: "دفع كامل مرة واحدة وإشعار مراقبين ورفض تكرار.",
            en: "One complete payment, observer notification, duplicate rejection.",
          },
          expectedOutput:
            "Card paid 180.0\nEmail receipt 180.0\nWarehouse notified 180.0\nAlready processed",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي (100 نقطة)",
            en: "Capstone rubric (100 points)",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صحة سلوك من طرف لطرف",
                "30 نقطة",
                "دفع وإشعار ورفض تكرار يعمل",
              ],
              cellsEn: [
                "End-to-end behavior correctness",
                "30 points",
                "Payment, notification, duplicate rejection work",
              ],
            },
            {
              cellsAr: [
                "تبرير كل نمط بمشكلة",
                "25 نقطة",
                "مشكلة موثقة قبل الاسم",
              ],
              cellsEn: [
                "Each pattern justified by a problem",
                "25 points",
                "Problem documented before the name",
              ],
            },
            {
              cellsAr: ["اختبارات سلوك", "20 نقطة", "حالات نجاح ورفض وتراجع"],
              cellsEn: [
                "Behavior tests",
                "20 points",
                "Success, rejection, and undo cases",
              ],
            },
            {
              cellsAr: [
                "فصل مسؤوليات وتوثيق",
                "25 نقطة",
                "كل نمط في موضعه وقراراته مكتوبة",
              ],
              cellsEn: [
                "Separation and documentation",
                "25 points",
                "Each pattern in place, decisions written",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مزخرف تسجيل وأمر إلغاء قابل للتراجع",
          en: "Logging decorator and undoable cancel command",
        },
        paragraphs: {
          ar: [
            "تسجيل حول الدفع بمزخرف لا يلمس وسيلة الدفع، وإلغاء طلب كأمر له تنفيذ وتراجع يعيد الحالة. نمطان آخران بمشكلتين حقيقيتين: رؤية تشغيلية وتراجع آمن.",
            "بهذا اكتملت الستة: مصنع، استراتيجية، مراقب، حالة، مزخرف، أمر — كل بمشكلة موثقة.",
          ],
          en: [
            "Logging around payment via a decorator not touching the payment method, and order cancellation as a command with execute and undo restoring state. Two more patterns with real problems: operational visibility and safe undo.",
            "That completes six: factory, strategy, observer, state, decorator, command—each with a documented problem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self, amount): print('Card paid', amount)\n\nclass LoggedPayment:\n    def __init__(self, inner): self.inner = inner\n    def pay(self, amount):\n        print('[log] paying', amount)\n        self.inner.pay(amount)\n\nclass CancelOrder:\n    def __init__(self, order): self.order = order\n    def execute(self):\n        self.previous = self.order['state']\n        self.order['state'] = 'cancelled'\n        print('Cancelled')\n    def undo(self):\n        self.order['state'] = self.previous\n        print('Restored to', self.previous)\n\nLoggedPayment(Card()).pay(180)\norder = {'state': 'paid'}\ncancel = CancelOrder(order)\ncancel.execute()\ncancel.undo()",
          explanation: {
            ar: "تسجيل حول دفع وإلغاء يُتراجع عنه بأمان.",
            en: "Logging around payment; cancellation safely undone.",
          },
          expectedOutput:
            "[log] paying 180\nCard paid 180\nCancelled\nRestored to paid",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق قرار الرفض أيضًا",
            en: "Tip: document rejection decisions too",
          },
          body: {
            ar: "اكتب لماذا لم تستخدم Singleton أو Visitor هنا. قرارات الرفض الموثقة علامة مهندس يختار بوعي لا يجمع أنماطًا.",
            en: "Write why you did not use Singleton or Visitor here. Documented rejections mark an engineer choosing consciously, not collecting patterns.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أنماط استعراضية",
          en: "Mistake: show-off patterns",
        },
        body: {
          ar: "ستة أنماط بلا مشاكل حقيقية متاهة. كل نمط بمشكلة أو يُحذف.",
          en: "Six patterns with no real problems are a maze. Each pattern by a problem or deleted.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا اختبارات سلوك",
          en: "Mistake: no behavior tests",
        },
        body: {
          ar: "نظام أنماط بلا اختبار ادعاء. اختبر نجاحًا ورفضًا وتراجعًا.",
          en: "A pattern system without tests is a claim. Test success, rejection, undo.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشابك الأنماط",
          en: "Mistake: tangled patterns",
        },
        body: {
          ar: "مصنع يعرف المراقبين واستراتيجية تعرف الحالة يلغي الفصل. حدود واضحة.",
          en: "Factory knowing observers and strategy knowing state cancel separation. Clear boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسيلة دفع ثانية",
          en: "Exercise: a second payment method",
        },
        prompt: {
          ar: "أضف Wallet للمصنع بسجل أنواع وادفع بها دون تعديل الطلب.",
          en: "Add Wallet to the factory via a type registry and pay with it without editing Order.",
        },
        requirements: {
          ar: ["تسجيل نوع جديد.", "الطلب كما هو."],
          en: ["Register a new type.", "Order unchanged."],
        },
        hint: {
          ar: "قاموس أنواع في المصنع.",
          en: "A type dict in the factory.",
        },
        solution: {
          language: "python",
          code: "class Card:\n    def pay(self, amount): print('Card', amount)\nclass Wallet:\n    def pay(self, amount): print('Wallet', amount)\n\nregistry = {'card': Card, 'wallet': Wallet}\ndef make_payment(kind):\n    return registry[kind]()\n\nmake_payment('wallet').pay(90)",
          explanation: {
            ar: "وسيلة جديدة بالتسجيل لا بتعديل المستدعي.",
            en: "A new method by registration, not caller edits.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار رفض التكرار",
          en: "Exercise: test duplicate rejection",
        },
        prompt: {
          ar: "اكتب فحصًا يؤكد أن دفعًا ثانيًا لا يغير حالة طلب مدفوع.",
          en: "Write a check asserting a second payment does not change a paid order's state.",
        },
        requirements: {
          ar: ["assert على الحالة.", "دفعان متتاليان."],
          en: ["Assert on state.", "Two consecutive payments."],
        },
        hint: {
          ar: "نفس Order الدرس بفحص assert.",
          en: "The lesson Order with an assert check.",
        },
        solution: {
          language: "python",
          code: "class Order:\n    def __init__(self): self.state = 'new'\n    def checkout(self):\n        if self.state != 'new':\n            return 'rejected'\n        self.state = 'paid'\n        return 'paid'\n\norder = Order()\nassert order.checkout() == 'paid'\nassert order.checkout() == 'rejected'\nassert order.state == 'paid'\nprint('All checks passed')",
          explanation: {
            ar: "اختبار سلوك يثبت رفض التكرار.",
            en: "A behavior test proving duplicate rejection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ستة أنماط تتعاون بحدود واضحة.",
      "كل نمط موثق بمشكلته قبل اسمه.",
      "روبرك 100: سلوك وتبرير واختبار وفصل وتوثيق.",
      "رفض الأنماط مهارة ختامية موثقة.",
      "أبسط تصميم يحل اليوم ويحتمل غدًا المتوقع.",
    ],
    takeawaysEn: [
      "Six patterns cooperating with clear boundaries.",
      "Each pattern documented by its problem before its name.",
      "Rubric 100: behavior, justification, tests, separation, documentation.",
      "Rejecting patterns is a documented final skill.",
      "Simplest design solving today, tolerating expected tomorrow.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع يجمع مهارات الكورس كلها.",
          en: "A project combining all course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك تقييم",
        definition: {
          ar: "معايير نقاط واضحة للحكم على عمل.",
          en: "Clear point criteria for judging work.",
        },
      },
      {
        term: "Design Decision",
        termAr: "قرار تصميم",
        definition: {
          ar: "اختيار موثق بمشكلته وبدائله.",
          en: "A choice documented by its problem and alternatives.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Card:\n    def pay(self, amount): print('Card paid', amount)\n\nclass LoggedPayment:\n    def __init__(self, inner): self.inner = inner\n    def pay(self, amount):\n        print('[log] paying', amount)\n        self.inner.pay(amount)\n\nclass CancelOrder:\n    def __init__(self, order): self.order = order\n    def execute(self):\n        self.previous = self.order['state']\n        self.order['state'] = 'cancelled'\n        print('Cancelled')\n    def undo(self):\n        self.order['state'] = self.previous\n        print('Restored to', self.previous)\n\nLoggedPayment(Card()).pay(180)\norder = {'state': 'paid'}\ncancel = CancelOrder(order)\ncancel.execute()\ncancel.undo()",
    quiz: [
      {
        questionAr:
          "نظام صغير بوسيلة دفع واحدة وسياسة ثابتة. إضافة مصنع واستراتيجية؟",
        questionEn:
          "Small system, one payment method, fixed policy. Add factory and strategy?",
        optionsAr: [
          "لا؛ لا مشكلة تبررهما بعد",
          "نعم دائمًا",
          "نعم للاستعراض",
          "نعم قبل الاختبار",
        ],
        optionsEn: [
          "No; no problem justifies them yet",
          "Yes always",
          "Yes for show",
          "Yes before tests",
        ],
        answer: 0,
        explanationAr: "النمط بمشكلة حقيقية أو تعقيد مجاني.",
        explanationEn: "A pattern by a real problem or free complexity.",
      },
      {
        questionAr: "أكبر وزن في روبرك المشروع؟",
        questionEn: "The heaviest rubric weight?",
        optionsAr: [
          "عدد الأنماط",
          "صحة السلوك من طرف لطرف",
          "طول الكود",
          "أسماء الكلاسات",
        ],
        optionsEn: [
          "Pattern count",
          "End-to-end behavior correctness",
          "Code length",
          "Class names",
        ],
        answer: 1,
        explanationAr: "السلوك الصحيح قبل جمال البنية.",
        explanationEn: "Correct behavior before structural beauty.",
      },
      {
        questionAr: "مصنع يعرف مراقبي الطلب مباشرة. المشكلة؟",
        questionEn: "The factory knows order observers directly. Problem?",
        optionsAr: ["لا مشكلة", "سرعة", "تشابك يلغي فصل المسؤوليات", "بساطة"],
        optionsEn: [
          "No problem",
          "Speed",
          "Tangling that cancels responsibility separation",
          "Simplicity",
        ],
        answer: 2,
        explanationAr: "كل نمط بحدود واضحة لا يعرف داخل غيره.",
        explanationEn:
          "Each pattern with clear boundaries, knowing no other's internals.",
      },
      {
        questionAr: "توثيق لماذا لم تستخدم Visitor هنا. قيمته؟",
        questionEn: "Documenting why you did not use Visitor here. Its value?",
        optionsAr: ["حشو", "ضعف", "تأخير", "قرار رفض واعٍ علامة اختيار مهندس"],
        optionsEn: [
          "Filler",
          "Weakness",
          "Delay",
          "A conscious rejection decision, an engineer's choosing mark",
        ],
        answer: 3,
        explanationAr: "الرفض الموثق جزء من قرارات التصميم.",
        explanationEn: "Documented rejection is part of design decisions.",
      },
    ],
  },
];
