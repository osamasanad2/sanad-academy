import type { CourseLesson } from "@/data/course-types";

export const systemDesignUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-system-design",
    titleAr: "ما تصميم الأنظمة؟ من متجر صغير إلى نظام يخدم الملايين",
    titleEn:
      "What is system design? From a small shop to a system serving millions",
    summaryAr:
      "أول درس من الصفر بلا أي خلفية: ما النظام (System) وما تصميمه، ولماذا تنجح تطبيقات مع مليون مستخدم وتنهار أخرى مع ألف. ترسم أول نظام كامل لمقهى صغير وتتعلم لغة المصمم: مكوّنات وطلبات وبيانات ومقايضات.",
    summaryEn:
      "The first lesson from zero with no background: what a system is and what designing it means, why some apps serve a million users while others collapse at a thousand. You draw your first complete system for a small café and learn the designer's language: components, requests, data, and trade-offs.",
    duration: "75 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer",
    prerequisitesAr: [
      "لا متطلب سابق: الكورس من الصفر بلا خلفية، وكل مصطلح مشروح عند أول ظهوره.",
      "أدواتك: متصفح وورقة رسم ومحرر لتجربة أمثلة Python الصغيرة.",
    ],
    prerequisitesEn: [
      "No prerequisite: the course starts from zero, every term explained at first use.",
      "Your tools: a browser, drawing paper, and an editor for the small Python examples.",
    ],
    objectivesAr: [
      "تعريف النظام وتصميم الأنظمة بلغة بسيطة",
      "تمييز المكوّنات الأساسية: عميل وخادم وقاعدة بيانات",
      "رسم نظام صغير كامل على ورقة بمربعات وأسهم",
      "شرح لماذا ينهار نظام ناجح عند نمو المستخدمين",
      "فهم المقايضة (Trade-off): كل قرار له ثمن وفائدة",
    ],
    objectivesEn: [
      "Define a system and system design in simple words",
      "Distinguish the core components: client, server, database",
      "Draw a complete small system with boxes and arrows",
      "Explain why a successful system collapses as users grow",
      "Understand the trade-off: every decision has a cost and a benefit",
    ],
    explanationAr: [
      "النظام (System) مجموعة أجزاء تعمل معًا لتحقيق هدف: تطبيق طلبات المقهى نظام، وبنك الإنترنت نظام. تصميم الأنظمة (System Design) هو قرار: ما الأجزاء؟ وكيف تتكلم معًا؟ وأين تُحفظ البيانات؟ بحيث يعمل الكل بسرعة ولا ينهار عند الزحام ولا يضيع شيء مهم.",
      "ثلاثة مكوّنات تتكرر في كل نظام تقريبًا. العميل (Client) هو ما يلمسه المستخدم: تطبيق الهاتف أو المتصفح. الخادم (Server) حاسوب بعيد يستقبل الطلبات وينفذ المنطق، مثل موظف الاستقبال. قاعدة البيانات (Database) مكان حفظ المعلومات بشكل منظم، مثل دفتر الطلبات الذي لا يُنسى.",
      "الطلب (Request) رسالة من العميل إلى الخادم: «أريد قائمة القهوة». والرد (Response) جواب الخادم: القائمة نفسها. كل ما تفعله في أي تطبيق هو سلسلة طلبات وردود، وتصميم النظام هو تنظيم هذه السلسلة بحيث تبقى سريعة وصحيحة مهما كثر الناس.",
      "المقايضة (Trade-off) قلب المهنة: نسخة إضافية من البيانات تحميك من العطل لكنها قد تُظهر معلومة قديمة لحظة؛ ذاكرة سريعة تسرّع القراءة لكنها قد تقدم نسخة منتهية. لا يوجد تصميم «صحيح» مطلقًا، بل تصميم مناسب لهدفك وميزانيتك ومخاطرك، ومهمتك تبرير اختيارك.",
    ],
    explanationEn: [
      "A system is a set of parts working together toward a goal: a café ordering app is a system, and internet banking is a system. System design means deciding: what are the parts, how do they talk, and where does data live—so everything stays fast, survives crowds, and loses nothing important.",
      "Three components repeat in almost every system. The client is what the user touches: a phone app or browser. The server is a distant computer receiving requests and running logic, like a receptionist. The database stores information in an organized way, like an order notebook that never forgets.",
      "A request is a message from client to server: 'show me the coffee menu.' The response is the server's answer: the menu itself. Everything you do in any app is a chain of requests and responses, and system design organizes that chain to stay fast and correct however many people arrive.",
      "The trade-off is the heart of the craft: an extra copy of data protects you from failure but may briefly show stale information; a fast memory speeds reads but may serve an expired copy. There is no absolutely 'correct' design, only one fitting your goal, budget, and risk—and your job is to justify the choice.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما تصميم الأنظمة؟",
          en: "From zero, no background 1: what is system design?",
        },
        paragraphs: {
          ar: [
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: لا نفترض معرفة برمجة أو شبكات أو قواعد بيانات. كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل فكرة تبدأ بمثال سهل من الحياة قبل تفاصيلها التقنية. إذا مر مصطلح دون شرح فهذا خلل نصلحه، لا نقص فيك.",
            "تصميم الأنظمة ببساطة: كيف نرتب أجزاء تطبيق كبير حتى يعمل بسرعة لملايين الناس ولا ينهار ولا يضيع بياناتهم. مهارة المهندسين الكبار في المقابلات والعمل، وسنبنيها لبنة لبنة.",
          ],
          en: [
            "This course is designed for absolute beginners with no prior background: we assume no programming, networking, or database knowledge. Every new term is explained simply at first use, and every idea starts with an easy everyday example before technical detail.",
            "System design, simply: how to arrange the parts of a large application so it stays fast for millions, does not collapse, and loses no data. We build this senior-engineer skill brick by brick.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: أدواتك البسيطة",
          en: "From zero 2: your simple tools",
        },
        paragraphs: {
          ar: [
            "تحتاج متصفحًا وورقة وقلمًا للرسم، ومحررًا (Editor: برنامج كتابة الكود، وأشهره VS Code) لتجربة أمثلة Python الصغيرة. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا لتمارين الكورس وملفًا لكل درس ترسم فيه وتجرب.",
            "لا تحتاج خادمًا حقيقيًا ولا حسابًا سحابيًا مدفوعًا؛ كل الأمثلة محاكاة صغيرة تعمل على جهازك، وكل تصميم يبدأ رسمًا على ورقة.",
          ],
          en: [
            "You need a browser, paper and pen for drawing, and an editor (a code-writing program, most famously VS Code) to try the small Python examples. The terminal is where you type text commands. Create a folder for course exercises.",
            "You need no real server or paid cloud account; every example is a small simulation on your machine, and every design starts as a paper sketch.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي",
          en: "From zero 3: your first practical success",
        },
        paragraphs: {
          ar: [
            "في هذا الدرس ستشغّل نموذج مقهى صغير وترسم أول نظام كامل بمربعات وأسهم. لا تنتقل للدرس التالي قبل تنفيذ المثال ورسم النظام بنفسك؛ النجاح الصغير الأول هو وقود الاستمرار.",
            "غيّر قيمة واحدة في كل مثال ولاحظ الفرق، فالتجربة بيدك تثبت الفكرة أكثر من قراءتها عشر مرات.",
          ],
          en: [
            "In this lesson you will run a tiny café model and draw your first complete system with boxes and arrows. Do not move on before running the example and drawing it yourself; the first small success fuels everything after.",
            "Change one value in each example and watch the difference; hands-on experiment fixes an idea better than reading it ten times.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الطريق حتى الاحتراف",
          en: "From zero 4: the roadmap to professional level",
        },
        paragraphs: {
          ar: [
            "الترتيب: أساسيات (متطلبات وتقدير وطلب وخادم وتوسع وقواعد وذاكرة وطوابير)، ثم قلب الأنظمة الموزعة (تكرار واتساق وتجزئة وحد معدل وخدمات وبحث ووسائط وموثوقية)، ثم تصميم أنظمة كاملة (روابط ومحادثة وخلاصة ومتجر وفيديو) ومشروع ختامي تصمم فيه نظامًا كاملًا وتدافع عنه.",
            "كل درس: أهداف، شرح، مثال سهل مشروح سطرًا سطرًا، جدول قرار، أخطاء شائعة، تمرينان بحلول، واختبار. بوابة كل وحدة 60% قبل الانتقال، وشهادة عند إتمام المشروع الختامي والاختبار النهائي.",
          ],
          en: [
            "The order: foundations (requirements, estimation, requests, scaling, databases, cache, queues), then the distributed core (replication, consistency, sharding, rate limits, services, search, media, reliability), then complete system designs (links, chat, feed, store, video) and a capstone you design and defend.",
            "Each lesson: objectives, explanation, an easy example explained line by line, a decision table, common pitfalls, two solved exercises, and a quiz. Each unit gate is 60%, with a certificate after the capstone and final exam.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نظام مقهى في خمسة أسطر",
          en: "Start here: an easy example first—a café system in five lines",
        },
        paragraphs: {
          ar: [
            "تخيل مقهى له تطبيق صغير: الزبون يطلب، والخادم يستقبل، وقاعدة البيانات تحفظ الطلب. هذا النموذج الصغير بلغة Python (لغة برمجة سهلة نقرأها كإنجليزية مبسطة) يحاكي الفكرة كلها. انسخه وشغّله، ثم غيّر اسم المشروب ولاحظ النتيجة.",
          ],
          en: [
            "Imagine a café with a tiny app: the customer orders, the server receives, and the database saves the order. This small Python model (an easy programming language that reads like simple English) simulates the whole idea. Copy it, run it, then change the drink name and watch the result.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'orders = []  # قاعدة البيانات: قائمة تحفظ الطلبات\ndef place_order(drink):  # الخادم: يستقبل الطلب\n    orders.append(drink)\n    return f"تم استلام طلبك: {drink}"\nprint(place_order("قهوة عربية"))  # العميل: يطلب\nprint("الطلبات المحفوظة:", orders)',
          explanation: {
            ar: "(1) orders قائمة فارغة تمثل قاعدة البيانات؛ القوسان [] يعنيان قائمة. (2) def تعرّف دالة اسمها place_order تمثل الخادم، وdrink هو الطلب الوارد. (3) append تضيف الطلب إلى القائمة أي تحفظه. (4) return ترجع الرد إلى العميل. (5) print تطبع نتيجة الطلب كما يراها الزبون. (6) نطبع القائمة لنتأكد أن الحفظ حدث فعلًا؛ لو حذفت السطر 3 لبقيت فارغة رغم الرد الجميل، وهذا درس: الرد وحده لا يعني الحفظ.",
            en: "(1) orders is an empty list standing for the database; [] means a list. (2) def defines a function place_order, our server; drink is the incoming request. (3) append adds the order to the list, i.e. saves it. (4) return sends the response back to the client. (5) print shows the result as the customer sees it. (6) We print the list to prove saving happened; delete line 3 and it stays empty despite the friendly reply—lesson: a reply alone does not mean data was saved.",
          },
          expectedOutput:
            "تم استلام طلبك: قهوة عربية\nالطلبات المحفوظة: ['قهوة عربية']",
        },
      },
      {
        title: {
          ar: "لماذا ينهار النظام الناجح؟ قصة الزحام",
          en: "Why does a successful system collapse? The crowd story",
        },
        paragraphs: {
          ar: [
            "مقهانا يستقبل 10 طلبات في الدقيقة بلا مشكلة. ظهر في فيديو مشهور فصار 10,000 طلب في الدقيقة: خادم واحد يعالج طلبًا واحدًا كل مرة فيتكون طابور طويل، وقاعدة البيانات تُسأل عن القائمة نفسها آلاف المرات، فيتأخر الرد ويفقد الزبائن صبرهم. النظام لم يتغير، الحمل (Load: عدد الطلبات الواصلة) تغير.",
            "كل دروس الكورس إجابات عن هذا الزحام: خوادم أكثر تتقاسم العمل، ذاكرة مؤقتة تحفظ القائمة الجاهزة، طابور ينظم الطلبات الثقيلة، نسخ من البيانات تحمي من العطل. وستتعلم متى تحتاج كل حل ومتى يكون تعقيدًا بلا فائدة؛ فأبسط نظام يعمل أفضل من نظام عبقري لا يفهمه أحد.",
          ],
          en: [
            "Our café handles 10 orders a minute easily. A viral video brings 10,000 a minute: one server processes one request at a time so a long queue forms, the database is asked for the same menu thousands of times, replies slow down, and customers leave. The system did not change; the load (arriving requests) did.",
            "Every lesson in this course answers this crowd: more servers sharing work, a cache holding the ready menu, a queue organizing heavy jobs, copies of data guarding against failure. You will learn when each solution is needed and when it is pointless complexity; the simplest working system beats a brilliant one nobody understands.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: هل أحتاج تصميمًا معقدًا الآن؟",
            en: "Decision: do I need a complex design now?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مستخدمون قلائل وبيانات صغيرة",
                "خادم واحد وقاعدة واحدة",
                "البساطة أسرع بناءً وأسهل إصلاحًا",
              ],
              cellsEn: [
                "Few users, small data",
                "One server, one database",
                "Simplicity builds and fixes faster",
              ],
            },
            {
              cellsAr: [
                "نمو سريع متوقع وذروات حادة",
                "صمم للتوسع من البداية",
                "إعادة البناء تحت الزحام مؤلمة",
              ],
              cellsEn: [
                "Fast expected growth, sharp peaks",
                "Design for scale early",
                "Rebuilding under load hurts",
              ],
            },
            {
              cellsAr: [
                "بيانات لا يجوز فقدها (مال، صحة)",
                "نسخ احتياطي وتكرار أولًا",
                "الفقد أخطر من البطء",
              ],
              cellsEn: [
                "Data that must never be lost (money, health)",
                "Backup and replication first",
                "Loss is worse than slowness",
              ],
            },
            {
              cellsAr: [
                "فريق صغير ووقت قصير",
                "خدمات جاهزة بدل بناء كل شيء",
                "وقتك أغلى من رسوم الخدمة",
              ],
              cellsEn: [
                "Small team, short time",
                "Managed services over building everything",
                "Your time costs more than service fees",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم قبل أن تبني",
            en: "Tip: draw before you build",
          },
          body: {
            ar: "مربعات وأسهم على ورقة تكشف نصف المشاكل قبل كتابة سطر واحد: أين تدخل الطلبات؟ أين تُحفظ البيانات؟ ما أول جزء ينهار عند الزحام؟",
            en: "Boxes and arrows on paper reveal half the problems before one line of code: where do requests enter, where does data live, what breaks first under load?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تصميم لملايين قبل أول مستخدم",
          en: "Over-designing for millions before the first user",
        },
        body: {
          ar: "تعقيد مبكر يبطئ الإطلاق ويستهلك الميزانية؛ ابدأ بسيطًا وخطط لنقاط التوسع.",
          en: "Early complexity slows launch and burns budget; start simple and plan the scaling points.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين الخادم وقاعدة البيانات",
          en: "Confusing server and database",
        },
        body: {
          ar: "الخادم ينفذ المنطق، والقاعدة تحفظ؛ فصلُهما يسمح بتكبير كلٍّ على حدة.",
          en: "The server runs logic, the database stores; separating them lets each grow independently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل ما يحدث عند العطل",
          en: "Ignoring what happens on failure",
        },
        body: {
          ar: "كل جزء سيتعطل يومًا؛ اسأل دائمًا: ماذا يرى المستخدم حينها؟",
          en: "Every part fails someday; always ask what the user sees then.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ارسم نظام مكتبة صغيرة",
          en: "Draw a small library system",
        },
        prompt: {
          ar: "ارسم مربعات: عميل، خادم، قاعدة بيانات، وأسهم الطلبات: بحث عن كتاب، استعارة، إرجاع. حدد أين تُحفظ حالة كل كتاب.",
          en: "Draw boxes—client, server, database—and request arrows: search a book, borrow, return. Mark where each book's state is stored.",
        },
        requirements: {
          ar: [
            "ثلاثة مربعات على الأقل",
            "سهم ذهاب وعودة لكل طلب",
            "تحديد مكان حفظ البيانات",
          ],
          en: [
            "At least three boxes",
            "A round-trip arrow per request",
            "Storage location marked",
          ],
        },
        hint: {
          ar: "فكر في الموظف: من يستقبل؟ ومن الدفتر؟",
          en: "Think of the clerk: who receives, and what is the notebook?",
        },
        solution: {
          language: "text",
          code: "عميل -> خادم: ابحث عن كتاب\nخادم -> قاعدة: SELECT ...\nقاعدة -> خادم: النتائج\nخادم -> عميل: قائمة الكتب",
          explanation: {
            ar: "رسم نصي يكفي؛ المهم اتجاه الأسهم ومكان الحفظ.",
            en: "A text sketch is enough; arrow direction and storage place matter.",
          },
        },
      },
      {
        title: { ar: "حاكِ زحام المقهى", en: "Simulate the café crowd" },
        prompt: {
          ar: "عدّل مثال الدرس: اجعل الخادم يستقبل 5 طلبات متتالية واطبع عدد الطلبات المحفوظة في النهاية.",
          en: "Modify the lesson example: have the server take 5 orders in a row and print the saved count at the end.",
        },
        requirements: {
          ar: ["حلقة تكرار أو خمسة استدعاءات", "طباعة العدد النهائي"],
          en: ["A loop or five calls", "Print the final count"],
        },
        hint: {
          ar: "for drink in [...] تكرر على قائمة.",
          en: "for drink in [...] loops over a list.",
        },
        solution: {
          language: "python",
          code: 'orders = []\nfor drink in ["قهوة", "شاي", "عصير", "قهوة", "شاي"]:\n    orders.append(drink)\nprint(len(orders))  # 5',
          explanation: {
            ar: "len تعدّ عناصر القائمة.",
            en: "len counts list items.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النظام أجزاء تعمل معًا، والتصميم قرار ترتيبها وتواصلها",
      "العميل يطلب، الخادم ينفذ، قاعدة البيانات تحفظ",
      "الزحام يكشف ضعف التصميم لا ضعف الفكرة",
      "كل قرار مقايضة: فائدة مقابل ثمن يجب تبريره",
    ],
    takeawaysEn: [
      "A system is parts working together; design decides their arrangement and communication",
      "Client requests, server executes, database stores",
      "Crowds expose design weakness, not idea weakness",
      "Every decision is a trade-off to justify",
    ],
    glossary: [
      {
        term: "System Design",
        termAr: "تصميم الأنظمة",
        definition: {
          ar: "قرار مكوّنات النظام وتواصلها وحفظ بياناتها لتحمل الحمل والأعطال.",
          en: "Deciding a system's components, communication, and storage to withstand load and failure.",
        },
      },
      {
        term: "Client",
        termAr: "العميل",
        definition: {
          ar: "ما يلمسه المستخدم: تطبيق أو متصفح يرسل الطلبات.",
          en: "What the user touches: an app or browser sending requests.",
        },
      },
      {
        term: "Server",
        termAr: "الخادم",
        definition: {
          ar: "حاسوب بعيد يستقبل الطلبات وينفذ المنطق ويرد.",
          en: "A distant computer receiving requests, running logic, and replying.",
        },
      },
      {
        term: "Database",
        termAr: "قاعدة البيانات",
        definition: {
          ar: "مكان منظم لحفظ المعلومات واسترجاعها بسرعة وأمان.",
          en: "An organized place to store and retrieve information quickly and safely.",
        },
      },
      {
        term: "Trade-off",
        termAr: "المقايضة",
        definition: {
          ar: "مكسب في جانب مقابل خسارة في جانب آخر.",
          en: "A gain on one side paid for on another.",
        },
      },
    ],
    code: 'orders = []  # قاعدة البيانات: قائمة تحفظ الطلبات\ndef place_order(drink):  # الخادم: يستقبل الطلب\n    orders.append(drink)\n    return f"تم استلام طلبك: {drink}"\nprint(place_order("قهوة عربية"))  # العميل: يطلب\nprint("الطلبات المحفوظة:", orders)',
    quiz: [
      {
        questionAr: "تطبيق مقهى انهار يوم صار مشهورًا. السبب الأرجح؟",
        questionEn:
          "A café app collapsed the day it went viral. Most likely cause?",
        optionsAr: [
          "الحمل فاق قدرة خادم واحد وقاعدة واحدة",
          "ألوان التطبيق",
          "اسم المقهى طويل",
          "الزبائن لا يحبون القهوة",
        ],
        optionsEn: [
          "Load exceeded one server and one database",
          "App colors",
          "The café name is long",
          "Customers dislike coffee",
        ],
        answer: 0,
        explanationAr: "الزحام يكشف حدود التصميم.",
        explanationEn: "Crowds expose design limits.",
      },
      {
        questionAr: "أين تُحفظ طلبات الزبائن لتبقى بعد إغلاق التطبيق؟",
        questionEn:
          "Where are customer orders kept so they survive closing the app?",
        optionsAr: [
          "ذاكرة الهاتف المؤقتة فقط",
          "قاعدة البيانات",
          "شاشة العميل",
          "عنوان الموقع",
        ],
        optionsEn: [
          "Only temporary phone memory",
          "The database",
          "The client screen",
          "The site address",
        ],
        answer: 1,
        explanationAr: "الحفظ الدائم مهمة قاعدة البيانات.",
        explanationEn: "Durable storage is the database's job.",
      },
      {
        questionAr:
          "قرار: نسخة إضافية من البيانات تحمي من العطل لكن قد تُظهر معلومة قديمة لحظة. هذا مثال على؟",
        questionEn:
          "An extra data copy guards against failure but may briefly show stale data. This is an example of?",
        optionsAr: [
          "خطأ برمجي دائمًا",
          "تصميم بلا ثمن",
          "مقايضة يجب تبريرها",
          "مشكلة ألوان",
        ],
        optionsEn: [
          "Always a bug",
          "A cost-free design",
          "A trade-off to justify",
          "A color problem",
        ],
        answer: 2,
        explanationAr: "كل مكسب له ثمن.",
        explanationEn: "Every gain has a price.",
      },
      {
        questionAr: "أول خطوة عملية قبل بناء نظام جديد؟",
        questionEn: "First practical step before building a new system?",
        optionsAr: [
          "شراء أكبر خادم",
          "كتابة كل الكود",
          "اختيار شعار",
          "رسم المكوّنات والطلبات ومكان البيانات",
        ],
        optionsEn: [
          "Buy the biggest server",
          "Write all the code",
          "Pick a logo",
          "Draw components, requests, and where data lives",
        ],
        answer: 3,
        explanationAr: "الرسم يكشف المشاكل مبكرًا.",
        explanationEn: "Drawing reveals problems early.",
      },
    ],
  },
  {
    slug: "requirements-and-estimation",
    titleAr: "المتطلبات والتقدير: ماذا نبني؟ ولأي حجم؟ بأرقام بسيطة",
    titleEn:
      "Requirements and estimation: what are we building, and for what size? With simple numbers",
    summaryAr:
      "قبل أي رسم: المتطلبات الوظيفية (ماذا يفعل النظام) وغير الوظيفية (كم هو سريع ومتاح)، ثم تقدير تقريبي على ظهر مظروف: مستخدمون وطلبات في الثانية وحجم تخزين، بأرقام سهلة لا تحتاج رياضيات متقدمة.",
    summaryEn:
      "Before any drawing: functional requirements (what the system does) and non-functional ones (how fast and available), then back-of-the-envelope estimation—users, requests per second, storage—with easy numbers needing no advanced math.",
    duration: "80 دقيقة",
    source:
      "https://github.com/donnemartin/system-design-primer#system-design-topics-start-here",
    prerequisitesAr: [
      "الدرس السابق: ما تصميم الأنظمة؟ من متجر صغير إلى نظام يخدم الملايين.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: What is system design? From a small shop to a system serving millions.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "التمييز بين متطلب وظيفي وغير وظيفي",
      "كتابة متطلبات قابلة للقياس لا أمنيات",
      "تقدير الطلبات في الثانية من عدد المستخدمين",
      "تقدير حجم التخزين السنوي",
      "استخدام التقدير لاختيار التصميم لا للزينة",
    ],
    objectivesEn: [
      "Distinguish functional from non-functional requirements",
      "Write measurable requirements, not wishes",
      "Estimate requests per second from user count",
      "Estimate yearly storage size",
      "Use estimation to choose the design, not as decoration",
    ],
    explanationAr: [
      "المتطلب الوظيفي (Functional Requirement) فعل يقوم به النظام: «يستطيع الزبون طلب قهوة ودفع ثمنها». المتطلب غير الوظيفي (Non-Functional) صفة لكيفية الأداء: «يصل الرد خلال ثانية، ويعمل النظام 99.9% من الوقت». الأول يرسم الميزات، والثاني يرسم المعمارية؛ ونسيان الثاني سبب أكثر الانهيارات.",
      "التقدير التقريبي (Back-of-the-Envelope Estimation) حساب سريع بأرقام مدوّرة لمعرفة مرتبة الحجم: هل نتكلم عن مئة طلب أم مليون؟ لا نحتاج دقة، نحتاج أن لا نصمم قاربًا لعبور محيط ولا سفينة لعبور بركة. يوم فيه 86,400 ثانية، نقرّبه إلى 100,000 لتسهيل القسمة.",
      "الزمن الكامن (Latency) هو زمن انتظار الرد الواحد، والإنتاجية (Throughput) عدد الطلبات المنجزة في الثانية. نظام قد يكون سريعًا لفرد واحد وينهار مع ألف، أو بطيئًا قليلًا لكنه يخدم الملايين؛ المتطلبات تحدد أيهما أهم لمنتجك.",
      "التوافر (Availability) نسبة وقت عمل النظام: 99% تعني توقفًا نحو 3.6 يوم سنويًا، و99.9% نحو 8.8 ساعة، و99.99% نحو 52 دقيقة. كل تسعة إضافية تكلف أضعافًا؛ لذلك يُكتب الرقم في المتطلبات قبل شراء أي شيء.",
    ],
    explanationEn: [
      "A functional requirement is an action the system performs: 'a customer can order coffee and pay.' A non-functional requirement describes how well: 'replies within a second, up 99.9% of the time.' The first draws features, the second draws architecture; forgetting the second causes most collapses.",
      "Back-of-the-envelope estimation is quick math with rounded numbers to learn the order of magnitude: a hundred requests or a million? We need no precision—only to avoid designing a boat for an ocean or a ship for a pond. A day has 86,400 seconds; round it to 100,000 to make division easy.",
      "Latency is the wait for one reply; throughput is requests completed per second. A system can be fast for one person and collapse at a thousand, or slightly slow yet serve millions; requirements decide which matters for your product.",
      "Availability is the fraction of time the system works: 99% means about 3.6 days down a year, 99.9% about 8.8 hours, 99.99% about 52 minutes. Each extra nine costs multiples, so the number belongs in requirements before buying anything.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — كم طلبًا في الثانية؟",
          en: "Start here: an easy example first—how many requests per second?",
        },
        paragraphs: {
          ar: [
            "مقهانا له 10,000 زبون نشط يوميًا، وكل زبون يرسل 10 طلبات (فتح القائمة، طلب، دفع...). نحسب الطلبات في الثانية بثلاثة أسطر. غيّر عدد الزبائن إلى مليون ولاحظ كيف يتغير القرار.",
          ],
          en: [
            "Our café has 10,000 daily active customers, each sending 10 requests (open menu, order, pay...). We compute requests per second in three lines. Change customers to a million and watch the decision change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'users = 10_000          # زبون نشط يوميًا\nper_user = 10           # طلبات لكل زبون\nrps = users * per_user / 100_000  # ثواني اليوم تقريبًا\nprint(round(rps, 1), "طلب/ثانية")',
          explanation: {
            ar: "(1) users عدد الزبائن، والشرطة السفلية في 10_000 للقراءة فقط. (2) per_user طلبات كل زبون يوميًا. (3) نضرب لنحصل على طلبات اليوم ثم نقسم على ثواني اليوم التقريبية 100,000 فيخرج المعدل في الثانية. (4) round تقرّب لخانة عشرية وprint تعرض. النتيجة طلب واحد في الثانية: خادم صغير يكفي تمامًا، ولو صار الزبائن 10 ملايين لصارت 1,000 طلب/ثانية واحتجنا تصميمًا آخر.",
            en: "(1) users is the customer count; the underscore in 10_000 is only for readability. (2) per_user is daily requests each. (3) Multiply for daily requests, divide by the rounded 100,000 seconds per day to get the per-second rate. (4) round to one decimal and print. Result: one request per second—a small server is plenty; at 10 million customers it becomes 1,000 per second and needs another design.",
          },
          expectedOutput: "1.0 طلب/ثانية",
        },
      },
      {
        title: {
          ar: "من المعدل المتوسط إلى الذروة والتخزين",
          en: "From average rate to peak and storage",
        },
        paragraphs: {
          ar: [
            "المعدل المتوسط يخدع: طلبات المقهى تتركز صباحًا، فالذروة (Peak) قد تكون 5 إلى 10 أضعاف المتوسط. صمم للذروة لا للمتوسط، وإلا انهار النظام في أهم ساعة. كذلك نسبة القراءة إلى الكتابة: القائمة تُقرأ ألف مرة وتُعدّل مرة، فهذا نظام قراءة ثقيل يناسبه التخزين المؤقت.",
            "التخزين يُقدّر بالضرب نفسه: مليون طلب يوميًا × 1 كيلوبايت للطلب = 1 غيغابايت يوميًا، أي نحو 365 غيغابايت سنويًا. رقم كهذا يقرر: قاعدة واحدة تكفي سنوات، أم نحتاج تقسيمًا من اليوم الأول؟ التقدير الجيد يحوّل النقاش من آراء إلى أرقام.",
          ],
          en: [
            "Averages deceive: café orders cluster in the morning, so peak may be 5–10× the average. Design for peak, not average, or the system collapses at its most important hour. Likewise the read/write ratio: the menu is read a thousand times and edited once—a read-heavy system that suits caching.",
            "Storage is the same multiplication: a million orders a day × 1 KB each = 1 GB a day, about 365 GB a year. Such a number decides: does one database suffice for years, or do we shard from day one? Good estimation turns debate from opinions into numbers.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ما الرقم الذي يغيّر التصميم؟",
            en: "Decision: which number changes the design?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أقل من 100 طلب/ثانية",
                "خادم وقاعدة واحدة غالبًا",
                "لا تعقيد بلا حاجة",
              ],
              cellsEn: [
                "Under 100 req/s",
                "One server and database usually",
                "No needless complexity",
              ],
            },
            {
              cellsAr: [
                "آلاف الطلبات/ثانية قراءة",
                "ذاكرة مؤقتة ونسخ قراءة",
                "القراءة تتوزع بسهولة",
              ],
              cellsEn: [
                "Thousands of reads/s",
                "Cache and read replicas",
                "Reads distribute easily",
              ],
            },
            {
              cellsAr: [
                "كتابة كثيفة لا تُفقد",
                "طابور وتكرار ونسخ احتياطي",
                "حماية الكتابة أولًا",
              ],
              cellsEn: [
                "Heavy writes that must not be lost",
                "Queue, replication, backup",
                "Protect writes first",
              ],
            },
            {
              cellsAr: [
                "توافر 99.99% مطلوب",
                "تكرار في كل طبقة ومناطق متعددة",
                "كل تسعة تكلف أضعافًا",
              ],
              cellsEn: [
                "99.99% availability required",
                "Redundancy everywhere, multiple regions",
                "Each nine costs multiples",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «سريع ومتاح دائمًا» ليست متطلبات",
            en: "Warning: 'fast and always available' is not a requirement",
          },
          body: {
            ar: "بلا أرقام لا يمكن الحكم على التصميم ولا على نجاحه. اكتب: رد خلال 300 مللي ثانية لـ95% من الطلبات، توافر 99.9%.",
            en: "Without numbers you cannot judge a design or its success. Write: reply within 300 ms for 95% of requests, 99.9% availability.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "متطلبات بلا أرقام", en: "Requirements without numbers" },
        body: {
          ar: "«سريع» تعني شيئًا مختلفًا لكل شخص؛ الرقم يوحد الفهم.",
          en: "'Fast' means something different to everyone; numbers align understanding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التصميم للمتوسط لا الذروة",
          en: "Designing for average, not peak",
        },
        body: {
          ar: "الانهيار يحدث في ساعة الذروة وهي ساعة الربح.",
          en: "Collapse happens at peak hour—the profit hour.",
        },
      },
      {
        kind: "warning",
        title: { ar: "نسيان نمو البيانات", en: "Forgetting data growth" },
        body: {
          ar: "قاعدة مريحة اليوم قد تمتلئ خلال سنة بلا خطة.",
          en: "A comfortable database today may fill within a year without a plan.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "قدّر نظام مدرسة", en: "Estimate a school system" },
        prompt: {
          ar: "مدرسة فيها 2,000 طالب، كل طالب يفتح التطبيق 20 مرة يوميًا. احسب الطلبات/ثانية والذروة بافتراض 8 أضعاف.",
          en: "A school has 2,000 students, each opening the app 20 times a day. Compute requests/second and peak assuming 8×.",
        },
        requirements: {
          ar: ["إظهار الحساب", "ذكر الذروة"],
          en: ["Show the math", "State the peak"],
        },
        hint: {
          ar: "اضرب ثم اقسم على 100,000.",
          en: "Multiply, then divide by 100,000.",
        },
        solution: {
          language: "python",
          code: "rps = 2000 * 20 / 100_000\nprint(rps, rps * 8)  # 0.4 متوسط، 3.2 ذروة",
          explanation: {
            ar: "أرقام صغيرة: خادم واحد يكفي.",
            en: "Small numbers: one server suffices.",
          },
        },
      },
      {
        title: {
          ar: "اكتب متطلبات تطبيق توصيل",
          en: "Write requirements for a delivery app",
        },
        prompt: {
          ar: "اكتب 3 متطلبات وظيفية و3 غير وظيفية بأرقام لتطبيق توصيل طعام.",
          en: "Write 3 functional and 3 non-functional requirements with numbers for a food delivery app.",
        },
        requirements: {
          ar: ["أفعال واضحة", "أرقام للسرعة والتوافر"],
          en: ["Clear actions", "Numbers for speed and availability"],
        },
        hint: {
          ar: "اسأل: ماذا يفعل؟ وكم بسرعة؟",
          en: "Ask: what does it do, and how fast?",
        },
        solution: {
          language: "text",
          code: "وظيفي: طلب ودفع وتتبع.\nغير وظيفي: رد < ثانية، توافر 99.9%، ذروة 500 طلب/ثانية.",
          explanation: {
            ar: "قالب جاهز لأي منتج.",
            en: "A reusable template for any product.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوظيفي يرسم الميزات وغير الوظيفي يرسم المعمارية",
      "التقدير التقريبي يكفي لمعرفة مرتبة الحجم",
      "صمم للذروة لا للمتوسط",
      "كل تسعة توافر إضافية تكلف أضعافًا",
    ],
    takeawaysEn: [
      "Functional draws features; non-functional draws architecture",
      "Rough estimation suffices for order of magnitude",
      "Design for peak, not average",
      "Each extra availability nine costs multiples",
    ],
    glossary: [
      {
        term: "Functional Requirement",
        termAr: "المتطلب الوظيفي",
        definition: {
          ar: "فعل يجب أن يقوم به النظام للمستخدم.",
          en: "An action the system must perform for the user.",
        },
      },
      {
        term: "Latency",
        termAr: "الزمن الكامن",
        definition: {
          ar: "زمن انتظار رد واحد من الطلب إلى الجواب.",
          en: "Wait time for one reply, request to answer.",
        },
      },
      {
        term: "Throughput",
        termAr: "الإنتاجية",
        definition: {
          ar: "عدد الطلبات المنجزة في الثانية.",
          en: "Requests completed per second.",
        },
      },
      {
        term: "Availability",
        termAr: "التوافر",
        definition: {
          ar: "نسبة الوقت الذي يعمل فيه النظام بنجاح.",
          en: "Fraction of time the system works successfully.",
        },
      },
      {
        term: "Peak Load",
        termAr: "حمل الذروة",
        definition: {
          ar: "أعلى معدل طلبات في أهم فترة.",
          en: "Highest request rate in the busiest period.",
        },
      },
    ],
    code: 'users = 10_000          # زبون نشط يوميًا\nper_user = 10           # طلبات لكل زبون\nrps = users * per_user / 100_000  # ثواني اليوم تقريبًا\nprint(round(rps, 1), "طلب/ثانية")',
    quiz: [
      {
        questionAr: "«يستطيع الزبون الدفع بالبطاقة» متطلب؟",
        questionEn: "'Customers can pay by card' is which requirement?",
        optionsAr: ["وظيفي", "غير وظيفي", "أمني فقط", "تسويقي"],
        optionsEn: [
          "Functional",
          "Non-functional",
          "Security only",
          "Marketing",
        ],
        answer: 0,
        explanationAr: "فعل يقوم به النظام.",
        explanationEn: "An action the system performs.",
      },
      {
        questionAr: "مليون مستخدم × 10 طلبات يوميًا ≈ كم طلب/ثانية؟",
        questionEn: "1M users × 10 requests/day ≈ how many req/s?",
        optionsAr: ["نحو 1", "نحو 100", "نحو 100,000", "نحو 10 ملايين"],
        optionsEn: [
          "About 1",
          "About 100",
          "About 100,000",
          "About 10 million",
        ],
        answer: 1,
        explanationAr: "10 ملايين ÷ 100 ألف = 100.",
        explanationEn: "10M ÷ 100K = 100.",
      },
      {
        questionAr: "توافر 99.9% يعني توقفًا سنويًا نحو؟",
        questionEn: "99.9% availability means yearly downtime of about?",
        optionsAr: ["8.8 يوم", "52 دقيقة", "8.8 ساعة", "لا توقف أبدًا"],
        optionsEn: ["8.8 days", "52 minutes", "8.8 hours", "Never down"],
        answer: 2,
        explanationAr: "كل تسعة تقلل التوقف عشر مرات.",
        explanationEn: "Each nine cuts downtime tenfold.",
      },
      {
        questionAr: "لماذا نصمم للذروة لا المتوسط؟",
        questionEn: "Why design for peak, not average?",
        optionsAr: [
          "المتوسط أصعب حسابًا",
          "الذروة أرخص",
          "لا فرق",
          "الانهيار في الذروة يضرب أهم ساعة",
        ],
        optionsEn: [
          "Average is harder to compute",
          "Peak is cheaper",
          "No difference",
          "Peak collapse hits the most important hour",
        ],
        answer: 3,
        explanationAr: "ساعة الذروة ساعة الربح.",
        explanationEn: "Peak hour is profit hour.",
      },
    ],
  },
  {
    slug: "client-server-dns-http-api",
    titleAr: "رحلة الطلب: عميل وخادم وDNS وHTTP وواجهات API",
    titleEn: "Journey of a request: client, server, DNS, HTTP, and APIs",
    summaryAr:
      "ماذا يحدث فعلًا حين تضغط زرًا في تطبيق؟ رحلة كاملة بلغة بسيطة: اسم النطاق يتحول إلى عنوان عبر DNS، الطلب يسافر ببروتوكول HTTP، والخادم يرد عبر واجهة API منظمة بأساليب GET وPOST ورموز حالة.",
    summaryEn:
      "What really happens when you tap a button in an app? The full journey in simple words: a domain name becomes an address via DNS, the request travels over HTTP, and the server replies through an organized API with GET, POST, and status codes.",
    duration: "85 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
    prerequisitesAr: [
      "الدرس السابق: المتطلبات والتقدير: ماذا نبني؟ ولأي حجم؟ بأرقام بسيطة.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Requirements and estimation: what are we building, and for what size? With simple numbers.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "تتبع رحلة طلب من الضغطة إلى الرد",
      "شرح DNS: دفتر عناوين الإنترنت",
      "فهم HTTP: طلب ورد ورموز حالة",
      "استخدام GET وPOST وPUT وDELETE بمعناها",
      "تصميم واجهة API صغيرة بأسماء واضحة",
    ],
    objectivesEn: [
      "Trace a request from tap to reply",
      "Explain DNS: the internet's address book",
      "Understand HTTP: request, response, status codes",
      "Use GET, POST, PUT, DELETE by meaning",
      "Design a small API with clear names",
    ],
    explanationAr: [
      "اسم النطاق (Domain) مثل sanad.example اسم سهل للبشر، لكن الحواسيب تتواصل بعناوين رقمية (IP Address) مثل 203.0.113.10. نظام أسماء النطاقات (DNS) دفتر العناوين الذي يترجم الاسم إلى عنوان، ويحتفظ العميل بالنتيجة مؤقتًا حتى لا يسأل كل مرة.",
      "بروتوكول HTTP لغة التخاطب بين العميل والخادم: طلب فيه أسلوب (Method) ومسار (Path) وترويسات (Headers) وربما جسم (Body)، ورد فيه رمز حالة (Status Code): 200 نجاح، 201 أُنشئ، 400 طلب خاطئ، 401 غير مسجل، 404 غير موجود، 500 خطأ خادم. وحرف S في HTTPS يعني تشفيرًا يحمي المحادثة من التنصت.",
      "واجهة برمجة التطبيقات (API) عقد منظم: عناوين وأساليب متفق عليها يطلب بها العميل خدمة دون معرفة داخل الخادم، مثل قائمة مطعم: تطلب برقم الطبق ولا تدخل المطبخ. أسلوب REST الشائع يجعل كل شيء موردًا (Resource) له عنوان: ‎/orders‎ للطلبات و‎/orders/7‎ للطلب رقم 7.",
      "HTTP بلا حالة (Stateless): كل طلب مستقل ولا يتذكر الخادم طلبك السابق، لذلك يرسل العميل رمز هوية مع كل طلب. هذه البساطة سر قابلية التوسع: أي خادم يستطيع خدمة أي طلب لأن لا ذاكرة خاصة تربطه بزبون معين.",
    ],
    explanationEn: [
      "A domain name like sanad.example is easy for humans, but computers talk via numeric IP addresses like 203.0.113.10. DNS is the address book translating name to address, and the client caches the answer so it does not ask every time.",
      "HTTP is the language between client and server: a request with a method, path, headers, and maybe a body; a response with a status code—200 success, 201 created, 400 bad request, 401 unauthenticated, 404 not found, 500 server error. The S in HTTPS means encryption protecting the conversation from eavesdropping.",
      "An API is an organized contract: agreed addresses and methods by which a client requests a service without knowing the server's insides, like a restaurant menu—you order by dish number, you do not enter the kitchen. The popular REST style makes everything a resource with an address: /orders for orders, /orders/7 for order 7.",
      "HTTP is stateless: each request stands alone and the server does not remember your previous one, so the client sends an identity token with every request. This simplicity is the secret of scaling: any server can serve any request because no private memory ties it to a customer.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — طلب ورد في محاكاة صغيرة",
          en: "Start here: an easy example first—request and response in a tiny simulation",
        },
        paragraphs: {
          ar: [
            "نحاكي خادمًا يرد على طلبين: GET للقائمة وPOST لطلب جديد، مع رمز حالة لكل رد. غيّر المسار إلى ‎/unknown‎ ولاحظ رمز 404.",
          ],
          en: [
            "We simulate a server answering two requests: GET for the menu and POST for a new order, each with a status code. Change the path to /unknown and watch the 404.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def handle(method, path):\n    if method == "GET" and path == "/menu":\n        return 200, ["قهوة", "شاي"]\n    if method == "POST" and path == "/orders":\n        return 201, "أُنشئ الطلب"\n    return 404, "غير موجود"\nprint(handle("GET", "/menu"))\nprint(handle("POST", "/orders"))',
          explanation: {
            ar: "(1) دالة handle تمثل الخادم وتستقبل الأسلوب والمسار. (2) if شرط: طلب قراءة للقائمة؟ (3) نرجع 200 أي نجاح مع القائمة. (4) طلب إنشاء طلب جديد؟ (5) نرجع 201 أي أُنشئ بنجاح. (6) أي شيء آخر 404 غير موجود. (7-8) نستدعي مرتين كما يفعل العميل ونطبع الردين. لاحظ أن الأسلوب والمسار معًا يحددان المعنى.",
            en: "(1) handle is our server, receiving method and path. (2) if checks: a read of the menu? (3) Return 200 success with the menu. (4) A create-order request? (5) Return 201 created. (6) Anything else is 404 not found. (7–8) We call twice as a client would and print both replies. Notice method plus path together define meaning.",
          },
          expectedOutput: "(200, ['قهوة', 'شاي'])\n(201, 'أُنشئ الطلب')",
        },
      },
      {
        title: {
          ar: "تصميم API نظيف وأخطاء يجب تجنبها",
          en: "Designing a clean API and mistakes to avoid",
        },
        paragraphs: {
          ar: [
            "أسماء الموارد جمعًا وبلا أفعال: ‎GET /orders‎ لا ‎/getOrders‎، لأن الأسلوب هو الفعل. وردود الأخطاء بصيغة موحدة فيها رمز ورسالة يفهمها العميل، وترقيم صفحات (Pagination) للقوائم الطويلة حتى لا نرسل مليون صف دفعة واحدة، وإصدار في المسار ‎/v1/‎ حتى نطور دون كسر العملاء القدامى.",
            "زمن الرحلة ذهابًا وعودة (Round Trip) يتراكم: تطبيق يرسل 20 طلبًا متسلسلًا كل منها 100 مللي ثانية يجعل المستخدم ينتظر ثانيتين. التصميم الجيد يجمع أو يوازي الطلبات، ويضع الخوادم قرب المستخدمين جغرافيًا، وهي فكرة شبكات توصيل المحتوى لاحقًا.",
          ],
          en: [
            "Resource names are plural nouns without verbs: GET /orders, not /getOrders, because the method is the verb. Error replies share one shape with code and message the client understands; pagination for long lists so we never send a million rows at once; a version in the path /v1/ so we can evolve without breaking old clients.",
            "Round-trip time accumulates: an app sending 20 sequential requests at 100 ms each makes the user wait two seconds. Good design batches or parallelizes requests and places servers near users—the idea behind content delivery networks later.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي أسلوب HTTP؟",
            en: "Decision: which HTTP method?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة قائمة أو عنصر",
                "GET",
                "آمن وقابل للتخزين المؤقت",
              ],
              cellsEn: ["Read a list or item", "GET", "Safe and cacheable"],
            },
            {
              cellsAr: ["إنشاء طلب جديد", "POST", "ينشئ موردًا جديدًا كل مرة"],
              cellsEn: [
                "Create a new order",
                "POST",
                "Creates a new resource each time",
              ],
            },
            {
              cellsAr: [
                "استبدال بيانات عنصر كاملة",
                "PUT",
                "تكراره يعطي النتيجة نفسها",
              ],
              cellsEn: [
                "Replace an item fully",
                "PUT",
                "Repeating gives the same result",
              ],
            },
            {
              cellsAr: ["حذف عنصر", "DELETE", "واضح المعنى للعميل والخادم"],
              cellsEn: [
                "Delete an item",
                "DELETE",
                "Clear meaning for both sides",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: HTTPS دائمًا ورموز هوية لا كلمات مرور",
            en: "Security: always HTTPS, tokens not passwords",
          },
          body: {
            ar: "أي طلب بلا تشفير يمكن قراءته في الطريق. وبعد تسجيل الدخول أرسل رمزًا مؤقتًا لا كلمة المرور نفسها مع كل طلب.",
            en: "Any unencrypted request can be read in transit. After login send a temporary token, never the password itself, with each request.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "أفعال في العناوين", en: "Verbs in URLs" },
        body: {
          ar: "‎/getOrders‎ يضاعف المعنى؛ الأسلوب هو الفعل والمورد اسم.",
          en: "/getOrders duplicates meaning; method is the verb, resource is the noun.",
        },
      },
      {
        kind: "warning",
        title: { ar: "رد 200 مع رسالة خطأ", en: "200 with an error message" },
        body: {
          ar: "العميل يثق برمز الحالة؛ الخطأ برمز خطأ.",
          en: "Clients trust the status code; errors need error codes.",
        },
      },
      {
        kind: "warning",
        title: { ar: "إرسال قائمة بلا ترقيم", en: "Lists without pagination" },
        body: {
          ar: "مليون صف دفعة واحدة يخنق الشبكة والذاكرة.",
          en: "A million rows at once chokes network and memory.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "صمم API مكتبة", en: "Design a library API" },
        prompt: {
          ar: "اكتب 4 عناوين بأساليبها: قائمة كتب، كتاب واحد، استعارة، إرجاع، مع رمز نجاح لكل.",
          en: "Write 4 endpoints with methods: list books, one book, borrow, return, with a success code each.",
        },
        requirements: {
          ar: ["أسماء جمع", "رمز لكل عملية"],
          en: ["Plural nouns", "A code per operation"],
        },
        hint: {
          ar: "المورد اسم والأسلوب فعل.",
          en: "Resource is noun, method is verb.",
        },
        solution: {
          language: "text",
          code: "GET /books 200\nGET /books/7 200\nPOST /loans 201\nDELETE /loans/3 200",
          explanation: { ar: "واجهة صغيرة واضحة.", en: "A small clear API." },
        },
      },
      {
        title: { ar: "أضف 401 للمحاكاة", en: "Add 401 to the simulation" },
        prompt: {
          ar: "عدّل مثال الدرس: إذا غاب رمز الهوية أرجع 401 قبل أي معالجة.",
          en: "Modify the lesson example: if the identity token is missing, return 401 before any handling.",
        },
        requirements: {
          ar: ["فحص مبكر", "رمز صحيح"],
          en: ["Early check", "Correct code"],
        },
        hint: { ar: "افحص الهوية أول سطر.", en: "Check identity first." },
        solution: {
          language: "python",
          code: 'def handle(method, path, token=None):\n    if not token:\n        return 401, "سجل الدخول أولًا"\n    return 200, "أهلًا"\nprint(handle("GET", "/menu"))',
          explanation: {
            ar: "401 يعني غير مسجل الدخول.",
            en: "401 means unauthenticated.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DNS يترجم الاسم إلى عنوان رقمي",
      "HTTP طلب ورد برموز حالة واضحة",
      "API عقد منظم يخفي داخل الخادم",
      "بلا حالة يعني أي خادم يخدم أي طلب",
    ],
    takeawaysEn: [
      "DNS translates names to numeric addresses",
      "HTTP is request/response with clear status codes",
      "An API is a contract hiding server internals",
      "Stateless means any server can serve any request",
    ],
    glossary: [
      {
        term: "DNS",
        termAr: "نظام أسماء النطاقات",
        definition: {
          ar: "دفتر عناوين يترجم اسم الموقع إلى عنوان رقمي.",
          en: "Address book translating site names to numeric addresses.",
        },
      },
      {
        term: "HTTP",
        termAr: "بروتوكول نقل النص التشعبي",
        definition: {
          ar: "لغة الطلب والرد بين العميل والخادم.",
          en: "The request/response language between client and server.",
        },
      },
      {
        term: "API",
        termAr: "واجهة برمجة التطبيقات",
        definition: {
          ar: "عقد عناوين وأساليب لطلب خدمة دون معرفة الداخل.",
          en: "A contract of addresses and methods to request a service without knowing internals.",
        },
      },
      {
        term: "Status Code",
        termAr: "رمز الحالة",
        definition: {
          ar: "رقم يلخص نتيجة الطلب: 200 نجاح، 404 غير موجود.",
          en: "A number summarizing the outcome: 200 success, 404 not found.",
        },
      },
      {
        term: "Stateless",
        termAr: "بلا حالة",
        definition: {
          ar: "كل طلب مستقل ولا ذاكرة بين الطلبات.",
          en: "Each request independent, no memory between requests.",
        },
      },
    ],
    code: 'def handle(method, path):\n    if method == "GET" and path == "/menu":\n        return 200, ["قهوة", "شاي"]\n    if method == "POST" and path == "/orders":\n        return 201, "أُنشئ الطلب"\n    return 404, "غير موجود"\nprint(handle("GET", "/menu"))\nprint(handle("POST", "/orders"))',
    quiz: [
      {
        questionAr: "ما وظيفة DNS؟",
        questionEn: "What does DNS do?",
        optionsAr: [
          "ترجمة اسم النطاق إلى عنوان رقمي",
          "تشفير كلمات المرور",
          "حفظ الطلبات",
          "تسريع المعالج",
        ],
        optionsEn: [
          "Translate domain names to numeric addresses",
          "Encrypt passwords",
          "Store orders",
          "Speed up the CPU",
        ],
        answer: 0,
        explanationAr: "دفتر عناوين الإنترنت.",
        explanationEn: "The internet's address book.",
      },
      {
        questionAr: "إنشاء طلب جديد بنجاح يرد برمز؟",
        questionEn: "Successfully creating an order returns?",
        optionsAr: ["404", "201", "500", "301"],
        optionsEn: ["404", "201", "500", "301"],
        answer: 1,
        explanationAr: "201 أُنشئ.",
        explanationEn: "201 created.",
      },
      {
        questionAr: "لماذا يسهّل «بلا حالة» التوسع؟",
        questionEn: "Why does statelessness ease scaling?",
        optionsAr: [
          "الخوادم أرخص",
          "لا حاجة لقاعدة بيانات",
          "أي خادم يخدم أي طلب",
          "الطلبات أقصر",
        ],
        optionsEn: [
          "Servers are cheaper",
          "No database needed",
          "Any server can serve any request",
          "Requests are shorter",
        ],
        answer: 2,
        explanationAr: "لا ذاكرة تربط زبونًا بخادم.",
        explanationEn: "No memory ties a customer to a server.",
      },
      {
        questionAr: "عنوان API الأنظف لقائمة الطلبات؟",
        questionEn: "Cleanest API address for the orders list?",
        optionsAr: [
          "GET /getAllOrdersNow",
          "POST /orders/list/all",
          "GET /order.php?do=list",
          "GET /orders",
        ],
        optionsEn: [
          "GET /getAllOrdersNow",
          "POST /orders/list/all",
          "GET /order.php?do=list",
          "GET /orders",
        ],
        answer: 3,
        explanationAr: "مورد جمع والأسلوب فعل.",
        explanationEn: "Plural resource, method as verb.",
      },
    ],
  },
  {
    slug: "scaling-and-load-balancing",
    titleAr: "التوسع وموازنة الحمل: خادم أكبر أم خوادم أكثر؟",
    titleEn: "Scaling and load balancing: a bigger server or more servers?",
    summaryAr:
      "حين يزدحم الخادم الواحد: التوسع العمودي (جهاز أقوى) مقابل الأفقي (أجهزة أكثر)، وموازن الحمل الذي يوزع الطلبات، وشرط نجاحه: خوادم بلا حالة محلية حتى يستطيع أيٌّ منها خدمة أي زبون.",
    summaryEn:
      "When one server gets crowded: vertical scaling (a stronger machine) versus horizontal (more machines), the load balancer distributing requests, and its success condition—servers with no local state so any of them can serve any customer.",
    duration: "85 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer#load-balancer",
    prerequisitesAr: [
      "الدرس السابق: رحلة الطلب: عميل وخادم وDNS وHTTP وواجهات API.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Journey of a request: client, server, DNS, HTTP, and APIs.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "التمييز بين التوسع العمودي والأفقي وحدود كل",
      "شرح عمل موازن الحمل وخوارزمياته البسيطة",
      "فهم لماذا الحالة المحلية تكسر التوسع الأفقي",
      "إخراج الجلسات والملفات من الخادم إلى خدمات مشتركة",
      "اكتشاف نقطة الفشل الوحيدة ومعالجتها",
    ],
    objectivesEn: [
      "Distinguish vertical from horizontal scaling and their limits",
      "Explain load balancing and its simple algorithms",
      "Understand why local state breaks horizontal scaling",
      "Move sessions and files off servers into shared services",
      "Spot a single point of failure and fix it",
    ],
    explanationAr: [
      "التوسع العمودي (Vertical Scaling) ترقية الجهاز نفسه: ذاكرة ومعالج أقوى. بسيط لكن له سقف وسعر يتضاعف، وإذا تعطل الجهاز تعطل كل شيء. التوسع الأفقي (Horizontal Scaling) إضافة أجهزة عادية كثيرة تتقاسم العمل؛ بلا سقف عملي تقريبًا، وتعطل جهاز يترك الباقين يعملون، لكنه يتطلب تصميمًا يسمح بالتقاسم.",
      "موازن الحمل (Load Balancer) بوابة تستقبل كل الطلبات وتوزعها على الخوادم: بالتناوب (Round Robin) واحدًا تلو الآخر، أو للأقل انشغالًا، أو بحسب عنوان الزبون. ويراقب صحة الخوادم (Health Check) فيخرج المعطّل من التوزيع تلقائيًا حتى يعود.",
      "شرط التقاسم: خادم بلا حالة (Stateless Server) لا يحتفظ بمعلومات زبون في ذاكرته المحلية. الجلسة (Session: تذكّر أنك مسجل دخول) تُحفظ في مخزن مشترك أو رمز يحمله العميل، والملفات المرفوعة في تخزين مشترك، فلا يهم أي خادم يستقبل الطلب التالي.",
      "نقطة الفشل الوحيدة (Single Point of Failure) مكوّن إذا سقط سقط النظام: موازن حمل واحد، قاعدة واحدة، منطقة جغرافية واحدة. علاجها التكرار: موازنان، نسخ قاعدة، مناطق متعددة، بحسب ما يبرره متطلب التوافر وميزانيته.",
    ],
    explanationEn: [
      "Vertical scaling upgrades the machine itself: more memory, stronger CPU. Simple, but it has a ceiling and multiplying price, and if the machine dies everything dies. Horizontal scaling adds many ordinary machines sharing work; almost no practical ceiling, and one failure leaves the rest running, but it requires a design that allows sharing.",
      "A load balancer is a gateway receiving all requests and distributing them: round robin one after another, least busy, or by customer address. It health-checks servers and automatically removes a broken one from rotation until it recovers.",
      "The sharing condition: a stateless server keeps no customer information in local memory. Sessions (remembering you are logged in) live in a shared store or a token the client carries, and uploaded files in shared storage, so it does not matter which server takes the next request.",
      "A single point of failure is a component whose fall fells the system: one load balancer, one database, one region. The cure is redundancy—two balancers, database replicas, multiple regions—as justified by the availability requirement and its budget.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — موازن حمل بالتناوب",
          en: "Start here: an easy example first—a round-robin load balancer",
        },
        paragraphs: {
          ar: [
            "ثلاثة خوادم وستة طلبات توزع بالتناوب. غيّر عدد الطلبات إلى 10 وتوقع التوزيع قبل التشغيل.",
          ],
          en: [
            "Three servers and six requests distributed in turn. Change requests to 10 and predict the distribution before running.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'servers = ["أ", "ب", "ج"]\nfor i in range(6):\n    print("طلب", i + 1, "-> خادم", servers[i % 3])',
          explanation: {
            ar: "(1) قائمة الخوادم الثلاثة. (2) range(6) يعد من 0 إلى 5 لستة طلبات. (3) i % 3 باقي القسمة على 3 فيدور 0،1،2،0... وهو قلب التناوب، وprint تعرض وجهة كل طلب. لو سقط خادم ب أخرجه فحص الصحة من القائمة فتتوزع الطلبات على الباقين.",
            en: "(1) The three servers list. (2) range(6) counts 0 to 5 for six requests. (3) i % 3 is the remainder mod 3, cycling 0,1,2,0...—the heart of round robin—and print shows each destination. If server B falls, health checks remove it and requests spread over the rest.",
          },
          expectedOutput:
            "طلب 1 -> خادم أ\nطلب 2 -> خادم ب\nطلب 3 -> خادم ج\nطلب 4 -> خادم أ\nطلب 5 -> خادم ب\nطلب 6 -> خادم ج",
        },
      },
      {
        title: {
          ar: "التوسع التلقائي وحدود الموازنة",
          en: "Autoscaling and the limits of balancing",
        },
        paragraphs: {
          ar: [
            "التوسع التلقائي (Autoscaling) يضيف خوادم عند ارتفاع الحمل ويزيلها عند انخفاضه، فتدفع مقابل الذروة وقت الذروة فقط. يحتاج خوادم متطابقة تُبنى آليًا وفحص صحة سريعًا، وإلا وصلت الخوادم الجديدة بعد انتهاء الزحام.",
            "الموازنة تحل ازدحام المعالجة لا ازدحام البيانات: مئة خادم تسأل قاعدة واحدة قد تخنقها أسرع. لذلك يرافق التوسع الأفقي عادة تخزين مؤقت ونسخ قراءة وتقسيم بيانات، وهي دروس الوحدة التالية. التوسع سلسلة: أصلح أضيق حلقة ثم التي بعدها.",
          ],
          en: [
            "Autoscaling adds servers as load rises and removes them as it falls, so you pay for peak only at peak. It needs identical servers built automatically and fast health checks, or new servers arrive after the crowd leaves.",
            "Balancing fixes processing congestion, not data congestion: a hundred servers querying one database may choke it faster. Horizontal scaling is therefore usually paired with caching, read replicas, and data partitioning—the next unit's lessons. Scaling is a chain: fix the narrowest link, then the next.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: عمودي أم أفقي؟",
            en: "Decision: vertical or horizontal?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بداية صغيرة وفريق محدود",
                "عمودي أولًا",
                "بساطة بلا إعادة تصميم",
              ],
              cellsEn: [
                "Small start, limited team",
                "Vertical first",
                "Simplicity without redesign",
              ],
            },
            {
              cellsAr: [
                "نمو كبير وذروات حادة",
                "أفقي مع موازن حمل",
                "لا سقف ودفع حسب الحمل",
              ],
              cellsEn: [
                "Large growth, sharp peaks",
                "Horizontal with load balancer",
                "No ceiling, pay per load",
              ],
            },
            {
              cellsAr: [
                "توافر عالٍ مطلوب",
                "أفقي مكرر في مناطق",
                "عطل جهاز لا يسقط النظام",
              ],
              cellsEn: [
                "High availability required",
                "Horizontal, redundant across regions",
                "One failure does not fell the system",
              ],
            },
            {
              cellsAr: [
                "برنامج لا يتقاسم الحالة",
                "عمودي أو إعادة تصميم",
                "الأفقي يحتاج بلا حالة",
              ],
              cellsEn: [
                "Software that cannot share state",
                "Vertical or redesign",
                "Horizontal needs statelessness",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: موازن واحد نقطة فشل وحيدة",
            en: "Warning: one balancer is a single point of failure",
          },
          body: {
            ar: "أقوى خوادم خلف موازن وحيد تسقط بسقوطه. التكرار يشمل البوابة نفسها.",
            en: "The strongest servers behind a single balancer fall with it. Redundancy includes the gateway itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "جلسات في ذاكرة الخادم", en: "Sessions in server memory" },
        body: {
          ar: "الطلب التالي لخادم آخر فيُطلب تسجيل الدخول مجددًا.",
          en: "The next request hits another server and demands login again.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ملفات مرفوعة على قرص خادم واحد",
          en: "Uploads on one server's disk",
        },
        body: {
          ar: "بقية الخوادم لا ترى الملف فيظهر مكسورًا.",
          en: "Other servers cannot see the file; it appears broken.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توسيع الخوادم ونسيان القاعدة",
          en: "Scaling servers, forgetting the database",
        },
        body: {
          ar: "الاختناق ينتقل إلى القاعدة ويزداد سوءًا.",
          en: "The bottleneck moves to the database and worsens.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وزّع مع خادم ساقط",
          en: "Distribute with a fallen server",
        },
        prompt: {
          ar: "عدّل المثال: الخادم ب ساقط، وزّع 6 طلبات على أ وج فقط.",
          en: "Modify the example: server B is down; distribute 6 requests over A and C only.",
        },
        requirements: {
          ar: ["قائمة بلا ب", "تناوب صحيح"],
          en: ["List without B", "Correct rotation"],
        },
        hint: {
          ar: "احذف ب من القائمة وعدّل المقام.",
          en: "Remove B and adjust the modulus.",
        },
        solution: {
          language: "python",
          code: 'servers = ["أ", "ج"]\nfor i in range(6):\n    print(i + 1, servers[i % len(servers)])',
          explanation: {
            ar: "len تجعل الكود يعمل لأي عدد خوادم.",
            en: "len makes it work for any server count.",
          },
        },
      },
      {
        title: {
          ar: "ابحث عن نقطة الفشل",
          en: "Find the single point of failure",
        },
        prompt: {
          ar: "نظام: موازنان، 5 خوادم، قاعدة واحدة، منطقة واحدة. اذكر نقطتي فشل وحيدتين وعلاج كل.",
          en: "System: two balancers, 5 servers, one database, one region. Name two single points of failure and each cure.",
        },
        requirements: {
          ar: ["نقطتان", "علاج لكل"],
          en: ["Two points", "A cure each"],
        },
        hint: {
          ar: "اسأل عن كل مكوّن: ماذا لو سقط؟",
          en: "Ask of each component: what if it falls?",
        },
        solution: {
          language: "text",
          code: "القاعدة الواحدة: نسخة احتياطية جاهزة للتبديل.\nالمنطقة الواحدة: نشر في منطقة ثانية.",
          explanation: {
            ar: "التكرار علاج نقطة الفشل.",
            en: "Redundancy cures single points of failure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العمودي بسيط بسقف، والأفقي واسع بشرط بلا حالة",
      "موازن الحمل يوزع ويراقب الصحة",
      "الجلسات والملفات خارج الخادم في مخزن مشترك",
      "كل مكوّن وحيد نقطة فشل يجب علاجها أو قبولها",
    ],
    takeawaysEn: [
      "Vertical is simple with a ceiling; horizontal is wide if stateless",
      "The load balancer distributes and health-checks",
      "Sessions and files live outside servers in shared storage",
      "Every lone component is a failure point to fix or accept",
    ],
    glossary: [
      {
        term: "Vertical Scaling",
        termAr: "التوسع العمودي",
        definition: {
          ar: "ترقية جهاز واحد ليكون أقوى.",
          en: "Upgrading one machine to be stronger.",
        },
      },
      {
        term: "Horizontal Scaling",
        termAr: "التوسع الأفقي",
        definition: {
          ar: "إضافة أجهزة تتقاسم العمل.",
          en: "Adding machines that share the work.",
        },
      },
      {
        term: "Load Balancer",
        termAr: "موازن الحمل",
        definition: {
          ar: "بوابة توزع الطلبات على الخوادم وتراقب صحتها.",
          en: "Gateway distributing requests and health-checking servers.",
        },
      },
      {
        term: "Session",
        termAr: "الجلسة",
        definition: {
          ar: "تذكّر هوية المستخدم المسجل بين الطلبات.",
          en: "Remembering the logged-in user between requests.",
        },
      },
      {
        term: "Single Point of Failure",
        termAr: "نقطة الفشل الوحيدة",
        definition: {
          ar: "مكوّن سقوطه يسقط النظام كله.",
          en: "A component whose fall fells the whole system.",
        },
      },
    ],
    code: 'servers = ["أ", "ب", "ج"]\nfor i in range(6):\n    print("طلب", i + 1, "-> خادم", servers[i % 3])',
    quiz: [
      {
        questionAr: "ازدحام خادم واحد وحل بلا سقف عملي؟",
        questionEn:
          "One crowded server; the solution with no practical ceiling?",
        optionsAr: [
          "توسع أفقي خلف موازن حمل",
          "جهاز أكبر دائمًا",
          "إغلاق التسجيل",
          "حذف الميزات",
        ],
        optionsEn: [
          "Horizontal scaling behind a load balancer",
          "Always a bigger machine",
          "Close registration",
          "Delete features",
        ],
        answer: 0,
        explanationAr: "أجهزة أكثر تتقاسم العمل.",
        explanationEn: "More machines share work.",
      },
      {
        questionAr: "لماذا تكسر الجلسة المحلية التوسع الأفقي؟",
        questionEn: "Why do local sessions break horizontal scaling?",
        optionsAr: [
          "الجلسات بطيئة دائمًا",
          "الطلب التالي قد يصل خادمًا لا يعرف الزبون",
          "الموازن يرفضها",
          "القاعدة تمتلئ",
        ],
        optionsEn: [
          "Sessions are always slow",
          "The next request may reach a server that does not know the customer",
          "The balancer rejects them",
          "The database fills",
        ],
        answer: 1,
        explanationAr: "الحالة يجب أن تكون مشتركة.",
        explanationEn: "State must be shared.",
      },
      {
        questionAr: "فحص الصحة في موازن الحمل وظيفته؟",
        questionEn: "The load balancer health check's job?",
        optionsAr: [
          "تسريع المعالج",
          "تشفير الطلبات",
          "إخراج الخادم المعطّل من التوزيع",
          "حفظ الجلسات",
        ],
        optionsEn: [
          "Speed up the CPU",
          "Encrypt requests",
          "Remove broken servers from rotation",
          "Store sessions",
        ],
        answer: 2,
        explanationAr: "لا طلبات لخادم ميت.",
        explanationEn: "No requests to a dead server.",
      },
      {
        questionAr: "مئة خادم وقاعدة واحدة مختنقة. الدرس؟",
        questionEn: "A hundred servers and one choking database. The lesson?",
        optionsAr: [
          "زد الخوادم أكثر",
          "أطفئ الموازن",
          "احذف القاعدة",
          "التوسع سلسلة: أصلح أضيق حلقة",
        ],
        optionsEn: [
          "Add more servers",
          "Turn off the balancer",
          "Delete the database",
          "Scaling is a chain: fix the narrowest link",
        ],
        answer: 3,
        explanationAr: "الاختناق ينتقل للحلقة التالية.",
        explanationEn: "The bottleneck moves to the next link.",
      },
    ],
  },
];
