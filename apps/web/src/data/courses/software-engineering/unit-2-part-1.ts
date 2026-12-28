import type { CourseLesson } from "@/data/course-types";

export const softwareEngineeringUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "software-design-principles",
    titleAr:
      "مبادئ تصميم البرمجيات: تماسك واقتران وتجريد وSOLID (Design principles)",
    titleEn:
      "Software design principles: cohesion, coupling, abstraction, and SOLID",
    summaryAr:
      "التصميم الجيد يجعل التغيير رخيصًا والفهم سريعًا: وحدات متماسكة، اقتران منخفض، تجريد واضح، وحدود صريحة. ستتعلم التماسك والاقتران بأنواعهما، ومبادئ SOLID الخمسة بأمثلة، وفصل الاهتمامات، وكيف تشم تصميمًا سيئًا قبل أن يكلفك سنوات صيانة.",
    summaryEn:
      "Good design makes change cheap and understanding fast: cohesive modules, low coupling, clear abstraction, explicit boundaries. You will learn cohesion and coupling types, the five SOLID principles with examples, separation of concerns, and how to smell bad design before it costs years of maintenance.",
    duration: "65 دقيقة",
    source: "https://martinfowler.com/architecture/",
    prerequisitesAr: [
      "برمجة كائنية أساسية: صنف وواجهة ووراثة.",
      "متطلبات ومواصفة من الوحدة السابقة.",
      "أمثلة Python توضيحية قصيرة.",
    ],
    prerequisitesEn: [
      "Basic object-oriented programming: class, interface, inheritance.",
      "Requirements and specification from the previous unit.",
      "Short illustrative Python examples.",
    ],
    objectivesAr: [
      "قياس تماسك وحدة واقترانها بغيرها وتفسير الأثر.",
      "شرح مبادئ SOLID الخمسة بمثال لكل مبدأ.",
      "تطبيق فصل الاهتمامات والتجريد على مشكلة حقيقية.",
      "اكتشاف روائح تصميم: صنف إلهي واعتماد دائري وتسرب تجريد.",
      "إعادة تصميم وحدة متشابكة إلى حدود واضحة قابلة للاختبار.",
    ],
    objectivesEn: [
      "Assess a module's cohesion and coupling and explain the effect.",
      "Explain the five SOLID principles with an example each.",
      "Apply separation of concerns and abstraction to a real problem.",
      "Detect design smells: god class, circular dependency, leaky abstraction.",
      "Redesign a tangled module into clear testable boundaries.",
    ],
    explanationAr: [
      "التماسك (Cohesion) مدى ترابط مسؤوليات الوحدة الواحدة: وحدة «فوترة» تحسب وتصدر فواتير فقط تماسكها عالٍ؛ وحدة «أدوات» فيها بريد وتشفير وتقارير وواجهة تماسكها منخفض. الاقتران (Coupling) مدى اعتماد الوحدات على تفاصيل بعضها: اقتران منخفض عبر واجهات واضحة يجعل تغيير وحدة لا يكسر جاراتها. القاعدة الذهبية: تماسك عالٍ واقتران منخفض.",
      "فصل الاهتمامات (Separation of Concerns) تقسيم النظام بحسب سبب التغيير: واجهة تتغير لذوق المستخدم، وقواعد عمل تتغير لقانون، وتخزين يتغير لتقنية. خلطها في ملف واحد يجعل كل تغيير يلمس كل شيء. التجريد (Abstraction) إخفاء التفاصيل خلف واجهة مستقرة: مستدعي «ادفع» لا يعرف بوابة الدفع ولا بروتوكولها.",
      "مبادئ SOLID خمسة: مسؤولية واحدة (SRP) سبب تغيير واحد للصنف؛ مفتوح للإضافة مغلق للتعديل (OCP)؛ استبدال ليسكوف (LSP) الفرعي يحل محل الأب دون كسر توقعات؛ فصل الواجهات (ISP) واجهات صغيرة متخصصة؛ عكس الاعتماد (DIP) الاعتماد على تجريدات لا تحقيقات ملموسة. ليست قوانين مقدسة بل عدسات تكشف اقترانًا سيكلفك لاحقًا.",
      "روائح التصميم (Design Smells) إشارات مبكرة: صنف إلهي (God Class) يعرف كل شيء، اعتماد دائري بين وحدتين، تسرب تجريد يجبر المستدعي معرفة الداخل، وحسد ميزة (Feature Envy) دالة تستخدم بيانات غيرها أكثر من بياناتها. الرائحة لا تعني إعادة كتابة فورية؛ تعني افحص كلفة التغيير القادم هنا.",
    ],
    explanationEn: [
      "Cohesion is how related a module's responsibilities are: a billing module that only computes and issues invoices is highly cohesive; a utils module with mail, encryption, reports, and UI is not. Coupling is how much modules depend on each other's details: low coupling through clear interfaces means changing one module does not break neighbors. Golden rule: high cohesion, low coupling.",
      "Separation of concerns divides the system by reason for change: interface changes for user taste, business rules for law, storage for technology. Mixing them in one file makes every change touch everything. Abstraction hides details behind a stable interface: the caller of pay knows neither the payment gateway nor its protocol.",
      "SOLID is five principles: single responsibility, one reason for a class to change; open for extension, closed for modification; Liskov substitution, a subtype replaces its parent without breaking expectations; interface segregation, small specialized interfaces; dependency inversion, depend on abstractions not concretions. Not sacred laws but lenses revealing coupling that will cost you later.",
      "Design smells are early signals: a god class knowing everything, circular dependency between modules, leaky abstraction forcing callers to know internals, feature envy where a function uses another's data more than its own. A smell does not mean immediate rewrite; it means examine the cost of the next change here.",
    ],
    sections: [
      {
        title: {
          ar: "تماسك واقتران بمثال قبل وبعد (Cohesion and coupling)",
          en: "Cohesion and coupling with before and after",
        },
        paragraphs: {
          ar: [
            "قبل: دالة «معالجة طلب» تتحقق مخزونًا وتحسب سعرًا وتخصم بطاقة وترسل بريدًا وتكتب سجلًا وتطبع إيصالًا؛ تغيير قالب البريد يخاطر بكسر الدفع. بعد: وحدات مخزون وتسعير ودفع وإشعار بسجل، كل متماسكة وتتواصل بواجهات. الاختبار أيضًا يسهل: اختبر التسعير وحده دون بوابة دفع.",
            "اقتران عبر بيانات مشتركة عالمية أخطر أنواعه: أي وحدة تعدل متغيرًا عامًا تكسر أخرى بصمت. اقتران عبر واجهة ضيقة موثقة أخفها: تعرف ماذا تطلب لا كيف يُنفذ. اسأل عن كل اعتماد: ما الذي سيكسر إن تغير الطرف الآخر؟",
          ],
          en: [
            "Before: a process order function checks stock, computes price, charges a card, sends mail, writes a log, and prints a receipt; changing the mail template risks breaking payment. After: stock, pricing, payment, and notification modules, each cohesive, communicating via interfaces. Testing also eases: test pricing alone without a payment gateway.",
            "Coupling through shared global data is its most dangerous type: any module modifying a global silently breaks another. Coupling through a narrow documented interface is lightest: you know what to ask, not how it is done. Ask of every dependency: what breaks if the other side changes?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Pricing:\n    def total(self, items):\n        return sum(price * qty for price, qty in items)\n\nclass Notifier:\n    def send(self, message):\n        return f"sent: {message}"\n\npricing, notifier = Pricing(), Notifier()\namount = pricing.total([(10, 2), (5, 1)])\nprint("total:", amount)\nprint(notifier.send(f"order confirmed, total {amount}"))\nprint("each module one job, testable alone")',
          explanation: {
            ar: "وحدات متماسكة بواجهات ضيقة تُختبر وحدها.",
            en: "Cohesive modules with narrow interfaces, testable alone.",
          },
          expectedOutput:
            "total: 25\nsent: order confirmed, total 25\neach module one job, testable alone",
        },
        table: {
          title: {
            ar: "قرار: هل أعيد هيكلة هذه الوحدة؟ (Decision: refactor this module?)",
            en: "Decision: refactor this module?",
          },
          headers: {
            ar: ["الإشارة", "القرار", "السبب"],
            en: ["Signal", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تغييرات متكررة هنا وأخطاء متسلسلة",
                "أعد هيكلة تدريجيًا باختبارات",
                "كلفة التغيير الحالية أعلى من الإصلاح",
              ],
              cellsEn: [
                "Frequent changes here, cascading bugs",
                "Refactor gradually with tests",
                "Current change cost exceeds repair cost",
              ],
            },
            {
              cellsAr: [
                "كود مستقر لا يُلمس منذ سنوات",
                "اتركه وراقب",
                "إعادة كتابة بلا عائد مخاطرة صافية",
              ],
              cellsEn: [
                "Stable code untouched for years",
                "Leave it and monitor",
                "Rewrite without return is pure risk",
              ],
            },
            {
              cellsAr: [
                "لا اختبارات وسلوك غامض",
                "اختبارات توصيف أولًا",
                "لا تحرك بنية لا تستطيع التحقق منها",
              ],
              cellsEn: [
                "No tests, obscure behavior",
                "Characterization tests first",
                "Do not move structure you cannot verify",
              ],
            },
            {
              cellsAr: [
                "ميزة جديدة تتطلب لمس الوحدة",
                "حسّن أثناء اللمس",
                "قاعدة المعسكر: اترك المكان أنظف مما وجدته",
              ],
              cellsEn: [
                "New feature requires touching the module",
                "Improve while touching",
                "Campground rule: leave it cleaner than you found it",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ملف أدوات عام مكب تماسك",
            en: "Warning: a general utils file is a cohesion dump",
          },
          body: {
            ar: "«utils» بلا موضوع واحد يجمع كل شيء ويقترن بكل شيء؛ سمِّ الوحدات بمسؤولياتها.",
            en: "A subjectless utils collects everything and couples to everything; name modules by their responsibilities.",
          },
        },
      },
      {
        title: {
          ar: "SOLID بأمثلة صغيرة حاسمة (SOLID with decisive examples)",
          en: "SOLID with small decisive examples",
        },
        paragraphs: {
          ar: [
            "SRP: صنف تقرير يحسب ويطبع PDF ويرسل بريدًا له ثلاثة أسباب تغيير؛ افصله. OCP: إضافة نوع خصم جديد بتعديل سلسلة شروط في كل مكان هشاشة؛ استراتيجية خصم قابلة للإضافة دون لمس القديم. LSP: مربع يرث مستطيلًا ويكسر توقع تعيين عرض وارتفاع مستقلين مثال كلاسيكي لوراثة تخون العقد.",
            "ISP: واجهة «طابعة» تجبر ماسحًا ضوئيًا تنفيذ طباعة لا يحتاجها؛ واجهات صغيرة متخصصة أرحم. DIP: منطق عمل يعتمد واجهة «مخزن طلبات» لا قاعدة بيانات بعينها؛ تبديل التخزين واختبار المنطق بمخزن وهمي يصبحان سهلين. الاعتماد على التجريد هو ما يجعل الاختبار والتبديل ممكنين.",
          ],
          en: [
            "SRP: a report class computing, printing PDF, and sending mail has three reasons to change; split it. OCP: adding a discount type by editing condition chains everywhere is fragility; a discount strategy extends without touching old code. LSP: a square inheriting rectangle and breaking independent width and height assignment is the classic inheritance betraying its contract.",
            "ISP: a printer interface forcing a scanner to implement printing it does not need; small specialized interfaces are kinder. DIP: business logic depends on an order store interface, not a specific database; swapping storage and testing logic with a fake store become easy. Depending on abstraction is what makes testing and swapping possible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from abc import ABC, abstractmethod\n\nclass OrderStore(ABC):\n    @abstractmethod\n    def save(self, order): ...\n\nclass MemoryStore(OrderStore):\n    def __init__(self): self.saved = []\n    def save(self, order): self.saved.append(order); return len(self.saved)\n\ndef place_order(store, order):  # depends on abstraction (DIP)\n    return store.save(order)\n\nprint("order id:", place_order(MemoryStore(), {"item": "book"}))\nprint("swap store or fake it in tests without touching logic")',
          explanation: {
            ar: "عكس اعتماد: منطق يعتمد واجهة تخزين لا تحقيقًا بعينه.",
            en: "Dependency inversion: logic depends on a store interface, not a specific implementation.",
          },
          expectedOutput:
            "order id: 1\nswap store or fake it in tests without touching logic",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: SOLID عدسات لا طقوس",
            en: "Tip: SOLID are lenses, not rituals",
          },
          body: {
            ar: "طبّق المبدأ حيث يقلل كلفة تغيير متوقع، لا حيث يضيف طبقات بلا سبب.",
            en: "Apply a principle where it reduces expected change cost, not where it adds layers without reason.",
          },
        },
      },
      {
        title: {
          ar: "روائح تصميم وقرار إعادة هيكلة (Smells and refactoring decision)",
          en: "Design smells and the refactoring decision",
        },
        paragraphs: {
          ar: [
            "صنف بألف سطر وثلاثين دالة وكل الفريق يخاف لمسه رائحة صنف إلهي؛ اعتماد دائري وحدتان تستورد كل منهما الأخرى يجعل فصلهما واختبارهما مستحيلين تقريبًا. الرائحة تُقاس بكلفة التغيير القادم: إن كان التغيير قادمًا حتمًا هنا، إعادة هيكلة تدريجية محمية باختبارات استثمار؛ وإن كان كودًا ميتًا مستقرًا، اتركه.",
            "إعادة الهيكلة (Refactoring) تحسين بنية دون تغيير سلوك، بخطوات صغيرة واختبارات خضراء بعد كل خطوة. بلا اختبارات هي مقامرة؛ اكتب اختبارات توصيف (Characterization Tests) توثق السلوك الحالي أولًا ثم حرّك البنية بأمان.",
          ],
          en: [
            "A thousand-line class with thirty methods everyone fears touching smells of a god class; circular dependency, two modules importing each other, makes separating and testing them nearly impossible. A smell is measured by next change cost: if change is surely coming here, gradual refactoring guarded by tests is investment; if it is stable dead code, leave it.",
            "Refactoring improves structure without changing behavior, in small steps with green tests after each. Without tests it is gambling; write characterization tests documenting current behavior first, then move structure safely.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'smells = {\n    "god class": "1000 lines, everyone fears touching it",\n    "circular dependency": "A imports B and B imports A",\n    "feature envy": "method uses other class data mostly",\n    "leaky abstraction": "callers must know internal tables",\n}\nfor smell, sign in smells.items():\n    print(f"{smell:24s} {sign}")\nprint("smell = examine next change cost, not instant rewrite")',
          explanation: {
            ar: "روائح تصميم شائعة وعلاماتها العملية.",
            en: "Common design smells and their practical signs.",
          },
          expectedOutput:
            "god class                1000 lines, everyone fears touching it\ncircular dependency      A imports B and B imports A\nfeature envy             method uses other class data mostly\nleaky abstraction        callers must know internal tables\nsmell = examine next change cost, not instant rewrite",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تصميم زائد عن الحاجة رائحة أيضًا",
            en: "Note: over-design is also a smell",
          },
          body: {
            ar: "طبقات وتجريدات لاحتمالات لن تأتي تعقيد بلا عائد؛ صمم لحاجة اليوم واترك باب الغد.",
            en: "Layers and abstractions for possibilities that never come are complexity without return; design for today's need and leave tomorrow's door.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة لكل إعادة استخدام",
          en: "Mistake: inheritance for every reuse",
        },
        body: {
          ar: "الوراثة أقوى اقتران؛ التركيب (Composition) بواجهات أخف وأكثر مرونة غالبًا.",
          en: "Inheritance is the strongest coupling; composition via interfaces is usually lighter and more flexible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجريد مبكر لكل شيء",
          en: "Mistake: abstracting everything early",
        },
        body: {
          ar: "واجهة لكل صنف بتحقيق واحد أبدي ضجيج؛ التجريد يولد عند تعدد حقيقي أو اختبار يحتاجه.",
          en: "An interface per class with one eternal implementation is noise; abstraction is born at real multiplicity or testing need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كتابة كاملة بدل إصلاح تدريجي",
          en: "Mistake: full rewrite instead of gradual repair",
        },
        body: {
          ar: "إعادة الكتابة تخسر معرفة ضمنية بسنوات حالات حدية؛ حسّن تدريجيًا محميًا باختبارات.",
          en: "A rewrite loses implicit knowledge of years of edge cases; improve gradually guarded by tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فكك صنفًا إلهيًا (Exercise: split a god class)",
          en: "Exercise: split a god class",
        },
        prompt: {
          ar: "صنف «مدير متجر» يسجل مستخدمين ويحسب أسعارًا ويخصم دفعًا ويرسل بريدًا ويولد تقارير. قسّمه وحدات متماسكة وحدد واجهة كل وحدة بسطر.",
          en: "A store manager class registers users, computes prices, charges payment, sends mail, and generates reports. Split it into cohesive modules, defining each interface in one line.",
        },
        requirements: {
          ar: [
            "خمس وحدات بمسؤولية واحدة لكل منها.",
            "اعتماديات بين الوحدات عبر واجهات لا تفاصيل داخلية.",
          ],
          en: [
            "Five modules with one responsibility each.",
            "Dependencies between modules via interfaces, not internals.",
          ],
        },
        hint: {
          ar: "اسأل عن كل دالة: ما سبب تغييرها ومن يطلب تغييرها؟",
          en: "Ask of each method: what is its reason to change and who requests it?",
        },
        solution: {
          language: "python",
          code: 'modules = {\n    "accounts": "register(user) -> user_id",\n    "pricing": "total(items) -> amount",\n    "payments": "charge(amount, card) -> receipt",\n    "notifications": "send(user, message)",\n    "reports": "monthly_sales(month) -> report",\n}\nfor name, interface in modules.items():\n    print(f"{name:14s} {interface}")',
          explanation: {
            ar: "تقسيم بمسؤولية واحدة وواجهات ضيقة واضحة.",
            en: "Splitting by single responsibility with clear narrow interfaces.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طبّق DIP على إشعارات (Exercise: apply DIP to notifications)",
          en: "Exercise: apply DIP to notifications",
        },
        prompt: {
          ar: "منطق طلبات يرسل بريدًا مباشرة عبر SMTP داخل الدالة. أعد تصميمه بواجهة إشعار وتحقيقين: بريد ورسالة نصية، وقابل للاختبار بوهمي.",
          en: "Order logic sends mail directly via SMTP inside the function. Redesign with a notifier interface and two implementations, email and SMS, testable with a fake.",
        },
        requirements: {
          ar: [
            "واجهة إشعار واحدة وتحقيقان مختلفان.",
            "منطق الطلب لا يعرف SMTP ولا مزود الرسائل.",
          ],
          en: [
            "One notifier interface and two different implementations.",
            "Order logic knows neither SMTP nor the SMS provider.",
          ],
        },
        hint: {
          ar: "المنطق يستقبل الواجهة في مُنشئه؛ الحقن بدل الإنشاء الداخلي.",
          en: "Logic receives the interface in its constructor; injection instead of internal creation.",
        },
        solution: {
          language: "python",
          code: 'class EmailNotifier:\n    def notify(self, user, msg): return f"email to {user}: {msg}"\n\nclass SmsNotifier:\n    def notify(self, user, msg): return f"sms to {user}: {msg}"\n\nclass OrderService:\n    def __init__(self, notifier): self.notifier = notifier\n    def confirm(self, user): return self.notifier.notify(user, "order confirmed")\n\nprint(OrderService(EmailNotifier()).confirm("sara"))\nprint(OrderService(SmsNotifier()).confirm("sara"))',
          explanation: {
            ar: "اعتماد على تجريد يجعل التبديل والاختبار سهلين.",
            en: "Depending on abstraction makes swapping and testing easy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تماسك عالٍ واقتران منخفض قاعدة التصميم الذهبية.",
      "فصل الاهتمامات بحسب سبب التغيير يرخص كل تعديل.",
      "SOLID عدسات تكشف اقترانًا مكلفًا لا طقوس إلزامية.",
      "التركيب بواجهات أخف اقترانًا من الوراثة غالبًا.",
      "رائحة التصميم تقاس بكلفة التغيير القادم لا بجمال الكود.",
    ],
    takeawaysEn: [
      "High cohesion and low coupling are design's golden rule.",
      "Separating concerns by reason for change makes every edit cheaper.",
      "SOLID are lenses revealing costly coupling, not mandatory rituals.",
      "Composition via interfaces usually couples lighter than inheritance.",
      "A design smell is measured by next change cost, not code beauty.",
    ],
    glossary: [
      {
        term: "تماسك (Cohesion)",
        definition: {
          ar: "تماسك: ترابط مسؤوليات الوحدة الواحدة حول موضوع واحد.",
          en: "Relatedness of a module's responsibilities around one subject.",
        },
      },
      {
        term: "اقتران (Coupling)",
        definition: {
          ar: "اقتران: اعتماد وحدة على تفاصيل وحدة أخرى.",
          en: "A module's dependence on another module's details.",
        },
      },
      {
        term: "فصل الاهتمامات (Separation of Concerns)",
        definition: {
          ar: "فصل الاهتمامات: تقسيم النظام بحسب أسباب تغيير مختلفة.",
          en: "Dividing the system by different reasons for change.",
        },
      },
      {
        term: "عكس الاعتماد (Dependency Inversion)",
        definition: {
          ar: "عكس الاعتماد: الاعتماد على تجريدات لا تحقيقات ملموسة.",
          en: "Depending on abstractions, not concretions.",
        },
      },
      {
        term: "رائحة تصميم (Design Smell)",
        definition: {
          ar: "رائحة تصميم: إشارة مبكرة لكلفة تغيير قادمة عالية.",
          en: "Early signal of high upcoming change cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — design demo: change cost by coupling\nmodules = {"pricing (interface)": 1, "god class (everything)": 9,\n           "global shared state": 7, "notifier (interface)": 1}\nfor name, cost in modules.items():\n    print(f"{name:28s} change blast radius ~{cost} modules")',
    quiz: [
      {
        questionAr: "وحدة «أدوات» فيها بريد وتشفير وتقارير وواجهة. تشخيصها؟",
        questionEn:
          "A utils module with mail, encryption, reports, and UI. Its diagnosis?",
        optionsAr: [
          "تماسك عالٍ مثالي",
          "اقتران منخفض مضمون",
          "تماسك منخفض؛ مسؤوليات لا ترابط بينها",
          "تطبيق SOLID كامل",
        ],
        optionsEn: [
          "Perfectly high cohesion",
          "Guaranteed low coupling",
          "Low cohesion; unrelated responsibilities",
          "Full SOLID application",
        ],
        answer: 2,
        explanationAr:
          "موضوعات متباعدة في وحدة واحدة تماسك منخفض وسبب تغيير متعدد.",
        explanationEn:
          "Distant subjects in one module mean low cohesion and multiple change reasons.",
      },
      {
        questionAr:
          "منطق عمل يعتمد واجهة مخزن طلبات لا قاعدة بيانات بعينها. أي مبدأ؟",
        questionEn:
          "Business logic depends on an order store interface, not a specific database. Which principle?",
        optionsAr: [
          "مسؤولية واحدة SRP فقط",
          "فصل واجهات ISP فقط",
          "استبدال ليسكوف LSP",
          "عكس الاعتماد DIP",
        ],
        optionsEn: [
          "Single responsibility only",
          "Interface segregation only",
          "Liskov substitution",
          "Dependency inversion (DIP)",
        ],
        answer: 3,
        explanationAr:
          "الاعتماد على تجريد يجعل التبديل والاختبار بمخزن وهمي ممكنين.",
        explanationEn:
          "Depending on abstraction enables swapping and testing with a fake store.",
      },
      {
        questionAr:
          "صنف تقرير يحسب ويطبع PDF ويرسل بريدًا ويتغير لأسباب ثلاثة. المبدأ المنتهك؟",
        questionEn:
          "A report class computes, prints PDF, sends mail, and changes for three reasons. The violated principle?",
        optionsAr: [
          "المسؤولية الواحدة SRP",
          "المفتوح المغلق OCP",
          "ليسكوف LSP",
          "فصل الواجهات ISP",
        ],
        optionsEn: [
          "Single responsibility (SRP)",
          "Open-closed (OCP)",
          "Liskov (LSP)",
          "Interface segregation (ISP)",
        ],
        answer: 0,
        explanationAr:
          "ثلاثة أسباب تغيير في صنف واحد تعني ثلاث مسؤوليات مخلوطة.",
        explanationEn:
          "Three change reasons in one class mean three mixed responsibilities.",
      },
      {
        questionAr:
          "كود مستقر لا يُلمس منذ سنوات بلا أخطاء، لكن بنيته قبيحة. القرار الهندسي؟",
        questionEn:
          "Stable code untouched for years without bugs, but ugly structure. The engineering decision?",
        optionsAr: [
          "أعد كتابته فورًا لجماله",
          "اتركه وراقب؛ إعادة كتابة بلا عائد مخاطرة صافية",
          "احذفه بلا بديل",
          "أضف طبقات تجريد فوقه",
        ],
        optionsEn: [
          "Rewrite it immediately for beauty",
          "Leave it and monitor; a rewrite without return is pure risk",
          "Delete it with no replacement",
          "Add abstraction layers over it",
        ],
        answer: 1,
        explanationAr:
          "الرائحة تقاس بكلفة تغيير قادم؛ بلا تغيير قادم لا عائد للإصلاح.",
        explanationEn:
          "A smell is measured by upcoming change cost; with no change coming, repair has no return.",
      },
    ],
  },
  {
    slug: "uml-modeling",
    titleAr: "النمذجة بـUML: حالات استخدام وأصناف وتسلسل وحالات (UML modeling)",
    titleEn: "UML modeling: use cases, classes, sequence, and state diagrams",
    summaryAr:
      "رسم واحد جيد يوفر اجتماعات سوء فهم كاملة. ستتعلم مخططات UML الأساسية: حالات استخدام وأصناف وتسلسل وحالات ونشاط ومكونات، ومتى ترسم أي مخطط، وكيف تبقي النماذج حية خفيفة لا وثائق ميتة، ونمذجة نصية بأدوات مثل PlantUML وMermaid.",
    summaryEn:
      "One good diagram saves whole misunderstanding meetings. You will learn core UML diagrams: use case, class, sequence, state, activity, and component, when to draw which, how to keep models alive and light rather than dead documents, and textual modeling with tools like PlantUML and Mermaid.",
    duration: "60 دقيقة",
    source: "https://www.uml.org/",
    prerequisitesAr: [
      "مبادئ تصميم: تماسك واقتران وفصل اهتمامات.",
      "حالات استخدام وتدفقاتها من درس المواصفة.",
      "لا أداة رسم محددة مطلوبة؛ نص وورقة يكفيان.",
    ],
    prerequisitesEn: [
      "Design principles: cohesion, coupling, separation of concerns.",
      "Use cases and their flows from the specification lesson.",
      "No specific drawing tool required; text and paper suffice.",
    ],
    objectivesAr: [
      "اختيار مخطط UML المناسب لسؤال تصميم معين.",
      "رسم مخطط أصناف بعلاقات وتعددية ووراثة وتركيب.",
      "رسم مخطط تسلسل لرسائل بين كائنات عبر زمن.",
      "نمذجة آلة حالات لكيان ذي دورة حياة معقدة.",
      "كتابة نموذج نصي Mermaid أو PlantUML قابل للنسخ والتحديث.",
    ],
    objectivesEn: [
      "Choose the right UML diagram for a given design question.",
      "Draw a class diagram with relationships, multiplicity, inheritance, composition.",
      "Draw a sequence diagram of messages between objects over time.",
      "Model a state machine for an entity with a complex lifecycle.",
      "Write a textual Mermaid or PlantUML model that is copyable and updatable.",
    ],
    explanationAr: [
      "لغة النمذجة الموحدة (Unified Modeling Language - UML) لغة رسومية قياسية لوصف أنظمة برمجية من زوايا مختلفة: بنيوية ثابتة كالأصناف والمكونات، وسلوكية ديناميكية كحالات الاستخدام والتسلسل والحالات والنشاط. لا ترسم كل المخططات؛ ارسم ما يجيب سؤالًا مطروحًا: من يستخدم؟ ما البنية؟ كيف تتفاعل؟ ما حالات الكيان؟",
      "مخطط الأصناف (Class Diagram) يظهر أصنافًا وسمات وعمليات وعلاقات: ارتباط (Association) وتعددية (Multiplicity) كطالب يسجل مقررات كثيرة، وتجميع (Aggregation) وتركيب (Composition) كطلب يحتوي بنودًا تموت بموته، ووراثة (Generalization). خطأ شائع خلط التركيب والارتباط؛ اسأل: هل يعيش الجزء بلا الكل؟",
      "مخطط التسلسل (Sequence Diagram) يرتب رسائل بين كائنات عبر زمن عمودي: مستخدم يطلب، واجهة تنادي خدمة، خدمة تسأل قاعدة بيانات، رد يعود. يكشف اقترانًا مخفيًا ونداءات دائرية وزمن انتظار. مخطط الحالات (State Diagram) يصف دورة حياة كيان: طلب جديد ثم مدفوع ثم مشحون ثم مسلم أو ملغي، بانتقالات مشروطة تمنع حالات مستحيلة كشحن طلب ملغي.",
      "نماذج نصية بأدوات PlantUML وMermaid تُكتب كشيفرة وتُحفظ في Git وتُراجع كتغييرات، فتبقى حية مع النظام. نموذج لا يُحدّث مع الشيفرة يكذب بثقة؛ اجعل الرسم خفيفًا بمستوى تجريد يفيد قرارًا، واحذف ما لا يقرأه أحد. أفضل نموذج ما يُستخدم في اجتماع ومراجعة فعلًا.",
    ],
    explanationEn: [
      "The Unified Modeling Language (UML) is a standard graphical language describing software systems from different angles: structural static views like classes and components, and behavioral dynamic views like use cases, sequence, state, and activity. Do not draw all diagrams; draw what answers a posed question: who uses it? What structure? How do parts interact? What states does an entity have?",
      "A class diagram shows classes, attributes, operations, and relationships: association with multiplicity, as a student enrolls in many courses; aggregation and composition, as an order contains lines that die with it; and generalization. A common error confuses composition with association; ask: does the part live without the whole?",
      "A sequence diagram orders messages between objects over vertical time: user requests, interface calls service, service queries database, reply returns. It reveals hidden coupling, circular calls, and waiting time. A state diagram describes an entity lifecycle: order new, paid, shipped, delivered, or cancelled, with guarded transitions preventing impossible states like shipping a cancelled order.",
      "Textual models with PlantUML and Mermaid are written as code, stored in Git, and reviewed as changes, staying alive with the system. A model not updated with code lies confidently; keep diagrams light at an abstraction level serving a decision, and delete what nobody reads. The best model is one actually used in meetings and reviews.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط أصناف وعلاقات وتعددية (Class diagram)",
          en: "Class diagram, relationships, and multiplicity",
        },
        paragraphs: {
          ar: [
            "نظام مكتبة: عضو يستعير نسخًا كثيرة، كتاب له نسخ كثيرة، إعارة تربط عضوًا بنسخة بتاريخي استعارة وإرجاع. التعددية 1 إلى * و* إلى * قرارات تصميم تتحول جداول وقيودًا لاحقًا؛ خطأ تعددية هنا قاعدة بيانات خاطئة غدًا. ارسم العلاقات واسأل عن كل طرف: كم بالضبط، وهل الصفر مسموح؟",
            "التركيب ملكية حياة: بنود طلب تموت بحذف الطلب؛ التجميع أضعف: قسم يحتوي موظفين يعيشون بنقله. التمييز يحدد حذفًا متسلسلًا ومسؤولية إنشاء؛ رسمه خطأ يحذف بيانات حية أو يترك يتامى.",
          ],
          en: [
            "Library system: a member borrows many copies, a book has many copies, a loan links member to copy with borrow and return dates. Multiplicities 1-to-many and many-to-many are design decisions becoming tables and constraints later; a multiplicity error here is a wrong database tomorrow. Draw relationships and ask each end: exactly how many, and is zero allowed?",
            "Composition is life ownership: order lines die when the order is deleted; aggregation is weaker: a department contains employees who live if transferred. The distinction decides cascading deletion and creation responsibility; drawing it wrong deletes live data or leaves orphans.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'model = """classDiagram\n  Member "1" --> "*" Loan : borrows\n  Copy "1" --> "*" Loan : lent in\n  Book "1" *-- "*" Copy : composed of\n  Loan : +borrowedOn\n  Loan : +dueOn\n  Loan : +returnedOn"""\nprint(model)\nprint("multiplicity and composition are design decisions")',
          explanation: {
            ar: "مخطط أصناف نصي Mermaid بتعددية وتركيب.",
            en: "Textual Mermaid class diagram with multiplicity and composition.",
          },
          expectedOutput:
            'classDiagram\n  Member "1" --> "*" Loan : borrows\n  Copy "1" --> "*" Loan : lent in\n  Book "1" *-- "*" Copy : composed of\n  Loan : +borrowedOn\n  Loan : +dueOn\n  Loan : +returnedOn\nmultiplicity and composition are design decisions',
        },
        table: {
          title: {
            ar: "قرار: أي مخطط أرسم؟ (Decision: which diagram to draw?)",
            en: "Decision: which diagram to draw?",
          },
          headers: {
            ar: ["السؤال", "المخطط", "ما يكشفه"],
            en: ["Question", "Diagram", "What it reveals"],
          },
          rows: [
            {
              cellsAr: [
                "من يستخدم النظام ولأي أهداف؟",
                "حالات استخدام",
                "فاعلون وأهداف وحدود نظام",
              ],
              cellsEn: [
                "Who uses the system for what goals?",
                "Use case",
                "Actors, goals, system boundary",
              ],
            },
            {
              cellsAr: [
                "ما بنية البيانات والعلاقات؟",
                "أصناف",
                "تعددية وتركيب ووراثة",
              ],
              cellsEn: [
                "What data structure and relationships?",
                "Class",
                "Multiplicity, composition, inheritance",
              ],
            },
            {
              cellsAr: [
                "كيف تتفاعل الأجزاء عبر زمن؟",
                "تسلسل",
                "رسائل وانتظار ونقاط فشل",
              ],
              cellsEn: [
                "How do parts interact over time?",
                "Sequence",
                "Messages, waiting, failure points",
              ],
            },
            {
              cellsAr: [
                "ما حالات كيان وانتقالاته؟",
                "حالات",
                "دورة حياة وحالات مستحيلة ممنوعة",
              ],
              cellsEn: [
                "What entity states and transitions?",
                "State",
                "Lifecycle and forbidden impossible states",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعددية غامضة قاعدة بيانات خاطئة",
            en: "Warning: vague multiplicity, wrong database",
          },
          body: {
            ar: "«يرتبط بـ» بلا أعداد قرار مؤجل ينفجر عند بناء الجداول والقيود.",
            en: "Related to without numbers is a postponed decision exploding at tables and constraints.",
          },
        },
      },
      {
        title: {
          ar: "مخطط تسلسل يكشف التفاعل والانتظار (Sequence diagram)",
          en: "Sequence diagram revealing interaction and waiting",
        },
        paragraphs: {
          ar: [
            "تسلسل دفع: متصفح ينادي API، API يتحقق مخزونًا، ينادي بوابة دفع، بوابة ترد بعد ثوانٍ، API يكتب طلبًا ويرسل تأكيدًا. الرسم يكشف انتظارًا متسلسلًا بطيئًا ونداءات يمكن توازيها أو تأجيلها لطابور. كثير من بطء الأنظمة تفاعلات متسلسلة لا خوارزميات بطيئة.",
            "ارسم التسلسل لسيناريو واحد مهم لا لكل النظام، مع بدائل فشل: بوابة ترفض، مهلة تنتهي، رد مكرر. سيناريو فشل مرسوم مبكرًا معالجة مصممة؛ غير مرسوم حادث إنتاج مرتجل.",
          ],
          en: [
            "Payment sequence: browser calls API, API checks stock, calls payment gateway, gateway replies after seconds, API writes order and sends confirmation. The diagram reveals slow sequential waiting and calls that could parallelize or defer to a queue. Much system slowness is sequential interaction, not slow algorithms.",
            "Draw the sequence for one important scenario, not the whole system, with failure alternatives: gateway declines, timeout expires, duplicate reply. A drawn failure scenario is designed handling; undrawn is an improvised production incident.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'model = """sequenceDiagram\n  Browser->>API: POST /orders\n  API->>Stock: reserve(items)\n  Stock-->>API: reserved\n  API->>Gateway: charge(amount)\n  Gateway-->>API: success\n  API-->>Browser: 201 order confirmed"""\nprint(model)\nprint("each arrow is waiting time and a failure point")',
          explanation: {
            ar: "مخطط تسلسل نصي لسيناريو دفع ناجح.",
            en: "Textual sequence diagram for a successful payment scenario.",
          },
          expectedOutput:
            "sequenceDiagram\n  Browser->>API: POST /orders\n  API->>Stock: reserve(items)\n  Stock-->>API: reserved\n  API->>Gateway: charge(amount)\n  Gateway-->>API: success\n  API-->>Browser: 201 order confirmed\neach arrow is waiting time and a failure point",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم سيناريو فشل واحدًا على الأقل",
            en: "Tip: draw at least one failure scenario",
          },
          body: {
            ar: "المسار السعيد يرسم نفسه؛ قيمة النموذج في كشف الفشل والانتظار.",
            en: "The happy path draws itself; model value is revealing failure and waiting.",
          },
        },
      },
      {
        title: {
          ar: "آلة حالات تمنع المستحيل (State machine)",
          en: "State machine preventing the impossible",
        },
        paragraphs: {
          ar: [
            "طلب تجارة: جديد، مدفوع، قيد تجهيز، مشحون، مسلم، ملغي، مسترد. انتقالات مسموحة محددة: لا شحن قبل دفع، لا إلغاء بعد شحن إلا بإرجاع، لا استرداد بلا دفع. آلة حالات صريحة في الشيفرة تمنع حالات مستحيلة تظهر كبيانات فاسدة وتقارير متناقضة.",
            "كل كيان ذي دورة حياة (طلب، اشتراك، تذكرة دعم، مهمة) يستحق مخطط حالات قبل شيفرته. اسأل: ما الحالات؟ ما الانتقالات؟ ما شروط كل انتقال ومن يطلقه؟ إجابات مرسومة تختصر جدالات واختبارات لاحقة.",
          ],
          en: [
            "E-commerce order: new, paid, preparing, shipped, delivered, cancelled, refunded. Allowed transitions are defined: no shipping before payment, no cancellation after shipping except by return, no refund without payment. An explicit state machine in code prevents impossible states appearing as corrupt data and contradictory reports.",
            "Every entity with a lifecycle (order, subscription, support ticket, task) deserves a state diagram before its code. Ask: what states? What transitions? What guards each transition and who triggers it? Drawn answers shorten later arguments and tests.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'transitions = {\n    "new": ["paid", "cancelled"],\n    "paid": ["preparing", "refunded"],\n    "preparing": ["shipped"],\n    "shipped": ["delivered"],\n    "delivered": [], "cancelled": [], "refunded": [],\n}\ndef can_move(frm, to):\n    return to in transitions.get(frm, [])\nprint("new -> shipped allowed?", can_move("new", "shipped"))\nprint("paid -> preparing allowed?", can_move("paid", "preparing"))\nprint("cancelled -> paid allowed?", can_move("cancelled", "paid"))',
          explanation: {
            ar: "آلة حالات طلب تمنع انتقالات مستحيلة كشحن قبل دفع.",
            en: "Order state machine preventing impossible transitions like shipping before payment.",
          },
          expectedOutput:
            "new -> shipped allowed? False\npaid -> preparing allowed? True\ncancelled -> paid allowed? False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نموذج حي في Git لا صورة ميتة",
            en: "Note: a living model in Git, not a dead image",
          },
          body: {
            ar: "نموذج نصي يُراجع مع الشيفرة يبقى صادقًا؛ صورة في عرض قديم تكذب بثقة.",
            en: "A textual model reviewed with code stays truthful; an image in an old deck lies confidently.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم كل المخططات لكل مشروع",
          en: "Mistake: drawing all diagrams for every project",
        },
        body: {
          ar: "نموذج بلا سؤال يجيبه زخرفة تستهلك وقتًا وتكذب لاحقًا؛ ارسم بقدر القرار.",
          en: "A model answering no question is decoration consuming time and lying later; draw to the decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مخطط أصناف ينسخ جداول قاعدة بيانات",
          en: "Mistake: class diagram copying database tables",
        },
        body: {
          ar: "الأصناف سلوك ومسؤوليات لا جداول فقط؛ نموذج مجال غني يختلف عن مخطط تخزين.",
          en: "Classes are behavior and responsibilities, not only tables; a rich domain model differs from a storage schema.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج لا يُحدّث مع الشيفرة",
          en: "Mistake: model not updated with code",
        },
        body: {
          ar: "رسم قديم موثوق أخطر من غياب رسم؛ حدّثه نصيًا في Git أو احذفه.",
          en: "A trusted old diagram is more dangerous than none; update it textually in Git or delete it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط أصناف منصة دروس (Exercise: lessons platform classes)",
          en: "Exercise: class diagram for a lessons platform",
        },
        prompt: {
          ar: "ارسم نصيًا مخطط أصناف: طالب ومقرر ودرس وتسجيل وتقدم، بتعددية وتركيب حيث يناسب، وسمات رئيسة لكل صنف.",
          en: "Textually draw a class diagram: student, course, lesson, enrollment, progress, with multiplicity and composition where fitting, and key attributes per class.",
        },
        requirements: {
          ar: [
            "خمسة أصناف بعلاقات وتعددية صريحة.",
            "تركيب واحد مبرر بسؤال حياة الجزء بلا الكل.",
          ],
          en: [
            "Five classes with explicit relationships and multiplicity.",
            "One composition justified by the part-life-without-whole question.",
          ],
        },
        hint: {
          ar: "درس يموت بحذف مقرره تركيب؛ طالب يعيش بلا مقرر ارتباط عبر تسجيل.",
          en: "A lesson dies with its course: composition; a student lives without a course: association via enrollment.",
        },
        solution: {
          language: "python",
          code: 'model = """classDiagram\n  Student "1" --> "*" Enrollment\n  Course "1" --> "*" Enrollment\n  Course "1" *-- "*" Lesson : composed of\n  Enrollment "1" --> "*" Progress\n  Lesson "1" --> "*" Progress"""\nprint(model)',
          explanation: {
            ar: "مخطط أصناف بتعددية وتركيب مبرر.",
            en: "Class diagram with multiplicity and justified composition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: آلة حالات اشتراك (Exercise: subscription state machine)",
          en: "Exercise: subscription state machine",
        },
        prompt: {
          ar: "صمم آلة حالات اشتراك مدفوع: تجريبي، نشط، متعثر دفع، موقوف، ملغي، منتهٍ. حدد انتقالات مسموحة وثلاثة ممنوعة وسبب منعها.",
          en: "Design a paid subscription state machine: trial, active, past due, paused, cancelled, expired. Define allowed transitions and three forbidden ones with reasons.",
        },
        requirements: {
          ar: [
            "حالات وانتقالات مسموحة كاملة الرسم نصيًا أو جدولًا.",
            "ثلاثة انتقالات ممنوعة بسبب عمل صريح لكل منها.",
          ],
          en: [
            "States and allowed transitions fully drawn textually or as a table.",
            "Three forbidden transitions with an explicit business reason each.",
          ],
        },
        hint: {
          ar: "اسأل: هل يعود ملغي لنشط بلا دفع جديد؟ هل ينتهي تجريبي بلا إشعار؟",
          en: "Ask: does cancelled return to active without new payment? Does trial expire without notice?",
        },
        solution: {
          language: "python",
          code: 'transitions = {\n    "trial": ["active", "expired", "cancelled"],\n    "active": ["past_due", "paused", "cancelled"],\n    "past_due": ["active", "cancelled"],\n    "paused": ["active", "cancelled"],\n    "cancelled": [], "expired": [],\n}\nfor state, nxt in transitions.items():\n    print(f"{state:10s} -> {nxt}")\nprint("forbidden: cancelled -> active without new payment")',
          explanation: {
            ar: "آلة حالات اشتراك بانتقالات ممنوعة مبررة.",
            en: "Subscription state machine with justified forbidden transitions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ارسم مخططًا يجيب سؤالًا، لا كل المخططات لكل مشروع.",
      "التعددية والتركيب قرارات تصميم تتحول قيود بيانات.",
      "مخطط التسلسل يكشف انتظارًا واقترانًا ونقاط فشل.",
      "آلة حالات صريحة تمنع حالات مستحيلة وبيانات فاسدة.",
      "نموذج نصي في Git يبقى حيًا؛ صورة قديمة تكذب بثقة.",
    ],
    takeawaysEn: [
      "Draw a diagram answering a question, not all diagrams for every project.",
      "Multiplicity and composition are design decisions becoming data constraints.",
      "A sequence diagram reveals waiting, coupling, and failure points.",
      "An explicit state machine prevents impossible states and corrupt data.",
      "A textual model in Git stays alive; an old image lies confidently.",
    ],
    glossary: [
      {
        term: "مخطط أصناف (Class Diagram)",
        definition: {
          ar: "مخطط أصناف: بنية أصناف وعلاقات وتعددية ووراثة.",
          en: "Structure of classes, relationships, multiplicity, inheritance.",
        },
      },
      {
        term: "مخطط تسلسل (Sequence Diagram)",
        definition: {
          ar: "مخطط تسلسل: رسائل بين كائنات مرتبة عبر زمن.",
          en: "Messages between objects ordered over time.",
        },
      },
      {
        term: "مخطط حالات (State Diagram)",
        definition: {
          ar: "مخطط حالات: دورة حياة كيان وانتقالاته المشروطة.",
          en: "Entity lifecycle and its guarded transitions.",
        },
      },
      {
        term: "تعددية (Multiplicity)",
        definition: {
          ar: "تعددية: عدد كائنات كل طرف في علاقة.",
          en: "Number of objects at each end of a relationship.",
        },
      },
      {
        term: "تركيب (Composition)",
        definition: {
          ar: "تركيب: ملكية حياة: الجزء يموت بموت الكل.",
          en: "Life ownership: the part dies with the whole.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — UML demo: choose diagram by question\nquestions = {"who uses it?": "use case diagram",\n             "what structure?": "class diagram",\n             "how interact over time?": "sequence diagram",\n             "what lifecycle states?": "state diagram"}\nfor question, diagram in questions.items():\n    print(f"{question:26s} -> {diagram}")',
    quiz: [
      {
        questionAr:
          "تريد كشف انتظار متسلسل بطيء بين واجهة وخدمة وبوابة دفع. المخطط؟",
        questionEn:
          "You want to reveal slow sequential waiting between interface, service, and payment gateway. The diagram?",
        optionsAr: [
          "مخطط أصناف",
          "مخطط حالات استخدام",
          "مخطط مكونات فقط",
          "مخطط تسلسل (Sequence)",
        ],
        optionsEn: [
          "Class diagram",
          "Use case diagram",
          "Component diagram only",
          "Sequence diagram",
        ],
        answer: 3,
        explanationAr:
          "التسلسل يرتب الرسائل عبر زمن فيظهر الانتظار ونقاط الفشل.",
        explanationEn:
          "Sequence orders messages over time, showing waiting and failure points.",
      },
      {
        questionAr: "بنود طلب تموت بحذف الطلب. العلاقة؟",
        questionEn:
          "Order lines die when the order is deleted. The relationship?",
        optionsAr: [
          "ارتباط عادي فقط",
          "تركيب (Composition)",
          "وراثة",
          "تجميع ضعيف",
        ],
        optionsEn: [
          "Plain association only",
          "Composition",
          "Inheritance",
          "Weak aggregation",
        ],
        answer: 1,
        explanationAr: "ملكية حياة الجزء للكل تعريف التركيب.",
        explanationEn: "Life ownership of part by whole defines composition.",
      },
      {
        questionAr: "طلب ملغي ظهر مشحونًا في تقارير. غياب أي نموذج؟",
        questionEn:
          "A cancelled order appeared shipped in reports. Absence of which model?",
        optionsAr: [
          "آلة حالات بانتقالات مسموحة صريحة",
          "مخطط حالات استخدام",
          "مخطط مكونات",
          "مخطط نشاط تسويقي",
        ],
        optionsEn: [
          "State machine with explicit allowed transitions",
          "Use case diagram",
          "Component diagram",
          "Marketing activity diagram",
        ],
        answer: 0,
        explanationAr: "بلا انتقالات محددة تدخل حالات مستحيلة وبيانات فاسدة.",
        explanationEn:
          "Without defined transitions, impossible states and corrupt data enter.",
      },
      {
        questionAr: "أفضل ممارسة لبقاء النموذج صادقًا؟",
        questionEn: "Best practice for keeping a model truthful?",
        optionsAr: [
          "صورة في عرض قبل سنتين",
          "رسم على سبورة يُمسح",
          "نموذج نصي في Git يُراجع ويُحدّث مع الشيفرة",
          "وثيقة سرية عند مهندس واحد",
        ],
        optionsEn: [
          "An image in a two-year-old deck",
          "A whiteboard drawing erased",
          "Textual model in Git reviewed and updated with code",
          "A secret document with one engineer",
        ],
        answer: 2,
        explanationAr:
          "النموذج الحي يُحدّث مع التغيير؛ القديم الموثوق يكذب بثقة.",
        explanationEn:
          "A living model updates with change; a trusted old one lies confidently.",
      },
    ],
  },
  {
    slug: "software-architecture-essentials",
    titleAr:
      "أساسيات معمارية البرمجيات: أنماط وقرارات وحدود نظام (Architecture essentials)",
    titleEn:
      "Software architecture essentials: styles, decisions, and system boundaries",
    summaryAr:
      "المعمارية قرارات يصعب عكسها: حدود وحدات وتدفق بيانات وتقنيات وخصائص جودة. ستتعلم أنماطًا معمارية من طبقي وMVC إلى خدمات مختصرة وحدثي، وسمات جودة تقود الاختيار، وسجلات قرارات معمارية ADR، ولماذا تبدأ غالبًا بمونوليث معياري لا بخدمات مختصرة.",
    summaryEn:
      "Architecture is decisions hard to reverse: module boundaries, data flow, technologies, and quality attributes. You will learn architectural styles from layered and MVC to microservices and event-driven, quality attributes driving choice, architecture decision records (ADR), and why you usually start with a modular monolith, not microservices.",
    duration: "65 دقيقة",
    source: "https://martinfowler.com/architecture/",
    prerequisitesAr: [
      "مبادئ تصميم ونمذجة UML من الدرسين السابقين.",
      "فهم عميل وخادم وقاعدة بيانات بصورة عامة.",
      "كورس معمارية متخصص لاحق يعمق هذا المدخل.",
    ],
    prerequisitesEn: [
      "Design principles and UML modeling from previous lessons.",
      "General understanding of client, server, and database.",
      "A later specialized architecture course deepens this introduction.",
    ],
    objectivesAr: [
      "تعريف المعمارية كقرارات صعبة العكس وخصائص جودة.",
      "مقارنة أنماط: طبقي وMVC وخدمات مختصرة وحدثي.",
      "اختيار نمط بسمات جودة: توسع وتوفر وكلفة وتطور.",
      "كتابة سجل قرار معماري ADR بسياق وبدائل وعواقب.",
      "تبرير مونوليث معياري بداية لمنتج ناشئ.",
    ],
    objectivesEn: [
      "Define architecture as hard-to-reverse decisions and quality attributes.",
      "Compare styles: layered, MVC, microservices, event-driven.",
      "Choose a style by quality attributes: scale, availability, cost, evolution.",
      "Write an ADR with context, alternatives, and consequences.",
      "Justify a modular monolith as a starting point for a new product.",
    ],
    explanationAr: [
      "معمارية البرمجيات (Software Architecture) بنية النظام وقراراته المؤثرة في خصائص جودته ويصعب عكسها: تقسيم وحدات وخدمات، تدفق بيانات واتصال، تخزين، ونشر. تصميم صنف قرار محلي؛ معمارية قرار يعبر النظام كله ويدفع ثمنه كل فريق لاحقًا. سؤالها المركزي: أي خصائص جودة نقدّم وبأي مقايضات؟",
      "النمط الطبقي (Layered) يفصل عرضًا ومنطق عمل وبيانات باعتماد نازل فقط؛ بسيط ومفهوم ويناسب تطبيقات أعمال كثيرة. MVC يفصل نموذجًا وعرضًا ومتحكمًا داخل واجهات. عميل-خادم يوزع مسؤولية شبكيًا. أنماط ليست موضة؛ كل نمط يشتري خصائص بثمن تعقيد أو أداء أو مرونة.",
      "الخدمات المختصرة (Microservices) تقسم نظامًا لخدمات صغيرة مستقلة نشرًا وتوسعًا وفرقًا، بثمن تعقيد شبكي وتوزيع بيانات ومراقبة واتساق. تناسب منظمات كبيرة وحملًا متفاوتًا عبر أجزاء؛ وتخنق فريقًا صغيرًا بتعقيد تشغيلي قبل إثبات منتج. النمط الحدثي (Event-Driven) يفصل منتجين ومستهلكين بأحداث ورسائل لمرونة وتوسع، بثمن تتبع واتساق نهائي.",
      "سجل قرار معماري (Architecture Decision Record - ADR) وثيقة قصيرة: سياق وقرار وبدائل مدروسة وعواقب إيجابية وسلبية وحالة. بعد سنة يسأل فريق جديد لماذا قاعدة بيانات واحدة؟ ADR يجيب بسياق وقتها لا بذاكرة راحلة. قرارات بلا سجل تُعاد مناقشتها أو تُعكس جهلًا بأسبابها.",
    ],
    explanationEn: [
      "Software architecture is the system's structure and decisions affecting its quality attributes and hard to reverse: module and service division, data flow and communication, storage, and deployment. Class design is a local decision; architecture crosses the whole system and every later team pays its price. Its central question: which quality attributes do we prioritize and with what trade-offs?",
      "The layered style separates presentation, business logic, and data with downward-only dependency; simple, understandable, fitting many business applications. MVC separates model, view, and controller within interfaces. Client-server distributes responsibility over a network. Styles are not fashion; each buys qualities at a price of complexity, performance, or flexibility.",
      "Microservices split a system into small services independently deployable, scalable, and team-owned, at the price of network complexity, distributed data, monitoring, and consistency. They fit large organizations and uneven load across parts, and suffocate a small team with operational complexity before product proof. Event-driven style decouples producers and consumers via events and messages for flexibility and scale, at the price of traceability and eventual consistency.",
      "An architecture decision record (ADR) is a short document: context, decision, considered alternatives, positive and negative consequences, and status. A year later a new team asks why one database? The ADR answers with its time's context, not departed memory. Decisions without records get re-argued or reversed in ignorance of their reasons.",
    ],
    sections: [
      {
        title: {
          ar: "أنماط معمارية ومقايضاتها (Architectural styles)",
          en: "Architectural styles and trade-offs",
        },
        paragraphs: {
          ar: [
            "طبقي بسيط قابل للفهم والاختبار، لكن طبقات صارمة قد تمرر بيانات بلا قيمة وتخنق أداء. خدمات مختصرة توسع مستقل وفرق مستقلة، لكن نداء شبكي يفشل ويتأخر ويحتاج مهلات وإعادات ومراقبة موزعة. حدثي يفصل زمنيًا: منتج لا ينتظر مستهلك، لكن تتبع «أين ضاعت الرسالة؟» يحتاج معرفات وسجلات.",
            "اختر بسمات جودة مقاسة: حمل متوقع، توفر مطلوب، سرعة تغيير، حجم فريق، كلفة تشغيل. معمارية بلا أرقام حمل وتوفر اختيار بالموضة؛ أرقام بلا فريق قادر على تشغيلها وهم.",
          ],
          en: [
            "Layered is simple, understandable, testable, but strict layers may pass data without value and choke performance. Microservices scale and team independently, but a network call fails and delays, needing timeouts, retries, and distributed monitoring. Event-driven decouples in time: producer does not wait for consumer, but tracing where a message was lost needs identifiers and logs.",
            "Choose by measured quality attributes: expected load, required availability, change speed, team size, operating cost. Architecture without load and availability numbers is fashion choice; numbers without a team able to operate it are illusion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'styles = {\n    "layered monolith": ("simple, testable", "single deploy unit"),\n    "microservices": ("independent scale/teams", "network + ops complexity"),\n    "event-driven": ("time decoupling, scale", "tracing + eventual consistency"),\n}\nfor name, (gain, price) in styles.items():\n    print(f"{name:20s} gain: {gain:28s} price: {price}")',
          explanation: {
            ar: "أنماط معمارية بمكاسبها وأثمانها الصريحة.",
            en: "Architectural styles with explicit gains and prices.",
          },
          expectedOutput:
            "layered monolith     gain: simple, testable             price: single deploy unit\nmicroservices        gain: independent scale/teams      price: network + ops complexity\nevent-driven         gain: time decoupling, scale       price: tracing + eventual consistency",
        },
        table: {
          title: {
            ar: "قرار: أي نمط معماري؟ (Decision: which architectural style?)",
            en: "Decision: which architectural style?",
          },
          headers: {
            ar: ["السياق", "النمط الأنسب", "السبب"],
            en: ["Context", "Best-fit style", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "منتج ناشئ وفريق صغير وحمل متواضع",
                "مونوليث معياري طبقي",
                "بساطة نشر وتصحيح وحدود تحفظ خيارات لاحقة",
              ],
              cellsEn: [
                "New product, small team, modest load",
                "Layered modular monolith",
                "Simple deploy and debug, boundaries preserving later options",
              ],
            },
            {
              cellsAr: [
                "منظمة كبيرة وحمل متفاوت عبر أجزاء",
                "خدمات مختصرة",
                "توسع وفرق ونشر مستقل لكل جزء",
              ],
              cellsEn: [
                "Large org, uneven load across parts",
                "Microservices",
                "Independent scale, teams, and deployment per part",
              ],
            },
            {
              cellsAr: [
                "معالجة غير متزامنة وذروات حمل",
                "حدثي برسائل وطوابير",
                "فصل زمني وامتصاص ذروات دون انتظار",
              ],
              cellsEn: [
                "Asynchronous processing, load peaks",
                "Event-driven with queues",
                "Time decoupling, absorbing peaks without waiting",
              ],
            },
            {
              cellsAr: [
                "واجهة غنية بتفاعلات معقدة",
                "MVC أو MVVM داخل العميل",
                "فصل نموذج وعرض ومتحكم قابل للاختبار",
              ],
              cellsEn: [
                "Rich interface, complex interactions",
                "MVC or MVVM in client",
                "Separated model, view, controller, testable",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خدمات مختصرة لفريق من ثلاثة",
            en: "Warning: microservices for a team of three",
          },
          body: {
            ar: "تعقيد تشغيلي موزع قبل إثبات منتج يستهلك فريقًا صغيرًا؛ ابدأ معياريًا بسيطًا.",
            en: "Distributed operational complexity before product proof consumes a small team; start modular and simple.",
          },
        },
      },
      {
        title: {
          ar: "مونوليث معياري: بداية حكيمة غالبًا (Modular monolith)",
          en: "Modular monolith: often the wise start",
        },
        paragraphs: {
          ar: [
            "المونوليث المعياري (Modular Monolith) تطبيق واحد نشرًا، وحدات داخلية بحدود صارمة وواجهات واضحة وبيانات مملوكة لكل وحدة. تحصل بساطة نشر وتصحيح ومعاملات محلية، وتبقي باب استخراج خدمة لاحقًا عند حاجة توسع أو فريق حقيقية. حدود معيارية مهملة تحوله كتلة طين (Big Ball of Mud).",
            "قانون كونوي (Conway's Law): بنية النظام تعكس بنية تواصل المنظمة. فرق منفصلة تمامًا تنتج خدمات منفصلة؛ فريق واحد متماسك ينتج مونوليث متماسكًا. صمم حدودًا تناسب فرقك الحقيقية لا مخططًا تنظيميًا تتمناه.",
          ],
          en: [
            "A modular monolith is one deployable application with internal modules, strict boundaries, clear interfaces, and data owned per module. You get simple deployment, debugging, and local transactions, keeping the door to extracting a service later at real scale or team need. Neglected module boundaries turn it into a big ball of mud.",
            "Conway's Law: system structure mirrors organization communication structure. Fully separate teams produce separate services; one cohesive team produces a cohesive monolith. Design boundaries fitting your real teams, not an org chart you wish for.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'modules = ["accounts", "catalog", "orders", "payments", "notifications"]\nprint("one deployable, strict internal boundaries:")\nfor m in modules:\n    print(f"  module {m:14s} owns its data, exposes an interface")\nprint("extract a service only at proven scale/team need")',
          explanation: {
            ar: "مونوليث معياري بوحدات وحدود وبيانات مملوكة.",
            en: "Modular monolith with modules, boundaries, and owned data.",
          },
          expectedOutput:
            "one deployable, strict internal boundaries:\n  module accounts       owns its data, exposes an interface\n  module catalog        owns its data, exposes an interface\n  module orders         owns its data, exposes an interface\n  module payments       owns its data, exposes an interface\n  module notifications  owns its data, exposes an interface\nextract a service only at proven scale/team need",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدود صارمة اليوم خيارات غدًا",
            en: "Tip: strict boundaries today, options tomorrow",
          },
          body: {
            ar: "وحدات نظيفة الحدود تُستخرج خدمات لاحقًا؛ كتلة طين لا تُستخرج بل تُعاد كتابتها.",
            en: "Clean-boundary modules extract into services later; a ball of mud is not extracted but rewritten.",
          },
        },
      },
      {
        title: {
          ar: "سجل قرار ADR ومراجعة معمارية (ADR and review)",
          en: "ADR and architecture review",
        },
        paragraphs: {
          ar: [
            "ADR قصير بصفحات لا مجلد: عنوان وسياق وقرار وبدائل وعواقب وحالة وتاريخ. مثال: «قاعدة PostgreSQL واحدة للبداية؛ بدائل خدمات بقواعد منفصلة رُفضت لكلفة تشغيل فريق صغير؛ عواقب: معاملات سهلة وتوسع كتابة محدود لاحقًا». قرار موثق يُراجع بسياقه لا يُقدس ولا يُهدم جهلًا.",
            "مراجعة معمارية بسيناريوهات جودة: ماذا لو تضاعف الحمل عشر مرات؟ سقطت منطقة سحابية؟ غادر مهندس رئيس؟ تسربت بيانات؟ سيناريو ملموس يكشف ضعفًا لا يكشفه مخطط جميل. ارسم تدفق بيانات وحدود ثقة أمنية مع كل مراجعة.",
          ],
          en: [
            "A short ADR, pages not volumes: title, context, decision, alternatives, consequences, status, date. Example: one PostgreSQL database to start; separate databases per service rejected for small-team operating cost; consequences: easy transactions, limited write scaling later. A documented decision is reviewed in context, neither worshipped nor demolished in ignorance.",
            "Architecture review by quality scenarios: what if load grows tenfold? A cloud region falls? A lead engineer leaves? Data leaks? A concrete scenario reveals weakness a beautiful diagram does not. Draw data flow and security trust boundaries with every review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'adr = {\n    "title": "ADR-001: one PostgreSQL database to start",\n    "context": "team of 3, unproven product, modest load",\n    "decision": "modular monolith, one database, module-owned tables",\n    "alternatives": "microservices with separate databases (rejected: ops cost)",\n    "consequences": "easy transactions; write scaling revisited at proven load",\n}\nfor key, value in adr.items():\n    print(f"{key:14s} {value}")',
          explanation: {
            ar: "سجل قرار معماري بسياق وبدائل وعواقب صريحة.",
            en: "An ADR with explicit context, alternatives, and consequences.",
          },
          expectedOutput:
            "title          ADR-001: one PostgreSQL database to start\ncontext        team of 3, unproven product, modest load\ndecision       modular monolith, one database, module-owned tables\nalternatives   microservices with separate databases (rejected: ops cost)\nconsequences   easy transactions; write scaling revisited at proven load",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معمارية بلا سيناريوهات جودة رسم جميل",
            en: "Note: architecture without quality scenarios is a pretty drawing",
          },
          body: {
            ar: "اختبر القرار بحمل وسقوط وتسرب ورحيل أشخاص قبل أن يختبره الواقع.",
            en: "Test the decision with load, failure, leakage, and people leaving before reality tests it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معمارية بالموضة لا بسمات جودة",
          en: "Mistake: architecture by fashion, not quality attributes",
        },
        body: {
          ar: "خدمات مختصرة لأن الشركات الكبيرة تستخدمها، بلا حمل ولا فريق يناسبها، تعقيد مستعار.",
          en: "Microservices because big companies use them, without fitting load or team, is borrowed complexity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود وحدات على الورق فقط",
          en: "Mistake: module boundaries on paper only",
        },
        body: {
          ar: "وصول مباشر لجداول وحدة أخرى يكسر الحدود؛ افرضها بواجهات وفحص اعتماديات آلي.",
          en: "Direct access to another module's tables breaks boundaries; enforce via interfaces and automated dependency checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرارات معمارية بلا سجل",
          en: "Mistake: architectural decisions without records",
        },
        body: {
          ar: "بعد رحيل أصحابها تُعاد المناقشة أو تُعكس القرارات جهلًا بسياقها الأصلي.",
          en: "After their authors leave, decisions get re-argued or reversed in ignorance of original context.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر معمارية لثلاثة منتجات (Exercise: choose architectures)",
          en: "Exercise: choose architecture for three products",
        },
        prompt: {
          ar: "اختر نمطًا وبرر بسمات جودة: تطبيق حجز عيادة محلي، منصة فيديو بملايين المشاهدات، نظام إشعارات بذروات حمل.",
          en: "Choose a style and justify by quality attributes: a local clinic booking app, a video platform with millions of views, a notification system with load peaks.",
        },
        requirements: {
          ar: [
            "نمط وسمتا جودة حاسمتان لكل منتج.",
            "ثمن مقايضة صريح لكل اختيار.",
          ],
          en: [
            "A style and two decisive quality attributes per product.",
            "An explicit trade-off price per choice.",
          ],
        },
        hint: {
          ar: "حجم فريق وحمل وتفاوت حمل عبر أجزاء عوامل حاسمة.",
          en: "Team size, load, and load unevenness across parts are decisive factors.",
        },
        solution: {
          language: "python",
          code: 'choices = {\n    "local clinic app": "modular monolith - small team, modest load",\n    "video platform": "microservices + CDN - uneven massive load",\n    "notifications": "event-driven queues - absorb peaks asynchronously",\n}\nfor product, style in choices.items():\n    print(f"{product:20s} {style}")',
          explanation: {
            ar: "اختيار معماري بسمات جودة لا بموضة.",
            en: "Architectural choice by quality attributes, not fashion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتب ADR لقرار تخزين (Exercise: write a storage ADR)",
          en: "Exercise: write a storage ADR",
        },
        prompt: {
          ar: "اكتب ADR لقرار: قاعدة علائقية واحدة أم قواعد منفصلة لكل وحدة في منتج ناشئ بفريق أربعة. سياق وقرار وبدائل وعواقب.",
          en: "Write an ADR for: one relational database or separate databases per module in a new product with a team of four. Context, decision, alternatives, consequences.",
        },
        requirements: {
          ar: [
            "أقسام ADR الخمسة: سياق وقرار وبدائل وعواقب وحالة.",
            "شرط مراجعة مستقبلي رقمي يعيد فتح القرار.",
          ],
          en: [
            "Five ADR sections: context, decision, alternatives, consequences, status.",
            "A numeric future review trigger reopening the decision.",
          ],
        },
        hint: {
          ar: "شرط مراجعة مثل: حمل كتابة يتجاوز كذا أو فريق يتجاوز كذا.",
          en: "A trigger like: write load exceeds X or team exceeds Y.",
        },
        solution: {
          language: "python",
          code: 'adr = [\n    "Context: team of 4, unproven product, expected 10k users year one.",\n    "Decision: one PostgreSQL database, module-owned tables, no cross-module joins.",\n    "Alternatives: database per module (rejected: ops and transaction cost now).",\n    "Consequences: easy transactions and backup; write scaling limited later.",\n    "Review trigger: sustained write load > 2000 TPS or team > 12 engineers.",\n]\nfor line in adr:\n    print(line)',
          explanation: {
            ar: "قرار موثق بسياقه وشرط مراجعة رقمي مستقبلي.",
            en: "A decision documented with context and a numeric future review trigger.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعمارية قرارات صعبة العكس تقودها سمات جودة مقاسة.",
      "كل نمط يشتري خصائص بثمن تعقيد أو أداء أو مرونة.",
      "مونوليث معياري بداية حكيمة غالبًا لفريق صغير ومنتج ناشئ.",
      "حدود وحدات صارمة اليوم تحفظ خيار استخراج خدمات غدًا.",
      "ADR يوثق سياق القرار وبدائله وعواقبه لمن يأتي بعدك.",
    ],
    takeawaysEn: [
      "Architecture is hard-to-reverse decisions driven by measured quality attributes.",
      "Every style buys qualities at a price of complexity, performance, or flexibility.",
      "A modular monolith is often the wise start for a small team and new product.",
      "Strict module boundaries today preserve the option of extracting services tomorrow.",
      "An ADR documents decision context, alternatives, and consequences for whoever comes after you.",
    ],
    glossary: [
      {
        term: "معمارية برمجيات (Software Architecture)",
        definition: {
          ar: "معمارية برمجيات: بنية نظام وقرارات جودة صعبة العكس.",
          en: "System structure and hard-to-reverse quality decisions.",
        },
      },
      {
        term: "مونوليث معياري (Modular Monolith)",
        definition: {
          ar: "مونوليث معياري: تطبيق واحد نشرًا بوحدات داخلية صارمة الحدود.",
          en: "One deployable application with strict internal module boundaries.",
        },
      },
      {
        term: "خدمات مختصرة (Microservices)",
        definition: {
          ar: "خدمات مختصرة: خدمات صغيرة مستقلة نشرًا وتوسعًا وفرقًا.",
          en: "Small services independently deployable, scalable, and team-owned.",
        },
      },
      {
        term: "نمط حدثي (Event-Driven Architecture)",
        definition: {
          ar: "نمط حدثي: فصل منتجين ومستهلكين بأحداث ورسائل.",
          en: "Decoupling producers and consumers via events and messages.",
        },
      },
      {
        term: "سجل قرار معماري (ADR)",
        definition: {
          ar: "سجل قرار معماري: وثيقة قصيرة لسياق قرار وبدائله وعواقبه.",
          en: "Short document of decision context, alternatives, and consequences.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — architecture demo: Conway\'s Law check\nteams = {"one cohesive team": "modular monolith fits",\n         "five autonomous teams": "services per team fit",\n         "team of three, microservices": "ops complexity suffocates"}\nfor context, fit in teams.items():\n    print(f"{context:32s} {fit}")',
    quiz: [
      {
        questionAr:
          "فريق ثلاثة ومنتج غير مثبت وحمل متواضع يقترح 20 خدمة مختصرة. التقييم؟",
        questionEn:
          "A team of three, unproven product, modest load proposes 20 microservices. Assessment?",
        optionsAr: [
          "تعقيد تشغيلي مستعار؛ مونوليث معياري أنسب بداية",
          "أفضل ممارسة دائمًا",
          "ضروري لأي منتج حديث",
          "يقلل كلفة التشغيل حتمًا",
        ],
        optionsEn: [
          "Borrowed operational complexity; a modular monolith fits better to start",
          "Always best practice",
          "Necessary for any modern product",
          "Certainly reduces operating cost",
        ],
        answer: 0,
        explanationAr:
          "النمط يختار بسمات جودة وفريق وحمل، لا بموضة الشركات الكبيرة.",
        explanationEn:
          "Style is chosen by quality attributes, team, and load, not big-company fashion.",
      },
      {
        questionAr: "قانون كونوي يقول؟",
        questionEn: "Conway's Law states?",
        optionsAr: [
          "المعالجات تتضاعف سرعتها دوريًا",
          "إضافة أشخاص لمشروع متأخر تسرّعه",
          "كل نظام يحتاج قاعدة بيانات واحدة",
          "بنية النظام تعكس بنية تواصل المنظمة التي بنته",
        ],
        optionsEn: [
          "Processors double speed periodically",
          "Adding people to a late project speeds it",
          "Every system needs one database",
          "System structure mirrors the communication structure of the organization that built it",
        ],
        answer: 3,
        explanationAr: "فرق منفصلة تنتج حدودًا منفصلة؛ صمم لفرقك الحقيقية.",
        explanationEn:
          "Separate teams produce separate boundaries; design for your real teams.",
      },
      {
        questionAr: "قيمة ADR الأساسية؟",
        questionEn: "The core value of an ADR?",
        optionsAr: [
          "إلزام الفريق بقرار أبدي",
          "توثيق سياق القرار وبدائله وعواقبه لمن يراجعه لاحقًا",
          "استبدال الشيفرة والاختبارات",
          "إخفاء القرارات عن الفريق",
        ],
        optionsEn: [
          "Binding the team to an eternal decision",
          "Documenting decision context, alternatives, and consequences for later reviewers",
          "Replacing code and tests",
          "Hiding decisions from the team",
        ],
        answer: 1,
        explanationAr: "قرار موثق يُراجع بسياقه؛ بلا سجل يُعكس جهلًا بأسبابه.",
        explanationEn:
          "A documented decision is reviewed in context; without a record it is reversed in ignorance.",
      },
      {
        questionAr:
          "معالجة إشعارات بذروات حمل حادة ولا حاجة لرد فوري. النمط الأنسب؟",
        questionEn:
          "Notification processing with sharp load peaks and no need for instant reply. Best-fit style?",
        optionsAr: [
          "نداءات متسلسلة متزامنة فقط",
          "طبقي بلا أي طابور",
          "حدثي بطوابير يمتص الذروات غير متزامنًا",
          "واجهة MVC وحدها",
        ],
        optionsEn: [
          "Only synchronous sequential calls",
          "Layered with no queue at all",
          "Event-driven with queues absorbing peaks asynchronously",
          "MVC interface alone",
        ],
        answer: 2,
        explanationAr: "الفصل الزمني بالطوابير يمتص الذروة ويحمي بقية النظام.",
        explanationEn:
          "Time decoupling via queues absorbs peaks and protects the rest of the system.",
      },
    ],
  },
];
