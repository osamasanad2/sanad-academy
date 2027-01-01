import type { CourseLesson } from "@/data/course-types";

export const oopUnit3Lessons: CourseLesson[] = [
  {
    slug: "design-patterns-creational",
    titleAr: "أنماط تصميم إنشائية: مصنع (Factory) وبنّاء (Builder) ومفرد بحذر",
    titleEn:
      "Creational design patterns: factory, builder, singleton with caution",
    summaryAr:
      "إنشاء كائنات معقدة بلا فوضى منشئات: مصنع يخفي اختيار نوع، بنّاء خطوات مقروءة، ومفرد مخاطره.",
    summaryEn:
      "Creating complex objects without constructor chaos: factory hides type choice, builder readable steps, singleton risks.",
    duration: "110 دقيقة",
    source: "https://refactoring.guru/design-patterns/creational-patterns",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "مصنع يختار نوعًا بعقد موحد.",
      "بنّاء كائن معقد اختياري الحقول.",
      "منشئات بديلة classmethod.",
      "نقد مفرد Singleton وبدائله.",
      "اختيار نمط إنشاء بمشكلة حقيقية.",
    ],
    objectivesEn: [
      "Factory choosing type with uniform contract.",
      "Builder complex optional-field object.",
      "Alternative constructors classmethod.",
      "Critique singleton and alternatives.",
      "Choose creation pattern by real problem.",
    ],
    explanationAr: [
      "نمط تصميم (Design Pattern) حل مجرب متكرر لمشكلة تصميم، لغة مشتركة فريق لا قالب نسخ أعمى. إنشائية تعالج كيف تولد كائنات معقدة أو متنوعة.",
      "مصنع (Factory) دالة/فئة تخفي اختيار نوع خرساني خلف عقد: make_payer('card') يرجع دافعًا. مستدعٍ لا يعرف فئات ولا سلسلة if إنشاء متناثرة.",
      "بنّاء (Builder) يبني كائنًا كثير اختياري بخطوات مقروءة متسلسلة ثم build يتحقق كلًا. أفضل من منشئ بعشرة معاملات منطقية غامضة الترتيب.",
      "مفرد (Singleton) نسخة واحدة عالمية غالبًا حالة عالمية مقنعة تصعب اختبارًا وتخفي اعتمادًا. فضّل حقن كائن واحد صراحة من تركيب تطبيق.",
    ],
    explanationEn: [
      "Design pattern is proven recurring solution to design problem, shared team language not blind copy template. Creational patterns handle how complex/varied objects are born.",
      "Factory function/class hides concrete type choice behind contract: make_payer('card') returns payer. Caller knows no classes or scattered creation if-chain.",
      "Builder builds many-optional object in readable chained steps, build validates whole. Better than constructor with ten obscure-order boolean parameters.",
      "Singleton one global instance often disguised global state hardening tests and hiding dependency. Prefer explicitly injecting one object from application composition.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "مصنع دافع بنوع نصي.",
            "(1) فئة دافع بطاقة. (2) تابع دفع بطاقة. (3) إيصال بطاقة. (4) فارغ. (5) فئة دافع محفظة. (6) تابع دفع محفظة عقد نفسه. (7) إيصال محفظة. (8) فارغ. (9) دالة مصنع بنوع. (10) اختيار نوع خرساني مخفي. (11) فارغ. (12) صنع دافع ودفع وطباعة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Payer factory by text type.",
            "(1) Card payer class. (2) Card pay method. (3) Card receipt. (4) Blank. (5) Wallet payer class. (6) Wallet pay same contract. (7) Wallet receipt. (8) Blank. (9) Factory function by kind. (10) Hidden concrete type choice. (11) Blank. (12) Make payer, pay, print.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Card:\n    def pay(self, amount):\n        return f"card {amount}"\n\nclass Wallet:\n    def pay(self, amount):\n        return f"wallet {amount}"\n\ndef make_payer(kind):\n    return Card() if kind == "card" else Wallet()\n\nprint(make_payer("card").pay(50))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "card 50",
        },
      },
      {
        title: {
          ar: "بنّاء طلب",
          en: "Order builder",
        },
        paragraphs: {
          ar: [
            "طلب بعناصر وعنوان وملاحظة وخصم اختياري يبنى خطوات مقروءة وbuild يتحقق عناصر غير فارغة قبل ولادة.",
          ],
          en: [
            "Order items/address/note/optional discount built readable steps, build validates non-empty items before birth.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class OrderBuilder:\n    def __init__(self): self.items=[]\n    def add(self,item): self.items.append(item);return self\n    def build(self):\n        if not self.items: raise ValueError('empty order')\n        return {'items':list(self.items)}\nprint(OrderBuilder().add('book').build())",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "{'items': ['book']}",
        },
      },
      {
        title: {
          ar: "منشئ بديل classmethod",
          en: "Alternative constructor classmethod",
        },
        paragraphs: {
          ar: [
            "Book.from_dict يبني كتابًا من قاموس وارد بلا تلويث منشئ أساسي بمنطق تحويل. ولادة بأسماء واضحة مصادر مختلفة.",
          ],
          en: [
            "Book.from_dict builds book from incoming dict without polluting main constructor with conversion logic. Clearly named births from different sources.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def __init__(self,title): self.title=title\n    @classmethod\n    def from_dict(cls,d): return cls(d['title'])\nprint(Book.from_dict({'title':'Python'}).title)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Python",
        },
        table: {
          title: {
            ar: "قرار: نمط إنشاء؟",
            en: "Decision: creation pattern?",
          },
          headers: {
            ar: ["المشكلة", "النمط", "لماذا"],
            en: ["Problem", "Pattern", "Why"],
          },
          rows: [
            {
              cellsAr: ["اختيار نوع خرساني", "Factory", "إخفاء اختيار"],
              cellsEn: ["Concrete type choice", "Factory", "Hide choice"],
            },
            {
              cellsAr: ["اختياري كثير معقد", "Builder", "خطوات مقروءة وتحقق"],
              cellsEn: [
                "Many complex optionals",
                "Builder",
                "Readable steps/validation",
              ],
            },
            {
              cellsAr: [
                "مصدر بيانات مختلف",
                "classmethod بديل",
                "اسم ولادة واضح",
              ],
              cellsEn: [
                "Different data source",
                "Alternative classmethod",
                "Clear birth name",
              ],
            },
            {
              cellsAr: [
                "نسخة عالمية واحدة",
                "حقن صريح غالبًا",
                "اختبار واعتماد واضح",
              ],
              cellsEn: [
                "One global instance",
                "Explicit injection usually",
                "Test/clear dependency",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مصنع يخفي اختيار تنفيذ وبنّاء يركب معقدًا بخطوات",
          en: "Factory hiding implementation choice and builder assembling complex in steps",
        },
        paragraphs: {
          ar: [
            "نمط إنشائي يحل مشكلة إنشاء كائنات: مصنع يختار تنفيذًا بحسب مدخل ويخفي تفاصيل إنشاء عن مستخدم، وبنّاء يركب كائنًا معقدًا بخطوات مقروءة بدل منشئ بعشرة وسائط غامضة، ومفرد نسخة واحدة عالمية بحذر شديد لأنه حالة عالمية تخفي اعتماديات وتصعب اختبارًا. في الكود مصنع إشعارات وبنّاء طلب؛ اختيار قناة مركزي، وطلب يبنى ببنود وخصم وشحن مقروءًا.",
            "ولا تطبق نمطًا لأن اسمه معروف؛ مشكلة إنشاء بسيطة منشئ مباشر أوضح. نمط يبرره تغير تنفيذات أو تعقيد تركيب حقيقي. ومفرد لموارد كسجل إعدادات قد يناسب، لكن حقن نسخة واحدة من خارج غالبًا أنظف قابلية اختبار. أنماط لغة تواصل بين مهندسين: اسم نمط يلخص حلًا وسياقه، وإساءة استخدامه تعقيد بلا مشكلة.",
          ],
          en: [
            "A creational pattern solves object-creation problems: a factory chooses an implementation by input and hides creation details from the user, a builder assembles a complex object in readable steps instead of a constructor with ten obscure arguments, and a singleton is one global instance with great caution because it is global state hiding dependencies and hindering testing. In the code, a notification factory and order builder; channel choice is central, and an order builds with items, discount, and shipping readably.",
            "Do not apply a pattern because its name is known; a simple creation problem is clearer with a direct constructor. A pattern is justified by implementation variation or real assembly complexity. A singleton for resources like a configuration registry may suit, but injecting one instance from outside is usually cleaner for testability. Patterns are a communication language between engineers: a pattern name summarizes a solution and its context, and misusing it is complexity without a problem.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Email:\n    def send(self, m): return f\"email: {m}\"\nclass Sms:\n    def send(self, m): return f\"sms: {m}\"\n\ndef make_notifier(channel):  # factory\n    return {\"email\": Email, \"sms\": Sms}[channel]()\n\nclass OrderBuilder:\n    def __init__(self):\n        self.items, self.discount = [], 0\n    def add(self, item):\n        self.items.append(item); return self\n    def with_discount(self, pct):\n        self.discount = pct; return self\n    def build(self):\n        return {\"items\": self.items, \"discount\": self.discount}\n\nprint(make_notifier(\"sms\").send(\"shipped\"))\nprint(OrderBuilder().add(\"book\").add(\"pen\").with_discount(10).build())",
          explanation: {
            ar: "مصنع يختار قناة إشعار بمدخل، وبنّاء يركب طلبًا بخطوات مقروءة بدل وسائط منشئ غامضة كثيرة.",
            en: "A factory chooses a notification channel by input, and a builder assembles an order in readable steps instead of many obscure constructor arguments.",
          },
          expectedOutput: "sms: shipped\n{'items': ['book', 'pen'], 'discount': 10}",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمط بلا مشكلة",
          en: "Mistake: pattern without problem",
        },
        body: {
          ar: "تعقيد زخرفي.",
          en: "Decorative complexity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Singleton حالة عالمية",
          en: "Mistake: singleton global state",
        },
        body: {
          ar: "اختبار واعتماد خفي.",
          en: "Testing/hidden dependency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منشئ عشرة معاملات غامضة",
          en: "Mistake: ten obscure constructor params",
        },
        body: {
          ar: "ترتيب خطأ صامت.",
          en: "Silent order errors.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنع إشعار",
          en: "Exercise: notifier factory",
        },
        prompt: {
          ar: "مصنع بريد/رسالة بعقد send.",
          en: "Email/SMS factory send contract.",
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
          code: "class Email:\n    def send(self,m): return 'email'\nclass Sms:\n    def send(self,m): return 'sms'\ndef make(kind): return Email() if kind=='email' else Sms()\nprint(make('sms').send('hi'))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بنّاء تقرير",
          en: "Exercise: report builder",
        },
        prompt: {
          ar: "بنّاء تقرير بعنوان وقسمين وbuild متحقق.",
          en: "Report builder title/two sections validated build.",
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
          code: "class ReportBuilder:\n    def __init__(self): self.parts=[]\n    def add(self,p): self.parts.append(p);return self\n    def build(self): return ' | '.join(self.parts)\nprint(ReportBuilder().add('A').add('B').build())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصنع يختار نوعًا بعقد موحد.",
      "بنّاء كائن معقد اختياري الحقول.",
      "منشئات بديلة classmethod.",
      "نقد مفرد Singleton وبدائله.",
      "اختيار نمط إنشاء بمشكلة حقيقية.",
    ],
    takeawaysEn: [
      "Factory choosing type with uniform contract.",
      "Builder complex optional-field object.",
      "Alternative constructors classmethod.",
      "Critique singleton and alternatives.",
      "Choose creation pattern by real problem.",
    ],
    glossary: [
      {
        term: "Factory",
        definition: {
          ar: "مصنع يخفي اختيار نوع.",
          en: "Hides type choice.",
        },
      },
      {
        term: "Builder",
        definition: {
          ar: "بنّاء خطوات كائن معقد.",
          en: "Step builder complex object.",
        },
      },
      {
        term: "Singleton",
        definition: {
          ar: "نسخة عالمية واحدة.",
          en: "One global instance.",
        },
      },
      {
        term: "classmethod",
        definition: {
          ar: "تابع فئة منشئ بديل غالبًا.",
          en: "Class method often alternative constructor.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Book:\n    def __init__(self,title): self.title=title\n    @classmethod\n    def from_dict(cls,d): return cls(d['title'])\nprint(Book.from_dict({'title':'Python'}).title)",
    quiz: [
      {
        questionAr: "اختيار دافع خرساني متناثر if؟",
        questionEn: "Scattered concrete payer if-choice?",
        optionsAr: [
          "Factory يخفي اختيارًا بعقد",
          "Singleton",
          "وراثة عميقة",
          "قاموس عالمي",
        ],
        optionsEn: [
          "Factory hides choice behind contract",
          "Singleton",
          "Deep inheritance",
          "Global dict",
        ],
        answer: 0,
        explanationAr: "إنشاء مركزي.",
        explanationEn: "Centralized creation.",
      },
      {
        questionAr: "كائن اختياري كثير منشئ غامض؟",
        questionEn: "Many-optional object obscure constructor?",
        optionsAr: [
          "معاملات أكثر",
          "Builder خطوات مقروءة",
          "حالة عالمية",
          "حذف تحقق",
        ],
        optionsEn: [
          "More parameters",
          "Builder readable steps",
          "Global state",
          "Delete validation",
        ],
        answer: 1,
        explanationAr: "بناء وتحقق نهائي.",
        explanationEn: "Build and final validation.",
      },
      {
        questionAr: "Singleton غالبًا مشكلة لأنه؟",
        questionEn: "Singleton often problem because?",
        optionsAr: [
          "سريع جدًا",
          "صغير",
          "حالة عالمية تخفي اعتمادًا وتصعب اختبارًا",
          "واضح اعتماد",
        ],
        optionsEn: [
          "Too fast",
          "Small",
          "Global state hides dependency, hardens tests",
          "Clear dependency",
        ],
        answer: 2,
        explanationAr: "حقن صريح أفضل غالبًا.",
        explanationEn: "Explicit injection usually better.",
      },
      {
        questionAr: "Book.from_dict فائدته؟",
        questionEn: "Book.from_dict benefit?",
        optionsAr: [
          "إخفاء عنوان",
          "حذف منشئ",
          "مشاركة قائمة",
          "ولادة مسماة من مصدر مختلف",
        ],
        optionsEn: [
          "Hide title",
          "Delete constructor",
          "Share list",
          "Named birth from different source",
        ],
        answer: 3,
        explanationAr: "classmethod بديل.",
        explanationEn: "Alternative classmethod.",
      },
    ],
  },
  {
    slug: "design-patterns-structural",
    titleAr:
      "أنماط هيكلية: محوّل (Adapter) ومزخرف (Decorator) وواجهة مبسطة (Facade)",
    titleEn: "Structural patterns: adapter, decorator, facade",
    summaryAr:
      "تركيب كائنات وواجهات لا تتطابق: محول مكتبة خارجية، مزخرف يضيف سلوكًا طبقات، وواجهة تبسط نظامًا فرعيًا.",
    summaryEn:
      "Composing mismatched objects/interfaces: external library adapter, decorator adding behavior layers, facade simplifying subsystem.",
    duration: "70 دقيقة",
    source: "https://refactoring.guru/design-patterns/structural-patterns",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "محول واجهة خارجية لعقدك.",
      "مزخرف يضيف سلوكًا بلا وراثة.",
      "واجهة Facade تبسط نظامًا فرعيًا.",
      "تركيب طبقات مزخرف بترتيب مقصود.",
      "اختيار هيكلي بمشكلة واجهة.",
    ],
    objectivesEn: [
      "Adapt external interface to your contract.",
      "Decorator adds behavior without inheritance.",
      "Facade simplifies subsystem.",
      "Compose decorator layers intentional order.",
      "Choose structural by interface problem.",
    ],
    explanationAr: [
      "محوّل (Adapter) يترجم واجهة مكتبة خارجية لعقدك: مزود دفع قديم charge_cents يصبح pay(amount) عندك. عزل خارجي في مكان واحد قابل استبدال واختبار.",
      "مزخرف (Decorator) يلف كائنًا بعقد نفسه ويضيف سلوكًا قبل/بعد: دافع بسجل، ثم إعادة محاولة، ثم قياس زمن. طبقات تركيب بدل فئات فرعية انفجار تركيبات.",
      "واجهة مبسطة (Facade) مدخل واحد بسيط لنظام فرعي معقد: checkout ينسق مخزونًا ودفعًا وإشعارًا خلف تابع واحد. تبسيط لا إخفاء قدرة متقدمة عند حاجة.",
      "ترتيب طبقات مزخرف معنى: سجل خارج إعادة يرى كل محاولة، داخلها يرى نتيجة نهائية. صمم ترتيبًا مقصودًا واختبره.",
    ],
    explanationEn: [
      "Adapter translates external library interface to your contract: legacy payment charge_cents becomes your pay(amount). External isolation one replaceable testable place.",
      "Decorator wraps object same contract adding behavior before/after: payer with logging, then retry, then timing. Composition layers instead of subclass combination explosion.",
      "Facade one simple entry to complex subsystem: checkout coordinates inventory, payment, notification behind one method. Simplification, not hiding advanced capability when needed.",
      "Decorator layer order means: logging outside retry sees every attempt, inside sees final result. Design intentional order and test it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "محول مزود قديم لعقد دفع.",
            "(1) مزود قديم بواجهة سنتات. (2) تابع شحن بسنتات. (3) إيصال سنتات. (4) فارغ. (5) فئة محول لعقدنا. (6) منشئ يستقبل قديمًا. (7) حفظ مزود ملفوف. (8) تابع pay بعقدنا مبلغ كامل. (9) ترجمة مبلغ لسنتات وتفويض. (10) فارغ. (11) محول حول قديم ودفع وطباعة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Legacy provider adapter to payment contract.",
            "(1) Legacy provider cents interface. (2) Charge cents method. (3) Cents receipt. (4) Blank. (5) Adapter to our contract. (6) Constructor receives legacy. (7) Store wrapped provider. (8) Our pay contract full amount. (9) Translate amount to cents delegate. (10) Blank. (11) Adapter around legacy pay print.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class LegacyPay:\n    def charge_cents(self, cents):\n        return f"charged {cents} cents"\n\nclass PayAdapter:\n    def __init__(self, legacy):\n        self.legacy = legacy\n    def pay(self, amount):\n        return self.legacy.charge_cents(amount * 100)\n\nprint(PayAdapter(LegacyPay()).pay(50))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "charged 5000 cents",
        },
      },
      {
        title: {
          ar: "مزخرف سجل",
          en: "Logging decorator",
        },
        paragraphs: {
          ar: [
            "دافع ملفوف بسجل يطبع قبل دفع ثم يفوض؛ عقد pay نفسه فيدخل أي مكان دافع. سلوك مضاف تركيبًا.",
          ],
          en: [
            "Payer wrapped logging prints before paying then delegates; same pay contract fits any payer place. Behavior added by composition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self,a): return f'paid {a}'\nclass Logged:\n    def __init__(self,p): self.p=p\n    def pay(self,a): print('paying',a);return self.p.pay(a)\nprint(Logged(Card()).pay(20))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "paying 20\npaid 20",
        },
      },
      {
        title: {
          ar: "واجهة إتمام شراء",
          en: "Checkout facade",
        },
        paragraphs: {
          ar: [
            "checkout واحد ينسق مخزونًا ودفعًا وإشعارًا؛ مستدعٍ بسيط ونظام فرعي قابل تطور خلف واجهة.",
          ],
          en: [
            "One checkout coordinates inventory/payment/notification; caller simple, subsystem evolves behind facade.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Checkout:\n    def checkout(self): return 'stock ok, paid, notified'\nprint(Checkout().checkout())",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "stock ok, paid, notified",
        },
        table: {
          title: {
            ar: "قرار: نمط هيكلي؟",
            en: "Decision: structural pattern?",
          },
          headers: {
            ar: ["المشكلة", "النمط", "لماذا"],
            en: ["Problem", "Pattern", "Why"],
          },
          rows: [
            {
              cellsAr: ["واجهة خارجية لا تطابق", "Adapter", "ترجمة عقد"],
              cellsEn: [
                "External interface mismatch",
                "Adapter",
                "Contract translation",
              ],
            },
            {
              cellsAr: ["سلوك إضافي طبقات", "Decorator", "تركيب عقد نفسه"],
              cellsEn: [
                "Layered extra behavior",
                "Decorator",
                "Same-contract composition",
              ],
            },
            {
              cellsAr: ["نظام فرعي معقد", "Facade", "مدخل بسيط"],
              cellsEn: ["Complex subsystem", "Facade", "Simple entry"],
            },
            {
              cellsAr: ["تركيبات سلوك كثيرة", "Decorator", "لا انفجار فرعيات"],
              cellsEn: [
                "Many behavior combos",
                "Decorator",
                "No subclass explosion",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "محوّل يوافق واجهتين ومزخرف يضيف سلوكًا بتركيب",
          en: "Adapter reconciling two interfaces and decorator adding behavior by composition",
        },
        paragraphs: {
          ar: [
            "نمط هيكلي ينظم علاقات كائنات: محوّل يترجم واجهة مكتبة خارجية لواجهة نظامك فيعزل تغييرها في مكان واحد، ومزخرف يلف كائنًا ويضيف سلوكًا كتسجيل أو تخزين مؤقت بتركيب قابل تكديس، وواجهة مبسطة Facade تخفي نظامًا فرعيًا معقدًا خلف عمليات قليلة. في الكود محوّل دفع قديم ومزخرف تسجيل؛ كود نظام يتعامل عقوده لا غرابة خارجية.",
            "ومزخرفات كثيرة مكدسة تصعب تتبع تدفق وخطأ، فوثّق ترتيبها واختبر توليفة. وواجهة مبسطة لا تصبح فئة عملاقة تعرف كل شيء؛ تنسيق فقط وتفويض لمختصين. ونمط هيكلي يبرره حد نظام أو سلوك متغير، لا طبقة إضافية حول كود بسيط مستقر. حدود واضحة بين نظامك وخارجي تحمي من تغيير مكتبة ومزود.",
          ],
          en: [
            "A structural pattern organizes object relations: an adapter translates an external library interface to your system's interface, isolating its change in one place; a decorator wraps an object adding behavior like logging or caching in stackable composition; and a facade hides a complex subsystem behind few operations. In the code, a legacy payment adapter and logging decorator; system code deals with its contracts, not external oddity.",
            "Many stacked decorators hinder flow and error tracing, so document their order and test the combination. A facade must not become a giant class knowing everything; coordination only and delegation to specialists. A structural pattern is justified by a system boundary or varying behavior, not an extra layer around simple stable code. Clear boundaries between your system and external protect from library and provider change.",
          ],
        },
        code: {
          language: "python",
          snippet: "class LegacyGateway:\n    def charge_cents(self, cents):\n        return f\"legacy charged {cents} cents\"\n\nclass PaymentAdapter:  # our interface: pay(amount in pounds)\n    def __init__(self, gateway):\n        self.gateway = gateway\n    def pay(self, pounds):\n        return self.gateway.charge_cents(int(pounds * 100))\n\nclass LoggingPayer:  # decorator\n    def __init__(self, payer):\n        self.payer = payer\n    def pay(self, pounds):\n        result = self.payer.pay(pounds)\n        return f\"[log] {result}\"\n\npayer = LoggingPayer(PaymentAdapter(LegacyGateway()))\nprint(payer.pay(50))",
          explanation: {
            ar: "محوّل يترجم جنيهات لسنتات بوابة قديمة ومزخرف يضيف تسجيلًا بتركيب، فكود نظام يبقى بعقده النظيف.",
            en: "An adapter translates pounds to legacy gateway cents and a decorator adds logging by composition, so system code stays with its clean contract.",
          },
          expectedOutput: "[log] legacy charged 5000 cents",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محول يخفي أخطاء خارجية",
          en: "Mistake: adapter hiding external errors",
        },
        body: {
          ar: "ترجمة عقد تشمل أخطاء.",
          en: "Contract translation includes errors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات مزخرف بلا ترتيب معنى",
          en: "Mistake: decorator layers orderless",
        },
        body: {
          ar: "سجل/إعادة نتائج مختلفة.",
          en: "Log/retry different results.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Facade عملاقة كل شيء",
          en: "Mistake: giant facade everything",
        },
        body: {
          ar: "فئة إلهية جديدة.",
          en: "New god class.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محول طقس",
          en: "Exercise: weather adapter",
        },
        prompt: {
          ar: "مكتبة فهرنهايت لمحول مئوي عقدك.",
          en: "Fahrenheit library to Celsius contract adapter.",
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
          code: "class Legacy:\n    def temp_f(self): return 212\nclass Adapter:\n    def __init__(self,l): self.l=l\n    def temp_c(self): return (self.l.temp_f()-32)*5/9\nprint(Adapter(Legacy()).temp_c())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مزخرف قياس",
          en: "Exercise: timing decorator",
        },
        prompt: {
          ar: "لف دافعًا بمزخرف يطبع بدءًا ونتيجة.",
          en: "Wrap payer decorator printing start/result.",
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
          code: "class Card:\n    def pay(self,a): return 'paid'\nclass Timed:\n    def __init__(self,p): self.p=p\n    def pay(self,a): print('start');r=self.p.pay(a);print(r);return r\nTimed(Card()).pay(10)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محول واجهة خارجية لعقدك.",
      "مزخرف يضيف سلوكًا بلا وراثة.",
      "واجهة Facade تبسط نظامًا فرعيًا.",
      "تركيب طبقات مزخرف بترتيب مقصود.",
      "اختيار هيكلي بمشكلة واجهة.",
    ],
    takeawaysEn: [
      "Adapt external interface to your contract.",
      "Decorator adds behavior without inheritance.",
      "Facade simplifies subsystem.",
      "Compose decorator layers intentional order.",
      "Choose structural by interface problem.",
    ],
    glossary: [
      {
        term: "Adapter",
        definition: {
          ar: "محول واجهة لعقد آخر.",
          en: "Interface translator to contract.",
        },
      },
      {
        term: "Decorator",
        definition: {
          ar: "مزخرف يلف ويضيف سلوكًا.",
          en: "Wraps adds behavior.",
        },
      },
      {
        term: "Facade",
        definition: {
          ar: "واجهة مبسطة نظام فرعي.",
          en: "Simplified subsystem entry.",
        },
      },
      {
        term: "Wrapper",
        definition: {
          ar: "كائن يلف آخر ويفوض.",
          en: "Wraps another delegates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Checkout:\n    def checkout(self): return 'stock ok, paid, notified'\nprint(Checkout().checkout())",
    quiz: [
      {
        questionAr: "مزود charge_cents وعقدك pay؟",
        questionEn: "Provider charge_cents, your pay contract?",
        optionsAr: [
          "Adapter يترجم",
          "Singleton",
          "وراثة مزود",
          "تعديل مكتبة خارجية",
        ],
        optionsEn: [
          "Adapter translates",
          "Singleton",
          "Inherit provider",
          "Modify external library",
        ],
        answer: 0,
        explanationAr: "عزل خارجي.",
        explanationEn: "Isolate external.",
      },
      {
        questionAr: "سجل+إعادة+قياس حول دفع تركيبات؟",
        questionEn: "Logging+retry+timing around payment combos?",
        optionsAr: [
          "فئة فرعية لكل تركيبة",
          "Decorator طبقات",
          "حالة عالمية",
          "قاموس",
        ],
        optionsEn: [
          "Subclass per combo",
          "Decorator layers",
          "Global state",
          "Dict",
        ],
        answer: 1,
        explanationAr: "تركيب عقد نفسه.",
        explanationEn: "Same-contract composition.",
      },
      {
        questionAr: "checkout ينسق ثلاث خدمات خلف تابع؟",
        questionEn: "Checkout coordinates three services behind method?",
        optionsAr: ["Adapter فقط", "Singleton", "Facade", "وراثة"],
        optionsEn: ["Adapter only", "Singleton", "Facade", "Inheritance"],
        answer: 2,
        explanationAr: "تبسيط نظام فرعي.",
        explanationEn: "Simplify subsystem.",
      },
      {
        questionAr: "سجل خارج إعادة محاولة يرى؟",
        questionEn: "Logging outside retry sees?",
        optionsAr: ["نتيجة نهائية فقط", "لا شيء", "حذف أخطاء", "كل محاولة"],
        optionsEn: ["Final only", "Nothing", "Deleted errors", "Every attempt"],
        answer: 3,
        explanationAr: "ترتيب طبقات معنى.",
        explanationEn: "Layer order meaning.",
      },
    ],
  },
  {
    slug: "design-patterns-behavioral",
    titleAr:
      "أنماط سلوكية: استراتيجية (Strategy) ومراقب (Observer) وحالة (State)",
    titleEn: "Behavioral patterns: strategy, observer, state",
    summaryAr:
      "سلوك يتبدل ويتفاعل: استراتيجية خوارزمية قابلة تبديل، مراقب إشعارات حدث، وحالة انتقالات كائن منظم.",
    summaryEn:
      "Behavior swapping and reacting: swappable algorithm strategy, observer event notifications, state organized object transitions.",
    duration: "80 دقيقة",
    source: "https://refactoring.guru/design-patterns/behavioral-patterns",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "استراتيجية خوارزمية محقونة قابلة تبديل.",
      "مراقب اشتراك وإشعار حدث.",
      "حالة كائن بفئات انتقال.",
      "اختيار سلوكي بمشكلة تغيير.",
      "تجنب سلسلة if سلوك متنامية.",
    ],
    objectivesEn: [
      "Injected swappable algorithm strategy.",
      "Observer subscribe/event notify.",
      "Object state classes transitions.",
      "Choose behavioral by change problem.",
      "Avoid growing behavior if-chain.",
    ],
    explanationAr: [
      "استراتيجية (Strategy) خوارزمية خلف عقد تحقن وتبدل: تسعير عادي/موسمي، ترتيب سريع/مستقر. سياق لا يعرف تنفيذًا وسلسلة if تختفي.",
      "مراقب (Observer) ناشر حدث يشعر مشتركين: كتاب توفر فيشعر قائمة انتظار وبريد وتحليلات. فك اقتران حدث عن ردود، مع حذر تسرب اشتراكات وترتيب إشعار.",
      "حالة (State) سلوك كائن يتغير بحالته بفئات حالة: طلب جديد/مدفوع/مشحون/ملغي، كل حالة توابع انتقال صالحة. بدل if حالة في كل تابع متناثر.",
      "أنماط سلوكية تدير تغييرًا وتفاعلًا؛ لا تستخدمها إن if بسيط ثابت يكفي. نمط يبرر بتكرار تغيير أو تركيبات سلوك حقيقية.",
    ],
    explanationEn: [
      "Strategy algorithm behind contract injected/swapped: normal/seasonal pricing, fast/stable sort. Context knows no implementation, if-chain disappears.",
      "Observer event publisher notifies subscribers: book available notifies waitlist, email, analytics. Decouples event from reactions, careful subscription leaks and notify order.",
      "State object behavior changes by state classes: order new/paid/shipped/cancelled, each valid transitions. Instead of state if scattered every method.",
      "Behavioral patterns manage change/interaction; do not use if simple fixed if suffices. Pattern justified by repeated change or real behavior combinations.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "استراتيجية تسعير قابلة تبديل.",
            "(1) استراتيجية سعر عادي. (2) تابع سعر عقد. (3) مبلغ كما هو. (4) فارغ. (5) استراتيجية تخفيض. (6) تابع سعر عقد نفسه. (7) خصم عشرين بالمئة. (8) فارغ. (9) حلقة استراتيجيتين. (10) تطبيق موحد مئة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Swappable pricing strategy.",
            "(1) Normal price strategy. (2) Price contract method. (3) Amount unchanged. (4) Blank. (5) Sale strategy. (6) Price same contract. (7) Twenty percent off. (8) Blank. (9) Loop strategies. (10) Uniform apply 100.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class NormalPrice:\n    def price(self, amount):\n        return amount\n\nclass SalePrice:\n    def price(self, amount):\n        return amount * 0.8\n\nfor strategy in [NormalPrice(), SalePrice()]:\n    print(strategy.price(100))",
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "100\n80.0",
        },
      },
      {
        title: {
          ar: "مراقب توفر كتاب",
          en: "Book availability observer",
        },
        paragraphs: {
          ar: [
            "مكتبة تشعر مشتركين عند توفر كتاب؛ كل مراقب يرد بطريقته بلا معرفة مكتبة تفاصيل بريد أو تحليلات.",
          ],
          en: [
            "Library notifies subscribers when book available; each observer reacts own way without library knowing email/analytics details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Library:\n    def __init__(self): self.subs=[]\n    def subscribe(self,fn): self.subs.append(fn)\n    def available(self,book):\n        for fn in self.subs: fn(book)\nlib=Library();lib.subscribe(lambda b:print('notify',b));lib.available('Python')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "notify Python",
        },
      },
      {
        title: {
          ar: "حالة طلب",
          en: "Order state",
        },
        paragraphs: {
          ar: [
            "طلب مدفوع يشحن ولا يلغى كجديد؛ فئات حالة أو انتقالات محروسة تمنع عبث ترتيب وتوضح سلوك كل مرحلة.",
          ],
          en: [
            "Paid order ships, not cancels like new; state classes or guarded transitions prevent order nonsense and clarify each stage behavior.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "state='paid'\ntransitions={'new':['paid','cancelled'],'paid':['shipped'],'shipped':[]}\nprint(transitions[state])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['shipped']",
        },
        table: {
          title: {
            ar: "قرار: نمط سلوكي؟",
            en: "Decision: behavioral pattern?",
          },
          headers: {
            ar: ["المشكلة", "النمط", "لماذا"],
            en: ["Problem", "Pattern", "Why"],
          },
          rows: [
            {
              cellsAr: ["خوارزمية تتبدل", "Strategy", "حقن عقد"],
              cellsEn: ["Algorithm swaps", "Strategy", "Inject contract"],
            },
            {
              cellsAr: ["حدث وردود كثيرة", "Observer", "إشعار مشتركين"],
              cellsEn: [
                "Event many reactions",
                "Observer",
                "Notify subscribers",
              ],
            },
            {
              cellsAr: ["سلوك بحسب مرحلة", "State", "انتقالات محروسة"],
              cellsEn: ["Behavior by stage", "State", "Guarded transitions"],
            },
            {
              cellsAr: ["if ثابت بسيط", "لا نمط", "بساطة تكفي"],
              cellsEn: ["Simple fixed if", "No pattern", "Simplicity suffices"],
            },
          ],
        },
      },
      {
        title: {
          ar: "استراتيجية تبدل خوارزمية ومراقب ينشر حدثًا",
          en: "Strategy swapping algorithm and observer publishing an event",
        },
        paragraphs: {
          ar: [
            "نمط سلوكي ينظم تفاعل كائنات: استراتيجية خوارزمية قابلة تبديل كخصم أو شحن بواجهة واحدة، ومراقب مشتركون يبلغون بحدث كتغير سعر دون معرفة ناشر بهم، وحالة كائن يغير سلوكه بحالته كطلب جديد ومدفوع ومشحون بانتقالات محروسة. في الكود استراتيجيتا خصم ومراقب مخزون؛ تبديل خصم موسمي لا يعدل حساب طلب، وإشعار مشتركين بلا ربط مباشر.",
            "ومراقبون كثيرون بسلسلة أحداث قد يصنعون تدفقًا خفيًا صعب تتبع؛ وثّق أحداثًا ومشتركين واختبر ترتيبًا وفشل مشترك. وحالة بأنماط شرط متناثرة تستبدل فئات حالة أو جدول انتقالات واضح. ونمط سلوكي يبرره تغير خوارزمية أو تفاعل حقيقي. اختيار نمط بسؤال: ما الذي يتغير؟ خوارزمية فاستراتيجية، وإبلاغ فمراقب، وسلوك بحالة فحالة.",
          ],
          en: [
            "A behavioral pattern organizes object interaction: strategy is a swappable algorithm like discount or shipping with one interface, observer is subscribers notified of an event like price change without the publisher knowing them, and state is an object changing behavior by its state like a new, paid, shipped order with guarded transitions. In the code, two discount strategies and a stock observer; swapping a seasonal discount does not modify order calculation, and subscribers are notified without direct coupling.",
            "Many observers in an event chain may create hidden flow hard to trace; document events and subscribers and test order and subscriber failure. State with scattered condition patterns is replaced by state classes or a clear transition table. A behavioral pattern is justified by real algorithm or interaction variation. Choose a pattern by asking: what varies? Algorithm, strategy; notification, observer; behavior by state, state.",
          ],
        },
        code: {
          language: "python",
          snippet: "class NoDiscount:\n    def apply(self, total): return total\nclass PercentDiscount:\n    def __init__(self, pct): self.pct = pct\n    def apply(self, total): return round(total * (1 - self.pct), 2)\n\nsubscribers = []\ndef subscribe(fn): subscribers.append(fn)\ndef publish(event):\n    for fn in subscribers: fn(event)\n\nsubscribe(lambda e: print(\"notify:\", e))\nprint(\"total:\", PercentDiscount(0.10).apply(200))\npublish(\"stock low: Python Basics\")",
          explanation: {
            ar: "استراتيجية خصم تبدل حسابًا بلا تعديل طلب، ومراقب يبلغ مشتركًا بحدث مخزون بلا ربط مباشر.",
            en: "A discount strategy swaps calculation without modifying the order, and an observer notifies a subscriber of a stock event without direct coupling.",
          },
          expectedOutput: "total: 180.0\nnotify: stock low: Python Basics",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمط لكل if بسيط",
          en: "Mistake: pattern every simple if",
        },
        body: {
          ar: "تعقيد بلا عائد.",
          en: "Complexity no return.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اشتراكات مراقب لا تلغى",
          en: "Mistake: observer subscriptions never removed",
        },
        body: {
          ar: "تسرب ذاكرة وإشعارات شبح.",
          en: "Memory leak ghost notifications.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة if متناثرة كل تابع",
          en: "Mistake: state if scattered methods",
        },
        body: {
          ar: "انتقالات عبثية تتسلل.",
          en: "Nonsense transitions sneak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استراتيجية شحن",
          en: "Exercise: shipping strategy",
        },
        prompt: {
          ar: "شحن عادي/سريع عقد وحقن طلب.",
          en: "Normal/express shipping contract injected order.",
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
          code: "class Normal:\n    def cost(self): return 20\nclass Express:\n    def cost(self): return 50\nfor s in [Normal(),Express()]: print(s.cost())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراقبان",
          en: "Exercise: two observers",
        },
        prompt: {
          ar: "ناشر حدث ومراقبان يطبعان ردين.",
          en: "Event publisher two observers print reactions.",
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
          code: "subs=[lambda e:print('email',e),lambda e:print('log',e)]\nfor fn in subs: fn('available')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استراتيجية خوارزمية محقونة قابلة تبديل.",
      "مراقب اشتراك وإشعار حدث.",
      "حالة كائن بفئات انتقال.",
      "اختيار سلوكي بمشكلة تغيير.",
      "تجنب سلسلة if سلوك متنامية.",
    ],
    takeawaysEn: [
      "Injected swappable algorithm strategy.",
      "Observer subscribe/event notify.",
      "Object state classes transitions.",
      "Choose behavioral by change problem.",
      "Avoid growing behavior if-chain.",
    ],
    glossary: [
      {
        term: "Strategy",
        definition: {
          ar: "استراتيجية خوارزمية قابلة تبديل.",
          en: "Swappable algorithm.",
        },
      },
      {
        term: "Observer",
        definition: {
          ar: "مراقب يشترك حدثًا ويشعر.",
          en: "Subscribes event notified.",
        },
      },
      {
        term: "State pattern",
        definition: {
          ar: "حالة فئات سلوك مرحلة.",
          en: "Stage behavior classes.",
        },
      },
      {
        term: "Publisher",
        definition: {
          ar: "ناشر حدث لمشتركين.",
          en: "Event publisher subscribers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "state='paid'\ntransitions={'new':['paid','cancelled'],'paid':['shipped'],'shipped':[]}\nprint(transitions[state])",
    quiz: [
      {
        questionAr: "تسعير يتبدل موسميًا بلا تعديل سياق؟",
        questionEn: "Pricing swaps seasonally no context change?",
        optionsAr: ["Strategy محقونة", "Singleton", "وراثة طلب", "حالة عالمية"],
        optionsEn: [
          "Injected strategy",
          "Singleton",
          "Inherit order",
          "Global state",
        ],
        answer: 0,
        explanationAr: "خوارزمية عقد.",
        explanationEn: "Algorithm contract.",
      },
      {
        questionAr: "توفر كتاب يشعر بريدًا وتحليلات؟",
        questionEn: "Book available notifies email/analytics?",
        optionsAr: ["Adapter", "Observer", "Builder", "Facade فقط"],
        optionsEn: ["Adapter", "Observer", "Builder", "Facade only"],
        answer: 1,
        explanationAr: "حدث وردود مفكوكة.",
        explanationEn: "Decoupled event reactions.",
      },
      {
        questionAr: "طلب مشحون يلغى كجديد؟",
        questionEn: "Shipped order cancels like new?",
        optionsAr: [
          "مسموح دائمًا",
          "يحذف طلبًا",
          "انتقال حالة غير صالح يمنع",
          "يعيد مالًا تلقائيًا",
        ],
        optionsEn: [
          "Always allowed",
          "Deletes order",
          "Invalid state transition prevented",
          "Auto refunds",
        ],
        answer: 2,
        explanationAr: "حالة تحرس انتقالات.",
        explanationEn: "State guards transitions.",
      },
      {
        questionAr: "if ثابت واحد بسيط؟",
        questionEn: "One simple fixed if?",
        optionsAr: [
          "Strategy إجباري",
          "Observer إجباري",
          "Singleton",
          "لا نمط بساطة تكفي",
        ],
        optionsEn: [
          "Mandatory strategy",
          "Mandatory observer",
          "Singleton",
          "No pattern simplicity suffices",
        ],
        answer: 3,
        explanationAr: "نمط بمشكلة حقيقية.",
        explanationEn: "Pattern real problem.",
      },
    ],
  },
  {
    slug: "domain-modeling-aggregates",
    titleAr:
      "نمذجة مجال (Domain Modeling): كيانات ومجمعات (Aggregates) وحدود اتساق",
    titleEn: "Domain modeling: entities, aggregates, consistency boundaries",
    summaryAr:
      "نموذج يعكس لغة عمل حقيقية: طلب وبنوده مجمع يحرس مجموعًا، ومستودع يفصل حفظًا عن مجال.",
    summaryEn:
      "Model reflecting real business language: order and lines aggregate guarding total, repository separating storage from domain.",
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
      "استخراج كيانات وقيم من لغة مجال.",
      "مجمع جذر يحرس ثوابت أجزائه.",
      "حدود اتساق معاملة واحدة.",
      "مستودع Repository يفصل حفظًا.",
      "لغة موحدة فريق ومجال وكود.",
    ],
    objectivesEn: [
      "Extract entities/values from domain language.",
      "Aggregate root guarding part invariants.",
      "Single-transaction consistency boundary.",
      "Repository separating storage.",
      "Ubiquitous language team/domain/code.",
    ],
    explanationAr: [
      "نمذجة مجال (Domain Modeling) ترجمة عمل حقيقي لكائنات بلغة أهله: إعارة وحجز وغرامة تأخير، لا جداول ودوال عامة. لغة موحدة (Ubiquitous Language) في حديث وكود واختبار.",
      "مجمع (Aggregate) عنقود كائنات يعامل وحدة اتساق: طلب وبنوده، جذر طلب وحده مدخل خارجي يحرس مجموعًا وخصمًا وبنودًا غير فارغة عند إتمام.",
      "حد اتساق صغير قدر إمكان: معاملة واحدة تحفظ مجمعًا واحدًا غالبًا؛ مجمع عملاق كل شيء يتصادم تعديله ويبطئ. اربط مجمعات أخرى بمعرف لا كائنات مباشرة.",
      "مستودع (Repository) واجهة حفظ واسترجاع مجمعات بلغة مجال: orders.get(id) وorders.save(order)، تنفيذ قاعدة خلفه. مجال لا يعرف SQL.",
    ],
    explanationEn: [
      "Domain modeling translates real business to objects in its people's language: loan, reservation, late fee—not tables/generic functions. Ubiquitous language in talk, code, tests.",
      "Aggregate cluster treated consistency unit: order and lines, order root sole external entry guarding total, discount, non-empty lines at checkout.",
      "Consistency boundary as small as possible: one transaction saves one aggregate usually; giant everything aggregate collides edits and slows. Reference other aggregates by ID not direct objects.",
      "Repository save/retrieve aggregates interface domain language: orders.get(id), orders.save(order), database implementation behind. Domain knows no SQL.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "طلب مجمع يحسب مجموع بنوده.",
            "(1) فئة طلب جذر مجمع. (2) منشئ طلب فارغ. (3) بنود داخلية خاصة. (4) تابع إضافة بند بسعر. (5) فحص سعر موجب. (6) رفض سعر غير صالح. (7) إلحاق بند محروس. (8) تابع مجموع طلب. (9) جمع بنود داخلية. (10) فارغ. (11) صنع طلب. (12) إضافة بند خمسين. (13) إضافة بند ثلاثين. (14) طباعة مجموع محروس.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Order aggregate totals lines.",
            "(1) Order aggregate root class. (2) Empty order constructor. (3) Private internal lines. (4) Add line price method. (5) Check positive price. (6) Reject invalid price. (7) Append guarded line. (8) Order total method. (9) Sum internal lines. (10) Blank. (11) Make order. (12) Add fifty line. (13) Add thirty line. (14) Print guarded total.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Order:\n    def __init__(self):\n        self._lines = []\n    def add(self, price):\n        if price <= 0:\n            raise ValueError("price positive")\n        self._lines.append(price)\n    def total(self):\n        return sum(self._lines)\n\norder = Order()\norder.add(50)\norder.add(30)\nprint(order.total())',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "80",
        },
      },
      {
        title: {
          ar: "جذر مدخل وحيد",
          en: "Root sole entry",
        },
        paragraphs: {
          ar: [
            "خارج لا يعدل بنود طلب مباشرة؛ add وremove عبر جذر يتحقق ثوابت. قائمة داخلية لا تسرب مرجعًا قابل تعديل.",
          ],
          en: [
            "Outside does not edit order lines directly; add/remove via root validating invariants. Internal list reference not leaked mutable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Order:\n    def __init__(self): self._lines=[]\n    def add(self,p): self._lines.append(p)\n    @property\n    def lines(self): return tuple(self._lines)\no=Order();o.add(10);print(o.lines)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "(10,)",
        },
      },
      {
        title: {
          ar: "مستودع ذاكرة",
          en: "In-memory repository",
        },
        paragraphs: {
          ar: [
            "مستودع قاموس يحفظ طلبًا بمعرف ويسترجعه؛ اختبار مجال بلا قاعدة، إنتاج تنفيذ SQL خلف عقد نفسه.",
          ],
          en: [
            "Dict repository saves order by ID retrieves; domain test no database, production SQL behind same contract.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Orders:\n    def __init__(self): self._data={}\n    def save(self,oid,order): self._data[oid]=order\n    def get(self,oid): return self._data[oid]\nr=Orders();r.save(1,'order');print(r.get(1))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "order",
        },
        table: {
          title: {
            ar: "قرار: داخل مجمع؟",
            en: "Decision: inside aggregate?",
          },
          headers: {
            ar: ["العنصر", "داخل؟", "لماذا"],
            en: ["Element", "Inside?", "Why"],
          },
          rows: [
            {
              cellsAr: ["بنود طلب", "نعم", "اتساق مجموع"],
              cellsEn: ["Order lines", "Yes", "Total consistency"],
            },
            {
              cellsAr: ["عميل كامل", "معرف فقط", "مجمع آخر"],
              cellsEn: ["Whole customer", "ID only", "Other aggregate"],
            },
            {
              cellsAr: ["دفع خارجي", "لا خدمة", "اعتمادية خارجية"],
              cellsEn: [
                "External payment",
                "No service",
                "External dependency",
              ],
            },
            {
              cellsAr: ["خصم طلب", "نعم", "ثابت مجموع"],
              cellsEn: ["Order discount", "Yes", "Total invariant"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مجمع طلب يحرس ثوابته بحد اتساق واحد",
          en: "Order aggregate guarding its invariants with one consistency boundary",
        },
        paragraphs: {
          ar: [
            "نمذجة مجال ترجمة قواعد عمل لكائنات بلغة عمل: طلب وبنود ودفع وشحن، لا جداول ودوال عامة. مجمع Aggregate مجموعة كائنات تعامل وحدة اتساق بجذر واحد يتحكم تعديلها: طلب جذر يضيف بندًا ويعيد حساب مجموع ويمنع تعديلًا بعد دفع. في الكود طلب يرفض إضافة بعد دفع؛ ثوابت مجمع تحرس في جذر فلا حالة متناقضة ببنود جديدة ومجموع قديم. حدود مجمع صغيرة بقدر اتساق فوري لازم.",
            "وكيانات بهوية وقيم بمحتوى وخدمات مجال لعمليات لا تملكها كيان واحد كتسعير معقد. ولغة موحدة بين عمل وكود: مصطلح عمل واحد لمعنى واحد في حديث ومتغيرات واختبارات. ونمذجة زائدة لكل جدول فئة غنية قد تعقد CRUD بسيطًا؛ غنى نموذج بقدر قواعد عمل حقيقية. مجال واضح يجعل تغيير قاعدة عمل موضعيًا مفهومًا لا بحثًا في كل نظام.",
          ],
          en: [
            "Domain modeling translates business rules into objects in business language: order, items, payment, shipping, not tables and generic functions. An aggregate is a group of objects treated as a consistency unit with one root controlling their modification: an order root adds an item, recalculates total, and prevents modification after payment. In the code, an order rejects adding after payment; aggregate invariants are guarded in the root, so no contradictory state with new items and old total. Aggregate boundaries are as small as immediate consistency requires.",
            "Entities by identity, values by content, and domain services for operations no single entity owns like complex pricing. A unified language between business and code: one business term for one meaning in conversation, variables, and tests. Over-modeling every table as a rich class may complicate simple CRUD; model richness in proportion to real business rules. A clear domain makes a business-rule change local and understandable, not a search across the whole system.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Order:\n    def __init__(self):\n        self.items, self.paid = [], False\n    def add_item(self, name, price):\n        if self.paid:\n            raise ValueError(\"cannot modify a paid order\")\n        self.items.append((name, price))\n    @property\n    def total(self):\n        return sum(p for _, p in self.items)\n\norder = Order()\norder.add_item(\"book\", 100)\norder.add_item(\"pen\", 20)\nprint(\"total:\", order.total)\norder.paid = True\ntry:\n    order.add_item(\"bag\", 50)\nexcept ValueError as e:\n    print(\"rejected:\", e)",
          explanation: {
            ar: "جذر طلب يضيف بنودًا ويحسب مجموعًا ويرفض تعديلًا بعد دفع، فاتساق مجمع محروس في مكان واحد.",
            en: "An order root adds items, calculates total, and rejects modification after payment, so aggregate consistency is guarded in one place.",
          },
          expectedOutput: "total: 120\nrejected: cannot modify a paid order",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجمع عملاق كل شيء",
          en: "Mistake: giant everything aggregate",
        },
        body: {
          ar: "تصادم تعديل وبطء.",
          en: "Edit collision slowness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسريب قائمة داخلية",
          en: "Mistake: leaking internal list",
        },
        body: {
          ar: "ثوابت جذر تتجاوز.",
          en: "Root invariants bypassed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجال يعرف SQL",
          en: "Mistake: domain knows SQL",
        },
        body: {
          ar: "اقتران حفظ بمجال.",
          en: "Storage-domain coupling.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجمع سلة",
          en: "Exercise: cart aggregate",
        },
        prompt: {
          ar: "سلة تضيف أسعارًا موجبة وتحسب مجموعًا وعددًا.",
          en: "Cart adds positive prices totals/counts.",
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
          code: "class Cart:\n    def __init__(self): self._items=[]\n    def add(self,p):\n        if p<=0: raise ValueError('price')\n        self._items.append(p)\n    def total(self): return sum(self._items)\nc=Cart();c.add(20);print(c.total())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مستودع كتب",
          en: "Exercise: book repository",
        },
        prompt: {
          ar: "مستودع ذاكرة حفظ واسترجاع كتاب بمعرف.",
          en: "In-memory repository save/retrieve book by ID.",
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
          code: "class Books:\n    def __init__(self): self._d={}\n    def save(self,i,b): self._d[i]=b\n    def get(self,i): return self._d[i]\nr=Books();r.save(1,'Python');print(r.get(1))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخراج كيانات وقيم من لغة مجال.",
      "مجمع جذر يحرس ثوابت أجزائه.",
      "حدود اتساق معاملة واحدة.",
      "مستودع Repository يفصل حفظًا.",
      "لغة موحدة فريق ومجال وكود.",
    ],
    takeawaysEn: [
      "Extract entities/values from domain language.",
      "Aggregate root guarding part invariants.",
      "Single-transaction consistency boundary.",
      "Repository separating storage.",
      "Ubiquitous language team/domain/code.",
    ],
    glossary: [
      {
        term: "Aggregate",
        definition: {
          ar: "مجمع وحدة اتساق بجذر.",
          en: "Consistency unit with root.",
        },
      },
      {
        term: "Aggregate root",
        definition: {
          ar: "جذر مدخل خارجي وحيد.",
          en: "Sole external entry root.",
        },
      },
      {
        term: "Repository",
        definition: {
          ar: "مستودع حفظ مجمعات عقد.",
          en: "Aggregate storage contract.",
        },
      },
      {
        term: "Ubiquitous language",
        definition: {
          ar: "لغة موحدة مجال وكود.",
          en: "Shared domain/code language.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Orders:\n    def __init__(self): self._data={}\n    def save(self,oid,order): self._data[oid]=order\n    def get(self,oid): return self._data[oid]\nr=Orders();r.save(1,'order');print(r.get(1))",
    quiz: [
      {
        questionAr: "تعديل بنود طلب خارجيًا مباشرة؟",
        questionEn: "Edit order lines externally directly?",
        optionsAr: ["يتجاوز ثوابت جذر مجمع", "مثالي", "أسرع وآمن", "مطلوب"],
        optionsEn: [
          "Bypasses aggregate root invariants",
          "Ideal",
          "Faster safe",
          "Required",
        ],
        answer: 0,
        explanationAr: "مدخل جذر وحيد.",
        explanationEn: "Root sole entry.",
      },
      {
        questionAr: "طلب يرتبط عميلًا كاملًا داخل مجمع؟",
        questionEn: "Order contains whole customer aggregate?",
        optionsAr: [
          "كل بيانات عميل",
          "معرف عميل فقط غالبًا",
          "قاعدة عميل",
          "لا معرف",
        ],
        optionsEn: [
          "All customer data",
          "Customer ID only usually",
          "Customer DB",
          "No ID",
        ],
        answer: 1,
        explanationAr: "حد اتساق صغير.",
        explanationEn: "Small consistency boundary.",
      },
      {
        questionAr: "مجال يكتب SQL في توابعه؟",
        questionEn: "Domain writes SQL in methods?",
        optionsAr: [
          "نمذجة مثالية",
          "أمان",
          "اقتران حفظ يفصله Repository",
          "سرعة حتمية",
        ],
        optionsEn: [
          "Ideal modeling",
          "Security",
          "Storage coupling Repository separates",
          "Inevitable speed",
        ],
        answer: 2,
        explanationAr: "مجال بلغة عمل.",
        explanationEn: "Domain business language.",
      },
      {
        questionAr: "لغة موحدة تعني؟",
        questionEn: "Ubiquitous language means?",
        optionsAr: [
          "إنجليزية فقط",
          "أسماء مختصرة غامضة",
          "تعليقات كثيرة",
          "مصطلحات مجال نفسها حديثًا وكودًا واختبارًا",
        ],
        optionsEn: [
          "English only",
          "Obscure abbreviations",
          "Many comments",
          "Same domain terms talk/code/tests",
        ],
        answer: 3,
        explanationAr: "فهم مشترك.",
        explanationEn: "Shared understanding.",
      },
    ],
  },
  {
    slug: "testing-oop-fakes-mocks",
    titleAr: "اختبار كائني: وحدات ووهميات (Fakes) ومحاكاة (Mocks) واختبار عقد",
    titleEn: "Testing OOP: units, fakes, mocks, contract tests",
    summaryAr:
      "اختبار سلوك كائن بمعزل: وهمي بسيط، محاكاة تحقق تفاعل، واختبار عقد لكل منفذ واجهة.",
    summaryEn:
      "Testing object behavior isolated: simple fake, mock verifying interaction, contract test every interface implementer.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3/library/unittest.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "اختبار وحدة سلوك كائن.",
      "وهمي Fake تنفيذ بسيط عامل.",
      "محاكاة Mock تحقق استدعاء.",
      "اختبار عقد منفذي واجهة.",
      "تجنب اختبار تفاصيل داخلية هشة.",
    ],
    objectivesEn: [
      "Unit test object behavior.",
      "Fake simple working implementation.",
      "Mock verifying calls.",
      "Contract test interface implementers.",
      "Avoid brittle internal-detail tests.",
    ],
    explanationAr: [
      "اختبار وحدة (Unit Test) يتحقق سلوك كائن صغير بمعزل: إعارة كتاب متاح تنجح ومعار ترفع استثناء. اختبار سلوك عام لا خاصية داخلية خاصة تتغير إعادة هيكلة.",
      "وهمي (Fake) تنفيذ بسيط عامل لعقد: مستودع ذاكرة، دافع يسجل مبلغًا. أقرأ وأثبت من محاكاة معقدة غالبًا ويصلح اختبارات كثيرة.",
      "محاكاة (Mock) تتحقق تفاعلًا: إشعار أرسل مرة بمحتوى كذا. مفيدة حدث جانبي مهم، إفراطها يربط اختبارًا بتنفيذ داخلي هش.",
      "اختبار عقد (Contract Test) مجموعة واحدة تمر على كل منفذ واجهة: دافع بطاقة ومحفظة ووهمي كلهم pay ناجح وخطأ مبلغ سالب. عقد لا ينكسر بتنفيذ جديد.",
    ],
    explanationEn: [
      "Unit test verifies small object behavior isolated: borrowing available succeeds, borrowed raises. Test public behavior not private internal changing in refactoring.",
      "Fake simple working contract implementation: in-memory repository, payer recording amount. More readable/stable than complex mock usually, serves many tests.",
      "Mock verifies interaction: notification sent once with content. Useful important side effect; excess couples test to brittle internal implementation.",
      "Contract test one suite runs every interface implementer: card, wallet, fake payers all successful pay and negative amount error. Contract unbroken by new implementation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "اختبار إعارة بتأكيد بسيط.",
            "(1) فئة كتاب. (2) منشئ متاح. (3) حالة متاح. (4) تابع إعارة. (5) تغيير حالة معار. (6) إرجاع نجاح. (7) فارغ. (8) صنع كتاب اختبار. (9) تأكيد إعارة تنجح. (10) تأكيد حالة تغيرت. (11) طباعة نجاح اختبار.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Borrow test simple assert.",
            "(1) Book class. (2) Available constructor. (3) Available state. (4) Borrow method. (5) Change borrowed state. (6) Return success. (7) Blank. (8) Make test book. (9) Assert borrow succeeds. (10) Assert state changed. (11) Print test passed.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def __init__(self):\n        self.available = True\n    def borrow(self):\n        self.available = False\n        return True\n\nbook = Book()\nassert book.borrow() is True\nassert book.available is False\nprint("test passed")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "test passed",
        },
      },
      {
        title: {
          ar: "وهمي دافع يسجل",
          en: "Recording fake payer",
        },
        paragraphs: {
          ar: [
            "خدمة طلبات بدافع وهمي تسجل مبلغًا؛ اختبار يؤكد دفعًا صحيحًا بلا شبكة مال. وهمي عامل بسيط مقروء.",
          ],
          en: [
            "Orders service fake payer records amount; test asserts correct payment no money network. Simple working readable fake.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class FakePay:\n    def __init__(self): self.paid=[]\n    def pay(self,a): self.paid.append(a);return 'ok'\nf=FakePay();f.pay(50);assert f.paid==[50];print('fake ok')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "fake ok",
        },
      },
      {
        title: {
          ar: "اختبار عقد منفذين",
          en: "Contract test implementers",
        },
        paragraphs: {
          ar: [
            "حلقة اختبار واحدة على دافعين تؤكد pay يرجع نصًا؛ منفذ جديد يدخل حلقة فيثبت عقدًا قبل إنتاج.",
          ],
          en: [
            "One test loop over two payers asserts pay returns text; new implementer enters loop proving contract before production.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self,a): return 'card'\nclass Wallet:\n    def pay(self,a): return 'wallet'\nfor p in [Card(),Wallet()]: assert isinstance(p.pay(10),str)\nprint('contract ok')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "contract ok",
        },
        table: {
          title: {
            ar: "قرار: أداة اختبار؟",
            en: "Decision: test tool?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["حفظ بسيط عامل", "Fake ذاكرة", "سلوك حقيقي مبسط"],
              cellsEn: [
                "Simple working storage",
                "In-memory fake",
                "Simplified real behavior",
              ],
            },
            {
              cellsAr: ["تحقق إشعار أرسل", "Mock/مسجل", "تفاعل جانبي"],
              cellsEn: [
                "Verify notification sent",
                "Mock/recorder",
                "Side interaction",
              ],
            },
            {
              cellsAr: ["كل منفذي عقد", "اختبار عقد", "اتساق واجهة"],
              cellsEn: [
                "All contract implementers",
                "Contract test",
                "Interface consistency",
              ],
            },
            {
              cellsAr: ["سلوك كائن صغير", "اختبار وحدة", "عزل سريع"],
              cellsEn: ["Small object behavior", "Unit test", "Fast isolation"],
            },
          ],
        },
      },
      {
        title: {
          ar: "وهمي بسيط يختبر عقد دفع بلا شبكة",
          en: "Simple fake testing a payment contract without network",
        },
        paragraphs: {
          ar: [
            "اختبار كائني وحدة بسلوك ظاهر: إيداع يزيد رصيدًا، وسحب زائد يرفض، وطلب مدفوع لا يعدل. اعتماديات خارجية كبوابة دفع تستبدل بوهمي Fake تنفيذ بسيط عامل بذاكرة، أو محاكاة Mock تتحقق استدعاءات. في الكود دافع وهمي يسجل مبالغ وخدمة شراء تختبر بلا شبكة ومال حقيقي؛ اختبار سريع حتمي. وهمي بسلوك حقيقي مبسط خير غالبًا من محاكاة هشة مرتبطة تفاصيل تنفيذ داخلية.",
            "واختبار عقد يضمن كل منفذي واجهة يطيعون دلالتها: نجاح وأخطاء وحدود، فيشغّل نفس اختبارات على وهمي وحقيقي ببيئة اختبار. ولا تختبر تفاصيل خاصة بل سلوكًا عامًا حتى لا تكسر إعادة هيكلة آمنة اختبارات. وتغطية أرقام وحدها لا تعني جودة؛ حالات حدود وأخطاء وثوابت أولوية. اختبارات جيدة شبكة أمان تغيير، لا عبء يجمد كودًا.",
          ],
          en: [
            "Object unit testing by visible behavior: deposit increases balance, excess withdrawal rejects, paid order does not modify. External dependencies like a payment gateway are replaced by a fake, a simple working in-memory implementation, or a mock verifying calls. In the code, a fake payer recording amounts and a checkout service tested without network or real money; a fast deterministic test. A fake with simplified real behavior usually beats a fragile mock tied to internal implementation details.",
            "A contract test ensures all interface implementers obey its semantics: success, errors, and boundaries, running the same tests on fake and real in a test environment. Do not test private details but public behavior, so safe refactoring does not break tests. Coverage numbers alone do not mean quality; boundary, error, and invariant cases are priority. Good tests are a change safety net, not a burden freezing code.",
          ],
        },
        code: {
          language: "python",
          snippet: "class FakePayer:\n    def __init__(self):\n        self.charges = []\n    def pay(self, amount):\n        self.charges.append(amount)\n        return \"ok\"\n\ndef checkout(payer, total):\n    return payer.pay(total)\n\nfake = FakePayer()\nassert checkout(fake, 80) == \"ok\"\nassert fake.charges == [80]\nprint(\"checkout test passed, charges:\", fake.charges)",
          explanation: {
            ar: "دافع وهمي يسجل مبلغًا ويختبر شراء بلا شبكة، وتأكيدات تثبت سلوكًا ظاهرًا لا تفاصيل داخلية.",
            en: "A fake payer records an amount and tests checkout without network, with assertions proving visible behavior, not internal details.",
          },
          expectedOutput: "checkout test passed, charges: [80]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار خاصية خاصة",
          en: "Mistake: testing private attribute",
        },
        body: {
          ar: "هش إعادة هيكلة.",
          en: "Brittle refactoring.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Mock كل شيء",
          en: "Mistake: mock everything",
        },
        body: {
          ar: "اختبار تنفيذ لا سلوك.",
          en: "Tests implementation not behavior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار بلا تأكيد معنى",
          en: "Mistake: test no meaningful assert",
        },
        body: {
          ar: "أخضر كاذب.",
          en: "False green.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: بيانات الاختبار لا تكون نسخة من بيانات حقيقية",
          "en": "Security and privacy: test data is not a copy of real data"
        },
        "body": {
          "ar": "نسخ قاعدة بيانات الإنتاج لاختبار كائناتك يضع بيانات عملاء حقيقيين على أجهزة مطورين وخوادم اختبار أضعف حماية. الصواب بيانات وهمية مولّدة تحاكي الشكل لا المحتوى، وكائنات بديلة (Fakes) تحاكي الخدمات الخارجية فلا تصل اختباراتك لبيانات حقيقية أصلًا. إن احتجت واقعية الشكل فأنشئها، ولا تستعر واقعية الأشخاص.",
          "en": "Copying the production database to test your objects puts real customer data on developer machines and weaker-protected test servers. The right way is generated fake data mimicking shape, not content, and fake objects simulating external services so tests never reach real data at all. If you need realistic shape, generate it; do not borrow real people's reality."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار إرجاع",
          en: "Exercise: return test",
        },
        prompt: {
          ar: "اختبر إرجاع كتاب معار يعيد إتاحة.",
          en: "Test returning borrowed book restores availability.",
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
          code: "class Book:\n    def __init__(self): self.available=False\n    def return_book(self): self.available=True\nb=Book();b.return_book();assert b.available;print('ok')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وهمي إشعار",
          en: "Exercise: fake notifier",
        },
        prompt: {
          ar: "وهمي يسجل رسائل واختبار إرسال تذكير.",
          en: "Fake records messages test reminder send.",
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
          code: "class Fake:\n    def __init__(self): self.sent=[]\n    def send(self,m): self.sent.append(m)\nf=Fake();f.send('due');assert f.sent==['due'];print('ok')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار وحدة سلوك كائن.",
      "وهمي Fake تنفيذ بسيط عامل.",
      "محاكاة Mock تحقق استدعاء.",
      "اختبار عقد منفذي واجهة.",
      "تجنب اختبار تفاصيل داخلية هشة.",
    ],
    takeawaysEn: [
      "Unit test object behavior.",
      "Fake simple working implementation.",
      "Mock verifying calls.",
      "Contract test interface implementers.",
      "Avoid brittle internal-detail tests.",
    ],
    glossary: [
      {
        term: "Unit test",
        definition: {
          ar: "اختبار وحدة سلوك معزول.",
          en: "Isolated behavior test.",
        },
      },
      {
        term: "Fake",
        definition: {
          ar: "تنفيذ وهمي بسيط عامل.",
          en: "Simple working fake impl.",
        },
      },
      {
        term: "Mock",
        definition: {
          ar: "محاكاة تحقق تفاعل.",
          en: "Interaction verifying mock.",
        },
      },
      {
        term: "Contract test",
        definition: {
          ar: "اختبار عقد كل منفذ.",
          en: "Every implementer contract test.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Card:\n    def pay(self,a): return 'card'\nclass Wallet:\n    def pay(self,a): return 'wallet'\nfor p in [Card(),Wallet()]: assert isinstance(p.pay(10),str)\nprint('contract ok')",
    quiz: [
      {
        questionAr: "اختبار _lines داخلية مباشرة؟",
        questionEn: "Test internal _lines directly?",
        optionsAr: [
          "هش إعادة هيكلة اختبر سلوكًا عامًا",
          "مثالي",
          "أسرع دائمًا",
          "مطلوب",
        ],
        optionsEn: [
          "Brittle refactoring test public behavior",
          "Ideal",
          "Always faster",
          "Required",
        ],
        answer: 0,
        explanationAr: "سلوك لا تنفيذ.",
        explanationEn: "Behavior not implementation.",
      },
      {
        questionAr: "مستودع ذاكرة بسيط عامل؟",
        questionEn: "Simple working in-memory repository?",
        optionsAr: ["Mock تحقق فقط", "Fake", "إنتاج", "قاموس عالمي"],
        optionsEn: [
          "Mock verification only",
          "Fake",
          "Production",
          "Global dict",
        ],
        answer: 1,
        explanationAr: "تنفيذ مبسط عامل.",
        explanationEn: "Simplified working impl.",
      },
      {
        questionAr: "تحقق إشعار أرسل مرة؟",
        questionEn: "Verify notification sent once?",
        optionsAr: [
          "اختبار عقد فقط",
          "حذف إشعار",
          "Mock أو مسجل تفاعل",
          "تجاهل",
        ],
        optionsEn: [
          "Contract only",
          "Delete notification",
          "Mock or interaction recorder",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "أثر جانبي مهم.",
        explanationEn: "Important side effect.",
      },
      {
        questionAr: "منفذ دفع جديد قبل إنتاج؟",
        questionEn: "New payment implementer before production?",
        optionsAr: [
          "ثقة اسم",
          "اختبار يدوي فقط",
          "لا اختبار",
          "اختبار عقد مشترك",
        ],
        optionsEn: [
          "Trust name",
          "Manual only",
          "No test",
          "Shared contract test",
        ],
        answer: 3,
        explanationAr: "عقد يثبت لكل منفذ.",
        explanationEn: "Contract proven each implementer.",
      },
    ],
  },
  {
    slug: "refactoring-legacy-antipatterns",
    titleAr:
      "إعادة هيكلة (Refactoring) كود قديم وأنماط مضادة (Anti-patterns) بأمان",
    titleEn: "Refactoring legacy code and anti-patterns safely",
    summaryAr:
      "تحسين بنية بلا تغيير سلوك: اختبارات حماية، خطوات صغيرة، كشف فئة إلهية وحسد ميزة وهوس بدائيات.",
    summaryEn:
      "Improving structure without behavior change: safety tests, small steps, spotting god class, feature envy, primitive obsession.",
    duration: "110 دقيقة",
    source: "https://refactoring.guru/refactoring",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "إعادة هيكلة بخطوات صغيرة مختبرة.",
      "كشف أنماط مضادة شائعة.",
      "استخراج فئة/تابع مسؤولية.",
      "استبدال بدائيات كائن قيمة.",
      "خنق قديم Strangler تدريجيًا.",
    ],
    objectivesEn: [
      "Refactor small tested steps.",
      "Spot common anti-patterns.",
      "Extract class/method responsibility.",
      "Replace primitives value object.",
      "Strangle legacy gradually.",
    ],
    explanationAr: [
      "إعادة هيكلة (Refactoring) تحسين بنية داخلية دون تغيير سلوك خارجي. اختبارات حماية أولًا، خطوة صغيرة، اختبار، تكرار. تغيير سلوك وبنية معًا مغامرة تشخيص.",
      "أنماط مضادة: فئة إلهية تعرف كل شيء، حسد ميزة (Feature Envy) تابع يستخدم بيانات غيره أكثر من بياناته، هوس بدائيات (Primitive Obsession) مال كنص/عدد بلا قواعد عملة وتقريب.",
      "استخراج فئة ينقل مسؤولية متماسكة من عملاقة لمتخصص؛ استخراج تابع يسمي مقطعًا معقدًا. أسماء جيدة توثيق تنفيذي يقرأ.",
      "خنق تدريجي (Strangler Fig) نظام قديم: واجهة جديدة تحوّل مسارات واحدًا واحدًا لتنفيذ جديد حتى يفرغ قديم، بدل إعادة كتابة عملاقة محفوفة.",
    ],
    explanationEn: [
      "Refactoring improves internal structure without external behavior change. Safety tests first, small step, test, repeat. Changing behavior and structure together diagnosis gamble.",
      "Anti-patterns: god class knows everything, feature envy method uses others data more than own, primitive obsession money as text/number without currency/rounding rules.",
      "Extract class moves cohesive responsibility from giant to specialist; extract method names complex segment. Good names executable documentation.",
      "Strangler fig legacy: new facade routes paths one by one to new implementation until old empties, instead of risky giant rewrite.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "استخراج تابع مجموع مسمى.",
            "(1) فئة طلب. (2) منشئ بأسعار. (3) حفظ أسعار. (4) تابع مجموع فرعي مستخرج. (5) جمع أسعار. (6) تابع مجموع نهائي. (7) مجموع فرعي زائد ضريبة. (8) فارغ. (9) صنع طلب وطباعة مجموع.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Extract named total method.",
            "(1) Order class. (2) Constructor prices. (3) Store prices. (4) Extracted subtotal method. (5) Sum prices. (6) Final total method. (7) Subtotal plus tax. (8) Blank. (9) Make order print total.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Order:\n    def __init__(self, prices):\n        self.prices = prices\n    def subtotal(self):\n        return sum(self.prices)\n    def total(self):\n        return round(self.subtotal() * 1.1, 2)\n\nprint(Order([50, 50]).total())",
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "110.0",
        },
      },
      {
        title: {
          ar: "مال كائن قيمة",
          en: "Money value object",
        },
        paragraphs: {
          ar: [
            "مبلغ وعملة وقواعد تقريب في Money بدل عدد عار يخلط جنيهًا ودولارًا صامتًا. بدائية تصبح مجالًا محروسًا.",
          ],
          en: [
            "Amount/currency/rounding rules in Money instead of bare number silently mixing pounds/dollars. Primitive becomes guarded domain.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Money:\n    amount:int;currency:str\nprint(Money(50,'EGP'))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Money(amount=50, currency='EGP')",
        },
      },
      {
        title: {
          ar: "خنق قديم تدريجي",
          en: "Strangle legacy gradually",
        },
        paragraphs: {
          ar: [
            "مسار بحث جديد خلف واجهة، إعارة قديمة تبقى؛ نقل مسار مسار باختبار حتى فراغ قديم. مخاطرة صغيرة متتابعة.",
          ],
          en: [
            "New search path behind facade, old lending remains; move path by path tested until old empty. Small sequential risk.",
          ],
        },
        code: {
          language: "python",
          snippet: "routes={'search':'new','borrow':'legacy'}\nprint(routes)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "{'search': 'new', 'borrow': 'legacy'}",
        },
        table: {
          title: {
            ar: "قرار: رائحة كود؟",
            en: "Decision: code smell?",
          },
          headers: {
            ar: ["الرائحة", "النمط المضاد", "إصلاح"],
            en: ["Smell", "Anti-pattern", "Fix"],
          },
          rows: [
            {
              cellsAr: ["فئة تعرف كل شيء", "God class", "استخراج فئات"],
              cellsEn: [
                "Class knows everything",
                "God class",
                "Extract classes",
              ],
            },
            {
              cellsAr: [
                "تابع يعبث ببيانات غيره",
                "Feature envy",
                "نقل تابع لمالك بيانات",
              ],
              cellsEn: [
                "Method meddles others data",
                "Feature envy",
                "Move method to data owner",
              ],
            },
            {
              cellsAr: ["مال عدد عار", "Primitive obsession", "Money قيمة"],
              cellsEn: [
                "Money bare number",
                "Primitive obsession",
                "Money value",
              ],
            },
            {
              cellsAr: [
                "إعادة كتابة عملاقة",
                "Big rewrite",
                "Strangler تدريجي",
              ],
              cellsEn: ["Giant rewrite", "Big rewrite", "Gradual strangler"],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة هيكلة بخطوات صغيرة واختبارات تحرس سلوكًا",
          en: "Refactoring in small steps with tests guarding behavior",
        },
        paragraphs: {
          ar: [
            "إعادة هيكلة تغيير بنية كود دون تغيير سلوك ظاهر: استخراج تابع، وتسمية أوضح، وفصل مسؤولية، واستبدال شرط بنوع. خطوات صغيرة باختبارات قبل وبعد كل خطوة، فكسر يحدد فورًا. كود قديم بلا اختبارات يبدأ باختبارات توصيف تثبت سلوكًا حاليًا ولو غريبًا، ثم تحسين تدريجي في مناطق تلمسها فعلًا. في الكود استخراج حساب خصم من دالة طويلة؛ سلوك نفسه وبنية أوضح.",
            "وأنماط مضادة رائحة: فئة عملاقة تعرف كل شيء، وحسد ميزة تابع يعبث بيانات فئة أخرى، وهوس بدائيات مبلغ وتاريخ كنصوص وأرقام عارية، وسلاسل شرط نوع. علاج كل رائحة حركة صغيرة محددة لا إعادة كتابة كاملة محفوفة. وإعادة كتابة من صفر مغرية وتفقد سنوات إصلاحات حواف منسية. تحسين مستمر آمن يراكم جودة بلا توقف منتج.",
          ],
          en: [
            "Refactoring changes code structure without changing visible behavior: extracting a method, clearer naming, separating responsibility, replacing condition with type. Small steps with tests before and after each step, so breakage is pinpointed immediately. Legacy code without tests starts with characterization tests pinning current behavior even if odd, then gradual improvement in areas you actually touch. In the code, extracting discount calculation from a long function; same behavior, clearer structure.",
            "Anti-patterns are smells: a god class knowing everything, feature envy of a method tampering with another class's data, primitive obsession with amount and date as bare strings and numbers, and type-condition chains. Each smell's cure is a specific small move, not a risky full rewrite. Rewriting from zero is tempting and loses years of forgotten edge fixes. Safe continuous improvement accumulates quality without stopping the product.",
          ],
        },
        code: {
          language: "python",
          snippet: "# before: long function mixing discount, tax, formatting\n# after: extracted steps, same behavior\ndef apply_discount(subtotal, pct):\n    return subtotal * (1 - pct)\n\ndef add_tax(amount, rate=0.14):\n    return round(amount * (1 + rate), 2)\n\ntotal = add_tax(apply_discount(200, 0.10))\nprint(\"total:\", total)\nassert total == 205.2\nprint(\"behavior preserved, structure clearer\")",
          explanation: {
            ar: "استخراج خصم وضريبة خطوتين مسميتين يحفظ نتيجة 205.2 نفسها ببنية تختبر وتقرأ بسهولة.",
            en: "Extracting discount and tax as named steps preserves the same 205.2 result with structure that tests and reads easily.",
          },
          expectedOutput: "total: 205.2\nbehavior preserved, structure clearer",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة هيكلة بلا اختبارات",
          en: "Mistake: refactoring without tests",
        },
        body: {
          ar: "سلوك يتغير صامتًا.",
          en: "Behavior changes silently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بنية وسلوك معًا كبيرًا",
          en: "Mistake: structure+behavior big together",
        },
        body: {
          ar: "تشخيص كسر مستحيل.",
          en: "Break diagnosis impossible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كتابة عملاقة",
          en: "Mistake: giant rewrite",
        },
        body: {
          ar: "مخاطرة وسلوك قديم مفقود.",
          en: "Risk lost legacy behavior.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استخراج خصم",
          en: "Exercise: extract discount",
        },
        prompt: {
          ar: "استخرج حساب خصم تابعًا مسمى من مجموع.",
          en: "Extract discount calculation named method from total.",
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
          code: "class Order:\n    def discount(self,t): return t*0.1\n    def total(self,t): return t-self.discount(t)\nprint(Order().total(100))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف رائحة",
          en: "Exercise: spot smell",
        },
        prompt: {
          ar: "صنف ثلاث روائح وإصلاح كل.",
          en: "Classify three smells fix each.",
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
          code: "print(['god->extract','envy->move','primitive->value object'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إعادة هيكلة بخطوات صغيرة مختبرة.",
      "كشف أنماط مضادة شائعة.",
      "استخراج فئة/تابع مسؤولية.",
      "استبدال بدائيات كائن قيمة.",
      "خنق قديم Strangler تدريجيًا.",
    ],
    takeawaysEn: [
      "Refactor small tested steps.",
      "Spot common anti-patterns.",
      "Extract class/method responsibility.",
      "Replace primitives value object.",
      "Strangle legacy gradually.",
    ],
    glossary: [
      {
        term: "Refactoring",
        definition: {
          ar: "تحسين بنية بلا تغيير سلوك.",
          en: "Structure improve behavior unchanged.",
        },
      },
      {
        term: "God class",
        definition: {
          ar: "فئة إلهية تعرف كل شيء.",
          en: "Knows-everything class.",
        },
      },
      {
        term: "Feature envy",
        definition: {
          ar: "حسد ميزة بيانات غيره.",
          en: "Uses others data excessively.",
        },
      },
      {
        term: "Strangler fig",
        definition: {
          ar: "خنق قديم تدريجي مسارات.",
          en: "Gradual legacy path replacement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "routes={'search':'new','borrow':'legacy'}\nprint(routes)",
    quiz: [
      {
        questionAr: "إعادة هيكلة تعريفها؟",
        questionEn: "Refactoring definition?",
        optionsAr: [
          "بنية تتحسن سلوك خارجي ثابت",
          "مزايا جديدة فقط",
          "حذف اختبارات",
          "إعادة كتابة كاملة",
        ],
        optionsEn: [
          "Structure improves external behavior fixed",
          "New features only",
          "Delete tests",
          "Full rewrite",
        ],
        answer: 0,
        explanationAr: "اختبارات حماية خطوات صغيرة.",
        explanationEn: "Safety tests small steps.",
      },
      {
        questionAr: "تابع يستخدم بيانات كتاب أكثر من فئته؟",
        questionEn: "Method uses book data more than own class?",
        optionsAr: [
          "SRP مثالي",
          "Feature envy انقل لمالك بيانات",
          "تركيب",
          "Singleton",
        ],
        optionsEn: [
          "Perfect SRP",
          "Feature envy move to data owner",
          "Composition",
          "Singleton",
        ],
        answer: 1,
        explanationAr: "سلوك قرب بياناته.",
        explanationEn: "Behavior near its data.",
      },
      {
        questionAr: "مال عدد عار يخلط عملات؟",
        questionEn: "Bare number money mixing currencies?",
        optionsAr: [
          "قيمة سليمة",
          "أمان",
          "Primitive obsession اصنع Money",
          "سرعة",
        ],
        optionsEn: [
          "Sound value",
          "Security",
          "Primitive obsession make Money",
          "Speed",
        ],
        answer: 2,
        explanationAr: "قواعد عملة وتقريب.",
        explanationEn: "Currency/rounding rules.",
      },
      {
        questionAr: "نظام قديم ضخم استبدال؟",
        questionEn: "Huge legacy replacement?",
        optionsAr: [
          "إعادة كتابة ليلة واحدة",
          "حذف فوري",
          "تجاهل اختبار",
          "Strangler مسار مسار",
        ],
        optionsEn: [
          "One-night rewrite",
          "Immediate delete",
          "Ignore tests",
          "Strangler path by path",
        ],
        answer: 3,
        explanationAr: "مخاطرة صغيرة متتابعة.",
        explanationEn: "Small sequential risk.",
      },
    ],
  },
  {
    slug: "oop-capstone-library-system",
    titleAr: "مشروع ختامي OOP: نظام مكتبة كامل بروبرك 100 وقبول 60",
    titleEn:
      "OOP capstone: complete library system, 100-point rubric, 60 to pass",
    summaryAr:
      "تجميع الكورس: كيانات وقيم ومجمعات وعقود وأنماط واختبارات في مكتبة إعارة وحجز وغرامات، عرض تصميم بروبرك.",
    summaryEn:
      "Course synthesis: entities, values, aggregates, contracts, patterns, tests in lending/reservation/fines library, design presentation rubric.",
    duration: "70 دقيقة",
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
      "نمذجة مكتبة كيانات وقيم ومجمعات.",
      "عقود إشعار ودفع قابلة تبديل.",
      "انتقالات إعارة وحجز وغرامة محروسة.",
      "اختبارات وحدة وعقد ووهميات.",
      "عرض تصميم روبرك 100 بلا صفر وقبول 60.",
    ],
    objectivesEn: [
      "Model library entities/values/aggregates.",
      "Swappable notification/payment contracts.",
      "Guarded loan/reservation/fine transitions.",
      "Unit/contract tests and fakes.",
      "Design presentation 100 rubric no zero 60 pass.",
    ],
    explanationAr: [
      "مشروع ختامي مكتبة: كتاب نسخة كيان، مبلغ غرامة قيمة مجمدة، إعارة مجمع انتقالات، كتالوج بحث، خدمة إعارة تفوض إشعارًا ودفع غرامة بعقود محقونة.",
      "قواعد: إعارة متاح فقط، حجز معار بقائمة انتظار، إرجاع متأخر غرامة بأيام، دفع غرامة استراتيجية. استثناءات مجال لكل قاعدة منكسر.",
      "روبرك 100: نمذجة وتغليف 20، عقود وSOLID وأنماط 20، انتقالات واستثناءات 20، اختبارات 20، عرض وقرارات مقايضة 20. قبول 60 بلا صفر محور.",
      "عرض تصميم يبرر مقايضات: تركيب لا وراثة أين، واجهة صغيرة لماذا، مجمع حدوده، واختبار يثبت قاعدة. كود يعمل وتصميم يشرح معًا.",
    ],
    explanationEn: [
      "Capstone library: book copy entity, fine amount frozen value, loan aggregate transitions, catalog search, lending service delegating notification/fine payment injected contracts.",
      "Rules: borrow available only, reserve borrowed waitlist, late return daily fine, fine payment strategy. Domain exceptions each broken rule.",
      "Rubric 100: modeling/encapsulation 20, contracts/SOLID/patterns 20, transitions/exceptions 20, tests 20, presentation/trade-off decisions 20. Pass 60 no zero axis.",
      "Design presentation justifies trade-offs: composition not inheritance where, small interface why, aggregate boundaries, test proving rule. Working code and explained design together.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نواة إعارة ختامية مصغرة.",
            "(1) فئة كتاب كيان. (2) منشئ بعنوان. (3) حفظ عنوان. (4) متاح ابتداءً. (5) تابع إعارة محروس. (6) فحص عدم إتاحة. (7) رفض إعارة ثانية. (8) تغيير حالة معار. (9) إيصال إعارة عنوان. (10) فارغ. (11) صنع كتاب وإعارة وطباعة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Mini capstone lending core.",
            "(1) Book entity class. (2) Constructor title. (3) Store title. (4) Initially available. (5) Guarded borrow method. (6) Check unavailable. (7) Reject second borrow. (8) Change borrowed state. (9) Borrow receipt title. (10) Blank. (11) Make book borrow print.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def __init__(self, title):\n        self.title = title\n        self.available = True\n    def borrow(self):\n        if not self.available:\n            raise ValueError("unavailable")\n        self.available = False\n        return f"borrowed {self.title}"\n\nprint(Book("Python").borrow())',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "borrowed Python",
        },
      },
      {
        title: {
          ar: "غرامة قيمة واستراتيجية",
          en: "Fine value and strategy",
        },
        paragraphs: {
          ar: [
            "غرامة أيام تأخير × مبلغ يومي قيمة مجمدة، دفع بعقد محقون وهمي اختبار. قواعد مال لا أعداد عارية متناثرة.",
          ],
          en: [
            "Late days × daily amount frozen value, payment injected contract fake test. Money rules not scattered bare numbers.",
          ],
        },
        code: {
          language: "python",
          snippet: "days=3; per_day=5\nprint('fine',days*per_day)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "fine 15",
        },
      },
      {
        title: {
          ar: "اختبارات قواعد",
          en: "Rule tests",
        },
        paragraphs: {
          ar: [
            "إعارة ثانية ترفع، إرجاع متأخر غرامة، حجز معار ينتظر؛ كل قاعدة اختبار سلوك عام ووهمي إشعار يسجل.",
          ],
          en: [
            "Second borrow raises, late return fine, reserve borrowed waits; each rule public behavior test, fake notifier records.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "tests=['second borrow raises','late fine','reserve waits']\nprint(tests)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "['second borrow raises', 'late fine', 'reserve waits']",
        },
        table: {
          title: {
            ar: "روبرك ختامي 100",
            en: "Capstone rubric 100",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل"],
            en: ["Axis", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["نمذجة وتغليف", "20", "كيانات وقيم ومجمع"],
              cellsEn: [
                "Modeling/encapsulation",
                "20",
                "Entities/values/aggregate",
              ],
            },
            {
              cellsAr: ["عقود وSOLID وأنماط", "20", "حقن واستراتيجية"],
              cellsEn: ["Contracts/SOLID/patterns", "20", "Injection/strategy"],
            },
            {
              cellsAr: ["انتقالات واستثناءات", "20", "قواعد محروسة"],
              cellsEn: ["Transitions/exceptions", "20", "Guarded rules"],
            },
            {
              cellsAr: ["اختبارات", "20", "وحدة وعقد ووهمي"],
              cellsEn: ["Tests", "20", "Unit/contract/fake"],
            },
            {
              cellsAr: ["عرض ومقايضات", "20", "قرارات مبررة"],
              cellsEn: ["Presentation/trade-offs", "20", "Justified decisions"],
            },
          ],
        },
      },
      {
        title: {
          ar: "نظام مكتبة: كيانات وقيم وقواعد إعارة محروسة",
          en: "Library system: entities, values, and guarded lending rules",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي نظام مكتبة: كتاب وعضو وإعارة كيانات بهوية، وفترة إعارة ومبلغ غرامة كائنات قيمة، وقواعد محروسة: كتاب معار لا يعار ثانية، وعضو بحد إعارات، وإرجاع متأخر بغرامة محسوبة. في الكود إعارة وإرجاع وغرامة؛ نموذج مجال بلغة مكتبة واختبارات قواعد. واجهة بسيطة أو سطر أوامر فوق نموذج، وحفظ بملف أو قاعدة خلف مخزن قابل تبديل بوهمي اختبار.",
            "وروبرك قبول بحد أدنى: نموذج متماسك، وثوابت محروسة، واختبارات حدود وأخطاء، وكود مقروء بأسماء مجال. اعرض مشروعًا بسيناريو: إعارة ناجحة، ومرفوضة لسبب، وإرجاع متأخر بغرامة، وتقرير أعضاء. محفظة كهذه تثبت تفكيرًا كائنيًا لا حفظ تعريفات. بعد كورس، نمذج مجالًا تعرفه جيدًا فتكشف قواعد خفية وتصقل تصميمًا بممارسة حقيقية.",
          ],
          en: [
            "A capstone library system: book, member, and loan as entities with identity, loan period and fine amount as value objects, and guarded rules: a lent book is not lent again, a member has a loan limit, and late return has a calculated fine. In the code, lending, returning, and fine; a domain model in library language with rule tests. A simple interface or command line above the model, and saving to file or database behind a repository swappable with a test fake.",
            "An acceptance rubric with a minimum: cohesive model, guarded invariants, boundary and error tests, and readable code with domain names. Present the project with a scenario: successful loan, rejected loan with reason, late return with fine, and member report. Such a portfolio proves object thinking, not memorized definitions. After the course, model a domain you know well, revealing hidden rules and refining design with real practice.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Library:\n    def __init__(self):\n        self.loans = {}  # book -> member\n    def borrow(self, book, member):\n        if book in self.loans:\n            raise ValueError(f\"{book} already lent to {self.loans[book]}\")\n        self.loans[book] = member\n        return f\"{member} borrowed {book}\"\n    def return_book(self, book, days_late=0):\n        self.loans.pop(book, None)\n        fine = days_late * 5\n        return f\"returned {book}, fine {fine} EGP\"\n\nlib = Library()\nprint(lib.borrow(\"Python Basics\", \"Sara\"))\ntry:\n    lib.borrow(\"Python Basics\", \"Omar\")\nexcept ValueError as e:\n    print(\"rejected:\", e)\nprint(lib.return_book(\"Python Basics\", days_late=3))",
          explanation: {
            ar: "مكتبة تحرس إعارة مكررة وترجع كتابًا بغرامة تأخير محسوبة، فقواعد مجال في نموذج لا متناثرة واجهة.",
            en: "A library guards duplicate lending and returns a book with a calculated late fine, so domain rules live in the model, not scattered in the interface.",
          },
          expectedOutput: "Sara borrowed Python Basics\nrejected: Python Basics already lent to Sara\nreturned Python Basics, fine 15 EGP",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كود يعمل بلا تصميم يشرح",
          en: "Mistake: working code unexplained design",
        },
        body: {
          ar: "مقايضات غائبة روبرك ينقص.",
          en: "Missing trade-offs rubric loses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور اختبارات صفر",
          en: "Mistake: tests axis zero",
        },
        body: {
          ar: "لا قبول رغم مجموع.",
          en: "No pass despite total.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد في واجهة فقط",
          en: "Mistake: rules only in UI",
        },
        body: {
          ar: "مجال يتجاوز بمسار آخر.",
          en: "Domain bypassed another path.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نظام مكتبة",
          en: "Exercise: library system",
        },
        prompt: {
          ar: "ابن مكتبة إعارة وحجز وغرامة بعقود واختبارات قواعد.",
          en: "Build library loan/reserve/fine contracts rule tests.",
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
          code: "class Book:\n    def __init__(self,t): self.title=t;self.available=True\n    def borrow(self):\n        if not self.available: raise ValueError('unavailable')\n        self.available=False;return 'borrowed'\nb=Book('Python');assert b.borrow()=='borrowed';print('capstone core ok')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض مقايضات",
          en: "Exercise: trade-off presentation",
        },
        prompt: {
          ar: "اعرض ثلاث مقايضات تصميم بدليل اختبار كل.",
          en: "Present three design trade-offs test evidence each.",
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
          code: "print(['composition','small interface','aggregate boundary'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمذجة مكتبة كيانات وقيم ومجمعات.",
      "عقود إشعار ودفع قابلة تبديل.",
      "انتقالات إعارة وحجز وغرامة محروسة.",
      "اختبارات وحدة وعقد ووهميات.",
      "عرض تصميم روبرك 100 بلا صفر وقبول 60.",
    ],
    takeawaysEn: [
      "Model library entities/values/aggregates.",
      "Swappable notification/payment contracts.",
      "Guarded loan/reservation/fine transitions.",
      "Unit/contract tests and fakes.",
      "Design presentation 100 rubric no zero 60 pass.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع.",
          en: "Synthesizing final project.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم نقاط.",
          en: "Pointed scoring scale.",
        },
      },
      {
        term: "Trade-off",
        definition: {
          ar: "مقايضة قرار تصميم.",
          en: "Design decision exchange.",
        },
      },
      {
        term: "Domain rule",
        definition: {
          ar: "قاعدة عمل محروسة مجالًا.",
          en: "Business rule guarded in domain.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "tests=['second borrow raises','late fine','reserve waits']\nprint(tests)",
    quiz: [
      {
        questionAr: "مجموع 85 واختبارات صفر؟",
        questionEn: "Total 85 tests zero?",
        optionsAr: ["لا قبول صفر محور", "قبول ممتاز", "تجاهل محور", "مضاعفة"],
        optionsEn: [
          "No pass zero axis",
          "Excellent pass",
          "Ignore axis",
          "Double",
        ],
        answer: 0,
        explanationAr: "60 بلا صفر.",
        explanationEn: "60 no zero.",
      },
      {
        questionAr: "قاعدة إعارة في واجهة فقط؟",
        questionEn: "Borrow rule only in UI?",
        optionsAr: [
          "حماية كاملة",
          "مسار آخر يتجاوز مجالًا",
          "SRP مثالي",
          "أمان",
        ],
        optionsEn: [
          "Full protection",
          "Another path bypasses domain",
          "Perfect SRP",
          "Security",
        ],
        answer: 1,
        explanationAr: "قواعد في مجال.",
        explanationEn: "Rules in domain.",
      },
      {
        questionAr: "غرامة عدد عار بلا عملة؟",
        questionEn: "Fine bare number no currency?",
        optionsAr: [
          "نمذجة مثالية",
          "أسرع وآمن",
          "Primitive obsession اصنع قيمة مال",
          "مطلوب",
        ],
        optionsEn: [
          "Ideal modeling",
          "Faster safe",
          "Primitive obsession make money value",
          "Required",
        ],
        answer: 2,
        explanationAr: "قيمة مجمدة محروسة.",
        explanationEn: "Guarded frozen value.",
      },
      {
        questionAr: "عرض ختامي قوي يبرر؟",
        questionEn: "Strong capstone presentation justifies?",
        optionsAr: [
          "عدد أسطر فقط",
          "ألوان واجهة فقط",
          "أسماء فئات فقط",
          "مقايضات تصميم بدليل اختبار",
        ],
        optionsEn: [
          "Line count only",
          "UI colors only",
          "Class names only",
          "Design trade-offs with test evidence",
        ],
        answer: 3,
        explanationAr: "قرارات لا سرد.",
        explanationEn: "Decisions not narration.",
      },
    ],
  },
];
