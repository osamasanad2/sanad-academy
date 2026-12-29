import type { CourseLesson } from "@/data/course-types";

export const patternsUnit1Lessons: CourseLesson[] = [
  {
    slug: "why-patterns-coupling-cohesion",
    titleAr:
      "لماذا أنماط التصميم (Design Patterns)؟ الاقتران (Coupling) والتماسك (Cohesion) من الصفر",
    titleEn: "Why design patterns? Coupling and cohesion from zero",
    summaryAr:
      "مدخل كورس أنماط التصميم في هندسة البرمجيات: ما النمط ولماذا لا نعيد اختراع الحلول، وكيف تقيس الاقتران والتماسك في كودك، ولماذا البرمجة لواجهة (Interface) لا لتنفيذ، بمثال إشعارات يتحول من فوضى شروط إلى تصميم نظيف.",
    summaryEn:
      "Entry to the Design Patterns course in software engineering: what a pattern is and why we stop reinventing solutions, how to judge coupling and cohesion in your code, and why program to an interface, through a notifications example that turns from conditional chaos into clean design.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns",
    prerequisitesAr: [
      "لا متطلب سابق في هذا الموضوع؛ يكفي أساسيات Python: دوال وكلاسات وقوائم.",
    ],
    prerequisitesEn: [
      "No prerequisite in this topic; basic Python (functions, classes, lists) is enough.",
    ],
    objectivesAr: [
      "تعريف نمط التصميم ومتى يفيد ومتى يضر.",
      "قياس الاقتران والتماسك في كلاس حقيقي.",
      "البرمجة لواجهة بدل تنفيذ ملموس.",
      "تفضيل التركيب على الوراثة (Composition over Inheritance).",
      "قراءة مخطط كلاسات بسيط وفهم العلاقات.",
    ],
    objectivesEn: [
      "Define a design pattern and when it helps or hurts.",
      "Judge coupling and cohesion in a real class.",
      "Program to an interface, not a concrete implementation.",
      "Prefer composition over inheritance.",
      "Read a simple class diagram and its relationships.",
    ],
    explanationAr: [
      "نمط التصميم (Design Pattern) حل مجرّب لمشكلة تصميم تتكرر: له اسم وسياق ومشكلة وحل وعواقب. قيمته الكبرى لغة مشتركة؛ حين تقول «هذا Observer» يفهم فريقك البنية كلها بكلمة. الأنماط ليست كودًا تنسخه بل شكل علاقات تكيّفه.",
      "الاقتران (Coupling) مدى معرفة جزء بتفاصيل جزء آخر: اقتران عالٍ يعني أن تغييرًا صغيرًا يكسر أماكن كثيرة. التماسك (Cohesion) مدى ترابط مسؤوليات الكلاس الواحد: تماسك عالٍ يعني سببًا واحدًا للتغيير. الهدف الدائم: اقتران منخفض وتماسك عالٍ.",
      "مبدأ «برمج لواجهة لا لتنفيذ» (Program to an Interface): اعتمد على عقد صغير (دالة send مثلًا) لا على كلاس بعينه، فيمكنك تبديل التنفيذ دون لمس المستدعي. في Python الواجهة غالبًا بروتوكول (Protocol) أو مجرد اتفاق على أسماء الدوال (Duck Typing).",
      "فضّل التركيب على الوراثة: الوراثة تربطك بكلاس أب بكل تفاصيله وتجمّد العلاقة وقت الكتابة، بينما التركيب (احتواء كائن آخر واستدعاؤه) يبدّل السلوك وقت التشغيل. أغلب أنماط هذا الكورس تركيب متنكر في أسماء مختلفة.",
    ],
    explanationEn: [
      "A design pattern is a proven solution to a recurring design problem: it has a name, context, problem, solution, and consequences. Its greatest value is shared language; saying 'this is an Observer' tells your team the whole structure in one word. Patterns are not code to copy but shapes of relationships to adapt.",
      "Coupling is how much one part knows about another's details: high coupling means a small change breaks many places. Cohesion is how related one class's responsibilities are: high cohesion means one reason to change. The permanent goal: low coupling, high cohesion.",
      "Program to an interface, not an implementation: depend on a small contract (a send method, say), not a specific class, so implementations swap without touching callers. In Python an interface is often a Protocol or simply agreed method names (duck typing).",
      "Prefer composition over inheritance: inheritance binds you to a parent class with all its details and freezes the relationship at writing time, while composition (holding another object and calling it) swaps behavior at runtime. Most patterns in this course are composition in different costumes.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما أنماط التصميم؟",
          en: "From zero, no background 1: What are design patterns?",
        },
        paragraphs: {
          ar: [
            "حلول مجربة لمشكلات تتكرر في تصميم الكود، نتعلمها بأمثلة Python صغيرة تعمل فورًا.",
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة في موضوعه: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "Proven solutions to recurring code-design problems, learned through small runnable Python examples.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز أدواتك خطوة بخطوة",
          en: "From zero, no background 2: Set up your tools step by step",
        },
        paragraphs: {
          ar: [
            "ثبّت Python 3.11+ من python.org وتحقق بـ python3 --version، ثم أنشئ مجلدًا لتمارين الكورس.",
            "ثبّت Python 3.11+ من python.org وتحقق بـ python3 --version، ثم أنشئ مجلدًا لتمارين الكورس.",
          ],
          en: [
            "Install Python 3.11+ from python.org, verify with python3 --version, and create a folder for course exercises.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي",
          en: "From zero, no background 3: Your first practical success",
        },
        paragraphs: {
          ar: [
            "ستشغّل أول مثال في هذا الدرس وترى نتيجته بعينك قبل أي نظرية.",
            "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار.",
          ],
          en: [
            "You will run this lesson's first example and see its result before any theory.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero, no background 4: The order through to advanced",
        },
        paragraphs: {
          ar: [
            "نبدأ بمبادئ SOLID ثم أنماط الإنشاء فالبنية فالسلوك، ونختم بمشروع يجمعها. كل نمط يبدأ بمثال سهل ثم يتعمق.",
            "نبدأ بمبادئ SOLID ثم أنماط الإنشاء فالبنية فالسلوك، ونختم بمشروع يجمعها. كل نمط يبدأ بمثال سهل ثم يتعمق.",
          ],
          en: [
            "We start with SOLID, then creational, structural, and behavioral patterns, ending with a combined project. Every pattern starts easy, then deepens.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نعرّف كلاسًا اسمه EmailSender؛ الكلاس قالب لصنع كائنات. (2) دالة send داخل الكلاس تستقبل الرسالة msg. (3) تطبع الرسالة مسبوقة بكلمة Email. (4) سطر فارغ للفصل البصري فقط. (5) نصنع كائنًا فعليًا من القالب ونسميه sender. (6) نستدعي send على الكائن فتطبع الرسالة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Define a class EmailSender; a class is a template for objects. (2) Method send inside the class receives the message msg. (3) Prints the message prefixed with Email. (4) Blank line for visual separation only. (5) Create a real object from the template, named sender. (6) Call send on the object; it prints the message.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class EmailSender:\n    def send(self, msg):\n        print('Email:', msg)\n\nsender = EmailSender()\nsender.send('Welcome!')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Email: Welcome!",
        },
      },
      {
        title: {
          ar: "من فوضى الشروط إلى واجهة واحدة",
          en: "From conditional chaos to one interface",
        },
        paragraphs: {
          ar: [
            "الكود السيئ الشائع: دالة notify مليئة بـif لكل قناة، وكل قناة جديدة تعدّل الدالة وتخاطر بكسر القديم. هذا اقتران عالٍ: الدالة تعرف كل التفاصيل.",
            "الحل: كل قناة كلاس صغير له send، ودالة notify تستقبل أي كائن له send. إضافة قناة جديدة = كلاس جديد، صفر تعديل في notify. هذا قلب فكرة الأنماط كلها.",
          ],
          en: [
            "The common bad code: a notify function full of ifs per channel; every new channel edits the function and risks breaking old ones. That is high coupling: the function knows every detail.",
            "The fix: each channel is a small class with send, and notify accepts any object with send. A new channel means a new class, zero edits to notify. This is the heart of every pattern.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Email:\n    def send(self, msg): print('Email:', msg)\nclass Sms:\n    def send(self, msg): print('SMS:', msg)\n\ndef notify(channel, msg):\n    channel.send(msg)\n\nnotify(Email(), 'Order shipped')\nnotify(Sms(), 'Order shipped')",
          explanation: {
            ar: "قناتان بواجهة واحدة ودالة لا تعرف نوع القناة.",
            en: "Two channels, one interface, a function that does not know the channel type.",
          },
          expectedOutput: "Email: Order shipped\nSMS: Order shipped",
        },
        table: {
          title: {
            ar: "قرار: هل أحتاج نمطًا هنا؟",
            en: "Decision: do I need a pattern here?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كود يعمل ولا يتغير",
                "لا نمط",
                "النمط يضيف تعقيدًا بلا عائد",
              ],
              cellsEn: [
                "Working code that never changes",
                "No pattern",
                "A pattern adds complexity with no payoff",
              ],
            },
            {
              cellsAr: [
                "شروط if تتكاثر مع كل نوع جديد",
                "واجهة + تركيب",
                "إضافة بلا تعديل",
              ],
              cellsEn: [
                "If-chains grow with each new type",
                "Interface + composition",
                "Extend without editing",
              ],
            },
            {
              cellsAr: [
                "نسخ ولصق متكرر لنفس الشكل",
                "نمط مسمى",
                "لغة مشتركة وحل مجرب",
              ],
              cellsEn: [
                "Same shape copy-pasted repeatedly",
                "A named pattern",
                "Shared language, proven solution",
              ],
            },
            {
              cellsAr: [
                "فريق لا يعرف النمط بعد",
                "بسّط ووثّق",
                "وضوح الفريق قبل الأناقة",
              ],
              cellsEn: [
                "Team does not know the pattern yet",
                "Simplify and document",
                "Team clarity before elegance",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تركيب بدل وراثة: سلوك يتبدل وقت التشغيل",
          en: "Composition over inheritance: behavior swapped at runtime",
        },
        paragraphs: {
          ar: [
            "لو ورثنا كل قناة من كلاس أب ضخم لارتبطنا بتفاصيله. بالتركيب يحتوي كائن الإشعارات على قناة ويبدّلها متى شاء، حتى أثناء التشغيل.",
            "لاحظ أن Notifier لا يعرف Email ولا Sms؛ يعرف فقط أن القناة لها send. هذا هو الاقتران المنخفض عمليًا، وهو ما ستقيسه في كل درس قادم.",
          ],
          en: [
            "Inheriting every channel from a huge parent binds us to its details. With composition, a notifier holds a channel and swaps it anytime, even at runtime.",
            "Notice Notifier knows neither Email nor Sms; only that a channel has send. That is low coupling in practice, and what you will measure in every coming lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Notifier:\n    def __init__(self, channel):\n        self.channel = channel\n    def alert(self, msg):\n        self.channel.send(msg)\n\nclass Push:\n    def send(self, msg): print('Push:', msg)\n\nn = Notifier(Push())\nn.alert('Sale today')",
          explanation: {
            ar: "Notifier يركّب قناة ويبدّلها دون أن يعرف نوعها.",
            en: "Notifier composes a channel and swaps it without knowing its type.",
          },
          expectedOutput: "Push: Sale today",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ المشكلة قبل النمط",
            en: "Tip: name the problem before the pattern",
          },
          body: {
            ar: "لا تبدأ بـ«أريد استخدام Singleton» بل بـ«أحتاج نسخة واحدة لأن...». النمط جواب، والمشكلة هي السؤال؛ من يعكس الترتيب يبني تعقيدًا.",
            en: "Do not start with 'I want a Singleton' but with 'I need one instance because...'. A pattern is an answer; the problem is the question. Reversing them builds complexity.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمط لكل شيء",
          en: "Mistake: a pattern for everything",
        },
        body: {
          ar: "تطبيق الأنماط استعراضًا يحوّل كودًا بسيطًا إلى متاهة كلاسات. النمط يبرر نفسه بألم حقيقي متكرر فقط.",
          en: "Applying patterns for show turns simple code into a maze of classes. A pattern justifies itself only by real recurring pain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة عميقة",
          en: "Mistake: deep inheritance",
        },
        body: {
          ar: "سلسلة وراثة من خمس طبقات تجعل أي تغيير مغامرة. ركّب سلوكًا من قطع صغيرة بدل توريثه.",
          en: "A five-layer inheritance chain makes any change an adventure. Compose behavior from small pieces instead of inheriting it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلاس يعرف كل شيء",
          en: "Mistake: a god class",
        },
        body: {
          ar: "كلاس يدير الطلبات والدفع والبريد والتقارير تماسكه منعدم ويتغير كل يوم. قسّمه بمسؤولية واحدة لكل كلاس.",
          en: "A class handling orders, payment, email, and reports has zero cohesion and changes daily. Split it: one responsibility per class.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قناة ثالثة بلا تعديل",
          en: "Exercise: a third channel, no edits",
        },
        prompt: {
          ar: "أضف قناة WhatsApp بنفس واجهة send واستدعها عبر notify دون تعديل notify.",
          en: "Add a WhatsApp channel with the same send interface and call it through notify without editing notify.",
        },
        requirements: {
          ar: ["كلاس جديد فقط.", "notify كما هي حرفيًا."],
          en: ["A new class only.", "notify unchanged, literally."],
        },
        hint: {
          ar: "انسخ شكل Sms وغيّر الاسم والنص.",
          en: "Copy the Sms shape; change name and text.",
        },
        solution: {
          language: "python",
          code: "class WhatsApp:\n    def send(self, msg): print('WhatsApp:', msg)\n\ndef notify(channel, msg):\n    channel.send(msg)\n\nnotify(WhatsApp(), 'Your code is 1234')",
          explanation: {
            ar: "قناة جديدة دخلت النظام دون لمس الكود القديم.",
            en: "A new channel entered the system without touching old code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف الاقتران",
          en: "Exercise: spot the coupling",
        },
        prompt: {
          ar: "اكتب دالة checkout تستقبل وسيلة دفع لها pay(amount) وتطبع النتيجة، وجرّبها بوسيلتين.",
          en: "Write checkout accepting a payment method with pay(amount), print the result, and try two methods.",
        },
        requirements: {
          ar: ["وسيلتا دفع مختلفتان.", "checkout لا تعرف نوعيهما."],
          en: [
            "Two different payment methods.",
            "checkout knows neither type.",
          ],
        },
        hint: {
          ar: "نفس فكرة notify لكن باسم pay.",
          en: "Same idea as notify, named pay.",
        },
        solution: {
          language: "python",
          code: "class Card:\n    def pay(self, amount): print('Card paid', amount)\nclass Cash:\n    def pay(self, amount): print('Cash paid', amount)\n\ndef checkout(method, amount):\n    method.pay(amount)\n\ncheckout(Card(), 250)\ncheckout(Cash(), 80)",
          explanation: {
            ar: "واجهة pay واحدة ووسيلتان تتبادلان بحرية.",
            en: "One pay interface, two freely interchangeable methods.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النمط حل مجرب مسمى لمشكلة متكررة، ولغة مشتركة للفريق.",
      "اقتران منخفض وتماسك عالٍ هو الهدف الدائم.",
      "برمج لواجهة صغيرة لا لتنفيذ ملموس.",
      "التركيب يبدّل السلوك وقت التشغيل؛ الوراثة تجمّده.",
      "لا نمط بلا ألم حقيقي متكرر.",
    ],
    takeawaysEn: [
      "A pattern is a named, proven solution to a recurring problem and shared team language.",
      "Low coupling and high cohesion is the permanent goal.",
      "Program to a small interface, not a concrete implementation.",
      "Composition swaps behavior at runtime; inheritance freezes it.",
      "No pattern without real recurring pain.",
    ],
    glossary: [
      {
        term: "Design Pattern",
        termAr: "نمط تصميم",
        definition: {
          ar: "حل مجرب مسمى لمشكلة تصميم متكررة.",
          en: "A named, proven solution to a recurring design problem.",
        },
      },
      {
        term: "Coupling",
        termAr: "اقتران",
        definition: {
          ar: "مدى معرفة جزء بتفاصيل جزء آخر.",
          en: "How much one part knows about another's details.",
        },
      },
      {
        term: "Cohesion",
        termAr: "تماسك",
        definition: {
          ar: "مدى ترابط مسؤوليات الكلاس الواحد.",
          en: "How related one class's responsibilities are.",
        },
      },
      {
        term: "Interface",
        termAr: "واجهة",
        definition: {
          ar: "عقد صغير من الدوال يعتمد عليه المستدعي.",
          en: "A small contract of methods callers depend on.",
        },
      },
      {
        term: "Composition",
        termAr: "تركيب",
        definition: {
          ar: "احتواء كائن آخر واستدعاؤه بدل وراثته.",
          en: "Holding another object and calling it instead of inheriting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Notifier:\n    def __init__(self, channel):\n        self.channel = channel\n    def alert(self, msg):\n        self.channel.send(msg)\n\nclass Push:\n    def send(self, msg): print('Push:', msg)\n\nn = Notifier(Push())\nn.alert('Sale today')",
    quiz: [
      {
        questionAr:
          "دالة notify فيها if لكل قناة وكل قناة جديدة تعدّلها. التشخيص؟",
        questionEn:
          "notify has an if per channel and each new channel edits it. Diagnosis?",
        optionsAr: [
          "اقتران عالٍ: الدالة تعرف كل التفاصيل",
          "تماسك عالٍ ممتاز",
          "المشكلة في Python نفسها",
          "نحتاج وراثة أعمق",
        ],
        optionsEn: [
          "High coupling: the function knows every detail",
          "Excellent high cohesion",
          "The problem is Python itself",
          "We need deeper inheritance",
        ],
        answer: 0,
        explanationAr:
          "معرفة الدالة بكل قناة تجعل كل إضافة تعديلًا خطرًا؛ الواجهة والتركيب يحلانها.",
        explanationEn:
          "Knowing every channel makes each addition a risky edit; interface plus composition fixes it.",
      },
      {
        questionAr: "ما أكبر قيمة عملية لاسم النمط داخل فريق؟",
        questionEn:
          "What is the biggest practical value of a pattern's name in a team?",
        optionsAr: [
          "يزيد سرعة التشغيل",
          "لغة مشتركة تختصر البنية كلها بكلمة",
          "يلغي الحاجة للاختبار",
          "يقلل عدد الأسطر دائمًا",
        ],
        optionsEn: [
          "It speeds up execution",
          "Shared language compressing the whole structure into one word",
          "It removes the need for tests",
          "It always reduces line count",
        ],
        answer: 1,
        explanationAr: "الاسم ينقل السياق والحل والعواقب فورًا لمن يعرف النمط.",
        explanationEn:
          "The name instantly conveys context, solution, and consequences to those who know it.",
      },
      {
        questionAr: "تريد تبديل سلوك كائن أثناء التشغيل. الأنسب؟",
        questionEn:
          "You want to swap an object's behavior at runtime. Best fit?",
        optionsAr: [
          "وراثة من كلاس أب جديد",
          "نسخ الكلاس وتعديله",
          "التركيب: احتواء كائن سلوك وتبديله",
          "متغيرات عالمية",
        ],
        optionsEn: [
          "Inherit from a new parent",
          "Copy the class and edit it",
          "Composition: hold a behavior object and swap it",
          "Global variables",
        ],
        answer: 2,
        explanationAr: "الوراثة ثابتة وقت الكتابة؛ التركيب يبدّل وقت التشغيل.",
        explanationEn:
          "Inheritance is fixed at writing time; composition swaps at runtime.",
      },
      {
        questionAr: "كود بسيط يعمل ولا يتغير منذ سنة. إضافة نمط معقد؟",
        questionEn:
          "Simple code works and has not changed in a year. Add a complex pattern?",
        optionsAr: [
          "نعم، الأنماط دائمًا أفضل",
          "نعم إن كان النمط مشهورًا",
          "نعم لتقليل الاختبارات",
          "لا؛ النمط بلا ألم متكرر تعقيد مجاني",
        ],
        optionsEn: [
          "Yes, patterns are always better",
          "Yes if the pattern is famous",
          "Yes to reduce tests",
          "No; a pattern without recurring pain is free complexity",
        ],
        answer: 3,
        explanationAr: "النمط يبرر نفسه بمشكلة حقيقية متكررة فقط.",
        explanationEn:
          "A pattern justifies itself only by a real recurring problem.",
      },
    ],
  },
  {
    slug: "solid-principles",
    titleAr: "مبادئ SOLID الخمسة: قواعد التصميم التي تقف خلف كل نمط",
    titleEn: "The five SOLID principles: the design rules behind every pattern",
    summaryAr:
      "المسؤولية الواحدة، الفتح للإضافة والإغلاق للتعديل، استبدال ليسكوف، فصل الواجهات، وعكس الاعتماد — خمسة مبادئ بأمثلة Python قبل/بعد، وهي البوصلة التي تحكم اختيار أي نمط لاحقًا.",
    summaryEn:
      "Single responsibility, open/closed, Liskov substitution, interface segregation, and dependency inversion—five principles with before/after Python examples, and the compass governing every later pattern choice.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/SOLID",
    prerequisitesAr: [
      "الدرس السابق: لماذا أنماط التصميم (Design Patterns)؟ الاقتران (Coupling) والتماسك (Cohesion) من الصفر.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تطبيق المسؤولية الواحدة (SRP) على كلاس متضخم.",
      "تحقيق الفتح/الإغلاق (OCP) بواجهات بدل الشروط.",
      "كشف خرق ليسكوف (LSP) في وراثة خادعة.",
      "فصل واجهات صغيرة (ISP) بدل واجهة سمينة.",
      "عكس الاعتماد (DIP) بحقن الاعتماديات.",
    ],
    objectivesEn: [
      "Apply single responsibility (SRP) to a bloated class.",
      "Achieve open/closed (OCP) with interfaces instead of conditionals.",
      "Spot a Liskov (LSP) violation in deceptive inheritance.",
      "Segregate small interfaces (ISP) instead of a fat one.",
      "Invert dependencies (DIP) by injecting them.",
    ],
    explanationAr: [
      "SRP: للكلاس سبب واحد للتغيير. كلاس يحسب الفاتورة ويطبعها ويحفظها يتغير لثلاثة أسباب؛ قسّمه إلى حاسبة وطابعة ومخزن. الاختبار العملي: اشرح الكلاس بجملة بلا «و».",
      "OCP: مفتوح للإضافة مغلق للتعديل. كل if على نوع جديد خرق؛ الحل واجهة وأنواع جديدة تدخل دون لمس القديم، كما فعلت مع قنوات الإشعار في الدرس الأول.",
      "LSP: أي كلاس فرعي يجب أن يحل محل أبيه دون مفاجآت. مربع يرث مستطيلًا ويكسر توقعات العرض والارتفاع مثال كلاسيكي؛ الوراثة علاقة «هو» سلوكيًا لا شكليًا فقط. ISP يكمل الصورة: واجهات صغيرة متخصصة بدل واجهة سمينة تجبر الكلاسات على دوال لا تحتاجها.",
      "DIP: اعتمد على تجريد لا على تنفيذ، واحقن الاعتماد من الخارج بدل إنشائه بالداخل. هكذا يصبح الكود قابلًا للاختبار ببدائل وهمية وللتبديل دون جراحة.",
    ],
    explanationEn: [
      "SRP: a class has one reason to change. A class that calculates, prints, and saves an invoice changes for three reasons; split it into calculator, printer, and store. Practical test: describe the class in one sentence without 'and'.",
      "OCP: open for extension, closed for modification. Every if on a new type is a violation; the fix is an interface with new types entering without touching old code, as with notification channels in lesson one.",
      "LSP: any subclass must substitute its parent without surprises. A square inheriting a rectangle and breaking width/height expectations is the classic case; inheritance is behavioral 'is-a', not just shape. ISP completes the picture: small specialized interfaces instead of a fat one forcing unused methods.",
      "DIP: depend on abstractions, not implementations, and inject dependencies from outside instead of creating them inside. That makes code testable with fakes and swappable without surgery.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) كلاس فاتورة بمسؤولية واحدة: الحساب. (2) الباني يستقبل قائمة الأسعار items. (3) يحفظ القائمة داخل الكائن. (4) دالة total تحسب المجموع فقط. (5) sum تجمع كل الأسعار وتعيد الناتج. (6) سطر فارغ للفصل. (7) نصنع فاتورة بثلاثة أسعار. (8) نطبع المجموع: 175.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) An invoice class with one responsibility: calculation. (2) The constructor receives the price list items. (3) Stores the list inside the object. (4) Method total only computes the sum. (5) sum adds all prices and returns the result. (6) Blank line for separation. (7) Create an invoice with three prices. (8) Print the total: 175.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Invoice:\n    def __init__(self, items):\n        self.items = items\n    def total(self):\n        return sum(self.items)\n\ninv = Invoice([100, 50, 25])\nprint(inv.total())",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "175",
        },
      },
      {
        title: {
          ar: "SRP وOCP: تقسيم وإضافة بلا تعديل",
          en: "SRP and OCP: split, and extend without editing",
        },
        paragraphs: {
          ar: [
            "نفصل حساب الفاتورة عن طباعتها (SRP)، ونجعل الخصومات أنواعًا خلف واجهة واحدة (OCP): خصم جديد كلاس جديد لا تعديل في الحاسبة.",
            "لاحظ أن كل قطعة صغيرة قابلة للاختبار وحدها، وأن إضافة خصم موسمي لا تخاطر بكسر خصم النسبة.",
          ],
          en: [
            "We separate invoice calculation from printing (SRP) and make discounts types behind one interface (OCP): a new discount is a new class, not an edit to the calculator.",
            "Notice each small piece is testable alone, and adding a seasonal discount cannot break the percentage discount.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class PercentOff:\n    def apply(self, total): return total * 0.9\nclass FixedOff:\n    def apply(self, total): return total - 20\n\ndef final_price(total, discount):\n    return discount.apply(total)\n\nprint(final_price(200, PercentOff()))\nprint(final_price(200, FixedOff()))",
          explanation: {
            ar: "خصمان بواجهة واحدة وحاسبة لا تتغير عند إضافة ثالث.",
            en: "Two discounts, one interface, a calculator unchanged when a third arrives.",
          },
          expectedOutput: "180.0\n180",
        },
        table: {
          title: {
            ar: "قرار: أي مبدأ يُنتهك هنا؟",
            en: "Decision: which principle is violated here?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كلاس يتغير لأسباب كثيرة",
                "SRP",
                "قسّمه بمسؤولية لكل كلاس",
              ],
              cellsEn: [
                "Class changes for many reasons",
                "SRP",
                "Split: one responsibility each",
              ],
            },
            {
              cellsAr: [
                "if جديدة مع كل نوع",
                "OCP",
                "واجهة وأنواع تدخل بلا تعديل",
              ],
              cellsEn: [
                "New if for every type",
                "OCP",
                "Interface; types enter unedited",
              ],
            },
            {
              cellsAr: ["فرعي يكسر توقعات أبيه", "LSP", "الوراثة سلوك لا شكل"],
              cellsEn: [
                "Subclass breaks parent expectations",
                "LSP",
                "Inheritance is behavior, not shape",
              ],
            },
            {
              cellsAr: [
                "واجهة تجبر على دوال زائدة",
                "ISP",
                "واجهات صغيرة متخصصة",
              ],
              cellsEn: [
                "Interface forces unused methods",
                "ISP",
                "Small specialized interfaces",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "DIP: حقن الاعتماد بدل إنشائه بالداخل",
          en: "DIP: inject dependencies instead of creating them inside",
        },
        paragraphs: {
          ar: [
            "خدمة الطلبات التي تنشئ قاعدة بياناتها بنفسها لا تُختبر ولا تُبدّل. بحقن المخزن من الخارج نمرر مخزنًا حقيقيًا في الإنتاج ووهميًا في الاختبار.",
            "هذا هو أساس نمط حقن الاعتماديات الذي ستدرسه بعمق في درس لاحق، وهو تطبيق مباشر لعكس الاعتماد.",
          ],
          en: [
            "An order service creating its own database cannot be tested or swapped. Injecting the store from outside lets us pass a real store in production and a fake in tests.",
            "This is the foundation of dependency injection, studied deeply later, and a direct application of dependency inversion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class MemoryStore:\n    def __init__(self): self.data = []\n    def save(self, item): self.data.append(item)\n\nclass OrderService:\n    def __init__(self, store): self.store = store\n    def place(self, item):\n        self.store.save(item)\n        print('Saved:', item)\n\nservice = OrderService(MemoryStore())\nservice.place('book')",
          explanation: {
            ar: "الخدمة تستقبل مخزنها من الخارج فتُختبر وتُبدّل بحرية.",
            en: "The service receives its store from outside, so it tests and swaps freely.",
          },
          expectedOutput: "Saved: book",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: SOLID بوصلة لا قانون",
            en: "Tip: SOLID is a compass, not a law",
          },
          body: {
            ar: "المبادئ إرشادات توازن بينها؛ تطبيقها بحذافيرها في سكربت صغير تعقيد. اسأل دائمًا: ما التغيير المتوقع الذي أحمي نفسي منه؟",
            en: "The principles are guidelines to balance; applying them rigidly in a small script is complexity. Always ask: what expected change am I protecting against?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SRP تعني دالة واحدة",
          en: "Mistake: SRP means one method",
        },
        body: {
          ar: "المسؤولية سبب تغيير لا عدد دوال؛ كلاس بعشر دوال مترابطة قد يكون سليمًا.",
          en: "Responsibility means reason to change, not method count; ten related methods can be fine.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة للتشابه الشكلي",
          en: "Mistake: inheritance for shape similarity",
        },
        body: {
          ar: "مربع/مستطيل يبدو وراثة طبيعية ويكسر LSP سلوكيًا. اختبر الاستبدال لا الشكل.",
          en: "Square/rectangle looks like natural inheritance and breaks LSP behaviorally. Test substitution, not shape.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجريد لكل شيء",
          en: "Mistake: abstracting everything",
        },
        body: {
          ar: "واجهة لكل كلاس بلا بديل متوقع ضجيج. جرّد عند حدود التغيير الحقيقية.",
          en: "An interface per class with no expected alternative is noise. Abstract at real change boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: افصل الطباعة عن الحساب",
          en: "Exercise: separate printing from calculation",
        },
        prompt: {
          ar: "اكتب Invoice تحسب فقط وInvoicePrinter تطبع المجموع منسقًا.",
          en: "Write Invoice that only calculates and InvoicePrinter that prints the formatted total.",
        },
        requirements: {
          ar: ["كلاسان بمسؤولية لكل منهما.", "الطابعة تستقبل الفاتورة."],
          en: [
            "Two classes, one responsibility each.",
            "Printer receives the invoice.",
          ],
        },
        hint: {
          ar: "الطابعة تستدعي total ولا تحسب بنفسها.",
          en: "The printer calls total; it does not calculate.",
        },
        solution: {
          language: "python",
          code: "class Invoice:\n    def __init__(self, items): self.items = items\n    def total(self): return sum(self.items)\n\nclass InvoicePrinter:\n    def show(self, invoice):\n        print('Total:', invoice.total())\n\nInvoicePrinter().show(Invoice([40, 60]))",
          explanation: {
            ar: "حساب وطباعة منفصلان يتغير كل منهما وحده.",
            en: "Calculation and printing separated; each changes alone.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خصم جديد بلا تعديل",
          en: "Exercise: a new discount, no edits",
        },
        prompt: {
          ar: "أضف خصم BuyOneGetOne يخصم 50 ثابتة عبر نفس واجهة apply.",
          en: "Add a BuyOneGetOne discount subtracting a fixed 50 through the same apply interface.",
        },
        requirements: {
          ar: ["كلاس جديد فقط.", "final_price كما هي."],
          en: ["A new class only.", "final_price unchanged."],
        },
        hint: {
          ar: "انسخ FixedOff وغيّر القيمة.",
          en: "Copy FixedOff and change the value.",
        },
        solution: {
          language: "python",
          code: "class BuyOneGetOne:\n    def apply(self, total): return total - 50\n\ndef final_price(total, discount):\n    return discount.apply(total)\n\nprint(final_price(300, BuyOneGetOne()))",
          explanation: {
            ar: "OCP عمليًا: إضافة دون تعديل.",
            en: "OCP in practice: extension without modification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SRP: سبب واحد للتغيير لكل كلاس.",
      "OCP: إضافة بأنواع جديدة لا بتعديل القديم.",
      "LSP: الفرعي يحل محل الأب بلا مفاجآت.",
      "ISP: واجهات صغيرة متخصصة.",
      "DIP: اعتمد على تجريد واحقن من الخارج.",
    ],
    takeawaysEn: [
      "SRP: one reason to change per class.",
      "OCP: extend with new types, not by editing old code.",
      "LSP: subclasses substitute parents without surprises.",
      "ISP: small specialized interfaces.",
      "DIP: depend on abstractions, inject from outside.",
    ],
    glossary: [
      {
        term: "SOLID",
        termAr: "مبادئ سوليد",
        definition: {
          ar: "خمسة مبادئ لتصميم كائنات قابلة للتغيير.",
          en: "Five principles for changeable object design.",
        },
      },
      {
        term: "Single Responsibility",
        termAr: "المسؤولية الواحدة",
        definition: {
          ar: "سبب واحد فقط لتغيير الكلاس.",
          en: "Exactly one reason for a class to change.",
        },
      },
      {
        term: "Open/Closed",
        termAr: "الفتح والإغلاق",
        definition: {
          ar: "مفتوح للإضافة مغلق للتعديل.",
          en: "Open for extension, closed for modification.",
        },
      },
      {
        term: "Dependency Inversion",
        termAr: "عكس الاعتماد",
        definition: {
          ar: "الاعتماد على تجريد لا تنفيذ ملموس.",
          en: "Depending on abstractions, not concrete implementations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class MemoryStore:\n    def __init__(self): self.data = []\n    def save(self, item): self.data.append(item)\n\nclass OrderService:\n    def __init__(self, store): self.store = store\n    def place(self, item):\n        self.store.save(item)\n        print('Saved:', item)\n\nservice = OrderService(MemoryStore())\nservice.place('book')",
    quiz: [
      {
        questionAr:
          "كلاس يحسب الفاتورة ويطبعها ويحفظها في قاعدة البيانات. الخرق؟",
        questionEn:
          "A class calculates, prints, and saves the invoice. Violation?",
        optionsAr: [
          "LSP فقط",
          "SRP: ثلاثة أسباب للتغيير",
          "لا خرق إطلاقًا",
          "ISP فقط",
        ],
        optionsEn: [
          "Only LSP",
          "SRP: three reasons to change",
          "No violation at all",
          "Only ISP",
        ],
        answer: 1,
        explanationAr: "الحساب والطباعة والحفظ تتغير لأسباب مختلفة فتُفصل.",
        explanationEn:
          "Calculation, printing, and saving change for different reasons, so split them.",
      },
      {
        questionAr: "كل وسيلة دفع جديدة تتطلب if جديدة في checkout. الحل؟",
        questionEn: "Each new payment method needs a new if in checkout. Fix?",
        optionsAr: [
          "نسخ checkout لكل وسيلة",
          "متغير عالمي للنوع",
          "واجهة pay وأنواع تدخل بلا تعديل (OCP)",
          "حذف وسائل الدفع",
        ],
        optionsEn: [
          "Copy checkout per method",
          "A global type variable",
          "A pay interface; types enter unedited (OCP)",
          "Remove payment methods",
        ],
        answer: 2,
        explanationAr: "OCP: الإضافة بأنواع جديدة خلف واجهة ثابتة.",
        explanationEn: "OCP: extend with new types behind a stable interface.",
      },
      {
        questionAr: "كلاس فرعي يرمي استثناء في دالة أبيه الأساسية. الخرق؟",
        questionEn: "A subclass throws in its parent's core method. Violation?",
        optionsAr: ["SRP", "OCP", "لا خرق", "LSP: لا يحل محل أبيه بأمان"],
        optionsEn: [
          "SRP",
          "OCP",
          "No violation",
          "LSP: it cannot safely substitute its parent",
        ],
        answer: 3,
        explanationAr: "الاستبدال الآمن قلب LSP؛ الاستثناء المفاجئ يكسره.",
        explanationEn:
          "Safe substitution is the heart of LSP; a surprise exception breaks it.",
      },
      {
        questionAr: "خدمة تنشئ قاعدة بياناتها داخلها فلا تُختبر. الإصلاح؟",
        questionEn:
          "A service creates its database inside and cannot be tested. Fix?",
        optionsAr: [
          "حقن المخزن من الخارج (DIP)",
          "جعل القاعدة عالمية",
          "حذف الاختبارات",
          "نسخ الخدمة للاختبار",
        ],
        optionsEn: [
          "Inject the store from outside (DIP)",
          "Make the database global",
          "Delete the tests",
          "Copy the service for tests",
        ],
        answer: 0,
        explanationAr: "الحقن يسمح ببديل وهمي في الاختبار وحقيقي في الإنتاج.",
        explanationEn:
          "Injection allows a fake in tests and the real store in production.",
      },
    ],
  },
  {
    slug: "singleton-pattern",
    titleAr: "نمط المفرد (Singleton): نسخة واحدة فقط — ومتى يكون فخًا",
    titleEn: "Singleton pattern: exactly one instance—and when it is a trap",
    summaryAr:
      "إعدادات التطبيق وسجل الأحداث ومجمع الاتصالات تحتاج نسخة واحدة مشتركة. تتعلم تنفيذ Singleton في Python بثلاث طرق، ومخاطره على الاختبار والتزامن، والبديل الأفضل غالبًا: حقن نسخة واحدة بدل فرضها عالميًا.",
    summaryEn:
      "App settings, loggers, and connection pools need one shared instance. You learn three Python Singleton implementations, its risks for testing and concurrency, and the usually better alternative: injecting one instance instead of forcing it globally.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/singleton",
    prerequisitesAr: [
      "الدرس السابق: مبادئ SOLID الخمسة: قواعد التصميم التي تقف خلف كل نمط.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تنفيذ Singleton بـ__new__ في Python.",
      "تنفيذه بوحدة (Module) وهي الطريقة الأبسط.",
      "شرح خطر الحالة العالمية على الاختبارات.",
      "حماية الإنشاء من خيوط متزامنة (Thread Safety).",
      "اختيار الحقن بدل Singleton عند الإمكان.",
    ],
    objectivesEn: [
      "Implement Singleton with __new__ in Python.",
      "Implement it with a module, the simplest way.",
      "Explain global state's danger to tests.",
      "Guard creation against concurrent threads.",
      "Choose injection over Singleton when possible.",
    ],
    explanationAr: [
      "Singleton يضمن نسخة واحدة من كلاس ونقطة وصول عالمية لها. يناسب ما هو واحد بطبيعته: إعدادات محملة مرة، سجل يكتب في ملف واحد، مجمع اتصالات محدود.",
      "في Python أبسط تنفيذ وحدة (Module): الوحدة تُحمّل مرة واحدة، فكائن على مستواها نسخة وحيدة طبيعيًا. تنفيذ __new__ يخزن النسخة الأولى ويعيدها دائمًا، لكنه يخفي الاعتماد ويصعّب الاستبدال في الاختبار.",
      "الخطر الحقيقي حالة عالمية قابلة للتعديل: اختبارات تلوث بعضها، وترتيب تنفيذ يغير النتائج، وخيوط تتسابق على الإنشاء. لهذا يسميه كثيرون ضد-نمط (Anti-Pattern) عند إساءة استخدامه.",
      "البديل المهني: أنشئ نسخة واحدة في نقطة تركيب التطبيق واحقنها حيث تحتاج. تحصل على الوحدة دون عالمية، وتستبدلها بوهمية في الاختبار بسطر واحد.",
    ],
    explanationEn: [
      "Singleton guarantees one instance of a class and a global access point to it. It fits what is inherently single: settings loaded once, a logger writing one file, a bounded connection pool.",
      "In Python the simplest implementation is a module: modules load once, so a module-level object is naturally unique. The __new__ implementation stores the first instance and always returns it, but hides the dependency and complicates test substitution.",
      "The real danger is mutable global state: tests polluting each other, execution order changing results, threads racing to create. That is why many call it an anti-pattern when misused.",
      "The professional alternative: create one instance at the application's composition root and inject it where needed. You get uniqueness without globality, and swap in a fake for tests in one line.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) كلاس الإعدادات Settings. (2) متغير كلاس يحفظ النسخة الوحيدة، يبدأ فارغًا. (3) __new__ تُستدعى قبل إنشاء الكائن وتتحكم فيه. (4) إن لم توجد نسخة بعد... (5) ننشئها مرة واحدة ونحفظها. (6) نعيد النسخة المحفوظة دائمًا. (7) سطر فارغ للفصل. (8) طلب أول للنسخة. (9) طلب ثانٍ للنسخة. (10) is تتحقق أنهما نفس الكائن: True.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) The Settings class. (2) Class variable holding the single instance, starts empty. (3) __new__ runs before object creation and controls it. (4) If no instance exists yet... (5) Create it once and store it. (6) Always return the stored instance. (7) Blank line for separation. (8) First request for the instance. (9) Second request. (10) is checks they are the same object: True.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Settings:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n        return cls._instance\n\na = Settings()\nb = Settings()\nprint(a is b)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "True",
        },
      },
      {
        title: {
          ar: "الطريقة الأبسط: وحدة Python",
          en: "The simplest way: a Python module",
        },
        paragraphs: {
          ar: [
            "وحدة تُستورد مرة واحدة مهما تكرر الاستيراد، فإعدادات على مستوى الوحدة Singleton طبيعي بلا أي حيل. هذا ما تفعله مكتبات كثيرة فعليًا.",
            "المثال يحاكي وحدة إعدادات بقاموس واحد مشترك: كل من يستورد يرى نفس القيم، وتعديلها يظهر للجميع — قوة وخطر في آن.",
          ],
          en: [
            "A module is imported once no matter how often it is imported, so module-level settings are a natural Singleton with no tricks. Many libraries actually do this.",
            "The example simulates a settings module with one shared dict: every importer sees the same values, and edits appear to everyone—power and danger at once.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# settings.py: تُحمّل مرة واحدة فقط\nsettings = {'theme': 'dark', 'lang': 'ar'}\n\ndef show():\n    print(settings['theme'], settings['lang'])\n\nshow()\nsettings['theme'] = 'light'\nshow()",
          explanation: {
            ar: "قاموس واحد مشترك يراه الجميع ويتأثر بتعديل أي طرف.",
            en: "One shared dict everyone sees, affected by anyone's edit.",
          },
          expectedOutput: "dark ar\nlight ar",
        },
        table: {
          title: {
            ar: "قرار: Singleton أم حقن؟",
            en: "Decision: Singleton or injection?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["إعدادات قراءة فقط", "وحدة Python", "بساطة بلا حيل"],
              cellsEn: [
                "Read-only settings",
                "Python module",
                "Simplicity, no tricks",
              ],
            },
            {
              cellsAr: ["خدمة تُختبر بوهمي", "حقن نسخة واحدة", "استبدال بسطر"],
              cellsEn: [
                "Service tested with a fake",
                "Inject one instance",
                "One-line substitution",
              ],
            },
            {
              cellsAr: [
                "مورد عتادي واحد فعلًا",
                "Singleton محمي",
                "الوحدة فيزيائية",
              ],
              cellsEn: [
                "Truly one hardware resource",
                "Guarded Singleton",
                "Uniqueness is physical",
              ],
            },
            {
              cellsAr: [
                "حالة تتغير كثيرًا",
                "لا Singleton",
                "تلوث اختبارات وخيوط",
              ],
              cellsEn: [
                "Frequently changing state",
                "No Singleton",
                "Test and thread pollution",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "البديل الأفضل: نسخة واحدة محقونة",
          en: "The better alternative: one injected instance",
        },
        paragraphs: {
          ar: [
            "ننشئ السجل مرة في بداية التطبيق ونمرره للخدمات. الوحدة محفوظة، لكن الاعتماد ظاهر في الباني وقابل للاستبدال بوهمي صامت في الاختبارات.",
            "قارن: لا متغير عالمي، لا __new__ سحرية، وكل خدمة تعلن حاجتها صراحة. هذا DIP من الدرس السابق يهزم Singleton في أغلب الحالات.",
          ],
          en: [
            "We create the logger once at startup and pass it to services. Uniqueness is kept, but the dependency is visible in constructors and swappable with a silent fake in tests.",
            "Compare: no global, no magical __new__, every service declares its need explicitly. This is DIP from the previous lesson beating Singleton in most cases.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Logger:\n    def log(self, msg): print('[log]', msg)\n\nclass OrderService:\n    def __init__(self, logger): self.logger = logger\n    def place(self, item):\n        self.logger.log('order: ' + item)\n\nlogger = Logger()  # نسخة واحدة تُحقن\nOrderService(logger).place('book')\nOrderService(logger).place('pen')",
          explanation: {
            ar: "سجل واحد محقون في خدمتين دون أي حالة عالمية.",
            en: "One logger injected into two services with no global state.",
          },
          expectedOutput: "[log] order: book\n[log] order: pen",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: الخيوط تتسابق",
            en: "Warning: threads race",
          },
          body: {
            ar: "خيطان قد يجدان _instance فارغة معًا فينشئان نسختين. في كود متزامن احمِ الإنشاء بقفل (Lock) أو أنشئ النسخة عند بدء التطبيق قبل أي خيط.",
            en: "Two threads may both find _instance empty and create two instances. In concurrent code guard creation with a Lock, or create the instance at startup before any thread.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Singleton لكل شيء",
          en: "Mistake: Singleton for everything",
        },
        body: {
          ar: "تحويل كل خدمة إلى عالمية يخفي الاعتماديات ويجعل النظام كتلة واحدة لا تُختبر.",
          en: "Making every service global hides dependencies and turns the system into one untestable block.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة عالمية متغيرة",
          en: "Mistake: mutable global state",
        },
        body: {
          ar: "قيم تتغير من أماكن كثيرة تجعل تتبع الأخطاء كابوسًا وترتيب الاختبارات مؤثرًا.",
          en: "Values changed from many places make debugging a nightmare and test order matter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان التزامن",
          en: "Mistake: forgetting concurrency",
        },
        body: {
          ar: "إنشاء غير محمي في خيوط قد ينتج نسختين بصمت ويكسر فرضية الوحدة.",
          en: "Unguarded creation in threads can silently produce two instances, breaking uniqueness.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّاد زيارات وحيد",
          en: "Exercise: a single visit counter",
        },
        prompt: {
          ar: "نفّذ Counter بـ__new__ يزيد عدّادًا مشتركًا واثبت أن نسختين تتشاركانه.",
          en: "Implement Counter with __new__ increasing a shared count; prove two references share it.",
        },
        requirements: {
          ar: ["__new__ تحفظ النسخة.", "زيادة من مرجع تظهر في الآخر."],
          en: [
            "__new__ stores the instance.",
            "Increment via one reference shows in the other.",
          ],
        },
        hint: {
          ar: "العدّاد متغير على النسخة نفسها.",
          en: "The count lives on the instance itself.",
        },
        solution: {
          language: "python",
          code: "class Counter:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.count = 0\n        return cls._instance\n    def hit(self):\n        self.count += 1\n        return self.count\n\na, b = Counter(), Counter()\nprint(a.hit(), b.hit())",
          explanation: {
            ar: "مرجعان وعدّاد واحد يصل إلى 2.",
            en: "Two references, one counter reaching 2.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حوّله إلى حقن",
          en: "Exercise: convert it to injection",
        },
        prompt: {
          ar: "أعد كتابة العدّاد كلاسًا عاديًا يُنشأ مرة ويُحقن في دالتين.",
          en: "Rewrite the counter as a plain class created once and injected into two functions.",
        },
        requirements: {
          ar: ["لا __new__ ولا عالمية.", "نسخة واحدة تمرر صراحة."],
          en: ["No __new__, no global.", "One instance passed explicitly."],
        },
        hint: {
          ar: "أنشئه في الأعلى ومرره وسيطًا.",
          en: "Create it at the top and pass it as an argument.",
        },
        solution: {
          language: "python",
          code: "class Counter:\n    def __init__(self): self.count = 0\n    def hit(self):\n        self.count += 1\n        return self.count\n\ndef visit(counter): print('visit', counter.hit())\n\nshared = Counter()\nvisit(shared)\nvisit(shared)",
          explanation: {
            ar: "نفس الوحدة بلا سحر واعتماد ظاهر.",
            en: "Same uniqueness, no magic, visible dependency.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Singleton: نسخة واحدة ونقطة وصول عالمية.",
      "وحدة Python أبسط تنفيذ طبيعي.",
      "الحالة العالمية المتغيرة تلوث الاختبارات والخيوط.",
      "احمِ الإنشاء بقفل عند التزامن.",
      "غالبًا: نسخة واحدة محقونة أفضل.",
    ],
    takeawaysEn: [
      "Singleton: one instance, global access point.",
      "A Python module is the simplest natural implementation.",
      "Mutable global state pollutes tests and threads.",
      "Guard creation with a lock under concurrency.",
      "Usually: one injected instance is better.",
    ],
    glossary: [
      {
        term: "Singleton",
        termAr: "المفرد",
        definition: {
          ar: "نمط يضمن نسخة واحدة من كلاس.",
          en: "Pattern guaranteeing one instance of a class.",
        },
      },
      {
        term: "Global State",
        termAr: "حالة عالمية",
        definition: {
          ar: "بيانات مشتركة يصلها الجميع ويعدلها.",
          en: "Shared data everyone can reach and modify.",
        },
      },
      {
        term: "Thread Safety",
        termAr: "أمان الخيوط",
        definition: {
          ar: "صحة الكود عند تشغيل خيوط متزامنة.",
          en: "Correctness under concurrent threads.",
        },
      },
      {
        term: "Anti-Pattern",
        termAr: "ضد-نمط",
        definition: {
          ar: "حل شائع يضر أكثر مما ينفع.",
          en: "A common solution that harms more than helps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Logger:\n    def log(self, msg): print('[log]', msg)\n\nclass OrderService:\n    def __init__(self, logger): self.logger = logger\n    def place(self, item):\n        self.logger.log('order: ' + item)\n\nlogger = Logger()  # نسخة واحدة تُحقن\nOrderService(logger).place('book')\nOrderService(logger).place('pen')",
    quiz: [
      {
        questionAr:
          "اختبارات تنجح منفردة وتفشل مجتمعة بعد اعتماد Singleton متغير. السبب الأرجح؟",
        questionEn:
          "Tests pass alone, fail together after a mutable Singleton. Likely cause?",
        optionsAr: [
          "Python بطيئة",
          "الاختبارات كثيرة",
          "حالة عالمية تلوث الاختبارات بترتيبها",
          "الشاشة صغيرة",
        ],
        optionsEn: [
          "Python is slow",
          "Too many tests",
          "Global state polluting tests by order",
          "The screen is small",
        ],
        answer: 2,
        explanationAr:
          "الحالة المشتركة المتغيرة تجعل كل اختبار يؤثر في التالي.",
        explanationEn: "Shared mutable state makes each test affect the next.",
      },
      {
        questionAr: "أبسط Singleton طبيعي في Python؟",
        questionEn: "The simplest natural Singleton in Python?",
        optionsAr: [
          "وراثة عميقة",
          "متغيرات في كل دالة",
          "نسخ الملف",
          "كائن على مستوى وحدة تُحمّل مرة",
        ],
        optionsEn: [
          "Deep inheritance",
          "Variables in every function",
          "Copying the file",
          "A module-level object loaded once",
        ],
        answer: 3,
        explanationAr: "الوحدات تُحمّل مرة واحدة فكائناتها وحيدة طبيعيًا.",
        explanationEn:
          "Modules load once, so their objects are naturally unique.",
      },
      {
        questionAr: "خدمة تحتاج سجلًا واحدًا وتُختبر بوهمي. الأنسب؟",
        questionEn:
          "A service needs one logger and is tested with a fake. Best fit?",
        optionsAr: [
          "إنشاء نسخة واحدة وحقنها",
          "Singleton عالمي متغير",
          "سجل جديد كل استدعاء",
          "حذف السجل",
        ],
        optionsEn: [
          "Create one instance and inject it",
          "Mutable global Singleton",
          "New logger per call",
          "Remove logging",
        ],
        answer: 0,
        explanationAr: "الحقن يحفظ الوحدة ويتيح الاستبدال في الاختبار.",
        explanationEn:
          "Injection keeps uniqueness and allows test substitution.",
      },
      {
        questionAr: "خيطان أنشآ نسختين من Singleton. الإصلاح؟",
        questionEn: "Two threads created two Singleton instances. Fix?",
        optionsAr: [
          "إعادة تشغيل الخادم",
          "قفل حول الإنشاء أو إنشاء مبكر",
          "تجاهل الأمر",
          "نسخة ثالثة",
        ],
        optionsEn: [
          "Restart the server",
          "A lock around creation, or eager creation",
          "Ignore it",
          "A third instance",
        ],
        answer: 1,
        explanationAr: "سباق الإنشاء يُحسم بقفل أو بإنشاء قبل الخيوط.",
        explanationEn:
          "The creation race is settled by a lock or creating before threads.",
      },
    ],
  },
  {
    slug: "factory-method-pattern",
    titleAr: "نمط المصنع (Factory Method): إنشاء الكائنات دون معرفة كلاساتها",
    titleEn:
      "Factory Method pattern: creating objects without knowing their classes",
    summaryAr:
      "حين يتكاثر إنشاء الكائنات بشروط على النوع في كل مكان، يركّز المصنع قرار الإنشاء في مكان واحد. تتعلم المصنع البسيط وFactory Method الحقيقي بسجل أنواع قابل للإضافة دون تعديل.",
    summaryEn:
      "When object creation with type conditionals spreads everywhere, a factory centralizes the creation decision. You learn the simple factory and true Factory Method with a type registry extensible without edits.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/factory-method",
    prerequisitesAr: [
      "الدرس السابق: نمط المفرد (Singleton): نسخة واحدة فقط — ومتى يكون فخًا.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "كشف ألم الإنشاء المبعثر بالشروط.",
      "بناء مصنع بسيط بدالة واحدة.",
      "بناء سجل أنواع (Registry) يضاف إليه بلا تعديل.",
      "التمييز بين Simple Factory وFactory Method.",
      "معالجة نوع مجهول بخطأ واضح.",
    ],
    objectivesEn: [
      "Spot the pain of scattered conditional creation.",
      "Build a simple factory in one function.",
      "Build a type registry extended without edits.",
      "Distinguish Simple Factory from Factory Method.",
      "Handle unknown types with a clear error.",
    ],
    explanationAr: [
      "المشكلة: كل مكان يحتاج وسيلة دفع يكتب if على النوع وينشئ الكلاس بنفسه. نوع جديد يعني تعديل كل الأماكن ونسيان بعضها حتمًا.",
      "المصنع البسيط (Simple Factory) دالة واحدة تستقبل اسم النوع وتعيد الكائن المناسب؛ قرار الإنشاء صار في مكان واحد والمستدعون يعرفون الواجهة فقط.",
      "Factory Method الحقيقي عند GoF: كلاس أب يعرّف خطوات العمل ويترك إنشاء المنتج لدالة تتجاوزها الكلاسات الفرعية. في Python اليومي سجل الأنواع (Registry) بقاموس من الاسم إلى الكلاس أنظف وأكثر مرونة.",
      "المصنع يخفي الكلاسات الملموسة خلف واجهة، فيتحقق OCP: نوع جديد يُسجَّل ولا يُعدَّل المصنع. وثمنه طبقة إضافية لا تبررها إلا أنواع تتكاثر فعلًا.",
    ],
    explanationEn: [
      "The problem: every place needing a payment method writes an if on type and constructs the class itself. A new type means editing every place, inevitably forgetting some.",
      "A Simple Factory is one function receiving a type name and returning the right object; the creation decision lives in one place and callers know only the interface.",
      "True GoF Factory Method: a parent class defines workflow steps and leaves product creation to a method subclasses override. In everyday Python, a type registry—a dict from name to class—is cleaner and more flexible.",
      "The factory hides concrete classes behind an interface, achieving OCP: a new type registers without editing the factory. Its cost is an extra layer justified only by types that truly multiply.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) كلاس دفع بالبطاقة. (2) دالته pay تطبع المبلغ. (3) كلاس دفع نقدي. (4) دالته pay بنفس الواجهة. (5) سطر فارغ. (6) دالة المصنع تستقبل نوع الدفع. (7) إن كان بطاقة نعيد كائن Card. (8) وإلا نعيد كائن Cash. (9) سطر فارغ. (10) نطلب من المصنع وندفع فورًا دون معرفة الكلاس.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Card payment class. (2) Its pay prints the amount. (3) Cash payment class. (4) Its pay has the same interface. (5) Blank line. (6) Factory function receives the payment kind. (7) If card, return a Card object. (8) Otherwise return a Cash object. (9) Blank line. (10) Ask the factory and pay immediately, class unknown.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self, amount): print('Card', amount)\nclass Cash:\n    def pay(self, amount): print('Cash', amount)\n\ndef make_payment(kind):\n    if kind == 'card': return Card()\n    return Cash()\n\nmake_payment('card').pay(100)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Card 100",
        },
      },
      {
        title: {
          ar: "سجل أنواع: إضافة بلا تعديل",
          en: "Type registry: extend without editing",
        },
        paragraphs: {
          ar: [
            "قاموس يربط الاسم بالكلاس، ودالة تسجيل تضيف أنواعًا جديدة من خارج المصنع حتى من إضافات (Plugins). المصنع نفسه لا يتغير أبدًا.",
            "لاحظ أن المستدعي يطلب بالاسم ويحصل على واجهة pay؛ الكلاسات الملموسة تفصيل داخلي للمصنع والسجل.",
          ],
          en: [
            "A dict maps names to classes, and a register function adds new types from outside the factory, even from plugins. The factory itself never changes.",
            "Notice the caller asks by name and receives the pay interface; concrete classes are an internal detail of factory and registry.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Card:\n    def pay(self, amount): print('Card', amount)\nclass Wallet:\n    def pay(self, amount): print('Wallet', amount)\n\nregistry = {'card': Card}\ndef register(name, cls): registry[name] = cls\ndef make_payment(kind):\n    return registry[kind]()\n\nregister('wallet', Wallet)\nmake_payment('wallet').pay(75)",
          explanation: {
            ar: "نوع جديد سُجّل من الخارج وعمل دون تعديل المصنع.",
            en: "A new type registered from outside works without editing the factory.",
          },
          expectedOutput: "Wallet 75",
        },
        table: {
          title: {
            ar: "قرار: أي شكل مصنع؟",
            en: "Decision: which factory shape?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["نوعان ثابتان", "دالة بسيطة", "أقل تعقيد يكفي"],
              cellsEn: [
                "Two fixed types",
                "Simple function",
                "Least complexity suffices",
              ],
            },
            {
              cellsAr: [
                "أنواع تتكاثر وإضافات",
                "سجل Registry",
                "تسجيل بلا تعديل",
              ],
              cellsEn: [
                "Multiplying types, plugins",
                "Registry",
                "Register without editing",
              ],
            },
            {
              cellsAr: ["سير عمل موروث", "Factory Method", "الأب يثبت الخطوات"],
              cellsEn: [
                "Inherited workflow",
                "Factory Method",
                "Parent fixes the steps",
              ],
            },
            {
              cellsAr: ["كلاس واحد دائمًا", "لا مصنع", "إنشاء مباشر أوضح"],
              cellsEn: [
                "Always one class",
                "No factory",
                "Direct creation is clearer",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Factory Method: خطوات ثابتة ومنتج يتغير",
          en: "Factory Method: fixed steps, varying product",
        },
        paragraphs: {
          ar: [
            "كلاس أب يعرّف سير العمل (إنشاء ثم استخدام) ويترك دالة الإنشاء للفرعيين. كل فرعي يقرر منتجه، والسير لا يتغير.",
            "هذا شكل GoF الأصلي؛ في Python نستخدمه حين يرتبط الإنشاء بسير عمل موروث، والسجل حين يكون الإنشاء قرارًا مستقلًا.",
          ],
          en: [
            "A parent class defines the workflow (create then use) and leaves the creation method to subclasses. Each subclass decides its product; the workflow is unchanged.",
            "This is the original GoF shape; in Python we use it when creation ties to an inherited workflow, and the registry when creation is an independent decision.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Dialog:\n    def create_button(self): raise NotImplementedError\n    def render(self):\n        button = self.create_button()\n        print('Rendering', button)\n\nclass WebDialog(Dialog):\n    def create_button(self): return 'HTML button'\nclass MobileDialog(Dialog):\n    def create_button(self): return 'Touch button'\n\nWebDialog().render()\nMobileDialog().render()",
          explanation: {
            ar: "سير render واحد ومنتج يقرره كل فرعي.",
            en: "One render workflow; each subclass decides the product.",
          },
          expectedOutput: "Rendering HTML button\nRendering Touch button",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطأ واضح لنوع مجهول",
            en: "Tip: a clear error for unknown types",
          },
          body: {
            ar: "المصنع الذي يعيد None بصمت ينقل الخطأ بعيدًا عن سببه. ارفع ValueError باسم النوع المجهول فورًا ليُصلح عند المصدر.",
            en: "A factory silently returning None moves the error far from its cause. Raise ValueError naming the unknown type immediately so it is fixed at the source.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصنع يعيد None",
          en: "Mistake: factory returns None",
        },
        body: {
          ar: "المستدعي ينفجر لاحقًا بعيدًا عن الخطأ الحقيقي. ارفع استثناء واضحًا فورًا.",
          en: "The caller explodes later, far from the real error. Raise a clear exception immediately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصنع لكل كلاس",
          en: "Mistake: a factory per class",
        },
        body: {
          ar: "مصانع لا تخفي قرارًا ولا تتغير ضجيج. المصنع يبرره تكاثر الأنواع.",
          en: "Factories hiding no decision and never changing are noise. Multiplying types justify a factory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسريب الكلاس الملموس",
          en: "Mistake: leaking the concrete class",
        },
        body: {
          ar: "إن فحص المستدعي نوع الكائن بـisinstance ضاع هدف الإخفاء. اعتمد على الواجهة.",
          en: "If callers isinstance-check the object, hiding is lost. Depend on the interface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنع أشكال",
          en: "Exercise: shape factory",
        },
        prompt: {
          ar: "مصنع يعيد Circle أو Square لهما area() بحسب الاسم، وخطأ واضح لاسم مجهول.",
          en: "A factory returning Circle or Square with area() by name, clear error for unknown names.",
        },
        requirements: {
          ar: ["سجل أو شروط مركزة.", "ValueError لاسم مجهول."],
          en: [
            "Registry or centralized conditionals.",
            "ValueError for unknown names.",
          ],
        },
        hint: {
          ar: "قاموس من الاسم إلى الكلاس.",
          en: "A dict from name to class.",
        },
        solution: {
          language: "python",
          code: "class Circle:\n    def area(self): return 3.14 * 2 * 2\nclass Square:\n    def area(self): return 3 * 3\n\nshapes = {'circle': Circle, 'square': Square}\ndef make_shape(name):\n    if name not in shapes:\n        raise ValueError('unknown shape: ' + name)\n    return shapes[name]()\n\nprint(make_shape('circle').area())\nprint(make_shape('square').area())",
          explanation: {
            ar: "إنشاء مركزي وواجهة area واحدة وخطأ واضح.",
            en: "Centralized creation, one area interface, clear error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجّل نوعًا جديدًا",
          en: "Exercise: register a new type",
        },
        prompt: {
          ar: "أضف Triangle إلى سجل الأشكال من خارج المصنع دون تعديله.",
          en: "Add Triangle to the shape registry from outside without editing the factory.",
        },
        requirements: {
          ar: ["تسجيل خارجي فقط.", "area تعمل عبر المصنع."],
          en: [
            "External registration only.",
            "area works through the factory.",
          ],
        },
        hint: {
          ar: "shapes['triangle'] = Triangle",
          en: "shapes['triangle'] = Triangle",
        },
        solution: {
          language: "python",
          code: "class Triangle:\n    def area(self): return 4 * 3 / 2\n\nshapes = {}\ndef make_shape(name): return shapes[name]()\nshapes['triangle'] = Triangle\nprint(make_shape('triangle').area())",
          explanation: {
            ar: "نوع جديد دخل بالتسجيل لا بالتعديل.",
            en: "A new type entered by registration, not editing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصنع يركّز قرار الإنشاء في مكان واحد.",
      "المستدعي يعرف الواجهة لا الكلاس الملموس.",
      "السجل يضيف أنواعًا بلا تعديل المصنع.",
      "Factory Method يثبت سيرًا ويترك المنتج للفرعيين.",
      "نوع مجهول = خطأ واضح فورًا.",
    ],
    takeawaysEn: [
      "A factory centralizes the creation decision in one place.",
      "Callers know the interface, not the concrete class.",
      "A registry adds types without editing the factory.",
      "Factory Method fixes a workflow, leaving the product to subclasses.",
      "Unknown type means a clear error immediately.",
    ],
    glossary: [
      {
        term: "Factory Method",
        termAr: "طريقة المصنع",
        definition: {
          ar: "دالة إنشاء تتجاوزها الكلاسات الفرعية.",
          en: "A creation method subclasses override.",
        },
      },
      {
        term: "Registry",
        termAr: "سجل الأنواع",
        definition: {
          ar: "قاموس يربط الأسماء بالكلاسات القابلة للإنشاء.",
          en: "A dict mapping names to creatable classes.",
        },
      },
      {
        term: "Concrete Class",
        termAr: "كلاس ملموس",
        definition: {
          ar: "تنفيذ فعلي محدد خلف واجهة.",
          en: "A specific actual implementation behind an interface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Dialog:\n    def create_button(self): raise NotImplementedError\n    def render(self):\n        button = self.create_button()\n        print('Rendering', button)\n\nclass WebDialog(Dialog):\n    def create_button(self): return 'HTML button'\nclass MobileDialog(Dialog):\n    def create_button(self): return 'Touch button'\n\nWebDialog().render()\nMobileDialog().render()",
    quiz: [
      {
        questionAr: "إنشاء وسائل دفع بشروط مبعثرة في عشرة أماكن. الحل؟",
        questionEn:
          "Payment creation with conditionals scattered in ten places. Fix?",
        optionsAr: [
          "نسخ الشروط بدقة أكبر",
          "حذف وسائل الدفع",
          "متغير عالمي",
          "مصنع مركزي يقرر الإنشاء وحده",
        ],
        optionsEn: [
          "Copy conditionals more carefully",
          "Remove payment methods",
          "A global variable",
          "A central factory deciding creation alone",
        ],
        answer: 3,
        explanationAr: "تركيز القرار يجعل النوع الجديد تعديلًا واحدًا أو تسجيلًا.",
        explanationEn:
          "Centralizing the decision makes a new type one edit or a registration.",
      },
      {
        questionAr: "إضافات خارجية يجب أن تضيف أنواع دفع دون لمس كودك. الأنسب؟",
        questionEn:
          "External plugins must add payment types without touching your code. Best fit?",
        optionsAr: [
          "سجل أنواع بدالة تسجيل",
          "شروط if أطول",
          "وراثة من كلاسك",
          "تعديل المصنع كل مرة",
        ],
        optionsEn: [
          "A type registry with a register function",
          "Longer if-chains",
          "Inheriting your class",
          "Editing the factory each time",
        ],
        answer: 0,
        explanationAr: "التسجيل الخارجي يحقق OCP كاملًا.",
        explanationEn: "External registration achieves full OCP.",
      },
      {
        questionAr: "مصنع يعيد None لنوع مجهول فينفجر المستدعي لاحقًا. الإصلاح؟",
        questionEn:
          "A factory returns None for unknown types; callers explode later. Fix?",
        optionsAr: [
          "إعادة كائن فارغ",
          "رفع ValueError واضح فورًا",
          "تجاهل الخطأ",
          "طباعة تحذير فقط",
        ],
        optionsEn: [
          "Return an empty object",
          "Raise a clear ValueError immediately",
          "Ignore the error",
          "Only print a warning",
        ],
        answer: 1,
        explanationAr: "الخطأ عند مصدره أرخص تشخيصًا وإصلاحًا.",
        explanationEn:
          "An error at its source is cheapest to diagnose and fix.",
      },
      {
        questionAr: "سير عمل ثابت ومنتج يختلف بكل فرعي. النمط؟",
        questionEn: "Fixed workflow, product differs per subclass. Pattern?",
        optionsAr: ["Singleton", "Proxy", "Factory Method", "Observer"],
        optionsEn: ["Singleton", "Proxy", "Factory Method", "Observer"],
        answer: 2,
        explanationAr: "الأب يثبت الخطوات والفرعي يقرر المنتج.",
        explanationEn: "The parent fixes steps; subclasses decide the product.",
      },
    ],
  },
  {
    slug: "abstract-factory-pattern",
    titleAr: "المصنع المجرد (Abstract Factory): عائلات منتجات متناسقة",
    titleEn: "Abstract Factory: families of consistent products",
    summaryAr:
      "حين تحتاج مجموعة كائنات متناسقة معًا — واجهة ويب أو جوال، قاعدة بيانات وطابور وكاش لمزود سحابي — يضمن المصنع المجرد ألا تخلط عائلتين. تتعلم بناء عائلتين وتبديلهما بسطر واحد.",
    summaryEn:
      "When you need a consistent set of objects together—web or mobile UI, a cloud provider's database, queue, and cache—Abstract Factory guarantees you never mix families. You build two families and swap them in one line.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/abstract-factory",
    prerequisitesAr: [
      "الدرس السابق: نمط المصنع (Factory Method): إنشاء الكائنات دون معرفة كلاساتها.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تمييز عائلة منتجات عن منتج واحد.",
      "بناء مصنع مجرد بعائلتين كاملتين.",
      "ضمان تناسق العائلة ومنع الخلط.",
      "تبديل العائلة كلها بسطر واحد.",
      "معرفة ثمن إضافة منتج جديد للعائلة.",
    ],
    objectivesEn: [
      "Distinguish a product family from a single product.",
      "Build an abstract factory with two complete families.",
      "Guarantee family consistency and prevent mixing.",
      "Swap the whole family in one line.",
      "Know the cost of adding a new product to the family.",
    ],
    explanationAr: [
      "Factory Method يصنع منتجًا واحدًا؛ Abstract Factory يصنع عائلة متناسقة: زر ونافذة وقائمة بأسلوب ويب، أو نفسها بأسلوب جوال. الخلط بين العائلتين واجهة مشوهة أو نظام لا يعمل.",
      "المصنع المجرد واجهة فيها دالة إنشاء لكل منتج في العائلة، وكل عائلة مصنع ملموس ينفذها كلها. المستدعي يختار المصنع مرة ويطلب المنتجات دون معرفة كلاساتها.",
      "القوة في التبديل الكلي: تغيير سطر اختيار المصنع ينقل النظام كله من عائلة لأخرى، كالانتقال من مزود سحابي لآخر أو من وضع فاتح لداكن بمكونات كاملة.",
      "الثمن: إضافة منتج جديد للعائلة (منزلق مثلًا) تعدّل واجهة المصنع وكل مصانعه. النمط يبرر نفسه حين تستقر منتجات العائلة وتتكاثر العائلات.",
    ],
    explanationEn: [
      "Factory Method creates one product; Abstract Factory creates a consistent family: button, window, and menu in web style, or the same in mobile style. Mixing families means a deformed UI or a broken system.",
      "The abstract factory is an interface with a creation method per family product, and each family is a concrete factory implementing them all. Callers choose the factory once and request products without knowing their classes.",
      "The power is total swapping: changing the factory-choice line moves the whole system between families, like switching cloud providers or light/dark component sets.",
      "The cost: adding a new product to the family (a slider, say) edits the factory interface and every factory. The pattern pays when family products are stable and families multiply.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) زر بأسلوب الويب. (2) دالة رسمه draw. (3) نافذة بأسلوب الويب. (4) دالة رسمها بنفس الاسم. (5) سطر فارغ. (6) مصنع عائلة الويب. (7) يصنع زر الويب. (8) يصنع نافذة الويب. (9) سطر فارغ. (10) نختار المصنع مرة واحدة. (11) نطلب زرًا ونرسمه دون معرفة كلاسه. (12) نطلب نافذة من نفس العائلة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) A web-style button. (2) Its draw method. (3) A web-style window. (4) Its draw method, same name. (5) Blank line. (6) The web family factory. (7) Creates the web button. (8) Creates the web window. (9) Blank line. (10) Choose the factory once. (11) Request a button and draw it, class unknown. (12) Request a window from the same family.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class WebButton:\n    def draw(self): print('Web button')\nclass WebWindow:\n    def draw(self): print('Web window')\n\nclass WebFactory:\n    def button(self): return WebButton()\n    def window(self): return WebWindow()\n\nfactory = WebFactory()\nfactory.button().draw()\nfactory.window().draw()",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Web button\nWeb window",
        },
      },
      {
        title: {
          ar: "عائلتان وتبديل بسطر واحد",
          en: "Two families, swapped in one line",
        },
        paragraphs: {
          ar: [
            "نضيف عائلة الجوال بمصنعها الكامل، ودالة بناء الواجهة تستقبل أي مصنع. تبديل العائلة تغيير وسيط واحد، والمنتجات متناسقة دائمًا لأنها من مصنع واحد.",
            "لاحظ أن build_ui لا تعرف Web ولا Mobile؛ تعرف فقط أن المصنع له button وwindow.",
          ],
          en: [
            "We add the mobile family with its complete factory, and the UI builder accepts any factory. Swapping families is one argument change, and products are always consistent because they come from one factory.",
            "Notice build_ui knows neither Web nor Mobile; only that the factory has button and window.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class MobileButton:\n    def draw(self): print('Touch button')\nclass MobileWindow:\n    def draw(self): print('Touch window')\nclass MobileFactory:\n    def button(self): return MobileButton()\n    def window(self): return MobileWindow()\n\ndef build_ui(factory):\n    factory.window().draw()\n    factory.button().draw()\n\nbuild_ui(MobileFactory())",
          explanation: {
            ar: "واجهة جوال كاملة من مصنع واحد متناسق.",
            en: "A complete mobile UI from one consistent factory.",
          },
          expectedOutput: "Touch window\nTouch button",
        },
        table: {
          title: {
            ar: "قرار: مصنع مجرد أم طريقة مصنع؟",
            en: "Decision: Abstract Factory or Factory Method?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منتج واحد يتغير نوعه",
                "Factory Method",
                "عائلة واحدة لا تحتاج",
              ],
              cellsEn: [
                "One product varying in type",
                "Factory Method",
                "No family needed",
              ],
            },
            {
              cellsAr: [
                "مجموعة متناسقة معًا",
                "Abstract Factory",
                "منع خلط العائلات",
              ],
              cellsEn: [
                "A consistent set together",
                "Abstract Factory",
                "Prevent family mixing",
              ],
            },
            {
              cellsAr: [
                "منتجات العائلة تتغير كثيرًا",
                "تجنب المجرد",
                "كل منتج يعدّل كل المصانع",
              ],
              cellsEn: [
                "Family products change often",
                "Avoid abstract",
                "Each product edits all factories",
              ],
            },
            {
              cellsAr: [
                "عائلات تتكاثر ومنتجات ثابتة",
                "Abstract Factory",
                "عائلة جديدة مصنع جديد",
              ],
              cellsEn: [
                "Families multiply, products stable",
                "Abstract Factory",
                "New family, new factory",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عائلة سحابية: قاعدة وطابور وكاش",
          en: "A cloud family: database, queue, and cache",
        },
        paragraphs: {
          ar: [
            "نفس الفكرة خارج الواجهات: كل مزود سحابي عائلة (قاعدة، طابور، كاش) تعمل معًا. المصنع يمنع خلط قاعدة مزود بطابور آخر بلا قصد.",
            "في الاختبار مصنع وهمي بعائلة ذاكرة سريعة، وفي الإنتاج مصنع المزود الحقيقي؛ كود التطبيق لا يتغير.",
          ],
          en: [
            "Same idea beyond UIs: each cloud provider is a family (database, queue, cache) working together. The factory prevents accidentally mixing one provider's database with another's queue.",
            "In tests, a fake factory with a fast in-memory family; in production, the real provider factory; application code unchanged.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class MemoryDb:\n    def save(self, x): print('memory save', x)\nclass MemoryQueue:\n    def push(self, x): print('memory queue', x)\nclass MemoryFactory:\n    def db(self): return MemoryDb()\n    def queue(self): return MemoryQueue()\n\nfactory = MemoryFactory()\nfactory.db().save('order')\nfactory.queue().push('email')",
          explanation: {
            ar: "عائلة ذاكرة للاختبار تحل محل عائلة سحابية كاملة.",
            en: "An in-memory test family replacing a whole cloud family.",
          },
          expectedOutput: "memory save order\nmemory queue email",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختر المصنع في نقطة واحدة",
            en: "Tip: choose the factory in one place",
          },
          body: {
            ar: "قرار العائلة يُتخذ مرة عند بدء التطبيق ويُحقن المصنع بعدها. اختيار مبعثر في كل مكان يعيد خطر الخلط الذي جاء النمط لمنعه.",
            en: "The family decision is made once at startup and the factory injected afterward. Scattered choice reintroduces the mixing risk the pattern exists to prevent.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط العائلات يدويًا",
          en: "Mistake: mixing families manually",
        },
        body: {
          ar: "إنشاء زر ويب ونافذة جوال مباشرة يكسر التناسق. اطلب دائمًا من مصنع واحد.",
          en: "Directly creating a web button and mobile window breaks consistency. Always request from one factory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عائلة بمنتج واحد",
          en: "Mistake: a family of one product",
        },
        body: {
          ar: "مصنع مجرد لمنتج وحيد تعقيد؛ Factory Method يكفي.",
          en: "An abstract factory for a single product is complexity; Factory Method suffices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافة منتجات بلا حساب",
          en: "Mistake: adding products carelessly",
        },
        body: {
          ar: "كل منتج جديد يعدّل كل المصانع؛ تأكد من استقرار العائلة أولًا.",
          en: "Each new product edits every factory; ensure family stability first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عائلة داكنة",
          en: "Exercise: a dark family",
        },
        prompt: {
          ar: "ابنِ DarkFactory بزر ونافذة داكنين واستخدمها مع build_ui.",
          en: "Build DarkFactory with dark button and window; use it with build_ui.",
        },
        requirements: {
          ar: ["مصنع كامل بمنتجين.", "build_ui دون تعديل."],
          en: ["Complete factory, two products.", "build_ui unedited."],
        },
        hint: {
          ar: "انسخ شكل MobileFactory وغيّر النصوص.",
          en: "Copy MobileFactory's shape; change texts.",
        },
        solution: {
          language: "python",
          code: "class DarkButton:\n    def draw(self): print('Dark button')\nclass DarkWindow:\n    def draw(self): print('Dark window')\nclass DarkFactory:\n    def button(self): return DarkButton()\n    def window(self): return DarkWindow()\n\ndef build_ui(factory):\n    factory.window().draw()\n    factory.button().draw()\n\nbuild_ui(DarkFactory())",
          explanation: {
            ar: "عائلة ثالثة دخلت دون لمس بناء الواجهة.",
            en: "A third family entered without touching UI building.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصنع تقارير",
          en: "Exercise: a report factory",
        },
        prompt: {
          ar: "عائلة تقارير PDF: عنوان وجدول، وعائلة نصية بنفس الواجهة، وبدّل بينهما.",
          en: "A PDF report family: title and table; a text family with the same interface; swap between them.",
        },
        requirements: {
          ar: ["مصنعان كاملان.", "دالة بناء واحدة."],
          en: ["Two complete factories.", "One builder function."],
        },
        hint: {
          ar: "كل منتج له draw تطبع وصفه.",
          en: "Each product has draw printing its description.",
        },
        solution: {
          language: "python",
          code: "class PdfTitle:\n    def draw(self): print('[PDF title]')\nclass PdfTable:\n    def draw(self): print('[PDF table]')\nclass PdfFactory:\n    def title(self): return PdfTitle()\n    def table(self): return PdfTable()\nclass TextTitle:\n    def draw(self): print('TITLE')\nclass TextTable:\n    def draw(self): print('a | b')\nclass TextFactory:\n    def title(self): return TextTitle()\n    def table(self): return TextTable()\n\ndef build(factory):\n    factory.title().draw()\n    factory.table().draw()\n\nbuild(PdfFactory())\nbuild(TextFactory())",
          explanation: {
            ar: "تقريران متناسقان بتبديل مصنع واحد.",
            en: "Two consistent reports by swapping one factory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصنع المجرد يصنع عائلة متناسقة لا منتجًا.",
      "كل عائلة مصنع ملموس كامل.",
      "التبديل الكلي بسطر اختيار واحد.",
      "منتج جديد للعائلة يعدّل كل المصانع.",
      "اختر المصنع مرة واحقنه.",
    ],
    takeawaysEn: [
      "Abstract Factory creates a consistent family, not one product.",
      "Each family is a complete concrete factory.",
      "Total swapping via one choice line.",
      "A new family product edits every factory.",
      "Choose the factory once and inject it.",
    ],
    glossary: [
      {
        term: "Abstract Factory",
        termAr: "المصنع المجرد",
        definition: {
          ar: "واجهة إنشاء عائلة منتجات متناسقة.",
          en: "Interface creating a consistent product family.",
        },
      },
      {
        term: "Product Family",
        termAr: "عائلة منتجات",
        definition: {
          ar: "مجموعة منتجات مصممة للعمل معًا.",
          en: "A set of products designed to work together.",
        },
      },
      {
        term: "Consistency",
        termAr: "تناسق",
        definition: {
          ar: "انتماء كل المنتجات لعائلة واحدة.",
          en: "All products belonging to one family.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class MemoryDb:\n    def save(self, x): print('memory save', x)\nclass MemoryQueue:\n    def push(self, x): print('memory queue', x)\nclass MemoryFactory:\n    def db(self): return MemoryDb()\n    def queue(self): return MemoryQueue()\n\nfactory = MemoryFactory()\nfactory.db().save('order')\nfactory.queue().push('email')",
    quiz: [
      {
        questionAr: "زر ويب مع نافذة جوال في واجهة واحدة. المشكلة والحل؟",
        questionEn:
          "A web button with a mobile window in one UI. Problem and fix?",
        optionsAr: [
          "خلط عائلات؛ مصنع مجرد واحد يطلب منه الكل",
          "لا مشكلة",
          "ألوان فقط",
          "حذف النافذة",
        ],
        optionsEn: [
          "Family mixing; request everything from one abstract factory",
          "No problem",
          "Only colors",
          "Remove the window",
        ],
        answer: 0,
        explanationAr: "التناسق يضمنه طلب كل المنتجات من مصنع عائلة واحد.",
        explanationEn:
          "Consistency is guaranteed by requesting all products from one family factory.",
      },
      {
        questionAr: "منتج واحد فقط يتغير نوعه. الأنسب؟",
        questionEn: "Only one product varies in type. Best fit?",
        optionsAr: [
          "Abstract Factory دائمًا",
          "Factory Method لا مصنع مجرد",
          "Singleton",
          "Proxy",
        ],
        optionsEn: [
          "Abstract Factory always",
          "Factory Method, not Abstract Factory",
          "Singleton",
          "Proxy",
        ],
        answer: 1,
        explanationAr: "العائلة شرط المصنع المجرد؛ منتج وحيد أبسط.",
        explanationEn:
          "A family is the abstract factory's condition; one product is simpler.",
      },
      {
        questionAr: "إضافة منزلق لعائلة واجهة فيها خمسة مصانع. الثمن؟",
        questionEn: "Adding a slider to a UI family with five factories. Cost?",
        optionsAr: [
          "لا ثمن",
          "سطر واحد",
          "تعديل الواجهة والمصانع الخمسة كلها",
          "حذف مصنع",
        ],
        optionsEn: [
          "No cost",
          "One line",
          "Editing the interface and all five factories",
          "Deleting a factory",
        ],
        answer: 2,
        explanationAr: "منتج جديد للعائلة يمس كل مصانعها؛ استقرار العائلة شرط.",
        explanationEn:
          "A new family product touches every factory; family stability is required.",
      },
      {
        questionAr: "الانتقال من مزود سحابي لآخر بكل خدماته. النمط؟",
        questionEn: "Switching cloud providers with all services. Pattern?",
        optionsAr: [
          "Observer",
          "Iterator",
          "Memento",
          "Abstract Factory بعائلة لكل مزود",
        ],
        optionsEn: [
          "Observer",
          "Iterator",
          "Memento",
          "Abstract Factory with a family per provider",
        ],
        answer: 3,
        explanationAr: "قاعدة وطابور وكاش عائلة متناسقة لكل مزود.",
        explanationEn:
          "Database, queue, and cache form a consistent family per provider.",
      },
    ],
  },
  {
    slug: "builder-pattern",
    titleAr: "نمط الباني (Builder): بناء كائنات معقدة خطوة خطوة",
    titleEn: "Builder pattern: constructing complex objects step by step",
    summaryAr:
      "باني بوسائط كثيرة اختيارية يتحول إلى كابوس مواضع. Builder يبني الكائن بسلسلة خطوات مقروءة، ويفصل خطوات البناء عن التمثيل النهائي، مع تحقق عند الإنهاء.",
    summaryEn:
      "A constructor with many optional arguments becomes a positional nightmare. Builder constructs objects through a readable chain of steps, separating construction from final representation, with validation at the end.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/builder",
    prerequisitesAr: [
      "الدرس السابق: المصنع المجرد (Abstract Factory): عائلات منتجات متناسقة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "كشف ألم الباني كثير الوسائط.",
      "بناء Builder بسلسلة دوال (Fluent).",
      "قيم افتراضية آمنة وخطوات اختيارية.",
      "تحقق نهائي في build().",
      "تمييز Builder عن وسائط مسماة بسيطة.",
    ],
    objectivesEn: [
      "Spot the pain of many-argument constructors.",
      "Build a fluent Builder with chained methods.",
      "Safe defaults and optional steps.",
      "Final validation in build().",
      "Distinguish Builder from simple keyword arguments.",
    ],
    explanationAr: [
      "طلب بيتزا بعشرة خيارات اختيارية عبر باني واحد: مواضع تنسى، وقيم منطقية لا تُقرأ، وتركيبات غير صالحة تمر بصمت. المشكلة تتكرر في الاستعلامات والطلبات والإعدادات.",
      "Builder يجمع الخيارات خطوة خطوة بدوال تعيد الباني نفسه فتتسلسل القراءة كجملة، ثم build() تتحقق وتصنع الكائن النهائي غير القابل للتعديل غالبًا.",
      "في Python وسائط مسماة (Keyword Arguments) مع dataclass تحل كثيرًا من الحالات ببساطة؛ Builder يتفوق حين توجد خطوات مرتبة أو تحقق مترابط أو تمثيلات متعددة لنفس الخطوات.",
      "فصل الخطوات عن التمثيل: نفس خطوات بناء وجبة تنتج وجبة أطفال أو وجبة كاملة ببانين مختلفين، وهو قلب GoF الأصلي مع المخرج (Director).",
    ],
    explanationEn: [
      "A pizza order with ten optional choices through one constructor: forgotten positions, unreadable booleans, invalid combinations passing silently. The problem recurs in queries, requests, and configuration.",
      "Builder collects options step by step with methods returning the builder itself, so reading chains like a sentence; then build() validates and creates the final, often immutable, object.",
      "In Python, keyword arguments with a dataclass solve many cases simply; Builder wins when steps are ordered, validation is interdependent, or one set of steps yields multiple representations.",
      "Separating steps from representation: the same meal-building steps produce a kids' meal or a full meal via different builders—the original GoF heart with a Director.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) كلاس البيتزا النهائي. (2) بانيه يستقبل الحجم والجبن والزيتون. (3) يحفظ القيم الثلاث. (4) دالة العرض النصي. (5) تعيد وصفًا مقروءًا للبيتزا. (6) سطر فارغ. (7) كلاس الباني. (8) يبدأ بقيم افتراضية آمنة. (9) حجم متوسط وجبن وبلا زيتون. (10) خطوة: حجم كبير. (11) يغيّر الحجم. (12) يعيد الباني نفسه للتسلسل. (13) خطوة: إضافة زيتون. (14) يفعّل الزيتون. (15) يعيد الباني للتسلسل. (16) الإنهاء build يصنع البيتزا. (17) يمرر الخيارات المجمعة للباني. (18) سطر فارغ. (19) سلسلة مقروءة كجملة ثم طباعة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) The final Pizza class. (2) Its constructor takes size, cheese, olives. (3) Stores the three values. (4) Text representation method. (5) Returns a readable pizza description. (6) Blank line. (7) The builder class. (8) Starts with safe defaults. (9) Medium size, cheese, no olives. (10) Step: large size. (11) Changes the size. (12) Returns the builder for chaining. (13) Step: add olives. (14) Enables olives. (15) Returns the builder for chaining. (16) build() creates the pizza. (17) Passes collected options to the constructor. (18) Blank line. (19) A readable chain like a sentence, then print.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Pizza:\n    def __init__(self, size, cheese, olives):\n        self.size, self.cheese, self.olives = size, cheese, olives\n    def __str__(self):\n        return f'{self.size} cheese={self.cheese} olives={self.olives}'\n\nclass PizzaBuilder:\n    def __init__(self):\n        self.size, self.cheese, self.olives = 'medium', True, False\n    def large(self):\n        self.size = 'large'\n        return self\n    def with_olives(self):\n        self.olives = True\n        return self\n    def build(self):\n        return Pizza(self.size, self.cheese, self.olives)\n\nprint(PizzaBuilder().large().with_olives().build())",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "large cheese=True olives=True",
        },
      },
      {
        title: {
          ar: "تحقق مترابط عند الإنهاء",
          en: "Interdependent validation at the end",
        },
        paragraphs: {
          ar: [
            "باني طلب سفر يتحقق عند build(): تاريخ عودة قبل الذهاب أو ركاب صفر أخطاء تُكتشف مرة واحدة برسالة واضحة، لا مبعثرة في كل خطوة.",
            "التحقق المترابط بين خيارات متعددة هو ما لا تحله الوسائط المسماة وحدها، وهو مبرر Builder الأقوى في Python.",
          ],
          en: [
            "A trip builder validates at build(): return before departure or zero passengers are caught once with a clear message, not scattered across steps.",
            "Interdependent validation across options is what keyword arguments alone cannot solve, and Builder's strongest justification in Python.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class TripBuilder:\n    def __init__(self):\n        self.days, self.passengers = 1, 1\n    def for_days(self, days):\n        self.days = days\n        return self\n    def with_passengers(self, n):\n        self.passengers = n\n        return self\n    def build(self):\n        if self.days < 1 or self.passengers < 1:\n            raise ValueError('days and passengers must be >= 1')\n        return f'Trip: {self.days} days, {self.passengers} passengers'\n\nprint(TripBuilder().for_days(5).with_passengers(2).build())",
          explanation: {
            ar: "خطوات متسلسلة وتحقق واحد عند الإنهاء.",
            en: "Chained steps and one validation at the end.",
          },
          expectedOutput: "Trip: 5 days, 2 passengers",
        },
        table: {
          title: {
            ar: "قرار: Builder أم وسائط مسماة؟",
            en: "Decision: Builder or keyword arguments?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خيارات قليلة مستقلة",
                "وسائط مسماة",
                "بساطة Python الأصلية",
              ],
              cellsEn: [
                "Few independent options",
                "Keyword arguments",
                "Native Python simplicity",
              ],
            },
            {
              cellsAr: [
                "تحقق مترابط بين خيارات",
                "Builder",
                "فحص واحد عند build",
              ],
              cellsEn: [
                "Interdependent validation",
                "Builder",
                "One check at build",
              ],
            },
            {
              cellsAr: ["خطوات مرتبة إلزامية", "Builder", "يفرض الترتيب"],
              cellsEn: ["Mandatory ordered steps", "Builder", "Enforces order"],
            },
            {
              cellsAr: [
                "تمثيلات متعددة لنفس الخطوات",
                "Builder + مخرج",
                "فصل الخطوات عن الناتج",
              ],
              cellsEn: [
                "Multiple representations, same steps",
                "Builder + Director",
                "Steps separated from result",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "باني استعلام: خطوات مرتبة",
          en: "Query builder: ordered steps",
        },
        paragraphs: {
          ar: [
            "استعلام SQL يُبنى بترتيب: جدول ثم شروط ثم ترتيب ثم حد. الباني يفرض الترتيب ويمنع تركيبات ناقصة، وكل خطوة تضيف جزءًا نصيًا آمنًا بمعاملات مربوطة في الكود الحقيقي.",
            "لاحظ أن الباني هنا ينتج نصًا لا كائنًا؛ الفكرة واحدة: تجميع تدريجي مقروء مع إنهاء واحد.",
          ],
          en: [
            "A SQL query builds in order: table, conditions, ordering, limit. The builder enforces order and prevents incomplete combinations; each step adds a safe fragment, with bound parameters in real code.",
            "Notice this builder produces text, not an object; the idea is one: readable gradual assembly with a single finish.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class QueryBuilder:\n    def __init__(self, table):\n        self.sql = f'SELECT * FROM {table}'\n    def where(self, cond):\n        self.sql += f' WHERE {cond}'\n        return self\n    def limit(self, n):\n        self.sql += f' LIMIT {n}'\n        return self\n    def build(self):\n        return self.sql\n\nprint(QueryBuilder('users').where('age > 18').limit(10).build())",
          explanation: {
            ar: "استعلام يُبنى خطوة خطوة بترتيب مقروء.",
            en: "A query built step by step in readable order.",
          },
          expectedOutput: "SELECT * FROM users WHERE age > 18 LIMIT 10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: لا تبنِ SQL بدمج قيم المستخدم",
            en: "Warning: never build SQL by merging user values",
          },
          body: {
            ar: "مثال الاستعلام تعليمي؛ في الإنتاج القيم معاملات مربوطة (Bound Parameters) دائمًا، والباني يركّب البنية فقط لا القيم.",
            en: "The query example is educational; in production values are always bound parameters, and the builder assembles structure only, never values.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Builder لثلاثة خيارات",
          en: "Mistake: Builder for three options",
        },
        body: {
          ar: "وسائط مسماة أوضح وأقصر. الباني يبرره التعقيد الحقيقي.",
          en: "Keyword arguments are clearer and shorter. Real complexity justifies a builder.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا تحقق في build",
          en: "Mistake: no validation in build",
        },
        body: {
          ar: "باني يمرر تركيبات فاسدة نقل المشكلة فقط. build بوابة الصلاحية.",
          en: "A builder passing invalid combinations merely moved the problem. build is the validity gate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة استخدام باني مستعمل",
          en: "Mistake: reusing a spent builder",
        },
        body: {
          ar: "باني احتفظ بخيارات طلب سابق يلوث التالي. باني جديد لكل كائن.",
          en: "A builder retaining a previous order's options pollutes the next. A fresh builder per object.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: باني بريد",
          en: "Exercise: email builder",
        },
        prompt: {
          ar: "باني بريد بخطوات to وsubject وbody وتحقق أن المستقبل موجود عند build.",
          en: "An email builder with to, subject, body steps, validating recipient exists at build.",
        },
        requirements: {
          ar: ["سلسلة دوال تعيد self.", "ValueError بلا مستقبل."],
          en: [
            "Chained methods returning self.",
            "ValueError without recipient.",
          ],
        },
        hint: {
          ar: "خزّن الحقول وافحص في build.",
          en: "Store fields; check in build.",
        },
        solution: {
          language: "python",
          code: "class EmailBuilder:\n    def __init__(self):\n        self.to_addr, self.subject, self.body = '', '', ''\n    def to(self, addr):\n        self.to_addr = addr\n        return self\n    def subject_is(self, text):\n        self.subject = text\n        return self\n    def build(self):\n        if not self.to_addr:\n            raise ValueError('recipient required')\n        return f'To {self.to_addr}: {self.subject}'\n\nprint(EmailBuilder().to('sara@example.com').subject_is('Hello').build())",
          explanation: {
            ar: "بريد يُبنى بسلسلة ويُتحقق عند الإنهاء.",
            en: "An email built by chaining, validated at the end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: باني حاسوب",
          en: "Exercise: computer builder",
        },
        prompt: {
          ar: "باني حاسوب بذاكرة وقرص اختياريين وقيم افتراضية، واطبع الوصف.",
          en: "A computer builder with optional RAM and disk and defaults; print the description.",
        },
        requirements: {
          ar: ["قيم افتراضية آمنة.", "خطوتان اختياريتان."],
          en: ["Safe defaults.", "Two optional steps."],
        },
        hint: {
          ar: "نفس شكل PizzaBuilder.",
          en: "Same shape as PizzaBuilder.",
        },
        solution: {
          language: "python",
          code: "class ComputerBuilder:\n    def __init__(self):\n        self.ram, self.disk = 8, 256\n    def with_ram(self, gb):\n        self.ram = gb\n        return self\n    def with_disk(self, gb):\n        self.disk = gb\n        return self\n    def build(self):\n        return f'PC: {self.ram}GB RAM, {self.disk}GB disk'\n\nprint(ComputerBuilder().with_ram(16).build())",
          explanation: {
            ar: "افتراضيات آمنة وخطوة واحدة غيّرت الذاكرة فقط.",
            en: "Safe defaults; one step changed only the RAM.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Builder يبني المعقد خطوة خطوة بسلسلة مقروءة.",
      "كل خطوة تعيد الباني نفسه.",
      "build بوابة التحقق المترابط.",
      "وسائط مسماة تكفي للخيارات القليلة المستقلة.",
      "باني جديد لكل كائن.",
    ],
    takeawaysEn: [
      "Builder constructs the complex step by step in a readable chain.",
      "Each step returns the builder itself.",
      "build is the interdependent-validation gate.",
      "Keyword arguments suffice for few independent options.",
      "A fresh builder per object.",
    ],
    glossary: [
      {
        term: "Builder",
        termAr: "الباني",
        definition: {
          ar: "نمط بناء تدريجي بخطوات متسلسلة.",
          en: "Gradual construction pattern with chained steps.",
        },
      },
      {
        term: "Fluent Interface",
        termAr: "واجهة متسلسلة",
        definition: {
          ar: "دوال تعيد الكائن نفسه فتتسلسل كجملة.",
          en: "Methods returning the object itself, chaining like a sentence.",
        },
      },
      {
        term: "Director",
        termAr: "المخرج",
        definition: {
          ar: "من يرتب خطوات البناء لتمثيل محدد.",
          en: "Who orders build steps for a specific representation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class QueryBuilder:\n    def __init__(self, table):\n        self.sql = f'SELECT * FROM {table}'\n    def where(self, cond):\n        self.sql += f' WHERE {cond}'\n        return self\n    def limit(self, n):\n        self.sql += f' LIMIT {n}'\n        return self\n    def build(self):\n        return self.sql\n\nprint(QueryBuilder('users').where('age > 18').limit(10).build())",
    quiz: [
      {
        questionAr: "باني بعشرة وسائط منطقية لا تُقرأ عند الاستدعاء. الحل؟",
        questionEn:
          "A constructor with ten unreadable boolean arguments at call sites. Fix?",
        optionsAr: [
          "وسائط أكثر",
          "Builder بخطوات مسماة متسلسلة",
          "تعليق فوق كل استدعاء",
          "متغيرات عالمية",
        ],
        optionsEn: [
          "More arguments",
          "Builder with named chained steps",
          "A comment over each call",
          "Global variables",
        ],
        answer: 1,
        explanationAr: "الخطوات المسماة تجعل كل خيار مقروءًا باسمه.",
        explanationEn: "Named steps make each option readable by name.",
      },
      {
        questionAr: "ثلاثة خيارات مستقلة بسيطة في Python. الأنسب؟",
        questionEn: "Three simple independent options in Python. Best fit?",
        optionsAr: [
          "Builder كامل دائمًا",
          "Singleton",
          "وسائط مسماة بلا Builder",
          "مصنع مجرد",
        ],
        optionsEn: [
          "Full Builder always",
          "Singleton",
          "Keyword arguments, no Builder",
          "Abstract Factory",
        ],
        answer: 2,
        explanationAr: "البساطة الأصلية تكفي؛ الباني للتعقيد الحقيقي.",
        explanationEn:
          "Native simplicity suffices; builders are for real complexity.",
      },
      {
        questionAr: "أين يقع التحقق المترابط بين الخيارات؟",
        questionEn: "Where does interdependent option validation belong?",
        optionsAr: [
          "في كل خطوة مبعثرًا",
          "عند المستدعي",
          "لا تحقق",
          "في build() مرة واحدة",
        ],
        optionsEn: [
          "Scattered in every step",
          "At the caller",
          "No validation",
          "In build(), once",
        ],
        answer: 3,
        explanationAr: "build بوابة صلاحية واحدة برسالة واضحة.",
        explanationEn: "build is one validity gate with a clear message.",
      },
      {
        questionAr: "طلب ثانٍ ورث خيارات الأول من نفس الباني. السبب؟",
        questionEn:
          "A second order inherited the first's options from the same builder. Cause?",
        optionsAr: [
          "إعادة استخدام باني مستعمل",
          "Python تخزن تلقائيًا",
          "الطباعة خاطئة",
          "القيم الافتراضية",
        ],
        optionsEn: [
          "Reusing a spent builder",
          "Python caches automatically",
          "Printing is wrong",
          "The defaults",
        ],
        answer: 0,
        explanationAr: "باني جديد لكل كائن يمنع التلوث.",
        explanationEn: "A fresh builder per object prevents pollution.",
      },
    ],
  },
  {
    slug: "prototype-pattern",
    titleAr: "نمط النموذج الأولي (Prototype): النسخ بدل البناء من الصفر",
    titleEn: "Prototype pattern: cloning instead of building from scratch",
    summaryAr:
      "حين يكون بناء كائن مكلفًا أو معقد التهيئة، انسخ نموذجًا جاهزًا وعدّل الفرق. تتعلم النسخ السطحي والعميق في Python وفخ القوائم المشتركة، وسجل نماذج جاهزة للاستنساخ.",
    summaryEn:
      "When building an object is expensive or complex to configure, clone a ready prototype and adjust the difference. You learn shallow and deep copy in Python, the shared-list trap, and a registry of ready prototypes.",
    duration: "75 دقيقة",
    source: "https://refactoring.guru/design-patterns/prototype",
    prerequisitesAr: [
      "الدرس السابق: نمط الباني (Builder): بناء كائنات معقدة خطوة خطوة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "شرح متى يتفوق النسخ على البناء.",
      "التمييز بين نسخ سطحي وعميق.",
      "كشف فخ القائمة المشتركة بعد النسخ.",
      "بناء سجل نماذج (Prototype Registry).",
      "نسخ كائنات ذات حالة معقدة بأمان.",
    ],
    objectivesEn: [
      "Explain when cloning beats construction.",
      "Distinguish shallow from deep copy.",
      "Spot the shared-list trap after copying.",
      "Build a prototype registry.",
      "Safely clone objects with complex state.",
    ],
    explanationAr: [
      "Prototype: كائن نموذجي مهيأ بالكامل يُنسخ عند الحاجة بدل إعادة بنائه وتهيئته كل مرة. يناسب إعدادات معقدة متشابهة: مستند قالب، شخصية لعبة، إعداد خادم.",
      "في Python وحدة copy: نسخ سطحي (Shallow) ينسخ الكائن ويشارك أجزاءه الداخلية، ونسخ عميق (Deep) ينسخ كل شيء متداخل. الفرق مصدر أخطاء صامتة شهيرة.",
      "الفخ: نسخة سطحية لقائمة داخل كائن تعني أن تعديل قائمة النسخة يعدّل الأصل. القاعدة: إن احتوت الحالة قوائم أو قواميس متداخلة فالنسخ العميق أو إعادة بناء الأجزاء المتغيرة.",
      "سجل النماذج يجمع النماذج الجاهزة بأسماء، فيطلب المستدعي نسخة بالاسم دون معرفة كلاس النموذج ولا تهيئته — مصنع بالنسخ.",
    ],
    explanationEn: [
      "Prototype: a fully configured exemplar object cloned on demand instead of rebuilt and reconfigured each time. It fits complex similar configurations: a document template, a game character, a server setup.",
      "In Python's copy module: shallow copy duplicates the object but shares inner parts; deep copy duplicates everything nested. The difference is a famous source of silent bugs.",
      "The trap: a shallow-copied list inside an object means editing the clone's list edits the original. Rule: if state contains nested lists or dicts, deep-copy or rebuild the changing parts.",
      "A prototype registry collects ready exemplars by name; callers request a clone by name without knowing the exemplar's class or configuration—a factory by cloning.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نستورد وحدة النسخ copy. (2) سطر فارغ. (3) قالب تقرير فيه قائمة وسوم داخلية. (4) نسخ عميق ينسخ القائمة الداخلية أيضًا. (5) نغيّر عنوان النسخة فقط. (6) نضيف وسمًا لقائمة النسخة فقط. (7) الأصل لم يتغير إطلاقًا. (8) النسخة تحمل تعديلاتها وحدها.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Import the copy module. (2) Blank line. (3) A report template with an inner tags list. (4) Deep copy duplicates the inner list too. (5) Change only the clone's title. (6) Append a tag only to the clone's list. (7) The original is completely unchanged. (8) The clone carries its edits alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import copy\n\ntemplate = {'title': 'Report', 'tags': ['draft']}\nclone = copy.deepcopy(template)\nclone['title'] = 'Final Report'\nclone['tags'].append('approved')\nprint(template)\nprint(clone)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "{'title': 'Report', 'tags': ['draft']}\n{'title': 'Final Report', 'tags': ['draft', 'approved']}",
        },
      },
      {
        title: {
          ar: "الفخ: نسخ سطحي يشارك القائمة",
          en: "The trap: shallow copy shares the list",
        },
        paragraphs: {
          ar: [
            "نفس المثال بنسخ سطحي: العنوان يستقل لأنه قيمة بسيطة، لكن قائمة الوسوم مشتركة فيظهر تعديل النسخة في الأصل. هذا الخطأ يمر في المراجعة ويظهر في الإنتاج.",
            "العلاج نسخ عميق، أو نسخ الأجزاء المتداخلة يدويًا حين تعرف البنية تمامًا وتريد أداءً.",
          ],
          en: [
            "Same example with shallow copy: the title is independent as a simple value, but the tags list is shared, so the clone's edit appears in the original. This bug passes review and surfaces in production.",
            "The cure is deep copy, or manually copying nested parts when you know the structure exactly and want performance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import copy\n\ntemplate = {'title': 'Report', 'tags': ['draft']}\nclone = copy.copy(template)\nclone['tags'].append('approved')\nprint('original tags:', template['tags'])\nprint('clone tags:', clone['tags'])",
          explanation: {
            ar: "قائمة واحدة مشتركة: تعديل النسخة لوّث الأصل.",
            en: "One shared list: editing the clone polluted the original.",
          },
          expectedOutput:
            "original tags: ['draft', 'approved']\nclone tags: ['draft', 'approved']",
        },
        table: {
          title: {
            ar: "قرار: نسخ أم بناء؟",
            en: "Decision: clone or construct?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تهيئة معقدة متشابهة",
                "Prototype عميق",
                "انسخ وعدّل الفرق",
              ],
              cellsEn: [
                "Complex similar configuration",
                "Deep Prototype",
                "Clone and adjust the difference",
              ],
            },
            {
              cellsAr: ["بناء رخيص بسيط", "بناء مباشر", "النسخ تعقيد زائد"],
              cellsEn: [
                "Cheap simple construction",
                "Direct construction",
                "Cloning is extra complexity",
              ],
            },
            {
              cellsAr: [
                "حالة متداخلة تتغير",
                "نسخ عميق حتمًا",
                "السطحي يشارك الأجزاء",
              ],
              cellsEn: [
                "Nested changing state",
                "Deep copy, always",
                "Shallow shares the parts",
              ],
            },
            {
              cellsAr: ["نماذج كثيرة بأسماء", "سجل نماذج", "استنساخ بالاسم"],
              cellsEn: [
                "Many named exemplars",
                "Prototype registry",
                "Clone by name",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سجل نماذج: استنساخ بالاسم",
          en: "Prototype registry: clone by name",
        },
        paragraphs: {
          ar: [
            "نماذج شخصيات لعبة مهيأة مسبقًا في سجل؛ طلب نسخة بالاسم يعيد نسخًا عميقًا جاهزًا للتعديل دون لمس النموذج.",
            "المستدعي لا يعرف كلاس الشخصية ولا قيمها الافتراضية؛ يعرف الأسماء فقط. إضافة نموذج تسجيل جديد لا تعديل.",
          ],
          en: [
            "Preconfigured game character exemplars in a registry; requesting a clone by name returns a deep copy ready to modify without touching the exemplar.",
            "Callers know neither the character class nor its defaults; only names. Adding an exemplar is a registration, not an edit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import copy\n\nprototypes = {\n    'warrior': {'hp': 120, 'items': ['sword']},\n    'mage': {'hp': 70, 'items': ['staff']},\n}\n\ndef spawn(name):\n    return copy.deepcopy(prototypes[name])\n\nhero = spawn('warrior')\nhero['items'].append('shield')\nprint(hero)\nprint(prototypes['warrior'])",
          explanation: {
            ar: "بطل مستنسخ عُدّل والنموذج الأصلي سليم.",
            en: "A cloned hero modified; the original exemplar intact.",
          },
          expectedOutput:
            "{'hp': 120, 'items': ['sword', 'shield']}\n{'hp': 120, 'items': ['sword']}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر استقلال النسخة",
            en: "Tip: test clone independence",
          },
          body: {
            ar: "اختبار صغير يعدّل أعمق جزء في النسخة ويؤكد سلامة الأصل يحسم جدل السطحي والعميق نهائيًا في مشروعك.",
            en: "A small test modifying the clone's deepest part and asserting the original is intact settles the shallow/deep debate in your project for good.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سطحي مع حالة متداخلة",
          en: "Mistake: shallow with nested state",
        },
        body: {
          ar: "قوائم وقواميس داخلية مشتركة تلوث الأصل بصمت. عميق أو إعادة بناء الأجزاء.",
          en: "Shared inner lists and dicts silently pollute the original. Deep-copy or rebuild parts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل النموذج نفسه",
          en: "Mistake: modifying the exemplar itself",
        },
        body: {
          ar: "تسليم النموذج مباشرة بدل نسخته يجعل أول مستدعٍ يفسده للجميع.",
          en: "Handing out the exemplar instead of its clone lets the first caller ruin it for everyone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ ما يُبنى بسهولة",
          en: "Mistake: cloning what builds easily",
        },
        body: {
          ar: "كائن بسيط رخيص البناء لا يحتاج نموذجًا ولا سجلًا.",
          en: "A simple cheap-to-build object needs no prototype or registry.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قالب فاتورة",
          en: "Exercise: invoice template",
        },
        prompt: {
          ar: "انسخ قالب فاتورة بقائمة بنود نسخًا عميقًا وأضف بندًا للنسخة واثبت سلامة القالب.",
          en: "Deep-clone an invoice template with an items list, add an item to the clone, prove the template intact.",
        },
        requirements: {
          ar: ["deepcopy حتمًا.", "طباعة القالب والنسخة."],
          en: ["deepcopy required.", "Print template and clone."],
        },
        hint: {
          ar: "نفس شكل مثال التقرير.",
          en: "Same shape as the report example.",
        },
        solution: {
          language: "python",
          code: "import copy\n\ntemplate = {'client': '', 'items': ['service']}\ninvoice = copy.deepcopy(template)\ninvoice['client'] = 'Sara'\ninvoice['items'].append('support')\nprint(template)\nprint(invoice)",
          explanation: {
            ar: "فاتورة جديدة من قالب سليم لم يُلمس.",
            en: "A new invoice from an untouched template.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل إعدادات",
          en: "Exercise: settings registry",
        },
        prompt: {
          ar: "سجل نموذجي إعدادات dev وprod واستنسخ prod وعدّل المنفذ دون لمس النموذج.",
          en: "Register dev and prod setting exemplars; clone prod and change the port without touching the exemplar.",
        },
        requirements: {
          ar: ["سجل بقاموس.", "استنساخ عميق بالاسم."],
          en: ["Dict registry.", "Deep clone by name."],
        },
        hint: {
          ar: "دالة spawn كما في الدرس.",
          en: "A spawn function as in the lesson.",
        },
        solution: {
          language: "python",
          code: "import copy\n\nprototypes = {\n    'dev': {'port': 8000, 'debug': True},\n    'prod': {'port': 80, 'debug': False},\n}\ndef spawn(name):\n    return copy.deepcopy(prototypes[name])\n\ncfg = spawn('prod')\ncfg['port'] = 443\nprint(cfg)\nprint(prototypes['prod'])",
          explanation: {
            ar: "إعداد إنتاج معدّل ونموذجه الأصلي سليم.",
            en: "Modified production config; its exemplar intact.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Prototype ينسخ نموذجًا مهيأ بدل إعادة البناء.",
      "السطحي يشارك الأجزاء الداخلية؛ العميق يستقل بها.",
      "حالة متداخلة تعني نسخًا عميقًا.",
      "سجل النماذج استنساخ بالاسم.",
      "لا تسلّم النموذج نفسه أبدًا.",
    ],
    takeawaysEn: [
      "Prototype clones a configured exemplar instead of rebuilding.",
      "Shallow shares inner parts; deep is independent.",
      "Nested state means deep copy.",
      "A prototype registry clones by name.",
      "Never hand out the exemplar itself.",
    ],
    glossary: [
      {
        term: "Prototype",
        termAr: "النموذج الأولي",
        definition: {
          ar: "كائن مهيأ يُنسخ بدل إعادة بنائه.",
          en: "A configured object cloned instead of rebuilt.",
        },
      },
      {
        term: "Shallow Copy",
        termAr: "نسخ سطحي",
        definition: {
          ar: "نسخ الكائن مع مشاركة أجزائه الداخلية.",
          en: "Copying the object while sharing inner parts.",
        },
      },
      {
        term: "Deep Copy",
        termAr: "نسخ عميق",
        definition: {
          ar: "نسخ الكائن وكل أجزائه المتداخلة.",
          en: "Copying the object and all nested parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import copy\n\nprototypes = {\n    'warrior': {'hp': 120, 'items': ['sword']},\n    'mage': {'hp': 70, 'items': ['staff']},\n}\n\ndef spawn(name):\n    return copy.deepcopy(prototypes[name])\n\nhero = spawn('warrior')\nhero['items'].append('shield')\nprint(hero)\nprint(prototypes['warrior'])",
    quiz: [
      {
        questionAr: "عدّلت قائمة النسخة فتغير الأصل. السبب؟",
        questionEn: "Editing the clone's list changed the original. Cause?",
        optionsAr: [
          "Python تربط القوائم دائمًا",
          "الطباعة خاطئة",
          "نسخ سطحي شارك القائمة الداخلية",
          "القالب مقفل",
        ],
        optionsEn: [
          "Python always links lists",
          "Printing is wrong",
          "Shallow copy shared the inner list",
          "The template is locked",
        ],
        answer: 2,
        explanationAr: "السطحي ينسخ الغلاف ويشارك الداخل؛ العميق يستقل.",
        explanationEn:
          "Shallow copies the shell and shares the inside; deep is independent.",
      },
      {
        questionAr: "إعداد خادم معقد يتكرر بفروق صغيرة. النمط؟",
        questionEn:
          "Complex server config repeats with small differences. Pattern?",
        optionsAr: [
          "Singleton",
          "Observer",
          "Proxy",
          "Prototype: انسخ وعدّل الفرق",
        ],
        optionsEn: [
          "Singleton",
          "Observer",
          "Proxy",
          "Prototype: clone and adjust the difference",
        ],
        answer: 3,
        explanationAr: "النسخ من نموذج مهيأ أرخص وأسلم من إعادة التهيئة.",
        explanationEn:
          "Cloning a configured exemplar is cheaper and safer than reconfiguring.",
      },
      {
        questionAr: "أول مستدعٍ أفسد النموذج للجميع. الخطأ؟",
        questionEn:
          "The first caller ruined the exemplar for everyone. Mistake?",
        optionsAr: [
          "تسليم النموذج نفسه بدل نسخته",
          "استخدام قاموس",
          "النسخ العميق",
          "التسمية",
        ],
        optionsEn: [
          "Handing out the exemplar instead of its clone",
          "Using a dict",
          "Deep copying",
          "Naming",
        ],
        answer: 0,
        explanationAr: "السجل يعيد نسخًا دائمًا ويحفظ النموذج.",
        explanationEn:
          "The registry always returns clones and protects the exemplar.",
      },
      {
        questionAr: "كائن بسيط رخيص البناء بلا حالة متداخلة. الأنسب؟",
        questionEn: "A simple cheap object with no nested state. Best fit?",
        optionsAr: [
          "سجل نماذج كامل",
          "بناء مباشر بلا Prototype",
          "نسخ عميق دائمًا",
          "Singleton",
        ],
        optionsEn: [
          "Full prototype registry",
          "Direct construction, no Prototype",
          "Deep copy always",
          "Singleton",
        ],
        answer: 1,
        explanationAr: "النسخ يبرره تعقيد التهيئة لا العادة.",
        explanationEn:
          "Cloning is justified by configuration complexity, not habit.",
      },
    ],
  },
];
