import type { CourseLesson } from "@/data/course-types";

export const patternsUnit2Lessons: CourseLesson[] = [
  {
    slug: "adapter-pattern",
    titleAr: "نمط المحوّل (Adapter): توصيل واجهات لا تتكلم اللغة نفسها",
    titleEn:
      "Adapter pattern: connecting interfaces that do not speak the same language",
    summaryAr:
      "مكتبة قديمة أو خدمة خارجية بواجهة لا تناسب كودك: المحوّل يترجم بينهما دون تعديل أي طرف. تتعلم محوّل الكائنات، وتحويل البيانات والصيغ، ومتى يكون المحوّل طبقة حماية ضد تغير الخارج.",
    summaryEn:
      "A legacy library or external service with an interface that does not fit your code: the adapter translates between them without modifying either side. You learn object adapters, data/format conversion, and when an adapter shields you from external change.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/adapter",
    prerequisitesAr: [
      "الدرس السابق: نمط النموذج الأولي (Prototype): النسخ بدل البناء من الصفر.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "بناء محوّل كائنات يترجم واجهة لأخرى.",
      "تحويل صيغ بيانات بين نظامين.",
      "عزل كودك عن تغيرات مكتبة خارجية.",
      "التمييز بين Adapter وFacade.",
      "اختبار المحوّل ببديل وهمي.",
    ],
    objectivesEn: [
      "Build an object adapter translating one interface to another.",
      "Convert data formats between two systems.",
      "Shield your code from external library changes.",
      "Distinguish Adapter from Facade.",
      "Test the adapter with a fake.",
    ],
    explanationAr: [
      "المشكلة: كودك يتوقع pay(amount) ومكتبة خارجية تقدم make_payment(cents, currency). تعديل المكتبة مستحيل وتعديل كودك كله مؤلم؛ المحوّل كلاس صغير يقف بينهما يترجم النداء والبيانات.",
      "محوّل الكائنات (Object Adapter) يحتوي الكائن الغريب ويفوّض له بعد الترجمة — تركيب كالعادة. كودك يعرف واجهتك أنت فقط، فإذا تغيرت المكتبة تغير المحوّل وحده.",
      "المحوّل أيضًا حدود نظيفة ضد الخارج: واجهات برمجة خارجية (APIs) تتغير وتُهمل؛ محوّل لكل مزود خلف واجهتك يجعل التبديل أو الترقية تعديلًا محصورًا.",
      "الفرق عن Facade: المحوّل يترجم واجهة لواجهة أخرى محددة، بينما الواجهة المبسطة تخفي نظامًا فرعيًا كاملًا خلف مدخل سهل — درس قادم.",
    ],
    explanationEn: [
      "The problem: your code expects pay(amount) and an external library offers make_payment(cents, currency). Modifying the library is impossible and modifying all your code is painful; the adapter is a small class between them translating call and data.",
      "An object adapter holds the foreign object and delegates after translation—composition as usual. Your code knows only your interface, so if the library changes, only the adapter changes.",
      "The adapter is also a clean boundary against the outside: external APIs change and deprecate; an adapter per provider behind your interface makes switching or upgrading a contained edit.",
      "Difference from Facade: an adapter translates one interface into another specific one, while a facade hides a whole subsystem behind an easy entrance—a coming lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مكتبة دفع قديمة لا نملك تعديلها. (2) دالتها تستقبل المبلغ بالسنتات. (3) تطبع السنتات المدفوعة. (4) سطر فارغ. (5) كلاس المحوّل بواجهتنا نحن. (6) يستقبل كائن المكتبة القديمة. (7) يحفظه داخله للتركيب. (8) واجهتنا: pay بالمبلغ العشري. (9) يترجم لسانتيات ويفوّض للقديمة. (10) سطر فارغ. (11) ندفع بواجهتنا والمحوّل يترجم.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) A legacy payment library we cannot modify. (2) Its method takes amount in cents. (3) Prints the paid cents. (4) Blank line. (5) The adapter class with our interface. (6) Receives the legacy library object. (7) Stores it for composition. (8) Our interface: pay with decimal amount. (9) Translates to cents and delegates to legacy. (10) Blank line. (11) We pay via our interface; the adapter translates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class OldPayment:\n    def make_payment(self, cents):\n        print('Paid cents:', cents)\n\nclass PaymentAdapter:\n    def __init__(self, old):\n        self.old = old\n    def pay(self, amount):\n        self.old.make_payment(int(amount * 100))\n\nPaymentAdapter(OldPayment()).pay(12.5)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Paid cents: 1250",
        },
      },
      {
        title: {
          ar: "تحويل صيغ البيانات بين نظامين",
          en: "Converting data formats between systems",
        },
        paragraphs: {
          ar: [
            "نظام قديم يعيد قائمة قواميس بمفاتيح عربية مختصرة، وكودك يتوقع كائنات نظيفة. المحوّل يحوّل الشكل مرة واحدة عند الحدود فلا تتسرب الصيغة الغريبة لداخل نظامك.",
            "قاعدة الحدود: ترجم عند الدخول، وداخل نظامك صيغة واحدة نظيفة دائمًا.",
          ],
          en: [
            "A legacy system returns dicts with terse keys; your code expects clean objects. The adapter converts shape once at the boundary so the foreign format never leaks inside your system.",
            "Boundary rule: translate on entry; inside your system, one clean format always.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def legacy_users():\n    return [{'n': 'Sara', 'a': 30}, {'n': 'Omar', 'a': 25}]\n\ndef adapt_user(row):\n    return {'name': row['n'], 'age': row['a']}\n\nusers = [adapt_user(r) for r in legacy_users()]\nprint(users)",
          explanation: {
            ar: "صيغة غريبة تُترجم عند الحدود لصيغة نظيفة.",
            en: "A foreign format translated at the boundary into a clean one.",
          },
          expectedOutput:
            "[{'name': 'Sara', 'age': 30}, {'name': 'Omar', 'age': 25}]",
        },
        table: {
          title: {
            ar: "قرار: محوّل أم تعديل مباشر؟",
            en: "Decision: adapter or direct edit?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مكتبة خارجية لا تملكها",
                "Adapter",
                "ترجمة دون تعديلها",
              ],
              cellsEn: [
                "External library you do not own",
                "Adapter",
                "Translate without modifying it",
              ],
            },
            {
              cellsAr: ["كودك أنت بالكامل", "عدّل مباشرة", "لا طبقة بلا سبب"],
              cellsEn: [
                "Entirely your code",
                "Edit directly",
                "No layer without reason",
              ],
            },
            {
              cellsAr: ["مزودون يتبدلون", "محوّل لكل مزود", "تبديل محصور"],
              cellsEn: [
                "Providers swap",
                "Adapter per provider",
                "Contained switching",
              ],
            },
            {
              cellsAr: ["نظام فرعي معقد", "Facade", "إخفاء لا ترجمة"],
              cellsEn: [
                "Complex subsystem",
                "Facade",
                "Hiding, not translating",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "محوّل لكل مزود خلف واجهتك",
          en: "An adapter per provider behind your interface",
        },
        paragraphs: {
          ar: [
            "مزودا بريد بواجهتين مختلفتين خلف واجهة send واحدة عندك. تبديل المزود أو إضافة ثالث لا يلمس كود التطبيق، واختبارك يستخدم محوّلًا وهميًا صامتًا.",
            "هذا هو نمط «منافذ ومحوّلات» الذي ستقابله في معمارية البرمجيات: قلب نظيف ومحوّلات عند الحواف.",
          ],
          en: [
            "Two email providers with different interfaces behind your single send interface. Switching providers or adding a third never touches application code, and tests use a silent fake adapter.",
            "This is the ports-and-adapters idea you will meet in software architecture: a clean core, adapters at the edges.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class SmtpProvider:\n    def send_mail(self, to, body): print('SMTP to', to)\nclass ApiProvider:\n    def post_message(self, payload): print('API to', payload['to'])\n\nclass SmtpAdapter:\n    def __init__(self, p): self.p = p\n    def send(self, to, body): self.p.send_mail(to, body)\nclass ApiAdapter:\n    def __init__(self, p): self.p = p\n    def send(self, to, body): self.p.post_message({'to': to, 'body': body})\n\nfor mailer in [SmtpAdapter(SmtpProvider()), ApiAdapter(ApiProvider())]:\n    mailer.send('sara@example.com', 'Hello')",
          explanation: {
            ar: "مزودان مختلفان وواجهة send واحدة عندك.",
            en: "Two different providers, one send interface of yours.",
          },
          expectedOutput: "SMTP to sara@example.com\nAPI to sara@example.com",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المحوّل رقيق دائمًا",
            en: "Tip: keep adapters thin",
          },
          body: {
            ar: "المحوّل يترجم فقط؛ منطق عمل يتسلل إليه يصعب اختباره ويضيع عند تبديل المزود. المنطق في قلبك، والترجمة عند الحافة.",
            en: "An adapter only translates; business logic creeping in is hard to test and lost when switching providers. Logic in your core, translation at the edge.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق عمل في المحوّل",
          en: "Mistake: business logic in the adapter",
        },
        body: {
          ar: "خصومات وقواعد داخل المحوّل تضيع عند تبديل المزود وتُختبر بصعوبة.",
          en: "Discounts and rules inside the adapter vanish when switching providers and test poorly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسريب صيغة الخارج",
          en: "Mistake: leaking the foreign format",
        },
        body: {
          ar: "مفاتيح المزود الغريبة داخل قلبك تربطك به. ترجم عند الحدود دائمًا.",
          en: "The provider's foreign keys inside your core bind you to it. Always translate at the boundary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محوّل فوق محوّل",
          en: "Mistake: adapter over adapter",
        },
        body: {
          ar: "طبقات ترجمة متراكبة تخفي أين يحدث ماذا. محوّل واحد واضح لكل حد.",
          en: "Stacked translation layers hide what happens where. One clear adapter per boundary.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محوّل حرارة",
          en: "Exercise: temperature adapter",
        },
        prompt: {
          ar: "حساس قديم يعيد فهرنهايت؛ محوّل يقدم celsius() لكودك.",
          en: "A legacy sensor returns Fahrenheit; an adapter offers celsius() to your code.",
        },
        requirements: {
          ar: ["ترجمة وحدة قياس.", "كودك يعرف celsius فقط."],
          en: ["Unit translation.", "Your code knows only celsius."],
        },
        hint: {
          ar: "C = (F - 32) * 5 / 9",
          en: "C = (F - 32) * 5 / 9",
        },
        solution: {
          language: "python",
          code: "class FahrenheitSensor:\n    def read_f(self): return 212\n\nclass CelsiusAdapter:\n    def __init__(self, sensor): self.sensor = sensor\n    def celsius(self):\n        return (self.sensor.read_f() - 32) * 5 / 9\n\nprint(CelsiusAdapter(FahrenheitSensor()).celsius())",
          explanation: {
            ar: "212 فهرنهايت تُقرأ 100 مئوية بواجهتك.",
            en: "212 Fahrenheit reads as 100 Celsius via your interface.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محوّل تخزين",
          en: "Exercise: storage adapter",
        },
        prompt: {
          ar: "مخزن قديم بدالة put(key, value)؛ محوّل يقدم save(item) باسم العنصر.",
          en: "A legacy store with put(key, value); an adapter offering save(item) by item name.",
        },
        requirements: {
          ar: ["ترجمة نداء وبيانات.", "واجهة save نظيفة."],
          en: ["Call and data translation.", "A clean save interface."],
        },
        hint: {
          ar: "المفتاح اسم العنصر والقيمة العنصر نفسه.",
          en: "Key is the item name; value is the item.",
        },
        solution: {
          language: "python",
          code: "class OldStore:\n    def put(self, key, value): print('stored', key, value)\n\nclass StoreAdapter:\n    def __init__(self, store): self.store = store\n    def save(self, item):\n        self.store.put(item['name'], item)\n\nStoreAdapter(OldStore()).save({'name': 'book', 'price': 50})",
          explanation: {
            ar: "واجهتك save والمخزن القديم يعمل خلفها.",
            en: "Your save interface; the legacy store works behind it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحوّل يترجم واجهة لأخرى دون تعديل الطرفين.",
      "تركيب وتفويض بعد الترجمة.",
      "ترجم عند الحدود؛ الداخل صيغة نظيفة واحدة.",
      "محوّل لكل مزود يجعل التبديل محصورًا.",
      "المحوّل رقيق: ترجمة فقط لا منطق.",
    ],
    takeawaysEn: [
      "An adapter translates one interface to another, modifying neither side.",
      "Composition and delegation after translation.",
      "Translate at the boundary; inside, one clean format.",
      "An adapter per provider makes switching contained.",
      "Adapters stay thin: translation only, no logic.",
    ],
    glossary: [
      {
        term: "Adapter",
        termAr: "المحوّل",
        definition: {
          ar: "كلاس يترجم واجهة إلى واجهة أخرى.",
          en: "A class translating one interface into another.",
        },
      },
      {
        term: "Legacy Code",
        termAr: "كود قديم",
        definition: {
          ar: "كود قائم لا تملك تعديله بسهولة.",
          en: "Existing code you cannot easily modify.",
        },
      },
      {
        term: "Boundary",
        termAr: "حد النظام",
        definition: {
          ar: "نقطة دخول الخارج إلى نظامك.",
          en: "Where the outside enters your system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class SmtpProvider:\n    def send_mail(self, to, body): print('SMTP to', to)\nclass ApiProvider:\n    def post_message(self, payload): print('API to', payload['to'])\n\nclass SmtpAdapter:\n    def __init__(self, p): self.p = p\n    def send(self, to, body): self.p.send_mail(to, body)\nclass ApiAdapter:\n    def __init__(self, p): self.p = p\n    def send(self, to, body): self.p.post_message({'to': to, 'body': body})\n\nfor mailer in [SmtpAdapter(SmtpProvider()), ApiAdapter(ApiProvider())]:\n    mailer.send('sara@example.com', 'Hello')",
    quiz: [
      {
        questionAr: "مكتبة خارجية بواجهة لا تناسب كودك ولا تملك تعديلها. الحل؟",
        questionEn:
          "An external library interface does not fit your code and you cannot modify it. Fix?",
        optionsAr: [
          "نسخ المكتبة وتعديلها",
          "إعادة كتابة كودك كله",
          "تجاهل المكتبة",
          "محوّل يترجم بين الواجهتين",
        ],
        optionsEn: [
          "Copy and modify the library",
          "Rewrite all your code",
          "Ignore the library",
          "An adapter translating between interfaces",
        ],
        answer: 3,
        explanationAr: "المحوّل يقف بين الطرفين دون تعديل أي منهما.",
        explanationEn:
          "The adapter stands between both sides, modifying neither.",
      },
      {
        questionAr: "قواعد خصم تسللت إلى محوّل مزود دفع. الخطر؟",
        questionEn:
          "Discount rules crept into a payment provider adapter. Danger?",
        optionsAr: [
          "تضيع عند تبديل المزود وتُختبر بصعوبة",
          "لا خطر",
          "سرعة أعلى",
          "كود أقصر",
        ],
        optionsEn: [
          "Lost when switching providers; hard to test",
          "No danger",
          "Higher speed",
          "Shorter code",
        ],
        answer: 0,
        explanationAr: "المحوّل ترجمة فقط؛ المنطق في القلب.",
        explanationEn: "Adapters translate only; logic belongs in the core.",
      },
      {
        questionAr: "مزود بريد سيُستبدل بعد شهر. الاستعداد الصحيح؟",
        questionEn:
          "An email provider will be replaced in a month. Right preparation?",
        optionsAr: [
          "نداءات المزود في كل مكان",
          "محوّل خلف واجهتك من اليوم",
          "انتظار الشهر",
          "مزودان معًا بلا واجهة",
        ],
        optionsEn: [
          "Provider calls everywhere",
          "An adapter behind your interface from today",
          "Wait the month",
          "Two providers, no interface",
        ],
        answer: 1,
        explanationAr: "الحد النظيف يجعل الاستبدال تعديل محوّل واحد.",
        explanationEn: "A clean boundary makes replacement a one-adapter edit.",
      },
      {
        questionAr: "الفرق الجوهري بين Adapter وFacade؟",
        questionEn: "The core difference between Adapter and Facade?",
        optionsAr: [
          "لا فرق",
          "الألوان",
          "المحوّل يترجم واجهة؛ الواجهة المبسطة تخفي نظامًا",
          "الحجم فقط",
        ],
        optionsEn: [
          "No difference",
          "Colors",
          "Adapter translates an interface; Facade hides a subsystem",
          "Size only",
        ],
        answer: 2,
        explanationAr: "ترجمة مقابل إخفاء تعقيد.",
        explanationEn: "Translation versus hiding complexity.",
      },
    ],
  },
  {
    slug: "bridge-pattern",
    titleAr: "نمط الجسر (Bridge): فصل التجريد عن التنفيذ ليتطورا مستقلين",
    titleEn:
      "Bridge pattern: separating abstraction from implementation so both evolve independently",
    summaryAr:
      "أشكال × ألوان، رسائل × قنوات إرسال: الوراثة تنفجر تركيبيًا. الجسر يفصل بُعدين بتركيب بدل وراثة، فينمو كل بُعد وحده دون انفجار كلاسات.",
    summaryEn:
      "Shapes × colors, messages × sending channels: inheritance explodes combinatorially. Bridge separates two dimensions with composition instead of inheritance, so each dimension grows alone without class explosion.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/bridge",
    prerequisitesAr: [
      "الدرس السابق: نمط المحوّل (Adapter): توصيل واجهات لا تتكلم اللغة نفسها.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "كشف انفجار الوراثة التركيبي.",
      "فصل تجريد عن تنفيذ بتركيب.",
      "إضافة بُعد جديد دون ضرب الكلاسات.",
      "التمييز بين Bridge وAdapter.",
      "تطبيق الجسر على رسائل وقنوات.",
    ],
    objectivesEn: [
      "Spot combinatorial inheritance explosion.",
      "Separate abstraction from implementation by composition.",
      "Add a dimension value without multiplying classes.",
      "Distinguish Bridge from Adapter.",
      "Apply Bridge to messages and channels.",
    ],
    explanationAr: [
      "المشكلة: دائرة حمراء ودائرة زرقاء ومربع أحمر ومربع أزرق — بُعدان بالوراثة يعني كلاسات بعدد حاصل الضرب، وكل لون جديد يضرب الأشكال كلها.",
      "الجسر: التجريد (الشكل) يحتوي تنفيذًا (اللون/الرسم) ويفوّض له. شكل جديد كلاس واحد، لون جديد كلاس واحد، والمجموع جمع لا ضرب.",
      "الفرق عن Adapter: المحوّل يصلح واجهات قائمة لا تتوافق، والجسر يُصمم من البداية لفصل بُعدين سيتطوران مستقلين. نية مختلفة وبنية متشابهة.",
      "في الأنظمة الحقيقية: إشعارات (عاجل/عادي) × قنوات (بريد/رسائل)، تقارير × صيغ إخراج، أجهزة تحكم × أجهزة. كلها بُعدان مستقلان.",
    ],
    explanationEn: [
      "The problem: red circle, blue circle, red square, blue square—two dimensions via inheritance means classes equal to the product, and each new color multiplies all shapes.",
      "Bridge: the abstraction (shape) holds an implementation (color/rendering) and delegates to it. A new shape is one class, a new color is one class; the total is a sum, not a product.",
      "Difference from Adapter: an adapter fixes existing incompatible interfaces; a bridge is designed from the start to separate two independently evolving dimensions. Different intent, similar structure.",
      "In real systems: notifications (urgent/normal) × channels (email/SMS), reports × output formats, remotes × devices. All two independent dimensions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) تنفيذ لون أحمر. (2) يعيد اسم اللون. (3) تنفيذ لون أزرق. (4) يعيد اسم اللون. (5) سطر فارغ. (6) تجريد الشكل: دائرة. (7) يحتوي تنفيذ اللون تركيبًا. (8) يرسم مستخدمًا لونه المحقون. (9) سطر فارغ. (10) دائرة حمراء بلا كلاس خاص. (11) دائرة زرقاء بتبديل التنفيذ فقط.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Red color implementation. (2) Returns the color name. (3) Blue color implementation. (4) Returns the color name. (5) Blank line. (6) Shape abstraction: circle. (7) Holds the color implementation by composition. (8) Draws using its injected color. (9) Blank line. (10) A red circle with no dedicated class. (11) A blue circle by swapping implementation only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Red:\n    def fill(self): return 'red'\nclass Blue:\n    def fill(self): return 'blue'\n\nclass Circle:\n    def __init__(self, color): self.color = color\n    def draw(self): print('Circle in', self.color.fill())\n\nCircle(Red()).draw()\nCircle(Blue()).draw()",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Circle in red\nCircle in blue",
        },
      },
      {
        title: {
          ar: "رسائل × قنوات دون انفجار",
          en: "Messages × channels without explosion",
        },
        paragraphs: {
          ar: [
            "رسالة عاجلة وعادية عبر بريد ورسائل نصية: بالوراثة أربعة كلاسات، وبالجسر تجريد رسالة يحتوي قناة إرسال. قناة ثالثة كلاس واحد يخدم الرسالتين.",
            "لاحظ استقلال البُعدين: منطق الاستعجال في التجريد، وطريقة الإرسال في التنفيذ.",
          ],
          en: [
            "Urgent and normal messages via email and SMS: inheritance means four classes; Bridge means a message abstraction holding a sending channel. A third channel is one class serving both messages.",
            "Notice the dimensions' independence: urgency logic in the abstraction, sending mechanics in the implementation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class EmailChannel:\n    def send(self, text): print('Email:', text)\nclass SmsChannel:\n    def send(self, text): print('SMS:', text)\n\nclass UrgentMessage:\n    def __init__(self, channel): self.channel = channel\n    def deliver(self, text):\n        self.channel.send('URGENT: ' + text)\n\nUrgentMessage(EmailChannel()).deliver('Server down')\nUrgentMessage(SmsChannel()).deliver('Server down')",
          explanation: {
            ar: "رسالة عاجلة واحدة وقناتان تتبادلان بحرية.",
            en: "One urgent message; two channels swap freely.",
          },
          expectedOutput:
            "Email: URGENT: Server down\nSMS: URGENT: Server down",
        },
        table: {
          title: {
            ar: "قرار: جسر أم وراثة؟",
            en: "Decision: bridge or inheritance?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بُعدان يتطوران مستقلين",
                "Bridge",
                "جمع كلاسات لا ضربها",
              ],
              cellsEn: [
                "Two independently evolving dimensions",
                "Bridge",
                "Class sum, not product",
              ],
            },
            {
              cellsAr: ["بُعد واحد ثابت", "وراثة بسيطة", "لا انفجار يخيف"],
              cellsEn: [
                "One stable dimension",
                "Simple inheritance",
                "No explosion to fear",
              ],
            },
            {
              cellsAr: [
                "واجهات قائمة لا تتوافق",
                "Adapter",
                "إصلاح لا تصميم مسبق",
              ],
              cellsEn: [
                "Existing incompatible interfaces",
                "Adapter",
                "Repair, not upfront design",
              ],
            },
            {
              cellsAr: ["تركيبات قليلة لن تنمو", "كلاسات مباشرة", "بساطة تكفي"],
              cellsEn: [
                "Few combinations, no growth",
                "Direct classes",
                "Simplicity suffices",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقارير × صيغ إخراج",
          en: "Reports × output formats",
        },
        paragraphs: {
          ar: [
            "تقرير مبيعات يخرج نصًا أو HTML أو PDF: التجريد يحسب البيانات، والتنفيذ ينسّقها. صيغة جديدة لا تلمس الحساب، وتقرير جديد لا يلمس التنسيق.",
            "هذا فصل مسؤوليات ببُعدين: ماذا يُعرض مقابل كيف يُعرض.",
          ],
          en: [
            "A sales report outputs as text, HTML, or PDF: the abstraction computes data, the implementation formats it. A new format never touches computation; a new report never touches formatting.",
            "This is responsibility separation across two dimensions: what is shown versus how it is shown.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class TextFormat:\n    def render(self, title, total): print(title, '=', total)\nclass HtmlFormat:\n    def render(self, title, total): print(f'<h1>{title}: {total}</h1>')\n\nclass SalesReport:\n    def __init__(self, fmt): self.fmt = fmt\n    def show(self, sales):\n        self.fmt.render('Sales', sum(sales))\n\nSalesReport(TextFormat()).show([10, 20, 30])\nSalesReport(HtmlFormat()).show([10, 20, 30])",
          explanation: {
            ar: "حساب واحد وصيغتا إخراج تتبادلان.",
            en: "One computation; two output formats swap.",
          },
          expectedOutput: "Sales = 60\n<h1>Sales: 60</h1>",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ البُعدين قبل البناء",
            en: "Tip: name the two dimensions before building",
          },
          body: {
            ar: "إن لم تستطع تسمية البُعدين بجملتين مستقلتين فربما لا يوجد جسر. الجسر الحقيقي بُعداه واضحان: ماذا × كيف، نوع × قناة.",
            en: "If you cannot name the two dimensions in two independent sentences, there may be no bridge. A real bridge has clear dimensions: what × how, type × channel.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جسر لبُعد واحد",
          en: "Mistake: bridge for one dimension",
        },
        body: {
          ar: "فصل بلا بُعد ثانٍ طبقة زائدة. تأكد من استقلال البُعدين ونموهما.",
          en: "Separation without a second dimension is an extra layer. Verify both dimensions grow independently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسريب التنفيذ للتجريد",
          en: "Mistake: leaking implementation into abstraction",
        },
        body: {
          ar: "شروط على نوع اللون داخل الشكل تعيد الاقتران. فوّض دائمًا.",
          en: "Conditionals on color type inside the shape restore coupling. Always delegate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط مع المحوّل",
          en: "Mistake: confusing with Adapter",
        },
        body: {
          ar: "الجسر تصميم مسبق لبُعدين؛ المحوّل إصلاح واجهات قائمة. النية تفرق.",
          en: "Bridge is upfront design for two dimensions; Adapter repairs existing interfaces. Intent differs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مربع بألوان",
          en: "Exercise: square with colors",
        },
        prompt: {
          ar: "أضف Square يستخدم نفس تنفيذي اللون دون كلاسات تركيبية.",
          en: "Add Square using the same color implementations, no combination classes.",
        },
        requirements: {
          ar: ["تجريد جديد واحد.", "اللونان كما هما."],
          en: ["One new abstraction.", "Colors unchanged."],
        },
        hint: {
          ar: "انسخ شكل Circle وغيّر الاسم.",
          en: "Copy Circle's shape; change the name.",
        },
        solution: {
          language: "python",
          code: "class Red:\n    def fill(self): return 'red'\nclass Square:\n    def __init__(self, color): self.color = color\n    def draw(self): print('Square in', self.color.fill())\n\nSquare(Red()).draw()",
          explanation: {
            ar: "شكل جديد خدمته الألوان القائمة فورًا.",
            en: "A new shape served by existing colors immediately.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جهاز تحكم وأجهزة",
          en: "Exercise: remote and devices",
        },
        prompt: {
          ar: "تجريد Remote يحتوي جهازًا له power() وجرّبه بتلفاز ومروحة.",
          en: "A Remote abstraction holding a device with power(); try TV and fan.",
        },
        requirements: {
          ar: ["بُعدا تحكم وجهاز منفصلان.", "جهازان بواجهة واحدة."],
          en: [
            "Remote and device dimensions separated.",
            "Two devices, one interface.",
          ],
        },
        hint: {
          ar: "الريموت يفوّض power للجهاز.",
          en: "The remote delegates power to the device.",
        },
        solution: {
          language: "python",
          code: "class Tv:\n    def power(self): print('TV on')\nclass Fan:\n    def power(self): print('Fan on')\n\nclass Remote:\n    def __init__(self, device): self.device = device\n    def press(self): self.device.power()\n\nRemote(Tv()).press()\nRemote(Fan()).press()",
          explanation: {
            ar: "ريموت واحد وجهازان يتبادلان.",
            en: "One remote; two devices swap.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجسر يفصل بُعدين مستقلين بتركيب.",
      "كلاسات بجمع لا بضرب.",
      "التجريد يفوّض للتنفيذ دائمًا.",
      "الجسر تصميم مسبق؛ المحوّل إصلاح لاحق.",
      "سمِّ البُعدين قبل البناء.",
    ],
    takeawaysEn: [
      "Bridge separates two independent dimensions by composition.",
      "Classes by sum, not product.",
      "The abstraction always delegates to the implementation.",
      "Bridge is upfront design; Adapter is later repair.",
      "Name both dimensions before building.",
    ],
    glossary: [
      {
        term: "Bridge",
        termAr: "الجسر",
        definition: {
          ar: "فصل تجريد عن تنفيذ ليتطورا مستقلين.",
          en: "Separating abstraction from implementation to evolve independently.",
        },
      },
      {
        term: "Abstraction",
        termAr: "التجريد",
        definition: {
          ar: "بُعد المنطق العالي في الجسر.",
          en: "The high-level logic dimension in a bridge.",
        },
      },
      {
        term: "Implementation",
        termAr: "التنفيذ",
        definition: {
          ar: "بُعد الكيفية الذي يفوّض له التجريد.",
          en: "The how dimension the abstraction delegates to.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class TextFormat:\n    def render(self, title, total): print(title, '=', total)\nclass HtmlFormat:\n    def render(self, title, total): print(f'<h1>{title}: {total}</h1>')\n\nclass SalesReport:\n    def __init__(self, fmt): self.fmt = fmt\n    def show(self, sales):\n        self.fmt.render('Sales', sum(sales))\n\nSalesReport(TextFormat()).show([10, 20, 30])\nSalesReport(HtmlFormat()).show([10, 20, 30])",
    quiz: [
      {
        questionAr: "أشكال × ألوان بالوراثة تنفجر كلاسات. الحل؟",
        questionEn: "Shapes × colors via inheritance explodes classes. Fix?",
        optionsAr: [
          "جسر: شكل يحتوي لونًا ويفوّض له",
          "وراثة أعمق",
          "حذف الألوان",
          "نسخ الكلاسات",
        ],
        optionsEn: [
          "Bridge: shape holds a color and delegates",
          "Deeper inheritance",
          "Remove colors",
          "Copy classes",
        ],
        answer: 0,
        explanationAr: "الفصل بتركيب يجعل النمو جمعًا لا ضربًا.",
        explanationEn:
          "Separation by composition makes growth a sum, not a product.",
      },
      {
        questionAr: "الفرق بين Bridge وAdapter؟",
        questionEn: "Difference between Bridge and Adapter?",
        optionsAr: [
          "لا فرق إطلاقًا",
          "الجسر تصميم مسبق لبُعدين؛ المحوّل إصلاح واجهات",
          "الحجم",
          "اللغة",
        ],
        optionsEn: [
          "No difference at all",
          "Bridge: upfront two-dimension design; Adapter: interface repair",
          "Size",
          "Language",
        ],
        answer: 1,
        explanationAr: "النية والسياق يفرقان رغم تشابه البنية.",
        explanationEn: "Intent and context differ despite similar structure.",
      },
      {
        questionAr: "رسائل عاجلة/عادية × بريد/رسائل/دفع. عدد كلاسات الجسر؟",
        questionEn:
          "Urgent/normal messages × email/SMS/push. Bridge class count?",
        optionsAr: [
          "ستة تركيبية",
          "اثنا عشر",
          "تجريدان + ثلاثة تنفيذات = خمسة",
          "واحد",
        ],
        optionsEn: [
          "Six combinations",
          "Twelve",
          "Two abstractions + three implementations = five",
          "One",
        ],
        answer: 2,
        explanationAr: "الجمع بدل الضرب: 2+3 لا 2×3.",
        explanationEn: "Sum instead of product: 2+3, not 2×3.",
      },
      {
        questionAr: "شروط على نوع التنفيذ داخل التجريد. المشكلة؟",
        questionEn:
          "Conditionals on implementation type inside the abstraction. Problem?",
        optionsAr: [
          "لا مشكلة",
          "سرعة",
          "وضوح",
          "تسريب يعيد الاقتران الذي فصله الجسر",
        ],
        optionsEn: [
          "No problem",
          "Speed",
          "Clarity",
          "Leakage restoring the coupling Bridge separated",
        ],
        answer: 3,
        explanationAr: "التفويض الكامل شرط استقلال البُعدين.",
        explanationEn:
          "Full delegation is the condition for dimension independence.",
      },
    ],
  },
  {
    slug: "composite-pattern",
    titleAr: "نمط المركّب (Composite): معاملة المفرد والمجموعة بواجهة واحدة",
    titleEn:
      "Composite pattern: treating single items and groups through one interface",
    summaryAr:
      "ملفات ومجلدات، منتجات وحزم، موظفون وأقسام: بنى شجرية يعامل فيها العميل الورقة والغصن بالطريقة نفسها. تتعلم بناء شجرة تحسب حجمها وسعرها بتكرار أنيق.",
    summaryEn:
      "Files and folders, products and bundles, employees and departments: tree structures where clients treat leaf and branch identically. You build trees computing size and price with elegant recursion.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/composite",
    prerequisitesAr: [
      "الدرس السابق: نمط الجسر (Bridge): فصل التجريد عن التنفيذ ليتطورا مستقلين.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "بناء واجهة موحدة لورقة ومركّب.",
      "حساب شجري بالتكرار (Recursion).",
      "إضافة أبناء وحذفهم بأمان.",
      "تطبيق على ملفات وحزم منتجات.",
      "معرفة حدود العمق والتكرار.",
    ],
    objectivesEn: [
      "Build a unified interface for leaf and composite.",
      "Compute over trees with recursion.",
      "Add and remove children safely.",
      "Apply to files and product bundles.",
      "Know depth and recursion limits.",
    ],
    explanationAr: [
      "المشكلة: مجلد يحتوي ملفات ومجلدات، وحساب الحجم يحتاج فحص نوع كل عنصر. العميل يغرق في شروط isinstance عند كل مستوى.",
      "Composite: واجهة واحدة (size مثلًا) ينفذها الورق (ملف) والمركّب (مجلد يجمع أحجام أبنائه). العميل ينادي size على الجذر فقط والتكرار يفعل الباقي.",
      "المركّب يحتوي أبناء من نفس الواجهة، فيمكن أن يكون ابنًا لمركّب أكبر: شجرة بأي عمق. هذا تركيب متداخل هو قلب النمط.",
      "احذر دورتين: ابن يضيف أباه فيدور التكرار بلا نهاية، وعمق شجرة يفوق حد التكرار في Python. بنى حقيقية تحتاج حماية أو تجوالًا تكراريًا بحلقة.",
    ],
    explanationEn: [
      "The problem: a folder contains files and folders, and computing size needs type-checking every element. Clients drown in isinstance conditionals at every level.",
      "Composite: one interface (size, say) implemented by the leaf (file) and the composite (folder summing children). Clients call size on the root only; recursion does the rest.",
      "The composite holds children of the same interface, so it can itself be a child of a bigger composite: a tree of any depth. This nested composition is the pattern's heart.",
      "Beware two traps: a child adding its parent, looping recursion forever, and tree depth exceeding Python's recursion limit. Real structures need guards or iterative traversal.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) ورقة الشجرة: ملف. (2) يحفظ حجمه. (3) size تعيد حجمه مباشرة. (4) سطر فارغ. (5) مركّب الشجرة: مجلد. (6) يبدأ بقائمة أبناء فارغة. (7) add تضيف ابنًا أيًا كان نوعه. (8) size بنفس واجهة الملف. (9) يجمع أحجام الأبناء بتكرار ضمني. (10) سطر فارغ. (11) مجلد جذري. (12) نضيف ملفًا حجمه 10. (13) نضيف ملفًا حجمه 25. (14) حجم الجذر مجموع الأبناء: 35.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Tree leaf: a file. (2) Stores its size. (3) size returns its size directly. (4) Blank line. (5) Tree composite: a folder. (6) Starts with an empty children list. (7) add appends a child of any type. (8) size with the same interface as file. (9) Sums children sizes with implicit recursion. (10) Blank line. (11) A root folder. (12) Add a file of size 10. (13) Add a file of size 25. (14) Root size is the children sum: 35.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class File:\n    def __init__(self, size): self._size = size\n    def size(self): return self._size\n\nclass Folder:\n    def __init__(self): self.children = []\n    def add(self, item): self.children.append(item)\n    def size(self):\n        return sum(child.size() for child in self.children)\n\nroot = Folder()\nroot.add(File(10))\nroot.add(File(25))\nprint(root.size())",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "35",
        },
      },
      {
        title: {
          ar: "مجلدات متداخلة بأي عمق",
          en: "Nested folders at any depth",
        },
        paragraphs: {
          ar: [
            "مجلد داخل مجلد داخل مجلد: size على الجذر تتكفل بكل المستويات لأن كل مجلد يجمع أبناءه بنفس الواجهة. العميل لا يعرف العمق ولا يهتم.",
            "لاحظ غياب أي فحص نوع: الواجهة الموحدة ألغت الشروط كلها.",
          ],
          en: [
            "Folder inside folder inside folder: size on the root handles every level because each folder sums children through the same interface. Clients neither know nor care about depth.",
            "Notice the absence of any type check: the unified interface eliminated all conditionals.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class File:\n    def __init__(self, size): self._size = size\n    def size(self): return self._size\nclass Folder:\n    def __init__(self): self.children = []\n    def add(self, item): self.children.append(item)\n    def size(self): return sum(c.size() for c in self.children)\n\ninner = Folder()\ninner.add(File(40))\nroot = Folder()\nroot.add(File(10))\nroot.add(inner)\nprint(root.size())",
          explanation: {
            ar: "حجم شجرة متداخلة بنداء واحد على الجذر.",
            en: "Nested tree size from one call on the root.",
          },
          expectedOutput: "50",
        },
        table: {
          title: {
            ar: "قرار: مركّب أم قوائم مسطحة؟",
            en: "Decision: composite or flat lists?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["بنية شجرية طبيعية", "Composite", "واجهة موحدة وتكرار"],
              cellsEn: [
                "Natural tree structure",
                "Composite",
                "Unified interface and recursion",
              ],
            },
            {
              cellsAr: ["عناصر مسطحة دائمًا", "قائمة بسيطة", "لا شجرة لا نمط"],
              cellsEn: [
                "Always flat elements",
                "Simple list",
                "No tree, no pattern",
              ],
            },
            {
              cellsAr: [
                "عمليات على كل مستوى",
                "Composite",
                "عملية واحدة تتكرر",
              ],
              cellsEn: [
                "Operations at every level",
                "Composite",
                "One operation recursing",
              ],
            },
            {
              cellsAr: ["عمق هائل متوقع", "تجوال بحلقة", "تجنب حد التكرار"],
              cellsEn: [
                "Huge expected depth",
                "Iterative traversal",
                "Avoid recursion limit",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حزم منتجات بسعر موحد",
          en: "Product bundles with unified price",
        },
        paragraphs: {
          ar: [
            "منتج مفرد وحزمة منتجات بواجهة price واحدة: سلة التسوق تجمع أي خليط دون فحص أنواع، وحزمة داخل حزمة تعمل تلقائيًا.",
            "خصم على الحزمة يصبح تعديلًا في كلاس الحزمة وحده، والمنتجات لا تعلم.",
          ],
          en: [
            "A single product and a product bundle share one price interface: the cart sums any mix without type checks, and bundle-in-bundle works automatically.",
            "A bundle discount becomes an edit in the bundle class alone; products never know.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Product:\n    def __init__(self, price): self._price = price\n    def price(self): return self._price\nclass Bundle:\n    def __init__(self): self.items = []\n    def add(self, item): self.items.append(item)\n    def price(self): return sum(i.price() for i in self.items)\n\nbundle = Bundle()\nbundle.add(Product(100))\nbundle.add(Product(50))\ncart = Bundle()\ncart.add(bundle)\ncart.add(Product(25))\nprint(cart.price())",
          explanation: {
            ar: "سلة فيها حزمة ومنتج بسعر واحد محسوب شجريًا.",
            en: "A cart holding a bundle and a product, one tree-computed price.",
          },
          expectedOutput: "175",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: دورة في الشجرة",
            en: "Warning: a cycle in the tree",
          },
          body: {
            ar: "إضافة مجلد داخل نفسه أو داخل أحد أبنائه تجعل size تدور للأبد. امنع الإضافة الدائرية بفحص الهوية عند add في البنى الحقيقية.",
            en: "Adding a folder into itself or its descendant makes size loop forever. Prevent cyclic adds with identity checks in real structures.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص نوع عند العميل",
          en: "Mistake: type checks at the client",
        },
        body: {
          ar: "isinstance عند كل مستوى يلغي فائدة الواجهة الموحدة. فوّض للواجهة.",
          en: "isinstance at every level cancels the unified interface. Delegate to it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دورة أب وابن",
          en: "Mistake: parent-child cycle",
        },
        body: {
          ar: "شجرة فيها دورة تكرار لا نهائي. افحص عند الإضافة.",
          en: "A tree with a cycle recurses infinitely. Check on add.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة سمينة للورقة",
          en: "Mistake: fat interface for leaves",
        },
        body: {
          ar: "دوال add على الملف لا معنى لها وتخرق ISP. الإضافة للمركّب فقط.",
          en: "add methods on files are meaningless and break ISP. Adding belongs to composites only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيكل شركة",
          en: "Exercise: company structure",
        },
        prompt: {
          ar: "موظف براتب وقسم يجمع رواتب أعضائه وأقسامًا فرعية بواجهة salary واحدة.",
          en: "An employee with salary and a department summing members and sub-departments via one salary interface.",
        },
        requirements: {
          ar: ["ورقة ومركّب بواجهة واحدة.", "قسم داخل قسم يعمل."],
          en: [
            "Leaf and composite, one interface.",
            "Department in department works.",
          ],
        },
        hint: {
          ar: "نفس شكل File وFolder بأسماء جديدة.",
          en: "Same File/Folder shape, new names.",
        },
        solution: {
          language: "python",
          code: "class Employee:\n    def __init__(self, salary): self._salary = salary\n    def salary(self): return self._salary\nclass Department:\n    def __init__(self): self.members = []\n    def add(self, m): self.members.append(m)\n    def salary(self): return sum(m.salary() for m in self.members)\n\nteam = Department()\nteam.add(Employee(3000))\nteam.add(Employee(4000))\ncompany = Department()\ncompany.add(team)\ncompany.add(Employee(5000))\nprint(company.salary())",
          explanation: {
            ar: "رواتب شركة كاملة بنداء واحد على الجذر.",
            en: "Whole-company salaries from one root call.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ الملفات",
          en: "Exercise: count files",
        },
        prompt: {
          ar: "أضف count() للملف والمجلد تعد كل الملفات في الشجرة.",
          en: "Add count() to file and folder counting all files in the tree.",
        },
        requirements: {
          ar: ["الملف يعد 1.", "المجلد يجمع أبناءه."],
          en: ["File counts 1.", "Folder sums children."],
        },
        hint: {
          ar: "نفس نمط size لكن بقيمة 1 للورقة.",
          en: "Same pattern as size, leaf value 1.",
        },
        solution: {
          language: "python",
          code: "class File:\n    def count(self): return 1\nclass Folder:\n    def __init__(self): self.children = []\n    def add(self, item): self.children.append(item)\n    def count(self): return sum(c.count() for c in self.children)\n\ninner = Folder()\ninner.add(File())\ninner.add(File())\nroot = Folder()\nroot.add(File())\nroot.add(inner)\nprint(root.count())",
          explanation: {
            ar: "ثلاثة ملفات في شجرة متداخلة.",
            en: "Three files in a nested tree.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Composite يوحد واجهة الورقة والمركّب.",
      "العميل ينادي الجذر والتكرار يكمل.",
      "مركّب داخل مركّب: شجرة بأي عمق.",
      "لا فحص نوع عند العميل.",
      "احذر الدورات وحد التكرار.",
    ],
    takeawaysEn: [
      "Composite unifies leaf and composite interfaces.",
      "Clients call the root; recursion completes.",
      "Composite in composite: trees of any depth.",
      "No type checks at clients.",
      "Beware cycles and recursion limits.",
    ],
    glossary: [
      {
        term: "Composite",
        termAr: "المركّب",
        definition: {
          ar: "نمط شجري بواجهة موحدة للمفرد والمجموعة.",
          en: "Tree pattern with one interface for single and group.",
        },
      },
      {
        term: "Leaf",
        termAr: "ورقة",
        definition: {
          ar: "عنصر بلا أبناء في الشجرة.",
          en: "An element with no children in the tree.",
        },
      },
      {
        term: "Recursion",
        termAr: "تكرار ذاتي",
        definition: {
          ar: "دالة تنادي نفسها على أجزاء أصغر.",
          en: "A function calling itself on smaller parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Product:\n    def __init__(self, price): self._price = price\n    def price(self): return self._price\nclass Bundle:\n    def __init__(self): self.items = []\n    def add(self, item): self.items.append(item)\n    def price(self): return sum(i.price() for i in self.items)\n\nbundle = Bundle()\nbundle.add(Product(100))\nbundle.add(Product(50))\ncart = Bundle()\ncart.add(bundle)\ncart.add(Product(25))\nprint(cart.price())",
    quiz: [
      {
        questionAr:
          "حساب حجم مجلدات متداخلة بشروط isinstance في كل مكان. الحل؟",
        questionEn: "Nested folder size with isinstance everywhere. Fix?",
        optionsAr: [
          "شروط أكثر",
          "Composite بواجهة size موحدة",
          "تسطيح المجلدات",
          "حذف المجلدات",
        ],
        optionsEn: [
          "More conditionals",
          "Composite with a unified size interface",
          "Flatten folders",
          "Remove folders",
        ],
        answer: 1,
        explanationAr: "الواجهة الموحدة تلغي فحص النوع وتتكفل بالتكرار.",
        explanationEn:
          "The unified interface removes type checks and handles recursion.",
      },
      {
        questionAr: "حزمة داخل حزمة في سلة تسوق. لماذا تعمل تلقائيًا؟",
        questionEn:
          "A bundle inside a bundle in a cart. Why does it just work?",
        optionsAr: [
          "صدفة",
          "Python خاصية سلة",
          "الأبناء من نفس الواجهة فيتداخل المركّب",
          "السعر صفر",
        ],
        optionsEn: [
          "Coincidence",
          "A Python cart feature",
          "Children share the interface, so composites nest",
          "Price is zero",
        ],
        answer: 2,
        explanationAr: "المركّب ابن صالح لمركّب أكبر بنفس الواجهة.",
        explanationEn:
          "A composite is a valid child of a bigger composite via the same interface.",
      },
      {
        questionAr: "size تدور للأبد بعد إضافة مجلد داخل ابنه. السبب؟",
        questionEn:
          "size loops forever after adding a folder inside its child. Cause?",
        optionsAr: [
          "الحجم كبير",
          "Python بطيئة",
          "الذاكرة ممتلئة",
          "دورة في الشجرة تكسر التكرار",
        ],
        optionsEn: [
          "Size is large",
          "Python is slow",
          "Memory full",
          "A cycle in the tree breaks recursion",
        ],
        answer: 3,
        explanationAr: "الدورة تجعل التكرار بلا قاعدة توقف.",
        explanationEn: "A cycle leaves recursion without a base case.",
      },
      {
        questionAr: "دالة add على كلاس الملف. الخرق؟",
        questionEn: "An add method on the File class. Violation?",
        optionsAr: [
          "ISP: واجهة تجبر الورقة على ما لا معنى له",
          "SRP فقط",
          "لا خرق",
          "LSP فقط",
        ],
        optionsEn: [
          "ISP: interface forcing meaninglessness on leaves",
          "Only SRP",
          "No violation",
          "Only LSP",
        ],
        answer: 0,
        explanationAr: "الإضافة للمركّب وحده؛ الورقة واجهتها العمليات فقط.",
        explanationEn:
          "Adding belongs to composites; leaves expose operations only.",
      },
    ],
  },
  {
    slug: "decorator-pattern",
    titleAr: "نمط المزخرف (Decorator): إضافة سلوك بتغليف متداخل",
    titleEn: "Decorator pattern: adding behavior by nested wrapping",
    summaryAr:
      "قهوة بإضافات، إشعار مضغوط مشفر، طلب HTTP بسجل وقياس زمن: المزخرف يغلف كائنًا بنفس واجهته ويضيف سلوكًا قبل النداء أو بعده، وتتكدس الطبقات بأي ترتيب دون انفجار وراثة.",
    summaryEn:
      "Coffee with extras, compressed encrypted notifications, HTTP requests with logging and timing: a decorator wraps an object in its own interface adding behavior before or after the call, stacking layers in any order without inheritance explosion.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/decorator",
    prerequisitesAr: [
      "الدرس السابق: نمط المركّب (Composite): معاملة المفرد والمجموعة بواجهة واحدة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تغليف كائن بنفس واجهته مع سلوك إضافي.",
      "تكديس مزخرفات بأي ترتيب وعدد.",
      "التمييز عن مزخرفات Python اللغوية.",
      "إضافة تسجيل وقياس وضغط حول خدمة.",
      "معرفة أثر ترتيب الطبقات.",
    ],
    objectivesEn: [
      "Wrap an object in its own interface with added behavior.",
      "Stack decorators in any order and count.",
      "Distinguish from Python language decorators.",
      "Add logging, timing, and compression around a service.",
      "Know the effect of layer ordering.",
    ],
    explanationAr: [
      "المشكلة: إشعار أساسي يحتاج أحيانًا ضغطًا وأحيانًا تشفيرًا وأحيانًا كليهما بترتيبين. الوراثة تنتج كلاسًا لكل تركيبة؛ المزخرف يغلف الإشعار بطبقات كل منها بنفس الواجهة.",
      "المزخرف يحتوي الكائن المغلف ويناديه بعد إضافة سلوكه أو قبله. العميل لا يفرق بين الأساسي والمزخرف لأن الواجهة واحدة، فتتكدس الطبقات بحرية.",
      "مزخرفات Python اللغوية (@decorator) تطبيق خاص على الدوال من نفس الفكرة: تغليف دالة بسلوك إضافي. النمط أعم: تغليف أي كائن بواجهته.",
      "الترتيب مهم دلاليًا: ضغط ثم تشفير غير تشفير ثم ضغط (المشفر لا ينضغط). وثّق الترتيب المقصود واختبره، فالطبقات الصامتة مصدر مفاجآت.",
    ],
    explanationEn: [
      "The problem: a basic notification sometimes needs compression, sometimes encryption, sometimes both in two orders. Inheritance yields a class per combination; decorators wrap the notification in layers, each with the same interface.",
      "A decorator holds the wrapped object and calls it after or before adding its behavior. Clients cannot distinguish base from decorated because the interface is one, so layers stack freely.",
      "Python language decorators (@decorator) are a special case on functions of the same idea: wrapping a function with added behavior. The pattern is broader: wrapping any object in its interface.",
      "Order matters semantically: compress-then-encrypt differs from encrypt-then-compress (encrypted data does not compress). Document and test the intended order; silent layers breed surprises.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مشروب أساسي: قهوة. (2) سعرها الأساسي 20. (3) وصفها الأساسي. (4) سطر فارغ. (5) مزخرف الحليب بنفس الواجهة. (6) يغلف مشروبًا أيًا كان. (7) السعر: سعر المغلف زائد 5. (8) الوصف: وصف المغلف زائد حليب. (9) سطر فارغ. (10) قهوة مغلفة بالحليب. (11) العميل ينادي الواجهة نفسها.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Base drink: coffee. (2) Its base price is 20. (3) Its base description. (4) Blank line. (5) Milk decorator with the same interface. (6) Wraps any drink. (7) Price: wrapped price plus 5. (8) Description: wrapped description plus milk. (9) Blank line. (10) Coffee wrapped in milk. (11) Client calls the same interface.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Coffee:\n    def cost(self): return 20\n    def describe(self): return 'Coffee'\n\nclass Milk:\n    def __init__(self, drink): self.drink = drink\n    def cost(self): return self.drink.cost() + 5\n    def describe(self): return self.drink.describe() + ' + Milk'\n\norder = Milk(Coffee())\nprint(order.describe(), order.cost())",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Coffee + Milk 25",
        },
      },
      {
        title: {
          ar: "تكديس طبقات بأي عدد",
          en: "Stacking layers in any count",
        },
        paragraphs: {
          ar: [
            "حليب وسكر وكريمة فوق القهوة بثلاث طبقات، وكل طبقة تضيف سعرها ووصفها. تركيبة جديدة ترتيب تغليف جديد لا كلاس جديد.",
            "قارن بالوراثة: كل تركيبة إضافات كانت ستحتاج كلاسًا؛ هنا ثلاث طبقات صغيرة تولد ثماني تركيبات.",
          ],
          en: [
            "Milk, sugar, and cream over coffee in three layers, each adding price and description. A new combination is a new wrapping order, not a new class.",
            "Compare inheritance: each extras combination would need a class; here three small layers generate eight combinations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Coffee:\n    def cost(self): return 20\nclass Extra:\n    def __init__(self, drink, price):\n        self.drink, self.price = drink, price\n    def cost(self): return self.drink.cost() + self.price\n\norder = Extra(Extra(Extra(Coffee(), 5), 2), 7)\nprint(order.cost())",
          explanation: {
            ar: "ثلاث إضافات متكدسة فوق قهوة بسعر مجموع.",
            en: "Three extras stacked over coffee with summed price.",
          },
          expectedOutput: "34",
        },
        table: {
          title: {
            ar: "قرار: مزخرف أم وراثة أم خيارات؟",
            en: "Decision: decorator, inheritance, or options?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تركيبات سلوك كثيرة", "Decorator", "طبقات تتكدس بحرية"],
              cellsEn: [
                "Many behavior combinations",
                "Decorator",
                "Layers stack freely",
              ],
            },
            {
              cellsAr: ["سلوك ثابت واحد", "وراثة أو مباشر", "لا تركيبات"],
              cellsEn: [
                "One fixed behavior",
                "Inheritance or direct",
                "No combinations",
              ],
            },
            {
              cellsAr: ["خيار منطقي واحد", "وسيط بسيط", "طبقة كاملة مبالغة"],
              cellsEn: [
                "One boolean option",
                "Simple parameter",
                "A whole layer is overkill",
              ],
            },
            {
              cellsAr: [
                "سلوك حول نداءات كثيرة",
                "Decorator/وسيط",
                "طبقة واحدة للكل",
              ],
              cellsEn: [
                "Behavior around many calls",
                "Decorator/middleware",
                "One layer for all",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تسجيل وقياس حول خدمة",
          en: "Logging and timing around a service",
        },
        paragraphs: {
          ar: [
            "خدمة إرسال تُغلف بمزخرف تسجيل يطبع قبل وبعد دون لمس الخدمة. نفس المزخرف يغلف أي خدمة بنفس الواجهة في النظام كله.",
            "هذا أساس وسيطات (Middleware) الويب: طبقات حول المعالج تضيف مصادقة وسجلًا وقياسًا بترتيب معلن.",
          ],
          en: [
            "A sending service wrapped by a logging decorator printing before and after, without touching the service. The same decorator wraps any same-interface service system-wide.",
            "This is the basis of web middleware: layers around the handler adding auth, logging, and timing in a declared order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class EmailService:\n    def send(self, msg): print('Sending:', msg)\n\nclass LoggingDecorator:\n    def __init__(self, service): self.service = service\n    def send(self, msg):\n        print('[log] before')\n        self.service.send(msg)\n        print('[log] after')\n\nLoggingDecorator(EmailService()).send('Hello')",
          explanation: {
            ar: "تسجيل حول الإرسال دون تعديل خدمة البريد.",
            en: "Logging around sending without modifying the email service.",
          },
          expectedOutput: "[log] before\nSending: Hello\n[log] after",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الترتيب جزء من التصميم",
            en: "Tip: order is part of the design",
          },
          body: {
            ar: "اكتب ترتيب الطبقات المقصود في تعليق أو اسم دالة تركيب، واختبره. ضغط بعد تشفير مثال كلاسيكي لترتيب صامت خاطئ.",
            en: "Write the intended layer order in a comment or composition function name, and test it. Compressing after encrypting is the classic silent wrong order.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات بلا حدود",
          en: "Mistake: unbounded layers",
        },
        body: {
          ar: "عشر طبقات تغليف تصعب تتبع النداء. اجمع المتقارب ووثّق الترتيب.",
          en: "Ten wrapping layers make call tracing hard. Merge related ones and document order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر الواجهة",
          en: "Mistake: breaking the interface",
        },
        body: {
          ar: "مزخرف يضيف دوال يعتمد عليها العميل يكسر قابلية التبديل. الواجهة نفسها دائمًا.",
          en: "A decorator adding methods clients depend on breaks interchangeability. Same interface, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هوية الكائن",
          en: "Mistake: object identity",
        },
        body: {
          ar: "فحص isinstance على المغلف يفشل بعد التغليف. اعتمد على الواجهة لا النوع.",
          en: "isinstance checks on the wrapped object fail after wrapping. Depend on interface, not type.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إشعار مضغوط",
          en: "Exercise: compressed notification",
        },
        prompt: {
          ar: "مزخرف يضيف بادئة [zip] لرسالة إشعار أساسي بنفس واجهة send.",
          en: "A decorator adding a [zip] prefix to a base notification with the same send interface.",
        },
        requirements: {
          ar: ["تغليف بنفس الواجهة.", "الأساسي لا يتغير."],
          en: ["Wrapping with the same interface.", "Base unchanged."],
        },
        hint: {
          ar: "المزخرف يعدّل الرسالة ثم يفوّض.",
          en: "The decorator modifies the message, then delegates.",
        },
        solution: {
          language: "python",
          code: "class Notifier:\n    def send(self, msg): print(msg)\nclass Compressed:\n    def __init__(self, inner): self.inner = inner\n    def send(self, msg):\n        self.inner.send('[zip] ' + msg)\n\nCompressed(Notifier()).send('Report ready')",
          explanation: {
            ar: "ضغط رمزي يغلف الإشعار الأساسي.",
            en: "Symbolic compression wrapping the base notification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طبقتان معًا",
          en: "Exercise: two layers together",
        },
        prompt: {
          ar: "كدّس مزخرفي تشفير وتسجيل فوق إشعار ولاحظ الترتيب في المخرجات.",
          en: "Stack encryption and logging decorators over a notification; observe order in output.",
        },
        requirements: {
          ar: ["طبقتان بترتيب معلن.", "واجهة واحدة للعميل."],
          en: [
            "Two layers in declared order.",
            "One interface for the client.",
          ],
        },
        hint: {
          ar: "التسجيل خارجي والتشفير داخلي أو العكس ولاحظ الفرق.",
          en: "Logging outside, encryption inside—or reverse; notice the difference.",
        },
        solution: {
          language: "python",
          code: "class Notifier:\n    def send(self, msg): print('send:', msg)\nclass Encrypted:\n    def __init__(self, inner): self.inner = inner\n    def send(self, msg): self.inner.send('[enc] ' + msg)\nclass Logged:\n    def __init__(self, inner): self.inner = inner\n    def send(self, msg):\n        print('[log] sending')\n        self.inner.send(msg)\n\nLogged(Encrypted(Notifier())).send('Secret')",
          explanation: {
            ar: "تسجيل ثم تشفير ثم إرسال بترتيب واضح.",
            en: "Logging, then encryption, then sending, in clear order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المزخرف يغلف بنفس الواجهة ويضيف سلوكًا.",
      "طبقات تتكدس بأي ترتيب وعدد.",
      "تركيبات بلا انفجار وراثة.",
      "ترتيب الطبقات دلالي ويُوثّق.",
      "مزخرفات Python حالة خاصة على الدوال.",
    ],
    takeawaysEn: [
      "A decorator wraps in the same interface and adds behavior.",
      "Layers stack in any order and count.",
      "Combinations without inheritance explosion.",
      "Layer order is semantic and documented.",
      "Python decorators are a special case on functions.",
    ],
    glossary: [
      {
        term: "Decorator",
        termAr: "المزخرف",
        definition: {
          ar: "تغليف كائن بواجهته مع سلوك إضافي.",
          en: "Wrapping an object in its interface with added behavior.",
        },
      },
      {
        term: "Wrapper",
        termAr: "المغلِّف",
        definition: {
          ar: "كائن يحتوي آخر ويفوّض له.",
          en: "An object holding another and delegating to it.",
        },
      },
      {
        term: "Middleware",
        termAr: "وسيط",
        definition: {
          ar: "طبقات حول معالج تضيف سلوكًا عابرًا.",
          en: "Layers around a handler adding cross-cutting behavior.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class EmailService:\n    def send(self, msg): print('Sending:', msg)\n\nclass LoggingDecorator:\n    def __init__(self, service): self.service = service\n    def send(self, msg):\n        print('[log] before')\n        self.service.send(msg)\n        print('[log] after')\n\nLoggingDecorator(EmailService()).send('Hello')",
    quiz: [
      {
        questionAr: "إضافات قهوة بتركيبات كثيرة وكل تركيبة كلاس وراثة. الحل؟",
        questionEn:
          "Coffee extras in many combinations, each an inheritance class. Fix?",
        optionsAr: [
          "وراثة أعمق",
          "حذف الإضافات",
          "مزخرفات تتكدس بأي ترتيب",
          "سعر موحد",
        ],
        optionsEn: [
          "Deeper inheritance",
          "Remove extras",
          "Decorators stacking in any order",
          "One flat price",
        ],
        answer: 2,
        explanationAr: "طبقات صغيرة تولد كل التركيبات دون كلاسات تركيبية.",
        explanationEn:
          "Small layers generate all combinations without combination classes.",
      },
      {
        questionAr: "تشفير ثم ضغط لا يصغّر البيانات. الدرس؟",
        questionEn: "Encrypt-then-compress does not shrink data. Lesson?",
        optionsAr: [
          "الضغط عديم الفائدة",
          "التشفير خطأ",
          "طبقة واحدة تكفي دائمًا",
          "ترتيب الطبقات دلالي ويُصمم ويُختبر",
        ],
        optionsEn: [
          "Compression is useless",
          "Encryption is wrong",
          "One layer always suffices",
          "Layer order is semantic; design and test it",
        ],
        answer: 3,
        explanationAr: "اضغط أولًا ثم شفّر؛ الترتيب جزء من التصميم.",
        explanationEn:
          "Compress first, then encrypt; order is part of the design.",
      },
      {
        questionAr: "عميل يعتمد على دالة أضافها المزخرف فقط. المشكلة؟",
        questionEn:
          "A client depends on a method only the decorator added. Problem?",
        optionsAr: [
          "كسر الواجهة الموحدة وقابلية التبديل",
          "لا مشكلة",
          "سرعة",
          "وضوح",
        ],
        optionsEn: [
          "Breaking the unified interface and interchangeability",
          "No problem",
          "Speed",
          "Clarity",
        ],
        answer: 0,
        explanationAr: "المزخرف بنفس واجهة المغلف دائمًا.",
        explanationEn: "A decorator always has the wrapped object's interface.",
      },
      {
        questionAr: "تسجيل حول كل خدمات الإرسال دون لمسها. النمط؟",
        questionEn:
          "Logging around all sending services without touching them. Pattern?",
        optionsAr: [
          "Singleton",
          "Decorator يغلف كل خدمة",
          "Prototype",
          "Iterator",
        ],
        optionsEn: [
          "Singleton",
          "Decorator wrapping each service",
          "Prototype",
          "Iterator",
        ],
        answer: 1,
        explanationAr: "طبقة تسجيل واحدة حول أي خدمة بنفس الواجهة.",
        explanationEn: "One logging layer around any same-interface service.",
      },
    ],
  },
  {
    slug: "facade-pattern",
    titleAr: "نمط الواجهة المبسطة (Facade): مدخل واحد سهل لنظام فرعي معقد",
    titleEn: "Facade pattern: one easy entrance to a complex subsystem",
    summaryAr:
      "تشغيل فيديو يمر بفك ترميز ومزامنة وترجمة، وطلب شراء يمر بمخزون ودفع وشحن وإشعار: الواجهة المبسطة تخفي التعقيد خلف دالة واحدة مفهومة دون منع الوصول العميق عند الحاجة.",
    summaryEn:
      "Playing a video passes through decoding, sync, and subtitles; placing an order passes inventory, payment, shipping, and notification: a facade hides complexity behind one understandable method without blocking deep access when needed.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/facade",
    prerequisitesAr: [
      "الدرس السابق: نمط المزخرف (Decorator): إضافة سلوك بتغليف متداخل.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "بناء واجهة مبسطة فوق نظام فرعي.",
      "ترتيب خطوات معقدة خلف دالة واحدة.",
      "إبقاء الوصول العميق متاحًا عند الحاجة.",
      "التمييز بين Facade وAdapter.",
      "منع الواجهة من التحول لكلاس إلهي.",
    ],
    objectivesEn: [
      "Build a facade over a subsystem.",
      "Order complex steps behind one method.",
      "Keep deep access available when needed.",
      "Distinguish Facade from Adapter.",
      "Prevent the facade becoming a god class.",
    ],
    explanationAr: [
      "المشكلة: كل عميل يريد تشغيل فيديو يجب أن يعرف ترتيب فك الترميز والمزامنة والترجمة والصوت، ويكرر الترتيب وينسى خطوات. التعقيد يتسرب لكل مكان.",
      "Facade: كلاس واحد بدالة play تخفي الترتيب كله. العميل ينادي مرة، والنظام الفرعي يعمل خلف الستار. الواجهة لا تمنع الوصول المباشر للعميق عند الحاجة الخاصة.",
      "الفرق عن Adapter: الواجهة المبسطة تبسّط نظامًا فرعيًا كاملًا بواجهة جديدة سهلة، والمحوّل يترجم واجهة قائمة لأخرى محددة. تبسيط مقابل ترجمة.",
      "خطر الواجهة أن تتضخم بمنطق عمل فتصبح كلاسًا إلهيًا جديدًا. وظيفتها التنسيق والترتيب فقط؛ المنطق يبقى في مكونات النظام الفرعي.",
    ],
    explanationEn: [
      "The problem: every client wanting to play a video must know the order of decoding, sync, subtitles, and audio, repeating it and forgetting steps. Complexity leaks everywhere.",
      "Facade: one class with a play method hiding the whole sequence. Clients call once; the subsystem works behind the curtain. The facade does not block direct deep access for special needs.",
      "Difference from Adapter: a facade simplifies a whole subsystem with a new easy interface; an adapter translates an existing interface into another specific one. Simplification versus translation.",
      "The facade's danger is bloating with business logic into a new god class. Its job is coordination and ordering only; logic stays in subsystem components.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مكون فك الترميز. (2) يفك ترميز الملف. (3) مكون الترجمة. (4) يحمّل الترجمة. (5) مكون المشغل. (6) يبدأ التشغيل. (7) سطر فارغ. (8) الواجهة المبسطة للفيديو. (9) دالة واحدة للعميل: watch. (10) خطوة فك الترميز أولًا. (11) ثم تحميل الترجمة. (12) ثم بدء التشغيل. (13) سطر فارغ. (14) العميل ينادي مرة واحدة فقط.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Decoder component. (2) Decodes the file. (3) Subtitles component. (4) Loads subtitles. (5) Player component. (6) Starts playback. (7) Blank line. (8) The video facade. (9) One method for clients: watch. (10) Decode step first. (11) Then load subtitles. (12) Then start playback. (13) Blank line. (14) The client calls exactly once.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Decoder:\n    def decode(self, file): print('Decoding', file)\nclass Subtitles:\n    def load(self): print('Subtitles loaded')\nclass Player:\n    def play(self): print('Playing')\n\nclass VideoFacade:\n    def watch(self, file):\n        Decoder().decode(file)\n        Subtitles().load()\n        Player().play()\n\nVideoFacade().watch('lesson.mp4')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Decoding lesson.mp4\nSubtitles loaded\nPlaying",
        },
      },
      {
        title: {
          ar: "طلب شراء خلف دالة واحدة",
          en: "An order behind one method",
        },
        paragraphs: {
          ar: [
            "مخزون ودفع وشحن وإشعار بترتيب دقيق وفشل أي خطوة يوقف الباقي. الواجهة تنسق التسلسل وتعيد نتيجة مفهومة، والعميل لا يعرف المكونات.",
            "لاحظ أن منطق كل خطوة داخل مكونها؛ الواجهة ترتب وتنسق فقط.",
          ],
          en: [
            "Inventory, payment, shipping, and notification in precise order, any failure stopping the rest. The facade coordinates the sequence and returns an understandable result; clients know no components.",
            "Notice each step's logic lives in its component; the facade only orders and coordinates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Inventory:\n    def reserve(self, item): print('Reserved', item)\nclass Payment:\n    def charge(self, amount): print('Charged', amount)\nclass Shipping:\n    def ship(self, item): print('Shipped', item)\n\nclass OrderFacade:\n    def place_order(self, item, amount):\n        Inventory().reserve(item)\n        Payment().charge(amount)\n        Shipping().ship(item)\n        print('Order complete')\n\nOrderFacade().place_order('book', 120)",
          explanation: {
            ar: "طلب كامل بأربع خطوات منسقة خلف دالة واحدة.",
            en: "A complete order with coordinated steps behind one method.",
          },
          expectedOutput:
            "Reserved book\nCharged 120\nShipped book\nOrder complete",
        },
        table: {
          title: {
            ar: "قرار: واجهة مبسطة أم وصول مباشر؟",
            en: "Decision: facade or direct access?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تسلسل معقد يتكرر", "Facade", "ترتيب واحد صحيح للكل"],
              cellsEn: [
                "Complex repeated sequence",
                "Facade",
                "One correct order for all",
              ],
            },
            {
              cellsAr: [
                "حالة شائعة بسيطة",
                "Facade رقيقة",
                "مدخل سهل للأغلبية",
              ],
              cellsEn: [
                "Simple common case",
                "Thin facade",
                "Easy entrance for the majority",
              ],
            },
            {
              cellsAr: ["ضبط دقيق خاص", "وصول مباشر", "الواجهة لا تمنع العمق"],
              cellsEn: [
                "Special fine tuning",
                "Direct access",
                "Facade does not block depth",
              ],
            },
            {
              cellsAr: ["ترجمة واجهة لواجهة", "Adapter", "ترجمة لا تبسيط"],
              cellsEn: [
                "Interface-to-interface translation",
                "Adapter",
                "Translation, not simplification",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "واجهة فوق مكتبة معقدة",
          en: "A facade over a complex library",
        },
        paragraphs: {
          ar: [
            "مكتبة تقارير بتهيئة طويلة وخطوات متشابكة تُغلف بواجهة تولّد تقريرًا بوسيطين. أغلب العملاء يستخدمون الواجهة، ومن يحتاج ضبطًا دقيقًا ينزل للمكتبة مباشرة.",
            "الواجهة الجيدة تغطي الحالة الشائعة ببساطة ولا تدّعي تغطية كل شيء.",
          ],
          en: [
            "A reporting library with long setup and entangled steps is wrapped by a facade generating a report from two arguments. Most clients use the facade; whoever needs fine tuning drops to the library directly.",
            "A good facade covers the common case simply and does not claim to cover everything.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class ReportEngine:\n    def configure(self, theme): print('Theme', theme)\n    def add_data(self, rows): print('Rows', len(rows))\n    def render(self): print('Report rendered')\n\nclass ReportFacade:\n    def generate(self, rows):\n        engine = ReportEngine()\n        engine.configure('light')\n        engine.add_data(rows)\n        engine.render()\n\nReportFacade().generate([1, 2, 3])",
          explanation: {
            ar: "تقرير كامل بوسيط واحد خلف واجهة مبسطة.",
            en: "A complete report from one argument behind a facade.",
          },
          expectedOutput: "Theme light\nRows 3\nReport rendered",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الواجهة تنسق لا تحكم",
            en: "Tip: a facade coordinates, it does not rule",
          },
          body: {
            ar: "إن بدأت قواعد العمل تتجمع في الواجهة فانقلها لمكوناتها. الواجهة المتضخمة كلاس إلهي بواجهة جميلة.",
            en: "If business rules start gathering in the facade, move them to components. A bloated facade is a god class with a pretty interface.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق عمل في الواجهة",
          en: "Mistake: business logic in the facade",
        },
        body: {
          ar: "خصومات وقواعد أهلية داخل الواجهة تصعب اختبارها وتعيد التضخم.",
          en: "Discounts and eligibility rules inside the facade test poorly and restore bloat.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منع الوصول العميق",
          en: "Mistake: blocking deep access",
        },
        body: {
          ar: "واجهة تدّعي تغطية كل شيء تخنق الحالات الخاصة. اترك بابًا للعمق.",
          en: "A facade claiming to cover everything chokes special cases. Leave a door to depth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة فوق واجهة",
          en: "Mistake: facade over facade",
        },
        body: {
          ar: "طبقات تبسيط متراكبة تخفي أين يحدث ماذا. واجهة واحدة لكل نظام فرعي.",
          en: "Stacked simplification layers hide what happens where. One facade per subsystem.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: واجهة نسخ احتياطي",
          en: "Exercise: backup facade",
        },
        prompt: {
          ar: "واجهة backup() تنسق ضغطًا وتشفيرًا ورفعًا بترتيب صحيح.",
          en: "A backup() facade coordinating compression, encryption, and upload in correct order.",
        },
        requirements: {
          ar: ["ثلاثة مكونات.", "دالة واحدة للعميل."],
          en: ["Three components.", "One method for clients."],
        },
        hint: {
          ar: "نفس شكل VideoFacade.",
          en: "Same shape as VideoFacade.",
        },
        solution: {
          language: "python",
          code: "class Compressor:\n    def compress(self): print('Compressed')\nclass Encryptor:\n    def encrypt(self): print('Encrypted')\nclass Uploader:\n    def upload(self): print('Uploaded')\n\nclass BackupFacade:\n    def backup(self):\n        Compressor().compress()\n        Encryptor().encrypt()\n        Uploader().upload()\n\nBackupFacade().backup()",
          explanation: {
            ar: "نسخ احتياطي كامل بنداء واحد.",
            en: "A complete backup from one call.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: واجهة تسجيل مستخدم",
          en: "Exercise: user registration facade",
        },
        prompt: {
          ar: "واجهة register(name) تنشئ حسابًا وترسل ترحيبًا وتنشئ مساحة عمل.",
          en: "A register(name) facade creating an account, sending welcome, and creating a workspace.",
        },
        requirements: {
          ar: ["ترتيب خطوات صحيح.", "العميل يعرف دالة واحدة."],
          en: ["Correct step order.", "Client knows one method."],
        },
        hint: {
          ar: "مرر الاسم لكل خطوة تحتاجه.",
          en: "Pass the name to each step needing it.",
        },
        solution: {
          language: "python",
          code: "class Accounts:\n    def create(self, name): print('Account', name)\nclass Mailer:\n    def welcome(self, name): print('Welcome', name)\nclass Workspaces:\n    def create(self, name): print('Workspace', name)\n\nclass RegistrationFacade:\n    def register(self, name):\n        Accounts().create(name)\n        Workspaces().create(name)\n        Mailer().welcome(name)\n\nRegistrationFacade().register('Sara')",
          explanation: {
            ar: "تسجيل كامل بثلاث خطوات منسقة.",
            en: "Complete registration with three coordinated steps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الواجهة المبسطة مدخل واحد لنظام فرعي معقد.",
      "تنسق الترتيب؛ المنطق في المكونات.",
      "الحالة الشائعة سهلة والعمق متاح.",
      "تبسيط مقابل ترجمة المحوّل.",
      "واجهة متضخمة كلاس إلهي جديد.",
    ],
    takeawaysEn: [
      "A facade is one entrance to a complex subsystem.",
      "It coordinates order; logic lives in components.",
      "Common case easy, depth available.",
      "Simplification versus adapter translation.",
      "A bloated facade is a new god class.",
    ],
    glossary: [
      {
        term: "Facade",
        termAr: "الواجهة المبسطة",
        definition: {
          ar: "مدخل سهل واحد لنظام فرعي معقد.",
          en: "One easy entrance to a complex subsystem.",
        },
      },
      {
        term: "Subsystem",
        termAr: "نظام فرعي",
        definition: {
          ar: "مجموعة مكونات متعاونة خلف الواجهة.",
          en: "A set of cooperating components behind the facade.",
        },
      },
      {
        term: "Coordination",
        termAr: "تنسيق",
        definition: {
          ar: "ترتيب خطوات دون امتلاك منطقها.",
          en: "Ordering steps without owning their logic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class ReportEngine:\n    def configure(self, theme): print('Theme', theme)\n    def add_data(self, rows): print('Rows', len(rows))\n    def render(self): print('Report rendered')\n\nclass ReportFacade:\n    def generate(self, rows):\n        engine = ReportEngine()\n        engine.configure('light')\n        engine.add_data(rows)\n        engine.render()\n\nReportFacade().generate([1, 2, 3])",
    quiz: [
      {
        questionAr: "كل عميل يكرر ترتيب خطوات تشغيل فيديو وينسى بعضها. الحل؟",
        questionEn:
          "Every client repeats video-playback step order and forgets some. Fix?",
        optionsAr: [
          "توثيق أطول",
          "نسخ الترتيب بدقة",
          "حذف الترجمة",
          "واجهة مبسطة بدالة watch واحدة",
        ],
        optionsEn: [
          "Longer documentation",
          "Copy the order carefully",
          "Remove subtitles",
          "A facade with one watch method",
        ],
        answer: 3,
        explanationAr: "الترتيب الصحيح مرة واحدة خلف الواجهة للجميع.",
        explanationEn:
          "The correct order once, behind the facade, for everyone.",
      },
      {
        questionAr: "قواعد خصم وأهلية تجمعت في واجهة الطلبات. الخطر؟",
        questionEn:
          "Discount and eligibility rules gathered in the order facade. Danger?",
        optionsAr: ["كلاس إلهي جديد صعب الاختبار", "لا خطر", "سرعة", "بساطة"],
        optionsEn: [
          "A new god class, hard to test",
          "No danger",
          "Speed",
          "Simplicity",
        ],
        answer: 0,
        explanationAr: "الواجهة تنسق؛ المنطق في المكونات.",
        explanationEn: "Facades coordinate; logic lives in components.",
      },
      {
        questionAr:
          "عميل يحتاج ضبطًا دقيقًا نادرًا في مكتبة التقارير. التصميم الصحيح؟",
        questionEn:
          "A client needs rare fine tuning in the report library. Right design?",
        optionsAr: [
          "منع الوصول المباشر",
          "واجهة للشائع ووصول مباشر للخاص",
          "واجهة تغطي كل شيء",
          "نسخ المكتبة",
        ],
        optionsEn: [
          "Block direct access",
          "Facade for common, direct access for special",
          "Facade covering everything",
          "Copy the library",
        ],
        answer: 1,
        explanationAr: "الواجهة الجيدة لا تخنق الحالات الخاصة.",
        explanationEn: "A good facade does not choke special cases.",
      },
      {
        questionAr: "الفرق بين Facade وAdapter؟",
        questionEn: "Difference between Facade and Adapter?",
        optionsAr: [
          "لا فرق",
          "الحجم فقط",
          "تبسيط نظام فرعي مقابل ترجمة واجهة",
          "الاسم فقط",
        ],
        optionsEn: [
          "No difference",
          "Size only",
          "Simplifying a subsystem versus translating an interface",
          "Name only",
        ],
        answer: 2,
        explanationAr: "نية مختلفة: مدخل سهل مقابل توافق واجهات.",
        explanationEn:
          "Different intent: easy entrance versus interface compatibility.",
      },
    ],
  },
  {
    slug: "flyweight-pattern",
    titleAr:
      "نمط الوزن الخفيف (Flyweight): مشاركة الحالة المشتركة لتوفير الذاكرة",
    titleEn: "Flyweight pattern: sharing common state to save memory",
    summaryAr:
      "آلاف الأشجار في لعبة أو حروف في مستند: كل كائن يكرر بيانات ثقيلة متطابقة. الوزن الخفيف يفصل الحالة الداخلية المشتركة عن الخارجية الفريدة ويشارك الأولى بين الجميع.",
    summaryEn:
      "Thousands of trees in a game or characters in a document: every object repeats identical heavy data. Flyweight separates shared intrinsic state from unique extrinsic state and shares the former among all.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/flyweight",
    prerequisitesAr: [
      "الدرس السابق: نمط الواجهة المبسطة (Facade): مدخل واحد سهل لنظام فرعي معقد.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "فصل حالة داخلية مشتركة عن خارجية فريدة.",
      "مصنع يشارك الكائنات الخفيفة ويعيدها.",
      "قياس توفير الذاكرة بعدد الكائنات.",
      "تطبيق على أشجار وحروف وأيقونات.",
      "معرفة متى لا يستحق التعقيد.",
    ],
    objectivesEn: [
      "Separate shared intrinsic from unique extrinsic state.",
      "A factory sharing and reusing flyweights.",
      "Measure memory saving by object count.",
      "Apply to trees, characters, and icons.",
      "Know when complexity is not worth it.",
    ],
    explanationAr: [
      "المشكلة: عشرة آلاف شجرة كل منها تحمل نسيجًا وصوتًا وبيانات نوع ثقيلة متطابقة، بينما الفريد موقعها وصحتها فقط. الذاكرة تنفجر بتكرار المشترك.",
      "Flyweight: الحالة الداخلية (Intrinsic) المشتركة الثابتة تعيش في كائن خفيف واحد لكل نوع، والحالة الخارجية (Extrinsic) الفريدة تمرر عند الاستخدام أو تخزن خفيفة منفصلة.",
      "مصنع الأوزان الخفيفة يخزن المشترك بمفتاح ويعيد نفس الكائن لكل طلب متطابق، فعدد الكائنات الثقيلة بعدد الأنواع لا بعدد العناصر.",
      "الثمن تعقيد فصل الحالة وخطر تعديل المشترك فيؤثر في الجميع؛ الداخلية يجب أن تكون ثابتة لا تتغير. لا تستخدمه إلا بقياس ذاكرة حقيقي.",
    ],
    explanationEn: [
      "The problem: ten thousand trees each carrying identical heavy texture, sound, and type data, while only position and health are unique. Memory explodes by repeating the shared.",
      "Flyweight: shared constant intrinsic state lives in one lightweight object per type; unique extrinsic state is passed at use time or stored separately and light.",
      "A flyweight factory caches shared objects by key and returns the same object for identical requests, so heavy object count equals type count, not element count.",
      "The cost is state-separation complexity and the danger of modifying shared state affecting everyone; intrinsic state must be immutable. Use only with real memory measurement.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نوع شجرة: الحالة المشتركة الثقيلة. (2) يحفظ الاسم والنسيج مرة واحدة. (3) يحفظهما داخل الكائن المشترك. (4) رسم بموقع خارجي فريد. (5) يطبع النوع والموقع الممرر. (6) سطر فارغ. (7) نوع صنوبر واحد مشترك. (8) شجرة أولى بموقعها الخاص. (9) شجرة ثانية بنفس النوع المشترك. (10) شجرة ثالثة بلا نسخ النسيج.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Tree type: the heavy shared state. (2) Stores name and texture once. (3) Stores them inside the shared object. (4) Draw with unique extrinsic position. (5) Prints type and passed position. (6) Blank line. (7) One shared pine type. (8) First tree at its own position. (9) Second tree, same shared type. (10) Third tree without copying texture.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class TreeType:\n    def __init__(self, name, texture):\n        self.name, self.texture = name, texture\n    def draw(self, x, y):\n        print(self.name, 'at', x, y)\n\npine = TreeType('Pine', 'pine.png')\npine.draw(10, 20)\npine.draw(30, 40)\npine.draw(50, 60)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Pine at 10 20\nPine at 30 40\nPine at 50 60",
        },
      },
      {
        title: {
          ar: "مصنع يشارك الأنواع ويعيدها",
          en: "A factory sharing and reusing types",
        },
        paragraphs: {
          ar: [
            "مصنع يخزن نوع الشجرة بمفتاح الاسم ويعيد نفس الكائن لكل طلب، فيثبت أن ألف شجرة صنوبر تشارك نوعًا واحدًا. عدّ الكائنات الثقيلة يصبح بعدد الأنواع.",
            "الهوية is تثبت المشاركة: طلبان لنفس النوع يعيدان الكائن نفسه حرفيًا.",
          ],
          en: [
            "A factory caches tree types by name key and returns the same object per request, proving a thousand pines share one type. Heavy object count becomes type count.",
            "Identity is proves sharing: two requests for the same type return literally the same object.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class TreeType:\n    def __init__(self, name): self.name = name\n\nclass TreeFactory:\n    def __init__(self): self.cache = {}\n    def get(self, name):\n        if name not in self.cache:\n            self.cache[name] = TreeType(name)\n        return self.cache[name]\n\nfactory = TreeFactory()\na = factory.get('pine')\nb = factory.get('pine')\nc = factory.get('oak')\nprint(a is b, a is c, len(factory.cache))",
          explanation: {
            ar: "نوعان ثقيلان فقط مهما كثرت الأشجار.",
            en: "Only two heavy types however many trees.",
          },
          expectedOutput: "True False 2",
        },
        table: {
          title: {
            ar: "قرار: وزن خفيف أم كائنات كاملة؟",
            en: "Decision: flyweight or full objects?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "آلاف العناصر بمشترك ثقيل",
                "Flyweight",
                "ذاكرة بعدد الأنواع",
              ],
              cellsEn: [
                "Thousands of elements, heavy shared state",
                "Flyweight",
                "Memory by type count",
              ],
            },
            {
              cellsAr: ["عناصر قليلة", "كائنات كاملة", "بساطة بلا فصل حالة"],
              cellsEn: [
                "Few elements",
                "Full objects",
                "Simplicity, no state split",
              ],
            },
            {
              cellsAr: [
                "مشترك يتغير كثيرًا",
                "تجنب المشاركة",
                "تعديل يؤثر في الجميع",
              ],
              cellsEn: [
                "Shared state changes often",
                "Avoid sharing",
                "Edits affect everyone",
              ],
            },
            {
              cellsAr: ["ذاكرة غير مقاسة", "قس أولًا", "لا تعقيد بلا دليل"],
              cellsEn: [
                "Memory unmeasured",
                "Measure first",
                "No complexity without evidence",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حروف مستند: خط مشترك ومواقع فريدة",
          en: "Document characters: shared font, unique positions",
        },
        paragraphs: {
          ar: [
            "مستند بعشرة آلاف حرف: الخط والحجم واللون حالة داخلية مشتركة، والحرف نفسه وموقعه خارجيان. كائنات الخط بعدد الأنماط لا بعدد الحروف.",
            "هذا ما تفعله محررات النصوص فعليًا لتفتح مستندات ضخمة بذاكرة معقولة.",
          ],
          en: [
            "A document with ten thousand characters: font, size, and color are shared intrinsic state; the character and its position are extrinsic. Font objects count by styles, not characters.",
            "This is what text editors actually do to open huge documents with reasonable memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class FontStyle:\n    def __init__(self, font, size):\n        self.font, self.size = font, size\n    def render(self, char, pos):\n        print(char, self.font, self.size, 'at', pos)\n\nstyles = {}\ndef style(font, size):\n    key = (font, size)\n    if key not in styles:\n        styles[key] = FontStyle(font, size)\n    return styles[key]\n\nstyle('Arial', 12).render('A', 0)\nstyle('Arial', 12).render('B', 1)\nprint('styles:', len(styles))",
          explanation: {
            ar: "حرفان ونمط خط واحد مشترك بينهما.",
            en: "Two characters, one shared font style.",
          },
          expectedOutput: "A Arial 12 at 0\nB Arial 12 at 1\nstyles: 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: الداخلية ثابتة لا تتغير",
            en: "Warning: intrinsic state is immutable",
          },
          body: {
            ar: "أي تعديل على كائن مشترك يظهر في كل عنصر يستخدمه فورًا. اجعل الداخلية للقراءة فقط، والمتغير خارجيًا دائمًا.",
            en: "Any edit to a shared object appears instantly in every element using it. Keep intrinsic state read-only; the variable part is always extrinsic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل المشترك",
          en: "Mistake: modifying shared state",
        },
        body: {
          ar: "تغيير نسيج نوع شجرة يغير كل أشجارها. الداخلية ثابتة حتمًا.",
          en: "Changing a tree type's texture changes all its trees. Intrinsic state must be constant.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فصل حالة خاطئ",
          en: "Mistake: wrong state split",
        },
        body: {
          ar: "وضع الفريد في المشترك أو المشترك في الفريد يلغي التوفير أو يكسر الصحة.",
          en: "Putting unique in shared or shared in unique cancels saving or breaks correctness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس",
          en: "Mistake: optimizing without measuring",
        },
        body: {
          ar: "تعقيد فصل الحالة بلا مشكلة ذاكرة مقاسة هدر. قس ثم قرر.",
          en: "State-separation complexity without a measured memory problem is waste. Measure, then decide.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أيقونات مشتركة",
          en: "Exercise: shared icons",
        },
        prompt: {
          ar: "مصنع أيقونات يشارك أيقونة المجلد والملف ويعيد نفس الكائن لكل طلب.",
          en: "An icon factory sharing folder and file icons, returning the same object per request.",
        },
        requirements: {
          ar: ["ذاكرة تخزين بمفتاح.", "إثبات هوية بـis."],
          en: ["Keyed cache.", "Identity proof with is."],
        },
        hint: {
          ar: "نفس شكل TreeFactory.",
          en: "Same shape as TreeFactory.",
        },
        solution: {
          language: "python",
          code: "class Icon:\n    def __init__(self, name): self.name = name\n\ncache = {}\ndef icon(name):\n    if name not in cache:\n        cache[name] = Icon(name)\n    return cache[name]\n\nprint(icon('folder') is icon('folder'))\nprint(len(cache))",
          explanation: {
            ar: "طلبان وأيقونة واحدة مشتركة.",
            en: "Two requests, one shared icon.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جسيمات لعبة",
          en: "Exercise: game particles",
        },
        prompt: {
          ar: "نوع جسيم مشترك بلون وصورة، وجسيمات بمواقع خارجية ترسم به.",
          en: "A shared particle type with color and sprite; particles with extrinsic positions draw with it.",
        },
        requirements: {
          ar: ["مشترك ثابت واحد.", "مواقع تمرر عند الرسم."],
          en: ["One constant shared type.", "Positions passed at draw."],
        },
        hint: {
          ar: "نفس شكل TreeType.",
          en: "Same shape as TreeType.",
        },
        solution: {
          language: "python",
          code: "class ParticleType:\n    def __init__(self, color): self.color = color\n    def draw(self, x, y):\n        print(self.color, 'particle at', x, y)\n\nspark = ParticleType('gold')\nfor pos in [(1, 2), (3, 4), (5, 6)]:\n    spark.draw(*pos)",
          explanation: {
            ar: "ثلاثة جسيمات بنوع مشترك واحد.",
            en: "Three particles, one shared type.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Flyweight يشارك الداخلية الثابتة بين الجميع.",
      "الخارجية الفريدة تمرر عند الاستخدام.",
      "مصنع بمفتاح يعيد نفس الكائن المشترك.",
      "الكائنات الثقيلة بعدد الأنواع لا العناصر.",
      "قس الذاكرة قبل التعقيد.",
    ],
    takeawaysEn: [
      "Flyweight shares constant intrinsic state among all.",
      "Unique extrinsic state passes at use time.",
      "A keyed factory returns the same shared object.",
      "Heavy objects count by types, not elements.",
      "Measure memory before complexity.",
    ],
    glossary: [
      {
        term: "Flyweight",
        termAr: "الوزن الخفيف",
        definition: {
          ar: "مشاركة حالة مشتركة بين كائنات كثيرة.",
          en: "Sharing common state among many objects.",
        },
      },
      {
        term: "Intrinsic State",
        termAr: "حالة داخلية",
        definition: {
          ar: "مشتركة ثابتة تعيش في الكائن الخفيف.",
          en: "Shared constant state in the flyweight.",
        },
      },
      {
        term: "Extrinsic State",
        termAr: "حالة خارجية",
        definition: {
          ar: "فريدة لكل عنصر تمرر عند الاستخدام.",
          en: "Unique per element, passed at use time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class FontStyle:\n    def __init__(self, font, size):\n        self.font, self.size = font, size\n    def render(self, char, pos):\n        print(char, self.font, self.size, 'at', pos)\n\nstyles = {}\ndef style(font, size):\n    key = (font, size)\n    if key not in styles:\n        styles[key] = FontStyle(font, size)\n    return styles[key]\n\nstyle('Arial', 12).render('A', 0)\nstyle('Arial', 12).render('B', 1)\nprint('styles:', len(styles))",
    quiz: [
      {
        questionAr: "عشرة آلاف شجرة تكرر نسيجًا ثقيلًا متطابقًا. الحل؟",
        questionEn: "Ten thousand trees repeat identical heavy texture. Fix?",
        optionsAr: [
          "Flyweight: نوع مشترك ومواقع خارجية",
          "ذاكرة أكبر فقط",
          "أشجار أقل",
          "نسخ النسيج أسرع",
        ],
        optionsEn: [
          "Flyweight: shared type, extrinsic positions",
          "Just more memory",
          "Fewer trees",
          "Copy texture faster",
        ],
        answer: 0,
        explanationAr:
          "فصل المشترك الثابت عن الفريد يوفر الذاكرة بعدد الأنواع.",
        explanationEn:
          "Separating constant shared from unique saves memory by type count.",
      },
      {
        questionAr: "تعديل لون نوع جسيم غيّر كل الجسيمات. الدرس؟",
        questionEn:
          "Editing a particle type color changed all particles. Lesson?",
        optionsAr: [
          "الألوان خطأ",
          "الداخلية المشتركة ثابتة لا تتغير",
          "جسيمات كثيرة",
          "الرسم بطيء",
        ],
        optionsEn: [
          "Colors are wrong",
          "Shared intrinsic state must be immutable",
          "Too many particles",
          "Drawing is slow",
        ],
        answer: 1,
        explanationAr: "المشترك للقراءة فقط؛ المتغير خارجي.",
        explanationEn: "Shared is read-only; variable is extrinsic.",
      },
      {
        questionAr: "مئة عنصر بلا مشكلة ذاكرة مقاسة. تطبيق Flyweight؟",
        questionEn:
          "A hundred elements, no measured memory problem. Apply Flyweight?",
        optionsAr: [
          "نعم دائمًا",
          "نعم إن كان مشهورًا",
          "لا؛ قس أولًا والبساطة تكفي",
          "نعم للسرعة",
        ],
        optionsEn: [
          "Yes always",
          "Yes if famous",
          "No; measure first, simplicity suffices",
          "Yes for speed",
        ],
        answer: 2,
        explanationAr: "تعقيد فصل الحالة يبرره قياس حقيقي فقط.",
        explanationEn:
          "State-separation complexity is justified only by real measurement.",
      },
      {
        questionAr: "أين تعيش صحة كل شجرة الفريدة؟",
        questionEn: "Where does each tree's unique health live?",
        optionsAr: [
          "داخل النوع المشترك",
          "في المصنع",
          "لا مكان",
          "حالة خارجية منفصلة عن النوع المشترك",
        ],
        optionsEn: [
          "Inside the shared type",
          "In the factory",
          "Nowhere",
          "Extrinsic state separate from the shared type",
        ],
        answer: 3,
        explanationAr: "الفريد خارجي؛ المشترك ثابت فقط.",
        explanationEn: "Unique is extrinsic; shared is constant only.",
      },
    ],
  },
  {
    slug: "proxy-pattern",
    titleAr: "نمط الوكيل (Proxy): وسيط يتحكم في الوصول إلى كائن",
    titleEn: "Proxy pattern: an intermediary controlling access to an object",
    summaryAr:
      "صورة ثقيلة تُحمّل عند الحاجة، خدمة بعيدة تُستدعى كمحلية، صلاحيات قبل التنفيذ، تخزين مؤقت للنتائج: الوكيل يقف بنفس الواجهة أمام الكائن الحقيقي ويتحكم في الوصول إليه.",
    summaryEn:
      "A heavy image loaded on demand, a remote service called as if local, permissions before execution, cached results: a proxy stands with the same interface before the real object and controls access to it.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/proxy",
    prerequisitesAr: [
      "الدرس السابق: نمط الوزن الخفيف (Flyweight): مشاركة الحالة المشتركة لتوفير الذاكرة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "بناء وكيل كسول يؤجل الإنشاء الثقيل.",
      "وكيل حماية يفحص الصلاحية قبل التنفيذ.",
      "وكيل تخزين مؤقت يعيد نتائج محفوظة.",
      "التمييز بين Proxy وDecorator.",
      "وكيل بعيد يخفي الشبكة خلف واجهة محلية.",
    ],
    objectivesEn: [
      "Build a lazy proxy deferring heavy creation.",
      "A protection proxy checking permission before execution.",
      "A caching proxy returning stored results.",
      "Distinguish Proxy from Decorator.",
      "A remote proxy hiding the network behind a local interface.",
    ],
    explanationAr: [
      "المشكلة: صورة عالية الدقة تُحمّل عند فتح المستند رغم أن المستخدم قد لا يراها، وخدمة حساسة تُستدعى بلا فحص صلاحية، وحساب مكلف يتكرر بنفس المدخلات.",
      "Proxy: كائن بنفس واجهة الحقيقي يقف أمامه ويقرر متى وكيف يصل إليه: تحميل كسول عند أول استخدام، فحص صلاحية قبل التفويض، إعادة نتيجة مخزنة بدل إعادة الحساب.",
      "الفرق عن Decorator: المزخرف يضيف سلوكًا حول كائن يملكه العميل ويعرفه، والوكيل يتحكم في الوصول وغالبًا يدير حياة الحقيقي نفسه إنشاءً وتأجيلًا. نية تحكم مقابل نية إضافة.",
      "أنواع مشهورة: افتراضي كسول، حماية، تخزين مؤقت، بعيد (شبكة)، تسجيل. كلها نفس البنية: واجهة واحدة ووسيط متحكم.",
    ],
    explanationEn: [
      "The problem: a high-resolution image loads when the document opens though the user may never see it, a sensitive service is called without permission checks, and an expensive computation repeats with the same inputs.",
      "Proxy: an object with the real object's interface standing before it, deciding when and how to reach it: lazy loading on first use, permission checks before delegating, returning cached results instead of recomputing.",
      "Difference from Decorator: a decorator adds behavior around an object the client owns and knows; a proxy controls access and often manages the real object's own lifecycle, creation and deferral. Control intent versus addition intent.",
      "Famous kinds: virtual lazy, protection, caching, remote (network), logging. All one structure: a single interface and a controlling intermediary.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) صورة ثقيلة حقيقية. (2) بانيها يبدأ التحميل فورًا. (3) يطبع رسالة التحميل الثقيل. (4) يحفظ اسم الصورة. (5) عرض الصورة الحقيقية. (6) يطبع رسالة العرض. (7) سطر فارغ. (8) الوكيل بنفس واجهة الصورة. (9) بانيه خفيف لا يحمّل شيئًا. (10) يحفظ الاسم فقط. (11) الحقيقي لم يُنشأ بعد. (12) عرض عبر الوكيل. (13) إن لم يوجد حقيقي بعد... (14) ننشئه الآن عند أول حاجة. (15) نفوّض العرض للحقيقي. (16) سطر فارغ. (17) نصنع وكيلًا بلا تحميل. (18) نثبت أن التحميل لم يحدث. (19) أول عرض يحمّل ثم يعرض. (20) ثاني عرض بلا تحميل جديد.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) The real heavy image. (2) Its constructor loads immediately. (3) Prints the heavy loading message. (4) Stores the image name. (5) Display the real image. (6) Prints the display message. (7) Blank line. (8) The proxy with the image's interface. (9) Its constructor is light, loads nothing. (10) Stores only the name. (11) The real object is not created yet. (12) Display through the proxy. (13) If no real object yet... (14) Create it now at first need. (15) Delegate display to the real object. (16) Blank line. (17) Create a proxy with no loading. (18) Prove loading has not happened. (19) First display loads, then displays. (20) Second display, no new loading.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class HeavyImage:\n    def __init__(self, name):\n        print('Loading', name)\n        self.name = name\n    def display(self):\n        print('Displaying', self.name)\n\nclass ImageProxy:\n    def __init__(self, name):\n        self.name = name\n        self.real = None\n    def display(self):\n        if self.real is None:\n            self.real = HeavyImage(self.name)\n        self.real.display()\n\nimg = ImageProxy('photo.jpg')\nprint('Proxy ready, not loaded')\nimg.display()\nimg.display()",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "Proxy ready, not loaded\nLoading photo.jpg\nDisplaying photo.jpg\nDisplaying photo.jpg",
        },
      },
      {
        title: {
          ar: "وكيل حماية: صلاحية قبل التنفيذ",
          en: "Protection proxy: permission before execution",
        },
        paragraphs: {
          ar: [
            "خدمة حذف حساسة خلف وكيل يفحص دور المستخدم قبل التفويض ويرفض غير المصرح برسالة واضحة. الخدمة نفسها لا تعرف الصلاحيات؛ التحكم عند الباب.",
            "هذا فصل نظيف: منطق العمل في الخدمة، وسياسة الوصول في الوكيل، وكل منهما يُختبر وحده.",
          ],
          en: [
            "A sensitive deletion service behind a proxy checking the user's role before delegating, rejecting the unauthorized with a clear message. The service itself knows no permissions; control is at the door.",
            "Clean separation: business logic in the service, access policy in the proxy, each testable alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class AdminService:\n    def delete_user(self, name): print('Deleted', name)\n\nclass ProtectedAdmin:\n    def __init__(self, role):\n        self.role = role\n        self.real = AdminService()\n    def delete_user(self, name):\n        if self.role != 'admin':\n            print('Denied for role:', self.role)\n            return\n        self.real.delete_user(name)\n\nProtectedAdmin('guest').delete_user('Sara')\nProtectedAdmin('admin').delete_user('Sara')",
          explanation: {
            ar: "ضيف يُرفض ومسؤول يمر عبر نفس الواجهة.",
            en: "A guest denied, an admin passes, through one interface.",
          },
          expectedOutput: "Denied for role: guest\nDeleted Sara",
        },
        table: {
          title: {
            ar: "قرار: أي وكيل؟",
            en: "Decision: which proxy?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إنشاء ثقيل قد لا يُحتاج",
                "وكيل كسول",
                "تحميل عند أول استخدام",
              ],
              cellsEn: [
                "Heavy creation maybe unneeded",
                "Lazy proxy",
                "Load on first use",
              ],
            },
            {
              cellsAr: ["عملية حساسة", "وكيل حماية", "صلاحية قبل التفويض"],
              cellsEn: [
                "Sensitive operation",
                "Protection proxy",
                "Permission before delegation",
              ],
            },
            {
              cellsAr: ["حساب مكلف متكرر", "وكيل تخزين", "نتيجة محفوظة بمفتاح"],
              cellsEn: [
                "Repeated expensive computation",
                "Caching proxy",
                "Result stored by key",
              ],
            },
            {
              cellsAr: [
                "خدمة عبر شبكة",
                "وكيل بعيد",
                "واجهة محلية تخفي الشبكة",
              ],
              cellsEn: [
                "Service over network",
                "Remote proxy",
                "Local interface hides network",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وكيل تخزين مؤقت: حساب مرة واحدة",
          en: "Caching proxy: compute once",
        },
        paragraphs: {
          ar: [
            "حساب مكلف خلف وكيل يخزن النتيجة بمفتاح المدخلات؛ طلب مكرر يعيد المحفوظ فورًا. الوكيل بنفس واجهة الحاسب فالعميل لا يتغير.",
            "انتبه لإبطال التخزين (Invalidation) عند تغير البيانات؛ وكيل بلا سياسة إبطال يعيد نتائج قديمة بثقة.",
          ],
          en: [
            "An expensive computation behind a proxy caching results by input key; repeated requests return the stored value instantly. Same interface as the calculator, so clients never change.",
            "Mind cache invalidation when data changes; a proxy with no invalidation policy returns stale results confidently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class SlowCalculator:\n    def square(self, n):\n        print('Computing', n)\n        return n * n\n\nclass CachingProxy:\n    def __init__(self):\n        self.real = SlowCalculator()\n        self.cache = {}\n    def square(self, n):\n        if n not in self.cache:\n            self.cache[n] = self.real.square(n)\n        return self.cache[n]\n\ncalc = CachingProxy()\nprint(calc.square(9))\nprint(calc.square(9))",
          explanation: {
            ar: "حساب واحد وطلب ثانٍ من التخزين المؤقت.",
            en: "One computation; the second request from cache.",
          },
          expectedOutput: "Computing 9\n81\n81",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وكيل بسياسة إبطال واضحة",
            en: "Tip: a caching proxy needs a clear invalidation policy",
          },
          body: {
            ar: "حدد متى تنتهي النتيجة المخزنة: زمن، حدث تغير، أو يدويًا. تخزين بلا إبطال خطأ صامت ينتظر لحظته.",
            en: "Define when cached results expire: time, change event, or manually. Caching without invalidation is a silent bug awaiting its moment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وكيل يخفي فشل الشبكة",
          en: "Mistake: proxy hiding network failure",
        },
        body: {
          ar: "وكيل بعيد يبتلع أخطاء الشبكة يجعل العميل يظن النجاح. أظهر الفشل بوضوح.",
          en: "A remote proxy swallowing network errors makes clients assume success. Surface failure clearly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين بلا إبطال",
          en: "Mistake: caching without invalidation",
        },
        body: {
          ar: "نتائج قديمة تُعاد بثقة بعد تغير البيانات. سياسة انتهاء حتمية.",
          en: "Stale results returned confidently after data changes. An expiry policy is mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط مع المزخرف",
          en: "Mistake: confusing with Decorator",
        },
        body: {
          ar: "الوكيل يتحكم في الوصول ويدير الحياة؛ المزخرف يضيف سلوكًا حول معروف.",
          en: "Proxy controls access and manages lifecycle; Decorator adds behavior around a known object.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وكيل تقرير كسول",
          en: "Exercise: lazy report proxy",
        },
        prompt: {
          ar: "وكيل تقرير ثقيل لا يولّده إلا عند أول show() ثم يعيد استخدامه.",
          en: "A heavy report proxy generating only on first show(), then reusing it.",
        },
        requirements: {
          ar: ["توليد عند أول حاجة.", "ثاني نداء بلا توليد."],
          en: ["Generate on first need.", "Second call, no generation."],
        },
        hint: {
          ar: "نفس شكل ImageProxy.",
          en: "Same shape as ImageProxy.",
        },
        solution: {
          language: "python",
          code: "class HeavyReport:\n    def __init__(self): print('Generating report...')\n    def show(self): print('Report content')\n\nclass ReportProxy:\n    def __init__(self): self.real = None\n    def show(self):\n        if self.real is None:\n            self.real = HeavyReport()\n        self.real.show()\n\nreport = ReportProxy()\nprint('Ready')\nreport.show()\nreport.show()",
          explanation: {
            ar: "توليد واحد عند أول عرض فقط.",
            en: "One generation at first display only.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وكيل صلاحية قراءة",
          en: "Exercise: read-permission proxy",
        },
        prompt: {
          ar: "وكيل مستند يسمح بالقراءة للمسجلين فقط ويرفض الضيوف.",
          en: "A document proxy allowing reading to registered users only, denying guests.",
        },
        requirements: {
          ar: ["فحص دور قبل التفويض.", "رفض واضح للضيف."],
          en: ["Role check before delegation.", "Clear denial for guests."],
        },
        hint: {
          ar: "نفس شكل ProtectedAdmin.",
          en: "Same shape as ProtectedAdmin.",
        },
        solution: {
          language: "python",
          code: "class Document:\n    def read(self): print('Document content')\n\nclass ProtectedDocument:\n    def __init__(self, role):\n        self.role = role\n        self.real = Document()\n    def read(self):\n        if self.role == 'guest':\n            print('Login required')\n            return\n        self.real.read()\n\nProtectedDocument('guest').read()\nProtectedDocument('member').read()",
          explanation: {
            ar: "ضيف يُرفض وعضو يقرأ عبر نفس الواجهة.",
            en: "Guest denied, member reads, through one interface.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوكيل وسيط بنفس الواجهة يتحكم في الوصول.",
      "كسول يؤجل الثقيل لأول استخدام.",
      "حماية تفحص الصلاحية قبل التفويض.",
      "تخزين يعيد المحفوظ بسياسة إبطال.",
      "تحكم في الوصول مقابل إضافة المزخرف.",
    ],
    takeawaysEn: [
      "A proxy is a same-interface intermediary controlling access.",
      "Lazy defers the heavy to first use.",
      "Protection checks permission before delegating.",
      "Caching returns stored results with an invalidation policy.",
      "Access control versus decorator addition.",
    ],
    glossary: [
      {
        term: "Proxy",
        termAr: "الوكيل",
        definition: {
          ar: "وسيط بنفس الواجهة يتحكم في الوصول.",
          en: "Same-interface intermediary controlling access.",
        },
      },
      {
        term: "Lazy Loading",
        termAr: "تحميل كسول",
        definition: {
          ar: "تأجيل الإنشاء الثقيل لأول استخدام.",
          en: "Deferring heavy creation to first use.",
        },
      },
      {
        term: "Cache Invalidation",
        termAr: "إبطال التخزين",
        definition: {
          ar: "إنهاء صلاحية نتائج مخزنة عند تغير البيانات.",
          en: "Expiring cached results when data changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class SlowCalculator:\n    def square(self, n):\n        print('Computing', n)\n        return n * n\n\nclass CachingProxy:\n    def __init__(self):\n        self.real = SlowCalculator()\n        self.cache = {}\n    def square(self, n):\n        if n not in self.cache:\n            self.cache[n] = self.real.square(n)\n        return self.cache[n]\n\ncalc = CachingProxy()\nprint(calc.square(9))\nprint(calc.square(9))",
    quiz: [
      {
        questionAr: "صور ثقيلة تُحمّل عند فتح مستند ولا تُرى غالبًا. الحل؟",
        questionEn:
          "Heavy images load on document open and are rarely seen. Fix?",
        optionsAr: [
          "صور أصغر فقط",
          "وكيل كسول يحمّل عند أول عرض",
          "تحميل أسرع",
          "حذف الصور",
        ],
        optionsEn: [
          "Smaller images only",
          "Lazy proxy loading on first display",
          "Faster loading",
          "Remove images",
        ],
        answer: 1,
        explanationAr: "تأجيل الثقيل لأول حاجة فعلية يوفر الفتح كله.",
        explanationEn:
          "Deferring the heavy to first real need saves the whole open.",
      },
      {
        questionAr: "عملية حذف حساسة تُستدعى بلا فحص دور. النمط؟",
        questionEn: "A sensitive deletion called with no role check. Pattern?",
        optionsAr: [
          "Flyweight",
          "Builder",
          "وكيل حماية يفحص قبل التفويض",
          "Iterator",
        ],
        optionsEn: [
          "Flyweight",
          "Builder",
          "Protection proxy checking before delegating",
          "Iterator",
        ],
        answer: 2,
        explanationAr: "سياسة الوصول عند الباب ومنطق العمل في الخدمة.",
        explanationEn:
          "Access policy at the door; business logic in the service.",
      },
      {
        questionAr: "نتائج مخزنة قديمة تُعاد بعد تغير البيانات. النقص؟",
        questionEn:
          "Stale cached results returned after data changes. Missing piece?",
        optionsAr: [
          "ذاكرة أكبر",
          "حساب أسرع",
          "وكيل ثانٍ",
          "سياسة إبطال تخزين واضحة",
        ],
        optionsEn: [
          "More memory",
          "Faster computation",
          "A second proxy",
          "A clear cache invalidation policy",
        ],
        answer: 3,
        explanationAr: "تخزين بلا انتهاء خطأ صامت.",
        explanationEn: "Caching without expiry is a silent bug.",
      },
      {
        questionAr: "الفرق بين Proxy وDecorator؟",
        questionEn: "Difference between Proxy and Decorator?",
        optionsAr: [
          "تحكم في الوصول وإدارة حياة مقابل إضافة سلوك",
          "لا فرق",
          "الحجم",
          "اللغة",
        ],
        optionsEn: [
          "Access control and lifecycle versus behavior addition",
          "No difference",
          "Size",
          "Language",
        ],
        answer: 0,
        explanationAr: "نية التحكم مقابل نية الإضافة رغم تشابه البنية.",
        explanationEn:
          "Control intent versus addition intent despite similar structure.",
      },
    ],
  },
];
